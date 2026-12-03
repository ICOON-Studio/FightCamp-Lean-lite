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
## TIPS1: a thing already used (FEINT USED, a card in the combination): grey, never the colour of READY
const OFF := Color("#3a3f4a")
const OFF_INK := Color("#a3aab8")
## TIPS1: the hover panel (Fight4Tip) - its size, sizes and timing live here so HUDFX2 restyles it in one place
const TIP_W := 300.0
const TIP_R := 10
const TIP_PAD := Vector2(14, 10)
const TIP_TITLE := 17
const TIP_BIG := 17
const TIP_TXT := 15
const TIP_GAP := 10.0
const TIP_DELAY := 0.3
const TIP_SHADOW := Color(0, 0, 0, 0.55)
## the ring between the two plates, above the beat row (stage coords): no hover panel goes there - the men are in it
const TIP_KEEP_OUT := Rect2(560, 0, 800, 622)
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


## TIPS1: every hover on the fight screen goes through Fight4Tip (never tooltip_text). side / anchor: Fight4Tip.attach
static func help(c: Control, spec: Variant, side: String = "up", anchor: Control = null) -> void:
	load("res://scripts/ui/fight4/Fight4Tip.gd").attach(c, spec, side, anchor)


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
	help(p, tip)
	put(p, text, 14, ink, Rect2(0, 0, w, 26), HORIZONTAL_ALIGNMENT_CENTER)
	return w


## a flat button (THROW, CONTINUE, the small answer buttons)
static func button(text: String, size: int, bg: Color, ink: Color, cb: Callable, tip: String = "") -> Button:
	var b := Button.new()
	b.text = say(text)
	b.focus_mode = Control.FOCUS_NONE
	help(b, tip)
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


## A PICTURE CARD (fight4_hud.js pcard). o: {id, art, name, kind, kind_col, cost, num, num_col, rows: [[word, value, colour]],
## big, big_col, big_word, small, subs: [[label, on, tip, Callable]], line, line_col, tip, off, pick, used, cb}. A card that cannot
## be played is grey and its bottom line (red) says why; the tooltip says it too. CARDFRAME1: drawn in look B (Fight4CardArt).
static func card(o: Dictionary, sz: Vector2) -> Button:
	return load("res://scripts/ui/fight4/Fight4CardArt.gd").card(o, sz)


## A SMALL CARD (fight4_hud.js slot): a slot of your combination, one of his shown cards. o: {art, n, name, sub, col, tip, cb}
## CARDFRAME1: drawn in look B (Fight4CardArt) - the painting, the frame in the slot's colour, the name on a dark strip.
static func slot(o: Dictionary, sz: Vector2) -> Control:
	return load("res://scripts/ui/fight4/Fight4CardArt.gd").slot(o, sz)


static func empty_slot(n: int, sz: Vector2, sub: String = "") -> Control:
	var p := Panel.new()
	var s := style(CLEAR, Color("#3a4766"), 10, 2)
	p.add_theme_stylebox_override("panel", s)
	p.size = sz
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	put(p, str(n), 40, Color("#3a4766"), Rect2(Vector2.ZERO, sz - Vector2(0, 30 if sub != "" else 0)), HORIZONTAL_ALIGNMENT_CENTER)
	if sub != "":   # TIPS1: the punches are full - what this slot can still take
		p.set_meta("sub", sub)
		wrap_text(p, sub, 14, DIM, Rect2(6, sz.y - 46, sz.x - 12, 42), "semi").horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return p
