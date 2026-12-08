extends Control
## MMAPORT4 (S607): one main-menu item (menu.css .mi): the name in Bebas 82, a blue|red skewed bar that slides under the chosen one,
## its line under it; a locked item is dim with its SOON tag and shows its line on hover. Hover chooses, click goes.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const INK := Color("#e8edf5")

var front = null
var idx := 0
var data: Dictionary = {}
var bar: Polygon2D
var name_l: Label
var line_l: Label
var _on := false


func setup(f, i: int, m: Dictionary) -> void:
	front = f
	idx = i
	data = m
	name = "mi_" + str(m.id)
	size = Vector2(760, 86)
	mouse_filter = Control.MOUSE_FILTER_STOP
	bar = Polygon2D.new()
	var sk: float = tan(deg_to_rad(16.0)) * 66.0
	bar.polygon = PackedVector2Array([Vector2(sk, 0), Vector2(1, 0), Vector2(1 - sk, 66), Vector2(0, 66)])
	bar.position = Vector2(-36, 10)
	bar.scale = Vector2(0, 1)
	add_child(bar)
	name_l = K.lab(self, str(m.name), Vector2(0, 2), Vector2(740, 84), "b", 82, Color(INK, 0.2 if m.get("locked", false) else 0.5), 0)
	if m.get("locked", false):
		var w: float = name_l.get_theme_font("font").get_string_size(str(m.name), HORIZONTAL_ALIGNMENT_LEFT, -1, 82).x
		var tag := K.lab(self, "SOON", Vector2(w + 16, 26), Vector2(70, 26), "b", 20, Color("#8a97ad"), 1)
		var sb := StyleBoxFlat.new()
		sb.bg_color = Color(0, 0, 0, 0)
		sb.border_color = Color("#3a4760")
		sb.set_border_width_all(1)
		tag.add_theme_stylebox_override("normal", sb)
	line_l = K.lab(self, str(m.line), Vector2(28, 84), Vector2(740, 30), "rb", 21, Color("#c9d2df"), 0)
	line_l.modulate.a = 0.0
	mouse_entered.connect(func():
		if data.get("locked", false):
			line_l.modulate.a = 0.8
		else:
			front.hover_item(idx))
	mouse_exited.connect(func():
		if data.get("locked", false):
			line_l.modulate.a = 0.0)



func set_focus(on: bool, anim: bool) -> void:
	_on = on
	var w: float = name_l.get_theme_font("font").get_string_size(str(data.name), HORIZONTAL_ALIGNMENT_LEFT, -1, 82).x + 92.0
	_split(w)
	var col: Color = Color.WHITE if on else Color(INK, 0.5)
	size.y = 140.0 if on else 86.0
	if not anim:
		bar.scale.x = 1.0 if on else 0.0
		name_l.position.x = 26.0 if on else 0.0
		name_l.add_theme_color_override("font_color", col)
		line_l.modulate.a = 1.0 if on else 0.0
		return
	var tw := create_tween().set_parallel(true)
	tw.tween_property(bar, "scale:x", 1.0 if on else 0.0, 0.3).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
	tw.tween_property(name_l, "position:x", 26.0 if on else 0.0, 0.28).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_property(line_l, "modulate:a", 1.0 if on else 0.0, 0.25)
	name_l.add_theme_color_override("font_color", col)


## the bar is two flat halves (no gradient): a hard split at its middle
func _split(w: float) -> void:
	for c in bar.get_children():
		c.queue_free()
	var sk: float = tan(deg_to_rad(16.0)) * 66.0
	bar.polygon = PackedVector2Array([Vector2(sk, 0), Vector2(w / 2, 0), Vector2(w / 2 - sk, 66), Vector2(0, 66)])
	bar.color = Color("#3d7fe0")
	var r := Polygon2D.new()
	r.polygon = PackedVector2Array([Vector2(w / 2, 0), Vector2(w, 0), Vector2(w - sk, 66), Vector2(w / 2 - sk, 66)])
	r.color = Color("#d9534a")
	bar.add_child(r)


func enter(delay: float) -> void:
	modulate.a = 0.0
	var x0: float = position.x
	position.x -= 110
	var tw := create_tween()
	tw.tween_interval(delay)
	tw.tween_property(self, "position:x", x0, 0.55).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(self, "modulate:a", 1.0, 0.4)


func _gui_input(e: InputEvent) -> void:
	if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and not data.get("locked", false):
		accept_event()
		front.go(str(data.id))
