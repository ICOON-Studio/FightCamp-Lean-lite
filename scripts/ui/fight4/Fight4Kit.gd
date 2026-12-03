extends RefCounted
## GODOTFIGHT1B (S596): the fight screen's look - the colours of the mock-up he picked (ops/previews/s596_hud/hud_ac_1080.png)
## and the widgets every part builds with: labels (never under 14 px), panels, bars, picture cards, slots, chips.
## Pictures load as imported resources (load("res://...")): the .exe packs only those.

const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const BG := Color("#0f1218")
const PAN := Color("#161c2b")
const PAN2 := Color("#1c2335")
const SUNK := Color("#0e1320")
const LINE := Color("#2d3a57")
const EDGE := Color("#34405e")
const TXT := Color("#e9edf5")
const DIM := Color("#8d99b3")
const GOLD := Color("#ffc83a")
const RED := Color("#ff5d5d")
const BLUE := Color("#5aa0ff")
const GRN := Color("#3ccf7a")
const ORG := Color("#ff9a3c")
const PUR := Color("#c58cff")
const INK := Color("#1a1a1a")
const CLEAR := Color(0, 0, 0, 0)
const MIN_TEXT := 14
## S596 (Lucy v Maria said "makes him pay", "his weapon"): a women's bout says she / her. Fight4Screen.start_bout sets `she`
## from the career boxer's sex (both boxers are women: women only box women); every word on the screen goes through say().
const SHE := {"he": "she", "He": "She", "HE": "SHE", "him": "her", "Him": "Her", "HIM": "HER", "his": "her", "His": "Her",
	"HIS": "HER", "himself": "herself", "Himself": "Herself"}
static var she := false
## WOMENART1 (S596): the side colours - you and him. The house bout: you blue, him red. The career books HIS boxer in the red
## corner (fight night, the result page): there you are red and he is blue, so the card fight says the same (Fight4Screen.start_bout).
static var ME := BLUE
static var HIM := RED
static var _she_re: RegEx = null

## card id -> picture (fight4_hud.js ART); the Body Cross shows the Body Jab's, the Feint has none
const ART := {"jab": "jab", "stiff": "stiff", "cross": "cross", "hook": "hook", "check": "check", "rhook": "rhook", "upper": "upper",
	"over": "over", "bjab": "bjab", "bhook": "bhook", "bcross": "bjab", "guard": "guard", "in": "stepin", "back": "back",
	"circle": "circle", "blockhigh": "blockhigh", "blocklow": "blocklow", "slip": "slip", "roll": "roll", "clinch": "clinch",
	"takeit": "takeit"}
const WEIGHT := ["", "LIGHT", "MEDIUM", "HEAVY"]


## GODOTFIGHT3: every button of the fight screen clicks (ui_click - the kept click; menu_click has no kept file)
static func click() -> void:
	preload("res://scripts/audio/Sfx.gd").play("ui_click")


static func tex(id: String) -> Texture2D:
	if not ART.has(id):
		return null
	return load("res://assets/fight4/cards/" + str(ART[id]) + ".webp")


## speed by weight (fight4.html spdOf): light 3, medium 2, heavy 1
static func speed(c: Dictionary) -> int:
	return 4 - int(c.w)


## the words as this bout says them (she / her in a women's bout)
static func say(t: String) -> String:
	if not she or t == "":
		return t
	if _she_re == null:
		_she_re = RegEx.create_from_string("\\b(he|He|HE|him|Him|HIM|his|His|HIS|himself|Himself)\\b")
	var out := ""
	var at := 0
	for m in _she_re.search_all(t):
		out += t.substr(at, m.get_start() - at) + str(SHE[m.get_string()])
		at = m.get_end()
	return out + t.substr(at)


static func label(text: String, size: int, color: Color = TXT, kind: String = "bold") -> Label:
	var l := Label.new()
	l.text = say(text)
	l.add_theme_font_override("font", UI.font(kind))
	l.add_theme_font_size_override("font_size", maxi(size, MIN_TEXT))
	l.add_theme_color_override("font_color", color)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return l


## a label in a fixed box; words that do not fit end in "..."
static func put(parent: Control, text: String, size: int, color: Color, rect: Rect2, align: int = HORIZONTAL_ALIGNMENT_LEFT, kind: String = "bold") -> Label:
	var l := label(text, size, color, kind)
	l.clip_text = true
	l.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	l.horizontal_alignment = align
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.position = rect.position
	l.size = rect.size
	parent.add_child(l)
	return l


## a dark rim so words stay readable over a bar's edge
static func outline(l: Label) -> Label:
	l.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.85))
	l.add_theme_constant_override("outline_size", 4)
	return l


## words that wrap inside a box (two or three short lines)
static func wrap_text(parent: Control, text: String, size: int, color: Color, rect: Rect2, kind: String = "semi") -> Label:
	var l := label(text, size, color, kind)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.clip_text = true
	l.position = rect.position
	l.size = rect.size
	parent.add_child(l)
	return l


static func style(bg: Color, border: Color = CLEAR, radius: int = 8, bw: int = 0, left: int = -1) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = border
	s.set_border_width_all(bw)
	if left >= 0:
		s.border_width_left = left
	s.set_corner_radius_all(radius)
	return s


static func box(parent: Control, rect: Rect2, bg: Color, border: Color = CLEAR, radius: int = 8, bw: int = 0, left: int = -1) -> Panel:
	var p := Panel.new()
	p.add_theme_stylebox_override("panel", style(bg, border, radius, bw, left))
	p.position = rect.position
	p.size = rect.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(p)
	return p


## a picture that fills its box (cut at the edges, never squashed)
static func picture(parent: Control, rect: Rect2, t: Texture2D, flip: bool = false) -> TextureRect:
	var clip := Control.new()
	clip.clip_contents = true
	clip.position = rect.position
	clip.size = rect.size
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(clip)
	var tr := TextureRect.new()
	tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	tr.flip_h = flip
	tr.texture = t
	tr.position = Vector2.ZERO
	tr.size = rect.size
	tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip.add_child(tr)
	return tr


## a round token: the order number (top left) or the stamina gem (top right)
static func token(parent: Control, centre: Vector2, r: float, text: String, bg: Color, ink: Color = INK) -> void:
	var p := box(parent, Rect2(centre - Vector2(r, r), Vector2(2 * r, 2 * r)), bg, INK, int(r), 2)
	put(p, text, int(r * 1.0) + 2, ink, Rect2(Vector2.ZERO, Vector2(2 * r, 2 * r)), HORIZONTAL_ALIGNMENT_CENTER)


## a chip: TIRED, FEINT READY, HEAD HURT ... (word on a colour); returns its width
static func chip(parent: Control, pos: Vector2, text: String, bg: Color, ink: Color, tip: String = "") -> float:
	var w := 18.0 + text.length() * 9.5
	var p := box(parent, Rect2(pos, Vector2(w, 26)), bg, CLEAR, 5)
	p.mouse_filter = Control.MOUSE_FILTER_PASS
	p.tooltip_text = say(tip)
	put(p, text, 14, ink, Rect2(0, 0, w, 26), HORIZONTAL_ALIGNMENT_CENTER)
	return w


## a flat button (THROW, CONTINUE, the small answer buttons)
static func button(text: String, size: int, bg: Color, ink: Color, cb: Callable, tip: String = "") -> Button:
	var b := Button.new()
	b.text = say(text)
	b.focus_mode = Control.FOCUS_NONE
	b.tooltip_text = say(tip)
	b.add_theme_font_override("font", UI.font("bold"))
	b.add_theme_font_size_override("font_size", maxi(size, MIN_TEXT))
	for s in ["normal", "focus"]:
		b.add_theme_stylebox_override(s, style(bg, CLEAR, 10))
	b.add_theme_stylebox_override("hover", style(bg.lightened(0.18), CLEAR, 10))
	b.add_theme_stylebox_override("pressed", style(bg.darkened(0.15), CLEAR, 10))
	b.add_theme_stylebox_override("disabled", style(Color("#4a4f5c"), CLEAR, 10))
	for c in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
		b.add_theme_color_override(c, ink)
	b.add_theme_color_override("font_disabled_color", Color("#b9c0cc"))
	b.pressed.connect(cb)
	b.pressed.connect(click)
	return b


## A PICTURE CARD (fight4_hud.js pcard). o: {art, name, kind, kind_col, cost, num, num_col, rows: [[word, value, colour]],
## big, big_col, small, subs: [[label, on, tip, Callable]], line, line_col, tip, off, pick, cb}. A card that cannot be played
## is grey and its bottom line (red) says why; the tooltip says it too.
static func card(o: Dictionary, sz: Vector2) -> Button:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	b.custom_minimum_size = sz
	var pick: bool = o.get("pick", false)
	var off: bool = o.get("off", false)
	var edge := GOLD if pick else EDGE
	b.add_theme_stylebox_override("normal", style(PAN2, edge, 12, 3))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_stylebox_override("hover", style(Color("#26304a"), GOLD if pick else Color("#8aa2d6"), 12, 3))
	b.add_theme_stylebox_override("pressed", style(Color("#26304a"), GOLD, 12, 3))
	b.add_theme_stylebox_override("disabled", style(Color("#15192a"), Color("#262d40"), 12, 3))
	b.tooltip_text = str(o.get("tip", ""))
	b.disabled = off
	if o.has("cb") and not off:
		b.pressed.connect(o.cb)
		b.pressed.connect(click)
	var w := sz.x
	var ah := 100.0
	var t: Texture2D = tex(str(o.get("art", "")))
	var body := Control.new()   # everything but the reason line, greyed when the card is off
	body.mouse_filter = Control.MOUSE_FILTER_IGNORE
	body.size = sz
	b.add_child(body)
	if t:
		picture(body, Rect2(3, 3, w - 6, ah), t)
	else:
		box(body, Rect2(3, 3, w - 6, ah), Color("#2e2147"), CLEAR, 10)
		put(body, str(o.get("glyph", "")), 40, PUR, Rect2(14, 40, w * 0.5, 56), HORIZONTAL_ALIGNMENT_LEFT)
	if str(o.get("num", "")) != "":
		token(body, Vector2(22, 22), 15, str(o.num), o.get("num_col", GOLD))
	if o.get("cost", null) != null:
		token(body, Vector2(w - 26, 24), 17, str(o.cost), GOLD)
		var sp := box(body, Rect2(w - 78, 45, 72, 20), Color(0, 0, 0, 0.72), CLEAR, 4)
		put(sp, "STAMINA", 14, GOLD, Rect2(0, -1, 72, 22), HORIZONTAL_ALIGNMENT_CENTER)
	put(body, str(o.get("name", "")), 19, TXT, Rect2(10, ah + 6, w - 20, 26))
	put(body, str(o.get("kind", "")), 14, o.get("kind_col", DIM), Rect2(10, ah + 31, w - 20, 20))
	var y := ah + 54
	var rows: Array = o.get("rows", [])
	for r in rows:
		box(body, Rect2(8, y, w - 16, 23), SUNK, CLEAR, 5)
		put(body, str(r[0]), 14, DIM, Rect2(14, y, w - 28, 23), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		put(body, str(r[1]), 18, r[2], Rect2(14, y - 1, w - 28, 25), HORIZONTAL_ALIGNMENT_RIGHT)
		y += 25
	if o.has("big"):
		put(body, str(o.big), 30, o.get("big_col", TXT), Rect2(10, y - 2, w - 20, 36))
		var subs0: Array = o.get("subs", [])
		wrap_text(body, str(o.get("small", "")), 14, DIM, Rect2(10, y + 34, w - 20, 22 if subs0.size() else 40))
	var subs: Array = o.get("subs", [])
	if subs.size():
		var sx := 8.0
		var sw := (w - 16 - 4 * (subs.size() - 1)) / subs.size()
		for s in subs:
			var sb := button(str(s[0]), 14, Color("#3a3320") if s[1] else Color("#232b3f"), TXT, s[3], str(s[2]))
			sb.position = Vector2(sx, sz.y - 70)
			sb.size = Vector2(sw, 30)
			sb.clip_text = true
			sb.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
			sb.disabled = off
			b.add_child(sb)
			sx += sw + 4
	if off:
		body.modulate = Color(0.5, 0.5, 0.55, 0.8)
	var ln := str(o.get("line", ""))
	if ln != "":
		put(b, ln, 14, o.get("line_col", GRN), Rect2(10, sz.y - 27, w - 20, 24), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	return b


## A SMALL CARD (fight4_hud.js slot): a slot of your combination, one of his shown cards. o: {art, n, name, sub, col, tip, cb}
static func slot(o: Dictionary, sz: Vector2) -> Control:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	var col: Color = o.get("col", BLUE)
	for s in ["normal", "hover", "pressed", "disabled"]:
		b.add_theme_stylebox_override(s, style(PAN2.lightened(0.06) if s == "hover" else PAN2, col, 10, 3))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.tooltip_text = str(o.get("tip", ""))
	if o.has("cb"):
		b.pressed.connect(o.cb)
		b.pressed.connect(click)
	var t: Texture2D = tex(str(o.get("art", "")))
	if t:
		picture(b, Rect2(3, 3, sz.x - 6, 54), t)
	else:
		box(b, Rect2(3, 3, sz.x - 6, 54), Color("#262f46"), CLEAR, 8)
		put(b, "?", 30, Color("#55607a"), Rect2(3, 3, sz.x - 6, 54), HORIZONTAL_ALIGNMENT_CENTER)
	if str(o.get("n", "")) != "":
		token(b, Vector2(19, 19), 12, str(o.n), GOLD)
	put(b, str(o.get("name", "")), 15, TXT, Rect2(7, 59, sz.x - 12, 22))
	wrap_text(b, str(o.get("sub", "")), 14, o.get("sub_col", DIM), Rect2(7, 80, sz.x - 12, sz.y - 82), "semi")
	return b


static func empty_slot(n: int, sz: Vector2) -> Control:
	var p := Panel.new()
	var s := style(CLEAR, Color("#3a4766"), 10, 2)
	p.add_theme_stylebox_override("panel", s)
	p.size = sz
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	put(p, str(n), 40, Color("#3a4766"), Rect2(Vector2.ZERO, sz), HORIZONTAL_ALIGNMENT_CENTER)
	return p
