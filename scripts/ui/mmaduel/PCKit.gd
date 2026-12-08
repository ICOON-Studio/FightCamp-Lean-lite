extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): the page's look (web/mmaduel.css) as Godot widgets - its colours, Bebas Neue for the
## big words and Barlow for the small, flat panels, buttons, rich lines. Every hover goes through OUR panel (Fight4Tip.attach,
## never tooltip_text). No glow anywhere (owner S597): flat fills and 1-3 px borders only.

const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const PCDraw := preload("res://scripts/ui/mmaduel/PCDraw.gd")
const BEBAS := "res://assets/fonts/BebasNeue-Regular.ttf"
const BARLOW := "res://assets/fonts/Barlow-SemiBold.ttf"
const BARLOW_B := "res://assets/fonts/Barlow-Bold.ttf"

const BG := Color("#0b1018")
const PAN := Color("#131b2a")
const LINE := Color("#26344d")
const YOU := Color("#3d7fe0")
const HIM := Color("#d9534a")
const YOU_T := Color("#8db8ff")
const HIM_T := Color("#ff8f86")
const GOLD := Color("#f2c230")
const STA := Color("#3ecf6e")
const DMG := Color("#ff5a4f")
const TXT := Color("#e8edf5")
const MUT := Color("#8b97ab")
const AMB := Color("#f0a73a")
const PUR := Color("#b98cff")
const GUARD := Color("#9fc1ff")
const WHY := Color("#ffcf8a")
const ROW := Color("#1a2336")
const ROW_E := Color("#2c3b57")
const DARK := Color("#0d1422")
const SUNK := Color("#26303f")

static var _fonts: Dictionary = {}


static func font(kind: String) -> Font:
	if not _fonts.has(kind):
		_fonts[kind] = load(BEBAS if kind == "b" else (BARLOW_B if kind == "rb" else BARLOW))
	return _fonts[kind]


static func hexs(c: Color) -> String:
	return "#" + c.to_html(false)


## a flat box: bg, border colour, border widths [left, top, right, bottom]
static func sbox(bg: Color, edge: Color = Color(0, 0, 0, 0), bw: Array = [0, 0, 0, 0], radius: int = 0) -> StyleBoxFlat:
	var s := StyleBoxFlat.new()
	s.bg_color = bg
	s.border_color = edge
	s.border_width_left = bw[0]
	s.border_width_top = bw[1]
	s.border_width_right = bw[2]
	s.border_width_bottom = bw[3]
	s.set_corner_radius_all(radius)
	s.anti_aliasing = false
	return s


static func box(parent: Control, rect: Rect2, bg: Color, edge: Color = Color(0, 0, 0, 0), bw: Array = [0, 0, 0, 0], radius: int = 0) -> Panel:
	var p := Panel.new()
	p.add_theme_stylebox_override("panel", sbox(bg, edge, bw, radius))
	p.position = rect.position
	p.size = rect.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(p)
	return p


## a one-line label. kind: "b" Bebas, "r" Barlow semibold, "rb" Barlow bold. align: 0 left, 1 centre, 2 right
static func lab(parent: Control, text: String, pos: Vector2, sz: Vector2, kind: String, px: int, col: Color, align: int = 0) -> Label:
	var l := Label.new()
	l.text = text
	l.clip_text = true
	l.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
	l.add_theme_font_override("font", font(kind))
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", col)
	l.horizontal_alignment = align
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.position = pos
	l.size = sz
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l


## a rich line (BBCode): [b]..[/b] is Bebas, plain text Barlow; [color] / [font_size] as usual. wrap: autowrap on.
static func rt(parent: Control, bb: String, rect: Rect2, px: int = 16, col: Color = TXT, align: int = 0, wrap: bool = true) -> RichTextLabel:
	var r := RichTextLabel.new()
	r.bbcode_enabled = true
	r.scroll_active = false
	r.fit_content = true   # MMAPORT4: always - a line taller than its box was not drawn at all (the judges' scores, the intro title, the ladder's extras); an unwrapped line only grows to its own height
	r.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if wrap else TextServer.AUTOWRAP_OFF
	r.add_theme_font_override("normal_font", font("r"))
	r.add_theme_font_override("bold_font", font("b"))
	r.add_theme_font_size_override("normal_font_size", px)
	r.add_theme_font_size_override("bold_font_size", px + 6)
	r.add_theme_color_override("default_color", col)
	r.add_theme_constant_override("line_separation", 0)
	r.position = rect.position
	r.size = rect.size
	r.clip_contents = true
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if align == 1 and not bb.begins_with("[center]"):   # a [center] inside a [center] adds an empty line above the text
		bb = "[center]" + bb + "[/center]"
	elif align == 2 and not bb.begins_with("[right]"):
		bb = "[right]" + bb + "[/right]"
	r.text = bb
	parent.add_child(r)
	return r


## [b] text at a size and colour (Bebas)
static func bb(t, px: int, col: Color) -> String:
	return "[b][font_size=%d][color=%s]%s[/color][/font_size][/b]" % [px, hexs(col), str(t)]


static func cl(t, col: Color, px: int = 0) -> String:
	return ("[font_size=%d]" % px if px else "") + "[color=%s]%s[/color]" % [hexs(col), str(t)] + ("[/font_size]" if px else "")


## the page's .btn: kind "" (dark), "ghost", "go" (gold), "small", "on" (gold edge); act: called on press
static func btn(parent: Control, text: String, rect: Rect2, kind: String, act: Callable, px: int = 26) -> Button:
	var b := Button.new()
	b.text = text
	b.focus_mode = Control.FOCUS_NONE
	b.position = rect.position
	b.size = rect.size
	b.add_theme_font_override("font", font("b"))
	b.add_theme_font_size_override("font_size", px)
	var go: bool = kind.contains("go")
	var ghost: bool = kind.contains("ghost")
	var on: bool = kind.contains("on")
	var bg: Color = GOLD if go else (Color(0, 0, 0, 0) if ghost else Color("#26344d"))
	var edge: Color = GOLD if go or on else Color("#3a4c6c")
	var fc: Color = Color("#111111") if go else (GOLD if on else TXT)
	b.add_theme_stylebox_override("normal", sbox(bg, edge, [2, 2, 2, 2]))
	b.add_theme_stylebox_override("hover", sbox(bg, Color.WHITE, [2, 2, 2, 2]))
	b.add_theme_stylebox_override("pressed", sbox(bg, Color.WHITE, [2, 2, 2, 2]))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_stylebox_override("disabled", sbox(bg, edge, [2, 2, 2, 2]))
	for k in ["font_color", "font_hover_color", "font_pressed_color", "font_focus_color", "font_disabled_color"]:
		b.add_theme_color_override(k, fc)
	if act.is_valid():
		b.pressed.connect(func():
			_click()
			act.call())
	parent.add_child(b)
	return b


static func _click() -> void:
	if DisplayServer.get_name() != "headless":
		preload("res://scripts/audio/Sfx.gd").play("ui_click")


## a control drawn by a Callable fn(ctrl) (bars, pips, marks)
static func drawn(parent: Control, rect: Rect2, fn: Callable) -> Control:
	var d: Control = PCDraw.new()
	d.fn = fn
	d.position = rect.position
	d.size = rect.size
	d.custom_minimum_size = rect.size
	d.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(d)
	return d


## our hover panel: spec = {title, rows: [[label, value, cls]], foot} (the page's tipFor) or a Fight4Tip text
static func tip(c: Control, spec, side: String = "up") -> void:
	if spec == null:
		return
	Tip.attach(c, spec if spec is String or spec is Callable else tip_text(spec), side)


static func _plain(t) -> String:
	var s: String = str(t).replace("<br>", "\n")
	var re := RegEx.create_from_string("<[^>]*>")
	return re.sub(s, "", true).replace("&#39;", "'").replace("&amp;", "&")


## {title, rows, foot} -> the Fight4Tip text ("# Title", "LABEL|value|tone", lines)
static func tip_text(d: Dictionary) -> String:
	var out: Array = ["# " + _plain(d.get("title", ""))]
	for r in d.get("rows", []):
		var tone: String = "red" if r.size() > 2 and r[2] == "dm" else ("grn" if r.size() > 2 and r[2] == "sg" else "txt")
		out.append(_plain(r[0]) + "|" + _plain(r[1]) + "|" + tone)
	var foot: String = _plain(d.get("foot", ""))
	for line in foot.split("\n"):
		if line.strip_edges() != "":
			out.append(line.strip_edges())
	return "\n".join(out)


static func clear(n: Node) -> void:
	for c in n.get_children():
		n.remove_child(c)
		c.queue_free()


## a row that clicks: left press anywhere on it (its children pass the mouse up) runs act
static func clickable(c: Control, act: Callable) -> void:
	c.mouse_filter = Control.MOUSE_FILTER_STOP
	c.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	c.gui_input.connect(func(e: InputEvent):
		if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT:
			c.accept_event()
			_click()
			act.call())


## a plain Control as a click target (mouse stop) with an act
static func hit(parent: Control, rect: Rect2, act: Callable) -> Control:
	var c := Button.new()
	c.flat = true
	c.focus_mode = Control.FOCUS_NONE
	c.position = rect.position
	c.size = rect.size
	for k in ["normal", "hover", "pressed", "focus", "disabled"]:
		c.add_theme_stylebox_override(k, StyleBoxEmpty.new())
	if act.is_valid():
		c.pressed.connect(func():
			_click()
			act.call())
	parent.add_child(c)
	return c
