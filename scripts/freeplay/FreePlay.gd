extends Control
## FREEPLAY1 (S597, owner: "would it be possible to give player free control of the fighter in an empty ring to move him
## and do the punches etc" - "Yes, build it"): TITLE > FREE PLAY. The 3D ring, one boxer, a heavy bag at the far side.
## WASD move (relative to the bag: W in, S out, A / D circle), SHIFT a quicker step, J jab, K cross, U lead hook,
## I rear hook, O uppercut, L body shot, S held + a punch = to the body, SPACE guard, H the key card, ESC back,
## mouse wheel zoom. A pad works too (FreeKeys). A sandbox: no rules read, no save written.
## Scripted runs (the test, the film) call press / hold on the boxer, as the keys do; the keys are then not read.
##   FreePlay.open(host, spec := {}) -> FreePlay

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")
const FreeLens := preload("res://scripts/freeplay/FreeLens.gd")
const FreeHud := preload("res://scripts/freeplay/FreeHud.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const FreeTakesPanel := preload("res://scripts/freeplay/FreeTakesPanel.gd")
## PRACTICE1 (S604): spec {"room": "practice"} (the title's FREE PLAY) = the practice room: the dummy, Q / E / C / R defence,
## P the overhand, F1 / F2 / F3 the dummy's switches, the right mouse button (or the right stick) turns the camera, V the
## ring camera, T the takes panel (FreeTakesPanel).

var ring: Node3D
var hud: Control
var vp: SubViewport
var scripted := false
var spec: Dictionary = {}
var panel: FreeTakesPanel
var _tap_dir := ""           # SHIFT + a direction: which direction, and for how long (a tap defends, a hold walks)
var _tap_t := 0.0
var _pad_last := ""          # the pad's chord last frame, and the frame a face button went down (Part 4)
var _pad_since := -1


static func open(host: Node, the_spec: Dictionary = {}) -> Control:
	var v: Control = load("res://scenes/freeplay/FreePlay.tscn").instantiate()
	v.set("spec", the_spec)
	host.add_child(v)
	return v


func _ready() -> void:
	name = "FreePlay"
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	K.ensure()
	var bg := ColorRect.new()
	bg.color = Color(0.03, 0.04, 0.06)
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bg)
	var holder := SubViewportContainer.new()
	holder.name = "RingView"
	holder.stretch = true
	holder.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	holder.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(holder)
	vp = SubViewport.new()
	vp.own_world_3d = true
	vp.msaa_3d = Viewport.MSAA_4X
	holder.add_child(vp)
	ring = FreeRing.new()
	ring.name = "FreeRing"
	vp.add_child(ring)
	ring.with_picture = DisplayServer.get_name() != "headless"
	ring.setup(spec)
	if DisplayServer.get_name() == "headless":
		ring.boxer.quiet = true
	hud = FreeHud.new()
	hud.name = "FreeHud"
	add_child(hud)
	hud.setup(self)
	panel = FreeTakesPanel.new()
	add_child(panel)
	panel.setup(self)
	if get_viewport() != null:
		get_viewport().gui_release_focus()   # SPACE must not press the title's button underneath


func _process(delta: float) -> void:
	if scripted:
		return
	ring.lens.stick(Input.get_joy_axis(0, JOY_AXIS_RIGHT_X), Input.get_joy_axis(0, JOY_AXIS_RIGHT_Y), delta)
	if panel.visible:
		return
	# THE KEYS FOLLOW THE PICTURE (S615b, from the owner's own S609 words: "in the practice room when i press w it goes left
	# and to move forward i need to press d"). The lens decides what a move key means:
	#   camera A (behind the shoulder, locked on the opponent): the keys are read from HIM - W closes the gap, S opens it,
	#     A / D circle him - whatever the lens does, because the lens is on the pair's own line.
	#   camera B (side-on) and the films' fixed lens: the keys are read from the SCREEN (CAMPAD1's own mapping, steps_for) -
	#     W walks him away from the camera, S toward it (the circle), A / D across the picture, and the key pointing at the
	#     opponent's side of the screen closes the gap.
	# V re-reads the keys held at that moment on the next frame, so nothing has to be re-pressed and nothing jumps (a held
	# key only decides which STEP is taken next; he is never moved by the key itself).
	var raw := {}
	for a in K.STEP_KEYS:
		raw[a] = Input.is_action_pressed(a)
	var steps: Dictionary = raw if str(ring.lens.mode) == "A" else steps_for(raw)
	for a in K.STEP_KEYS:
		var on := bool(steps.get(a, false))
		if on != bool(ring.boxer.held.get(a, false)):
			ring.boxer.hold(a, on)
	for a in ["fp_quick", "fp_guard"]:
		var on2 := Input.is_action_pressed(a)
		if on2 != bool(ring.boxer.held.get(a, false)):
			ring.boxer.hold(a, on2)
	_shield(delta)
	_pad()


## PRACTICE2 (Part 4): SHIFT (or LT) with a direction: a TAP is the defence move, a HOLD is the quick walk (the brief).
## The defence has no key of its own - SHIFT and the direction are read together here (the card's "SHIFT + a direction"
## row). Held for less than TAP_S it is a tap and the defence plays the moment he lets go (a dodge is a dodge, a step into
## it and away); held longer it is the quick walk and nothing else happens. The step keys walk the whole time, so a
## defence is never cut by a step and a tap that keeps walking is the defence's own step.
func _shield(delta: float) -> void:
	var quick := Input.is_action_pressed("fp_quick")
	var dirs: Array = []
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right"]:
		if Input.is_action_pressed(a):
			dirs.append(a)
	if quick and dirs.size() == 1:
		if _tap_dir == "":
			_tap_dir = str(dirs[0])
			_tap_t = 0.0
		else:
			_tap_t += delta
		return
	if _tap_dir != "":
		if _tap_t < K.TAP_S:
			ring.boxer.press(K.defence_of(_tap_dir == "fp_forward", _tap_dir == "fp_back",
				_tap_dir == "fp_left", _tap_dir == "fp_right"))
		_tap_dir = ""
		_tap_t = 0.0


## PRACTICE2 (Part 4): the pad's face buttons, which are a CHORD and so cannot be an InputMap event: X jab, Y cross,
## A lead hook, B rear hook, A + X lead uppercut, B + Y rear uppercut, RB + Y the overhand (K.pad_punch). A single button
## waits CHORD_FRAMES for its partner before it throws, so pressing A and X together never throws a hook first.
func _pad() -> void:
	var want := K.pad_punch(Input.is_joy_button_pressed(0, JOY_BUTTON_A), Input.is_joy_button_pressed(0, JOY_BUTTON_X),
		Input.is_joy_button_pressed(0, JOY_BUTTON_B), Input.is_joy_button_pressed(0, JOY_BUTTON_Y),
		Input.is_joy_button_pressed(0, JOY_BUTTON_RIGHT_SHOULDER))
	if want == "":
		_pad_last = ""
		_pad_since = -1
		return
	var frame := Engine.get_process_frames()
	if _pad_since < 0:
		_pad_since = frame
	if _pad_last == "" and frame - _pad_since < K.CHORD_FRAMES and want in ["fp_jab", "fp_cross", "fp_lead_hook", "fp_rear_hook"]:
		return
	if want != _pad_last:
		_pad_last = want
		ring.boxer.press(want, Input.is_joy_button_pressed(0, JOY_BUTTON_LEFT_SHOULDER))


## CAMPAD1 (S609): the four move keys as the player sees the screen -> the steps round the man (FreeKeys.camera_keys).
## PRACTICE2b (S615): this IS the practice room's key reading whenever the lens is not camera A - on the side-on lens the
## picture is what he steers by (the owner's S609 words: "when i press w it goes left"), so W walks him away from the
## camera, S toward it and A / D across the picture. Camera A is locked on the opponent on the pair's own line, so there
## the keys are read from HIM instead and this is not used.
func steps_for(raw: Dictionary) -> Dictionary:
	var b = ring.boxer
	if ring.camera == null or b == null or b.node == null or b.bag == null:
		return raw
	var to: Vector3 = b.bag.global_position - b.node.global_position
	return K.camera_keys(raw, ring.camera.global_transform.basis, to, Vector3(to.z, 0.0, -to.x))


func _input(e: InputEvent) -> void:
	if scripted or not is_visible_in_tree():
		return
	# PRACTICE2 (Part 3): the old right-mouse drag is gone (the right button is a punch now). The mouse and the right stick
	# only NUDGE camera A, which settles back behind him by itself.
	if e is InputEventMouseMotion and not panel.visible:
		ring.lens.nudge_by(e.relative.x * FreeLens.NUDGE_PER_PX)
		return
	if e is InputEventMouseButton and e.pressed:
		if e.button_index == MOUSE_BUTTON_WHEEL_UP:
			ring.zoom_by(1.0)
			return
		elif e.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			ring.zoom_by(-1.0)
			return
		# PRACTICE2 (Part 4): a mouse button is a HAND - the left button the lead hand, the right the rear one. E and Q held
		# change what that hand throws (a hook, an uppercut), CTRL sends it to the body. This is the whole punch keyboard.
		if K.MOUSE_HAND.has(e.button_index) and not panel.visible:
			var hand: String = K.MOUSE_HAND[e.button_index]
			var a := K.mouse_punch(hand, Input.is_action_pressed("fp_hook_mod"), Input.is_action_pressed("fp_upper_mod"),
				Input.is_action_pressed(K.BODY_MOD))
			ring.boxer.press(a, Input.is_action_pressed(K.BODY_MOD))
			get_viewport().set_input_as_handled()
			return
	if e.is_echo():
		return
	if e.is_action_pressed("fp_takes"):
		panel.toggle()
		get_viewport().set_input_as_handled()
		return
	if panel.visible:
		if e.is_action_pressed("fp_back_out"):
			panel.toggle()
			get_viewport().set_input_as_handled()
		elif e is InputEventKey and e.pressed and panel.key(e):
			get_viewport().set_input_as_handled()
		return
	if e.is_action_pressed("fp_lens"):
		var m: String = ring.lens.toggle()
		ring.lens.save_choice()   # the room opens on the camera he used last
		hud.flash("camera " + m + (" - behind the shoulder" if m == "A" else " - side-on"))
		get_viewport().set_input_as_handled()
		return
	for sw in [["fp_dummy_jab", "jabs"], ["fp_dummy_move", "moves"], ["fp_dummy_cover", "covers"]]:
		if e.is_action_pressed(sw[0]) and ring.dummy != null:
			ring.dummy.set_switch(sw[1], not bool(ring.dummy.get(sw[1])))
			get_viewport().set_input_as_handled()
			return
	if e.is_action_pressed("fp_overhand"):
		ring.boxer.press("fp_overhand", Input.is_action_pressed(K.BODY_MOD))
		get_viewport().set_input_as_handled()
		return
	if e.is_action_pressed("fp_keys"):
		hud.toggle_card()
		get_viewport().set_input_as_handled()
	elif e.is_action_pressed("fp_back_out"):
		get_viewport().set_input_as_handled()
		close()
	elif e is InputEventKey or e is InputEventJoypadButton:
		for a in ["fp_forward", "fp_back", "fp_left", "fp_right", "fp_quick", "fp_guard"]:
			if e.is_action(a):
				get_viewport().set_input_as_handled()   # held keys are read in _process; never the GUI's
				return


func close() -> void:
	queue_free()
