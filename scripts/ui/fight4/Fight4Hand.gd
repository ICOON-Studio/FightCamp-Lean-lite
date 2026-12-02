extends RefCounted
## GODOTFIGHT1B (S596): YOUR LEAD - fight4.html myLeadSeq(): up to seqMax cards in click order (comboMax punches, T.moves
## movement cards anywhere among them, a Guard, a Feint), the combination slots and THROW (costs N stamina) on the left,
## YOUR HAND along the bottom (each card HIT %, DAMAGE, CRIT, CRIT DAMAGE from odds(), SPEED, HEAD / BODY, the stamina cost).
## A card that cannot be played is grey and says why. The buttons call click_card / click_move / toggle_guard /
## toggle_feint / remove / throw - the test calls the same functions.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")

const MV_N := {"in": "Step in", "back": "Step back", "circle": "Circle out"}
const MV_T := {"in": "One tile closer. Costs 1 stamina. Put it before a punch, between two punches or after the last one.",
	"back": "One tile further. Costs 1 stamina. After your last punch it takes you out of his reach.",
	"circle": "Circle out: you come off the ropes and he has them behind him. Costs 1 stamina. Only as your first card."}
const SLOT := Vector2(104, 128)

var scr
var seq: Array = []
var guard := 0
var feint := 0
var st: Dictionary = {}   # the plan as it stands: computed by calc()


func _init(screen) -> void:
	scr = screen


func reset() -> void:
	seq = []
	guard = 0
	feint = 0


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
	if guard and (combo.is_empty() or (T.guardP and combo.size() > T.guardP)):
		guard = 0
	if feint and combo.size() < 2:
		feint = 0
	var plan := {"step": mv[0][0] if mv[0].size() else "none", "combo": combo, "mv": mv}
	if guard:
		plan.guard = 1
	if feint:
		plan.feint = 1
	var nm: int = seq.size() - combo.size()
	var cost: int = nm + guard * int(T.guardCost)
	for id in combo:
		cost += int(D.CARDS[id].cost)
	if feint:
		cost += int(C.feint_price(T, combo[0])) - int(D.CARDS[combo[0]].cost)
	var short: Array = []
	for i in seq.size():
		if seq[i].has("id") and not C.reaches(f, D.CARDS[seq[i].id], at[i]):
			short.append(seq[i].id)
	st = {"d": d, "room": room, "at": at, "combo": combo, "plan": plan, "nm": nm, "cost": cost, "short": short,
		"legal": C.plan_legal(G, plan), "full": seq.size() + guard >= int(T.seqMax)}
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


static func parts_tip(o: Dictionary) -> String:
	var s := "Hit %s%%" % D.num(o.hit)
	for p in o.parts.hit:
		s += "\n  %s%s %s" % ["+" if p[1] > 0 else "", D.num(p[1]), p[0]]
	s += "\nCrit %s%%" % D.num(o.crit)
	for p in o.parts.crit:
		s += "\n  %s%s %s" % ["+" if p[1] > 0 else "", D.num(p[1]), p[0]]
	s += "\nDamage %s, a crit %s" % [D.num(o.dmg), D.num(o.critDmg)]
	return s


# ---- the buttons (and the test) ----
func click_card(id: String) -> void:
	var i := _find(id)
	if i >= 0:
		seq.remove_at(i)
	elif st.combo.size() < int(scr.G.T.comboMax) and not st.full:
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
	scr.redraw()


func remove(i: int) -> void:
	if i >= seq.size():
		guard = 0
	else:
		seq.remove_at(i)
	scr.redraw()


func throw() -> void:
	calc()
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
	Kit.put(left, "YOUR COMBINATION", 14, Kit.DIM, Rect2(12, 0, 300, 22))
	Kit.put(left, "from %s" % rn(d0), 14, Kit.DIM, Rect2(200, 0, 236, 22), HORIZONTAL_ALIGNMENT_RIGHT, "semi")
	# the slots
	var combo_ids: Array = []
	for i in int(T.seqMax):
		var pos := Vector2(12 + i * (SLOT.x + 8), 28)
		var node: Control
		if i < seq.size():
			var it: Dictionary = seq[i]
			if it.has("m"):
				node = Kit.slot({"art": it.m, "n": i + 1, "name": MV_N[it.m], "sub": ("he gets the ropes" if it.m == "circle" else "to " + rn(st.at[i])) + "\ncosts 1", "col": Kit.GRN,
					"tip": "Click to take it out.", "cb": remove.bind(i)}, SLOT)
			else:
				var c: Dictionary = D.CARDS[it.id]
				var ch := chain(combo_ids, it.id)
				var o0: Dictionary = C.odds(G, 0, it.id, {"d": st.at[i]})
				var ctx: Dictionary = ch[0].duplicate()
				ctx.d = st.at[i]
				var o1: Dictionary = C.odds(G, 0, it.id, ctx) if ch[1].size() else o0
				var ok := C.reaches(f, c, st.at[i])
				var fk: bool = feint and combo_ids.is_empty()
				var sub := "does not reach from " + rn(st.at[i])
				if ok:
					sub = "shown, not thrown" if fk else "HIT %s%%\nDAMAGE %s" % [D.num(o1.hit), D.num(o1.dmg)]
				var tip := ("A FEINT: shown to him, not thrown. " if fk else "") + ("COMBO: %s crit, if it lands. " % " and ".join(ch[1]) if ch[1].size() else "") + parts_tip(o1) + "\nClick to take it out."
				node = Kit.slot({"art": it.id, "n": i + 1, "name": c.n + (" FEINT" if fk else ""), "sub": sub, "sub_col": Kit.TXT if ok else Kit.RED,
					"col": (Kit.PUR if fk else (Kit.GOLD if ch[1].size() else Kit.BLUE)) if ok else Kit.RED, "tip": tip, "cb": remove.bind(i)}, SLOT)
				combo_ids.append(it.id)
		elif guard and i == seq.size():
			node = Kit.slot({"art": "guard", "n": i + 1, "name": "Guard", "sub": "stops his Trade %d%%\ncosts 1" % _gp(), "col": Kit.GRN, "tip": "Click to take it out.", "cb": remove.bind(i)}, SLOT)
		else:
			node = Kit.empty_slot(i + 1, SLOT)
		node.position = pos
		left.add_child(node)
	# the movement cards: a row of tiles under the slots
	var mx := 12.0
	if int(T.moves):
		var last: Dictionary = seq[seq.size() - 1] if seq.size() else {}
		for x in ["in", "back", "circle"]:
			var d: int = st.d
			var room: int = st.room
			var avail: bool = (d > 1) if x == "in" else ((room > 0 and d < 4) if x == "back" else (room == 0 and seq.is_empty()))
			if not avail:
				continue
			var why := ""
			if st.full:
				why = "%s cards at most" % D.num(T.seqMax)
			elif st.nm >= int(T.moves):
				why = "%s moves at most" % D.num(T.moves)
			elif cost + 1 > f.st:
				why = "costs 1: not enough stamina"
			elif (x == "in" and last.get("m", "") == "back") or (x == "back" and last.get("m", "") == "in"):
				why = "undoes your last step"
			var d2: int = d + (-1 if x == "in" else (1 if x == "back" else 0))
			var where: String = "off the ropes" if x == "circle" else ("out of reach" if d2 >= 4 else "to " + D.RANGE_N[d2])
			var b := Kit.button("", 14, Color("#1d3328") if why == "" else Color("#20242e"), Kit.TXT, click_move.bind(x), MV_T[x] + ("\nNot now: " + why if why != "" else ""))
			b.disabled = why != ""
			b.position = Vector2(mx, 164)
			b.size = Vector2(140, 48)
			Kit.put(b, MV_N[x], 15, Kit.GRN if why == "" else Kit.DIM, Rect2(8, 2, 124, 22))
			Kit.put(b, why if why != "" else where + " - 1 stamina", 14, Kit.RED if why != "" else Kit.DIM, Rect2(8, 23, 124, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			left.add_child(b)
			mx += 148
	# THROW
	var label := "TAKE A BREATH"
	var small := "+%s stamina, he leads" % D.num(T.breathe)
	if st.short.size():
		label = "%s does not reach" % D.CARDS[st.short[0]].n
		small = "take it out, or step in first"
	elif st.combo.size():
		label = "THROW"
		small = "costs %d stamina" % cost
	elif st.nm:
		label = "ONLY MOVE"
		small = "he leads"
	var why_not := ""
	if not st.legal:
		why_not = "This costs %d stamina, you have %s." % [cost, D.num(f.st)] if cost > f.st else "Not a legal combination."
	var tb := Kit.button("", 14, Kit.GOLD, Kit.INK, throw, why_not)
	tb.name = "Throw"
	tb.disabled = not st.legal
	tb.position = Vector2(12, 222)
	tb.size = Vector2(440, 62)
	Kit.put(tb, label, 26, Kit.INK if st.legal else Color("#c9ced8"), Rect2(16, 0, 250, 62), HORIZONTAL_ALIGNMENT_LEFT)
	Kit.put(tb, small, 15, Kit.INK if st.legal else Color("#c9ced8"), Rect2(240, 0, 190, 62), HORIZONTAL_ALIGNMENT_RIGHT, "semi")
	left.add_child(tb)
	if why_not != "":
		Kit.put(left, why_not, 14, Kit.RED, Rect2(12, 288, 440, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
	_hand(hand)


func _gp() -> int:
	var G: Dictionary = scr.G
	return maxi(5, int(C.block_p(G.T, G.f[0])) - int(G.T.coverPen))


func _hand(hand: Control) -> void:
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	var d: int = st.d
	var cost: int = st.cost
	Kit.put(hand, "YOUR HAND - up to %s cards in click order: %s punches, %s moves, a Guard. Numbers are from %s." % [D.num(T.seqMax), D.num(T.comboMax), D.num(T.moves), rn(d)], 14, Kit.DIM, Rect2(0, 0, 1400, 22))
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
		if n < 0:
			if not reach:
				reason = "too far from " + rn(d)
			elif not pay:
				reason = "costs %s: not enough stamina" % D.num(c.cost)
			elif st.combo.size() >= int(T.comboMax):
				reason = "%s punches at most" % D.num(T.comboMax)
			elif st.full:
				reason = "%s cards at most" % D.num(T.seqMax)
		var line := ""
		var lc := Kit.GRN
		if reason != "":
			line = reason
			lc = Kit.RED
		elif ch[1].size():
			line = "COMBO: crit +%d" % (int(T.cJab) * int(ch[0].prevJab) + int(T.cBody) * int(ch[0].bodyHit))
			lc = Kit.GOLD
		elif c.get("push", 0):
			line = "+ pushes him back"
		elif c.get("jab", 0):
			line = "+ next punch crit +%s" % T.cJab
		elif c.zone == "body":
			line = "+ head punches crit +%s" % T.cBody
		elif c.line == "up":
			line = "+ cannot be slipped"
		elif c.w == 3:
			line = "- miss it and he leads"
			lc = Kit.RED
		var reach_w: Array = []
		for r in c.reach:
			reach_w.append(D.RANGE_N[r])
		var tip := parts_tip(odc if odc != null else od) + "\nReaches " + ", ".join(reach_w) + ("\nNot now: " + reason if reason != "" else "")
		cards.append({"art": id, "name": c.n, "kind": "SPEED %d - %s" % [Kit.speed(c), str(c.zone).to_upper()], "cost": c.cost, "num": str(n + 1) if n >= 0 else "",
			"rows": rows(odc if odc != null else od), "line": line, "line_col": lc, "tip": tip, "off": reason != "", "pick": n >= 0, "cb": click_card.bind(id)})
	if T.feint:
		var used: bool = T.feintCap and int(f.get("feintR", 0)) >= int(T.feintCap)
		var why := ""
		if not feint:
			if used:
				why = "once a round: used"
			elif st.combo.size() < 2:
				why = "needs 2 punches"
			elif cost - int(D.CARDS[st.combo[0]].cost) + int(C.feint_price(T, st.combo[0])) > f.st:
				why = "not enough stamina"
		cards.append({"glyph": "?!", "name": "Feint", "kind": "TRICK", "kind_col": Kit.PUR, "cost": C.feint_price(T, "jab"), "pick": feint == 1,
			"big": "-%s%%" % D.num(T.feintPen), "big_col": Kit.PUR, "small": "his slip / roll, if he bites", "line": why if why != "" else "shows the first punch",
			"line_col": Kit.RED if why != "" else Kit.DIM, "off": why != "", "cb": toggle_feint,
			"tip": "Your FIRST punch is shown to him and not thrown: it costs %s instead of the punch. If he slips or rolls it, his slip and roll are -%s%% against your next punches. If he BLOCKS it, he may counter. Once a round." % [D.num(T.feintCost), D.num(T.feintPen)]})
	if T.leadGuard:
		var why := ""
		if not guard:
			if st.combo.is_empty():
				why = "needs a punch"
			elif T.guardP and st.combo.size() > T.guardP:
				why = "with %s punches at most" % D.num(T.guardP)
			elif st.full:
				why = "%s cards at most" % D.num(T.seqMax)
			elif cost + 1 > f.st:
				why = "costs 1: not enough stamina"
			elif f.broken or f.gm <= 0:
				why = "your guard is broken"
		cards.append({"art": "guard", "name": "Guard", "kind": "DEFENCE", "kind_col": Kit.GRN, "cost": T.guardCost, "pick": guard == 1,
			"big": "%d%%" % _gp(), "big_col": Kit.GRN, "small": "stops his Trade", "line": why if why != "" else "- not his counter",
			"line_col": Kit.RED if why != "" else Kit.DIM, "off": why != "", "cb": toggle_guard,
			"tip": "Your defence while you lead: his Trade, or his fire-back when hurt, has to get through your guard. It does NOT stop the counter after he slips or rolls your punch. Goes with %s punches at most." % D.num(T.guardP)})
	scr.lay_cards(hand, cards)
