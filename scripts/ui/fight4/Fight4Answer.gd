extends RefCounted
## GODOTFIGHT1B (S596): when HE leads and when a window opens - fight4.html myAnswer(), myReact(), myCorner(), comingRow().
## His shown first punch and how many follow (the rest face down) on the left; your answers as cards with their % (Block
## high / low, Slip / Roll, Step back, Trade with a punch, Clinch, Take it); the react windows (counter / stay, cover /
## clinch / fire back / keep, press / bank); the corner between rounds (Legs / Body / Head and what each gives).
## Every button calls scr.answer_done / react_done / corner_done with the rule's own dict - the test calls the same.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Hand := preload("res://scripts/ui/fight4/Fight4Hand.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const K := preload("res://scripts/rules/fight4/F4Corner.gd")
const AK := preload("res://scripts/ui/fight4/Fight4AnswerKick.gd")   # KICKFIGHT2: the hidden kick, masked

const SLOT := Vector2(118, 136)
const SHORT := {"Left Hook": "Hook", "Right Hook": "R. Hook", "Check Hook": "Check", "Left Body Hook": "Body Hook", "Stiff Jab": "Stiff", "Body Cross": "B. Cross"}

var scr


func _init(screen) -> void:
	scr = screen


## THE LEFT PANEL when he leads: title, his first punch shown, the rest face down (turned over as they are thrown)
func coming(left: Control, title: String, small: String, col: Color) -> void:
	var G: Dictionary = scr.G
	var cur = G.cur
	Kit.outline(Kit.put(left, title, 24, col, Rect2(12, 0, 428, 32), HORIZONTAL_ALIGNMENT_LEFT, "slant"))
	Kit.outline(Kit.wrap_text(left, small, 20, Palette.F4_WHITE, Rect2(12, 30, 440, 48)))   # HUDC6 (critic 5 item 8): 20 px white, not 14 px yellow
	if cur == null or cur.k != 1:
		return
	# HUDC6 (critic 5 fault 4, "the defence strip says one thing and shows another"): only what the RULES show is named - his
	# first punch, then each one he has thrown (cur.i). The old "or i < his_thrown().size()" read the beats still on screen from
	# the LAST exchange, so on the defence frame all three tiles named their punch: a rules leak on screen.
	var shown: int = maxi(1, int(cur.i))
	var nn: int = cur.combo.size()   # HUDC1: the slots fit the left box (it ends where the hand starts)
	var sz := Vector2(minf(SLOT.x, floorf((428.0 - 8.0 * (nn - 1)) / maxf(1, nn))), SLOT.y)
	for i in cur.combo.size():
		var id: String = cur.combo[i]
		var node: Control
		if i == 0 and AK.hidden(G):   # KICKFIGHT2 (critic A 1): never the kick's name or its true odds - its height and the average
			node = Kit.slot({"art": "", "n": 1, "name": ("High kick" if AK.mask(G).word == "HIGH" else ("Low kick" if AK.mask(G).word == "LOW" else "A kick")), "sub": AK.sub(G, C.dist_at(G, 0)), "col": Kit.HIM, "tip": AK.tip(G, C.dist_at(G, 0))}, sz)
		elif i < shown:
			var od: Dictionary = C.odds(G, 1, id, {})
			var c: Dictionary = D.CARDS[id]
			var fk: bool = i == 0 and cur.get("feintDone", 0)
			node = Kit.slot({"art": id, "n": i + 1, "name": c.n, "col": Kit.HIM, "tip": Hand.parts_tip(od, "His %s - punch %d" % [c.n, i + 1], Hand.reach_of(c)) + ("\nFEINT|shown, not thrown|pur" if fk else ""),
				"sub": "FEINT - not thrown" if fk else "HIT %s%%  DAMAGE %s\nSPEED %d - %s" % [D.num(od.hit), D.num(od.dmg), Kit.speed(c), str(c.zone).to_upper()]}, sz)
		else:
			node = Kit.slot({"art": "", "name": "hidden", "sub": "turns over when he throws it", "col": Palette.F4_55607A, "tip": "# Hidden - punch %d\nNOT SHOWN YET|it turns over when he throws it" % (i + 1)}, sz)
		node.position = Vector2(12 + i * (sz.x + 8), 76)
		left.add_child(node)
	var y := 220.0
	var feet: Array = []
	var mv: Array = cur.get("mv", [])
	for g in range(1, mv.size()):
		for x in mv[g]:
			feet.append("steps %s after punch %d" % ["in" if x == "in" else "back", g])
	if feet.size():
		Kit.put(left, "HIS FEET: " + ", ".join(feet), 14, Kit.GRN, Rect2(12, y, 440, 22))
		y += 26
	if cur.get("guard", 0):
		Kit.put(left, "GUARD UP: your Trade is stopped %d%%" % maxi(5, int(C.block_p(G.T, G.f[1])) - int(G.T.coverPen)), 14, Kit.GRN, Rect2(12, y, 440, 22))


func _has(A: Array, t: String, z: String = "") -> Dictionary:
	for a in A:
		if a.t == t and (z == "" or str(a.get("zone", "")) == z):
			return a
	return {}


## YOUR MOVE: one card against his combination (fight4.html myAnswer)
func draw_answer(left: Control, hand: Control) -> void:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var f: Dictionary = G.f[0]
	var o: Dictionary = G.f[1]
	var A: Array = C.answers(G)
	var hk: bool = AK.hidden(G)   # KICKFIGHT2: a hidden kick - the mask, never CARDS[combo[0]]
	var first: Dictionary = AK.mask(G) if hk else D.CARDS[cur.combo[0]]
	var n: int = cur.combo.size()
	var d: int = C.dist(G)
	var od1: Dictionary = AK.avg(G, C.dist_at(G, 0)) if hk else C.odds(G, 1, cur.combo[0], {})
	var more := (" and that %d more follow%s" % [n - 1, "" if n > 2 else "s"]) if n > 1 else ". It is the only one"
	coming(left, str(o.n).to_upper() + " THROWS", "You see his first punch%s." % more, Kit.HIM)
	Kit.put(hand, "YOUR MOVE - pick one card. Every number is against this combination, from where you stand (%s)." % D.RANGE_N[mini(4, d)], 20, Palette.F4_WHITE, Rect2(0, 0, 1400, 26))   # HUDC6 item 8: 20 px white
	var cards: Array = []
	var bp: int = AK.block_pct(G) if hk else int(C.block_p(T, f))
	var sp: int = int(C.slip_p(T, f))
	var bz := "body" if first.zone == "body" or (hk and not first.high) else "head"
	var blk := _has(A, "block")
	var bh := {"t": "block", "zone": "head"}
	var bl := {"t": "block", "zone": "body"}
	cards.append({"art": "blocklow" if bz == "body" else "blockhigh", "cost": 1, "name": "Block", "kind": "SAFE", "kind_col": Kit.GRN,
		"big": "%d%%" % bp, "big_col": Kit.GRN, "small": ("checks a LOW kick - his shin pays %s" % D.num(T.checkBack) if not first.high else "blocks a HIGH kick") if hk else "each punch to that target stopped", "off": blk.is_empty(),
		"line": "no stamina or no guard" if blk.is_empty() else ("+ BLOCK %s answers a %s kick" % ["HIGH" if first.high else "LOW", first.word] if hk else "guard %s - his %s takes %s" % [D.num(f.gm), first.n, D.num(D.CHIP[first.w])]), "line_col": Kit.RED if blk.is_empty() else (Kit.GRN if hk else Kit.DIM),
		"tip": "# Block - %d%%\nSTOPS|each punch to the covered target, %d%% each\n%s|you lead\nWEARS YOUR GUARD|1 light, 2 medium, 4 heavy\nYOUR GUARD|%s now\nTHE OTHER TARGET|comes through\nCOSTS|1 stamina" % [bp, bp, "STOP MORE THAN LAND" if T.leadMore > 1 else "STOP THEM ALL", D.num(f.gm)] + _tired_row(T, f) + ("\n" + AK.rows(G) if G.get("kb", 0) else ""),
		"cb": scr.answer_done.bind(bl if bz == "body" else bh),
		"subs": [["Block high", bz == "head", "# Block high\nCOVERS|the head\nHIS %s|goes to the %s" % [first.n.to_upper(), first.zone], scr.answer_done.bind(bh)], ["Block low", bz == "body", "# Block low\nCOVERS|the body\nHIS %s|goes to the %s" % [first.n.to_upper(), first.zone], scr.answer_done.bind(bl)]]})
	var sl := _has(A, "slip")
	var sr := "roll" if first.line == "hook" or (hk and first.high) else "slip"
	cards.append({"art": sr, "cost": sl.get("cost", C.slip_cost(T, f)), "name": "Slip / Roll", "kind": "RISKY - TAKES THE LEAD", "kind_col": Kit.GOLD,
		"big": "%d%%" % sp, "big_col": Kit.GOLD, "small": "he misses: you lead and counter", "off": sl.is_empty(),
		"line": "no stamina" if sl.is_empty() else ("- a kick: only a Roll ducks the Head Kick" if first.line == "kick" else ("- his %s cannot be slipped" % first.n if first.line == "up" else "+ works on his %s" % first.n)),   # KICKFIGHT2 (critic A): never "+ works" on a kick
		"line_col": Kit.RED if sl.is_empty() or first.line == "up" or first.line == "kick" else Kit.GRN,
		"tip": "# Slip / Roll - %d%%\nSLIP BEATS|straight punches (jab, cross)\nROLL BEATS|hooks and the overhand\nIF HE MISSES|his combination is over, you lead and counter\n  your counter crit|+%s\nTHE WRONG KIND|you move into it\n  his damage|+%s\n  his crit|+%s\nUPPERCUT|cannot be slipped or rolled|red\nCOSTS|%s stamina" % [sp, D.num(T.cCounter), D.num(T.wrongDmg), D.num(T.cWrong), D.num(sl.get("cost", C.slip_cost(T, f)))] + _tired_row(T, f),
		"cb": scr.answer_done.bind({"t": sr}),
		"subs": [["Slip", sr == "slip", "# Slip\nBEATS|straight punches (jab, cross)", scr.answer_done.bind({"t": "slip"})], ["Roll", sr == "roll", "# Roll\nBEATS|hooks and the overhand", scr.answer_done.bind({"t": "roll"})]]})
	var bk := _has(A, "back")
	var far: bool = (not bool(first.high)) if hk else not C.reaches(o, first, d + 1)
	var sin := _has(A, "in")   # KICKFIGHT2 (critic A 2): the Step in card the web has
	cards.append({"art": "back", "cost": 1, "name": "Step back", "kind": "RESET", "kind_col": Kit.BLUE, "big": "%s%%" % D.num(C.back_p(T, f)), "big_col": Kit.BLUE,
		"small": "a tile further, to %s" % D.RANGE_N[mini(4, d + 1)], "off": bk.is_empty(),
		"line": ("the ropes are behind you" if C.on_ropes(G, 0) else "no stamina") if bk.is_empty() else ("+ his %s falls short" % first.n if far else "- his %s still reaches" % first.n),
		"line_col": Kit.RED if bk.is_empty() or not far else Kit.GRN, "cb": scr.answer_done.bind({"t": "back"}),
		"tip": "# Step back - %s%%\nMOVES YOU|a tile further, to %s\nIF IT FAILS|no defence|red\nTHE ROPES|%d tiles behind you\nCOSTS|1 stamina" % [D.num(C.back_p(T, f)), D.RANGE_N[mini(4, d + 1)] if d + 1 < 4 else "out of reach", int(G.x[0])]})
	if sin.size() and first.line == "kick":   # one card, two moves (fight4.html "Step back / in"): Step in first against a kick
		var c0: Dictionary = cards[cards.size() - 1]
		c0.name = "Step in / back"
		c0.big = "%s%%" % D.num(C.in_p(G, f))
		c0.small = "IN: jams any kick at Mid, light counter"
		c0.line = "- caught stepping in: it lands clean"
		c0.line_col = Kit.RED
		c0.cb = scr.answer_done.bind({"t": "in"})
		c0.tip = "# Step in - %s%%\nA KICK INSIDE ITS RANGE|JAMMED: no damage, you may counter (a light punch)\nCAUGHT STEPPING IN|he moved into it: crit +%s, damage +%s|red\nCOSTS|1 stamina" % [D.num(C.in_p(G, f)), D.num(T.cWrong), D.num(T.wrongDmg)] + "\n" + AK.rows(G)
		c0.subs = [["Step in", true, "# Step in\nJAMS|any kick at Mid\nCAUGHT|it lands clean, +crit +damage", scr.answer_done.bind({"t": "in"})]]
		if bk.size():
			c0.subs.append(["Step back", false, "# Step back\n%s" % ("THE LOW KICK|falls short" if hk else "MOVES YOU|a tile further"), scr.answer_done.bind({"t": "back"})])
	var tr: Array = []
	for a in A:
		if a.t == "trade":
			tr.append(a)
	tr = D.stable_sort(tr, func(x, y): return C.dmg_of(f, D.CARDS[y.id]) * D.CARDS[y.id].hit - C.dmg_of(f, D.CARDS[x.id]) * D.CARDS[x.id].hit).slice(0, 2)
	var subs: Array = []
	for a in tr:   # KICKUI1 bug 4: ONE number - the chance your trade lands, after his guard, as the result line reports it
		var ld: Array = t_land(G, a.id)
		var x: Dictionary = ld[1]
		subs.append(["%s %s%%" % [str(SHORT.get(D.CARDS[a.id].n, D.CARDS[a.id].n)), D.num(ld[0])], a == tr[0],
			Hand.parts_tip(x, "Your %s - trade" % D.CARDS[a.id].n) + ("\nHIS GUARD|stops %s%% - it lands %s%%|red" % [D.num(x.stop), D.num(ld[0])] if cur.get("guard", 0) else "") + "\nCOSTS|%s stamina" % D.num(a.cost), scr.answer_done.bind(a)])
	cards.append({"art": tr[0].id if tr.size() else "cross", "name": "Trade", "kind": "BET YOUR CHIN", "kind_col": Kit.RED, "big": "%s%%" % D.num(t_land(G, tr[0].id)[0] if tr.size() else od1.hit), "big_col": Kit.RED,
		"small": ("your %s lands%s" % [D.CARDS[tr[0].id].n, " through his guard" if cur.get("guard", 0) else ""]) if tr.size() else "his %s lands on you" % first.n, "off": tr.is_empty(), "subs": subs,
		"line": ("nothing of yours reaches" if d > 2 else "no stamina") if tr.is_empty() else "+ land yours: he stops", "line_col": Kit.RED if tr.is_empty() else Kit.GRN,
		"cb": scr.answer_done.bind(tr[0] if tr.size() else {}),
		"tip": "# Trade\nHIS %s LANDS|%s%%|red\nLAND YOURS|his combination stops\nHIS PUNCHES|come undefended\n  his crit|+%s" % [first.n.to_upper(), D.num(od1.hit), D.num(T.cTrade)]})
	var cl := _has(A, "clinch")
	cards.append({"art": "clinch", "cost": T.clinchCost, "name": "Clinch", "kind": "BUY TIME", "kind_col": Kit.TXT, "big": "%s%%" % D.num(C.clinch_p(T, f, G)), "big_col": Kit.TXT,
		"small": "+%s stamina, +%s head - he keeps the lead" % [D.num(T.clinchBack), D.num(T.clinchHead)], "off": cl.is_empty(),
		"line": ("too far: Close or Mid only" if d > 2 else "not enough stamina") if cl.is_empty() else _hold_line(f), "line_col": Kit.RED if cl.is_empty() else Kit.DIM,
		"cb": scr.answer_done.bind({"t": "clinch"}),
		"tip": "# Clinch - %s%%\nTIES HIM UP|the combination ends\nYOU GET|+%s stamina, +%s head\n%s\nTHE REFEREE|warns at hold %s of a round, a point at hold %s\nCOSTS|%s stamina" % [D.num(C.clinch_p(T, f, G)), D.num(T.clinchBack), D.num(T.clinchHead), "AT CLOSE|it smothers his first punch too" if d <= 1 else "FROM MID|his %s comes first, undefended|red" % first.n, D.num(T.holdWarn - 1), D.num(T.holdWarn), D.num(T.clinchCost)]})
	cards.append({"art": "takeit", "name": "Take it", "kind": "FREE", "big": "0", "big_col": Kit.DIM, "small": "no defence, free", "line": "",
		"cb": scr.answer_done.bind({"t": "none"}), "tip": "# Take it\nNO DEFENCE|his punches at their plain numbers|red\nCOSTS|nothing"})
	scr.lay_cards(hand, cards)


func _hold_line(f: Dictionary) -> String:
	var T: Dictionary = scr.G.T
	if not T.holdWarn:
		return ""
	var h: int = int(f.get("clR", 0)) + 1
	if h >= int(T.holdWarn):
		return "- the referee takes a POINT"
	if h == int(T.holdWarn) - 1:
		return "- the referee warns you"
	return "hold %d this round" % h


## THE REACT WINDOW (fight4.html myReact): one click
func draw_react(left: Control, hand: Control) -> void:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var w: Dictionary = G.win
	var f: Dictionary = G.f[0]
	var cur: Dictionary = G.cur
	var cards: Array = []
	if w.kind == "counter":
		var mt := "YOU READ THE FEINT" if cur.get("feintPunish", 0) else ("HE FELL SHORT" if cur.get("lastLead", "") == "short" else "HE MISSED")
		coming(left, mt, "Counter now and his combination ends, or stay covered.", Kit.GOLD)
		Kit.put(hand, "COUNTER? - one click.", 20, Palette.F4_WHITE, Rect2(0, 0, 1400, 26))   # HUDC6 item 8: 20 px white
		for x in w.opts:
			if x.t == "counter":
				cards.append(_punch(x, {"counter": 1}, "COUNTER - YOU LEAD", int(D.CARDS[x.id].cost), "+ his combination ends, you lead"))
		var bl: bool = cur.ans != null and cur.ans.t == "block"
		cards.append({"art": "blockhigh" if bl else "slip", "name": "Keep blocking" if bl else "Keep slipping", "kind": "STAY COVERED", "big": "0", "big_col": Kit.DIM,
			"small": "what follows still meets your %s" % ("block" if bl else "slip"), "line": "costs nothing", "line_col": Kit.DIM,
			"cb": scr.react_done.bind({"t": "stay"}), "tip": "# Keep %s\nWHAT FOLLOWS|still meets your %s\nSTOP EVERY PUNCH|you lead anyway\nCOSTS|nothing" % ["blocking" if bl else "slipping", "block" if bl else "slip"]})
	elif w.kind == "hurt":
		coming(left, "YOU ARE HURT", "%d more coming. Change your pick?" % (cur.combo.size() - cur.i), Kit.RED)
		Kit.put(hand, "YOU ARE HURT - one click.", 20, Palette.F4_WHITE, Rect2(0, 0, 1400, 26))   # HUDC6 item 8: 20 px white
		for x in w.opts:
			if x.t == "cover":
				cards.append({"art": "guard", "cost": 1, "name": "Cover up", "kind": "COVER UP", "kind_col": Kit.GRN, "big": "%d%%" % (int(C.block_p(T, f)) - int(T.coverPen)), "big_col": Kit.GRN,
					"small": "head AND body punches stopped", "line": "- each block wears your guard (%s)" % D.num(f.gm), "line_col": Kit.RED, "cb": scr.react_done.bind(x),
					"tip": "# Cover up - %d%%\nSTOPS|head AND body punches\nEACH BLOCK|wears your guard (%s now)\nCOSTS|1 stamina" % [int(C.block_p(T, f)) - int(T.coverPen), D.num(f.gm)]})
			elif x.t == "clinch":
				cards.append({"art": "clinch", "cost": T.clinchCost, "name": "Clinch", "kind": "CLINCH", "big": "%s%%" % D.num(C.clinch_p(T, f, G)), "big_col": Kit.TXT,
					"small": "ends it now: +%s stamina, +%s head" % [D.num(T.clinchBack), D.num(T.clinchHead)], "line": "- if it fails you have no defence", "line_col": Kit.RED,
					"cb": scr.react_done.bind(x), "tip": "# Clinch - %s%%\nENDS|his combination, now\nYOU GET|+%s stamina, +%s head\nIF IT FAILS|no defence|red\nCOSTS|%s stamina" % [D.num(C.clinch_p(T, f, G)), D.num(T.clinchBack), D.num(T.clinchHead), D.num(T.clinchCost)]})
			elif x.t == "fire":
				cards.append(_punch(x, {}, "FIRE BACK", int(D.CARDS[x.id].cost), "+ land it and he stops"))
			else:
				cards.append({"art": "takeit", "name": "Carry on", "kind": "KEEP YOUR PICK", "big": "0", "big_col": Kit.DIM, "small": "nothing changes", "line": "costs nothing",
					"line_col": Kit.DIM, "cb": scr.react_done.bind(x), "tip": "# Carry on\nCHANGES|nothing\nCOSTS|nothing"})
	else:
		var kind := "CRITICAL" if cur.get("lastLead", "") == "crit" else ("GUARD BROKEN" if cur.get("broke", 0) else "HE IS HURT")
		coming(left, kind, "One more punch with no defence for him (crit +%s, costs %s more), or bank it." % [D.num(T.cPress), D.num(T.pressCost)], Kit.ME)
		Kit.put(hand, "PRESS? - one click.", 20, Palette.F4_WHITE, Rect2(0, 0, 1400, 26))   # HUDC6 item 8: 20 px white
		for x in w.opts:
			if x.t == "press":
				cards.append(_punch(x, {"press": 1}, "PRESS", int(D.CARDS[x.id].cost) + int(T.pressCost), "+ no defence for him"))
		cards.append({"art": "back", "name": "Bank it", "kind": "BANK IT", "kind_col": Kit.GOLD, "big": "+%s" % D.num(T.bank), "big_col": Kit.GOLD, "small": "stamina back",
			"line": "the exchange ends here", "line_col": Kit.DIM, "cb": scr.react_done.bind({"t": "bank"}), "tip": "# Bank it\nSTAMINA BACK|+%s|gold\nTHE EXCHANGE|ends here" % D.num(T.bank)})
	scr.lay_cards(hand, cards)


func _punch(x: Dictionary, ctx: Dictionary, kind: String, cost: int, line: String) -> Dictionary:
	var od: Dictionary = C.odds(scr.G, 0, x.id, ctx)
	var c: Dictionary = D.CARDS[x.id]
	return {"art": x.id, "name": c.n, "kind": kind, "kind_col": Kit.GOLD, "cost": cost, "rows": Hand.rows(od), "line": line, "line_col": Kit.GRN,
		"cb": scr.react_done.bind(x), "tip": Hand.parts_tip(od, "%s - %s" % [c.n, kind.to_lower()]) + "\nCOSTS|%d stamina" % cost}


## THE CORNER between rounds (fight4.html myCorner): one thing, and what each man landed last round
func draw_corner(left: Control, hand: Control) -> void:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	Kit.put(left, "YOUR CORNER", 22, Kit.ME, Rect2(12, 0, 440, 30))
	Kit.put(left, "One thing before round %s." % D.num(G.round), 16, Kit.CAP, Rect2(12, 30, 440, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	Kit.put(left, "ROUND %s" % D.num(G.round - 1), 16, Kit.TXT, Rect2(12, 64, 440, 24))
	# HUDC5 (critic 4 item 9: "one line a man ... no lone wrapped numbers"): each man's round on ONE line, the rest on the hover
	_one_line(left, "You landed: ", G.rlPrev[0], 96)
	_one_line(left, "%s landed: " % G.f[1].n, G.rlPrev[1], 124)
	Kit.outline(Kit.put(hand, "YOUR CORNER - ONE CLICK", 16, Kit.GOLD, Rect2(0, 0, 1400, 22), HORIZONTAL_ALIGNMENT_LEFT, "bold"))
	var cards: Array = []
	for p in [["legs", "LEGS", "Catch a breath", "stamina", Kit.GRN, "stamina %s of %s" % [D.num(f.st), D.num(f.stMax)]],
			["body", "BODY", "Rub the ribs", "body", Kit.ME, ("body, +%s stamina an exchange next round" % D.num(T.cornerBreath)) if T.cornerBreath else "body %s of %s" % [D.num(f.body), D.num(f.bodyMax)]],
			["cut", "HEAD", "Ice and towel", "head", Kit.GOLD, "head %s of %s" % [D.num(f.head), D.num(f.headMax)]]]:
		var g = K.corner_gives(T, f, p[0])
		if not corner_offered(T, f, p[0]):   # KICKUI1 bug 5 (owner: "Ice and the towel - +0 head"): a pick that gives nothing is not offered
			continue
		var none: bool = float(g) <= 0.0   # HUDC3 (critic 2 item 9): a "+0" choice is greyed and says why
		cards.append({"art": "takeit", "name": p[2], "kind": p[1], "kind_col": p[4], "big": "+%s" % D.num(g),   # HUDC5: "+0 STA..." cut "big_col": Kit.OFF_INK if none else p[4], "small": "you are full - nothing to gain" if none else p[5],
			"line": "", "off": none, "cb": scr.corner_done.bind(p[0]), "tip": ("# %s\nNOTHING TO GAIN|you are full|dim\nNOW|%s" % [p[2], p[5]]) if none else ("# %s\nGIVES|+%s %s|grn\nNOW|%s" % [p[2], D.num(g), p[3], p[5]])})
	scr.lay_cards(hand, cards)
	for i in cards.size():
		if cards[i].off and hand.has_node("Card%d" % i):
			(hand.get_node("Card%d" % i) as Control).modulate = Palette.F4_RGBA_62_62_66_75


## one man's round on one line at 16 px (14 at least): the punches by count, a crit marked; what does not fit goes to "+N more"
## and the whole list is on the line's hover
func _one_line(left: Control, pre: String, list: Array, y: float) -> void:
	var items: Array = _landed(list).split(", ")
	var font: Font = Kit.font_of("semi")
	var txt := pre + ", ".join(items)
	var sz := 16
	while sz > 14 and font.get_string_size(txt, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x > 424.0:
		sz -= 1
	var n := items.size()
	while n > 1 and font.get_string_size(txt, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x > 424.0:
		n -= 1
		txt = pre + ", ".join(items.slice(0, n)) + " +%d more" % (items.size() - n)
	var l := Kit.put(left, txt, sz, Kit.CAP, Rect2(12, y, 428, 24), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	l.mouse_filter = Control.MOUSE_FILTER_PASS
	Kit.help(l, "# %s
%s" % [pre.trim_suffix(": "), _landed(list)], "up")


func _landed(list: Array) -> String:
	var c := {}
	var order: Array = []
	for x in list:
		var id := str(x).replace("!", "")
		if not c.has(id):
			c[id] = [0, 0]
			order.append(id)
		c[id][0] += 1
		if str(x).ends_with("!"):
			c[id][1] += 1
	order.sort_custom(func(a, b): return c[a][0] > c[b][0])
	var t: Array = []
	for id in order:
		t.append("%s%s%s" % [D.CARDS[id].n, (" x%d" % c[id][0]) if c[id][0] > 1 else "", (" (crit)" if c[id][1] == 1 else " (%d crit)" % c[id][1]) if c[id][1] else ""])
	return ", ".join(t) if t.size() else "nothing clean"


## KICKUI1 bug 4: [the chance your trade lands after his guard (his lead Guard: odds with cover), the odds]
static func t_land(G: Dictionary, id: String) -> Array:
	var cur: Dictionary = G.cur
	var x: Dictionary = C.odds(G, 0, id, {"def": {"t": "cover", "lead": 1}} if cur.get("guard", 0) else {})
	return [roundi(float(x.hit) * (100.0 - float(x.get("stop", 0))) / 100.0), x]


## KICKUI1 bug 5: a corner pick is offered when it gives something (the body pick while it gives breath); never none (fight4_hud.js cornerShown)
static func corner_offered(T: Dictionary, f: Dictionary, p: String) -> bool:
	var any := false
	for q in ["legs", "body", "cut"]:
		if float(K.corner_gives(T, f, q)) > 0.0 or (q == "body" and T.cornerBreath):
			any = true
	if not any:
		return p == "body"
	return float(K.corner_gives(T, f, p)) > 0.0 or (p == "body" and bool(T.cornerBreath))


## LOCK2 (cup598 r2, John: "show the tired penalty on his answers"): the tip row a tired man's block and slip carry
static func _tired_row(T: Dictionary, f: Dictionary) -> String:
	var td: int = int(C.tired_def(T, f))
	return ("\nTIRED|-%d: at %s stamina or less your hands drop|red" % [td, D.num(T.tired)]) if td > 0 else ""
