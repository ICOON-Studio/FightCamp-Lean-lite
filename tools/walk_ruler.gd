extends RefCounted
## WALK2 phase 1 (S598, owner: "i still have not seen a good simple walking animation from you"): THE RULER for the boxing
## steps on our boxer as FREE PLAY draws him (FreeRing: takes raw, kept layers only; FreeBoxer's chaining), read inside
## skel.skeleton_updated (the pose as DRAWN). take(tree, clip) = one whole take from a settled guard; chain(tree, dir, n) =
## the key held for n steps, let go, settled. measure(): slide (ankle down = within PLANT_M of its lowest point, as
## tools/raw_fbx_feet.py; m, p95 / max m/s while down), rise (foot's lowest point over the floor), stance (ball to ball
## along / across his facing, start v end), travel, follow (trail foot / lead foot travel), head bob, hip drift (+ = the
## body leads the feet), first move after the key, step times, speed, both-feet-down share, join pops v calm p95, leg snaps.
## broken(clip, k): the take with its root path x k - the ruler must read it WORSE (tests/walk_ruler_test.gd).

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const Split := preload("res://tools/walk_split.gd")
const DT := 1.0 / 30.0
const PLANT_M := 0.03
const MOVE_MPS := 0.25
const SNAP_DEG := 6.0
const DIRS := ["fp_forward", "fp_back", "fp_left", "fp_right"]
const CURRENT := {"fp_forward": "st_in_s", "fp_back": "st_out_s", "fp_left": "st_l_s", "fp_right": "st_r_s"}
const BONES := {"la": "foot_l|LeftFoot", "ra": "foot_r|RightFoot", "lb": "ball_l|LeftToes", "rb": "ball_r|RightToes",
	"hips": "pelvis|Hips", "head": "head|Head", "lh": "hand_l|LeftHand", "rh": "hand_r|RightHand"}
const LEG_BONES := ["thigh_l|LeftUpperLeg", "calf_l|LeftLowerLeg", "foot_l|LeftFoot", "thigh_r|RightUpperLeg",
	"calf_r|RightLowerLeg", "foot_r|RightFoot"]
const FAR := Vector3(0.0, 0.0, 60.0)   # the bag out of the way: he faces +Z, straight lines, no circling

## FreeBoxer with its step keys pointed at any set of takes (the game's chaining kept: foot_db move_s window).
class SetBoxer extends "res://scripts/freeplay/FreeBoxer.gd":
	var moves: Dictionary = {}

	func _next() -> bool:
		if buffered != "" or bool(held.get("fp_guard", false)):
			return super._next()
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
			if bool(held.get(a, false)) and moves.has(a):
				var clip := str(moves[a])
				var from := maxf(0.0, float((steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[0]) - STEP_LEAD_S)
				_play(clip, "step", a, Vector2.ZERO, 1.0, from)
				return true
		return false

var ring: Node3D
var boxer
var skel: Skeleton3D
var node: Node3D
var ids := {}
var legs: Array = []
var rec: Array = []
var recording := false
var _last_take = null
var _last_frame := -1

func _init(tree: SceneTree, picture: bool = false) -> void:
	ring = FreeRing.new()
	ring.with_picture = picture
	if OS.get_cmdline_user_args().has("inorder"): ring.process_priority = 10   # WALK2B diagnostic: tick after the animation
	tree.root.add_child(ring)
	ring.setup()
	skel = ring.boxers[0]["skel"]
	node = ring.boxers[0]["node"]
	for k in BONES: ids[k] = _bone(BONES[k])
	for b in LEG_BONES: legs.append(_bone(b))
	use_set(CURRENT)
	skel.skeleton_updated.connect(_drawn)

func _bone(names: String) -> int:
	for n in names.split("|"):
		if skel.find_bone(n) >= 0: return skel.find_bone(n)
	push_error("walk_ruler: no bone " + names)
	return 0

func use_set(moves: Dictionary) -> void:
	boxer = SetBoxer.new(ring, ring.boxers[0], ring.bag)
	boxer.moves = moves
	boxer.walks = false   # S626: this ruler reads single step takes; the continuous walk is tests/practice3_walk_test.gd
	boxer.quiet = true
	ring.boxer = boxer
	place(node.position)
	boxer.wait()

func place(at: Vector3, bag_at: Vector3 = FAR) -> void:
	ring.bag.position = bag_at
	node.position = at
	boxer.home = at
	boxer.face_bag(0.0)

## The same take with its root path scaled by k (the planted feet must then slide): added as "<clip>_broken".
func broken(clip: String, k: float) -> String:
	var ap: AnimationPlayer = ring.boxers[0]["ap"]
	var anim := ap.get_animation(clip).duplicate(true) as Animation
	var path: PackedVector3Array = ap.get_animation(clip).get_meta(FightClips.ROOT_PATH_META, PackedVector3Array())
	var scaled := PackedVector3Array(Array(path).map(func(p): return Vector3(p.x * k, p.y, p.z * k)))
	anim.set_meta(FightClips.ROOT_PATH_META, scaled)
	var name := clip + "_broken"
	ap.get_animation_library("").add_animation(name, anim)
	boxer.steps[name] = boxer.steps.get(clip, {})
	return name

func _drawn() -> void:
	if not recording or Engine.get_process_frames() == _last_frame: return
	_last_frame = Engine.get_process_frames()
	var x := skel.global_transform
	var f := {"t": float(boxer.clock), "clip": str(boxer.take.get("clip", "")), "kind": str(boxer.take.get("kind", "")),
		"yaw": node.rotation.y, "start": not is_same(boxer.take, _last_take)}
	_last_take = boxer.take
	for k in ids: f[k] = x * skel.get_bone_global_pose(ids[k]).origin
	f["legs"] = legs.map(func(i): return skel.get_bone_global_pose(i).basis.get_rotation_quaternion())
	rec.append(f)

func _frames(tree: SceneTree, n: int) -> void:
	for i in n: await tree.process_frame

func _settle(tree: SceneTree) -> void:
	place(Vector3.ZERO)
	boxer.held = {}
	boxer.wait()
	await _frames(tree, 30)
	rec = []
	_last_take = boxer.take
	recording = true

## One whole take from 0, from a settled guard.
func take(tree: SceneTree, clip: String) -> Dictionary:
	if not boxer.has(clip): return {"clip": clip, "missing": true}
	await _settle(tree)
	await _frames(tree, 3)
	boxer._play(clip, "step", "", Vector2.ZERO, 1.0, 0.0)
	var mine = boxer.take
	while is_same(boxer.take, mine) and rec.size() < 400:
		await tree.process_frame
	await _frames(tree, 3)
	recording = false
	var r := measure(rec, 3)
	r.merge({"clip": clip})
	return r

## The key held for n steps (the game's chaining), let go, then 1 s to settle.
func chain(tree: SceneTree, dir: String, n: int = 4) -> Dictionary:
	await _settle(tree)
	await _frames(tree, 6)
	var key := rec.size()
	boxer.hold(dir, true)
	var started := 0
	var mine = boxer.take
	while started < n and rec.size() < 600:
		await tree.process_frame
		if not is_same(boxer.take, mine):
			mine = boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	boxer.hold(dir, false)
	while str(boxer.take.get("kind", "")) == "step" and rec.size() < 900:
		await tree.process_frame
	await _frames(tree, 30)
	recording = false
	var r := measure(rec, key)
	r.merge({"dir": dir, "clip": str(boxer.moves.get(dir, ""))})
	return r

static func _flat(v: Vector3) -> Vector2: return Vector2(v.x, v.z)

static func _p(a: Array, q: float) -> float:
	if a.is_empty(): return 0.0
	var s := a.duplicate()
	s.sort()
	return float(s[int(q * (s.size() - 1))])

## Planted-foot slide of one point (raw_fbx_feet.py's rule: down = within PLANT_M of its own lowest point).
static func slide(r: Array, key: String) -> Dictionary:
	var low := INF
	for f in r: low = minf(low, (f[key] as Vector3).y)
	var m := 0.0
	var v: Array = []
	for i in range(1, r.size()):
		var a: Vector3 = r[i - 1][key]
		var b: Vector3 = r[i][key]
		if a.y - low < PLANT_M and b.y - low < PLANT_M:
			var d := _flat(b - a).length()
			m += d
			v.append(d / DT)
	return {"m": m, "p95": _p(v, 0.95), "max": _p(v, 1.0)}

## Ball to ball in his own frame: (along his facing, across it), the mean of frames [a, b).
static func stance(r: Array, a: int, b: int) -> Vector2:
	var s := Vector2.ZERO
	var n := 0
	for i in range(maxi(a, 0), mini(b, r.size())):
		var yaw := float(r[i]["yaw"])
		var d: Vector3 = r[i]["lb"] - r[i]["rb"]
		s += Vector2(absf(d.dot(Vector3(sin(yaw), 0, cos(yaw)))), absf(d.dot(Vector3(cos(yaw), 0, -sin(yaw)))))
		n += 1
	return s / maxf(n, 1)

## Every number of one recorded run; key = the frame the key went down (or the take began).
static func measure(r: Array, key: int) -> Dictionary:
	if r.size() < 8: return {"empty": true}
	key = clampi(key, 1, r.size() - 2)
	var yaw := float(r[0]["yaw"])
	var fwd := Vector3(sin(yaw), 0, cos(yaw))
	var lft := Vector3(cos(yaw), 0, -sin(yaw))
	var hips_d: Vector3 = r[r.size() - 1]["hips"] - r[0]["hips"]
	var dir := _flat(hips_d).normalized() if _flat(hips_d).length() > 0.02 else Vector2(fwd.x, fwd.z)
	var sl := slide(r, "la")
	var sr := slide(r, "ra")
	var body := r.slice(mini(key + 7, r.size() - 2))   # after the 0.22 s join into the take: the take's own feet
	var bl := slide(body, "la")
	var br := slide(body, "ra")
	var lows := {}
	for k in ["la", "ra", "lb", "rb", "head"]:
		lows[k] = INF
		for f in r: lows[k] = minf(lows[k], (f[k] as Vector3).y)
	var rise := 0.0
	var first_move := -1.0
	var last_move := -1.0
	var moved_at: Array = []
	var downs: Array = []
	for i in r.size():
		var f: Dictionary = r[i]
		var down := 0
		var moved := false
		for s in [["la", "lb"], ["ra", "rb"]]:
			var clear := minf(f[s[0]].y - lows[s[0]], f[s[1]].y - lows[s[1]])
			rise = maxf(rise, clear)
			var sp := 0.0 if i == 0 else _flat(f[s[0]] - r[i - 1][s[0]]).length() / DT
			if not (sp > MOVE_MPS or clear > 0.02) and clear < PLANT_M: down += 1
			moved = moved or sp > MOVE_MPS or clear > 0.02
		downs.append(down)
		if i >= key and moved:
			if first_move < 0.0: first_move = float(f["t"]) - float(r[key]["t"])
			last_move = float(f["t"]) - float(r[key]["t"])
	var both_down := 0
	var moving := 0
	var last_i := key
	var head := Vector2(INF, -INF)
	var drift := Vector2(INF, -INF)
	for i in range(key, r.size()):
		var f: Dictionary = r[i]
		var dt := float(f["t"]) - float(r[key]["t"])
		if first_move < 0.0 or dt < first_move - 0.001 or dt > last_move + 0.001:
			continue
		last_i = i
		moving += 1
		both_down += 1 if downs[i] == 2 else 0
		head = Vector2(minf(head.x, f["head"].y), maxf(head.y, f["head"].y))
		var dd := _flat(f["hips"] - (f["la"] + f["ra"]) * 0.5).dot(dir)
		drift = Vector2(minf(drift.x, dd), maxf(drift.y, dd))
	var acc: Array = []
	var pops: Array = []
	var snaps := 0
	var worst := 0.0
	for i in range(2, r.size()):
		var f: Dictionary = r[i]
		var a := 0.0
		for k in ["head", "lh", "rh", "hips", "la", "ra"]:
			a = maxf(a, (f[k] - 2.0 * r[i - 1][k] + r[i - 2][k]).length())
		acc.append([i, a, f["start"]])
		for j in (f["legs"] as Array).size():
			var t0 := (r[i - 2]["legs"][j] as Quaternion).angle_to(r[i - 1]["legs"][j])
			var t1 := (r[i - 1]["legs"][j] as Quaternion).angle_to(f["legs"][j])
			snaps += 1 if rad_to_deg(absf(t1 - t0)) > SNAP_DEG else 0
			worst = maxf(worst, rad_to_deg(absf(t1 - t0)))
	var starts: Array = []
	for i in r.size():
		if r[i]["start"] and i > 0:
			starts.append(i)
	var calm: Array = []
	for e in acc:
		if not starts.any(func(s): return e[0] >= s and e[0] <= s + 2): calm.append(e[1])
	for s in starts:
		var p := 0.0
		for e in acc:
			if e[0] >= s and e[0] <= s + 2:
				p = maxf(p, e[1])
		pops.append(snappedf(p * 100.0, 0.01))
	var step_t: Array = []
	for j in range(1, starts.size()):
		if str(r[starts[j]]["kind"]) == "step" and str(r[starts[j - 1]]["kind"]) == "step":
			step_t.append(snappedf(float(r[starts[j]]["t"]) - float(r[starts[j - 1]]["t"]), 0.001))
	var la_d := _flat(r[r.size() - 1]["la"] - r[0]["la"]).dot(dir)
	var ra_d := _flat(r[r.size() - 1]["ra"] - r[0]["ra"]).dot(dir)
	var lead := maxf(absf(la_d), absf(ra_d))
	var walk_s := maxf(last_move - first_move, DT)
	var st0 := stance(r, 0, key)
	var st1 := stance(r, r.size() - 10, r.size())
	var stl := stance(r, last_i + 1, last_i + 5)
	return Split.all(r, key).merged({   # WALK2B: + the slide split by where it happens (tools/walk_split.gd)
		"frames": r.size(), "slide_m": snappedf(sl["m"] + sr["m"], 0.001),
		"slide_p95_mps": snappedf(maxf(sl["p95"], sr["p95"]), 0.001), "slide_max_mps": snappedf(maxf(sl["max"], sr["max"]), 0.001),
		"slide_after_join_m": snappedf(bl["m"] + br["m"], 0.001), "slide_after_join_p95": snappedf(maxf(bl["p95"], br["p95"]), 0.001),
		"travel_fwd_side": [snappedf(hips_d.dot(fwd), 0.001), snappedf(hips_d.dot(lft), 0.001)],
		"travel_m": snappedf(_flat(hips_d).length(), 0.001),
		"follow": snappedf(minf(absf(la_d), absf(ra_d)) / maxf(lead, 0.001), 0.01),
		"rise_m": snappedf(rise, 0.001), "first_move_s": snappedf(first_move, 0.001), "walk_s": snappedf(walk_s, 0.001),
		"speed_mps": snappedf(_flat(hips_d).length() / walk_s, 0.001), "step_s": step_t,
		"both_down": snappedf(float(both_down) / maxf(moving, 1), 0.01),
		"stance_start": [snappedf(st0.x, 0.001), snappedf(st0.y, 0.001)], "stance_end": [snappedf(st1.x, 0.001), snappedf(st1.y, 0.001)],
		"stance_feet_still": [snappedf(stl.x, 0.001), snappedf(stl.y, 0.001)],
		"head_bob_m": snappedf(head.y - head.x, 0.001) if head.x < INF else 0.0,
		"hip_drift_m": [snappedf(drift.x, 0.001), snappedf(drift.y, 0.001)] if drift.x < INF else [0.0, 0.0],
		"join_pop_cm": pops, "calm_p95_cm": snappedf(_p(calm, 0.95) * 100.0, 0.01), "snaps": snaps, "worst_snap_deg": snappedf(worst, 0.1),
	})

