extends Control
## FIGHT2PORT3B: a bar that moves to its new value (the owner's rule: every bar animates) - one long bar (health) or pips
## (breath, the Lock). Display only: the number beside it is the page's own.

const TIME_S := 0.35

var value := 0.0:
	set(v):
		value = v
		queue_redraw()
var most := 1.0
var pip := Vector2.ZERO   # a pip's size; zero = one long bar
var gap := 4.0
var on_col := Color()
var off_col := Color()
var goal := 0.0
var _tw: Tween = null


static func make(parent: Node, r: Rect2, max_value: float, on: Color, off: Color, pip_size: Vector2 = Vector2.ZERO, pip_gap: float = 4.0) -> Control:
	var b = new()
	b.position = r.position
	b.size = r.size
	b.most = max_value
	b.on_col = on
	b.off_col = off
	b.pip = pip_size
	b.gap = pip_gap
	b.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(b)
	return b


func to(v: float, now: bool = false) -> void:
	if v == goal and not now:
		return
	goal = v
	if _tw != null:
		_tw.kill()
		_tw = null
	if now or not is_inside_tree():
		value = v
		return
	_tw = create_tween().set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	_tw.tween_property(self, "value", v, TIME_S)


func _draw() -> void:
	if pip == Vector2.ZERO:
		draw_rect(Rect2(Vector2.ZERO, size), off_col)
		draw_rect(Rect2(0, 0, size.x * clampf(value / maxf(most, 1.0), 0.0, 1.0), size.y), on_col)
		return
	for i in int(most):
		var x := i * (pip.x + gap)
		draw_rect(Rect2(x, 0, pip.x, pip.y), off_col)
		var k := clampf(value - i, 0.0, 1.0)
		if k > 0.0:
			draw_rect(Rect2(x, 0, pip.x * k, pip.y), on_col)
