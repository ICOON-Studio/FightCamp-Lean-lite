extends SceneTree
## WALK6 step 1 (S600, ops/research/TASK_WALK6.md): THE FOOT AT THE CHAIN CUT. Each foot's ball and heel, world position and
## height over the canvas, every drawn frame (skeleton_updated, after every kept layer) of WALK5's dense window 1 ("2 steps
## in, the stop, 2 steps out": tools/walk_film.gd's in_stop_out plan, FREE PLAY's own chaining = tools/walk_ruler.gd's
## SetBoxer). Five runs: game; JoinSmoother off; FloorStand off; RootPath off (the takes' root path emptied for this run);
## the take alone (no layer, no join: each take seeked frame by frame, cut where the game cuts it - foot_db move_s[1] - its
## root path placed from where the last one left the body). A run with a layer off is a TOOL SWITCH for this measurement.
## The heel is the point under the ankle at rest, carried by the foot bone. Height = the point's y over its own lowest y in
## the run. Prints FOOTF <run> <i> s=<step#> tf=<take frame> clip kind L(ball,heel) R(ball,heel) (x,z mm; up mm),
## FOOTCMP (game v take, same step + take frame: the lead foot's lift) and FOOT <run> {...} (worst one-frame jumps, flat-while-
## lifted frames).
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk6_foot.gd [-- trial] [-- wait=s]
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const RUNS := ["game", "nojs", "nofs", "nopath", "take"]
const LIFT_MM := 20.0   # the take has the foot this high ...
const FLAT_MM := 8.0    # ... and the game has it this low: "flat while the take lifts it"

var r
var rec: Array = []
var on := false
var ids := {}
var heel_off := {}
var _pf := -1
var steps := 0
var trial := false
var wait_s := 0.6


func _initialize() -> void:
	await process_frame
	trial = OS.get_cmdline_user_args().has("trial")
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("wait="): wait_s = float(str(a).substr(5))
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	r.use_set(s)
	var names := {"lf": "foot_l|LeftFoot", "lb": "ball_l|LeftToes", "rf": "foot_r|RightFoot", "rb": "ball_r|RightToes", "hips": "pelvis|Hips", "chest": "spine_05|UpperChest", "head": "head|Head"}
	for k in names:
		ids[k] = r._bone(names[k])
	# the heel: the point straight under the ankle at rest, in the foot bone's own frame
	for side in ["l", "r"]:
		var g: Transform3D = r.skel.get_bone_global_rest(ids[side + "f"])
		heel_off[side] = g.affine_inverse() * Vector3(g.origin.x, 0.0, g.origin.z)
	r.skel.skeleton_updated.connect(_drawn)
	print("FOOT set ", JSON.stringify(s), " wait ", FreeKeys.WAIT, " trial=", trial)
	if OS.get_cmdline_user_args().has("weight"):
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]: _weight(str(r.boxer.moves[a]))
		quit(0)
		return
	var res := {}
	for run in (["game", "take"] if trial else RUNS):
		res[run] = await _run(run)
	_compare(res.get("game", []), res.get("take", []))
	for run in res: print("FOOT %s %s" % [run, JSON.stringify(_sum(run, res[run]))])
	quit(0)


func _drawn() -> void:
	if not on or Engine.get_process_frames() == _pf: return
	_pf = Engine.get_process_frames()
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	rec.append(_pose(str(r.boxer.take.get("clip", "")), str(r.boxer.take.get("kind", "")), ap.current_animation_position, steps))


func _pose(clip: String, kind: String, t: float, s: int) -> Dictionary:
	var x: Transform3D = r.skel.global_transform
	var f := {"clip": clip, "kind": kind, "tf": int(round(t * 30.0)), "s": s, "yaw": r.node.rotation.y}
	for side in ["l", "r"]:
		var foot: Transform3D = x * r.skel.get_bone_global_pose(ids[side + "f"])
		f[side + "b"] = x * r.skel.get_bone_global_pose(ids[side + "b"]).origin
		f[side + "h"] = foot * heel_off[side]
	for k in ["hips", "chest", "head"]: f[k] = x * r.skel.get_bone_global_pose(ids[k]).origin
	return f


func _layers(run: String) -> void:
	for c in r.skel.get_children():
		if c is SkeletonModifier3D and str(c.name) in ["JoinSmoother", "FloorStand"]:
			(c as SkeletonModifier3D).active = not ((run == "nojs" and str(c.name) == "JoinSmoother") or (run == "nofs" and str(c.name) == "FloorStand"))


func _paths(empty: bool) -> void:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	for a in FreeKeys.MOVES:
		var anim := ap.get_animation(str(r.boxer.moves[a]))
		if empty:
			if not anim.has_meta("walk6_path"): anim.set_meta("walk6_path", anim.get_meta(FightClips.ROOT_PATH_META))
			anim.set_meta(FightClips.ROOT_PATH_META, PackedVector3Array())
		elif anim.has_meta("walk6_path"):
			anim.set_meta(FightClips.ROOT_PATH_META, anim.get_meta("walk6_path"))
			anim.remove_meta("walk6_path")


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
			if str(mine.get("kind", "")) == "step":
				started += 1
				steps += 1
	r.boxer.hold(key, false)
	while str(r.boxer.take.get("kind", "")) == "step" and g < 900:
		await process_frame
		g += 1
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take


func _run(run: String) -> Array:
	if run == "take":
		return await _alone()
	_layers(run)
	_paths(run == "nopath")
	await r._settle(self)
	r.recording = false
	r.place(Vector3(0.0, 0.0, -0.2))
	r.boxer.wait()
	for i in 12: await process_frame
	steps = 0
	rec = []
	on = true
	if not trial:
		await _hold("fp_forward", 2)
		for i in int(round(wait_s * 30.0)): await process_frame
	await _hold("fp_back", 1 if trial else 2)
	for i in 24: await process_frame
	on = false
	_paths(false)
	_layers("game")
	_print(run, rec)
	return rec


## The takes alone: in, in, (the wait), out, out - each cut where the game cuts it, every modifier off, the root path placed.
func _alone() -> Array:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var mods := {}
	for c in r.skel.get_children():
		if c is SkeletonModifier3D:
			mods[c] = (c as SkeletonModifier3D).active
			(c as SkeletonModifier3D).active = false
	r.boxer.take = {}
	r.boxer.held = {}
	var plan: Array = [] if trial else [r.boxer.moves["fp_forward"], r.boxer.moves["fp_forward"], ""]
	plan.append_array([r.boxer.moves["fp_back"]] if trial else [r.boxer.moves["fp_back"], r.boxer.moves["fp_back"]])
	var home := Vector3(0.0, 0.0, -0.2)
	r.node.position = home
	var out: Array = []
	steps = 0
	for i in plan.size():
		var clip := str(plan[i])
		if clip == "":
			continue
		steps += 1
		var row: Dictionary = r.boxer.steps.get(clip, {})
		var cut: float = float((row.get("move_s", [0.0, 99.0]) as Array)[1]) if i + 1 < plan.size() and str(plan[i + 1]) == clip else ap.get_animation(clip).length
		var path := RootPath.of(ap.get_animation(clip))
		ap.play(clip)
		ap.pause()
		var n := int(ceil(cut * 30.0 - 0.001))   # the game cuts on the first frame at or past move_s[1]
		for f in n + 1:
			if f == n and i + 1 < plan.size() and str(plan[i + 1]) == clip: break   # the game cuts on this frame
			ap.seek(f / 30.0, true)
			RootPath.place(r.node, r.skel, path, home, 0.0, f / 30.0)
			r.skel.force_update_all_bone_transforms()
			out.append(_pose(clip, "step", f / 30.0, steps))
		home = Vector3(r.node.position.x, 0.0, r.node.position.z)
	for c in mods: (c as SkeletonModifier3D).active = mods[c]
	_print("take", out)
	return out


static func _low(a: Array, k: String) -> float:
	var m := INF
	for f in a: m = minf(m, (f[k] as Vector3).y)
	return m


func _print(run: String, a: Array) -> void:
	var lows := {}
	for k in ["lb", "lh", "rb", "rh"]: lows[k] = _low(a, k)
	for i in a.size():
		var f: Dictionary = a[i]
		var t := "FOOTF %s %d s=%d tf=%d %s %s" % [run, i, f["s"], f["tf"], f["clip"], f["kind"]]
		for k in ["lb", "lh", "rb", "rh"]:
			var p: Vector3 = f[k]
			var d := 0.0 if i == 0 else Vector2(p.x - a[i - 1][k].x, p.z - a[i - 1][k].z).length() * 1000.0
			t += " %s=(%.0f,%.0f up %.1f d %.1f)" % [k, p.x * 1000.0, p.z * 1000.0, (p.y - lows[k]) * 1000.0, d]
		for k in ["hips", "chest", "head"]:
			t += " %s_d=%.1f" % [k, 0.0 if i == 0 else (f[k] - a[i - 1][k]).length() * 1000.0]
		print(t)


## lift of one foot: the lower of its ball and heel over their own lowest points (mm)
static func lift(f: Dictionary, side: String, lows: Dictionary) -> float:
	return minf((f[side + "b"].y - lows[side + "b"]), (f[side + "h"].y - lows[side + "h"])) * 1000.0


## The lead foot = the one further along his facing on the run's first frame.
static func lead_of(a: Array) -> String:
	var f: Dictionary = a[0]
	var fwd := Vector3(sin(float(f["yaw"])), 0.0, cos(float(f["yaw"])))
	return "l" if (f["lb"] as Vector3).dot(fwd) > (f["rb"] as Vector3).dot(fwd) else "r"


func _sum(run: String, a: Array) -> Dictionary:
	if a.is_empty(): return {}
	var lows := {}
	for k in ["lb", "lh", "rb", "rh"]: lows[k] = _low(a, k)
	var o := {"frames": a.size(), "lead": lead_of(a)}
	for k in ["lb", "lh", "rb", "rh"]:
		var m := 0.0
		var at := ""
		for i in range(1, a.size()):
			var d := Vector2(a[i][k].x - a[i - 1][k].x, a[i][k].z - a[i - 1][k].z).length() * 1000.0
			if d > m:
				m = d
				at = "%d s=%d tf=%d %s" % [i, a[i]["s"], a[i]["tf"], a[i]["clip"]]
		o["jump_" + k] = [snappedf(m, 0.1), at]
	return o


## Game v take, frame by frame on the same step and take frame: where the take lifts the lead foot and the game has it flat.
func _compare(game: Array, take: Array) -> void:
	if game.is_empty() or take.is_empty(): return
	var lead := lead_of(take)
	var gl := {}
	var tl := {}
	for k in ["lb", "lh", "rb", "rh"]:
		gl[k] = _low(game, k)
		tl[k] = _low(take, k)
	var by := {}
	for f in take: by["%d/%d" % [f["s"], f["tf"]]] = f
	var flat := 0
	var worst := 0.0
	for i in game.size():
		var g: Dictionary = game[i]
		if str(g["kind"]) != "step": continue
		var key := "%d/%d" % [g["s"], g["tf"]]
		if not by.has(key): continue
		var t: Dictionary = by[key]
		for side in ["l", "r"]:
			var lg := lift(g, side, gl)
			var lt := lift(t, side, tl)
			if lt > LIFT_MM or lg > LIFT_MM:
				print("FOOTCMP %s%s i=%d s=%d tf=%d %s game_up=%.1f take_up=%.1f" % [side, "(lead)" if side == lead else "", i, g["s"], g["tf"], g["clip"], lg, lt])
			if lt > LIFT_MM and lg < FLAT_MM:
				flat += 1
				worst = maxf(worst, lt - lg)
	print("FOOTFLAT lead=%s flat_while_lifted=%d worst_mm=%.1f" % [lead, flat, worst])


## The weight table (TASK_WALK6 step 4): each step take alone (no layer), every frame: the hips' ground point against the feet.
## t = the hips projected on the line standing foot -> lifted foot (0 = over the standing foot; <= 0.5 = never on the lifted
## one), printed only while a foot is up (its ball and heel both more than 5 mm over their lowest). WEIGHTF / WEIGHT lines.
func _weight(clip: String) -> void:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	for c in r.skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	r.boxer.take = {}
	ap.play(clip)
	ap.pause()
	var path := RootPath.of(ap.get_animation(clip))
	var a: Array = []
	for f in int(round(ap.get_animation(clip).length * 30.0)) + 1:
		ap.seek(f / 30.0, true)
		RootPath.place(r.node, r.skel, path, Vector3.ZERO, 0.0, f / 30.0)
		r.skel.force_update_all_bone_transforms()
		a.append(_pose(clip, "step", f / 30.0, 0))
	var lows := {}
	for k in ["lb", "lh", "rb", "rh"]: lows[k] = _low(a, k)
	var worst := 0.0
	var line := ""
	for f in a.size():
		var p: Dictionary = a[f]
		var ups := {"l": lift(p, "l", lows), "r": lift(p, "r", lows)}
		var up := "l" if ups["l"] > 5.0 else ("r" if ups["r"] > 5.0 else "")
		var hip := Vector2(p["hips"].x, p["hips"].z)
		if up == "":
			continue
		var st := "r" if up == "l" else "l"
		var sa := Vector2((p[st + "b"].x + p[st + "h"].x) * 0.5, (p[st + "b"].z + p[st + "h"].z) * 0.5)
		var sb := Vector2((p[up + "b"].x + p[up + "h"].x) * 0.5, (p[up + "b"].z + p[up + "h"].z) * 0.5)
		var t := (hip - sa).dot(sb - sa) / maxf((sb - sa).length_squared(), 1e-6)
		worst = maxf(worst, t)
		print("WEIGHTF %s tf=%d up=%s (%.0f mm) hips_ground=(%.0f,%.0f) stand=(%.0f,%.0f) lifted=(%.0f,%.0f) mm t=%.3f" % [clip, f, up, ups[up], hip.x * 1000.0, hip.y * 1000.0, sa.x * 1000.0, sa.y * 1000.0, sb.x * 1000.0, sb.y * 1000.0, t])
	print("WEIGHT %s worst_t=%.3f (<= 0.5: never on a lifted foot)" % [clip, worst])
