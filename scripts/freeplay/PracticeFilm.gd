extends SceneTree
## PRACTICE1 (S604): the practice room's film for him - played by a script through the same press / hold calls the keys
## make: moving in eight directions round the dummy, a jab-cross-hook on him (he reacts, rocked on the third), his slow
## jab slipped twice, the lifted overhand, then his cover (the punches meet the guard). One lens a run, no cuts:
## "side" = one fixed lens side-on to the middle of the ring (FreeLens SIDE_POS: nothing moves but the men), "follow" =
## the room's own follow lens. Real speed: run with --fixed-fps 30, every picture saved (1280x720 jpg), stitched at 30 a
## second by ffmpeg. Prints FILMEVENT lines (each punch's outcome) and PRACTICEFILM frames=N.
##   python ops/Tools/godot_slot.py run --who practice1 -- <godot.exe> --path . --windowed --resolution 1920x1080
##       --audio-driver Dummy --fixed-fps 30 --script res://scripts/freeplay/PracticeFilm.gd -- <frames_dir> <side|follow>

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const W := 1280
const H := 720

## [what, value]: hold / let a key; press a key; wait s; walk_to m (from the dummy); combo; slip (n of his jabs); switch
const PLAN := [
	["wait", 1.2],
	["move", ["fp_forward"], 1.0], ["move", ["fp_forward", "fp_left"], 1.3], ["move", ["fp_left"], 1.3],
	["move", ["fp_back", "fp_left"], 1.3], ["cut"], ["move", ["fp_back"], 1.0], ["move", ["fp_back", "fp_right"], 1.3],
	["move", ["fp_right"], 1.3], ["move", ["fp_forward", "fp_right"], 1.3], ["wait", 0.6],
	["walk_to", 0.95], ["cut"], ["wait", 0.5], ["combo"], ["wait", 1.6],
	["walk_to", 0.95], ["cut"], ["switch", "jabs", true], ["slip", 2], ["switch", "jabs", false], ["wait", 1.0],
	["walk_to", 0.78], ["cut"], ["wait", 0.4], ["press", "fp_overhand"], ["wait", 1.8],   # the lifted overhand lands from nearer (its head steps in)
	["switch", "covers", true], ["walk_to", 0.95], ["cut"], ["wait", 0.8], ["press", "fp_jab"], ["wait", 0.45], ["press", "fp_cross"],
	["wait", 1.2], ["switch", "covers", false], ["wait", 1.0],
]

var fp: Control
var frames_dir := ""
var n := 0
var t := 0.0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	frames_dir = str(args[0]) if args.size() > 0 else "user://practice_frames"
	var lens := str(args[1]) if args.size() > 1 else "side"
	DirAccess.make_dir_recursive_absolute(frames_dir)
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root, {"room": "practice"})
	fp.scripted = true
	for i in 20:   # the room builds on its first frames; the lens and the bounce settle
		await process_frame
	fp.hud.visible = lens == "follow"
	if lens == "side":
		fp.ring.lens.mode = "side"
	process_frame.connect(_shoot)
	process_frame.connect(_guard)
	await _run()
	process_frame.disconnect(_shoot)
	var b = fp.ring.boxer
	var d = fp.ring.dummy
	for e in b.events:
		print("FILMEVENT you ", e)
	for e in d.boxer.events:
		print("FILMEVENT him ", e)
	print("PRACTICEFILM frames=%d secs=%.1f thrown=%d landed=%d blocked=%d rocks=%d his_jabs=%d slipped=%d taken=%d" % [n, t, b.thrown,
		b.landed, b.blocked, d.rocks, d.his_jabs, d.slips, fp.ring.hits_taken])
	quit(0)


var _frames := 0


## Never hangs: 90 s of frames is the most a film can be.
func _guard() -> void:
	_frames += 1
	if _frames > 2700:
		print("PRACTICEFILM STOPPED at %d frames (t=%.1f)" % [_frames, t])
		quit(2)


func _wait(s: float) -> void:
	var until := t + s
	while t < until:
		await process_frame


func _run() -> void:
	var b = fp.ring.boxer
	var d = fp.ring.dummy
	for step in PLAN:
		print("FILMSTEP %.2f %s" % [t, str(step)])
		match str(step[0]):
			"wait":
				await _wait(float(step[1]))
			"press":
				b.press(str(step[1]))
				await process_frame
			"move":
				for k in step[1]:
					b.hold(str(k), true)
				await _wait(float(step[2]))
				for k in step[1]:
					b.hold(str(k), false)
				await _settle(b)
			"walk_to":
				var want := float(step[1])
				var key := "fp_forward" if _dist() > want else "fp_back"
				b.hold(key, true)
				var s := 0.0
				while (key == "fp_forward" and _dist() > want + 0.1) or (key == "fp_back" and _dist() < want - 0.1):
					await process_frame
					s += 1.0 / 30.0
					if s > 4.0:
						break
				b.hold(key, false)
				await _settle(b)
			"combo":
				b.press("fp_jab")
				await _wait(0.12)
				b.press("fp_cross")
				var guard := 0
				while str(b.take.get("action", "")) != "fp_cross" and guard < 60:
					await process_frame
					guard += 1
				await _wait(0.1)
				b.press("fp_lead_hook")
			"cut":
				fp.ring.lens.side_cut()
			"switch":
				d.set_switch(str(step[1]), bool(step[2]))
			"slip":
				var want_n: int = d.slips + int(step[1])
				var s2 := 0.0
				while d.slips < want_n and s2 < 12.0:
					await process_frame
					s2 += 1.0 / 30.0
					var hb = d.boxer
					if str(hb.take.get("kind", "")) == "punch" and not bool(hb.take.get("hit_done", false)) and str(b.take.get("kind", "")) != "dodge":
						var left := float(hb.take.get("contact_s", 0.0)) - (fp.ring.boxers[1]["ap"] as AnimationPlayer).current_animation_position
						if left < 0.36:
							b.press("fp_slip_l" if d.slips % 2 == 0 else "fp_slip_r")


func _settle(b) -> void:
	var s := 0.0
	while str(b.take.get("kind", "")) == "step" and s < 2.0:
		await process_frame
		s += 1.0 / 30.0


func _dist() -> float:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return Vector2(a.position.x - c.position.x, a.position.z - c.position.z).length()


func _shoot() -> void:
	t += 1.0 / 30.0
	if DisplayServer.get_name() == "headless":
		return   # a dry run: no pictures
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	if img == null:
		return
	img.resize(W, H, Image.INTERPOLATE_BILINEAR)
	img.save_jpg(frames_dir.path_join("f_%04d.jpg" % n), 0.88)
	n += 1
