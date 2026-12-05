extends "res://tools/walk_film.gd"
## WALK7 (S600, ops/research/TASK_WALK7.md step 2): ONE FILM TOOL for every set - tools/walk5_film.gd's cameras, plan, seed and
## frames, with its cut repaired. walk5_film's _segment set shooting=false and placed the boxer on the SAME process frame on
## which _shoot (connected first) had already passed its check: that frame's picture was saved with him moved back to the next
## segment's start and the join into the wait under way (the side critic's "both feet skate 10 cm at 00:03.33"; walk7_trace.gd).
## Here the cut first lets that picture be drawn and saved, then places him on a frame no picture is taken of: every placing is
## inside the black gap. old_cut = walk5_film's own cut (the trace's red arm). LEAN lines: his chest pitch and chin angle against
## his own stand (the last 4 frames of the wait he is placed in, before the gap), every 3rd filmed frame of the circle, and LEANSUM.
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path <checkout> --windowed --resolution 1280x720
##       --audio-driver Dummy --fixed-fps 30 --script <this file> -- <out_dir> [set=a,b,c,d] [wait=<clip>]
## The script may be run against ANOTHER checkout (--path E:/FightCamp/Lean): it reads only that checkout's takes and scripts,
## so it extends tools/walk_film.gd (on main and every walk branch, the same file) and carries walk5_film.gd's 7th segment
## ("stand 2 s, step left, stop, step right") and its set= / wait= options itself.
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const PLAN5 := [["stand_left_right", Vector2(0.0, 0.0), ["", 20], ["fp_left", 1], ["", 6], ["fp_right", 1]]]

var old_cut := false
var seg_name := ""
var places_on_shown := 0     # the boxer placed on a frame whose picture was saved (must stay 0)
var _shot_frame := -1        # the process frame whose picture _shoot has taken (or is taking)
var _stand: Array = []       # [chest pitch, chin] of the stand frames before the first step
var _lean: Array = []
var _lean_ids := {}
var _drawn_lean := Vector2.ZERO   # read as DRAWN (skeleton_updated): at process_frame the pose is not the drawn one


func _initialize() -> void:   # walk5_film.gd's, word for word, plus the LEANSUM / cut lines
	var args := OS.get_cmdline_user_args()
	out = str(args[0]) if args.size() > 0 and not str(args[0]).contains("=") else "user://walk_film"
	for d in ["side", "front"]:
		DirAccess.make_dir_recursive_absolute(out.path_join(d))
	root.size = Vector2i(W, H)
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	for a in args:
		if str(a).begins_with("set="):
			var parts := str(a).substr(4).split(",")
			for i in mini(parts.size(), 4): s[Ruler.DIRS[i]] = parts[i]
		if str(a).begins_with("wait="):
			var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
			var lib := ap.get_animation_library("")
			var w := str(a).substr(5)
			if w != FreeKeys.WAIT and ap.has_animation(w):
				if lib.has_animation(FreeKeys.WAIT): lib.remove_animation(FreeKeys.WAIT)
				lib.add_animation(FreeKeys.WAIT, ap.get_animation(w))
	r.use_set(s)
	r.skel.skeleton_updated.connect(_lean_drawn)
	print("WALKFILM set ", JSON.stringify(r.boxer.moves), " wait ", FreeKeys.WAIT, " project ", ProjectSettings.globalize_path("res://"))
	_stage()
	for i in 10:
		await process_frame
	process_frame.connect(_shoot)
	for seg in PLAN + PLAN5:
		await _segment(seg)
	process_frame.disconnect(_shoot)
	print("WALKFILM frames=%d places_on_shown=%d" % [n, places_on_shown])
	quit(0)


func _segment(seg: Array) -> void:
	if old_cut:
		seg_name = str(seg[0])
		await super._segment(seg)
		return
	shooting = false
	# the picture of this frame was already asked for (_shoot runs first on process_frame): let it be drawn as it is
	await process_frame
	var start: Vector2 = seg[1]
	var bag := Ruler.FAR
	if str(seg[0]) == "circle":
		bag = Vector3(start.x, 0.0, start.y + 1.2)
	if _shot_frame == Engine.get_process_frames():
		places_on_shown += 1
	r.boxer.held = {}
	r.place(Vector3(start.x, 0.0, start.y), bag)
	r.boxer.wait()
	seg_name = str(seg[0])
	_stand = []
	_lean = []
	for i in 12:
		await process_frame
		if i >= 8 and seg_name == "circle":
			_stand.append(_drawn_lean)   # his stand: the wait, the join into it over
	_black(6)
	shooting = true
	print("SEGMENT %s %d" % [seg[0], n])
	for part in seg.slice(2):
		if str(part[0]) == "":
			for i in int(part[1]) * 3:
				await process_frame
				_lean_frame()
			continue
		await _steps(str(part[0]), int(part[1]))
	for i in 24:
		await process_frame
	if seg_name == "circle":
		_lean_sum()


func _steps(key: String, count: int) -> void:
	if seg_name == "circle":
		process_frame.connect(_lean_frame)
	await super._steps(key, count)
	if process_frame.is_connected(_lean_frame):
		process_frame.disconnect(_lean_frame)


func _shoot() -> void:
	if shooting:
		_shot_frame = Engine.get_process_frames()
	await super._shoot()


## chest pitch (+ = leaning forward, degrees) and chin (+ = chin up) in his own facing plane
func lean() -> Vector2:
	if _lean_ids.is_empty():
		_lean_ids["chest"] = r._bone("spine_05|UpperChest")
		_lean_ids["head"] = r._bone("head|Head")
		print("LEAN bones chest=%s head=%s" % [r.skel.get_bone_name(_lean_ids["chest"]), r.skel.get_bone_name(_lean_ids["head"])])
	var sk: Skeleton3D = r.skel
	var yaw: float = r.node.rotation.y
	var fwd := Vector3(sin(yaw), 0.0, cos(yaw))
	var out := Vector2.ZERO
	for j in 2:
		var b: int = _lean_ids["chest" if j == 0 else "head"]
		var rest := sk.get_bone_global_rest(b).basis
		var axis := rest.inverse() * (Vector3.UP if j == 0 else Vector3(0, 0, 1))
		var w := (sk.global_transform.basis * sk.get_bone_global_pose(b).basis * axis).normalized()
		out[j] = rad_to_deg(atan2(w.dot(fwd), w.y)) if j == 0 else rad_to_deg(asin(clampf(w.y, -1.0, 1.0)))
	return out


func _lean_drawn() -> void:
	_drawn_lean = lean()


func _lean_frame() -> void:
	if seg_name != "circle":
		return
	var l := _drawn_lean
	_lean.append(l)
	if _lean.size() % 3 == 1:
		print("LEAN circle f=%d chest=%.1f chin=%.1f clip=%s t=%.3f" % [_lean.size(), l.x, l.y, str(r.boxer.take.get("clip", "")), r.ring.boxers[0]["ap"].current_animation_position])


func _lean_sum() -> void:
	var s := Vector2.ZERO
	for v in _stand: s += v
	s /= maxf(1.0, _stand.size())
	var lo := Vector2(INF, INF)
	var hi := Vector2(-INF, -INF)
	for v in _lean:
		lo = Vector2(minf(lo.x, v.x), minf(lo.y, v.y))
		hi = Vector2(maxf(hi.x, v.x), maxf(hi.y, v.y))
	print("LEANSUM circle stand chest=%.1f chin=%.1f | stepping chest %.1f..%.1f chin %.1f..%.1f | back_vs_stand=%.1f deg chin_up_vs_stand=%.1f deg" % [s.x, s.y, lo.x, hi.x, lo.y, hi.y, s.x - lo.x, hi.y - s.y])
