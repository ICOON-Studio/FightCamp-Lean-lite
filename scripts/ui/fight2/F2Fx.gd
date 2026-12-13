extends Control
## FIGHT2PORT3B: what pops over the men (app.mjs pop, stamp, spot): the number where it lands (damage red, breath green, a blocked
## hit grey), and the stamp of a big moment (ROUND n, STOPPED, TAKEDOWN, KNOCKDOWN, THE BELL). No glow: a dark rim only.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")

const STAMP := Vector2(880, 858)   # its middle: in the gap under the men's feet, over the hand (layout.css .stamp)

var quiet := false   # tests: nothing is drawn


func build() -> void:
	name = "Fx"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)


func pop(t: String, at: Vector2, cls: String = "") -> void:
	if quiet:
		return
	var px := 74
	var col := K.DMG
	var y := at.y
	match cls:
		"big":
			px = 124
			col = K.WHITE
		"grey":
			px = 40
			col = K.SOFT
		"mk":
			px = 42
			col = K.GOLD
			y -= 56.0
	var w := K.width(t, px, K.BIG) + 24.0
	var h := px * 1.3
	var l := K.word(self, t, px, col, Rect2(at.x - w / 2.0, y - h / 2.0, w, h), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	l.add_theme_color_override("font_outline_color", K.GROUND)
	l.add_theme_constant_override("outline_size", 8)
	l.pivot_offset = l.size / 2.0
	l.scale = Vector2(0.5, 0.5)
	l.modulate.a = 0.0
	var tw := l.create_tween()
	tw.tween_property(l, "scale", Vector2(1.15, 1.15), 0.14)
	tw.parallel().tween_property(l, "modulate:a", 1.0, 0.14)
	tw.tween_property(l, "scale", Vector2.ONE, 0.12)
	tw.tween_interval(0.56)
	tw.tween_property(l, "position:y", l.position.y - 90.0, 0.36)
	tw.parallel().tween_property(l, "modulate:a", 0.0, 0.36)
	tw.tween_callback(l.queue_free)


## his choice is open: the question stands where a stamp would
func unstamp() -> void:
	for c in get_children():
		if c.has_meta("stamp"):
			remove_child(c)
			c.queue_free()


func stamp(t: String, cls: String = "") -> void:
	if quiet:
		return
	unstamp()
	var big := cls == "big"
	var px := 100 if big else 60
	var w := K.width(t, px, K.BIG) + 78.0
	var h := 104.0 if big else 72.0
	var p := K.box(self, Rect2(STAMP.x - w / 2.0, STAMP.y - h / 2.0, w, h), K.PANEL)
	p.set_meta("stamp", true)
	K.edge(p, SIDE_LEFT, 10, K.YOU if cls == "you" else (K.HIM if cls == "him" else K.GOLD))
	K.word(p, t, px, K.DMG if big else K.TXT, Rect2(10, 0, w - 10, h), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	p.modulate.a = 0.0
	var tw := p.create_tween()
	tw.tween_property(p, "modulate:a", 1.0, 0.14)
	tw.tween_interval(0.84)
	tw.tween_property(p, "modulate:a", 0.0, 0.42)
	tw.tween_callback(p.queue_free)


## where a number pops with no 3D man to land on (F2Ring.spot asks the man himself first)
static func spot(w: String, zone: String, ground: bool) -> Vector2:
	if ground:
		return Vector2(960 + (-180 if w == "A" else 180), 430)
	return Vector2(800 if w == "A" else 1120, {"head": 230, "body": 400, "legs": 620}.get(zone, 300))
