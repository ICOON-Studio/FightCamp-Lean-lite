extends RefCounted
## FIGHT4 rules (GODOTFIGHT1A, S596): the open exchange of proto/twohands/core/fight4_rules.mjs in GDScript.
## Phases: 'lead' -> set_lead(plan) -> 'answer' -> set_answer(ans) -> [ 'react' -> react(choice) ] -> 'lead' ...
## [ 'corner' -> set_corner(k, pick) ] until G.over. Same seed -> the same log as the JS, line for line
## (tests/fight4_rules_match_test.gd). Readers and legality live in F4Core, the end of an exchange in F4Finish.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Fin := preload("res://scripts/rules/fight4/F4Finish.gd")
const Fe := preload("res://scripts/rules/fight4/F4Feint.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")
const Ca := preload("res://scripts/rules/fight4/F4Cause.gd")   # NARRATE7: the cause record


## deck (KICKFIGHT1): null / "boxing", "kickboxing", or [deck0, deck1]; null takes F4Kick.deck_pick (DECKS > PLAY's deck)
static func new_game(a, b, seed = 1, tune_over: Dictionary = {}, deck = null) -> Dictionary:
	return C.new_game(a, b, seed, tune_over, deck if deck != null else KB.deck_pick)


static func set_corner(G: Dictionary, k: int, pick: String) -> Dictionary:
	return Fin.set_corner(G, k, pick)


# ---- THE LEADER: steps, then up to comboMax different punches that reach from there ----
static func set_lead(G: Dictionary, plan: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	if not C.plan_legal(G, plan):
		push_error("illegal plan " + JSON.stringify(plan))
		return G
	var k: int = G.lead
	var f: Dictionary = G.f[k]
	var o: Dictionary = G.f[1 - k]
	G.d0 = C.dist(G)   # CARDS2: the distance the exchange starts at (genPush)
	var mv: Array = C.mv_of(plan)
	var combo: Array = plan.combo.duplicate()
	var feint: bool = bool(plan.get("feint", 0))
	var fi: int = C.fi_of(plan)
	G.cur = {"k": k, "step": mv[0][0] if mv[0].size() else "none", "mv": mv, "mvDone": 1, "guard": 1 if plan.get("guard", 0) else 0, "combo": combo, "i": 0, "ans": null,
		"thrown": [], "landed": [0, 0], "lastCrit": -1, "stopped": 0, "blocked": 0, "dmgX": [0, 0], "win": 0, "ended": "", "tradeDone": 0, "tradeLate": 0, "clinchDone": 0,
		"heavyMiss": 0, "countered": 0, "jabLead": 0, "tradeLanded": 0, "kd": -1, "broke": 0, "madeHurt": 0, "justHurt": 0, "lastLead": "", "prevJab": [0, 0], "bodyHit": [0, 0], "ev": []}
	if feint:
		G.cur.feint = 1
		G.cur.fi = fi
	for st in mv[0]:
		f.st -= 1
		C.move(G, k, st)
		C.stat(G, "mv_pre")
		var what: String = "steps in" if st == "in" else ("steps back" if st == "back" else "circles out: " + o.n + " has the ropes behind him")
		C.say(G, f.n + " " + what + " - " + D.RANGE_N[C.dist(G)], {"step": st, "k": k, "note": 1})
	if combo.is_empty():
		if mv[0].is_empty():
			f.st = min(f.stMax, f.st + T.breathe)
			C.say(G, f.n + " takes a breath (+" + D.num(T.breathe) + " stamina)", {"note": 1})
			C.stat(G, "breath")
		return Fin.finish(G)
	if G.cur.guard:
		f.st -= T.guardCost
		C.stat(G, "guardL")
	if T.feint and combo.size() > 1:
		var h: Dictionary = {} if G.sim else G.hab[k]   # a look-ahead copy shares G.hab - only real plays are counted
		h.leads2 = h.get("leads2", 0) + 1
		if feint:
			if not fi:   # a later fake is paid when it is shown (FEINTANY1)
				f.st -= C.feint_price(T, combo[0])
			f.feintR = f.get("feintR", 0) + 1
			h.feints = h.get("feints", 0) + 1
			h["fs%d" % fi] = h.get("fs%d" % fi, 0) + 1
			C.stat(G, "feint")
			C.stat(G, "feint_s%d" % (fi + 1))
			if combo.size() == 3:
				C.stat(G, "feint3_s%d" % (fi + 1))
			if combo.size() > T.comboMax:
				C.stat(G, "feintX_s%d" % (fi + 1))
	var more: String = (" and " + D.num(combo.size() - 1) + " more") if combo.size() > 1 else ""
	C.say(G, f.n + " leads: " + ((("a Kick (high)" if KB.kick_high(combo[0]) else "a Kick (low)") if T.kickHeight else "a Kick") if G.get("kb", 0) and T.kickHide and KB.is_kick(combo[0]) else D.CARDS[combo[0]].n) + more + (", his guard up" if G.cur.guard else ""), ({"combo": combo.duplicate(), "fk": 1, "fi": fi, "lk": k} if feint and T.feintAny else {"combo": combo.duplicate(), "fk": 1 if feint else 0, "lk": k}))
	G.phase = "answer"
	return G


# ---- THE ANSWER: he sees the first punch and how many follow ----
static func set_answer(G: Dictionary, ans: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var f: Dictionary = G.f[o]
	var a = C.find_same(C.answers(G), ans) if G.phase == "answer" else null
	if a == null:
		push_error("illegal answer " + JSON.stringify(ans))
		return G
	f.st -= a.cost
	cur.ans = a.duplicate()
	var key: String = C.ans_key(a)
	cur.ans0 = key
	if not G.sim:
		var h: Dictionary = G.hab[o]
		h.ans[key] = h.ans.get(key, 0) + 1
		h.n += 1
		var sk: String = "feint:feint" if T.feintSee and cur.get("feint", 0) else C.seen_key(cur.combo[0])
		if not h.see.has(sk):
			h.see[sk] = {}
		h.see[sk][key] = h.see[sk].get(key, 0) + 1
		C.stat(G, "ans_" + a.t)
	if a.t == "back":
		var p = C.back_p(T, f)
		var r: int = C.roll(G)
		if r <= p:
			C.move(G, o, "back")
			C.say(G, f.n + " steps back (rolled " + D.num(r) + " under " + D.num(p) + "%) - " + D.RANGE_N[C.dist(G)], {"step": "back", "k": o, "note": 1})
		else:
			cur.ans = {"t": "none", "failed": "back"}
			C.say(G, f.n + " is caught stepping back (rolled " + D.num(r) + " over " + D.num(p) + "%)", {"note": 1})
	elif a.t == "in":   # KICKFIGHT1: step in under a kick
		var p2 = C.in_p(G, f)   # KICKFIGHT2 kickIn
		var r2: int = C.roll(G)
		if r2 <= p2:
			C.move(G, o, "in")
			C.say(G, f.n + " steps in (rolled " + D.num(r2) + " under " + D.num(p2) + "%) - " + D.RANGE_N[C.dist(G)], {"step": "in", "k": o, "note": 1})
		else:
			cur.ans = {"t": "none", "failed": "in"}
			C.say(G, f.n + " is caught stepping in (rolled " + D.num(r2) + " over " + D.num(p2) + "%)", {"note": 1})
	else:
		var said: String
		if a.t == "block":
			said = "Block " + ("high" if a.zone == "head" else "low")
		elif a.t == "trade":
			said = "Trade, " + D.CARDS[a.id].n
		elif a.t == "none":
			said = "takes it"
		else:
			said = a.t.substr(0, 1).to_upper() + a.t.substr(1)
		C.say(G, f.n + " answers: " + said, {"note": 1, "k": o})
	G.phase = "run"
	return advance(G)


static func _knockdown(G: Dictionary, k: int, note: String = "") -> void:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var o: Dictionary = G.f[1 - k]
	var cur: Dictionary = G.cur
	G.kds[k] += 1
	G.kdR[k] += 1
	o.covered = 1
	cur.kd = k
	cur.ended = "kd"
	C.stat(G, "kd")
	Ca.ev(G, {"t": "kd", "k": k})
	C.say(G, "KNOCKDOWN: a crit on a hurt head - " + o.n + " is down" + note, {"kd": 1, "k": k})
	if G.kds[k] >= T.kdWin:
		G.over = true
		G.winner = k
		G.how = D.num(T.kdWin) + " knockdowns"
		C.say(G, f.n + " wins by " + G.how, {"end": 1})


## one punch, dice in view
static func punch(G: Dictionary, k: int, id: String, ctx: Dictionary = {}) -> String:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var o: Dictionary = G.f[1 - k]
	var c: Dictionary = D.CARDS[id]
	var cur: Dictionary = G.cur
	var me: String = "L" if k == cur.k else "D"
	var cx: Dictionary = ctx.duplicate()
	if k != cur.k and cur.guard and not ctx.get("counter", 0) and not ctx.get("def", null):
		cx.def = {"t": "cover", "lead": 1}   # the leader's guard meets a trade or a fire-back, not a counter
	cx.prevJab = cur.prevJab[k]
	cx.bodyHit = cur.bodyHit[k]
	var fx0 = null if G.sim else {"st": f.st, "ost": o.st, "broken": o.broken}   # NARRATE7: the state its dice are rolled in
	var od: Dictionary = C.odds(G, k, id, cx)
	if not ctx.get("paid", 0):
		f.st = max(0, f.st - c.cost - (T.pressCost if ctx.get("press", 0) else 0))
	cur.prevJab[k] = 0
	cur.justHurt = 0
	C.stat(G, "thrown" + me)
	f.thrownN = f.get("thrownN", 0) + 1; KB.note_kick(G, k, id)   # KICKFIGHT2: his kicks by range, for the answer panel
	var res: String
	var note: String = ""
	var dealt = 0
	if not od.reach:
		res = "short"
	elif od.get("jam", 0):   # KICKFIGHT1: no dice - a kick inside its range is smothered
		res = "jammed"
		note = "too close for the kick"
	else:
		var r: int = C.roll(G) if od.stop else 0
		if od.stop and r <= od.stop:
			res = od.how
			note = "his " + KB.stop_word(res, c, id) + " " + D.num(od.stop) + "%: rolled " + D.num(r)
		else:
			var pre: String = ("his " + KB.stop_word(od.how, c, id) + " " + D.num(od.stop) + "%: rolled " + D.num(r) + ", it comes through; ") if od.stop else ""
			r = C.roll(G)
			res = "crit" if r <= od.crit else ("hit" if r <= od.hit else "miss")
			if res == "crit":
				var parts: Array = []
				for p in od.parts.crit:
					parts.append(("+" if p[1] > 0 else "") + D.num(p[1]) + " " + p[0])
				note = pre + "rolled " + D.num(r) + " under crit " + D.num(od.crit) + "% (" + ", ".join(parts) + ")"
			else:
				note = pre + "rolled " + D.num(r) + " " + ("under" if res == "hit" else "over") + " " + D.num(od.hit) + "%"
	C.stat(G, res + me)
	if res == "checked":
		note += KB.on_checked(G, f)
	if res == "blocked" or res == "checked":
		o.gm -= D.CHIP[c.w]
		f.st = max(0, f.st - T.blockTax)
		if c.w >= 2 and T.blockPay:
			o.st = max(0, o.st - T.blockPay)
		if k == cur.k:
			cur.stopped += 1
			cur.blocked += 1
		else:
			C.stat(G, "guardStop")
		if o.gm <= 0:
			o.gm = 0
			o.broken = 1 + T.breakStay
			if k == cur.k:
				cur.broke = 1
			note += " - HIS GUARD BREAKS"
			if fx0 != null: fx0.gb = 1
			C.stat(G, "breaks")
	elif res == "slipped" or res == "jammed":
		cur.stopped += 1
	elif res == "hit" or res == "crit":
		var dmg = od.critDmg if res == "crit" else od.dmg
		var was: bool = KB.hurt_z(T, o, c.zone)
		if c.zone == "legs":
			o.lowN = o.get("lowN", 0) + 1
		o[c.zone] -= dmg
		dealt = dmg
		f.dealt += dmg
		if T.stCap and c.zone == "body" and dealt:   # body damage lowers his stamina ceiling for the rest of the bout
			o.stMax = max(o.stMax0 * 0.5, o.stMax - T.stCap * dealt)
			if o.st > o.stMax:
				o.st = o.stMax
		var pt = (c.w + (1 if res == "crit" else 0)) if T.judge > 1 else (((2 if res == "crit" else 1)) if T.judge else dmg)
		G.roundDealt[k] += pt
		G.pts[k] += pt
		if T.genTie:   # CARDS2: effective aggression - landing while leading, more with him on the ropes
			var ag: int = (T.aggrLead if k == cur.k else 0) + (T.aggrRopes if C.on_ropes(G, 1 - k) else 0)
			if ag:
				f.aggR = f.get("aggR", 0) + ag
		if c.get("kb", 0) and c.get("push", 0) and T.teepNoLead and k == cur.k and (C.dist(G) != 2 or (bool(T.teepLead) and C.on_ropes(G, 1 - k))):   # KICKFIGHT2 teepLead: only a teep that pushes keeps the lead
			cur.teepLanded = 1   # KICKFIGHT1: a teep that does not push keeps no lead
		else:
			cur.landed[k] += 1
		var dx: Array = cur.dmgX.duplicate()   # FIGHT4FIX1: a new array - the look-ahead copies cur shallowly
		dx[k] += dmg
		cur.dmgX = dx
		if not G.sim:
			var rl: Array = []
			for i in [0, 1]:
				var row: Array = G.rl[i].duplicate()
				if i == k:
					row.append(id + ("!" if res == "crit" else ""))
				rl.append(row)
			G.rl = rl
		C.stat(G, "dmg_" + c.zone, dmg)
		note += " - " + D.num(dmg) + " to the " + c.zone + ((" (he moved into it: +" + D.num(T.wrongDmg) + ")") if od.wrong else "")
		if c.get("jab", 0):
			cur.prevJab[k] = 1
		if c.zone == "body":
			cur.bodyHit[k] = 1
		var now_hurt: bool = KB.hurt_z(T, o, c.zone)
		if not was and now_hurt:
			if k == cur.k:
				cur.madeHurt = 1
				cur.justHurt = 1
			note += " - " + o.n + "'s " + c.zone + " is HURT"
			if fx0 != null: fx0.hu = 1
		f.landedN = f.get("landedN", 0) + 1
		if res == "crit":
			cur.lastCrit = k
			f.crits = f.get("crits", 0) + 1
		var dr = KB.drain_of(T, f, c, res)
		if dr > 0:
			var st_was = o.st
			o.st = max(0, o.st - dr)
			C.stat(G, "drain", st_was - o.st)
			note += " - it takes " + D.num(dr) + " stamina"
		if c.get("push", 0) and (not c.get("kb", 0) or C.dist(G) == 2) and not C.on_ropes(G, 1 - k) and C.dist(G) < 4:
			C.move(G, 1 - k, "back")
			note += " - pushed back to " + D.RANGE_N[C.dist(G)]
	elif c.w == 3 and k == cur.k:
		cur.heavyMiss = 1
	if res == "slipped" and c.w == 3:
		cur.heavyMiss = 1
	var fc = Ca.punch_fact(G, k, id, c, od, cx.get("def", null), ctx, res, fx0, dealt)
	C.say(G, f.n + "'s " + c.n + ": " + ("FALLS SHORT" if res == "short" else res.to_upper()) + ((" (" + note + ")") if note else ""), Ca.meta({"p": 1, "k": k, "id": id, "res": res, "dmg": dealt}, fc))
	cur.thrown.append({"k": k, "id": id, "res": res, "how": "counter"} if ctx.get("counter", 0) else {"k": k, "id": id, "res": res})
	if k == cur.k:
		cur.lastLead = res
	if res == "checked" and f.legs <= 0 and not G.over:
		G.over = true
		G.winner = 1 - k
		G.how = "the legs (he cannot stand)"
		cur.ended = "ko"
		C.say(G, o.n + " wins by " + G.how, {"end": 1})
	if res == "hit" or res == "crit":
		if o.head <= 0 or o.body <= 0 or (o.get("legsMax", 0) and o.legs <= 0):
			G.over = true
			G.winner = k
			G.how = "knockout" if o.head <= 0 else ("body shot" if o.body <= 0 else "the legs (he cannot stand)")
			cur.ended = "ko"
			C.say(G, f.n + " wins by " + G.how, {"end": 1})
		elif res == "crit" and c.zone == "head" and C.hurt_head(T, o) and (T.kdLight or c.w > 1):
			var hold = T.kdChin * o.a.chin
			var r2: int = C.roll(G) if hold else 101
			if r2 <= hold:
				C.stat(G, "chinHeld")
				C.say(G, o.n + " is rocked but his chin holds (rolled " + D.num(r2) + " under " + D.num(hold) + "%)", {"note": 1})
			else:
				_knockdown(G, k, (" (his chin " + D.num(hold) + "%: rolled " + D.num(r2) + ")") if hold else "")
	return res


static func _try_clinch(G: Dictionary) -> void:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var f: Dictionary = G.f[o]
	var r: int = C.roll(G)
	cur.clinchDone = 1
	if T.feintRefund and cur.get("feint", 0) and not cur.get("feintDone", 0):   # FEINT2: the hold swallowed the feint
		var L: Dictionary = G.f[cur.k]
		if not cur.get("fi", 0):
			L.st = min(L.stMax, L.st + C.feint_price(T, cur.combo[0]))
		L.feintR = max(0, L.get("feintR", 0) - 1)
		cur.feint = 0
	var cp = C.clinch_p(T, f)
	Ca.ev(G, {"t": "tie", "w": o, "held": 1 if r <= cp else 0})
	if r <= cp:
		cur.ended = "clinch"
		f.clR += 1
		if T.clinchHead:
			f.head = min(f.headMax, f.head + T.clinchHead)
		for i in [0, 1]:   # clinchNoBack 2: only the man who clinched gets the stamina
			var x: Dictionary = G.f[i]
			if not (T.clinchNoBack == 1 and i == o) and not (T.clinchNoBack == 2 and i != o):
				x.st = min(x.stMax, x.st + T.clinchBack)
		while C.dist(G) < 2:
			if not C.on_ropes(G, cur.k):
				C.move(G, cur.k, "back")
			else:
				C.move(G, o, "back")
		C.stat(G, "clinch")
		C.say(G, f.n + " ties him up (rolled " + D.num(r) + " under " + D.num(cp) + "%): the referee breaks them at Mid", {"clinch": 1, "k": o, "note": 1})
		if T.holdWarn:
			if f.clR >= T.holdWarn:
				if not G.get("dedR", null):
					G.dedR = [0, 0]
				G.dedR[o] += 1
				if not G.get("dedT", null):
					G.dedT = [0, 0]
				G.dedT[o] += 1
				C.stat(G, "holdPoint")
				C.say(G, "the referee takes a point from " + f.n + " for holding", {"note": 1, "k": o, "warn": 2})
			elif f.clR == T.holdWarn - 1:
				C.say(G, "the referee warns " + f.n + " for holding", {"note": 1, "k": o, "warn": 1})
	else:
		cur.ans = {"t": "none", "failed": "clinch"}
		C.say(G, f.n + " cannot tie him up (rolled " + D.num(r) + " over " + D.num(cp) + "%)", {"note": 1})


static func _trade_punch(G: Dictionary) -> void:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var a: Dictionary = cur.ans
	cur.tradeDone = 1
	var res: String = punch(G, o, a.id, {"paid": 1})
	if (res == "hit" or res == "crit") and not G.over and not cur.ended:
		cur.tradeLanded = 1
		if cur.i < cur.combo.size():
			C.say(G, "it stops " + G.f[cur.k].n + "'s combination", {"note": 1})
		cur.ended = "stopped"
		if D.CARDS[a.id].get("jab", 0) and G.f[o].style == "out" and T.jabLead:
			cur.jabLead = 1


static func advance(G: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var k: int = cur.k
	var o: int = 1 - k
	while not G.over and not cur.ended:
		var a: Dictionary = cur.ans
		if a.t == "trade" and not cur.tradeDone and cur.i >= 1:
			var nxt = cur.combo[cur.i] if cur.i < cur.combo.size() else null
			if nxt == null or cur.tradeLate or D.CARDS[a.id].w <= D.CARDS[nxt].w:
				_trade_punch(G)
				continue
			cur.tradeLate = 1
		if a.t == "clinch" and not cur.clinchDone and (cur.i >= 1 or C.dist(G) <= 1):
			_try_clinch(G)
			continue
		if cur.i >= cur.combo.size():
			break
		while cur.mvDone <= cur.i:
			for st in cur.mv[cur.mvDone]:
				C.mid_move(G, k, st, "mv_mid")
			cur.mvDone += 1
		if cur.get("feint", 0) and not cur.get("feintDone", 0) and cur.i == int(cur.get("fi", 0)):   # FEINTANY1: the moves before the faked card come first
			Fe.beat(G)
			if G.phase == "react":
				return G
			continue
		var id: String = cur.combo[cur.i]
		if D.CARDS[id].cost > G.f[k].st:
			Ca.ev(G, {"t": "cut", "k": k})
			C.say(G, G.f[k].n + " is too tired to go on", {"note": 1})
			break
		cur.i += 1
		var res: String = punch(G, k, id, {"def": a, "first": cur.i == 1})
		if G.over or cur.ended or cur.win:
			continue
		var more: bool = cur.i < cur.combo.size()
		var fo: Dictionary = G.f[o]
		if (res == "slipped" and D.CARDS[id].w >= T.counterMinW) or (res == "jammed" and T.jamCounter) or (T.backCounter and res == "short" and cur.ans and cur.ans.t == "back"):
			var sh: bool = res == "short"
			var cap = min(T.counterW, T.backCounter) if sh else (min(T.counterW, T.jamCounterW) if res == "jammed" and T.jamCounterW else T.counterW)   # KICKFIGHT2: a jammed kick's counter is light
			var opts: Array = []
			for x in C.payable(G, o):
				if D.CARDS[x].w <= cap and not (T.noKickSlipCounter and KB.is_kick(x)):
					opts.append({"t": "counter", "id": x, "short": 1} if sh else {"t": "counter", "id": x})
			if T.slipEnd and not sh:
				cur.slipEnded = 1
			if opts.size():
				opts.append({"t": "stay"})
				return C.open_window(G, o, "counter", opts)
			if cur.get("slipEnded", 0):
				cur.ended = "slip"
				if more:
					C.say(G, fo.n + " made him miss: the combination is over", {"note": 1})
		else:
			var hw: bool
			if T.hurtWin:
				hw = (res == "hit" or res == "crit") and D.CARDS[id].w >= 2 and (C.hurt_head(T, fo) if D.CARDS[id].zone == "head" else C.hurt_body(T, fo))
			else:
				hw = res == "crit" or bool(cur.justHurt)
			if hw and more:
				var opts2: Array = []
				if fo.st >= 1 and not fo.broken and fo.gm > 0 and a.t != "cover":
					opts2.append({"t": "cover"})
				if C.dist(G) <= 2 and fo.st >= T.clinchCost and a.t != "clinch":
					opts2.append({"t": "clinch"})
				if a.t != "trade":
					for x in C.payable(G, o).slice(0, 3):
						opts2.append({"t": "fire", "id": x})
				if opts2.size():
					opts2.append({"t": "keep"})
					return C.open_window(G, o, "hurt", opts2)
	if not G.over and not cur.ended and not cur.win and cur.combo.size() and (cur.broke or cur.madeHurt or cur.lastLead == "crit"):
		var opts3: Array = []
		for x in C.payable(G, k, T.pressCost):
			opts3.append({"t": "press", "id": x})
		if opts3.size():
			opts3.append({"t": "bank"})
			return C.open_window(G, k, "press", opts3)
	return Fin.finish(G)


static func react(G: Dictionary, ch: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var w = G.win
	var c = C.find_same(w.opts, ch) if w and G.phase == "react" else null
	if c == null:
		push_error("illegal reaction " + JSON.stringify(ch))
		return G
	var cur: Dictionary = G.cur
	var who: int = w.who
	var f: Dictionary = G.f[who]
	G.win = null
	G.phase = "run"
	if not G.sim:
		C.stat(G, "re_" + c.t)
	if c.t == "counter":
		G.f[cur.k].ctrR = G.f[cur.k].get("ctrR", 0) + 1
		C.say(G, f.n + " counters", {"note": 1, "k": who})
		punch(G, who, c.id, {} if c.get("short", 0) and not T.backCrit else {"counter": 1})
		cur.countered = 1
		if not cur.ended:
			cur.ended = "counter"
	elif c.t == "cover":
		f.st -= 1
		cur.ans = {"t": "cover"}
		C.say(G, f.n + " covers up", {"note": 1, "k": who})
	elif c.t == "clinch":
		f.st -= T.clinchCost
		cur.ans = {"t": "clinch"}
		_try_clinch(G)
	elif c.t == "fire":
		f.st -= D.CARDS[c.id].cost
		cur.ans = {"t": "trade", "id": c.id}
		cur.tradeDone = 0
		cur.tradeLate = 0
		C.say(G, f.n + " fires back", {"note": 1, "k": who})
	elif c.t == "press":
		C.say(G, f.n + " presses", {"note": 1, "k": who})
		punch(G, who, c.id, {"press": 1})
		if not cur.ended:
			cur.ended = "press"
	elif c.t == "bank":
		f.st = min(f.stMax, f.st + T.bank)
		cur.ended = "bank"
	if cur.get("slipEnded", 0) and not cur.ended:   # slipEnd: he chose not to counter - it is over all the same
		cur.ended = "slip"
		if cur.i < cur.combo.size():
			C.say(G, f.n + " made him miss: the combination is over", {"note": 1})
	return advance(G)
