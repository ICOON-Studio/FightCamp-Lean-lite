extends SceneTree
## FIXED_FPS 30  (S606 PRACTICE1B: the run line below names 30; tools/run_tests.sh reads this mark, at its default 60 both trees read red)
## WALK5 (S599, ops/research/TASK_WALK5.md, owner: "Fix the stop first"): THE STOP AND THE BOUNCE ARE ALIVE, the weight goes over
## the standing foot where the front camera sees it, and a step starts without a pop. On our boxer as FREE PLAY draws him
## (tools/walk_ruler.gd: FreeRing, kept layers only, FreeBoxer's chaining), the drawn pose read in skeleton_updated.
##   1. STOP: each way, 2 steps chained, the key let go: over the 1.5 s after the second foot lands (foot_db move_s[1]) the
##      head never moves under 2 mm a frame for more than 2 frames in a row.
##   2. BOUNCE: 2 s of the wait loop: the same run rule; the chest (UpperChest) travels 2-3 cm side to side (x: he faces +z,
##      x is the front camera's across axis). The hips' side travel is printed, not gated: FREE PLAY pins a wait take's hip
##      x / z (FightClips.hold_root_xz; FreeBoxer moves the body only for punch / step takes), so the sway is keyed in the
##      spine (ops/Tools/cascadeur/walk5/curves.py) - hips swaying in the take would slide both feet in the game.
##   3. SHIFT: each step take ALONE (every modifier off, seeked frame by frame, its root path placed): the hips have moved at
##      least 2 cm across (x) from frame 0 by the last frame before the stepping foot's ball leaves (rises 5 mm or moves 5 mm).
##   4. NO POP: each step take ALONE, frames 0..7: chest (UpperChest) yaw at most 1.5 deg a frame, torso at most 12 mm a frame.
##      The same in FREE PLAY's chaining out of the bounce ("stop, then a step"): printed as CHAIN rows, a failure there
##      alone is the layer finding (reported, not gated: the brief gates the take alone).
## set=in,out,l,r / wait=<clip> point it at other takes (the RED run on main: FreeKeys' own set). Prints WALKSTOP failures=N.
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/walk_stop_test.gd [-- set=... wait=...]
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const STILL_MM := 2.0
const RUN_MAX := 2
const FIRST := {"fp_forward": "lb", "fp_back": "rb", "fp_left": "lb", "fp_right": "rb"}   # the ball of the foot that leaves first

var failures := 0
var r
var chest := -1
var chests: Array = []
var _cf := -1


func _chest() -> void:
	if Engine.get_process_frames() == _cf: return
	_cf = Engine.get_process_frames()
	chests.append(r.skel.global_transform * r.skel.get_bone_global_pose(chest).origin)


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	await process_frame
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	var wait := FreeKeys.WAIT
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var p := str(a).substr(4).split(",")
			for i in mini(p.size(), 4): s[Ruler.DIRS[i]] = p[i]
		if str(a).begins_with("wait="): wait = str(a).substr(5)
	r = Ruler.new(self)
	_wait_clip(wait)
	r.use_set(s)
	for n in ["UpperChest", "spine_05"]:
		if chest < 0: chest = r.skel.find_bone(n)
	print("WALKSTOP set ", JSON.stringify(s), " wait ", wait)
	await _bounce()
	for d in Ruler.DIRS:
		await _stop(d, str(s[d]))
	for d in Ruler.DIRS:
		await _alone(d, str(s[d]))
	print("WALKSTOP failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## FreeBoxer.wait() plays FreeKeys.WAIT; another wait clip is put in its place under that name for this run only.
func _wait_clip(wait: String) -> void:
	if wait == FreeKeys.WAIT: return
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var lib := ap.get_animation_library("")
	if ap.has_animation(wait):
		if lib.has_animation(FreeKeys.WAIT): lib.remove_animation(FreeKeys.WAIT)
		lib.add_animation(FreeKeys.WAIT, ap.get_animation(wait))


## The longest run of frames with a head move under STILL_MM, and the number of such frames.
static func _runs(heads: Array) -> Vector2i:
	var run := 0
	var worst := 0
	var n := 0
	for i in range(1, heads.size()):
		var still: bool = (heads[i] - heads[i - 1]).length() * 1000.0 < STILL_MM
		run = run + 1 if still else 0
		n += 1 if still else 0
		worst = maxi(worst, run)
	return Vector2i(worst, n)


func _bounce() -> void:
	await r._settle(self)
	for i in 31: await process_frame
	r.rec = []
	chests = []
	r.skel.skeleton_updated.connect(_chest)
	for i in 61: await process_frame
	r.skel.skeleton_updated.disconnect(_chest)
	r.recording = false
	var heads: Array = r.rec.map(func(f): return f["head"])
	var xs: Array = r.rec.map(func(f): return float(f["hips"].x))
	var rn := _runs(heads)
	var hips: float = (float(xs.max()) - float(xs.min())) * 100.0
	var cx: Array = chests.map(func(v): return float(v.x))
	var sway: float = (float(cx.max()) - float(cx.min())) * 100.0
	print("BOUNCE frames=%d still_run=%d still_frames=%d chest_x_cm=%.2f hips_x_cm=%.2f (hips pinned by FREE PLAY: not gated)" % [heads.size(), rn.x, rn.y, sway, hips])
	if rn.x > RUN_MAX: _fail("bounce: %d frames in a row with the head under %.0f mm a frame" % [rn.x, STILL_MM])
	if sway < 2.0 or sway > 3.0: _fail("bounce: the chest travels %.2f cm side to side (2-3)" % sway)


func _stop(dir: String, clip: String) -> void:
	await r._settle(self)
	r.boxer.hold(dir, true)
	var started := 0
	var mine = r.boxer.take
	var g := 0
	while started < 2 and g < 600:
		await process_frame
		g += 1
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	r.boxer.hold(dir, false)
	var land := float((r.boxer.steps.get(clip, {}).get("move_s", [0.0, 0.0]) as Array)[1])
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	while is_same(r.boxer.take, mine) and ap.current_animation_position < land and g < 900:
		await process_frame
		g += 1
	var from: int = r.rec.size()
	for i in 46: await process_frame
	r.recording = false
	var heads: Array = r.rec.slice(maxi(from - 1, 0)).map(func(f): return f["head"])
	var rn := _runs(heads)
	var mm: Array = []
	for i in range(1, heads.size()): mm.append(snappedf((heads[i] - heads[i - 1]).length() * 1000.0, 0.1))
	print("STOP %s %s still_run=%d still_frames=%d head_mm=%s" % [dir, clip, rn.x, rn.y, JSON.stringify(mm)])
	if rn.x > RUN_MAX: _fail("stop %s: %d frames in a row with the head under %.0f mm a frame" % [dir, rn.x, STILL_MM])
	# the same stop, then the step out of the bounce, in the game's chaining: report its first 8 frames
	r.recording = false
	r.rec = []
	r.recording = true
	r.boxer.hold(dir, true)
	g = 0
	while str(r.boxer.take.get("kind", "")) != "step" and g < 120:
		await process_frame
		g += 1
	var first: int = r.rec.size()
	for i in 9: await process_frame
	r.boxer.hold(dir, false)
	r.recording = false
	var c := _pop(r.rec.slice(maxi(first - 1, 0)).map(func(f): return [f["hips"], 0.0]))
	print("CHAIN %s %s first8 hips_mm_max=%.1f" % [dir, clip, c.x])


## Frames 0..7 of a list of [pos, yaw]: (worst move mm, worst yaw deg) a frame.
static func _pop(a: Array) -> Vector2:
	var out := Vector2.ZERO
	for i in range(1, mini(a.size(), 8)):
		out.x = maxf(out.x, (a[i][0] - a[i - 1][0]).length() * 1000.0)
		out.y = maxf(out.y, absf(rad_to_deg(angle_difference(deg_to_rad(a[i - 1][1]), deg_to_rad(a[i][1])))))
	return out


func _alone(dir: String, clip: String) -> void:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	if not ap.has_animation(clip):
		_fail("no take " + clip)
		return
	await r._settle(self)
	r.recording = false
	r.boxer.take = {}
	r.boxer.held = {}
	var was := {}
	for m in r.skel.get_children():
		if m is SkeletonModifier3D:
			was[m] = (m as SkeletonModifier3D).active
			(m as SkeletonModifier3D).active = false
	ap.play(clip)
	ap.pause()
	var path := RootPath.of(ap.get_animation(clip))
	var n := int(round(ap.get_animation(clip).length * 30.0)) + 1
	var fr: Array = []
	for f in n:
		ap.seek(f / 30.0, true)
		RootPath.place(r.node, r.skel, path, Vector3.ZERO, 0.0, f / 30.0)
		await process_frame
		var x: Transform3D = r.skel.global_transform
		var c: Transform3D = x * r.skel.get_bone_global_pose(chest)
		fr.append({"hips": x * r.skel.get_bone_global_pose(r.ids["hips"]).origin, "ball": x * r.skel.get_bone_global_pose(r.ids[FIRST[dir]]).origin,
			"chest": c.origin, "yaw": rad_to_deg(atan2(c.basis.z.x, c.basis.z.z))})
	for m in was: (m as SkeletonModifier3D).active = was[m]
	var leave := n - 1
	for f in range(1, n):
		var d: Vector3 = fr[f]["ball"] - fr[0]["ball"]
		if d.y > 0.005 or Vector2(d.x, d.z).length() > 0.005:
			leave = f
			break
	var across: float = absf(fr[leave - 1]["hips"].x - fr[0]["hips"].x) * 100.0
	var p := _pop(fr.map(func(f): return [f["chest"], f["yaw"]]))
	print("ALONE %s %s ball_leaves=%d across_before_cm=%.2f first8 torso_mm_max=%.1f yaw_max=%.2f" % [dir, clip, leave, across, p.x, p.y])
	if across < 2.0: _fail("%s: the hips moved %.2f cm across before the ball leaves (>= 2)" % [clip, across])
	if p.x > 12.0: _fail("%s: torso %.1f mm in one frame in frames 0..7 (<= 12)" % [clip, p.x])
	if p.y > 1.5: _fail("%s: chest yaw %.2f deg in one frame in frames 0..7 (<= 1.5)" % [clip, p.y])
