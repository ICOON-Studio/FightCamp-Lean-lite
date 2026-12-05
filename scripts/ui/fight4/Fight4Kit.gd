extends RefCounted
## GODOTFIGHT1B (S596): the fight screen's look - the colours of the mock-up he picked (ops/previews/s596_hud/hud_ac_1080.png)
## and the widgets every part builds with: labels (never under 14 px), panels, bars, picture cards, slots, chips.
## Pictures load as imported resources (load("res://...")): the .exe packs only those.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const BG := Palette.F4_BG
const PAN := Palette.F4_PAN
const PAN2 := Palette.F4_PAN2
const SUNK := Palette.F4_SUNK
const LINE := Palette.F4_LINE
const EDGE := Palette.F4_EDGE
const TXT := Palette.F4_TXT
const DIM := Palette.F4_DIM
const GOLD := Palette.F4_GOLD
const RED := Palette.F4_RED
const BLUE := Palette.F4_BLUE
const GRN := Palette.F4_GRN
const ORG := Palette.F4_ORG
const PUR := Palette.F4_PUR
const INK := Palette.F4_INK
const CLEAR := Palette.F4_CLEAR
## TIPS1: a thing already used (FEINT USED, a card in the combination): grey, never the colour of READY
const OFF := Palette.F4_OFF
const OFF_INK := Palette.F4_OFF_INK
## TIPS1: the hover panel (Fight4Tip) - its size, sizes and timing live here so HUDFX2 restyles it in one place
const TIP_W := 300.0
const TIP_R := 10
const TIP_PAD := Vector2(14, 10)
const TIP_TITLE := 17
const TIP_BIG := 17
const TIP_TXT := 15
const TIP_GAP := 10.0
const TIP_DELAY := 0.3
const TIP_SHADOW := Palette.F4_TIP_SHADOW
## the men on the ring (stage coords): no hover panel goes there. HUDC1 (look C, S597): the ring fills the screen and the men
## stand ~half its height, between the plates' bottom and the hand
const TIP_KEEP_OUT := Rect2(520, 176, 880, 610)
## HUDC1 (S597, his pick Q-S294-373 "C bold arcade", ops/previews/s596_hudfx/mock/C_arcade_*.png): the look's tokens.
## The ring picture covers the whole 1920x1080 stage, the men drawn RING_SCALE x their 700 px frames (1056 px, as the web page's
## 410 px box x 2.5756), RING_Y lifts the picture so the heads sit under the plates. Plates are slanted (SKEW) black slabs.
## HUDC2 (S597, his note of 3 Dec "they are not alligned properly with the ring they seem to step outside"; the web page in
## 2f7dd56a6): the men x2.3 of the web's 410 box (was 2.5756, -11%) with their feet on the canvas at stage y ~785, the floor
## visible behind them - not giants on the canvas' back edge. Measured on the web page's own stills (Silk's hair at y 333,
## his rear boot at 815 at 1920x1080): x1.248 of the 700 px frames, lifted 155 (the old x1.51 / -31 put them at 262 / 782)
const RING_SCALE := 1.248
const RING_Y := 145.0   # HUDC3 (critic 2 item 8): 10 px higher, no boot sole on the hand caption
const SKEW := 0.22                 # StyleBoxFlat.skew of the slabs, ribbons and the big buttons
const SLANT := 0.2                 # the lean of the bold slanted type (FontVariation)
const SLAB := Palette.F4_SLAB
const CAP := Palette.F4_CAP       # HUDC3 (critic 2 item 4): every small caption at least this light, on a dark plate, 16 px+
const CAP_PLATE := Palette.F4_CAP_PLATE
const PLATE_L := Rect2(18, 16, 560, 150)    # his plate (the opponent's: mirrored at 1920 - x - w)
const CHIP_Y := 158.0                       # the chips, under the plate's slab
const LEFT_R := Rect2(24, 776, 440, 302)    # the combination / his shown punches / the corner words
const HAND_R := Rect2(488, 800, 1408, 278)  # the hand of full-art cards (HUDC5 item 7: 24 px after the combination, 24 px from the right edge)
const TILE_R := Rect2(24, 808, 1226, 262)   # while an exchange plays: one picture tile a beat
const BIG_R := Rect2(1270, 836, 630, 234)   # the big slanted line + the big yellow button
static var _slant: FontVariation = null
## CARDFACE2 (S597, his marks "better fonts please and headers", "something more glamorous game-like"): THE game display
## family - Bebas Neue (OFL, assets/fonts/BebasNeue-OFL.txt), heavy condensed, leaning like look C - for card names, the HIT /
## big numbers and plate headers. Small labels stay upright Barlow ("semi"). font_of("display") / display_font().
const DISPLAY_FONT := "res://assets/fonts/BebasNeue-Regular.ttf"
static var _display: FontVariation = null
static var _lean: FontVariation = null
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
	"takeit": "takeit", "lowk": "kb_lowk", "bodyk": "kb_bodyk", "headk": "kb_headk", "knee": "kb_knee"}   # KICKFIGHT1: the kick cards (the Teep has no painting yet)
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


## HUDC1: the bold type leaning forward (look C's names, numbers, big lines, buttons)
## HUDC2 (S597, critic 1 item 3 "the type is upright where C is italic"): Godot hands variation_transform to FreeType as
## [xx = x.x, xy = x.y, yx = y.x, yy = y.y] (x' = x + xy * y), so the lean is the X axis' y - the old (0,1)/(-SLANT,1) tilted
## the baseline instead and every "slanted" word stood upright. LEAN_T leans the glyphs forward ~12 degrees, as look C.
const LEAN_T := Transform2D(Vector2(1, SLANT), Vector2(0, 1), Vector2.ZERO)
static var _arcade: FontVariation = null


static func slant_font() -> Font:
	if _slant == null:
		_slant = FontVariation.new()
		_slant.base_font = UI.font("bold")
		_slant.variation_embolden = 0.5
		_slant.variation_transform = LEAN_T
	return _slant


## HUDC2: look C's arcade type - the game display family (CARDFACE2's Bebas Neue), heavy and leaning: names, the lead ribbon,
## the big yellow buttons, the replay words, the after-line, the tile results. Never under 20 px (the plain bold below).
static func arcade_font() -> Font:
	if _arcade == null:
		_arcade = FontVariation.new()
		_arcade.base_font = load(DISPLAY_FONT)
		_arcade.variation_embolden = 0.55
		_arcade.variation_transform = LEAN_T
		_arcade.spacing_glyph = 1
	return _arcade


## the same lean without the extra weight: small lines (under 22 px) stay crisp with an outline
static func lean_font() -> Font:
	if _lean == null:
		_lean = FontVariation.new()
		_lean.base_font = UI.font("bold")
		_lean.variation_transform = LEAN_T
	return _lean


## CARDFACE2: the game display family, leaning (names and big numbers; never under 20 px)
static func display_font() -> Font:
	if _display == null:
		_display = FontVariation.new()
		_display.base_font = load(DISPLAY_FONT)
		_display.variation_embolden = 0.15
		_display.variation_transform = Transform2D(Vector2(1, 0), Vector2(-SLANT, 1), Vector2.ZERO)
	return _display


static func font_of(kind: String) -> Font:
	if kind == "display":
		return display_font()
	if kind == "arcade":
		return arcade_font()
	return slant_font() if kind == "slant" else (lean_font() if kind == "lean" else UI.font(kind))


## HUDC1: a slanted slab (plates, ribbons, the big buttons); the colour bar at its foot when bar is not clear
static func slab_style(bg: Color, border: Color = CLEAR, bw: int = 0) -> StyleBoxFlat:
	var s := style(bg, border, 2, bw)
	s.skew = Vector2(SKEW, 0)
	return s


static func slab(parent: Control, rect: Rect2, bg: Color, border: Color = CLEAR, bw: int = 0) -> Panel:
	var p := Panel.new()
	p.add_theme_stylebox_override("panel", slab_style(bg, border, bw))
	p.position = rect.position
	p.size = rect.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(p)
	return p


## HUDC1: the big yellow slanted button (THROW, YOUR LEAD - PICK YOUR PUNCHES, CONTINUE): big word left, small words right
static func big_button(word: String, small: String, cb: Callable, tip: String = "", bg: Color = GOLD) -> Button:
	var b := button("", 14, bg, INK, cb, tip)
	for s in ["normal", "focus"]:
		b.add_theme_stylebox_override(s, slab_style(bg, INK, 3))
	b.add_theme_stylebox_override("hover", slab_style(bg.lightened(0.15), Palette.F4_WHITE, 3))
	b.add_theme_stylebox_override("pressed", slab_style(bg.darkened(0.15), INK, 3))
	b.add_theme_stylebox_override("disabled", slab_style(Palette.F4_4A4F5C, CLEAR, 0))
	b.set_meta("word", word)
	b.set_meta("small", small)
	b.resized.connect(func(): _big_words(b))
	b.tree_entered.connect(func(): _big_words(b))
	return b


static func _big_words(b: Button) -> void:
	for ch in b.get_children():
		if ch is Label:
			b.remove_child(ch)
			ch.queue_free()
	var ink: Color = INK if not b.disabled else Palette.F4_C9CED8
	var sz := b.size
	var word := say(str(b.get_meta("word", "")))
	var small := say(str(b.get_meta("small", "")))
	var x0 := sz.y * SKEW * 0.5 + 18.0
	var sw: float = slant_font().get_string_size(small, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x
	var room := sz.x - 2.0 * x0 - sw - 16.0
	var big := int(clampf(sz.y * 0.7, 24, 60))   # HUDC2: the arcade type (condensed caps: bigger px for the same height)
	while big > 22 and arcade_font().get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, big).x > room:
		big -= 2
	put(b, word, big, ink, Rect2(x0, 0, room + 8.0, sz.y), HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	put(b, small, 15, ink, Rect2(sz.x - x0 - sw - 4.0, 0, sw + 8.0, sz.y), HORIZONTAL_ALIGNMENT_RIGHT, "slant")


static func label(text: String, size: int, color: Color = TXT, kind: String = "bold") -> Label:
	var l := Label.new()
	l.text = say(text)
	l.add_theme_font_override("font", font_of("bold" if (kind in ["slant", "lean"] and size < 22) or (kind in ["display", "arcade"] and size < 20) else kind))   # skewed glyphs blur under 22 px (the condensed display type: 20)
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
	l.add_theme_color_override("font_outline_color", Palette.F4_RGBA_0_0_0_80)
	l.add_theme_constant_override("outline_size", 3)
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
	b.add_theme_stylebox_override("disabled", style(Palette.F4_4A4F5C, CLEAR, 10))
	for c in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color"]:
		b.add_theme_color_override(c, ink)
	b.add_theme_color_override("font_disabled_color", Palette.F4_B9C0CC)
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
	var s := style(CLEAR, Palette.F4_3A4766, 10, 2)
	p.add_theme_stylebox_override("panel", s)
	p.size = sz
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	put(p, str(n), 40, Palette.F4_3A4766, Rect2(Vector2.ZERO, sz - Vector2(0, 30 if sub != "" else 0)), HORIZONTAL_ALIGNMENT_CENTER)
	if sub != "":   # TIPS1: the punches are full - what this slot can still take
		p.set_meta("sub", sub)
		wrap_text(p, sub, 14, DIM, Rect2(6, sz.y - 46, sz.x - 12, 42), "semi").horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return p
