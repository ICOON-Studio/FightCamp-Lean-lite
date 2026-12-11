extends SceneTree
## PRACTICE2 (S615, part 5): the films on the two cameras the owner asked for, driven through the REAL KEYS the one table
## binds (mouse buttons for the hands, E / Q held to change what that hand throws, CTRL to the body, SHIFT for the loose
## gear and for a tapped defence, SPACE, F1-F3) - so the film is evidence of the keys as well as of the reach.
## One lens a run, no cuts: "A" = behind his fighter's shoulder (the lens follows the pair; the mouse / right stick only
## nudge it), "B" = side-on to the pair. Real speed, --fixed-fps 30, every picture saved (1280x720 jpg), stitched at 30 a
## second by ffmpeg. Prints FILMEVENT lines (each punch's outcome), the lens it ran and PRACTICE2FILM frames=N.
##   python ops/Tools/godot_slot.py run --who ziva -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path .
##       --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 30
##       --script res://scripts/freeplay/Practice2Film.gd -- <frames_dir> <A|B>

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const W := 1280
const H := 720

## [what, value]: hold / let a real action; press a real key; throw a row (through the mouse hands); tap = SHIFT + a
## direction held briefly (the defence); guard s; walk_to m (the gap he walks to with the real keys); switch the dummy
const PLAN := [
	["wait", 1.4],
	["key", KEY_H],                                        # the card up (the one table that draws it)
	["hold", ["fp_forward"], 1.0],                         # forward closes the gap
	["hold", ["fp_left"], 1.5],                            # left circles him
	["hold", ["fp_right"], 1.5],                           # right circles him
	["hold", ["fp_back"], 1.0],                            # back opens it
	["hold", ["fp_forward", "fp_quick"], 1.0],             # the loose gear: quick steps
	["wait", 0.5],
	# THE PUNCHES, EACH FROM BEYOND ITS OWN MEASURED BAND: main's room reached nothing from here (the uppercut reached
	# nothing at all), this room turns him and takes the step the take needs, then it lands.
	["from", "fp_uppercut", false, 0.02], ["wait", 1.5],
	["from", "fp_upper_l", false, 0.02], ["wait", 1.5],
	["key", KEY_H],
	["from", "fp_jab", false, 0.02], ["wait", 1.3], ["from", "fp_cross", false, 0.02], ["wait", 1.4],
	["from", "fp_lead_hook", false, 0.02], ["wait", 1.5],
	["from", "fp_rear_hook", false, 0.02], ["wait", 1.5],
	["from", "fp_jab", true, 0.02], ["wait", 1.3], ["from", "fp_cross", true, 0.02], ["wait", 1.4],      # CTRL: the body
	["from", "fp_overhand", false, 0.02], ["wait", 1.8],
	# beyond a step's own travel: it does not reach, and the room throws it in the air rather than sliding him in
	["from", "fp_jab", false, 0.75], ["wait", 1.6],
	# the defence (a TAP of SHIFT + a direction), the guard, the dummy's own switches
	["walk_to", 1.15], ["tap", "fp_left"], ["wait", 1.3], ["tap", "fp_back"], ["wait", 1.3],
	["guard", 1.2], ["key", KEY_F1], ["wait", 2.2], ["tap", "fp_slip_l"], ["key", KEY_F1], ["wait", 1.0],
	["walk_to", 0.95], ["key", KEY_F3], ["key", KEY_H], ["throw", "fp_jab", false], ["wait", 1.5], ["key", KEY_F3], ["wait", 1.2],
]

var fp: Control
var frames_dir := ""
var lens := "A"
var n := 0
var t := 0.0
var _frames := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	frames_dir = str(args[0]) if args.size() > 0 else "user://practice2_frames"
	lens = str(args[1]).to_upper() if args.size() > 1 else "A"
	DirAccess.make_dir_recursive_absolute(frames_dir)
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root, {"room": "practice", "settings_path": "user://practice2_film.cfg"})
	fp.scripted = false   # the film drives the REAL keys: the room must read them (scripted = a caller driving press())
	for i in 20:   # the room builds on its first frames, the lens and the bounce settle
		await process_frame
	fp.ring.lens.mode = lens
	fp.ring.lens.turn = 0.0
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
	print("PRACTICE2FILM camera=%s frames=%d secs=%.1f thrown=%d landed=%d blocked=%d rocks=%d his_jabs=%d slipped=%d taken=%d" % [
		lens, n, t, b.thrown, b.landed, b.blocked, d.rocks, d.his_jabs, d.slips, fp.ring.hits_taken])
	quit(0)


## Never hangs: 150 s of frames is the most a film can be (S615b: the walk approaches every row from the outside, which
## costs a few seconds a row - 90 s cut the last three rows off).
func _guard() -> void:
	_frames += 1
	if _frames > 4500:
		print("PRACTICE2FILM STOPPED at %d frames (t=%.1f)" % [_frames, t])
		quit(2)


func _wait(s: float) -> void:
	var until := t + s
	while t < until:
		await process_frame


## A real key event (the card, the lens, the dummy's switches: the keys the room reads in _input).
func _key(code: Key) -> void:
	var e := InputEventKey.new()
	e.physical_keycode = code
	e.pressed = true
	Input.parse_input_event(e)
	await process_frame
	e = InputEventKey.new()
	e.physical_keycode = code
	e.pressed = false
	Input.parse_input_event(e)
	await process_frame


## A real mouse click with the modifiers that make it what the card says it is.
func _throw(action: String, body: bool) -> void:
	var mouse := MOUSE_BUTTON_LEFT if action in ["fp_jab", "fp_lead_hook", "fp_upper_l"] else MOUSE_BUTTON_RIGHT
	if body:
		Input.action_press(K.BODY_MOD)
	if action in ["fp_lead_hook", "fp_rear_hook"]:
		Input.action_press("fp_hook_mod")
	elif action in ["fp_upper_l", "fp_uppercut"]:
		Input.action_press("fp_upper_mod")
	await process_frame
	if action == "fp_overhand":
		var k := InputEventKey.new()
		k.physical_keycode = KEY_F
		k.pressed = true
		Input.parse_input_event(k)
		await process_frame
		k = InputEventKey.new()
		k.physical_keycode = KEY_F
		k.pressed = false
		Input.parse_input_event(k)
	else:
		var e := InputEventMouseButton.new()
		e.button_index = mouse
		e.pressed = true
		Input.parse_input_event(e)
		await process_frame
		e = InputEventMouseButton.new()
		e.button_index = mouse
		e.pressed = false
		Input.parse_input_event(e)
	await process_frame
	if action in ["fp_lead_hook", "fp_rear_hook"]:
		Input.action_release("fp_hook_mod")
	elif action in ["fp_upper_l", "fp_uppercut"]:
		Input.action_release("fp_upper_mod")
	if body:
		Input.action_release(K.BODY_MOD)


## SHIFT + a direction held a moment and let go: the TAP the card says is the defence (a hold would be the quick walk).
func _tap(what: String) -> void:
	# the direction the card's "SHIFT + a direction" row asks for: a direction, or the defence it plays
	var dir := what
	if not K.DEFENCE_DIR.values().has(what):
		dir = what
	else:
		for d in K.DEFENCE_DIR:
			if str(K.DEFENCE_DIR[d]) == what:
				dir = str(d)
	if not ["fp_forward", "fp_back", "fp_left", "fp_right"].has(dir):
		dir = "fp_forward"
	Input.action_press("fp_quick")
	Input.action_press(dir)
	await _wait(0.10)
	Input.action_release("fp_quick")
	Input.action_release(dir)
	await process_frame


func _hold(keys: Array, secs: float) -> void:
	for k in keys:
		Input.action_press(str(k))
	await _wait(secs)
	for k in keys:
		Input.action_release(str(k))
	await _settle()


func _run() -> void:
	var b = fp.ring.boxer
	var d = fp.ring.dummy
	for step in PLAN:
		print("FILMSTEP %.2f %s" % [t, str(step)])
		match str(step[0]):
			"wait":
				await _wait(float(step[1]))
			"key":
				await _key(step[1])
			"throw":
				await _throw(str(step[1]), bool(step[2]))
			"tap":
				await _tap(str(step[1]))
			"guard":
				Input.action_press("fp_guard")
				await _wait(float(step[1]))
				Input.action_release("fp_guard")
			"switch":
				d.set_switch(str(step[1]), bool(step[2]))
			"hold":
				await _hold(step[1], float(step[2]))
			"walk_to":
				await _walk_to(float(step[1]))
			"from":
				# the row's own measured band (FreeRing.reach_of) plus an offset: beyond the far end of its band the
				# step in is what makes it land, past its travel it cannot reach at all
				var band: Array = fp.ring.reach_of(str(step[1]), bool(step[2]))
				await _walk_to((float(band[1]) + float(step[3])) if band.size() > 1 else 1.3)
				var bx = fp.ring.boxer
				print("FILMAIM camera=%s %s gap %.2f off %.0f deg" % [lens, str(step[1]), _dist(), rad_to_deg(bx._off_mark())])
				await _throw(str(step[1]), bool(step[2]))


## Walk with the real key until the gap is what he asked for - from OUTSIDE, one step beyond it (S615b: a step in flight
## finishes after the key is let go, so aiming at the distance itself left him up to 0.2 m short of it on both lenses and
## four rows of the plan missed). WHICH KEY IS "AT HIM" DEPENDS ON THE LENS (the keys follow the picture): on A the forward
## key, and on B the key whose side of the PICTURE he is on - a player on the side-on lens presses the key his man appears
## on, and pressing W there walks him across the screen, which is the bug CAMPAD1 was.
func _walk_to(want: float) -> void:
	if _dist() < want + 0.30:
		await _walk_dir(want + 0.45, false)   # out, a step past it: outward is always safe
	await _walk_dir(want, true)               # then in, so the step that finishes lands him ON it from the inside
	print("FILMWALK camera=%s want %.2f got %.2f (%+.2f)" % [lens, want, _dist(), _dist() - want])


## Hold the one real key that walks him at the man (closing) or away from him until the gap is past `target`.
func _walk_dir(target: float, closing: bool) -> void:
	var key := _at_him_key(closing)
	Input.action_press(key)
	var s := 0.0
	while (closing and _dist() > target) or (not closing and _dist() < target):
		await process_frame
		s += 1.0 / 30.0
		if s > 6.0:
			break
	Input.action_release(key)
	await _settle()


## The move key a player presses to walk his fighter AT the opponent (sign > 0) or away from him (sign < 0) on the lens he
## is on: on A the keys are the opponent's own, on B they are the picture's.
func _at_him_key(closing: bool) -> String:
	if str(fp.ring.lens.mode) == "A":
		return "fp_forward" if closing else "fp_back"
	var basis: Basis = (fp.ring.camera as Camera3D).global_transform.basis
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	var to := Vector3(c.position.x - a.position.x, 0.0, c.position.z - a.position.z).normalized()
	var right := Vector3(basis.x.x, 0.0, basis.x.z).normalized()
	var away := Vector3(-basis.z.x, 0.0, -basis.z.z).normalized()
	var v := Vector2(to.dot(right), to.dot(away)) * (1.0 if closing else -1.0)
	if absf(v.x) > absf(v.y):
		return "fp_right" if v.x > 0.0 else "fp_left"
	return "fp_forward" if v.y > 0.0 else "fp_back"


func _settle() -> void:
	var s := 0.0
	while str(fp.ring.boxer.take.get("kind", "")) == "step" and s < 2.0:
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
