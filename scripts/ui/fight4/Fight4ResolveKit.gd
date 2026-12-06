extends RefCounted
## RESOLVE1 (S597) / RESOLVE2 (S600): the pieces Fight4Resolve draws - a meeting card (face and back, its THROWS / ANSWER tag, the
## answer's sub-line), the crack of a failed answer, the shield of one that held, a stamp, a label, a flat box. Split out for the
## 500-line rule. Our look: the hand's cut-corner card, flat colours, hard edges, no glow (the web: f4_resolve.js .rc / .ck / .held).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const CARD := Vector2(166, 226)
const SIDE_C := [Palette.F4_3D8BFF, Palette.F4_FF3B4A]


## k: whose card (its colour); tag: "YOU - THROWS" / "IRON - ANSWER"; sub: the answer's small line ("you were punching")
static func card(layer: Control, k: int, art: String, word: String, tag: String, sub: String, ans: bool, face_up: bool) -> Control:
	var c := ctl(layer, Rect2(Vector2.ZERO, CARD))
	c.pivot_offset = CARD / 2.0
	var face := Panel.new()
	face.name = "Face"
	face.size = CARD
	face.clip_contents = true
	face.mouse_filter = Control.MOUSE_FILTER_IGNORE
	face.add_theme_stylebox_override("panel", box(Palette.F4_111111, SIDE_C[k], 4))
	c.add_child(face)
	var t := tex(art)
	if t != null:
		var tr := TextureRect.new()
		tr.name = "Art"
		tr.texture = t
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		tr.position = Vector2(4, 4)
		tr.size = CARD - Vector2(8, 8)
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		face.add_child(tr)
	var sh: float = 78.0 if sub != "" else 60.0
	var shade := ColorRect.new()
	shade.color = Palette.F4_RGBA_0_0_0_82
	shade.position = Vector2(4, CARD.y - sh - 4)
	shade.size = Vector2(CARD.x - 8, sh)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	face.add_child(shade)
	label(face, word.to_upper(), 19, Palette.F4_WHITE, Rect2(4, CARD.y - sh, CARD.x - 8, 44), HORIZONTAL_ALIGNMENT_CENTER)
	if sub != "":
		label(face, sub, 15, Palette.F4_FFD9A8, Rect2(4, CARD.y - 34, CARD.x - 8, 26), HORIZONTAL_ALIGNMENT_CENTER)
	var chip := ColorRect.new()
	chip.color = Palette.F4_2A3348 if ans else SIDE_C[k]
	chip.size = Vector2(Kit.font_of("bold").get_string_size(tag, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x + 20, 22)
	chip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	face.add_child(chip)
	label(chip, tag, 15, Palette.F4_WHITE, Rect2(10, 0, chip.size.x, 22), HORIZONTAL_ALIGNMENT_LEFT)
	var back := Panel.new()
	back.name = "Back"
	back.size = CARD
	back.mouse_filter = Control.MOUSE_FILTER_IGNORE
	back.add_theme_stylebox_override("panel", box(Palette.F4_1C2436, Palette.F4_55607A, 4))
	c.add_child(back)
	# RESOLVE4 (critic item 13): his card's back while he picks shows "?" - a card is coming, not an empty slot
	var qm := label(back, "?", 96, Palette.F4_55607A, Rect2(0, 40, CARD.x, 140), HORIZONTAL_ALIGNMENT_CENTER)
	qm.name = "Q"
	face.visible = face_up
	back.visible = not face_up
	return c


static func up(c: Control) -> void:
	if is_instance_valid(c):
		c.get_node("Face").visible = true
		c.get_node("Back").visible = false


## the answer failed: its art goes dark and grey, three hard cracks across it (white and the result's colour)
static func broke(c: Control, col: Color) -> void:
	if not is_instance_valid(c):
		return
	var f: Control = c.get_node("Face")
	if f.has_node("Art"):
		(f.get_node("Art") as CanvasItem).modulate = Palette.F4_RGBA_0_0_0_82.lerp(Palette.F4_9AA6BD, 0.45)
	var i := 0
	for r in [14.0, -22.0, 38.0]:
		var bar := ColorRect.new()
		bar.color = col if i == 1 else Palette.F4_WHITE
		bar.size = Vector2(5, CARD.y * (0.6 if i == 1 else 1.0))
		bar.position = Vector2(CARD.x / 2.0, CARD.y * (0.38 if i == 1 else 0.0))
		bar.rotation_degrees = r
		bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		f.add_child(bar)
		i += 1


## the answer held: a white edge and an inner frame in the result's colour (a shield, no glow)
static func held(c: Control, col: Color) -> void:
	if not is_instance_valid(c):
		return
	var f: Panel = c.get_node("Face")
	var sb := (f.get_theme_stylebox("panel") as StyleBoxFlat).duplicate() as StyleBoxFlat
	sb.border_color = Palette.F4_WHITE
	f.add_theme_stylebox_override("panel", sb)
	var fr := Panel.new()
	fr.position = Vector2(6, 6)
	fr.size = CARD - Vector2(12, 12)
	fr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	fr.add_theme_stylebox_override("panel", box(Palette.F4_RESOLVE_CLEAR, col, 4))
	f.add_child(fr)


## a punch that met nothing: the thrower's art dims
static func spent(c: Control) -> void:
	if is_instance_valid(c) and c.get_node("Face").has_node("Art"):
		(c.get_node("Face/Art") as CanvasItem).modulate = Palette.F4_9AA6BD


## the result word, stamped: dark plate, its colour, tilted, it lands from 1.7x
static func stamp(layer: Control, word: String, col: Color, centre: Vector2) -> Control:
	var w: float = Kit.font_of("bold").get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, 42).x + 36.0
	var p := Panel.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_theme_stylebox_override("panel", box(Palette.F4_RGBA_2_3_5_94_2, col, 5))
	p.size = Vector2(w, 58)
	p.position = centre - p.size / 2.0
	p.pivot_offset = p.size / 2.0
	p.rotation_degrees = -6.0
	layer.add_child(p)
	label(p, word, 42, col, Rect2(0, 2, w, 54), HORIZONTAL_ALIGNMENT_CENTER)
	p.scale = Vector2(1.7, 1.7)
	layer.create_tween().tween_property(p, "scale", Vector2.ONE, 0.12)
	return p


static func tex(id: String) -> Texture2D:
	var t: Texture2D = Kit.tex(id)
	if t == null and ResourceLoader.exists("res://assets/fight4/cards_b/%s.webp" % id):
		t = load("res://assets/fight4/cards_b/%s.webp" % id)
	return t


static func ctl(parent: Control, r: Rect2) -> Control:
	var c := Control.new()
	c.position = r.position
	c.size = r.size
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(c)
	return c


static func label(parent: Control, text: String, fs: int, col: Color, r: Rect2, align: int) -> Label:
	var l := Label.new()
	l.text = text
	l.position = r.position
	l.size = r.size
	l.horizontal_alignment = align
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if fs <= 19 else TextServer.AUTOWRAP_OFF
	l.add_theme_font_override("font", Kit.font_of("bold"))
	l.add_theme_font_size_override("font_size", fs)
	l.add_theme_color_override("font_color", col)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l


static func box(bg: Color, border: Color, bw: int) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = border
	s.set_border_width_all(bw)
	return s


## RESOLVE3 (critic item 4, "the Hearthstone move"): the thrower's card STRIKES the answer card - it travels into it, the answer
## turns over on contact, then the result moves them: a block bounces it back, a slip lets it pass behind, a trade has both cards
## strike, a landed punch drives the answer card back. ts: the strike's time, tf: the flip's (the web's f4_resolve.js, the same)
static func strike(A: Control, D: Control, tone: String, xA: float, xD: float, dir: float, ts: float, tf: float) -> void:
	var land: bool = tone in ["land", "crit", "trade"]
	var stop: bool = tone == "stop"
	var dodge: bool = tone == "dodge"
	var reach: float = (absf(xD - xA) - CARD.x + 24.0) if D != null else 34.0
	var hit_x: float = xA + reach * dir
	var pass_x: float = xA + (reach + 96.0) * dir
	var dx: float = xD - 26.0 * dir if tone == "trade" else xD
	if D != null:
		(D if dodge else A).get_parent().move_child(D if dodge else A, -1)   # it passes behind a slip, else strikes over the answer
	if D != null and tone == "trade":
		D.create_tween().tween_property(D, "position:x", dx, ts)
	var t := A.create_tween()
	t.tween_property(A, "position:x", pass_x if dodge else hit_x, ts).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_IN)
	t.parallel().tween_property(A, "scale", Vector2(1.04, 1.04), ts)
	await t.finished
	if D != null and is_instance_valid(D):
		var f := D.create_tween()
		f.tween_property(D, "scale:x", 0.02, tf / 2.0)
		f.tween_callback(func(): up(D))
		f.tween_property(D, "scale:x", 0.9, tf / 2.0)
		await f.finished
	if not is_instance_valid(A):
		return
	var r := A.create_tween()
	r.tween_property(A, "scale", Vector2.ONE, 0.12)
	if stop or D == null:
		r.parallel().tween_property(A, "position:x", xA - 18.0 * dir, 0.12)
		r.tween_property(A, "position:x", xA, 0.12)
	else:
		r.parallel().tween_property(A, "position:x", xA + (18.0 if land else 0.0) * dir, 0.22)
	if D != null and is_instance_valid(D):
		var d := D.create_tween()
		d.tween_property(D, "position:x", xD + (22.0 if land else 6.0 if stop else 0.0) * dir, 0.1)
		d.tween_property(D, "position:x", xD + (10.0 if land else 0.0) * dir, 0.12)


## RESOLVE3 (critic items 5 and 10): where the number lands on his body figure a hard ring lights the spot (no glow); a knockdown
## puts DOWN on the fallen man's figure - on the plate, never on the men in the ring. Returns the mark (a knockdown's stays)
static func mark(layer: Control, at: Vector2, col: Color, word: String) -> Control:
	var p := Panel.new()
	p.name = "HitMark"
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var s := box(Color(0, 0, 0, 0) if word == "" else Palette.F4_RGBA_2_3_5_95, col, 6 if word == "" else 4)
	if word == "":
		s.set_corner_radius_all(30)
	p.add_theme_stylebox_override("panel", s)
	p.size = Vector2(60, 60) if word == "" else Vector2(120, 44)
	p.position = at - p.size / 2.0
	p.pivot_offset = p.size / 2.0
	p.scale = Vector2(0.5, 0.5)
	if word != "":
		label(p, word, 30, col, Rect2(Vector2.ZERO, p.size), HORIZONTAL_ALIGNMENT_CENTER)
	layer.add_child(p)
	var t := p.create_tween()
	t.tween_property(p, "scale", Vector2(1.25, 1.25), 0.15)
	t.tween_property(p, "scale", Vector2(1.4 if word == "" else 1.0, 1.4 if word == "" else 1.0), 0.25)
	if word == "":
		t.parallel().tween_property(p, "modulate:a", 0.0, 0.25)
		t.tween_callback(p.queue_free)
	return p


## RESOLVE4B (critic item 5, and the defect on RESOLVE4's stills): the damage number LANDS on the hit man's HEAD or BODY ring as
## a chip - the page's own look and colour (f4_resolve.js .rnum: 64 px, #ff4d5a, a dark outline), held 1.2 s (the critic's 1.2,
## where the old mark flashed for 0.4), then gone. It arrives from the plate's own inner edge: the number no longer flies across
## the floor and the exchange box (nothing over a card, and nothing over a man). from: +1 from the right, -1 from the left.
static func chip(layer: Control, at: Vector2, text: String, from: float = 1.0) -> Control:
	var w: float = Kit.font_of("arcade").get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, 64).x + 24.0
	var l := label(layer, text, 64, Palette.F4_FF4D5A, Rect2(Vector2.ZERO, Vector2(w, 74)), HORIZONTAL_ALIGNMENT_CENTER)
	l.name = "DmgChip"
	l.add_theme_constant_override("outline_size", 8)
	l.add_theme_color_override("font_outline_color", Palette.F4_FXLOOKS_INK)
	var home: Vector2 = at - l.size / 2.0
	l.position = home + Vector2(96.0 * from, 0.0)
	l.pivot_offset = l.size / 2.0
	l.scale = Vector2(0.7, 0.7)
	var tw := l.create_tween()
	tw.tween_property(l, "position", home, 0.24).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(l, "scale", Vector2.ONE, 0.24)
	tw.tween_interval(1.2)
	tw.tween_property(l, "modulate:a", 0.0, 0.18)
	tw.tween_callback(l.queue_free)
	return l


## the strike lines in the lane (hard bars, no glow) - moved out of Fight4Resolve (its 500-line room)
static func lines(layer: Control, at: Vector2, col: Color) -> void:
	var i := 0
	for r in [-60, -25, 15, 50, 160, 200]:
		var bar := ColorRect.new()
		bar.color = Palette.F4_WHITE if i % 2 == 0 else col
		bar.size = Vector2(70, 6)
		bar.pivot_offset = Vector2(0, 3)
		bar.position = at + Vector2(14, 0).rotated(deg_to_rad(r)) - Vector2(0, 3)
		bar.rotation_degrees = r
		bar.scale = Vector2(0.3, 1)
		bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		layer.add_child(bar)
		var tw := layer.create_tween()
		tw.tween_property(bar, "scale:x", 1.1, 0.11)
		tw.tween_property(bar, "modulate:a", 0.0, 0.11)
		tw.tween_callback(bar.queue_free)
		i += 1
