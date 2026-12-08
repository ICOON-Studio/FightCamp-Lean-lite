extends RefCounted
## HUDTOP1 (S609, owner: "i cannot read the numbers in black background, remove the background(opaque) and use meters and improved
## layout"): the fighter panels' pieces, as web/mmaduel.css's HUDTOP1 block - light type with a thin dark outline (no glow), the
## see-through shade that fades out from the outer top corner (never a plate), skewed bars that fill from the outside edge and tween
## from the last picture (a band change pulses), pip meters for the attributes.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const OL := Color(0, 0, 0, 0.92)
const LAB := Color("#dfe6f1")
const SUB := Color("#c9d3e2")
const TRACK := Color(0, 0, 0, 0.55)
const EDGE := Color(1, 1, 1, 0.28)
const LIT := Color("#f2f5f9")
const MARK := Color("#ff6b5e")
const SKEW := 0.32   # the page's skewX(18deg)


## the thin dark outline + a soft dark drop under the letters
static func ol(l: Label, w: int = 6) -> Label:
	l.add_theme_constant_override("outline_size", w)
	l.add_theme_color_override("font_outline_color", OL)
	l.add_theme_color_override("font_shadow_color", Color(0, 0, 0, 0.55))
	l.add_theme_constant_override("shadow_offset_x", 0)
	l.add_theme_constant_override("shadow_offset_y", 2)
	return l


## an outlined label in rect (align 0 left, 1 centre, 2 right)
static func lab(parent: Control, t: String, kind: String, px: int, col: Color, rect: Rect2, align: int = 0, clip: bool = false) -> Label:
	var l := Label.new()
	l.clip_text = clip
	l.text = t
	l.add_theme_font_override("font", K.font(kind))
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", col)
	l.horizontal_alignment = align
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.position = rect.position
	l.size = rect.size
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return ol(l)


static func text_w(t: String, kind: String, px: int) -> float:
	return K.font(kind).get_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x


## the see-through shade behind a panel: darkest at the outer top corner, fading to nothing toward the middle and toward the bottom
## (the page's .pan::before: a side gradient under a top-down mask), so no edge of it ever shows as a block
static func shade(holder: Control, w: float, h: float, me: bool) -> TextureRect:
	var img := Image.create(128, 32, false, Image.FORMAT_RGBA8)
	for y in 32:
		var vy: float = float(y) / 31.0
		var fy: float = (1.0 - 0.4 * vy / 0.6) if vy <= 0.6 else 0.6 * (1.0 - (vy - 0.6) / 0.4)
		for x in 128:
			var ux: float = float(x if me else 127 - x) / 127.0
			var fx: float = lerpf(0.62, 0.36, ux / 0.6) if ux <= 0.6 else 0.36 * (1.0 - (ux - 0.6) / 0.4)
			img.set_pixel(x, y, Color(0.012, 0.02, 0.04, clampf(fx * fy, 0.0, 1.0)))
	var r := TextureRect.new()
	r.name = "shade"
	r.texture = ImageTexture.create_from_image(img)
	r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	r.stretch_mode = TextureRect.STRETCH_SCALE
	r.position = Vector2.ZERO
	r.size = Vector2(w, h)
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	holder.add_child(r)
	return r


## the fighter's colour under his name, fading toward the middle
static func underline(parent: Control, rect: Rect2, col: Color, rev: bool) -> void:
	var g := Gradient.new()
	g.colors = PackedColorArray([col, Color(col, 0.0)] if not rev else [Color(col, 0.0), col])
	var t := GradientTexture2D.new()
	t.gradient = g
	t.width = 64
	t.height = 2
	var r := TextureRect.new()
	r.texture = t
	r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	r.stretch_mode = TextureRect.STRETCH_SCALE
	r.position = rect.position
	r.size = rect.size
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(r)


## a parallelogram leaning like the page's bars (sk > 0: "/" for the blue corner, sk < 0: "\\" for the red)
static func para(c: Control, r: Rect2, col: Color, sk: float, fill: bool = true) -> void:
	var s: float = r.size.y * SKEW * sk
	var pts := PackedVector2Array([Vector2(r.position.x + s / 2, r.position.y), Vector2(r.end.x + s / 2, r.position.y), Vector2(r.end.x - s / 2, r.end.y), Vector2(r.position.x - s / 2, r.end.y)])
	if fill:
		if r.size.x > 0.5:
			c.draw_colored_polygon(pts, col)
	else:
		pts.append(pts[0])
		c.draw_polyline(pts, col, 1.0)


static func band(f: float) -> int:
	return 2 if f <= 0.25 else (1 if f <= 0.5 else 0)


## a health / breath bar: fills from the outside edge (rev: the red corner, from the right), the red mark where a status starts;
## tweens from the fraction it showed last time (0.35 s) and pulses when it crosses a band (amber at half, red at a quarter)
static func bar(parent: Control, rect: Rect2, v: int, mx: int, mark: int, base: Color, rev: bool, last_f: float, animate: bool) -> Control:
	var f1: float = clampf(float(v) / float(mx), 0.0, 1.0)
	var col: Color = K.DMG if band(f1) == 2 else (K.AMB if band(f1) == 1 else base)
	var sk: float = -1.0 if rev else 1.0
	var d: Control = K.drawn(parent, rect, func(c: Control):
		var f: float = float(c.get_meta("f", f1))
		var full := Rect2(Vector2.ZERO, c.size)
		para(c, full, TRACK, sk)
		para(c, full, EDGE, sk, false)
		var w: float = c.size.x * f
		para(c, Rect2(c.size.x - w, 0, w, c.size.y) if rev else Rect2(0, 0, w, c.size.y), col, sk)
		if mark > 0:
			var x: float = c.size.x * float(mark) / float(mx)
			if rev:
				x = c.size.x - x
			c.draw_rect(Rect2(x - 2.5, -4, 5, c.size.y + 8), OL)
			c.draw_rect(Rect2(x - 1.5, -3, 3, c.size.y + 6), MARK))
	d.set_meta("rev", rev)
	if animate and last_f >= 0.0 and not is_equal_approx(last_f, f1):
		d.set_meta("f", last_f)
		var step := func(x: float) -> void:
			d.set_meta("f", x)
			d.queue_redraw()
		d.create_tween().tween_method(step, last_f, f1, 0.35)
		if band(last_f) != band(f1):
			d.modulate = Color(1.9, 1.9, 1.9)
			d.create_tween().tween_property(d, "modulate", Color.WHITE, 0.6)
	return d


## an attribute meter: n of mx short skewed pips (rev: filled from the right)
static func pip_meter(parent: Control, pos: Vector2, n: int, mx: int, rev: bool) -> Control:
	var d: Control = K.drawn(parent, Rect2(pos, Vector2(mx * 14 - 3, 9)), func(c: Control):
		for i in mx:
			var k: int = mx - 1 - i if rev else i
			var r := Rect2(k * 14, 0, 11, 9)
			if i < n:
				para(c, r.grow(1), OL, 1.0)
				para(c, r, LIT, 1.0)
			else:
				para(c, r, TRACK, 1.0)
				para(c, r, EDGE, 1.0, false))
	return d
