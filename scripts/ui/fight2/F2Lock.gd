extends Control
## HITFX2 in the game (S624, the owner after a Lock he never saw: "i didnt eveen notice the lock on me use motion effects to link events
## in the fight"): the page's fx2.mjs lockUp / lockDown / squeeze. The Lock closes as a CHAIN on the men, one link for each step: the new
## links come down and snap shut with a thud, then fly up into the Lock's row. From two short of the tap a flat red frame stands round the
## picture for as long as he is held, harder at one short of it. Flat, a dark rim, no glow; the picture does not shake.
##   step(on, n, at, most, where)   the Lock on man `on` moved by n to `at` of `most`; where = the men on the screen
##   held(n, most)                  how close YOU are to tapping (0 = nobody has you)

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const LINK := Vector2(118, 62)
const OFF := K.TRACK
const PICTURE := Rect2(0, 110, 1920, 694)   # between the panels over the men and the hand

var quiet := false
var thud := Callable()         # (link index): the sound of one snapping shut
var row := Callable()          # (on, link index) -> its place in the Lock's row
var now := 0                   # 0 / 1 / 2: the frame
var _frame: Panel
var _beat: Tween


func build() -> void:
	name = "Lock"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)


## the frame lies under the panels: F2Screen puts it right over the cage
func frame_under(parent: Control, at: int) -> void:
	_frame = K.box(parent, PICTURE, K.CLEAR, K.DMG.darkened(0.35), 0)
	_frame.name = "Held"
	parent.move_child(_frame, at)
	_rim(0.0)


func _rim(w: float) -> void:
	var s: StyleBoxFlat = _frame.get_theme_stylebox("panel").duplicate()
	s.set_border_width_all(roundi(w))
	_frame.add_theme_stylebox_override("panel", s)
	_frame.visible = w >= 0.5


func held(n: int, most: int) -> void:
	var k := 2 if n >= most - 1 else (1 if n >= most - 2 else 0)
	if k == now or _frame == null:
		return
	var was: float = [0.0, 8.0, 16.0][now]
	now = k
	if _beat != null:
		_beat.kill()
	_frame.modulate = K.WHITE
	if quiet:
		_rim([0.0, 8.0, 16.0][k])
		return
	create_tween().tween_method(_rim, was, [0.0, 8.0, 16.0][k], 0.3)
	if k == 2:
		_beat = _frame.create_tween().set_loops()
		_beat.tween_property(_frame, "modulate", K.WHITE * 1.5, 0.45)
		_beat.tween_property(_frame, "modulate", K.WHITE, 0.45)


func step(on: String, n: int, at: int, most: int, where: Vector2) -> void:
	if quiet or n == 0:
		return
	var col: Color = K.DMG if on == "A" else K.style_col("bjj")
	if n < 0:
		for i in range(at, at - n):
			_fall(_link(self, col, 0.45), _row(on, i))
		return
	var hot := at >= most - 2
	var big := 1.3 if hot else 1.0
	var gap := LINK.x * big * 0.72
	var x0 := clampf(where.x - gap * (most - 1) / 2.0, 490.0 + LINK.x * big, 1430.0 - LINK.x * big - gap * (most - 1))
	var y := maxf(200.0, where.y - (170.0 if hot else 130.0))
	var chain := Control.new()
	chain.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(chain)
	for i in most:
		var l := _link(chain, col if i < at else OFF, big)
		var home := Vector2(x0 + i * gap, y) - l.size / 2.0
		l.position = home
		if i < at - n or i >= at:
			continue
		var wait := 0.06 + 0.13 * (i - (at - n))
		l.position = home - Vector2(0, 90)
		l.rotation = 0.7
		l.scale = Vector2(1.7, 1.7)
		l.modulate.a = 0.0
		var t := l.create_tween().set_parallel(true).set_ease(Tween.EASE_IN).set_trans(Tween.TRANS_QUAD)
		for p in [["position", home], ["rotation", 0.0], ["scale", Vector2.ONE], ["modulate:a", 1.0]]:
			t.tween_property(l, p[0], p[1], 0.22).set_delay(wait)
		t.chain().tween_callback(func() -> void:
			if thud.is_valid():
				thud.call(i)
			var up := _link(self, col, big)
			up.position = home
			var f := up.create_tween().set_parallel(true).set_trans(Tween.TRANS_CUBIC)
			f.tween_property(up, "position", _row(on, i) - up.size / 2.0, 0.38)
			f.tween_property(up, "scale", Vector2(0.35, 0.35), 0.38)
			f.chain().tween_callback(up.queue_free))
	var out := chain.create_tween()
	out.tween_interval(1.15 if hot else 0.8)
	out.tween_property(chain, "modulate:a", 0.0, 0.3)
	out.tween_callback(chain.queue_free)


func _row(on: String, i: int) -> Vector2:
	return row.call(on, i) if row.is_valid() else Vector2(960, 116)


## one link: a rounded ring with a dark rim on both sides
func _link(parent: Control, col: Color, k: float) -> Control:
	var c := Control.new()
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.size = LINK * k
	c.pivot_offset = c.size / 2.0
	parent.add_child(c)
	var r := roundi(c.size.y / 2.0)
	var w := roundi(19.0 * k)
	K.box(c, Rect2(Vector2.ZERO, c.size), K.CLEAR, K.GROUND, w, r)
	var inn := roundi(4.0 * k)
	K.box(c, Rect2(Vector2.ONE * inn, c.size - Vector2.ONE * inn * 2), K.CLEAR, col, w - inn * 2, r - inn)
	return c


## a link that slips off and is gone
func _fall(l: Control, at: Vector2) -> void:
	l.position = at - l.size / 2.0
	var t := l.create_tween().set_parallel(true).set_ease(Tween.EASE_IN).set_trans(Tween.TRANS_QUAD)
	t.tween_property(l, "position", l.position + Vector2(46, 130), 0.6)
	t.tween_property(l, "rotation", 1.3, 0.6)
	t.tween_property(l, "modulate:a", 0.0, 0.6)
	t.chain().tween_callback(l.queue_free)
