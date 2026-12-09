extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/hud.mjs - the two fighter panels (name, statuses always shown, stats, HEAD / BODY /
## LEGS with the mark where each status starts, BREATH, FATIGUE, READ, MOMENTUM, the short-lived statuses, the v15 style meter +
## traits + Guard pool row) and the round box (round, whose turn, the turns of the round, the rounds scored).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const HOLO := preload("res://scripts/ui/mmaduel/PCHolo.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const J := preload("res://scripts/rules/mmaduel/MDJudges.gd")
const M := preload("res://scripts/ui/mmaduel/PCMeters.gd")
const PROF := preload("res://scripts/ui/mmaduel/PCProfile.gd")   # HUDTOP2: the fighter profile card (the attributes live there)
const STATS := ["power", "speed", "accuracy", "defense", "cardio", "wrestling", "grappling", "composure"]


static func meter_at(R: Dictionary, k: String) -> int:
	return {"COMBO": 1, "CHOP": R.get("chopAt", 2), "CONTROL": R.get("ctlDrainAt", 2), "THREAT": R.get("thrMax", 3)}[k]


static func meter_max(R: Dictionary, k: String) -> int:
	return {"COMBO": R.get("comboMax", 3), "CHOP": R.get("chopMax", 3), "CONTROL": R.get("ctlMax", 3), "THREAT": R.get("thrMax", 3)}[k]


## a row of widgets laid left to right (the him panel: right to left, as the page's row-reverse)
static func _row(parent: Control, pos: Vector2, w: float, h: float, him: bool, sep: int = 12, rev: bool = true) -> HBoxContainer:
	var r := HBoxContainer.new()
	r.set_meta("rev", rev)
	r.position = pos
	r.size = Vector2(w, h)
	r.alignment = BoxContainer.ALIGNMENT_END if him else BoxContainer.ALIGNMENT_BEGIN
	r.add_theme_constant_override("separation", sep)
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(r)
	return r


static func _add(row: HBoxContainer, c: Control, him: bool) -> Control:
	if c.get_parent() != null:
		c.get_parent().remove_child(c)
	row.add_child(c)
	if him and row.get_meta("rev", true):
		row.move_child(c, 0)
	return c


static func _hb(row: HBoxContainer, him: bool, sep: int = 5) -> HBoxContainer:
	var h := HBoxContainer.new()
	h.add_theme_constant_override("separation", sep)
	h.mouse_filter = Control.MOUSE_FILTER_PASS
	_add(row, h, him)
	return h


static func _l(parent, t: String, kind: String, px: int, col: Color) -> Label:
	var l := Label.new()
	l.text = t
	l.add_theme_font_override("font", K.font(kind))
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", col)
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if parent != null:
		parent.add_child(l)
	return l


## a health / breath bar: fill by fraction, amber at half, red at a quarter, a red mark where the status starts
static func _bar(parent: Control, v: int, mx: int, w: float, h: float, mark: int, base: Color) -> Control:
	var d: Control = K.drawn(parent, Rect2(Vector2.ZERO, Vector2(w, h)), func(c: Control):
		var f: float = maxf(0.0, float(v)) / float(mx)
		var col: Color = K.DMG if f <= 0.25 else (K.AMB if f <= 0.5 else base)
		c.draw_rect(Rect2(Vector2.ZERO, c.size), K.SUNK)
		c.draw_rect(Rect2(Vector2.ZERO, Vector2(c.size.x * f, c.size.y)), col)
		if mark > 0:
			var x: float = c.size.x * float(mark) / float(mx)
			c.draw_rect(Rect2(x - 1, -3, 2, c.size.y + 6), Color("#ff6b5e")))
	d.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	return d


## pips: n of mx lit (shape "rd" round gold, "mom" diamond purple, "gd" square guard blue)
static func _pips(parent: Control, n: int, mx: int, shape: String) -> Control:
	var col: Color = K.GOLD if shape == "rd" else (K.PUR if shape == "mom" else K.GUARD)
	var d: Control = K.drawn(parent, Rect2(Vector2.ZERO, Vector2(mx * 15, 14)), func(c: Control):
		for i in mx:
			var ctr := Vector2(6 + i * 15, 7)
			var on: bool = i < n
			if shape == "rd":
				c.draw_circle(ctr, 6, col if on else Color(0, 0, 0, 0.45))
				c.draw_arc(ctr, 5, 0, TAU, 16, col if on else Color(0.9, 0.93, 0.96, 0.55), 2)
			elif shape == "mom":
				var pts := PackedVector2Array([ctr + Vector2(0, -6), ctr + Vector2(6, 0), ctr + Vector2(0, 6), ctr + Vector2(-6, 0)])
				if on:
					c.draw_colored_polygon(pts, col)
				pts.append(pts[0])
				c.draw_polyline(pts, col if on else Color(0.9, 0.93, 0.96, 0.55), 2)
			else:
				var r := Rect2(ctr - Vector2(6, 6), Vector2(12, 12))
				if on:
					c.draw_rect(r, col)
				c.draw_rect(r, col if on else Color("#4a5870"), false, 2))
	d.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	return d


## METER611 (his mark on the READ / MOMENTUM dots: "use different graph meters"): a segmented, slanted meter and its number, like the
## breath bar - gold for Read, purple for Momentum. Same as the page's hud.mjs segMeter.
static func _seg_meter(parent: Control, n: int, mx: int, col: Color) -> Control:
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 4)
	row.mouse_filter = Control.MOUSE_FILTER_PASS
	parent.add_child(row)
	var d: Control = K.drawn(row, Rect2(Vector2.ZERO, Vector2(mx * 16 + 4, 16)), func(c: Control):
		for i in mx:
			var r := Rect2(4 + i * 16, 2, 13, 12)
			if i < n:
				M.para(c, r, col, 1.0)
			else:
				M.para(c, r, Color(0, 0, 0, 0.5), 1.0)
				M.para(c, r, Color(0.9, 0.93, 0.96, 0.45), 1.0, false))
	d.custom_minimum_size = Vector2(mx * 16 + 4, 16)
	d.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var nl := M.lab(row, str(n), "b", 20, col.lightened(0.25), Rect2(0, 0, 14, 18))
	nl.custom_minimum_size = Vector2(12, 18)
	row.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	return row


## S610 (owner: "fatigue meter is confusing"): FRESH at 0; the pips fill (amber, red from 5) and say what they cost once they bite
## (3+ = -1 breath a turn, 5+ = -2) - no tick marks to decode. Same as the page's hud.mjs fatPips.
static func _fat_pips(parent: Control, n: int, mx: int) -> Control:
	if n <= 0:
		var fl := M.lab(parent, "FRESH", "b", 15, Color("#8fd18a"), Rect2(0, 0, 60, 16))
		fl.custom_minimum_size = Vector2(60, 16)
		fl.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		return fl
	var row := HBoxContainer.new()
	row.add_theme_constant_override("separation", 6)
	row.mouse_filter = Control.MOUSE_FILTER_PASS
	parent.add_child(row)
	var d: Control = K.drawn(row, Rect2(Vector2.ZERO, Vector2(mx * 11, 16)), func(c: Control):
		for i in mx:
			var r := Rect2(i * 11, 2, 9, 12)
			if i < n:
				c.draw_rect(r, K.DMG if i >= 4 else K.AMB)
			else:
				c.draw_rect(r, M.TRACK)
				c.draw_rect(r, M.EDGE, false, 1.0))
	d.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var cost: int = 2 if n >= 5 else (1 if n >= 3 else 0)
	if cost > 0:
		var cl := M.lab(row, "-%d BREATH A TURN" % cost, "b", 14, K.DMG if cost > 1 else K.AMB, Rect2(0, 0, 130, 16))
		cl.custom_minimum_size = Vector2(130, 16)
	row.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	return row


static func _chip(parent, t: String, bg: Color, fg: Color, edge: Color, icon: String = "") -> PanelContainer:
	var p := PanelContainer.new()
	var sb := K.sbox(bg, edge, [1, 1, 1, 1])
	sb.content_margin_left = 4 if icon != "" else 6
	sb.content_margin_right = 6
	sb.content_margin_top = 1
	sb.content_margin_bottom = 1
	p.add_theme_stylebox_override("panel", sb)
	p.mouse_filter = Control.MOUSE_FILTER_PASS
	if icon != "" and T4.STATUS.has(icon):   # MMAART2: our status icon, recoloured to the chip's ink
		var hb := HBoxContainer.new()
		hb.add_theme_constant_override("separation", 3)
		hb.mouse_filter = Control.MOUSE_FILTER_IGNORE
		p.add_child(hb)
		var ic := TextureRect.new()
		ic.texture = load("res://assets/ui/mmaduel/status/" + str(T4.STATUS[icon].file) + ".svg")
		ic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		ic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
		ic.custom_minimum_size = Vector2(11, 11)
		ic.modulate = fg
		ic.mouse_filter = Control.MOUSE_FILTER_IGNORE
		ic.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		hb.add_child(ic)
		_l(hb, t, "r", 11, fg)
	else:
		_l(p, t, "r", 11, fg)
	if parent != null:
		parent.add_child(p)
	return p


static func _short(t) -> String:
	return str(t).split(":")[0].trim_suffix(".")


## one fighter's panel into holder (w x h of the piece). HUDTOP1 (S609): no plate - the see-through shade (PCMeters), outlined type;
## (a) name, (b) HEAD / BODY / LEGS one bar a row with the number big, BREATH the biggest | (c) the statuses (dim until on),
## FATIGUE / READ / MOMENTUM (HUDTOP2: the eight attribute meters moved to the profile card, PCProfile, opened from the holo / name); (d) the style meter, traits, Guard and the short-lived
## statuses in the row under. The red corner is the mirror: columns swapped, bars filled from the right.
static func panel(holder: Control, s: Dictionary, p: int, u) -> void:
	K.clear(holder)
	var f: Dictionary = s.f[p]
	var R: Dictionary = u.R
	var me: bool = p == u.human
	var him: bool = not me
	var W: float = holder.size.x
	var H: float = holder.size.y
	M.shade(holder, W, H, me)
	var hol := HOLO.new()
	hol.name = "holo"
	hol.position = Vector2(10 if me else W - 84, 2)
	hol.size = Vector2(74, minf(124.0, H - 8))
	holder.add_child(hol)
	_opens_card(hol, p, u)
	var legs_mk: int = int(floor(float(f.get("legsMax", R.legs)) / 2.0))
	hol.set_lit({"head": HOLO.hurt_col(f.head, R.head, 6), "body": HOLO.hurt_col(f.body, R.body, 10), "legs": HOLO.hurt_col(f.legs, f.get("legsMax", R.legs), legs_mk)})
	var last: Dictionary = u.get_meta("holo_last_" + str(p), {})
	for z in ["head", "body", "legs"]:
		if last.has(z) and int(f[z]) < int(last[z]):
			hol.flash(z)
	u.set_meta("holo_last_" + str(p), {"head": f.head, "body": f.body, "legs": f.legs})
	var inner := Control.new()
	inner.name = "inner"
	inner.position = Vector2(90 if me else 4, 0)
	inner.size = Vector2(W - 94, H)
	inner.mouse_filter = Control.MOUSE_FILTER_IGNORE
	holder.add_child(inner)
	var iw: float = inner.size.x
	var ax: float = 6.0 if me else iw - 306.0
	var bx: float = iw - 298.0 if me else 2.0
	# (a) the name, YOU / CPU, his colour under it
	var nm: String = str(u.names[p]).to_upper()
	var tcol: Color = Color("#7fb2ff") if me else Color("#ff6b74")
	var pn := M.lab(inner, nm, "b", 38, tcol, Rect2(ax, 0, 300, 36), 2 if him else 0)
	pn.name = "pname"
	_opens_card(pn, p, u)
	var nw: float = minf(M.text_w(nm, "b", 38), 250.0)
	M.lab(inner, "YOU" if me else "CPU", "b", 16, M.LAB, Rect2(ax + nw + 10 if me else ax + 300 - nw - 50, 10, 40, 24), 0 if me else 2)
	M.underline(inner, Rect2(ax, 36, 300, 3), Color("#3d8bff") if me else Color("#ff3b4a"), him)
	# (b) HEAD / BODY / LEGS, then BREATH
	var anim: bool = not bool(u.instant)
	var was: Dictionary = u.get_meta("bars_last_" + str(p), {})
	var now: Dictionary = {}
	var rows := [["HEAD", f.head, R.head, 6, 42.0, 20.0, 50.0, 17, 26, 11.0], ["BODY", f.body, R.body, 10, 62.0, 20.0, 50.0, 17, 26, 11.0],
		["LEGS", f.legs, R.legs, legs_mk, 82.0, 20.0, 50.0, 17, 26, 11.0], ["STA", f.sta, R.maxSta, 0, 104.0, 28.0, 66.0, 21, 32, 15.0]]
	for z in rows:
		var key: String = z[0]
		var rh: float = z[5]
		var lw: float = z[6]
		var row := Control.new()
		row.name = "row_" + key
		row.position = Vector2(ax, z[4])
		row.size = Vector2(300, rh)
		row.mouse_filter = Control.MOUSE_FILTER_PASS
		inner.add_child(row)
		var sta: bool = key == "STA"
		M.lab(row, "BREATH" if sta else key, "b", z[7], Color.WHITE if sta else M.LAB, Rect2(300 - lw if him else 0.0, 0, lw, rh), 2 if him else 0)
		var bw: float = 300.0 - lw - 62.0 - 16.0
		var fr: float = clampf(float(z[1]) / float(z[2]), 0.0, 1.0)
		now[key] = fr
		M.bar(row, Rect2(70.0 if him else lw + 8.0, (rh - z[9]) / 2.0, bw, z[9]), z[1], z[2], z[3], K.STA if sta else M.LIT, him, float(was.get(key, -1.0)), anim).name = "bar_" + key
		var vx: float = 0.0 if him else 238.0
		var low: bool = sta and fr <= 0.25
		var vcol: Color = (Color("#ff8f86") if low else Color("#6ff59a")) if sta else Color.WHITE
		M.lab(row, str(z[1]), "b", z[8], vcol, Rect2(vx, -4, 32, rh + 6), 2).name = "sta" if sta else "hp_" + key
		M.lab(row, "/" + str(z[2]), "b", 17, M.SUB, Rect2(vx + 35, 0, 28, rh), 0)
		K.tip(row, u.tip_for("res:" + key))
	u.set_meta("bars_last_" + str(p), now)
	# (c) the statuses from a threshold: always shown, dim until on
	var cage: bool = s.cage.on == p and s.cage.n > 0
	var chips := [["RATTLED", f.head <= 6, "RATTLED"], ["WINDED", f.body <= 10, "WINDED"], ["LIMPING", bool(f.limp), "LIMPING"],
		["GASSED", f.fat >= 3, "GASSED"], ["ON THE CAGE " + str(s.cage.n) + "/3" if cage else "CAGE", cage, "CAGE"]]
	var crow := _row(inner, Vector2(bx, 4), 296, 20, me, 2, true)
	for ch in chips:
		if not ch[1]:   # HUDCLEAN1 (REVIEW609: "show a status only when it is on")
			continue
		var cp := _chip(null, ch[0], Color("#a3261f") if ch[1] else Color(0, 0, 0, 0.35), Color.WHITE if ch[1] else Color(0.88, 0.91, 0.95, 0.5), Color("#ff8a80") if ch[1] else Color(1, 1, 1, 0.2), ch[2])
		cp.name = "chip_" + ch[2]
		var csb: StyleBoxFlat = cp.get_theme_stylebox("panel")
		csb.content_margin_left = 3
		csb.content_margin_right = 4
		for cl in cp.find_children("*", "Label", true, false):
			cl.add_theme_font_size_override("font_size", 10)
		_add(crow, cp, him)
		K.tip(cp, u.tip_for("res:" + ch[2]))
	# FATIGUE, READ, MOMENTUM: a label over its pips
	var trow := _row(inner, Vector2(bx, 40), 296, 34, him, 22, true)   # HUDTOP2: right under the statuses (the attribute meters left)
	for t in [["FATIGUE", "FAT"], ["READ", "READ"], ["MOMENTUM", "MOM"]]:
		var vb := VBoxContainer.new()
		vb.add_theme_constant_override("separation", 2)
		vb.alignment = BoxContainer.ALIGNMENT_BEGIN
		vb.mouse_filter = Control.MOUSE_FILTER_PASS
		_add(trow, vb, him)
		var tl := M.lab(vb, t[0], "b", 15, M.LAB, Rect2(0, 0, 10, 15), 2 if him else 0)
		tl.custom_minimum_size = Vector2(0, 15)
		var pp: Control = _fat_pips(vb, f.fat, R.fatMax) if t[1] == "FAT" else _seg_meter(vb, f.reads if t[1] == "READ" else f.mom, R.readsMax if t[1] == "READ" else R.momMax, K.GOLD if t[1] == "READ" else K.PUR)
		pp.size_flags_horizontal = Control.SIZE_SHRINK_END if him else Control.SIZE_SHRINK_BEGIN
		K.tip(vb, u.tip_for("res:" + t[1]))
	# (d) the short-lived statuses join the style-meter row
	var temp: Array = []
	if f.focus:
		temp.append(["FOCUS +" + str(f.focus), "FOCUS", true])
	if f.exposed:
		temp.append(["OPENING +1", "OPENING", true])
	if f.combo:
		temp.append(["COMBO " + str(f.combo), "COMBO", true])
	if f.sureCrit:
		temp.append(["SURE CRIT", "SURECRIT", true])
	if f.offBal:
		temp.append(["OFF BALANCE", "OFFBAL", false])
	if f.chop:
		temp.append(["CHOPPED -" + str(f.chop), "CHOPPED", false])
	if f.ribPen:
		temp.append(["RIBS HURT", "RIBS", false])
	_sig_row(inner, s, p, u, Vector2(4, 135), iw - 8, temp)
	if me:
		PROF.note(u, s)   # HUDTOP2: an open card follows the picture; a new bout closes it


static func _card_click(e: InputEvent, c: Control, p: int, u) -> void:
	if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and is_instance_valid(u):
		c.accept_event()
		PROF.open(u, p)


## HUDTOP2: the holo and the name open this man's profile card on a click; our hover says so
static func _opens_card(c: Control, p: int, u) -> void:
	c.mouse_filter = Control.MOUSE_FILTER_STOP
	c.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	c.gui_input.connect(_card_click.bind(c, p, u))
	var me: bool = p == u.human
	var F: Dictionary = u.C.fighters.get(u.ids[p], {}) if u.ids.size() > p else {}
	var tr: String = ("\nedge|+ " + _short(F.traits.edge) + "|grn\ngap|- " + _short(F.traits.gap) + "|red") if F.get("traits") != null else ""   # HUDCLEAN1: the trait chips left the panel
	K.tip(c, "# " + ("YOUR CARD" if me else "HIS CARD") + tr + "\nClick: " + ("your attributes, style, your signature move." if me else "his attributes, style, his signature move."), "down")


## the most any fighter has in any attribute (at least 5): the attribute meters' length, read from the data
static func stat_max(C: Dictionary) -> int:
	var mx: int = 5
	for F in C.get("fighters", {}).values():
		for v in F.get("stats", {}).values():
			if typeof(v) == TYPE_INT or typeof(v) == TYPE_FLOAT:
				mx = maxi(mx, int(v))
	return mx


## V15MIX1: the style meter, the two traits, the Guard pool while it is up
static func _sig_row(inner: Control, s: Dictionary, p: int, u, pos: Vector2, iw: float, temp: Array = []) -> void:
	var f: Dictionary = s.f[p]
	var R: Dictionary = u.R
	var F: Dictionary = u.C.fighters[u.ids[p]]
	var him: bool = p != u.human
	var row := _row(inner, pos, iw, 24, him, 8)
	row.name = "sigrow"
	if F.get("signature") != null and f.sig != null:
		var k: String = f.sig
		var mx: int = meter_max(R, k)
		var at: int = meter_at(R, k)
		var v: int = f.sigV
		var mp := PanelContainer.new()
		var st := K.sbox(Color(0, 0, 0, 0.4), K.GOLD if v >= at else Color(1, 1, 1, 0.3), [1, 1, 1, 1])   # HUDTOP1: see-through
		st.content_margin_left = 8
		st.content_margin_right = 8
		mp.add_theme_stylebox_override("panel", st)
		mp.mouse_filter = Control.MOUSE_FILTER_PASS
		_add(row, mp, him)
		var mh := HBoxContainer.new()
		mh.add_theme_constant_override("separation", 6)
		mp.add_child(mh)
		M.ol(_l(mh, str(F.signature.name).to_upper(), "b", 17, K.TXT))
		K.drawn(mh, Rect2(0, 0, mx * 18 + 4, 16), func(c: Control):
			var x: float = 0.0
			for i in mx:
				if i == at - 1 and at > 1:
					c.draw_rect(Rect2(x + 1, 0, 2, 16), Color("#ff6b5e"))
					x += 5
				var col: Color = M.TRACK
				if i < v:
					col = K.GOLD if v >= at else Color("#e4eaf3")
				c.draw_rect(Rect2(x, 3, 16, 10), col)
				if i >= v:
					c.draw_rect(Rect2(x, 3, 16, 10), M.EDGE, false, 1.0)
				x += 18).size_flags_vertical = Control.SIZE_SHRINK_CENTER
		M.ol(_l(mh, str(v), "b", 22, K.GOLD))
		M.ol(_l(mh, "/" + str(mx), "b", 15, M.SUB))
		K.tip(mp, u.tip_for("sig:" + str(u.ids[p])))
	# HUDCLEAN1 (S610): the edge / gap chips live in the profile card and the name's hover; the Guard is a meter on the stage (PCClean)
	if not temp.is_empty():   # HUDTOP1: the short-lived statuses at the far end of the row
		var sp := Control.new()
		sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		sp.mouse_filter = Control.MOUSE_FILTER_IGNORE
		_add(row, sp, him)
		for t in temp:
			var tc := _chip(null, t[0], Color("#1f3b26") if t[2] else Color("#4a2a12"), Color("#9be6a8") if t[2] else Color("#ffc58a"), Color(0, 0, 0, 0), t[1])
			tc.name = "temp_" + str(t[1])
			_add(row, tc, him)
			K.tip(tc, u.tip_for("res:" + t[1]))


## who won each finished round on the three judges' cards (roundEdge, majority of the three)
static func round_winners(s: Dictionary, R: Dictionary) -> Array:
	var out: Array = []
	var done: int = s.score.size() if s.over != null else s.round - 1
	for r in done:
		var v := [0, 0]
		for w in J.PROFILES.values():
			var e: Dictionary = J.round_edge(R, s.score[r], w)
			if e.win >= 0:
				v[e.win] += 1
		out.append(0 if v[0] >= 2 else (1 if v[1] >= 2 else -1))
	return out


static func mid(holder: Control, s: Dictionary, u) -> void:
	K.clear(holder)
	var R: Dictionary = u.R
	var W: float = holder.size.x
	var hx := Polygon2D.new()   # MMAART1 look C: the hexagon round box
	var hw: float = holder.size.x
	var hh: float = holder.size.y
	hx.polygon = PackedVector2Array([Vector2(hw * 0.09, 0), Vector2(hw * 0.91, 0), Vector2(hw, hh / 2), Vector2(hw * 0.91, hh), Vector2(hw * 0.09, hh), Vector2(0, hh / 2)])
	hx.color = Color(0.02, 0.027, 0.047, 0.93)
	holder.add_child(hx)
	K.rt(holder, K.bb("ROUND " + str(mini(s.round, R.rounds)), 46, K.GOLD) + K.bb(" / " + str(R.rounds), 26, K.MUT), Rect2(0, 2, W, 52), 18, K.TXT, 1, false)
	var turn: String = "FIGHT OVER" if s.over != null else ("YOUR TURN" if s.active == u.human else "HIS TURN")
	K.lab(holder, turn, Vector2(0, 50), Vector2(W, 28), "b", 24, K.TXT if s.over != null else (K.YOU_T if s.active == u.human else K.HIM_T), 1)
	var a: int = (s.first + s.round - 1) % 2
	var order: Array = []
	for i in R.acts:
		order.append(a)
		order.append(1 - a)
	var acts: Control = K.drawn(holder, Rect2((W - order.size() * 32) / 2.0, 82, order.size() * 32, 12), func(c: Control):
		for i in order.size():
			var col: Color = K.YOU if order[i] == u.human else K.HIM
			var done: bool = i < s.act
			var now: bool = i == s.act and s.over == null
			col.a = 1.0 if done or now else 0.35
			var r := Rect2(3 + i * 32, 2, 26, 8)
			c.draw_rect(r, col)
			if now:
				c.draw_rect(r.grow(3), K.GOLD, false, 2))
	acts.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(acts, u.tip_for("res:TURNS"))
	var rw: Array = round_winners(s, R)
	var rr := HBoxContainer.new()
	rr.alignment = BoxContainer.ALIGNMENT_CENTER
	rr.position = Vector2(0, 100)
	rr.size = Vector2(W, 20)
	rr.add_theme_constant_override("separation", 8)
	holder.add_child(rr)
	for r in R.rounds:
		var bg: Color = Color(0, 0, 0, 0)
		var fg: Color = K.MUT
		if r < rw.size():
			bg = K.YOU if rw[r] == u.human else (Color("#555555") if rw[r] < 0 else K.HIM)
			fg = Color.WHITE
		var cp := _chip(rr, "R" + str(r + 1), bg, fg, Color("#33425c"))
		cp.get_child(0).add_theme_font_size_override("font_size", 13)
	K.tip(rr, u.tip_for("res:JUDGES"))
	rr.mouse_filter = Control.MOUSE_FILTER_PASS
