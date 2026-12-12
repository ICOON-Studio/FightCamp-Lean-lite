extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/turnui.mjs leftPanel / rightPanel - the CHOICES panel (YOUR TURN with the targets,
## PICK A CARD, a slot's alternatives, YOUR CARDS (the hand), the answer panel with fits / stops / sure stop / Guard, the drop) and
## the GO panel (GO / PASS, points and slots left, breath now -> after, TAKE IT / GO ON, YOUR CARDS, HINT, SPEED).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const A3 := preload("res://scripts/ui/mmaduel/PCAnswer3.gd")   # ANSWER3: a Read earns a second answer
const B := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")   # COMEBACK2: 2 places after a knockdown
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")   # FIVEFIX1: the range sentence
const RF := preload("res://scripts/ui/mmaduel/PCRuleFix.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1: a hover on every card name   # RULEFIX1 C: the answer cards you hold that cannot answer now
static var _rc: Dictionary = {}   # DEADTURN2 (TEST 1.8): the turn whose hand rows tag a strike one range out (MDOdds.stretched)


static func _flow(holder: Control) -> VBoxContainer:
	K.clear(holder)
	K.box(holder, Rect2(Vector2.ZERO, holder.size), K.PAN, K.LINE, [1, 1, 1, 1])
	var v := VBoxContainer.new()
	v.position = Vector2(14, 10)
	v.size = Vector2(holder.size.x - 28, holder.size.y - 20)
	v.add_theme_constant_override("separation", 4)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	holder.add_child(v)
	return v


static func _line(v: Control, bb: String, px: int = 15, col: Color = K.MUT) -> RichTextLabel:
	var r := K.rt(v, bb, Rect2(0, 0, v.size.x, 20), px, col)
	r.custom_minimum_size = Vector2(v.size.x, 0)
	return r


static func _title(v: Control, bb: String) -> void:
	_line(v, K.bb(bb, 32, K.GOLD), 14, K.MUT)


static func _btns(holder: Control, items: Array, centre: bool = false) -> void:
	var x: float = 14.0
	var widths: Array = []
	var tot: float = 0.0
	for it in items:
		var w: float = it[0].length() * (11.0 if it[2].contains("small") else 14.0) + 36.0
		widths.append(w)
		tot += w
	if centre:
		x = (holder.size.x - tot - 10.0 * (items.size() - 1)) / 2.0
	for i in items.size():
		var it: Array = items[i]
		var px: int = 20 if it[2].contains("small") else 26
		var b: Button = K.btn(holder, it[0], Rect2(x, holder.size.y - 12 - 44, widths[i], 44), it[2], it[1], px)
		if it.size() > 3 and it[3] != null:
			K.tip(b, it[3])
		x += widths[i] + 10.0


## the option list: one row a card (cards > max: two columns, > 10: three, no picture)
static func _list(v: Control, rows: Array, mx: int = 4) -> void:
	var n: int = rows.size()
	var cols: int = 3 if n > 10 else (2 if n > mx else 1)
	var g := GridContainer.new()
	g.columns = cols
	g.add_theme_constant_override("h_separation", 6)
	g.add_theme_constant_override("v_separation", 6)
	g.mouse_filter = Control.MOUSE_FILTER_IGNORE
	v.add_child(g)
	var w: float = (v.size.x - 6.0 * (cols - 1)) / cols
	for r in rows:
		r.call(g, w, cols)


## one option row (web optRow): picture, name (+ zone, ONLY IF), numbers; act on click
static func opt_row(u, o: Dictionary, act: String, sel: bool, tag: bool = false, nums: String = "", nums_tip: String = "") -> Callable:
	return func(g: Control, w: float, cols: int):
		var c: Dictionary = o.card
		var h: float = 58.0 if cols == 1 else 50.0
		var row := Control.new()
		row.custom_minimum_size = Vector2(w, h)
		row.mouse_filter = Control.MOUSE_FILTER_PASS
		row.clip_contents = true   # FIVEFIX1: a long "does" line stays inside its row
		g.add_child(row)
		var off: bool = act == ""
		K.box(row, Rect2(0, 0, w, h), K.ROW, K.GOLD if sel or tag else K.ROW_E, [2, 2, 2, 2] if sel else [1, 1, 1, 1])
		var tx: float = 8.0
		if cols < 3:
			var cw: float = 62.0 if cols == 1 else 46.0
			B.art(row, c, Rect2(1, 1, cw, h - 2), o.get("n", {}).get("sta"), true, 0.58)
			tx = cw + 10.0
		var name_bb: String = ("[bgcolor=#f2c230]" + K.bb(" HINT ", 13, Color("#111111")) + "[/bgcolor] " if tag else "") + K.bb(str(c.name).to_upper(), 22 if cols == 1 else 19, K.TXT)
		if o.get("zone") != null:
			name_bb += K.cl(" " + TX.ZONE[o.zone], K.MUT, 13)
		if o.get("basic_tag", false):
			name_bb += K.cl(" basic", K.MUT, 13)
		var iw = o.get("ifWorks")
		if iw != null:
			name_bb += K.cl(" IF YOUR " + str(iw.name).to_upper() + " DROPS HIM", K.GOLD, 13) if iw.get("drops", false) else K.cl(" ONLY IF " + str(iw.name).to_upper() + " WORKS" + (" " + W.pct(iw.chance) if iw.chance != null else ""), K.GOLD, 13)
		if not _rc.is_empty() and O.stretched(_rc.st, _rc.pi, c):
			name_bb += K.cl(" OFF RANGE", K.GOLD, 13)   # DEADTURN2: its breath and hit % already carry the price (MDOdds)
		K.rt(row, name_bb, Rect2(tx, 2, w - tx - 4, 26), 15, K.TXT, 0, false)
		if nums == "":
			var n: Dictionary = o.n
			if c.kind == "STRIKE":
				nums = K.bb(W.pct(n.hit), 21, K.TXT) + " hit   " + K.bb(n.dmg, 21, K.DMG) + " dmg   " + K.bb(W.pct(n.crit), 21, K.TXT) + " crit " + K.cl("(" + str(n.critDmg) + ")", K.MUT, 12)
			elif n.get("chance") != null:
				nums = K.bb(W.pct(n.chance), 21, K.TXT) + " works"
			else:
				nums = K.cl(W.does(c), Color("#c3ccd9"))
		var nl := K.rt(row, nums, Rect2(tx, h - 28, w - tx - 4, 26), 13, K.MUT, 0, false)
		if nums_tip == "" and c.kind == "STRIKE" and o.get("n", {}).has("hit"):
			nums_tip = "res:HIT"
		elif nums_tip == "" and o.get("n", {}).get("chance") != null:
			nums_tip = "res:WORKS"
		if nums_tip != "":
			nl.mouse_filter = Control.MOUSE_FILTER_PASS
			K.tip(nl, u.tip_for(nums_tip))
		K.tip(row, u.tip_for("card:" + str(c.id)))
		if off:
			row.modulate.a = 0.6
		else:
			K.clickable(row, u.act_cb(act))


static func left(holder: Control, u, s: Dictionary, q) -> void:
	var v := _flow(holder)
	if q == null:
		_title(v, "FIGHT OVER" if s.over != null else ("YOUR CARDS PLAY OUT" if s.active == u.human else "HIS CARDS PLAY OUT"))
		_line(v, "Space: faster")
		return
	if q.t == "discard":
		var f: Dictionary = q.st.f[q.pi]
		_title(v, str(f.hand.size()) + " CARDS · KEEP " + str(q.st.rules.handLimit))
		_line(v, "Drop one card.")
		var rows: Array = []
		for iid in f.hand:
			var c: Dictionary = O.card_of(q.st, iid)
			var nums: String = K.cl(("answer: " + ", ".join(W.answers(q.st.rules, c))) if c.kind == "REACTION" else W.does(c), Color("#c3ccd9"))
			rows.append(opt_row(u, {"card": c, "n": {}}, "drop:" + str(iid), false, false, nums))
		_list(v, rows)
		return
	_line(v, K.cl("| ", K.GOLD) + F5.range_sentence(q.st, q.pi), 15, Color("#dfe8f5"))   # FIVEFIX1 item 5: the same words, the same place
	_rc = {}
	if q.t == "read" or q.t == "react":
		_answer_panel(v, holder, u, q)
		return
	var st: Dictionary = q.st
	var pi: int = q.pi
	_rc = {"st": st, "pi": pi} if q.t == "commit" else {}
	if u.hand_open:
		var opts: Array = OP.plan_options(st, pi, u.draft)
		var seen: Dictionary = {}
		var rows2: Array = []
		for iid in st.f[pi].hand + st.f[pi].basics:
			var c2: Dictionary = O.card_of(st, iid)
			if seen.has(c2.id) or (c2.get("basic", false) and c2.kind == "REACTION"):
				continue
			seen[c2.id] = true
			var mine: Array = opts.filter(func(x): return x.id == c2.id)
			var o = OP.for_target(mine, mine[0].target)[0] if not mine.is_empty() else null
			if c2.get("basic", false) and o == null:
				continue
			if o != null:
				rows2.append(opt_row(u, o, "add:" + str(opts.find(o)), false))
			else:
				rows2.append(opt_row(u, {"card": c2, "n": {}, "basic_tag": c2.get("basic", false)}, "", false, false,
					K.cl(OP.why_not(st, pi, u.draft, iid).to_upper(), K.WHY, 14)))
		_title(v, "YOUR HAND" + K.cl("  " + str(st.f[pi].hand.size()) + " cards + the basics you can use", K.MUT, 14))
		_list(v, rows2)
		return
	if u.focus >= 0 and u.focus < u.draft.size():
		var k: int = u.focus
		var d: Dictionary = u.draft[k]
		var all: Array = OP.plan_options(st, pi, u.draft.slice(0, k))
		var alts: Array = OP.target_opts(all, d.target, u.hints)
		var best = OP.best_for(all, d.target) if u.hints else null
		var x0: int = 0
		for i in k:
			x0 += maxi(1, O.card_of(st, u.draft[i].iid).ap)
		_title(v, TX.TARGET[d.target] + " · SLOT " + str(x0 + 1))
		var note: String = ""
		if not alts.is_empty() and alts[0].ifWorks != null:
			var iw: Dictionary = alts[0].ifWorks
			note = K.cl("Only if your " + str(iw.name) + " knocks him down - if he stays up, this card fizzles: no breath spent, the card is lost. ", K.GOLD) if iw.get("drops", false) else K.cl("Only if " + str(iw.name) + " works" + (" (" + W.pct(iw.chance) + ")" if iw.chance != null else "") + " - if it fails, this card fizzles: no breath spent, the card is lost. ", K.GOLD)
		_line(v, note + preload("res://scripts/ui/mmaduel/PCFix2.gd").SWAP_LINE)   # REVIEWFIX2 5
		var cur_id: String = O.card_of(st, d.iid).id
		var rows3: Array = []
		for i in alts.size():
			var o2: Dictionary = alts[i]
			var sel: bool = (o2.iid == d.iid and o2.zone == d.zone) or (o2.id == cur_id and o2.zone == d.zone)
			var tagged: bool = best != null and best.iid == o2.iid and best.zone == o2.zone
			rows3.append(opt_row(u, o2, "alt:" + str(i), sel, tagged))
		_list(v, rows3)
		_btns(holder, [["BACK", u.act_cb("back"), "ghost"], ["TAKE IT OFF", u.act_cb("remove"), "ghost"]])   # S608 owner: "add a back button to this menu"
		return
	if u.pick_t != "":
		var alts2: Array = OP.target_opts(OP.plan_options(st, pi, u.draft), u.pick_t, false)
		_title(v, TX.TARGET[u.pick_t] + " · PICK A CARD")
		_line(v, "Click a card to put it on your strip. HINT (right) shows which card the computer would pick.")
		var rows4: Array = []
		for i in alts2.size():
			rows4.append(opt_row(u, alts2[i], "pickadd:" + str(i), false))
		_list(v, rows4)
		_btns(holder, [["BACK", u.act_cb("cancelpick"), "ghost"]])
		return
	if u.msg != null:
		_line(v, u.msg.text, 16, K.WHY)
	_hand(v, st, pi, u)


## FIVEFIX1 item 1: your hand on screen - one click on a row puts that card on the strip (a card with two targets has a row for
## each, the target you last clicked on the stage first); cards you cannot play now and your answers in two small lines
static func _hand(v: Control, st: Dictionary, pi: int, u) -> void:
	var opts: Array = OP.plan_options(st, pi, u.draft)
	var ids: Array = []
	for o in opts:
		if not ids.has(o.id):
			ids.append(o.id)
	var rows: Array = []
	for id in ids:
		var mine: Array = opts.filter(func(x): return x.id == id)
		mine.sort_custom(func(a, b): return (0 if a.target == u.last_t else 1) < (0 if b.target == u.last_t else 1))
		for o in mine:
			rows.append(opt_row(u, o, "add:" + str(opts.find(o)), false))
	_title(v, "YOUR HAND" + K.cl("  click a card: it goes on your strip", K.MUT, 14))
	if rows.is_empty() and not u.draft.is_empty():
		_line(v, "Your strip is full: GO.", 16, K.WHY)
	else:
		_list(v, rows, 3)
	var off: Array = []
	var ans: Array = []
	for iid in st.f[pi].hand:
		var c: Dictionary = O.card_of(st, iid)
		if ids.has(c.id):
			continue
		if c.kind == "REACTION":
			if not ans.any(func(x): return x[0] == str(c.name)):
				ans.append([str(c.name), c.id])
		elif not off.any(func(x): return x[0].begins_with(str(c.name) + " ")):
			off.append([str(c.name) + " " + K.cl(OP.why_not(st, pi, u.draft, iid), Color("#c98f6a")), c.id])
	# HUDCLEAN1 (owner: "what guard pass does, it has no tooltip"): every name on these lines has its card's hover
	if not off.is_empty():
		CLEAN.tip_line(v, u, K.cl("NOT NOW  ", Color("#8a9ab5")), off, 12)
	if not ans.is_empty():
		CLEAN.tip_line(v, u, K.cl("ANSWERS  ", Color("#8a9ab5")), ans, 12, ", ")


## his turn: the slot, his card if read, your answers with their numbers
static func _answer_panel(v: Control, holder: Control, u, q) -> void:
	var st: Dictionary = q.st
	var d: int = q.pi
	var k: int = q.k
	var s: Dictionary = st.plan.cards[k]
	var atk: bool = s.tell == "ATTACK"
	var rd: Array = OP.read_options(st, d, k) if q.t == "read" else []
	var bd: String = "" if s.get("revealed", false) else B.band_of(st.rules, s.tell, st.C[st.inst[s.iid]], s.zone)   # TOURNEY1: the hint on the ?
	_line(v, K.bb("HIS SLOT " + str(s.start + 1) + " · ", 32, K.GOLD) + K.bb(("ATTACK" + ((" · " + bd) if bd != "" else "")) if atk else "NO ATTACK", 32, K.HIM_T if atk else K.MUT))
	var read_line := func():
		if not rd.is_empty():
			var A: Dictionary = A3.ans_state(st.rules, st.f[d])   # ANSWER3
			var earn: bool = A.on and A.readEarns and not A.earned
			var r := _line(v, "READ: click a ? above to see his card " + K.bb(str(st.f[d].reads) + " left", 18, K.GOLD) + (" · " + K.cl("a Read also earns +1 answer this turn", K.GOLD) if earn else ""), 14)
			r.mouse_filter = Control.MOUSE_FILTER_PASS
			K.tip(r, u.tip_for("res:READ"))
			if u.hints and earn and A.used >= 1:
				_line(v, "HINT: your answer is used - Read a ? to open a second one for this attack", 14, K.WHY)
	if not atk:
		_line(v, "Nothing to answer here. GO ON, or Read a later ? first.")
		read_line.call()
		return
	var known: bool = s.get("revealed", false)
	var c = O.card_of(st, s.iid) if known else null
	var opts: Array = OP.offer_options(st, d, k)   # RULEFIX1 B: never q.opts (the engine's offer reads his hidden card)
	var gone: String = OP.cover_gone(st, d, k)
	if known:
		var kn := Control.new()
		kn.custom_minimum_size = Vector2(v.size.x, 64)
		v.add_child(kn)
		K.box(kn, Rect2(0, 0, v.size.x, 64), Color("#2a1618"), Color("#8f3a35"), [1, 1, 1, 1])
		B.art(kn, c, Rect2(4, 4, 54, 54), null, true)
		K.rt(kn, K.bb("HIS " + str(c.name).to_upper(), 22, Color("#ffd6d2")) + " " + K.cl(TX.FAM.get(O.family_of(c, s.zone), ""), K.HIM_T, 13) + "\n" + B.his_odds(st, 1 - d, c, s.zone) + " if you take it",
			Rect2(66, 4, v.size.x - 70, 58), 14, Color("#ffd6d2"))
	else:
		_line(v, "You cannot see the card. Answer blind, Read it, or take it.")
	read_line.call()
	var tok: bool = st.f[d].token > 0
	var why2: String = A3.second_why(st.rules, st.f[d], OP.chain_blocks(st, d, k))   # ANSWER3: the second answer's why
	if why2 != "" and opts.is_empty():
		_line(v, why2, 16, K.WHY)
		_not_now(v, st, d, k, opts, u)
		return
	if gone != "" and tok:
		_line(v, gone, 16, K.WHY)
	if not tok:
		_line(v, "ANSWER USED this turn", 16, K.WHY)
		return
	if A3.ans_state(st.rules, st.f[d]).used >= 1:
		_line(v, "SECOND ANSWER · earned by your Read", 15, K.GOLD)
	var score := func(iid: int) -> float:
		var vv: Dictionary = OP.contest_view(st, d, k, iid) if known else OP.blind_view(st, d, k, iid)
		if vv.has("guard"):
			return 40.0 + vv.guard
		if known:
			return -1.0 if vv.fam == "FEINT" or not vv.fit else (1000.0 if vv.get("sure", false) else vv.full + vv.partial / 2.0)
		return float(vv.full)
	var best_a = null
	if u.hints and not opts.is_empty():
		best_a = opts[0]
		for x in opts:
			if score.call(x) > score.call(best_a):
				best_a = x
	var rows: Array = []
	for iid in opts:
		var rc: Dictionary = O.card_of(st, iid)
		var eff: Dictionary = OP.answer_effect(st, d, iid, c)
		var gv: Dictionary = OP.contest_view(st, d, k, iid) if known else OP.blind_view(st, d, k, iid)
		var nums: String
		var tipk: String = "res:FITS"
		if gv.has("guard"):
			tipk = "res:GUARD"
			nums = K.cl(K.bb(gv.guard, 21, K.GUARD) + " on your whole body", K.GUARD) + "   each hit " + K.bb("-" + str(gv.perHit if gv.perHit else gv.guard), 21, K.TXT) + "   " + K.cl("takedown / sub " + str(gv.ctrl) + " harder", Color("#c3ccd9"))
		elif known:
			tipk = "res:STOPS"
			if gv.fam == "FEINT":
				nums = K.cl("A FEINT · answer it and he gets +1 momentum", K.WHY, 14)
			elif not gv.fit:
				nums = K.cl("WRONG ANSWER · does not stop a " + str(TX.FAM.get(gv.fam, "this")), K.WHY, 14)
			elif gv.get("sure", false):
				nums = K.bb("100%", 21, K.TXT) + " sure stop   " + K.cl("+" + str(gv.back) + " to his head", K.STA)
			else:
				nums = K.bb(str(gv.full) + "%", 21, K.TXT) + " " + eff.full + "   " + K.bb(str(gv.partial) + "%", 21, K.TXT) + " " + eff.partial + (("   " + K.cl("+" + str(gv.back) + " back", K.STA)) if gv.get("back", 0) else "")
		else:
			nums = K.bb(str(gv.fit) + "%", 21, K.TXT) + " fits   " + K.bb("~" + str(gv.full) + "%", 21, K.TXT) + " stops   " + K.cl(", ".join(W.answers(st.rules, rc)), Color("#c3ccd9"))
		rows.append(opt_row(u, {"card": rc, "n": {}, "basic_tag": rc.get("basic", false)}, "ans:" + str(iid), false, iid == best_a, nums, tipk))
	_list(v, rows, 3 if known else 4)
	_not_now(v, st, d, k, opts, u)


## RULEFIX1 C: the answer cards you hold that cannot answer now - the hand's NOT NOW look, each with its reason
static func _not_now(v: Control, st: Dictionary, d: int, k: int, opts: Array, u = null) -> void:
	if st.f[d].token <= 0:
		return
	var parts: Array = []
	for x in RF.held_off(st, d, k, opts):
		parts.append([str(x.name).to_upper() + " " + K.cl(x.why, K.WHY), x.get("id", "")])
	if not parts.is_empty():
		if u == null:
			_line(v, K.bb("NOT NOW", 15, K.WHY) + "  " + "   ".join(parts.map(func(x): return x[0])), 14)
		else:
			CLEAN.tip_line(v, u, K.bb("NOT NOW", 15, K.WHY) + "  ", parts, 14)


static func right(holder: Control, u, s: Dictionary, q) -> void:
	K.clear(holder)
	K.box(holder, Rect2(Vector2.ZERO, holder.size), K.PAN, K.LINE, [1, 1, 1, 1])
	var Wd: float = holder.size.x
	var speed: Array = [["HINT " + ("ON" if u.hints else "OFF"), u.act_cb("hint"), "ghost small" + (" on" if u.hints else ""), u.tip_for("res:HINT")],
		["SPEED " + str(u.speed) + "x", u.act_cb("speed"), "ghost small", u.tip_for("res:SPEED")]]
	if q != null and q.t == "commit":
		var st: Dictionary = q.st
		var pi: int = q.pi
		var ap: int = OP.plan_ap(st, u.draft)
		var sl: int = OP.plan_slots(st, u.draft)
		var P: Dictionary = OP.projections(st, pi, u.draft)[0]
		var go: Button = K.btn(holder, "GO" if not u.draft.is_empty() else "PASS", Rect2((Wd - 340) / 2.0, 20, 340, 64), "go", u.act_cb("go"), 44)
		K.tip(go, u.tip_for("res:GO"))
		var AP: int = st.rules.ap
		var apc: Control = K.drawn(holder, Rect2(60, 110, AP * 30, 26), func(c: Control):
			for i in AP:
				var ctr := Vector2(13 + i * 30, 13)
				if i < ap:
					c.draw_circle(ctr, 11, K.GOLD)
				c.draw_arc(ctr, 9.5, 0, TAU, 24, K.GOLD, 3.0, true))
		apc.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(apc, u.tip_for("res:AP"))
		var left_ap: int = AP - ap
		var left_sl: int = KDC.places_of(st, pi) - sl
		K.lab(holder, str(left_ap) + (" POINT" if left_ap == 1 else " POINTS") + " LEFT · " + str(left_sl) + (" SLOT" if left_sl == 1 else " SLOTS") + (" (DOWN)" if KDC.places_of(st, pi) < int(st.rules.slots) else ""), Vector2(70 + AP * 30, 110), Vector2(Wd - 80 - AP * 30, 26), "r", 15, K.MUT)
		var sr := K.rt(holder, "BREATH " + K.bb(st.f[pi].sta, 30, K.STA) + " → " + K.bb(P.f[pi].sta, 30, K.STA), Rect2(0, 150, Wd, 44), 16, K.MUT, 1, false)
		sr.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(sr, u.tip_for("res:STA"))
		_btns(holder, [["YOUR CARDS · " + str(st.f[pi].hand.size()), u.act_cb("hand"), "ghost" + (" on" if u.hand_open else ""), u.tip_for("res:HAND")]] + speed, true)
		return
	if q != null and (q.t == "read" or q.t == "react"):
		var st2: Dictionary = q.st
		var d: int = q.pi
		var tl: bool = st2.plan.cards[q.k].tell == "ATTACK"
		K.lab(holder, "HIS TURN", Vector2(0, 18), Vector2(Wd, 50), "b", 44, K.HIM_T, 1)
		K.lab(holder, "SLOT " + str(st2.plan.cards[q.k].start + 1) + " · " + ("ATTACK" if tl else "NO ATTACK"), Vector2(0, 66), Vector2(Wd, 34), "b", 30, K.HIM_T if tl else K.MUT, 1)
		var a1 := K.rt(holder, A3.counter_text(st2.rules, st2.f[d]), Rect2(0, 100, Wd, 40), 16, K.MUT, 1, false)   # ANSWER3: ANSWERS 1 -> 2
		a1.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(a1, u.tip_for("res:ANSWER"))
		var a2 := K.rt(holder, "READS " + K.bb(st2.f[d].reads, 30, K.GOLD), Rect2(0, 138, Wd, 40), 16, K.MUT, 1, false)
		a2.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(a2, u.tip_for("res:READ"))
		if tl:
			var tb: Button = K.btn(holder, "TAKE IT", Rect2((Wd - 300) / 2.0, 190, 300, 60), "", u.act_cb("take"), 40)
			K.tip(tb, u.tip_for("res:TAKE"))
			K.lab(holder, "no answer - keep it for a later attack", Vector2(0, 254), Vector2(Wd, 20), "r", 14, K.MUT, 1)
		else:
			var gb: Button = K.btn(holder, "GO ON", Rect2((Wd - 300) / 2.0, 190, 300, 60), "go", u.act_cb("goon"), 44)
			K.tip(gb, u.tip_for("res:GOON"))
		_btns(holder, speed, true)
		return
	if q != null and q.t == "discard":
		K.lab(holder, "DROP ONE", Vector2(0, 18), Vector2(Wd, 50), "b", 44, K.YOU_T, 1)
		K.lab(holder, "a hand holds " + str(q.st.rules.handLimit) + " cards at the end of your turn", Vector2(0, 70), Vector2(Wd, 22), "r", 16, K.MUT, 1)
		_btns(holder, speed, true)
		return
	var who: String = "" if s.over != null else ("YOUR CARDS" if s.active == u.human else "HIS CARDS")
	K.lab(holder, who, Vector2(0, 18), Vector2(Wd, 50), "b", 44, K.YOU_T if s.active == u.human else K.HIM_T, 1)
	_btns(holder, speed, true)
