extends Control
## GODOTFIGHT1B (S596): the HUD over the ring, as the mock-up he picked (hud_ac_1080.png): the TV score bug (names, JUDGES
## score, ROUND n OF 3, EXCHANGE n OF 10, whose lead), a name plate a man on the ring's lower edges (HEAD and BODY bars with
## numbers, STAMINA and GUARD as word + number, the chips), RANGE Close / Mid / Long, and the beat-by-beat row of the last
## exchange. It draws what the screen hands it: the bars AS THEY WERE at the line being shown (S), never the live rules.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")

const STYLE_N := {"out": "Out-fighter", "press": "Pressure fighter", "counter": "Counter-puncher"}
const RING_H := 620.0
const ROW_Y := 622.0

var bug: Control
var plates: Array = [null, null]
var range_box: Control
var beats: Control
var flash: Label


func build() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 760)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	bug = _layer()
	plates = [_layer(), _layer()]
	range_box = _layer()
	beats = _layer()


func _layer() -> Control:
	var c := Control.new()
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.size = Vector2(1920, 760)
	add_child(c)
	return c


static func _clear(c: Control) -> void:
	for ch in c.get_children():
		c.remove_child(ch)
		ch.queue_free()


## everything above the hand: scr holds G, S (bars as shown), V (round, exchange, lead, score, kds as shown), HS (feints, holds played)
func refresh(scr) -> void:
	var G: Dictionary = scr.G
	_bug(G, scr.V)
	for k in [0, 1]:
		_plate(k, scr)
	_range(scr.V.d)


func _bug(G: Dictionary, V: Dictionary) -> void:
	_clear(bug)
	var T: Dictionary = G.T
	var sc: Array = V.score
	for k in [0, 1]:
		var x := 655.0 if k == 0 else 1062.0
		var bx := Kit.box(bug, Rect2(x, 12, 203, 80), Color(0.07, 0.09, 0.14, 0.92), Kit.CLEAR, 6)
		var col := Kit.BLUE if k == 0 else Kit.RED
		var nm := str(G.f[k].n).to_upper()
		Kit.put(bx, nm, 34, col, Rect2(14 if k == 0 else 80, 8, 112, 50), HORIZONTAL_ALIGNMENT_LEFT if k == 0 else HORIZONTAL_ALIGNMENT_RIGHT)
		var sx := 130.0 if k == 0 else 12.0
		Kit.put(bx, D.num(sc[k]), 44, Kit.TXT, Rect2(sx, 0, 62, 56), HORIZONTAL_ALIGNMENT_CENTER)
		Kit.put(bx, "JUDGES", 14, Kit.DIM, Rect2(sx - 6, 52, 74, 22), HORIZONTAL_ALIGNMENT_CENTER)
		bx.mouse_filter = Control.MOUSE_FILTER_PASS
		bx.tooltip_text = "The judges' cards: 10 to the winner of a round. This round so far: you %s, %s %s." % [D.num(V.rd[0]), G.f[1].n, D.num(V.rd[1])]
	var mid := Kit.box(bug, Rect2(858, 12, 204, 80), Kit.GOLD, Kit.CLEAR, 2)
	Kit.put(mid, "ROUND %s OF %s" % [D.num(V.r), D.num(T.rounds)], 14, Kit.INK, Rect2(0, 4, 204, 20), HORIZONTAL_ALIGNMENT_CENTER)
	Kit.put(mid, D.num(V.r), 34, Kit.INK, Rect2(0, 18, 204, 40), HORIZONTAL_ALIGNMENT_CENTER)
	Kit.put(mid, "EXCHANGE %s OF %s" % [D.num(mini(int(T.exch), int(V.x))), D.num(T.exch)], 14, Kit.INK, Rect2(0, 56, 204, 22), HORIZONTAL_ALIGNMENT_CENTER)
	var me_lead: bool = V.lead == 0
	var tab_txt := "YOUR LEAD" if me_lead else str(G.f[1].n).to_upper() + " LEADS"
	var tab_col: Color = Kit.BLUE if me_lead else Kit.RED
	if G.over:   # S596: the end screen says who won, not whose lead it was
		tab_txt = "DRAW" if G.winner < 0 else ("YOU WIN" if G.winner == 0 else str(G.f[1].n).to_upper() + " WINS")
		tab_col = Kit.GOLD if G.winner < 0 else (Kit.BLUE if G.winner == 0 else Kit.RED)
	var tab := Kit.box(bug, Rect2(868, 92, 184, 30), tab_col, Kit.CLEAR, 4)
	flash = Kit.put(tab, tab_txt, 18, Kit.INK, Rect2(0, 0, 184, 30), HORIZONTAL_ALIGNMENT_CENTER)


## a fight moment as a word on the lead tab (fx.js): CRITICAL, KNOCKDOWN, HE MISSED, YOUR LEAD ... then it settles back
func moment(word: String, col: Color) -> void:
	if flash == null:
		return
	var tab: Control = flash.get_parent()
	var keep := flash.text
	flash.text = Kit.say(word)
	tab.add_theme_stylebox_override("panel", Kit.style(col, Kit.CLEAR, 4))
	tab.pivot_offset = tab.size / 2
	var tw := tab.create_tween()
	tw.tween_property(tab, "scale", Vector2(1.25, 1.25), 0.12)
	tw.tween_property(tab, "scale", Vector2.ONE, 0.25)
	tw.tween_interval(0.5)
	tw.tween_callback(func():
		if is_instance_valid(flash) and flash.text == word:
			flash.text = keep)


func _plate(k: int, scr) -> void:
	var c: Control = plates[k]
	_clear(c)
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var s: Array = scr.S[k]
	var right := k == 1
	var x0 := 1360.0 if right else 0.0
	var col := Kit.RED if right else Kit.BLUE
	var p := Kit.box(c, Rect2(x0, 436, 560, 184), Color(0.06, 0.08, 0.12, 0.86), Kit.CLEAR, 0)
	Kit.box(p, Rect2(0, 0, 560, 4), col, Kit.CLEAR, 0)
	var al := HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT
	var nm := Kit.put(p, str(f.n).to_upper(), 40, col, Rect2(18, 8, 524, 50), al)
	nm.mouse_filter = Control.MOUSE_FILTER_PASS
	var a: Dictionary = f.a
	nm.tooltip_text = "%s\nPower %s  Speed %s  Timing %s  Defence %s  Chin %s  Cardio %s" % [STYLE_N[f.style], a.power, a.speed, a.timing, a.defence, a.chin, a.cardio]
	var nw: float = UI.font("bold").get_string_size(str(f.n).to_upper(), HORIZONTAL_ALIGNMENT_LEFT, -1, 40).x
	var sty: String = STYLE_N[f.style] + (" - you" if k == 0 else "")
	Kit.put(p, sty, 16, Kit.DIM, Rect2(18 if right else 30 + nw, 22, 524 - nw - 16, 30), al, "semi")
	_bar(p, 64, "HEAD", s[0], f.headMax, Kit.RED, right, "At 0: knocked out. Under half: HURT - punches at the head crit +%s." % T.cHurt)
	_bar(p, 98, "BODY", s[1], f.bodyMax, Kit.ORG, right, "At 0: stopped by a body shot. Under half: HURT - no stamina back between exchanges.")
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 8)
	row.alignment = BoxContainer.ALIGNMENT_END if right else BoxContainer.ALIGNMENT_BEGIN
	row.position = Vector2(18, 136)
	row.size = Vector2(524, 36)
	row.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_child(row)
	var items: Array = []
	items.append(_stat("STAMINA", D.num(s[2]), "of " + D.num(f.stMax), Kit.GOLD, "Pays for punches, steps and answers. +%s back each exchange, %s between rounds." % [T.stBack, D.num(T.stRoundC * a.cardio)]))
	items.append(_stat("GUARD", D.num(s[3]), "of " + D.num(T.gmax), Kit.GRN, "Each blocked punch takes 1 (light), 2 (medium) or 4 (heavy). At 0 the guard is BROKEN. +%s back each exchange." % T.regen))
	var V: Dictionary = scr.V
	if s[0] <= f.headMax * T.hurt:
		items.append(_chip("HEAD HURT", Color("#e23b4a"), Kit.TXT, "Under half: punches at the head crit +%s; a medium or heavy crit there is a KNOCKDOWN unless the chin holds." % T.cHurt))
	if s[1] <= f.bodyMax * T.hurt:
		items.append(_chip("BODY HURT", Color("#e23b4a"), Kit.TXT, "Under half: no stamina back between exchanges; body punches crit +%s." % T.cHurt))
	if s[2] <= T.tired:
		items.append(_chip("TIRED", Kit.GOLD, Kit.INK, "Stamina %s or less: his punches lose %s hit %%." % [T.tired, T.tiredHit]))
	if T.feint:
		var spent: bool = int(scr.HS.feint.get(k, -1)) == int(V.r)
		items.append(_chip("FEINT SPENT" if spent else "FEINT READY", Color("#2a2440") if spent else Color("#3a2a5a"), Color("#8d7fb0") if spent else Kit.PUR,
			"The feint is spent this round." if spent else "A feint this round: the first punch shown and not thrown."))
	var holds: int = int(scr.HS.hold.get(k, {}).get(V.r, 0))
	if T.holdWarn and holds:
		items.append(_chip("HOLDS %d of %s" % [holds, D.num(T.holdWarn)], Kit.GOLD, Kit.INK, "Holds this round: the referee warns at %s and takes a point at %s." % [D.num(T.holdWarn - 1), D.num(T.holdWarn)]))
	if V.kds[1 - k]:
		items.append(_chip("DOWN %s of %s" % [D.num(V.kds[1 - k]), D.num(T.kdWin)], Color("#e23b4a"), Kit.TXT, "%s knockdowns end the bout." % D.num(T.kdWin)))
	if right:
		items.reverse()
	for it in items:
		row.add_child(it)
	# GODOTFIGHT4: five chips (DOWN, FEINT, HEAD HURT, GUARD, STAMINA) ran past the screen's right edge on his plate - the
	# row grows toward the ring instead, never off the screen
	var need: float = row.get_combined_minimum_size().x
	if right and need > 524.0:
		row.position.x = 18.0 + 524.0 - need


func _bar(p: Control, y: float, word: String, v, m, col: Color, right: bool, tip: String) -> void:
	var tr := Kit.box(p, Rect2(18, y, 524, 28), Color("#0b0f18"), Color("#273250"), 4, 1)
	tr.mouse_filter = Control.MOUSE_FILTER_PASS
	tr.tooltip_text = Kit.say(tip)
	var w := 522.0 * clampf(float(maxf(0, v)) / maxf(1, m), 0.0, 1.0)
	var fill := Kit.box(tr, Rect2(523 - w if right else 1, 1, w, 26), col, Kit.CLEAR, 4)
	fill.modulate.a = 0.95
	Kit.outline(Kit.put(tr, word, 14, Kit.TXT, Rect2(10, 0, 504, 28), HORIZONTAL_ALIGNMENT_LEFT))
	Kit.put(tr, "%s / %s" % [D.num(maxf(0, v) if typeof(v) == TYPE_FLOAT else maxi(0, v)), D.num(m)], 18, Kit.TXT, Rect2(10, 0, 504, 28), HORIZONTAL_ALIGNMENT_RIGHT)


func _stat(word: String, val: String, of: String, col: Color, tip: String) -> Control:
	var pc := PanelContainer.new()
	var st := Kit.style(Color("#11151f"), Kit.CLEAR, 6)
	st.content_margin_left = 10
	st.content_margin_right = 10
	pc.add_theme_stylebox_override("panel", st)
	pc.tooltip_text = Kit.say(tip)
	pc.mouse_filter = Control.MOUSE_FILTER_PASS
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", 6)
	h.mouse_filter = Control.MOUSE_FILTER_IGNORE
	pc.add_child(h)
	for x in [[word, 14, col], [val, 24, col], [of, 14, Kit.DIM]]:
		var l := Kit.label(x[0], x[1], x[2])
		l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		l.size_flags_vertical = Control.SIZE_FILL
		h.add_child(l)
	return pc


func _chip(text: String, bg: Color, ink: Color, tip: String) -> Control:
	var pc := PanelContainer.new()
	var st := Kit.style(bg, Kit.CLEAR, 5)
	st.content_margin_left = 9
	st.content_margin_right = 9
	pc.add_theme_stylebox_override("panel", st)
	pc.tooltip_text = Kit.say(tip)
	pc.mouse_filter = Control.MOUSE_FILTER_PASS
	var l := Kit.label(text, 14, ink)
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	pc.add_child(l)
	return pc


func _range(d: int) -> void:
	_clear(range_box)
	var p := Kit.box(range_box, Rect2(770, 572, 380, 42), Color(0.07, 0.09, 0.14, 0.92), Kit.LINE, 8, 1)
	p.mouse_filter = Control.MOUSE_FILTER_PASS
	p.tooltip_text = "Out of reach: nothing lands from here." if d >= 4 else "%d tile%s apart." % [d, "s" if d > 1 else ""]
	Kit.put(p, "RANGE", 14, Kit.DIM, Rect2(12, 0, 70, 42))
	for i in 3:
		var on := mini(3, d) == i + 1 and d < 4
		var pill := Kit.box(p, Rect2(86 + i * 96, 6, 88, 30), Kit.GOLD if on else Kit.PAN, Kit.GOLD if on else Kit.LINE, 6, 1)
		Kit.put(pill, ["CLOSE", "MID", "LONG"][i], 14, Kit.INK if on else Kit.DIM, Rect2(0, 0, 88, 30), HORIZONTAL_ALIGNMENT_CENTER)


## THE BEAT ROW: data from Fight4Beats.lanes; title "LAST EXCHANGE" / "THIS EXCHANGE"; sub "round r - exchange x of 10"
func lanes(data: Dictionary, title: String, sub: String, him: String) -> void:
	_clear(beats)
	var p := Kit.box(beats, Rect2(0, ROW_Y, 1920, 138), Kit.PAN, Kit.LINE, 0, 0)
	Kit.box(p, Rect2(0, 0, 1920, 2), Kit.LINE, Kit.CLEAR, 0)
	Kit.put(p, title, 14, Kit.GOLD, Rect2(24, 4, 150, 22))
	Kit.put(p, "YOU", 20, Kit.BLUE, Rect2(24, 30, 150, 48))
	Kit.put(p, him.to_upper(), 20, Kit.RED, Rect2(24, 84, 150, 48))
	var cols: Array = data.get("cols", [])
	var end: Array = data.get("end", [])
	if cols.is_empty() and end.is_empty():
		Kit.put(p, "Each exchange shows here, beat by beat, one row a man.", 16, Kit.DIM, Rect2(184, 30, 1000, 48), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		return
	Kit.put(p, sub, 14, Kit.DIM, Rect2(1500, 4, 396, 22), HORIZONTAL_ALIGNMENT_RIGHT, "semi")
	var x0 := 184.0
	var W := 1896.0 - x0
	var units := cols.size() + (1.05 if end.size() else 0.0)
	var gap := 8.0
	var cw := (W - gap * (cols.size() + (1 if end.size() else 0) - 1)) / maxf(1.0, units)
	var x := x0
	for i in cols.size():
		Kit.put(p, "BEAT %d" % (i + 1), 14, Kit.DIM, Rect2(x + 10, 4, cw - 10, 22))
		for r in [["me", 30.0], ["he", 84.0]]:
			var list: Array = cols[i][r[0]]
			var n := list.size()
			for j in n:
				var w := (cw - 6 * (n - 1)) / n
				_cell(p, Rect2(x + j * (w + 6), r[1], w, 48), list[j])
		x += cw + gap
	if end.size():
		var ew := cw * 1.05
		Kit.put(p, "AFTER", 14, Kit.DIM, Rect2(x + 10, 4, 60, 22))
		_end(p, Rect2(x, 30, ew, 48), end[0])
		if end.size() > 1:
			var rest: Dictionary = end[end.size() - 1].duplicate()
			if end.size() > 2:
				rest = end[1].duplicate()
				rest.sub = str(rest.sub) + "  |  " + str(end[end.size() - 1].title) + " " + str(end[end.size() - 1].sub)
			_end(p, Rect2(x, 84, ew, 48), rest)


func _cell(p: Control, r: Rect2, c: Dictionary) -> void:
	var cls: String = c.cls
	var me := cls.begins_with("me")
	if cls.contains("none"):
		var nb := Kit.box(p, r, Kit.CLEAR, Kit.LINE, 8, 1)
		Kit.put(nb, str(c.title), 14, Kit.DIM, Rect2(Vector2.ZERO, r.size), HORIZONTAL_ALIGNMENT_CENTER, "semi")
		return
	var edge := Kit.BLUE if me else Kit.RED
	if cls.contains(" fe"):
		edge = Kit.PUR
	var bg := Kit.PAN2
	var border := Kit.CLEAR
	var bw := 0
	if cls.contains(" on"):
		bg = Color("#2c3756")
		border = Color.WHITE
		bw = 2
	elif cls.contains(" crit"):
		border = Kit.GOLD
		bw = 2
	elif cls.contains(" df"):
		bg = Color("#182032")
	var st := Kit.style(bg, border, 8, bw, 5)
	st.border_color = border if bw else edge
	var cell := Panel.new()
	cell.add_theme_stylebox_override("panel", st)
	if bw:
		var lb := Kit.style(Kit.CLEAR, edge, 8, 0, 5)
		var edge_p := Panel.new()
		edge_p.add_theme_stylebox_override("panel", lb)
		edge_p.size = r.size
		edge_p.mouse_filter = Control.MOUSE_FILTER_IGNORE
		cell.add_child(edge_p)
	cell.position = r.position
	cell.size = r.size
	cell.clip_contents = true
	cell.tooltip_text = Kit.say(str(c.tip))
	cell.mouse_filter = Control.MOUSE_FILTER_PASS
	p.add_child(cell)
	if cls.contains(" gh"):
		cell.modulate = Color(1, 1, 1, 0.55)
	var tx := 10.0
	var t: Texture2D = Kit.tex(str(c.art))
	if t and r.size.x > 150:
		Kit.picture(cell, Rect2(9, 5, 60, 38), t)
		tx = 76.0
	var w := r.size.x - tx - 6
	var fx := tx
	var flag := str(c.flag)
	var f14: Font = UI.font("bold")
	if flag != "":
		var quiet := flag == "LEADS" or flag == "THEN"
		var fw := f14.get_string_size(flag, HORIZONTAL_ALIGNMENT_LEFT, -1, 14).x + 10
		if quiet:
			Kit.put(cell, flag, 14, Kit.DIM, Rect2(fx, 3, fw, 22))
		else:
			var pill := Kit.box(cell, Rect2(fx, 5, fw, 19), Kit.GOLD if flag != "FEINT" else Kit.PUR, Kit.CLEAR, 3)
			Kit.put(pill, flag, 14, Kit.INK, Rect2(0, -1, fw, 20), HORIZONTAL_ALIGNMENT_CENTER)
		fx += fw + 6
	Kit.put(cell, str(c.title), 16, Kit.TXT, Rect2(fx, 2, maxf(10, tx + w - fx), 24))
	var stamp := str(c.stamp)
	var col := Kit.DIM
	if cls.contains(" on"):
		col = Kit.TXT
	elif cls.contains("good"):
		col = Kit.GRN
	elif cls.contains("bad"):
		col = Kit.RED
	elif cls.contains(" fe"):
		col = Kit.PUR
	elif cls.contains(" mv"):
		col = Kit.TXT
	var sw := 0.0
	if stamp != "":
		sw = minf(w, f14.get_string_size(stamp, HORIZONTAL_ALIGNMENT_LEFT, -1, 14).x + 8)
		Kit.put(cell, stamp, 14, col, Rect2(tx, 24, sw, 22))
	var sub := str(c.sub)
	if sub == "":
		sub = str(c.kind)
	Kit.put(cell, sub, 14, Kit.DIM, Rect2(tx + sw, 24, maxf(10, w - sw), 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")


func _end(p: Control, r: Rect2, e: Dictionary) -> void:
	var side := str(e.side)
	var col := Kit.BLUE if side == "me" else (Kit.RED if side == "he" else (Kit.GOLD if side == "kd" else Kit.TXT))
	var cell := Kit.box(p, r, Kit.PAN2, Kit.LINE if side == "now" else col, 8, 0, 5)
	cell.clip_contents = true
	cell.mouse_filter = Control.MOUSE_FILTER_PASS
	cell.tooltip_text = Kit.say(str(e.tip))
	Kit.put(cell, str(e.title), 16, col, Rect2(12, 2, r.size.x - 18, 24))
	Kit.put(cell, str(e.sub), 14, Kit.DIM, Rect2(12, 24, r.size.x - 18, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
