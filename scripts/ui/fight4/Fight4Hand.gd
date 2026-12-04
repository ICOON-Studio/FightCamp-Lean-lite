extends RefCounted
## GODOTFIGHT1B (S596): YOUR LEAD - fight4.html myLeadSeq(): up to seqMax cards in click order (comboMax punches, T.moves
## movement cards anywhere among them, a Guard, a Feint), the combination slots and THROW (costs N stamina) on the left,
## YOUR HAND along the bottom (each card HIT %, DAMAGE, CRIT, CRIT DAMAGE from odds(), SPEED, HEAD / BODY, the stamina cost).
## A card that cannot be played is grey and says why. The buttons call click_card / click_move / toggle_guard /
## toggle_feint / remove / throw - the test calls the same functions.
## FEINTANY2 (S596): the Feint card, then click the punch to fake (a slot or a hand card); FEINT on that slot. Any punch but
## the last; with feintFree the fake is on top of the 3 punches (a 5th slot opens).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Seat := preload("res://scripts/ui/fight4/Fight4CardSeat.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4HandLay.gd")

const MV_N := {"in": "Step in", "back": "Step back", "circle": "Circle out"}
## TIPS1: the help as rows (Fight4Tip), never a paragraph
const MV_T := {"in": "# Step in\nMOVES YOU|one tile closer\nCOSTS|1 stamina\nPUT IT|before a punch, between two, or after the last",
	"back": "# Step back\nMOVES YOU|one tile further\nCOSTS|1 stamina\nAFTER YOUR LAST PUNCH|takes you out of his reach",
	"circle": "# Circle out\nYOU|come off the ropes\nHE|gets the ropes behind him\nCOSTS|1 stamina\nONLY|as your first card"}
const SLOT := Vector2(104, 120)

var scr
var seq: Array = []
var guard := 0
var feint := 0   # the Feint card is played
var fake_id := ""   # FEINTANY2: the punch it fakes ("" = he still has to click one)
var st: Dictionary = {}   # the plan as it stands: computed by calc()


func _init(screen) -> void:
	scr = screen


func reset() -> void:
	seq = []
	guard = 0
	feint = 0
	fake_id = ""


func rn(x: int) -> String:
	return "that far away" if x >= 4 else D.RANGE_N[x]


## the plan, its cost, where each card is played (fight4.html myLeadSeq, top half)
func calc() -> Dictionary:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	var d: int = C.dist(G)
	var room: int = G.x[0]
	var at: Array = []
	var combo: Array = []
	var mv: Array = [[]]
	for it in seq:
		if it.has("m"):
			d += -1 if it.m == "in" else (1 if it.m == "back" else 0)
			room = (D.RING - 1 - d) if it.m == "circle" else room + (1 if it.m == "in" else -1)
			mv[mv.size() - 1].append(it.m)
		else:
			combo.append(it.id)
			mv.append([])
		at.append(d)
	if guard and (combo.is_empty() or (T.guardP and combo.size() > T.guardP) or (T.guardLead and C._any_rear(combo))):
		guard = 0
	if fake_id != "" and not combo.has(fake_id):
		fake_id = ""
	var fi: int = combo.find(fake_id) if feint and fake_id != "" else -1
	var ff: int = 1 if fi >= 0 and T.feintFree else 0   # the fake is on top of the punches and the cards
	var plan := {"step": mv[0][0] if mv[0].size() else "none", "combo": combo, "mv": mv}
	if guard:
		plan.guard = 1
	if fi >= 0:
		plan.feint = 1
		if fi:
			plan.fi = fi
	var nm: int = seq.size() - combo.size()
	var cost: int = nm + guard * int(T.guardCost)
	for id in combo:
		cost += int(D.CARDS[id].cost)
	if fi >= 0:
		cost += int(C.feint_price(T, fake_id)) - int(D.CARDS[fake_id].cost)
	var short: Array = []
	for i in seq.size():
		if seq[i].has("id") and not C.reaches(f, D.CARDS[seq[i].id], at[i]):
			short.append(seq[i].id)
	var picking: bool = feint and fake_id == ""
	var more: int = 1 if (picking or fi >= 0) and T.feintFree else 0   # FEINTANY2: room for the fake on top
	st = {"d": d, "room": room, "at": at, "combo": combo, "plan": plan, "nm": nm, "cost": cost, "short": short, "fi": fi, "picking": picking,
		"real": combo.size() - (1 if fi >= 0 else 0), "more": more,
		"legal": C.plan_legal(G, plan) and not picking, "full": seq.size() + guard - ff >= int(T.seqMax)}
	st.can_add = seq.size() + guard < int(T.seqMax) + more and (st.real < int(T.comboMax) if fi >= 0 else combo.size() < int(T.comboMax) + more)
	return st


## COMBOS in view: a landed jab gives the next punch crit +cJab; a landed body punch gives later head punches crit +cBody
func chain(before: Array, id: String) -> Array:
	var T: Dictionary = scr.G.T
	var prev: String = before[before.size() - 1] if before.size() else ""
	var jab: bool = prev != "" and D.CARDS[prev].get("jab", 0)
	var body := ""
	if D.CARDS[id].zone == "head":
		for x in before:
			if D.CARDS[x].zone == "body":
				body = x
				break
	var why: Array = []
	if jab:
		why.append("behind the %s +%s" % [D.CARDS[prev].n, T.cJab])
	if body != "":
		why.append("after the %s +%s" % [D.CARDS[body].n, T.cBody])
	return [{"prevJab": 1 if jab else 0, "bodyHit": 1 if body != "" else 0}, why]


static func rows(o: Dictionary) -> Array:
	var crit := "%s%%" % D.num(o.crit)
	return [["HIT", "%s%%" % D.num(o.hit), Kit.TXT], ["DAMAGE", D.num(o.dmg), Kit.ORG], ["CRIT", crit, Kit.GOLD], ["CRIT DAMAGE", D.num(o.critDmg), Kit.ORG]]


## TIPS1: a punch's odds for Fight4Tip - the totals big (HIT, CRIT, DAMAGE, REACH), each total's parts small under it
static func parts_tip(o: Dictionary, title: String = "", reach: String = "") -> String:
	var s := ("# %s\n" % title) if title != "" else ""
	s += "HIT|%s%%" % D.num(o.hit)
	for p in o.parts.hit:
		s += "\n  %s|%s%s" % [p[0], "+" if p[1] > 0 else "", D.num(p[1])]
	s += "\nCRIT|%s%%|gold" % D.num(o.crit)
	for p in o.parts.crit:
		s += "\n  %s|%s%s" % [p[0], "+" if p[1] > 0 else "", D.num(p[1])]
	s += "\nDAMAGE|%s, a crit %s|org" % [D.num(o.dmg), D.num(o.critDmg)]
	if reach != "":
		s += "\nREACH|" + reach
	return s


static func reach_of(c: Dictionary) -> String:
	var w: Array = []
	for r in c.reach:
		w.append(D.RANGE_N[r])
	return ", ".join(w)


# ---- the buttons (and the test) ----
func click_card(id: String) -> void:
	var i := _find(id)
	if st.get("picking", false):   # FEINTANY2: the punch he clicks is the fake
		if i < 0 and st.can_add:
			seq.append({"id": id})
		if _find(id) >= 0:
			fake_id = id
	elif i >= 0:
		seq.remove_at(i)
	elif st.can_add:
		seq.append({"id": id})
	scr.redraw()


func click_move(m: String) -> void:
	seq.append({"m": m})
	scr.redraw()


func toggle_guard() -> void:
	guard = 0 if guard else 1
	scr.redraw()


func toggle_feint() -> void:
	feint = 0 if feint else 1
	fake_id = ""
	scr.redraw()


func remove(i: int) -> void:
	if i >= seq.size():
		guard = 0
	elif st.get("picking", false) and seq[i].has("id"):   # FEINTANY2: picking - the slot he clicks is the fake
		fake_id = seq[i].id
	else:
		seq.remove_at(i)
	scr.redraw()


func throw() -> void:
	calc()
	Lay.lit = ""   # CARDFACE5: a new exchange opens on every card
	if st.legal:
		scr.lead_done(st.plan.duplicate(true))


func _find(id: String) -> int:
	for i in seq.size():
		if seq[i].get("id", "") == id:
			return i
	return -1


# ---- drawing ----
func draw(left: Control, hand: Control) -> void:
	calc()
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	var d0: int = C.dist(G)
	var cost: int = st.cost
	# HUDC4 (critic 3 item 9): it says where it starts from (the pills keep HIS order LONG - MID - CLOSE, 3 Dec)
	# HUDC5 (critic 4 item 2, "FROM CLO..." cut): FROM CLOSE on its own line; slots 8 px shorter, steps 6 lower (THROW stays)
	Kit.outline(Kit.put(left, "COMBINATION", 16, Kit.TXT, Rect2(12, 0, 200, 22), HORIZONTAL_ALIGNMENT_LEFT, "bold"))
	var full: bool = st.real >= int(T.comboMax)
	Kit.outline(Kit.put(left, "PUNCHES %d of %s%s" % [st.real, D.num(T.comboMax), " + FAKE" if st.fi >= 0 else ""], 16, Kit.RED if full else Kit.GOLD, Rect2(176, 0, 260, 22), HORIZONTAL_ALIGNMENT_RIGHT))   # TIPS1
	Kit.outline(Kit.put(left, "FROM " + str(D.RANGE_N[mini(3, d0)]).to_upper(), 16, Kit.CAP, Rect2(12, 20, 300, 22), HORIZONTAL_ALIGNMENT_LEFT, "bold")).name = "From"
	# the slots
	var combo_ids: Array = []
	var ns: int = int(T.seqMax) + st.more   # FEINTANY2: a 5th slot for the fake on top
	var sz := Vector2(minf(SLOT.x, floorf((424.0 - (ns - 1) * 8) / ns)), SLOT.y - 8.0)   # HUDC3 item 7: 12 px clear before card 1
	for i in ns:
		var pos := Vector2(12 + i * (sz.x + 8), 44)
		var node: Control
		if i < seq.size():
			var it: Dictionary = seq[i]
			if it.has("m"):
				node = Kit.slot({"art": it.m, "n": i + 1, "name": MV_N[it.m], "sub": ("he gets the ropes" if it.m == "circle" else "to " + rn(st.at[i])) + "\n1 stamina", "col": Kit.GRN,
					"tip": MV_T[it.m] + "\nSLOT|%d\n- Click: takes it out, the slots close up." % (i + 1), "cb": remove.bind(i)}, sz)
			else:
				var c: Dictionary = D.CARDS[it.id]
				var ch := chain(combo_ids, it.id)
				var o0: Dictionary = C.odds(G, 0, it.id, {"d": st.at[i]})
				var ctx: Dictionary = ch[0].duplicate()
				ctx.d = st.at[i]
				var o1: Dictionary = C.odds(G, 0, it.id, ctx) if ch[1].size() else o0
				var ok := C.reaches(f, c, st.at[i])
				var fk: bool = st.fi >= 0 and combo_ids.size() == st.fi
				var sub := "does not reach from " + rn(st.at[i])
				if ok:
					sub = "shown, not thrown" if fk else "HIT %s%%\nDAMAGE %s" % [D.num(o1.hit), D.num(o1.dmg)]
				var tip := "# %s - slot %d\n" % [c.n + (" (feint)" if fk else ""), i + 1]
				if fk:
					tip += "FEINT|shown to him, not thrown|pur\n"
				if ch[1].size():
					tip += "COMBO|crit, if it lands|gold\n"
					for w in ch[1]:
						tip += "  %s\n" % _part(str(w))
				tip += parts_tip(o1) + ("\n- Click: fakes this punch." if st.picking else "\n- Click: takes it out, the slots close up.")
				if st.picking and ok:
					sub = "click: FAKE it"
				node = Kit.slot({"art": it.id, "n": i + 1, "name": c.n + (" FEINT" if fk else ""), "sub": sub, "sub_col": (Kit.PUR if st.picking else Kit.TXT) if ok else Kit.RED,
					"col": (Kit.PUR if fk or st.picking else (Kit.GOLD if ch[1].size() else Kit.ME)) if ok else Kit.RED, "tip": tip, "cb": remove.bind(i)}, sz)
				combo_ids.append(it.id)
		elif guard and i == seq.size():
			node = Kit.slot({"art": "guard", "n": i + 1, "name": "Guard", "sub": "stops his Trade %d%%\n1 stamina" % _gp(), "col": Kit.GRN, "tip": _guard_tip() + "\n- Click: takes it out.", "cb": remove.bind(i)}, sz)
		else:
			node = Kit.empty_slot(i + 1, sz, "the fake" if st.picking else ("move or Guard" if full else ""))
		node.position = pos
		left.add_child(node)
	# HUDC2 (S597, his note of 3 Dec on the step moves "not displayed well for the player to notice it"; web 2f7dd56a6): the
	# moves are real green slanted buttons with an arrow, the name big ("STEP IN"), where it takes you small; grey when not now
	if int(T.moves):
		var last: Dictionary = seq[seq.size() - 1] if seq.size() else {}
		var mvs: Array = []
		for x in ["in", "back", "circle"]:
			var d: int = st.d
			var room: int = st.room
			var avail: bool = (d > 1) if x == "in" else ((room > 0 and d < 4) if x == "back" else (room == 0 and seq.is_empty()))
			if avail:
				mvs.append(x)
		var bw := (424.0 - 10.0 * maxf(0.0, mvs.size() - 1)) / maxf(1.0, mvs.size())
		var mx := 12.0
		for x in mvs:
			var d: int = st.d
			var why := ""
			if st.full:
				why = "%s cards at most" % D.num(T.seqMax)
			elif st.nm >= int(T.moves):
				why = "%s moves at most" % D.num(T.moves)
			elif cost + 1 > f.st:
				why = "needs 1 stamina"
			elif (x == "in" and last.get("m", "") == "back") or (x == "back" and last.get("m", "") == "in"):
				why = "undoes your last step"
			var d2: int = d + (-1 if x == "in" else (1 if x == "back" else 0))
			var where: String = "off the ropes" if x == "circle" else ("out of reach" if d2 >= 4 else "to " + D.RANGE_N[d2])
			var b := step_button(str(MV_N[x]).to_upper(), why if why != "" else where + " · 1 stamina", x, why == "", click_move.bind(x), MV_T[x] + ("\nNOT NOW|%s|red" % why if why != "" else ""))
			b.position = Vector2(mx, 158)
			b.size = Vector2(bw, 40)
			b.name = "Step_" + x
			left.add_child(b)
			mx += bw + 10.0
	# THROW
	var label := "TAKE A BREATH"
	var nx := Kit.say(str(G.f[1].n).to_upper() + " LEADS")   # HUDC5 (critic 4 item 1): LEADS, one word for whose turn
	var small := "+%s stamina - %s" % [D.num(T.breathe), nx]
	if st.short.size():
		label = "%s does not reach" % D.CARDS[st.short[0]].n
		small = "take it out, or step in first"
	elif st.combo.size():
		label = "THROW"
		small = "%d stamina" % cost   # CARDFACE5 (his mark 1 on THROW: "remove the word costs ?")
	elif st.nm:
		label = "ONLY MOVE"
		small = "then " + nx
	var why_not := ""
	if st.picking:
		why_not = "Click the punch to fake."
	elif not st.legal:
		why_not = "This costs %d stamina, you have %s." % [cost, D.num(f.st)] if cost > f.st else ("The fake needs a real punch after it." if st.fi >= 0 and st.fi == st.combo.size() - 1 else "Not a legal combination.")
	# HUDC1 (look C): THROW is the big yellow slanted button
	var tb := Kit.big_button(label.to_upper() if st.short.is_empty() else label, small.to_upper(), throw, ("# %s\nNOT NOW|%s|red" % [label, why_not.trim_suffix(".")]) if why_not != "" else "")
	tb.name = "Throw"
	tb.disabled = not st.legal
	tb.position = Vector2(12, 202)
	tb.size = Vector2(424, 76)
	left.add_child(tb)
	if why_not != "":
		Kit.outline(Kit.put(left, why_not, 14, Kit.RED, Rect2(12, 280, 440, 20), HORIZONTAL_ALIGNMENT_LEFT, "semi"))
	_hand(hand)


## the red reason (CARDFACE5 0g; the web page's words): "does not reach from Mid - it needs Close", "needs 2 stamina, you have 1"
func _cannot(c: Dictionary, reason: String, why_long: String, cost: int, f: Dictionary) -> String:
	if reason.begins_with("too far"):
		return "does not reach from %s - it needs %s" % [rn(st.d), reach_of(c).replace(", ", " or ")]
	if reason.begins_with("needs "):
		return "needs %s stamina, you have %s" % [D.num(c.cost), D.num(maxi(0, int(f.st) - cost))]
	return why_long if why_long != "" else reason


## "behind the Jab +8" -> "behind the Jab|+8" (a part row)
static func _part(s: String) -> String:
	var j := s.rfind(" ")
	return (s.substr(0, j) + "|" + s.substr(j + 1)) if j > 0 else s


func _guard_tip() -> String:
	var T: Dictionary = scr.G.T
	return "# Guard - %d%%\nSTOPS|his Trade, or his fire-back when hurt\nDOES NOT STOP|his counter after he slips or rolls your punch\n%s\nCOSTS|%s stamina" % [_gp(), ("GOES WITH|%s punches at most" % D.num(T.guardP)) if T.guardP else ("EACH PUNCH AFTER THE 1ST|-%s%% to it" % D.num(T.guardFade)) if T.guardFade else "GOES WITH|any punches", D.num(T.guardCost)]


## the slot a thing sits in (1-based), for the USED band
func _slot_of(i: int) -> int:
	return i + 1


func _gp() -> int:
	var G: Dictionary = scr.G
	return maxi(5, int(C.block_p(G.T, G.f[0])) - int(G.T.coverPen) - int(G.T.get("guardFade", 0)) * maxi(0, st.get("combo", []).size() - 1))   # GUARD2: it fades with each punch after the first


func _hand(hand: Control) -> void:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	var d: int = st.d
	var cost: int = st.cost
	# HUDC3 (critic 2 item 7): C's short caption, 16 px on a dark plate; the rest is on the hover
	var cap := "HAND - UP TO %s - CLICK ORDER" % D.num(T.seqMax)
	var cpl := Kit.box(hand, Rect2(0, -1, Kit.font_of("bold").get_string_size(cap, HORIZONTAL_ALIGNMENT_LEFT, -1, 16).x + 24.0, 24), Kit.CAP_PLATE, Kit.CLEAR, 4)
	cpl.name = "HandCaption"
	var hl := Kit.put(cpl, cap, 16, Kit.CAP, Rect2(10, 0, cpl.size.x - 12, 24), HORIZONTAL_ALIGNMENT_LEFT, "bold")
	hl.mouse_filter = Control.MOUSE_FILTER_PASS
	if Seat.legend_on():   # CARDFACE4 item 7: the card legend over the hand for the first three fights, then only on hover
		Seat.legend(hand, Vector2(cpl.size.x + 10.0, -1))
	Kit.help(hl, "# Your hand\nUP TO|%s cards, in click order\nPUNCHES|%s at most\nMOVES|%s at most\nAND|a Guard\nNUMBERS|from %s" % [D.num(T.seqMax), D.num(T.comboMax), D.num(T.moves), rn(d)], "up")
	Lay.redraw = scr.redraw   # CARDFACE5: a column header (or his head / body on his holo) shows only that column
	Lay.wire_holo(scr)
	var cards: Array = []
	for id in f.list:
		var c: Dictionary = D.CARDS[id]
		var n := _find(id)
		var ch := chain(st.combo, id) if n < 0 else [{}, []]
		var od: Dictionary = C.odds(G, 0, id, {"d": d})
		var odc = null
		if ch[1].size():
			var ctx: Dictionary = ch[0].duplicate()
			ctx.d = d
			odc = C.odds(G, 0, id, ctx)
		var reach := C.reaches(f, c, d)
		var pay: bool = cost + (int(c.cost) if n < 0 else 0) <= f.st
		var reason := ""
		var why_long := ""   # the hover's NOT NOW: the card's line is too short for all of it
		if n < 0:
			if not st.can_add and (st.real >= int(T.comboMax) or st.combo.size() >= int(T.comboMax) + st.more):   # TIPS1: the limit first - it is why every punch is grey
				reason = "%s punches already" % D.num(T.comboMax)
				why_long = reason + ((" - a fake on top is free" if T.feintFree else " - the feint counts") if T.feint else "")
			elif not reach:
				reason = "too far from " + rn(d)
			elif not pay:
				reason = "needs %s stamina" % D.num(c.cost)
			elif not st.can_add:
				reason = "%s cards at most" % D.num(T.seqMax)
		var line := ""
		var lc := Kit.GRN
		if n >= 0:
			line = "once an exchange"   # the band says IN SLOT n; the hover says the rest
			lc = Kit.DIM
		elif reason != "":
			line = reason
			lc = Kit.RED
		elif st.picking:
			line = "click: the FAKE"
			lc = Kit.PUR
		elif ch[1].size():
			line = "combo crit +%d" % (int(T.cJab) * int(ch[0].prevJab) + int(T.cBody) * int(ch[0].bodyHit))
			lc = Kit.GOLD
		elif c.get("kb", 0) or c.get("push", 0):   # KICKFIGHT2: a kick-family card's one effect line (Fight4AnswerKick.kick_line)
			line = preload("res://scripts/ui/fight4/Fight4AnswerKick.gd").kick_line(G, 0, id, d) if c.get("kb", 0) else "+ pushes him back"
		elif c.get("jab", 0):
			line = "next +%s crit" % T.cJab
		elif c.zone == "body":
			line = "+ head crit +%s" % T.cBody
		elif c.line == "up":
			line = "+ can't be slipped"
		elif c.w == 3:
			line = "- miss: he leads"
			lc = Kit.RED
		var tip := ""
		if n >= 0:
			tip = "# %s - in slot %d\nIN SLOT|%d|gold\n- Each punch once an exchange.\n- Click: takes it out, the slots close up.\n" % [c.n, _slot_of(n), _slot_of(n)]
		else:
			tip = "# %s - from %s\n" % [c.n, rn(d)]
			if ch[1].size():
				tip += "COMBO|crit, if it lands|gold\n"
				for w in ch[1]:
					tip += "  %s\n" % _part(str(w))
		if reason != "":   # CARDFACE5 item 0g (his "the tool need to say in red why it is not usable"): the reason first, in red
			var j := tip.find("\n")
			tip = tip.substr(0, j + 1) + "CANNOT USE IT|%s|red\n" % _cannot(c, reason, why_long, cost, f) + tip.substr(j + 1)
		tip += parts_tip(odc if odc != null else od, "", reach_of(c))
		cards.append({"id": id, "art": id, "name": c.n, "kind": "SPEED %d - %s" % [Kit.speed(c), str(c.zone).to_upper()], "cost": c.cost, "num": "",
			"zone": Lay.zone_key(c), "far": not reach, "needs": reach_of(c),
			"rows": rows(odc if odc != null else od), "line": line, "line_col": lc, "tip": tip, "off": reason != "", "pick": false, "cb": click_card.bind(id),
			"used": ("IN SLOT %d" % _slot_of(n)) if n >= 0 else "", "used_n": str(_slot_of(n)), "used_col": Kit.ME})
	if T.feint:
		var used: bool = T.feintCap and int(f.get("feintR", 0)) >= int(T.feintCap)
		var why := ""
		if not feint:
			if used:
				why = "once a round: used"
			elif cost + int(C.feint_price(T, "jab")) > f.st and st.combo.is_empty():
				why = "not enough stamina"
		var ftip := "# Feint\nFAKES|%s|pur\n%sCOSTS|%s stamina, not the punch's\nIF HE SLIPS OR ROLLS|his slip and roll -%s%% v your next punches\nIF HE BLOCKS|he may counter\nLIMIT|%s" % ["the punch you click - any but the last" if T.feintAny else "your 1st punch", ("ON TOP|it is not one of your %s punches\n" % D.num(T.comboMax)) if T.feintFree else "", D.num(T.feintCost), D.num(T.feintPen), "once a round" if int(T.feintCap) == 1 else "%s a round" % D.num(T.feintCap)]
		if feint:
			ftip += "\n- Click: takes the feint off."
		elif why != "":
			ftip += "\nNOT NOW|%s|red" % why
		var fs: int = _find(fake_id) + 1   # FEINTANY2: the slot the fake sits in (0 = none yet)
		var fline: String = ("click a punch to fake it" if st.picking else "on slot %d - click to take it off" % fs) if feint else (why if why != "" else "then click the punch to fake")
		cards.append({"id": "feint", "glyph": "?!", "name": "Feint", "kind": "TRICK", "kind_col": Kit.PUR, "cost": C.feint_price(T, "jab"), "pick": st.picking,
			"big": "-%s%%" % D.num(T.feintPen), "big_col": Kit.PUR, "big_word": "HIS SLIP", "small": "his slip / roll, if he bites", "line": fline,
			"line_col": Kit.RED if why != "" else (Kit.PUR if st.picking else Kit.DIM), "off": why != "", "cb": toggle_feint, "tip": ftip,
			"used": ("PICK A PUNCH" if st.picking else "ON SLOT %d" % fs) if feint else "", "used_n": str(maxi(fs, 1)), "used_col": Kit.PUR})
	if T.leadGuard:
		var why := ""
		if not guard:
			if st.combo.is_empty():
				why = "needs a punch"
			elif T.guardP and st.combo.size() > T.guardP:
				why = "with %s punches at most" % D.num(T.guardP)
			elif T.guardLead and C._any_rear(st.combo):
				why = "Guard up: lead hand only - no %s" % D.CARDS[st.combo.filter(func(x): return D.CARDS[x].get("hand", "") == "rear")[0]].n
			elif st.full:
				why = "%s cards at most" % D.num(T.seqMax)
			elif cost + 1 > f.st:
				why = "costs 1: not enough stamina"
			elif f.broken or f.gm <= 0:
				why = "your guard is broken"
		var gtip := _guard_tip() + ("\n- Click: takes it out." if guard else ("\nNOT NOW|%s|red" % why if why != "" else ""))
		cards.append({"id": "guard", "art": "guard", "name": "Guard", "kind": "DEFENCE", "kind_col": Kit.GRN, "cost": T.guardCost, "pick": false,
			"big": "%d%%" % _gp(), "big_col": Kit.GRN, "big_word": "STOPS", "small": "stops his Trade", "line": ("in slot %d - click to take it out" % (seq.size() + 1)) if guard else (why if why != "" else "- not his counter"),
			"line_col": Kit.RED if why != "" else Kit.DIM, "off": why != "", "cb": toggle_guard, "tip": gtip,
			"used": ("IN SLOT %d" % (seq.size() + 1)) if guard else "", "used_n": str(seq.size() + 1), "used_col": Kit.GRN})
	scr.lay_cards(hand, cards)


## HUDC2: a step move as a real button - a green slanted slab, an arrow (back points back), the name big, where it takes you small
static func step_button(word: String, small: String, x: String, on: bool, cb: Callable, tip: String) -> Button:
	var bg := Color("#2fd677") if on else Color("#2a3242")
	var ink := Color("#0b1a10") if on else Color("#8590a8")
	var b := Kit.button("", 14, bg, ink, cb, tip)
	for sname in ["normal", "focus"]:
		b.add_theme_stylebox_override(sname, Kit.slab_style(bg))
	b.add_theme_stylebox_override("hover", Kit.slab_style(bg.lightened(0.18), Color.WHITE, 2))
	b.add_theme_stylebox_override("pressed", Kit.slab_style(bg.darkened(0.15)))
	b.add_theme_stylebox_override("disabled", Kit.slab_style(bg))
	b.disabled = not on
	var arrow := Polygon2D.new()   # a block arrow, 22 px
	var pts := [Vector2(0, 7), Vector2(12, 7), Vector2(12, 0), Vector2(22, 11), Vector2(12, 22), Vector2(12, 15), Vector2(0, 15)]
	var poly := PackedVector2Array()
	for p in pts:
		poly.append(Vector2(22.0 - p.x, p.y) if x == "back" else p)
	arrow.polygon = poly
	arrow.color = ink
	arrow.position = Vector2(16, 12)
	b.add_child(arrow)
	Kit.put(b, word, 22, ink, Rect2(46, -1, 300, 26), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	Kit.put(b, small, 14, Kit.RED.darkened(0.1) if not on else ink, Rect2(46, 21, 300, 18), HORIZONTAL_ALIGNMENT_LEFT, "semi")   # HUDC5: inside the 40 px button
	b.set_meta("step", x)
	b.resized.connect(func():   # the words fit the button (ellipsis, never past its edge)
		for ch in b.get_children():
			if ch is Label:
				(ch as Label).size.x = maxf(40.0, b.size.x - 56.0))
	return b
