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

var ring: Node3D
var hud: Control
var vp: SubViewport
var scripted := false
var spec: Dictionary = {}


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
	if get_viewport() != null:
		get_viewport().gui_release_focus()   # SPACE must not press the title's button underneath


func _process(_delta: float) -> void:
	if scripted:
		return
	for a in ["fp_forward", "fp_back", "fp_left", "fp_right", "fp_quick", "fp_guard"]:
		var on := Input.is_action_pressed(a)
		if on != bool(ring.boxer.held.get(a, false)):
			ring.boxer.hold(a, on)


func _input(e: InputEvent) -> void:
	if scripted or not is_visible_in_tree():
		return
	if e is InputEventMouseButton and e.pressed:
		if e.button_index == MOUSE_BUTTON_WHEEL_UP:
			ring.zoom_by(1.0)
		elif e.button_index == MOUSE_BUTTON_WHEEL_DOWN:
			ring.zoom_by(-1.0)
		return
	if e.is_echo():
		return
	for a in K.PUNCHES:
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
