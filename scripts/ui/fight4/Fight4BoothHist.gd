extends RefCounted
## HUDC6 (S597, NARRATE7 item 7 for the .exe): the booth's HISTORY - every exchange so far, newest first: its headline, the hero
## punch, the WHY (two lines), the damage both ways, every punch; the round story at each bell. Opened only by the H key or the
## booth's HISTORY button; ESC, H or CLOSE shuts it. Our modal over the fight (a CanvasLayer above the hand), flat, no glow.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const BK := preload("res://scripts/ui/fight4/Fight4BoothKit.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const PANEL := Rect2(410, 90, 1100, 880)


static func open(booth: Control, hist: Array) -> Node:
	var cl := CanvasLayer.new()
	cl.name = "History"
	cl.layer = 60
	booth.add_child(cl)
	var dim := ColorRect.new()
	dim.color = Palette.F4_RGBA_0_0_0_66
	dim.size = Vector2(1920, 1080)
	dim.mouse_filter = Control.MOUSE_FILTER_STOP
	cl.add_child(dim)
	var p := PanelContainer.new()
	var sb := BK.style(Palette.F4_0B1020, 8, Vector4(20, 12, 20, 16))
	sb.border_color = Palette.F4_BOOTH_GOLD
	sb.set_border_width_all(2)
	p.add_theme_stylebox_override("panel", sb)
	p.position = PANEL.position
	p.size = PANEL.size
	p.custom_minimum_size = PANEL.size
	cl.add_child(p)
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", 10)
	p.add_child(v)
	var top := HBoxContainer.new()
	v.add_child(top)
	var t := BK.label(top, 28, Palette.F4_BOOTH_GOLD, "bold")
	t.text = "HISTORY"
	t.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	t.custom_minimum_size = Vector2(0, 0)
	var x := Button.new()
	x.name = "Close"
	x.text = "CLOSE  ESC"
	x.focus_mode = Control.FOCUS_NONE
	x.add_theme_font_override("font", Kit.font_of("bold"))
	x.add_theme_font_size_override("font_size", 22)
	x.pressed.connect(func(): booth.history(false))
	top.add_child(x)
	var sc := ScrollContainer.new()
	sc.custom_minimum_size = Vector2(PANEL.size.x - 40, PANEL.size.y - 90)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	v.add_child(sc)
	var list := VBoxContainer.new()
	list.add_theme_constant_override("separation", 10)
	list.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	sc.add_child(list)
	if hist.is_empty():
		var none := BK.label(list, 26, Palette.F4_E6EBF5, "bold")
		none.text = "Nothing yet - the first exchange is still to come."
	for d in hist:
		_row(list, d)
	return cl


## one exchange (or a bell): the edge in the colour of the man who acted
static func _row(list: Control, d: Dictionary) -> void:
	var bell: bool = d.has("bell")
	var p := PanelContainer.new()
	var sb := BK.style(Palette.F4_05070C, 2, Vector4(16, 8, 16, 10))
	sb.border_width_left = 6
	sb.border_color = Palette.F4_BOOTH_GOLD if bell else (Palette.F4_3D8BFF if int(d.get("k", 0)) == 0 else Palette.F4_FF3B4A)
	p.add_theme_stylebox_override("panel", sb)
	list.add_child(p)
	var v := BK.vbox(p)
	var w := PANEL.size.x - 100
	var hd := BK.rich(v, Palette.F4_WHITE)
	hd.custom_minimum_size = Vector2(w, 0)
	var n := "" if bell else "[color=#c3cad8]R%s - %s[/color]   " % [str(d.get("r", "")), str(d.get("n", ""))]
	hd.text = n + BK.bb(str(d.get("text", "")), "card")
	BK.fs(hd, 32)
	_beat_rows(v, w, d.get("cards", []))   # RESOLVE2: one row per beat with its two small cards
	var rows: Array = []
	if bell:
		for l in d.get("story", []):
			rows.append([BK.bb(str(l), "dark"), 24, Palette.F4_WHITE])
	else:
		# RESOLVE4B (critic item 10: "never a beat line twice"): the hero line is the winning beat, and the beat rows above already
		# say it word for word - it is shown only when they are not there
		if str(d.get("hero", "")) != "" and (d.get("cards", []) as Array).is_empty():
			rows.append([BK.bb(str(d.hero), "card"), 24, Palette.F4_D8DEEA])
		for l in (d.get("beats", []) if (d.get("cards", []) as Array).is_empty() else []):   # RESOLVE1: every beat line, as the narrator said it
			rows.append([BK.esc(str(l)), 22, Palette.F4_E6EBF5])
		if str(d.get("why", "")) != "":
			rows.append([BK.bb(str(d.why), "dark"), 26, Palette.F4_BOOTH_WARM])
		if str(d.get("sub", "")) != "":
			rows.append([BK.esc(str(d.sub)), 26, Palette.F4_E6EBF5])
		if str(d.get("total", "")) != "":
			rows.append([BK.esc(str(d.total)), 22, Palette.F4_BOOTH_GREY])
		if str(d.get("chain", "")) != "":
			rows.append([BK.bb(str(d.chain), "chips"), 22, Palette.F4_WHITE])
	for r in rows:
		var rt := BK.rich(v, r[2])
		rt.custom_minimum_size = Vector2(w, 0)
		rt.text = r[0]
		BK.fs(rt, r[1])

## RESOLVE2: the verdict row takes the beat that decided it (Fight4ResolveWhy.decided): the Why names it, the hero line is that
## beat; the beats come as small cards {k, a, b, t}
static func decide(d: Dictionary, rs) -> void:
	if rs == null:
		return
	d.cards = rs.taken_c.duplicate()
	if not rs.dec.is_empty():
		d.why = str(rs.dec.text)
		d.sub = ""
		d.hero = str(rs.dec.b.text)


static func _beat_rows(v: Control, w: float, cards: Array) -> void:
	var RK = load("res://scripts/ui/fight4/Fight4ResolveKit.gd")
	var i := 0
	for c in cards:
		i += 1
		var h := HBoxContainer.new()
		h.add_theme_constant_override("separation", 10)
		h.mouse_filter = Control.MOUSE_FILTER_IGNORE
		v.add_child(h)
		var n := BK.rich(h, Palette.F4_BOOTH_GOLD)
		n.custom_minimum_size = Vector2(28, 0)
		n.text = str(i)
		BK.fs(n, 22)
		for a in [str(c.get("a", "")), str(c.get("b", ""))]:
			var t: Texture2D = RK.tex(a) if a != "" else null
			if t == null:
				continue
			var tr := TextureRect.new()
			tr.texture = t
			tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
			tr.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
			tr.custom_minimum_size = Vector2(44, 60)
			tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
			h.add_child(tr)
		var rt := BK.rich(h, Palette.F4_3D8BFF if int(c.get("k", 0)) == 0 else Palette.F4_FF3B4A)
		rt.custom_minimum_size = Vector2(w - 160, 0)
		rt.text = BK.esc(str(c.get("t", "")))
		BK.fs(rt, 22)
