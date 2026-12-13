extends RefCounted
## FIGHT2PORT3B: what every part of the new fight's screen is drawn with - the page's colours (fight2.css) as names of the one
## palette, its two typefaces (Bebas for the big words, Barlow for the small), a word in a box, a button, a painting cut as the
## page cuts it (background: center 25% / cover), and which painting a card shows where the men are (scene.mjs artOf).
## No glow anywhere (owner S597). Sizes are the page's px in its 1920 x 1080 frame.

const Palette := preload("res://scripts/ui/Palette.gd")
const UI := preload("res://scripts/ui/UI.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const DATA := "res://assets/data/fight2_art.json"
const PICS := "res://assets/fight2/cards/"
const BIG := "big"      # Bebas
const SEMI := "semi"    # Barlow

const YOU := Palette.F4_3D8BFF
const HIM := Palette.BAD_FILL
const GOLD := Palette.F4_CARDSEAT_CRIT
const BREATH := Palette.F4_3CCF7A
const DMG := Palette.F4_CARDSEAT_DMG
const TXT := Palette.F4_TXT
const MUT := Palette.F4_9AA6BD
const LINE := Palette.F4_LINE
const GROUND := Palette.F4_FXLOOKS_INK     # behind the hand
const PAGE := Palette.F4_0B1020            # a whole screen
const PANEL := Palette.F4_SUNK
const TRACK := Palette.F4_2A3242
const CARD := Palette.F4_1B2234
const RIM := Palette.F4_EDGE
const PIC := Palette.F4_2A3147
const INK := Palette.F4_111111
const DMG_BOX := Palette.CLIP_TITLE
const LOCK_BOX := Palette.F4_5B2FA0
const WHY := Palette.F4_BOOTH_WARM
const WHY_BG := Palette.HOVER
const WARN := Palette.F4_FF9D93
const ASK := Palette.F4_PAN
const TIP_RIM := Palette.F4_55607A
const LABEL := Palette.F4_9FB4D6
const BTN := Palette.F4_232B3F
const BTN_RIM := Palette.F4_3A4766
const BTN_HOT := Palette.F4_LINE
const GO := Palette.PAPER_BLUE
const GO_RIM := Palette.ACCENT
const PICKED := Palette.F4_2A3348
const HOT := Palette.SECOND
const SOFT := Palette.RING_ROPE
const WHITE := Palette.F4_WHITE
const CLEAR := Palette.CLEAR
const AMBER := Palette.F4_FF9A3C             # F2LAYOUT2: a part of him that is worn (the holo's amber)
const AMBER_LIGHT := Palette.F4_FFD9A8
const AMBER_DARK := Palette.F4_5A3A10
const BREATH_DARK := Palette.F4_CARDSEAT_STAM_INK
const LOCK_LIGHT := Palette.F4_C58CFF
const GOOD_BG := Palette.F4_0B1A10           # an answer card that works, on the card
const GOOD_INK := Palette.F4_5FE08E
const LEAD := Palette.F4_BLUE                # you lead the round
const LIT := Palette.LIT_MUL                 # the one button to press, at the top of its breath

static var _data := {}
static var _bebas: Font = null


static func data() -> Dictionary:
	if _data.is_empty():
		var parsed = JSON.parse_string(FileAccess.get_file_as_string(DATA))
		if typeof(parsed) == TYPE_DICTIONARY:
			_data = parsed
		else:
			push_error("FIGHT2: %s is missing (node tools/fight2/dump_art.mjs writes it)" % DATA)
	return _data


## a style's colour (the top edge of its cards)
static func style_col(art: String) -> Color:
	match art:
		"box": return Palette.WARN
		"kick": return Color(Palette.DECK_KICKBOXING)
		"wres": return Palette.ACCENT
		"bjj": return Palette.ELITE
	return Palette.F4_8590A8


static func artn(art: String) -> String:
	return str(data().get("ARTN", {}).get(art, art))


static func who(art: String) -> Dictionary:
	return data().get("WHO", {}).get(art, {})


## scene.mjs artOf(id, at): the painting a card shows where the men are
static func art_of(id: String, at: String = "") -> String:
	var d := data()
	var p = null
	if at == "top":
		p = d.TOPART.get(id)
	elif at == "under":
		p = d.LOWART.get(id)
	if p == null:
		p = d.ART.get(id, "guard")
	return PICS + str(p) + ".webp"


static func pic(id: String, at: String = "") -> Texture2D:
	var path := art_of(id, at)
	return load(path) as Texture2D if ResourceLoader.exists(path) else null


static func font(kind: String) -> Font:
	if kind == BIG:
		if _bebas == null:
			_bebas = load("res://assets/fonts/BebasNeue-Regular.ttf")
		return _bebas
	return UI.font(kind)


static func width(t: String, px: int, kind: String = SEMI) -> float:
	return font(kind).get_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x


## the biggest size up to px (not under least) at which the words fit on one line of w
static func fit(t: String, px: int, w: float, kind: String = BIG, least: int = 13) -> int:
	while px > least and width(t, px, kind) > w:
		px -= 1
	return px


static func wrap_h(t: String, px: int, w: float, kind: String = SEMI, gap: int = 1) -> float:
	var f := font(kind)
	var h: float = f.get_multiline_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, w, px).y
	return h + gap * maxf(0.0, roundf(h / f.get_height(px)) - 1.0)


## words in a box: one line (centred up and down on the box), or wrapped from its top
static func word(parent: Node, t: String, px: int, col: Color, r: Rect2, kind: String = SEMI, align: int = HORIZONTAL_ALIGNMENT_LEFT, wrap: bool = false) -> Label:
	var l := Label.new()
	l.text = t
	l.add_theme_font_override("font", font(kind))
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", col)
	l.add_theme_constant_override("line_spacing", 1)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.horizontal_alignment = align as HorizontalAlignment
	l.clip_text = true
	if wrap:
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		l.position = r.position
		l.size = r.size
	else:
		l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		var h := maxf(r.size.y, ceilf(font(kind).get_height(px)))
		l.position = Vector2(r.position.x, r.position.y - (h - r.size.y) / 2.0)
		l.size = Vector2(r.size.x, h)
	if parent != null:
		parent.add_child(l)
	return l


## words of several colours on one line: parts = [[words, colour, px?, kind?], ...]; returns the width used
static func inline(parent: Node, parts: Array, px: int, r: Rect2, kind: String = BIG, align: int = HORIZONTAL_ALIGNMENT_LEFT) -> float:
	var size := px
	var total := 0.0
	while true:
		total = 0.0
		for p in parts:
			total += width(str(p[0]), _px(p, px, size), str(p[3]) if p.size() > 3 else kind)
		if total <= r.size.x or size <= 12:
			break
		size -= 1
	var x := r.position.x
	var deep := 0.0   # the words stand on one line: a small word sits at the foot of the big one
	for p in parts:
		deep = maxf(deep, _drop(_px(p, px, size), str(p[3]) if p.size() > 3 else kind))
	if align == HORIZONTAL_ALIGNMENT_CENTER:
		x += (r.size.x - total) / 2.0
	elif align == HORIZONTAL_ALIGNMENT_RIGHT:
		x += r.size.x - total
	for p in parts:
		var k: String = str(p[3]) if p.size() > 3 else kind
		var n := _px(p, px, size)
		var w := width(str(p[0]), n, k)
		word(parent, str(p[0]), n, p[1], Rect2(x, r.position.y + deep - _drop(n, k), w + 2.0, r.size.y), k)
		x += w
	return total


## how far under the middle of its box a line's foot is
static func _drop(px: int, kind: String) -> float:
	var f := font(kind)
	return (f.get_ascent(px) - f.get_descent(px)) / 2.0


static func _px(p: Array, px: int, size: int) -> int:
	return int(round(float(p[2] if p.size() > 2 else px) * size / px))


static func flat(bg: Color, rim: Color = CLEAR, bw: int = 0, radius: int = 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = rim
	s.set_border_width_all(bw)
	s.set_corner_radius_all(radius)
	return s


static func box(parent: Node, r: Rect2, bg: Color, rim: Color = CLEAR, bw: int = 0, radius: int = 0) -> Panel:
	var p := Panel.new()
	p.add_theme_stylebox_override("panel", flat(bg, rim, bw, radius))
	p.position = r.position
	p.size = r.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if parent != null:
		parent.add_child(p)
	return p


## a thick edge on one side of a box (border-left / -bottom / -top of the page)
static func edge(p: Panel, side: int, w: int, col: Color) -> void:
	var s: StyleBoxFlat = p.get_theme_stylebox("panel").duplicate()
	s.border_color = col
	s.set_border_width(side as Side, w)
	p.add_theme_stylebox_override("panel", s)


## a painting cut as the page cuts it: covers the box, its middle, a quarter down
static func picture(parent: Node, r: Rect2, t: Texture2D) -> Control:
	var clip := Control.new()
	clip.clip_contents = true
	clip.position = r.position
	clip.size = r.size
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(clip)
	box(clip, Rect2(Vector2.ZERO, r.size), PIC)
	if t != null:
		var ts := t.get_size()
		var k := maxf(r.size.x / ts.x, r.size.y / ts.y)
		var tr := TextureRect.new()
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_SCALE
		tr.texture = t
		tr.size = ts * k
		tr.position = Vector2((r.size.x - ts.x * k) * 0.5, (r.size.y - ts.y * k) * 0.25)
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		clip.add_child(tr)
	return clip


## a button: its box and states; its words are put on it by the caller (button.text stays empty). o: {bg, rim, bw, on, off, radius}
static func button(parent: Node, id: String, r: Rect2, cb: Callable, o: Dictionary = {}) -> Button:
	var b := Button.new()
	b.name = id
	b.position = r.position
	b.size = r.size
	b.focus_mode = Control.FOCUS_NONE
	b.disabled = bool(o.get("off", false))
	var bw: int = int(o.get("bw", 1))
	var rad: int = int(o.get("radius", 4))
	var bg: Color = o.get("bg", BTN)
	var rim: Color = o.get("rim", BTN_RIM)
	if bool(o.get("on", false)):
		rim = GOLD
		bg = o.get("on_bg", PICKED)
	for st in ["normal", "focus", "disabled"]:
		b.add_theme_stylebox_override(st, flat(bg, rim, bw, rad))
	b.add_theme_stylebox_override("hover", flat(bg.lerp(BTN_HOT, 0.5), WHITE, bw, rad))
	b.add_theme_stylebox_override("pressed", flat(bg.darkened(0.15), WHITE, bw, rad))
	if b.disabled:
		b.modulate.a = float(o.get("off_a", 0.38))
	b.mouse_default_cursor_shape = Control.CURSOR_ARROW if b.disabled else Control.CURSOR_POINTING_HAND
	b.pressed.connect(cb)
	if parent != null:
		parent.add_child(b)
	return b


## a button with one line of big words and, under it, a small line
static func says(parent: Node, id: String, r: Rect2, t: String, small: String, px: int, cb: Callable, o: Dictionary = {}) -> Button:
	var b := button(parent, id, r, cb, o)
	var ink: Color = o.get("ink", TXT)
	var w := r.size.x - 16.0
	if small == "":
		word(b, t, fit(t, px, w), ink, Rect2(8, 0, w, r.size.y), BIG, HORIZONTAL_ALIGNMENT_CENTER)
		return b
	var h := px * 1.1
	var y := (r.size.y - h - 18.0) / 2.0
	word(b, t, fit(t, px, w), ink, Rect2(8, y, w, h), BIG, HORIZONTAL_ALIGNMENT_CENTER)
	word(b, small, fit(small, int(o.get("small_px", 15)), w, SEMI, 12), SOFT, Rect2(8, y + h, w, 18), SEMI, HORIZONTAL_ALIGNMENT_CENTER)
	return b


## rows of plain words in one block (the hover panel, the card he reads): [kind, label, words]
##   h = a title and its small words, do = what it would do now (first, larger), why = the reason (amber), t = plain, p = a small heading over its words, lab = a label in line
static func rich(parent: Node, r: Rect2, rows: Array, px: int, title_px: int = 26) -> RichTextLabel:
	var l := RichTextLabel.new()
	l.bbcode_enabled = false
	l.scroll_active = false
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.add_theme_font_override("normal_font", font(SEMI))
	l.add_theme_font_size_override("normal_font_size", px)
	l.add_theme_color_override("default_color", TXT)
	l.add_theme_constant_override("line_separation", 1)
	l.position = r.position
	l.size = r.size
	parent.add_child(l)
	var first := true
	for row in rows:
		if not first:
			l.newline()
		first = false
		match str(row[0]):
			"h":
				_put(l, str(row[1]), TXT, title_px, BIG)
				if row.size() > 2 and str(row[2]) != "":
					_put(l, "  " + str(row[2]), MUT, px - 1)
			"why":
				_put(l, str(row[1]), WHY, px)
			"do":
				_put(l, str(row[1]), WHITE, px + 2)
			"has":
				_put(l, str(row[1]) + "  ", GOLD, px)
				_put(l, str(row[2]), TXT, px)
			"p":
				_put(l, str(row[1]), MUT, px - 3)
				l.newline()
				_put(l, str(row[2]), TXT, px)
			"lab":
				_put(l, str(row[1]) + "  ", LABEL, px)
				_put(l, str(row[2]), TXT, px)
			_:
				_put(l, str(row[1]), TXT, px)
	return l


static func _put(l: RichTextLabel, t: String, col: Color, px: int, kind: String = SEMI) -> void:
	l.push_color(col)
	l.push_font_size(px)
	l.push_font(font(kind))
	l.add_text(t)
	l.pop()
	l.pop()
	l.pop()


## words that wrap, `lh` px a line, `most` lines at most: the last one then ends in ... (0 = all of them). Returns the lines used.
static func lines(l: Label, lh: int, most: int = 0) -> int:
	var px := l.get_theme_font_size("font_size")
	var f := l.get_theme_font("font")
	l.add_theme_constant_override("line_spacing", lh - int(roundf(f.get_height(px))))
	var n := count(l.text, px, l.size.x, f)
	if most > 0 and n > most:
		l.max_lines_visible = most
		l.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		l.set_meta("trim", true)
		n = most
	l.size.y = n * lh + 2.0
	return n


## how many lines the words take in a width
static func count(t: String, px: int, w: float, f: Font = null) -> int:
	if f == null:
		f = font(SEMI)
	return int(roundf(f.get_multiline_string_size(t, HORIZONTAL_ALIGNMENT_LEFT, w, px).y / f.get_height(px)))


## one line that ends in ... when it is too long for its box
static func trim(l: Label) -> Label:
	l.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	l.set_meta("trim", true)
	return l


static func clear(n: Node) -> void:
	for c in n.get_children():
		n.remove_child(c)
		c.queue_free()


static func layer(parent: Node, id: String) -> Control:
	var c := Control.new()
	c.name = id
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.size = (parent as Control).size if parent is Control and (parent as Control).size.x > 0.0 else Vector2(1920, 1080)
	parent.add_child(c)
	return c
