extends Control
## MMAPORT4 (S607): PAUSE over the blurred fight (menu.mjs openPause, menu.css #pause / .ppan): RESUME, SETTINGS, HOW TO PLAY, QUIT TO
## MENU; arrows / Enter / Esc. The fight waits under it (the host's paused flag stops the play-out).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const BLUR := preload("res://assets/ui/mmaduel/pc_blur.gdshader")
const PARTS := preload("res://scripts/ui/mmaduel/PCFrontParts.gd")

var front = null
var sel := 0
var rows: Array = []


func build(f, parent: Control) -> void:
	front = f
	name = "Pause"
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP
	parent.add_child(self)
	var bl := ColorRect.new()
	bl.size = size
	bl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var m := ShaderMaterial.new()
	m.shader = BLUR
	m.set_shader_parameter("lod", 2.6)
	m.set_shader_parameter("dim", 0.5)
	m.set_shader_parameter("sat", 0.6)
	bl.material = m
	add_child(bl)
	var p: Control = PARTS.frost(self, Rect2(680, 250, 560, 560), 26, 0.7)
	for lay in [[Vector2(-3, 0), Color("#3d7fe0")], [Vector2(3, 0), Color("#d9534a")], [Vector2.ZERO, Color.WHITE]]:
		K.lab(p, "PAUSED", Vector2(50, 30) + lay[0], Vector2(460, 96), "b", 92, lay[1], 0)
	var y: float = 140.0
	for i in T4.PAUSE.size():
		var it: Array = T4.PAUSE[i]
		var row := Control.new()
		row.name = "p_" + str(it[0])
		row.position = Vector2(50, y)
		row.size = Vector2(460, 64)
		row.mouse_filter = Control.MOUSE_FILTER_STOP
		p.add_child(row)
		var bar := Polygon2D.new()
		var sk: float = tan(deg_to_rad(16.0)) * 46.0
		bar.polygon = PackedVector2Array([Vector2(sk, 0), Vector2(170, 0), Vector2(170 - sk, 46), Vector2(0, 46)])
		bar.color = Color("#3d7fe0")
		var br := Polygon2D.new()
		br.polygon = PackedVector2Array([Vector2(170, 0), Vector2(340, 0), Vector2(340 - sk, 46), Vector2(170 - sk, 46)])
		br.color = Color("#d9534a")
		bar.add_child(br)
		bar.position = Vector2(-24, 8)
		bar.scale = Vector2(0, 1)
		row.add_child(bar)
		var l := K.lab(row, str(it[1]), Vector2.ZERO, Vector2(460, 62), "b", 54, Color(0.91, 0.93, 0.96, 0.55), 0)
		rows.append([row, bar, l, str(it[0])])
		row.mouse_entered.connect(func(): _mark(i))
		row.gui_input.connect(func(e: InputEvent):
			if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT:
				front.pause_act(str(it[0])))
		y += 64.0
	K.lab(p, "Esc to resume", Vector2(50, y + 18), Vector2(460, 22), "r", 16, Color("#7d8aa0"), 0)
	_mark(0)


func _mark(i: int) -> void:
	sel = i
	for j in rows.size():
		var on: bool = j == i
		var tw := create_tween().set_parallel(true)
		tw.tween_property(rows[j][1], "scale:x", 1.0 if on else 0.0, 0.28).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
		tw.tween_property(rows[j][2], "position:x", 20.0 if on else 0.0, 0.25).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		rows[j][2].add_theme_color_override("font_color", Color.WHITE if on else Color(0.91, 0.93, 0.96, 0.55))


## a key while paused: true = used
func key(k: int) -> bool:
	if k == KEY_ESCAPE:
		front.pause_act("resume")
	elif k == KEY_DOWN or k == KEY_UP:
		_mark((sel + (1 if k == KEY_DOWN else rows.size() - 1)) % rows.size())
	elif k == KEY_ENTER or k == KEY_KP_ENTER or k == KEY_SPACE:
		front.pause_act(rows[sel][3])
	return true
