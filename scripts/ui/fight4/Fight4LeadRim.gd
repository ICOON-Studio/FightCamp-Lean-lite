extends Control
## HUDC6 (S597, critic 5 item 4 + his mark 06 "can the arrows be replaced with like a punch thrown to the direction ? it looks
## cheap effects"; his 4 Dec "stop using this annoying glow"): HUDC5's 6 px silhouette rim round the leader read as a ragged
## sticker outline, so it is gone. While a man leads, a FLAT ELLIPSE in his corner colour lies on the canvas under his boots
## (5 stage px thick, hard edge, no glow), drawn BEHIND both men (a child of the ring's fx_layer, under the men). The moment the
## lead changes, Fight4FxLooks._look_thrust throws the flat punch shape. Only on the waiting pictures (each man his own layer,
## Fight4Ring.lb / lr); on a pair picture (an exchange playing) it hides.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const LINE := 5.0 / Kit.RING_SCALE    # 5 stage px, in ring px
const ALPHA := 1.0

var ring: Control
var k := -1                # who leads (0 you, 1 him), -1 none (the corner, the end)
var shows := 0             # tests: frames the mark was drawn
var at := Rect2()          # the ellipse's box (ring px): tests


func _init(r: Control) -> void:
	ring = r
	name = "LeadRim"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	visible = false


func lead(who: int) -> void:
	k = who
	_sync()


## the leader's own layer, or null (a pair picture, nobody leads, no picture yet)
func source() -> TextureRect:
	if k < 0 or ring == null:
		return null
	var t = ring.get("lb") if k == 0 else ring.get("lr")
	if t is TextureRect and (t as TextureRect).visible and (t as TextureRect).texture != null:
		return t
	return null


func _process(_d: float) -> void:
	_sync()


func _sync() -> void:
	var src := source()
	visible = src != null
	if src == null:
		return
	shows += 1
	var r := _feet(src)
	if r != at:
		at = r
		queue_redraw()


## under his boots: the boots the shadow layer drew for his layer (Fight4Shadows slots lb / lr), else the picture's foot line
func _feet(src: TextureRect) -> Rect2:
	var sh = ring.get("shadows") if ring != null else null
	var boots: Array = []
	if sh is Node and is_instance_valid(sh) and "slots" in sh:
		boots = sh.slots.get("lb" if k == 0 else "lr", [])
	if boots.size():
		var x0 := INF
		var x1 := -INF
		var y := 0.0
		for b in boots:
			x0 = minf(x0, (b[0] as Vector2).x - float(b[1]))
			x1 = maxf(x1, (b[0] as Vector2).x + float(b[1]))
			y = maxf(y, (b[0] as Vector2).y)
		var w := maxf(80.0, x1 - x0 + 40.0)
		return Rect2((x0 + x1) * 0.5 - w * 0.5, y - 14.0, w, 28.0)
	var c := src.position + Vector2(src.size.x * 0.5, src.size.y * 0.94)
	return Rect2(c.x - src.size.x * 0.22, c.y - 14.0, src.size.x * 0.44, 28.0)


func _draw() -> void:
	if at.size.x <= 0.0:
		return
	var pts := PackedVector2Array()
	var c := at.get_center()
	for i in 49:
		var a := TAU * float(i) / 48.0
		pts.append(c + Vector2(cos(a) * at.size.x * 0.5, sin(a) * at.size.y * 0.5))
	var col: Color = Kit.ME if k == 0 else Kit.HIM
	draw_polyline(pts, Color(col, ALPHA), LINE, false)
