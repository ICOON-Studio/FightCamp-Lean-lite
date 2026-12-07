extends SceneTree
## FIXED_FPS 30  (S606 PRACTICE1B: the run line below names 30; tools/run_tests.sh reads this mark, at its default 60 both trees read red)
## WALK6 (S600, ops/research/TASK_WALK6.md): THE GAME PLAYS THE TAKE. Over WALK5's dense window 1 ("2 steps in, the stop, 2
## steps out", FREE PLAY's own chaining: tools/walk_ruler.gd's SetBoxer) and the wait, read as DRAWN (skeleton_updated):
##   cut_slide   - a planted foot point (ball or heel under 8 mm up) moves at most CUT_MM a frame over each step->step chain
##                 cut (the cut frame and the 5 after it); the take alone meets itself there within 1.3 mm
##                 (tools/walk6_foot.gd). walk5: 7.3 mm (the dead blend at the cut).
##   held        - no frame of a step take is drawn twice in a row (walk5: every step's frame 0 was drawn twice).
##   wait_sway   - the wait's hips go 2-3 cm side to side over its first 3 s (walk5: 0.0, FREE PLAY pinned them).
##   wait_feet   - each planted foot point moves under 5 mm over those 3 s.
##   wait_drift  - after 10 loops the balls are within 5 mm of where they stood.
## Prints WALKCHAIN <bar> <value> PASS|FAIL and WALKCHAIN failures=N.
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/walk_chain_foot_test.gd [-- set=a,b,c,d wait=<clip>]
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const CUT_MM := 2.5
const FLAT_MM := 8.0

var r
var rec: Array = []
var on := false
var _pf := -1
var ids := {}
var heel := {}
var fails := 0


func _initialize() -> void:
	await process_frame
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var p := str(a).substr(4).split(",")
			for i in mini(p.size(), 4): s[Ruler.DIRS[i]] = p[i]
		if str(a).begins_with("wait="):
			var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
			var lib := ap.get_animation_library("")
			var w := ap.get_animation(str(a).substr(5))
			if lib.has_animation(FreeKeys.WAIT): lib.remove_animation(FreeKeys.WAIT)
			lib.add_animation(FreeKeys.WAIT, w)
	r.use_set(s)
	var names := {"lf": "foot_l|LeftFoot", "lb": "ball_l|LeftToes", "rf": "foot_r|RightFoot", "rb": "ball_r|RightToes", "hips": "pelvis|Hips"}
	for k in names: ids[k] = r._bone(names[k])
	for side in ["l", "r"]:
		var g: Transform3D = r.skel.get_bone_global_rest(ids[side + "f"])
		heel[side] = g.affine_inverse() * Vector3(g.origin.x, 0.0, g.origin.z)
	r.skel.skeleton_updated.connect(_drawn)
	await _chain()
	await _wait()
	print("WALKCHAIN failures=%d" % fails)
	quit(1 if fails > 0 else 0)


func _drawn() -> void:
	if not on or Engine.get_process_frames() == _pf: return
	_pf = Engine.get_process_frames()
	var x: Transform3D = r.skel.global_transform
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var f := {"clip": str(r.boxer.take.get("clip", "")), "kind": str(r.boxer.take.get("kind", "")), "take": r.boxer.take,
		"t": ap.current_animation_position if str(ap.current_animation) != "" else -1.0}
	for side in ["l", "r"]:
		f[side + "b"] = x * r.skel.get_bone_global_pose(ids[side + "b"]).origin
		f[side + "h"] = (x * r.skel.get_bone_global_pose(ids[side + "f"])) * heel[side]
	f["hips"] = x * r.skel.get_bone_global_pose(ids["hips"]).origin
	rec.append(f)


func _bar(name: String, v: float, ok: bool, more: String = "") -> void:
	print("WALKCHAIN %s %.2f %s %s" % [name, v, "PASS" if ok else "FAIL", more])
	if not ok: fails += 1


func _hold(key: String, n: int) -> void:
	r.boxer.hold(key, true)
	var started := 0
	var mine = r.boxer.take
	var g := 0
	while started < n and g < 600:
		await process_frame
		g += 1
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	r.boxer.hold(key, false)
	while str(r.boxer.take.get("kind", "")) == "step" and g < 900:
		await process_frame
		g += 1


static func _low(a: Array, k: String) -> float:
	var m := INF
	for f in a: m = minf(m, (f[k] as Vector3).y)
	return m


func _chain() -> void:
	await r._settle(self)
	r.recording = false
	r.place(Vector3(0.0, 0.0, -0.2))
	r.boxer.wait()
	for i in 12: await process_frame
	rec = []
	on = true
	await _hold("fp_forward", 2)
	for i in 18: await process_frame
	await _hold("fp_back", 2)
	for i in 24: await process_frame
	on = false
	var lows := {}
	for k in ["lb", "lh", "rb", "rh"]: lows[k] = _low(rec, k)
	var worst := 0.0
	var at := ""
	var held := 0
	var cuts := 0
	for i in range(1, rec.size()):
		var a: Dictionary = rec[i - 1]
		var b: Dictionary = rec[i]
		if str(b["kind"]) == "step" and str(a["kind"]) == "step" and not is_same(a["take"], b["take"]) and str(a["clip"]) == str(b["clip"]):
			cuts += 1
			for j in range(i, mini(i + 6, rec.size())):
				for k in ["lb", "lh", "rb", "rh"]:
					var p: Vector3 = rec[j][k]
					var q: Vector3 = rec[j - 1][k]
					if p.y - lows[k] < FLAT_MM / 1000.0 and q.y - lows[k] < FLAT_MM / 1000.0:
						var d := Vector2(p.x - q.x, p.z - q.z).length() * 1000.0
						if d > worst:
							worst = d
							at = "%s cut %d +%d %s" % [b["clip"], cuts, j - i, k]
		if str(b["kind"]) == "step" and str(a["clip"]) == str(b["clip"]) and absf(float(a["t"]) - float(b["t"])) < 0.001:
			held += 1
	_bar("cut_slide_mm", worst, cuts >= 2 and worst <= CUT_MM, "cuts=%d at %s" % [cuts, at])
	_bar("held_frames", held, held == 0)


func _wait() -> void:
	await r._settle(self)
	r.place(Vector3(0.0, 0.0, 0.0))
	r.boxer.wait()
	for i in 3: await process_frame
	rec = []
	on = true
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var loop := ap.get_animation(str(r.boxer.take.get("clip", ""))).length
	var n := int(ceil(10.0 * loop * 30.0)) + 1
	for i in maxi(n, 90): await process_frame
	on = false
	var x0: Vector3 = rec[0]["hips"]
	var yaw := float(r.node.rotation.y)
	var across := Vector3(cos(yaw), 0.0, -sin(yaw))
	var lo := INF
	var hi := -INF
	for i in mini(rec.size(), 90):
		var s: float = (rec[i]["hips"] - x0).dot(across)
		lo = minf(lo, s)
		hi = maxf(hi, s)
	_bar("wait_sway_cm", (hi - lo) * 100.0, hi - lo >= 0.02 and hi - lo <= 0.03)
	var feet := 0.0
	for k in ["lb", "lh", "rb", "rh"]:
		var p0: Vector3 = rec[0][k]
		for i in mini(rec.size(), 90):
			var p: Vector3 = rec[i][k]
			feet = maxf(feet, Vector2(p.x - p0.x, p.z - p0.z).length() * 1000.0)
	_bar("wait_feet_mm", feet, feet < 5.0)
	var last: Dictionary = rec[mini(rec.size() - 1, n - 1)]
	var drift := 0.0
	for k in ["lb", "rb"]:
		drift = maxf(drift, Vector2(last[k].x - rec[0][k].x, last[k].z - rec[0][k].z).length() * 1000.0)
	_bar("wait_drift_mm", drift, drift < 5.0, "after %d frames (10 loops of %.2f s)" % [n, loop])
