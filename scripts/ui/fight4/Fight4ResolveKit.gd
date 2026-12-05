extends RefCounted
## RESOLVE1 (S597): the pieces Fight4Resolve draws - a card (face and back), a label, a flat box. Split out for the 500-line rule.
## Our look: the hand's cut-corner card, flat colours, hard edges, no glow.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const CARD := Vector2(150, 222)
const SIDE_C := [Palette.F4_3D8BFF, Palette.F4_FF3B4A]


static func card(layer: Control, k: int, art: String, word: String, who: String, face_up: bool) -> Control:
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
		tr.texture = t
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		tr.position = Vector2(4, 4)
		tr.size = CARD - Vector2(8, 8)
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		face.add_child(tr)
	var shade := ColorRect.new()
	shade.color = Palette.F4_RGBA_0_0_0_82
	shade.position = Vector2(4, CARD.y - 62)
	shade.size = Vector2(CARD.x - 8, 58)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	face.add_child(shade)
	label(face, word.to_upper(), 19, Palette.F4_WHITE, Rect2(4, CARD.y - 52, CARD.x - 8, 44), HORIZONTAL_ALIGNMENT_CENTER)
	var chip := ColorRect.new()
	chip.color = SIDE_C[k]
	chip.position = Vector2(0, 0)
	chip.size = Vector2(Kit.font_of("bold").get_string_size(who, HORIZONTAL_ALIGNMENT_LEFT, -1, 13).x + 20, 20)
	chip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	face.add_child(chip)
	label(chip, who, 13, Palette.F4_WHITE, Rect2(10, 0, chip.size.x, 20), HORIZONTAL_ALIGNMENT_LEFT)
	var back := Panel.new()
	back.name = "Back"
	back.size = CARD
	back.mouse_filter = Control.MOUSE_FILTER_IGNORE
	back.add_theme_stylebox_override("panel", box(Palette.F4_1C2436, Palette.F4_55607A, 4))
	c.add_child(back)
	face.visible = face_up
	back.visible = not face_up
	return c


static func up(c: Control) -> void:
	if is_instance_valid(c):
		c.get_node("Face").visible = true
		c.get_node("Back").visible = false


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
