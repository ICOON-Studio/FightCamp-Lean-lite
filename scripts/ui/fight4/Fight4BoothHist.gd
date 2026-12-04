extends RefCounted
## HUDC6 (S597, NARRATE7 item 7 for the .exe): the booth's HISTORY - every exchange so far, newest first: its headline, the hero
## punch, the WHY (two lines), the damage both ways, every punch; the round story at each bell. Opened only by the H key or the
## booth's HISTORY button; ESC, H or CLOSE shuts it. Our modal over the fight (a CanvasLayer above the hand), flat, no glow.

const BK := preload("res://scripts/ui/fight4/Fight4BoothKit.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const PANEL := Rect2(410, 90, 1100, 880)


static func open(booth: Control, hist: Array) -> Node:
	var cl := CanvasLayer.new()
	cl.name = "History"
	cl.layer = 60
	booth.add_child(cl)
	var dim := ColorRect.new()
	dim.color = Color(0, 0, 0, 0.66)
	dim.size = Vector2(1920, 1080)
	dim.mouse_filter = Control.MOUSE_FILTER_STOP
	cl.add_child(dim)
	var p := PanelContainer.new()
	var sb := BK.style(Color("#0b1020"), 8, Vector4(20, 12, 20, 16))
	sb.border_color = Color("#ffd200")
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
	var t := BK.label(top, 28, Color("#ffd200"), "bold")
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
		var none := BK.label(list, 26, Color("#e6ebf5"), "bold")
		none.text = "Nothing yet - the first exchange is still to come."
	for d in hist:
		_row(list, d)
	return cl


## one exchange (or a bell): the edge in the colour of the man who acted
static func _row(list: Control, d: Dictionary) -> void:
	var bell: bool = d.has("bell")
	var p := PanelContainer.new()
	var sb := BK.style(Color("#05070c"), 2, Vector4(16, 8, 16, 10))
	sb.border_width_left = 6
	sb.border_color = Color("#ffd200") if bell else (Color("#3d8bff") if int(d.get("k", 0)) == 0 else Color("#ff3b4a"))
	p.add_theme_stylebox_override("panel", sb)
	list.add_child(p)
	var v := BK.vbox(p)
	var w := PANEL.size.x - 100
	var hd := BK.rich(v, Color.WHITE)
	hd.custom_minimum_size = Vector2(w, 0)
	var n := "" if bell else "[color=#c3cad8]R%s - %s[/color]   " % [str(d.get("r", "")), str(d.get("n", ""))]
	hd.text = n + BK.bb(str(d.get("text", "")), "card")
	BK.fs(hd, 32)
	var rows: Array = []
	if bell:
		for l in d.get("story", []):
			rows.append([BK.bb(str(l), "dark"), 24, Color.WHITE])
	else:
		if str(d.get("hero", "")) != "":
			rows.append([BK.bb(str(d.hero), "card"), 24, Color("#d8deea")])
		for l in d.get("beats", []):   # RESOLVE1: every beat line, as the narrator said it
			rows.append([BK.esc(str(l)), 22, Color("#e6ebf5")])
		if str(d.get("why", "")) != "":
			rows.append([BK.bb(str(d.why), "dark"), 26, Color("#ffe08a")])
		if str(d.get("sub", "")) != "":
			rows.append([BK.esc(str(d.sub)), 26, Color("#e6ebf5")])
		if str(d.get("total", "")) != "":
			rows.append([BK.esc(str(d.total)), 22, Color("#c3cad8")])
		if str(d.get("chain", "")) != "":
			rows.append([BK.bb(str(d.chain), "chips"), 22, Color.WHITE])
	for r in rows:
		var rt := BK.rich(v, r[2])
		rt.custom_minimum_size = Vector2(w, 0)
		rt.text = r[0]
		BK.fs(rt, r[1])
