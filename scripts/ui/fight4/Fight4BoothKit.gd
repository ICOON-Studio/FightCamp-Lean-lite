extends RefCounted
## HUDC6 (S597): the narrator booth's words-to-BBCode and its widgets, out of Fight4Booth.gd (500-line rule). Pure helpers.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const INNER := 560.0 - 22.0 - 22.0 - 8.0
const PAD := Vector4(22, 6, 22, 8)


## [[k|words]] -> BBCode. how: "gold" (on the play-by-play slab), "card" (the card's headline), "chips" (the chain), "dark"
static func bb(s: String, how: String) -> String:
	var out := ""
	var at := 0
	for m in W.rx("\\[\\[([\\dgdaq])\\|([^\\]]*)\\]\\]").search_all(s):
		out += esc(s.substr(at, m.get_start() - at))
		var k: String = m.get_string(1)
		var t: String = esc(m.get_string(2))
		match k:
			"0", "1":
				if how == "chips":
					out += "[bgcolor=%s][color=#ffffff] %s [/color][/bgcolor]" % [Palette.F4_HEX_1D5FD6 if k == "0" else Palette.DECK_BOXING, t]
				else:
					out += "[color=%s]%s[/color]" % [(Palette.F4_HEX_0B3FA8 if k == "0" else Palette.F4_HEX_A3101C) if how == "gold" else (Palette.F4_HEX_8AB8FF if k == "0" else Palette.F4_HEX_FF7A84), t]
			"g":
				out += "[color=#aab3c5]%s[/color]" % t
			"d":
				out += "[i][color=#8fe9ff]%s[/color][/i]" % t
			"a":
				out += "[b][color=#ffe08a]%s[/color][/b]" % t
			"q":
				out += "[color=#9aa6bd]%s[/color]" % t
		at = m.get_end()
	return out + esc(s.substr(at))


static func esc(s: String) -> String:
	return s.replace("[", "[lb]")


## NARRATE7: at most 5 log lines, then "+N more - HISTORY (H)"
static func cap5(s: String) -> String:
	var L := s.split("\n", false)
	if L.size() <= 5:
		return s
	return "\n".join(L.slice(0, 4)) + "\n[[g|+%d more - HISTORY (H)]]" % (L.size() - 4)


static func style(bg: Color, radius: int = 2, pad: Vector4 = PAD) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = bg
	sb.set_corner_radius_all(radius)
	sb.content_margin_left = pad.x
	sb.content_margin_top = pad.y
	sb.content_margin_right = pad.z
	sb.content_margin_bottom = pad.w
	return sb


static func vbox(p: Control) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", 2)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_child(v)
	return v


static func chip(parent: Control, bg: Color, fg: Color) -> Label:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", style(bg, 3, Vector4(10, 1, 10, 1)))
	p.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(p)
	var l := label(p, 24, fg, "bold")
	l.autowrap_mode = TextServer.AUTOWRAP_OFF   # a chip is one short word
	l.custom_minimum_size = Vector2.ZERO
	return l


static func label(parent: Control, fs: int, c: Color, kind: String) -> Label:
	var l := Label.new()
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.custom_minimum_size = Vector2(INNER, 0)   # a wrapping line needs its width, or it reports one word a line
	l.add_theme_font_override("font", Kit.font_of(kind))
	l.add_theme_font_size_override("font_size", fs)
	l.add_theme_color_override("font_color", c)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l


static func rich(parent: Control, c: Color) -> RichTextLabel:
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.fit_content = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rt.custom_minimum_size = Vector2(INNER, 0)
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", Kit.font_of("bold"))
	rt.add_theme_font_override("bold_font", Kit.font_of("bold"))
	rt.add_theme_font_override("italics_font", Kit.font_of("slant"))
	rt.add_theme_color_override("default_color", c)
	parent.add_child(rt)
	return rt


static func fs(rt: RichTextLabel, px: int) -> void:
	for key in ["normal_font_size", "bold_font_size", "italics_font_size"]:
		rt.add_theme_font_size_override(key, maxi(22, px))
