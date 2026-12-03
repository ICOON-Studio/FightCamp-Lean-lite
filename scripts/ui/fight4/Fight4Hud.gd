extends Control
## GODOTFIGHT1B (S596): the HUD over the ring, as the mock-up he picked (hud_ac_1080.png): the TV score bug (names, JUDGES
## score, ROUND n OF 3, EXCHANGE n OF 10, whose lead), a name plate a man on the ring's lower edges (HEAD and BODY bars with
## numbers, STAMINA and GUARD as word + number, the chips), RANGE Close / Mid / Long, and the beat-by-beat row of the last
## exchange. HOLOHUD1: the HEAD / BODY bars are the holo fighter now (Fight4Holo). It draws what the screen hands it: the bars AS THEY WERE at the line being shown (S), never the live rules.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Help := preload("res://scripts/ui/fight4/Fight4StateHelp.gd")
const Holo := preload("res://scripts/ui/fight4/Fight4Holo.gd")   # HOLOHUD1: the holo fighter where the HEAD / BODY bars were

const STYLE_N := {"out": "Out-fighter", "press": "Pressure fighter", "counter": "Counter-puncher"}
const RING_H := 620.0
const ROW_Y := 622.0
## HOLOHUD1: the plate's words keep clear of the holo's column on its ring side. HOLOHUD2: the column runs the plate's
## whole height (Fight4Holo.FIG_W + COL_X + a 10 px gap), so the name, the numbers and the chips all keep to the text side.
const TEXT_X := 18.0
const TEXT_W := 560.0 - TEXT_X - Holo.COL_X - Holo.FIG_W - 10.0   # 374
## HOLOHUD2 (the main session on HOLOHUD1's still: "DOWN 1 of 3" ran past the plate's right edge): the chips wrap - rows of
## TEXT_W from the plate's bottom up, never past its edge; a set that needs a third row takes the plate's full width instead
## (over the figure's legs, never off the plate).
const CHIP_GAP := 8.0
const CHIP_VGAP := 4.0
const CHIP_BOTTOM := 180.0
const FULL_W := 524.0

var bug: Control
var plates: Array = [null, null]
var holos: Array = [null, null]   # HOLOHUD1: Fight4Holo per side, kept across refreshes (its numbers tween)
var range_box: Control
var beats: Control
var flash: Label


func build() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 760)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	bug = _layer()
	plates = [_layer(), _layer()]
	for k in [0, 1]:
		var h = Holo.new()
		add_child(h)
		h.build(k)
		holos[k] = h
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
		var col := Kit.ME if k == 0 else Kit.HIM
		var nm := str(G.f[k].n).to_upper()
		Kit.put(bx, nm, 34, col, Rect2(14 if k == 0 else 80, 8, 112, 50), HORIZONTAL_ALIGNMENT_LEFT if k == 0 else HORIZONTAL_ALIGNMENT_RIGHT)
		var sx := 130.0 if k == 0 else 12.0
		Kit.put(bx, D.num(sc[k]), 44, Kit.TXT, Rect2(sx, 0, 62, 56), HORIZONTAL_ALIGNMENT_CENTER)
		Kit.put(bx, "JUDGES", 14, Kit.DIM, Rect2(sx - 6, 52, 74, 22), HORIZONTAL_ALIGNMENT_CENTER)
		Kit.help(bx, "# The judges\nA ROUND|10 to its winner\nTHIS ROUND SO FAR|\n  you|%s\n  %s|%s" % [D.num(V.rd[0]), G.f[1].n, D.num(V.rd[1])], "down")
	var mid := Kit.box(bug, Rect2(858, 12, 204, 80), Kit.GOLD, Kit.CLEAR, 2)
	Kit.put(mid, "ROUND %s OF %s" % [D.num(V.r), D.num(T.rounds)], 14, Kit.INK, Rect2(0, 4, 204, 20), HORIZONTAL_ALIGNMENT_CENTER)
	Kit.put(mid, D.num(V.r), 34, Kit.INK, Rect2(0, 18, 204, 40), HORIZONTAL_ALIGNMENT_CENTER)
	Kit.put(mid, "EXCHANGE %s OF %s" % [D.num(mini(int(T.exch), int(V.x))), D.num(T.exch)], 14, Kit.INK, Rect2(0, 56, 204, 22), HORIZONTAL_ALIGNMENT_CENTER)
	var me_lead: bool = V.lead == 0
	var tab_txt := "YOUR LEAD" if me_lead else str(G.f[1].n).to_upper() + " LEADS"
	var tab_col: Color = Kit.ME if me_lead else Kit.HIM
	if G.over:   # S596: the end screen says who won, not whose lead it was
		tab_txt = "DRAW" if G.winner < 0 else ("YOU WIN" if G.winner == 0 else str(G.f[1].n).to_upper() + " WINS")
		tab_col = Kit.GOLD if G.winner < 0 else (Kit.ME if G.winner == 0 else Kit.HIM)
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
	var col := Kit.HIM if right else Kit.ME
	var p := Kit.box(c, Rect2(x0, 436, 560, 184), Color(0.06, 0.08, 0.12, 0.86), Kit.CLEAR, 0)
	Kit.box(p, Rect2(0, 0, 560, 4), col, Kit.CLEAR, 0)
	var al := HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT
	var tx := 560.0 - TEXT_X - TEXT_W if right else TEXT_X   # HOLOHUD1: the holo stands on the ring side
	var nm := Kit.put(p, str(f.n).to_upper(), 40, col, Rect2(tx, 8, TEXT_W, 50), al)
	var a: Dictionary = f.a
	Kit.help(nm, "# %s - %s\nPOWER|%s\nSPEED|%s\nTIMING|%s\nDEFENCE|%s\nCHIN|%s\nCARDIO|%s" % [f.n, STYLE_N[f.style], a.power, a.speed, a.timing, a.defence, a.chin, a.cardio], "up", p)
	var nw: float = UI.font("bold").get_string_size(str(f.n).to_upper(), HORIZONTAL_ALIGNMENT_LEFT, -1, 40).x
	var sty: String = STYLE_N[f.style] + (" - you" if k == 0 else "")
	Kit.put(p, sty, 16, Kit.DIM, Rect2(tx if right else 30 + nw, 22, TEXT_W - nw - 16, 30), al, "semi")
	# HOLOHUD1 (owner Q-S294-367): no bars - the numbers hang on the holo's head and body, the parts glow by what is left
	holos[k].show_numbers(s[0], f.headMax, s[1], f.bodyMax, float(T.hurt), head_tip(T, f, s[0], k), body_tip(T, f, s[1]))
	var row := Control.new()   # HOLOHUD2: the chips, wrapped (flow_chips)
	row.name = "Chips"
	row.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_child(row)
	var items: Array = []
	var hs := Help.stamina_tip(G, k, s)
	items.append(_stat("STAMINA", D.num(s[2]), "of " + D.num(f.stMax), Kit.GOLD, hs))
	items.append(_stat("GUARD", D.num(s[3]), "of " + D.num(T.gmax), Kit.GRN, "# Guard - %s of %s\nEACH BLOCKED PUNCH|takes 1 light, 2 medium, 4 heavy\nAT 0|the guard is BROKEN|red\nBACK|+%s each exchange" % [D.num(s[3]), D.num(T.gmax), T.regen]))
	var V: Dictionary = scr.V
	if s[0] <= f.headMax * T.hurt:
		items.append(_chip("HEAD HURT", Color("#e23b4a"), Kit.TXT, head_tip(T, f, s[0], k)))
	if s[1] <= f.bodyMax * T.hurt:
		items.append(_chip("BODY HURT", Color("#e23b4a"), Kit.TXT, "# Body hurt\nSTAMINA BACK|none between exchanges|red\n  body punches crit|+%s" % T.cHurt))
	if s[2] <= T.tired:
		var tc := _chip("TIRED", Kit.GOLD, Kit.INK, Help.tired_tip(G, k, s))
		tc.set_meta("chip", "TIRED")
		items.append(tc)
	if T.feint:   # TIPS1: READY bright purple; USED grey, with the round it comes back
		var spent: bool = int(scr.HS.feint.get(k, -1)) == int(V.r)
		var last: bool = int(V.r) >= int(T.rounds)
		var back: String = "" if last else "back in round %s" % D.num(int(V.r) + 1)
		var ftip: String = "# Feint ready\nTHIS ROUND|one feint: the 1st punch shown, not thrown|pur"
		if spent:
			ftip = "# Feint used\nTHIS ROUND|used|dim\nBACK|%s" % ("not in this bout: the last round" if last else back.trim_prefix("back "))
		var fc := _chip("FEINT USED" if spent else "FEINT READY", Kit.OFF if spent else Color("#3a2a5a"), Kit.OFF_INK if spent else Kit.PUR, ftip, back if spent else "")
		fc.set_meta("chip", "FEINT")
		fc.set_meta("feint_state", "used" if spent else "ready")
		items.append(fc)
	var holds: int = int(scr.HS.hold.get(k, {}).get(V.r, 0))
	if T.holdWarn and holds:
		items.append(_chip("HOLDS %d of %s" % [holds, D.num(T.holdWarn)], Kit.GOLD, Kit.INK, "# Holds this round - %d\nTHE REFEREE WARNS AT|%s\nTAKES A POINT AT|%s|red" % [holds, D.num(T.holdWarn - 1), D.num(T.holdWarn)]))
	if V.kds[1 - k]:
		items.append(_chip("DOWN %s of %s" % [D.num(V.kds[1 - k]), D.num(T.kdWin)], Color("#e23b4a"), Kit.TXT, "# Knockdowns - %s\nTHE BOUT ENDS AT|%s|red" % [D.num(V.kds[1 - k]), D.num(T.kdWin)]))
	for it in items:
		row.add_child(it)
		Kit.help(it, it.get_meta("f4tip", ""), "up", p)   # TIPS1: a chip's help opens above its own plate, never on the men
	# a set that needs the plate's full width (3 rows at the text side) runs under the figure: the figure stops above it
	flow_chips(row, items, right)
	var hc: Control = holos[k].clip
	hc.size.y = Holo.CLIP_H if row.size.x <= TEXT_W else minf(Holo.CLIP_H, row.position.y - 4.0 - hc.position.y)


## HOLOHUD2: lay the chips in rows (his plate from the left, the opponent's from the right, the first chips nearest the
## plate's outer edge), the last row ending at CHIP_BOTTOM; the row node spans the block. Returns the rows used.
static func flow_chips(row: Control, items: Array, right: bool) -> int:
	var w := TEXT_W
	var lay := _rows(items, w)
	if lay.size() > 2:
		w = FULL_W
		lay = _rows(items, w)
	var h := 0.0
	for r in lay:
		h += float(r.h)
	h += CHIP_VGAP * maxf(0.0, lay.size() - 1)
	row.position = Vector2(560.0 - TEXT_X - w if right else TEXT_X, CHIP_BOTTOM - h)
	row.size = Vector2(w, h)
	var y := 0.0
	for r in lay:
		var x: float = w - float(r.w) if right else 0.0
		var line: Array = r.items
		if right:
			line = line.duplicate()
			line.reverse()   # STAMINA stays nearest the outer edge on his side too
		for it in line:
			var ms: Vector2 = (it as Control).get_combined_minimum_size()
			(it as Control).position = Vector2(x, y + (float(r.h) - ms.y) * 0.5)
			(it as Control).size = ms
			x += ms.x + CHIP_GAP
		y += float(r.h) + CHIP_VGAP
	return lay.size()


static func _rows(items: Array, w: float) -> Array:
	var lay: Array = []
	var cur := {"items": [], "w": 0.0, "h": 0.0}
	for it in items:
		var ms: Vector2 = (it as Control).get_combined_minimum_size()
		var add: float = ms.x + (CHIP_GAP if cur.items.size() else 0.0)
		if cur.items.size() and float(cur.w) + add > w:
			lay.append(cur)
			cur = {"items": [], "w": 0.0, "h": 0.0}
			add = ms.x
		cur.items.append(it)
		cur.w = float(cur.w) + add
		cur.h = maxf(float(cur.h), ms.y)
	if cur.items.size():
		lay.append(cur)
	return lay


## BODY: the help the BODY bar had (HOLOHUD1: now on the holo's body number and torso)
static func body_tip(T: Dictionary, f: Dictionary, now) -> String:
	return "# Body - %s of %s\nHURT AT|%s (now %s)\nTHEN|no stamina back between exchanges\n  body punches crit|+%s\nSTOPPED AT|0" % [D.num(maxi(0, int(now))), D.num(f.bodyMax), D.num(floori(f.bodyMax * T.hurt)), D.num(maxi(0, int(now))), T.cHurt]


func _stat(word: String, val: String, of: String, col: Color, tip: String) -> Control:
	var pc := PanelContainer.new()
	var st := Kit.style(Color("#11151f"), Kit.CLEAR, 6)
	st.content_margin_left = 10
	st.content_margin_right = 10
	pc.add_theme_stylebox_override("panel", st)
	pc.set_meta("chip", word)
	Kit.help(pc, tip)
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


func _chip(text: String, bg: Color, ink: Color, tip: String, under: String = "") -> Control:
	var pc := PanelContainer.new()
	var st := Kit.style(bg, Kit.CLEAR, 5)
	st.content_margin_left = 9
	st.content_margin_right = 9
	pc.add_theme_stylebox_override("panel", st)
	pc.set_meta("bg", bg)
	Kit.help(pc, tip)
	var l := Kit.label(text, 14, ink)
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	if under == "":
		pc.add_child(l)
		return pc
	var v := VBoxContainer.new()   # TIPS1: FEINT USED / back in round N
	v.add_theme_constant_override("separation", -4)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	v.add_child(l)
	v.add_child(Kit.label(under, 14, ink, "semi"))
	pc.add_child(v)
	return pc


## HEAD: when he is hurt, what a hurt head lets the other man do, and the knockout (numbers from TUNE)
static func head_tip(T: Dictionary, f: Dictionary, now, k: int) -> String:
	var hurt_at := floori(f.headMax * T.hurt)
	var who := "him" if k == 1 else "you"
	var kd: String = "any crit to the head can knock %s down" % who if T.kdLight else "a MEDIUM or HEAVY crit to the head (Cross or heavier) can knock %s down" % who
	return "# Head - %s of %s\nHURT AT|%s (now %s)\nTHEN|%s\n  head punches crit|+%s\nKO AT|0|red" % [D.num(maxi(0, int(now))), D.num(f.headMax), D.num(hurt_at), D.num(maxi(0, int(now))), kd, T.cHurt]


func _range(d: int) -> void:
	_clear(range_box)
	var p := Kit.box(range_box, Rect2(770, 572, 380, 42), Color(0.07, 0.09, 0.14, 0.92), Kit.LINE, 8, 1)
	Kit.help(p, "# Range - out of reach\nNOTHING|lands from here" if d >= 4 else "# Range - %s\nAPART|%d tile%s" % [D.RANGE_N[d], d, "s" if d > 1 else ""], "down")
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
	Kit.put(p, "YOU", 20, Kit.ME, Rect2(24, 30, 150, 48))
	Kit.put(p, him.to_upper(), 20, Kit.HIM, Rect2(24, 84, 150, 48))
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
	var edge := Kit.ME if me else Kit.HIM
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
	Kit.help(cell, str(c.tip), "down")   # TIPS1: the beat row's help opens under it, never over the ring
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
	var col := Kit.ME if side == "me" else (Kit.HIM if side == "he" else (Kit.GOLD if side == "kd" else Kit.TXT))
	var cell := Kit.box(p, r, Kit.PAN2, Kit.LINE if side == "now" else col, 8, 0, 5)
	cell.clip_contents = true
	Kit.help(cell, str(e.tip), "down")
	Kit.put(cell, str(e.title), 16, col, Rect2(12, 2, r.size.x - 18, 24))
	Kit.put(cell, str(e.sub), 14, Kit.DIM, Rect2(12, 24, r.size.x - 18, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
