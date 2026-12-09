extends Control
## FREEPLAY1 (S597, owner: "would it be possible to give player free control of the fighter in an empty ring to move him
## and do the punches etc" - "Yes, build it"): TITLE > FREE PLAY. The 3D ring, one boxer, a heavy bag at the far side.
## WASD move (relative to the bag: W in, S out, A / D circle), SHIFT a quicker step, J jab, K cross, U lead hook,
## I rear hook, O uppercut, L body shot, S held + a punch = to the body, SPACE guard, H the key card, ESC back,
## mouse wheel zoom. A pad works too (FreeKeys). A sandbox: no rules read, no save written.
## Scripted runs (the test, the film) call press / hold on the boxer, as the keys do; the keys are then not read.
##   FreePlay.open(host, spec := {}) -> FreePlay

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")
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
var _turning := false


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
	var raw := {}
	for a in K.STEP_KEYS:
		raw[a] = Input.is_action_pressed(a)
	var want := steps_for(raw)   # CAMPAD1: W away from the camera, A / D screen left / right
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right", "fp_quick", "fp_guard"]:
		var on := bool(want[a]) if want.has(a) else Input.is_action_pressed(a)
		if on != bool(ring.boxer.held.get(a, false)):
			ring.boxer.hold(a, on)


## CAMPAD1 (S609): the four move keys as the player sees the screen -> the steps round the man (FreeKeys.camera_keys).
func steps_for(raw: Dictionary) -> Dictionary:
	var b = ring.boxer
	if ring.camera == null or b == null or b.node == null or b.bag == null:
		return raw
	var to: Vector3 = b.bag.global_position - b.node.global_position
	return K.camera_keys(raw, ring.camera.global_transform.basis, to, Vector3(to.z, 0.0, -to.x))


func _input(e: InputEvent) -> void:
	if scripted or not is_visible_in_tree():
		return
	if e is InputEventMouseButton and e.button_index == MOUSE_BUTTON_RIGHT:
		_turning = e.pressed
		return
	if e is InputEventMouseMotion and _turning:
		ring.lens.orbit(e.relative.x, e.relative.y)
		return
	if e is InputEventMouseButton and e.pressed:
		if e.button_index == MOUSE_BUTTON_WHEEL_UP:
			ring.zoom_by(1.0)
		elif e.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			ring.zoom_by(-1.0)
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
		hud.flash("camera: " + ring.lens.toggle())
		get_viewport().set_input_as_handled()
		return
	for sw in [["fp_dummy_jab", "jabs"], ["fp_dummy_move", "moves"], ["fp_dummy_cover", "covers"]]:
		if e.is_action_pressed(sw[0]) and ring.dummy != null:
			ring.dummy.set_switch(sw[1], not bool(ring.dummy.get(sw[1])))
			get_viewport().set_input_as_handled()
			return
	for a in K.PUNCHES.keys() + K.PRESS_KEYS:
		if e.is_action_pressed(a):
			ring.boxer.press(a)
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
