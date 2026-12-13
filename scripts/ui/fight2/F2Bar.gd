extends Control
## FIGHT2PORT3B: a bar that moves to its new value (the owner's rule: every bar animates) - one long bar (health) or pips
## (breath, the knockdown blocks, the Lock). Display only: the number beside it is the page's own.
## F2LAYOUT2: `right` = it fills from its right end (his plate); `aim` = what the card he points at would make of it: the part it
## would take is striped, the part it would add is striped or (add_rim) an empty frame.

const TIME_S := 0.35
const STRIPE := 4.5

var value := 0.0:
	set(v):
		value = v
		queue_redraw()
var aim := -1.0:          # -1 = he points at nothing that moves this bar
	set(v):
		aim = v
		queue_redraw()
var most := 1.0
var pip := Vector2.ZERO   # a pip's size; zero = one long bar
var gap := 4.0
var right := false
var on_col := Color()
var off_col := Color()
var use := [Color(), Color()]   # the two stripes of what it would take
var add := [Color(), Color()]   # ... and of what it would add
var add_rim := false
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


## how wide `n` pips are
static func wide(n: int, pip_w: float, pip_gap: float) -> float:
	return n * pip_w + maxf(0.0, n - 1.0) * pip_gap


func _draw() -> void:
	if pip == Vector2.ZERO:
		draw_rect(Rect2(Vector2.ZERO, size), off_col)
		draw_rect(_span(0.0, value), on_col)
		if aim >= 0.0 and aim < goal:
			_stripes(_span(aim, goal), use)
		return
	for i in int(most):
		var x := i * (pip.x + gap)
		if right:
			x = size.x - pip.x - x
		var r := Rect2(Vector2(x, 0), pip)
		draw_rect(r, off_col)
		var k := clampf(value - i, 0.0, 1.0)
		if k > 0.0:
			draw_rect(Rect2(x + (pip.x * (1.0 - k) if right else 0.0), 0, pip.x * k, pip.y), on_col)
		if aim >= 0.0 and i >= aim and i < goal:
			_stripes(r, use)
		elif aim > goal and i >= goal and i < aim:
			if add_rim:
				draw_rect(r.grow(-1.0), add[0], false, 2.0)
			else:
				_stripes(r, add)


func _span(from: float, till: float) -> Rect2:
	var a := size.x * clampf(from / maxf(most, 1.0), 0.0, 1.0)
	var b := size.x * clampf(till / maxf(most, 1.0), 0.0, 1.0)
	return Rect2(size.x - b if right else a, 0, b - a, size.y)


func _stripes(r: Rect2, cols: Array) -> void:
	if r.size.x < 1.0:
		return
	draw_rect(r, cols[1])
	var lean := r.size.y * 0.58
	var frame := PackedVector2Array([r.position, Vector2(r.end.x, r.position.y), r.end, Vector2(r.position.x, r.end.y)])
	var x := r.position.x - lean
	while x < r.end.x:
		var band := PackedVector2Array([Vector2(x + lean, r.position.y), Vector2(x + lean + STRIPE, r.position.y), Vector2(x + STRIPE, r.end.y), Vector2(x, r.end.y)])
		for p in Geometry2D.intersect_polygons(frame, band):
			if p.size() >= 3 and not Geometry2D.triangulate_polygon(p).is_empty():
				draw_colored_polygon(p, cols[0])
		x += STRIPE * 2.0
