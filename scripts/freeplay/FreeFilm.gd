extends SceneTree
## FREEPLAY1 (S597): the 30 s film and the 4 stills of FREE PLAY, played by a script through the same press / hold calls the
## keys make (walk in, jab-cross, the hooks, the uppercut, a body shot, circle, the guard, step out). Real speed: run it
## with --fixed-fps 30, every picture is saved (1280x720 jpg) and tools stitch them at 30 a second. The stills are the
## full 1920x1080 picture at four named moments, each checked that the boxer stands head to feet inside it (FRAMED lines).
##   python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##       --audio-driver Dummy --fixed-fps 30 --script res://scripts/freeplay/FreeFilm.gd -- <frames_dir> <stills_dir>

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")

## [what, value]: walk_to = hold W (or S) until that far from the bag; press = a key's press; hold / let = a key down / up;
## wait = seconds; still = a named still now
const PLAN := [
	["wait", 1.0], ["walk_to", 1.08], ["wait", 0.4],
	["press", "fp_jab"], ["wait", 0.45], ["press", "fp_cross"], ["wait", 0.5], ["still", "1_jab_cross"], ["wait", 0.6],
	["press", "fp_jab"], ["wait", 0.4], ["press", "fp_cross"], ["wait", 0.4], ["press", "fp_lead_hook"], ["wait", 0.45],
	["still", "2_lead_hook"], ["wait", 0.9],
	["walk_to", 0.9], ["press", "fp_rear_hook"], ["wait", 1.6],
	["walk_to", 0.7], ["press", "fp_uppercut"], ["wait", 0.75], ["still", "3_uppercut"], ["wait", 0.8],
	["walk_to", 0.95], ["hold", "fp_body_mod"], ["press", "fp_jab"], ["wait", 0.5], ["press", "fp_cross"],
	["let", "fp_body_mod"], ["wait", 1.0],   # PRACTICE2: CTRL (fp_body_mod) + a punch is the body shot
	["hold", "fp_back"], ["press", "fp_jab"], ["let", "fp_back"], ["wait", 1.0],
	["hold", "fp_left"], ["wait", 2.6], ["let", "fp_left"], ["wait", 0.3], ["press", "fp_jab"], ["wait", 0.5],
	["hold", "fp_guard"], ["wait", 1.0], ["still", "4_guard"], ["wait", 0.6], ["let", "fp_guard"], ["wait", 0.6],
	["hold", "fp_right"], ["wait", 2.2], ["let", "fp_right"], ["wait", 0.3],
	["walk_to", 1.05], ["press", "fp_jab"], ["wait", 0.4], ["press", "fp_cross"], ["wait", 0.4], ["press", "fp_lead_hook"], ["wait", 1.2],
	["hold", "fp_quick"], ["hold", "fp_back"], ["wait", 1.2], ["let", "fp_back"], ["let", "fp_quick"], ["wait", 1.5],
]
const FILM_S := 30.0
const FILM_W := 1280
const FILM_H := 720

var fp: Control
var frames_dir := ""
var stills_dir := ""
var n := 0
var t := 0.0
var _want_still := ""


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	frames_dir = str(args[0]) if args.size() > 0 else "user://freeplay_frames"
	stills_dir = str(args[1]) if args.size() > 1 else frames_dir
	DirAccess.make_dir_recursive_absolute(frames_dir)
	DirAccess.make_dir_recursive_absolute(stills_dir)
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root)
	fp.scripted = true
	for i in 20:   # let the lens and the bounce settle before the film starts
		await process_frame
	process_frame.connect(_shoot)
	await _run()
	while t < FILM_S:
		await process_frame
	process_frame.disconnect(_shoot)
	var b = fp.ring.boxer
	print("FREEFILM frames=%d thrown=%d landed=%d" % [n, b.thrown, b.landed])
	for e in b.events:
		print("EVENT ", e)
	quit(0)


func _run() -> void:
	var b = fp.ring.boxer
	for step in PLAN:
		var what := str(step[0])
		match what:
			"wait":
				var until := t + float(step[1])
				while t < until:
					await process_frame
			"press":
				b.press(str(step[1]))
				await process_frame
			"hold":
				b.hold(str(step[1]), true)
			"let":
				b.hold(str(step[1]), false)
			"still":
				_want_still = str(step[1])
				await process_frame
				await process_frame
			"walk_to":
				var want := float(step[1])
				var key := "fp_forward" if _dist() > want else "fp_back"
				b.hold(key, true)
				var guard_s := 0.0
				while (key == "fp_forward" and _dist() > want + 0.06) or (key == "fp_back" and _dist() < want - 0.06):
					await process_frame
					guard_s += 1.0 / 30.0
					if guard_s > 5.0:
						break
				b.hold(key, false)
				while str(b.take.get("kind", "")) == "step":   # the step he is in finishes
					await process_frame


func _dist() -> float:
	var nd: Node3D = fp.ring.boxers[0]["node"]
	var bag: Node3D = fp.ring.bag
	return Vector2(nd.position.x - bag.position.x, nd.position.z - bag.position.z).length()


func _shoot() -> void:
	t += 1.0 / 30.0
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img == null:
		return
	if _want_still != "":
		var name := _want_still
		_want_still = ""
		print("FRAMED %s %s" % ["ok" if _framed() else "FAIL", name])
		img.save_jpg(stills_dir.path_join("freeplay_%s.jpg" % name), 0.9)
	var small := img.duplicate() as Image
	small.resize(FILM_W, FILM_H, Image.INTERPOLATE_BILINEAR)
	small.save_jpg(frames_dir.path_join("f_%04d.jpg" % n), 0.88)
	n += 1


## The boxer head to feet inside the picture (the head bone and both toes project inside it, with a margin).
func _framed() -> bool:
	var cam: Camera3D = fp.ring.camera
	var skel: Skeleton3D = fp.ring.boxers[0]["skel"]
	var size := Vector2(root.size)
	for bone in ["Head", "LeftToeBase", "RightToeBase", "LeftFoot", "RightFoot"]:
		var i := skel.find_bone(bone)
		if i < 0:
			continue
		var p := skel.global_transform * skel.get_bone_global_pose(i).origin + (Vector3(0, 0.12, 0) if bone == "Head" else Vector3.ZERO)
		if cam.is_position_behind(p):
			return false
		var s := cam.unproject_position(p)
		if s.x < 0.02 * size.x or s.x > 0.98 * size.x or s.y < 0.02 * size.y or s.y > 0.98 * size.y:
			return false
	return true
