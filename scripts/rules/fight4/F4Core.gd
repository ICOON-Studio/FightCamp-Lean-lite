extends RefCounted
## FIGHT4 core (GODOTFIGHT1A, S596): port of proto/twohands/core/fight4_rules.mjs - the game state, the numbers on a
## card (odds), what is legal (planLegal, answers), the log (say), the dice (roll), steps, and the corner.
## G is a Dictionary with the JS fields (a shallow duplicate is the JS {...G} the look-ahead needs); G.T is this
## game's TUNE. JS names are kept in snake_case: rngOf -> rng_of, planLegal -> plan_legal, ...

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const K := preload("res://scripts/rules/fight4/F4Kick.gd")
const P := preload("res://scripts/rules/fight4/F4Pure.gd")
const L := preload("res://scripts/rules/fight4/F4Legal.gd")   # KICKUI1: plan_why = THE legality, "" or the one plain reason (JS planWhy)   # NIGHTRED598: pure card / answer helpers (500-line rule)


# ---- the state ----
static func start_x(G: Dictionary) -> Array:
	return [D.START_X[0], D.START_X[0] + G.T.startD]


static func mk_f(T: Dictionary, id, deck: String = "boxing", kb: bool = false) -> Dictionary:
	var P: Dictionary = D.POOL[id] if typeof(id) == TYPE_STRING else id
	var a: Dictionary = P.a
	var fid: String = id if typeof(id) == TYPE_STRING else str(P.get("id", "you"))
	var hm = 30 + 2 * a.chin + T.hp
	var bm = 20 + 2 * a.body + T.bp
	var sm = T.st0 + T.stCardio * a.cardio
	var lst: Array = D.BASICS.duplicate()
	lst.append_array(P.cards if P.has("cards") else D.STYLES[P.style])
	if T.outBody and P.style == "out" and not P.has("cards"):
		lst.append("bcross")
	if deck == "kickboxing":
		lst.append_array(D.KICKS)
	var f: Dictionary = {"id": fid, "n": P.n, "style": P.style, "a": a, "head": hm, "headMax": hm, "body": bm, "bodyMax": bm, "st": sm, "stMax": sm, "stMax0": sm,
		"gm": T.gmax, "broken": 0, "covered": 0, "list": lst, "dealt": 0, "clR": 0, "leadStreak": 0}
	if kb:
		f.merge(K.kb_fields(T, a, deck))   # KICKFIGHT1: a kickboxing bout - legs bar, kicking skill
	return f


static func new_hab() -> Dictionary:
	return {"ans": {}, "n": 0, "follow": {}, "count": {}, "see": {}}


## newGame(a, b, seed); tune_over: this game's TUNE changes (the page's ?tune=)
## deck (KICKFIGHT1): null / "boxing" (today), "kickboxing", or one for each man ["boxing", "kickboxing"]
static func new_game(a, b, seed = 1, tune_over: Dictionary = {}, deck = null) -> Dictionary:
	var T: Dictionary = D.TUNE.duplicate()
	for key in tune_over:
		T[key] = tune_over[key]
	var kb: bool = K.deck_of(deck, 0) == "kickboxing" or K.deck_of(deck, 1) == "kickboxing"
	var r = D.rng_of(seed)
	var f: Array = [mk_f(T, a, K.deck_of(deck, 0), kb), mk_f(T, b, K.deck_of(deck, 1), kb)]
	var s0 = f[0].a.speed * 100 + f[0].a.timing
	var s1 = f[1].a.speed * 100 + f[1].a.timing
	var lead: int = 0
	if s0 == s1:
		lead = 0 if r.next() < 0.5 else 1
	else:
		lead = 0 if s0 > s1 else 1
	var G: Dictionary = {"T": T, "r": r, "f": f, "x": [], "round": 1, "ex": 0, "score": [0, 0], "kds": [0, 0], "kdR": [0, 0], "roundDealt": [0, 0], "pts": [0, 0],
		"rl": [[], []], "rlPrev": [[], []], "log": [], "stats": {}, "hab": [new_hab(), new_hab()],
		"over": false, "winner": -1, "how": "", "rolls": 0, "newEx": 1, "phase": "lead", "lead": lead, "cur": null, "win": null, "sim": 0}
	if kb:
		G.kb = 1
	G.x = start_x(G)
	return G


# ---- small readers ----
static func dist(G: Dictionary) -> int:
	return G.x[1] - G.x[0]


static func on_ropes(G: Dictionary, k: int) -> bool:
	return G.x[0] == 0 if k == 0 else G.x[1] == D.RING - 1


static func hurt_head(T: Dictionary, f: Dictionary) -> bool:
	return f.head <= f.headMax * T.hurt


static func hurt_body(T: Dictionary, f: Dictionary) -> bool:
	return f.body <= f.bodyMax * T.hurt


## FIGHT4FIX1: a tired man's hands drop - his block and slip are tiredDef worse (stamina at T.tired or under, as his hit).
static func tired_def(T: Dictionary, f: Dictionary):
	return T.tiredDef if T.tiredDef and f.st <= T.tired else 0


static func block_p(T: Dictionary, f: Dictionary):
	return D.clampv(T.block0 + T.blockD * f.a.defence - tired_def(T, f), 5, 95)


static func slip_p(T: Dictionary, f: Dictionary):
	var dull = T.slipDull * min(2, f.get("slipRun", 0)) if T.slipDull else 0
	return D.clampv(T.slip0 + T.slipD * f.a.defence - dull - tired_def(T, f), 5, 95)


## KICKFIGHT2 kickIn: the Step in answer's % - under a kick it is a kicking skill (checkD a point of kicking from kbKick)
static func in_p(G: Dictionary, f: Dictionary):
	var T: Dictionary = G.T
	if T.kickIn and G.get("kb", 0) and G.cur and K.is_kick(G.cur.combo[0]):
		return D.clampv(back_p(T, f) + T.checkD * (f.get("ks", T.kbKick) - T.kbKick), 5, 95)
	return back_p(T, f)


static func back_p(T: Dictionary, f: Dictionary):
	if f.get("legsMax", 0):   # KICKFIGHT1: hurt legs step slower (never under stepFloor)
		return D.clampv(T.back0 + T.backS * f.a.speed - (T.legStep if K.hurt_legs(T, f) else 0), T.stepFloor, 95)
	return D.clampv(T.back0 + T.backS * f.a.speed, 5, 95)


static func max_reach(c: Dictionary) -> int:
	return P.max_reach(c)


static func reaches(f: Dictionary, c: Dictionary, d: int) -> bool:
	return c.reach.has(d) or (bool(f.a.get("reach", 0)) and c.line == "straight" and d == max_reach(c) + 1)


static func full_reach(f: Dictionary, c: Dictionary) -> int:
	return max_reach(c) + (1 if f.a.get("reach", 0) and c.line == "straight" else 0)


static func dmg_of(f: Dictionary, c: Dictionary) -> int:
	return c.dmg + max(0, int(floor(float((f.a.power - 4) * c.w) / 4.0)))


static func clinch_p(T: Dictionary, f: Dictionary, G = null):   # LOCK1AP: G for clinchUp (the shown first card); F4Pure
	return P.clinch_p(T, f, G)


## FEINTANY1: the faked card's index, -1 = no feint
static func fi_of(plan: Dictionary) -> int:
	return int(plan.get("fi", 0)) if plan.get("feint", 0) else -1


static func feint_price(T: Dictionary, id: String):
	return int(ceil(D.CARDS[id].cost / 2.0)) if T.feintHalf else T.feintCost


static func seen_key(id: String) -> String:
	return P.seen_key(id)


static func slip_cost(T: Dictionary, f: Dictionary):
	return 1 + (min(2, f.get("slipRun", 0) * T.slipTire) if T.slipTire else 0)


static func ans_key(a: Dictionary) -> String:
	return P.ans_key(a)


# ---- the log, the stats, the dice ----
static func say(G: Dictionary, t: String, meta: Dictionary = {}) -> void:
	if G.sim:
		return
	var s: Array = []
	for f in G.f:
		s.append([f.head, f.body, f.st, f.gm, f.legs] if f.get("legsMax", 0) else [f.head, f.body, f.st, f.gm])
	var e: Dictionary = {"r": G.round, "x": G.ex + 1, "t": t, "d": dist(G), "s": s,
		"v": {"lead": G.lead, "score": G.score.duplicate(), "rd": G.roundDealt.duplicate(), "kds": G.kds.duplicate()}}
	for key in meta:
		e[key] = meta[key]
	if G.newEx:
		e.start = 1
		G.newEx = 0
	G.log.append(e)


static func stat(G: Dictionary, key: String, n = 1) -> void:
	if not G.sim:
		G.stats[key] = G.stats.get(key, 0) + n


## the one-roll test: roll number flipAt is forced to flipTo, and with flipSeed everything after it is dealt afresh
static func roll(G: Dictionary) -> int:
	G.rolls += 1
	if G.get("flipAt", 0) == G.rolls:
		if G.get("flipSeed", 0):
			G.r = D.rng_of(G.flipSeed)
		return G.flipTo
	return int(floor(G.r.next() * 100)) + 1


static func move(G: Dictionary, k: int, step: String) -> void:
	var s: int = 1 if k == 0 else -1
	if step == "in":
		G.x[k] += s
	elif step == "back":
		G.x[k] -= s
	elif step == "circle":
		var d: int = dist(G)
		G.x = [D.RING - 1 - d, D.RING - 1] if k == 0 else [0, d]
		G.turned = G.get("turned", 0) + 1


## a movement card inside or after the combination: made if he can still pay for it and there is room
static func mid_move(G: Dictionary, k: int, st: String, key: String) -> void:
	var f: Dictionary = G.f[k]
	var d: int = dist(G)
	if f.st < 1 or (d <= 1 if st == "in" else (on_ropes(G, k) or d >= 4)):
		return
	f.st -= 1
	move(G, k, st)
	stat(G, key)
	say(G, f.n + " " + ("steps in" if st == "in" else "steps back") + " - " + D.RANGE_N[dist(G)], {"step": st, "k": k, "note": 1})


# ---- THE NUMBERS ON A CARD: attacker k throws id. ctx: def, counter, press, prevJab, bodyHit, first, d ----
static func _add(list: Array, label: String, v) -> void:
	if v:
		list.append([label, v])


static func odds(G: Dictionary, k: int, id: String, ctx: Dictionary = {}) -> Dictionary:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var o: Dictionary = G.f[1 - k]
	var c: Dictionary = D.CARDS[id]
	var a = ctx.get("def", null)
	var hp: Array = []
	var cp: Array = []
	var d: int = ctx.d if ctx.get("d", null) != null else dist(G)
	var cur = G.cur
	_add(hp, c.n, c.hit)
	_add(hp, "Speed", T.spdHit * (f.a.speed - o.a.speed))
	_add(hp, "tired", -T.tiredHit if f.st <= T.tired else 0)
	_add(hp, "smothered at Close", -T.smother if c.line == "straight" and d == 1 else 0)
	_add(hp, "his guard is up", -T.guardHit if T.guardHit and cur and cur.guard and k == cur.k else 0)
	if c.line == "kick":   # KICKFIGHT1
		_add(hp, "Kicking", T.kickSk * (f.ks - 5))
		_add(hp, "his legs are hurt", -T.legHit if K.hurt_legs(T, f) else 0)
		if id == "bodyk" and a and a.t == "block" and a.get("zone", "") == "head":
			_add(hp, "his hands are high", T.bodyKickHigh)
	var leg_w: bool = bool(f.get("legsMax", 0)) and c.w == 3 and c.line != "kick" and K.hurt_legs(T, f)   # KICKFIGHT2: hurt legs, no base for a heavy punch
	_add(hp, "his legs are gone", -T.legPunchHit if leg_w else 0)
	var red: bool = bool(T.redDmg or T.redHit) and f.style == "press" and hurt_head(T, f)
	_add(hp, "seeing red", -T.redHit if red else 0)
	_add(cp, c.n, c.crit)
	_add(cp, "Timing", T.timCrit * (f.a.timing - 5))
	_add(cp, "his Chin", -T.chinCrit * (o.a.chin - 5))
	_add(cp, "at full reach", T.sweet if c.line == "straight" and d == full_reach(f, c) else 0)
	_add(cp, "behind the jab", T.cJab if ctx.get("prevJab", 0) else 0)
	_add(cp, "after the body punch", T.cBody if ctx.get("bodyHit", 0) and c.zone == "head" else 0)
	_add(cp, "counter", T.cCounter + (T.cCounterTrait if f.style == "counter" else 0) if ctx.get("counter", 0) else 0)
	var hurt_o: bool = (hurt_head(T, o) and not o.covered) if c.zone == "head" else (K.hurt_legs(T, o) if c.zone == "legs" else hurt_body(T, o))
	_add(cp, "he is hurt", T.cHurt if hurt_o else 0)
	_add(cp, "he has no stamina", T.cGassed if o.st <= 0 else 0)
	_add(cp, "the ropes", T.cRopes if on_ropes(G, 1 - k) else 0)
	_add(cp, "fresh", T.fresh if T.fresh and f.st > (2.0 / 3.0) * f.stMax else 0)
	_add(cp, "the lead holds", T.leadCrit * f.leadStreak if T.leadCrit and f.leadStreak else 0)
	_add(cp, "he is punching", T.cTrade if a and a.t == "trade" else 0)
	_add(cp, "guard broken", T.cBroken if o.broken else 0)
	var wrong: bool = a != null and ((a.t == "slip" and c.line == "hook") or (a.t == "roll" and c.line == "straight") or (bool(T.inPrice) and a.get("failed", "") == "in" and c.line == "kick"))   # KICKFIGHT2 inPrice
	_add(cp, "body work", T.pBodyCrit if T.pBodyCrit and f.style == "press" and c.zone == "body" and not c.get("kb", 0) else 0)   # IRON1
	_add(cp, "he moved into it", T.cWrong if wrong else 0)
	_add(cp, "the press", T.cPress if ctx.get("press", 0) else 0)
	var plum: bool = id == "knee" and bool(T.kneeCrit or T.kneeDmg) and (on_ropes(G, 1 - k) or (a != null and a.get("failed", "") == "clinch"))   # KICKFIGHT2: the knee from the hold or on the ropes
	_add(cp, "the knee on the ropes" if on_ropes(G, 1 - k) else "the knee from the hold", T.kneeCrit if plum else 0)
	var cap_s = 0   # LOCK1A critCap (0): the situational crit bonuses add at most N (critCapBW 1: body work outside)
	for p in cp:
		cap_s += p[1] if T.critCap and p[1] > 0 and p[0] != c.n and p[0] != "Timing" and p[0] != "his Chin" and not (T.critCapBW and p[0] == "body work") else 0
	if T.critCap and cap_s > T.critCap:
		cp.append(["the cap", T.critCap - cap_s])
	var hs = 0
	for p in hp:
		hs += p[1]
	var cs = 0
	for p in cp:
		cs += p[1]
	var hit = D.clampv(hs, 5, 95)
	var jam: bool = c.line == "kick" and d < K.min_reach(c)   # KICKFIGHT1: a kick inside its range is jammed
	var crit = 0 if jam else D.clampv(cs, 0, min(60, hit))
	var dmg = (D.jround(dmg_of(f, c) * (1 + T.redDmg / 100.0)) if red and T.redDmg else dmg_of(f, c)) + (T.wrongDmg if wrong else 0) - (T.legPunchDmg if leg_w else 0) + (T.kneeDmg if plum else 0)
	var crit_dmg: int = D.jround(dmg * (D.CRIT_MUL[c.w] + 0.05 * (f.a.power - 5)))
	var stop = 0
	var how: String = ""
	if a and not o.broken and ((a.t == "block" and (K.kick_covered(id, a) if T.kickHeight and c.line == "kick" else (a.get("zone", "") == c.zone or (c.zone == "legs" and a.get("zone", "") == "body")))) or a.t == "cover"):
		stop = D.clampv((K.check_p(T, o) if c.zone == "legs" else block_p(T, o)) - (T.coverPen if a.t == "cover" else 0) - T.blockW * (c.w - 1) - (T.kickBlock + T.checkD * (T.kbKick - o.ks) if T.kickHeight and T.kickBlock and a.t == "block" and c.line == "kick" and c.zone != "legs" else 0) - (T.guardW * (c.w - 1) + T.guardFade * max(0, (cur.combo.size() if cur else 1) - 1) if a.get("lead", 0) else 0), 5, 95)
		how = "checked" if c.zone == "legs" else "blocked"
	elif a and ((a.t == "slip" and c.line == "straight") or (a.t == "roll" and (c.line == "hook" or id == "headk"))):
		var fp = cur.get("feintPen", 0) if cur and k == cur.k else 0
		stop = D.clampv(slip_p(T, o) + (T.rollKick if id == "headk" else 0) - T.slipSpd * (f.a.speed - o.a.speed) - (T.slipFirst if ctx.get("first", false) else 0) - (fp if fp else 0), 5, 95)
		how = "slipped"
	var od: Dictionary = {"hit": hit, "crit": crit, "dmg": dmg, "critDmg": crit_dmg, "stop": stop, "how": how, "wrong": wrong, "reach": reaches(f, c, d) or jam, "parts": {"hit": hp, "crit": cp}}
	if jam:
		od.jam = 1
	return od


# ---- cooldowns (COOLDOWN1) ----
static func cd_style(T: Dictionary, style: String, c: Dictionary, how) -> int:
	if style == "out":
		return -1 if c.line == "straight" and (T.cdStyle < 2 or c.w == 1) else 0
	if style == "press":
		return -1 if c.line != "straight" or c.zone == "body" else 0
	if style == "counter":
		return -9 if how == "counter" else 0
	return 0


static func cd_for(T: Dictionary, f: Dictionary, id: String, how) -> int:
	if not T.cd:
		return 0
	var c: Dictionary = D.CARDS[id]
	var base = [0, T.cdL, T.cdM, T.cdH][c.w]
	return max(0, base + (cd_style(T, f.style, c, how) if T.cdStyle and ["out", "press", "counter"].has(f.style) else 0))


static func cd_left(f: Dictionary, id: String):
	var cd = f.get("cd", null)
	if cd and cd.get(id, 0):
		return cd[id]
	return 0


# ---- the leader's options ----
static func steps_of(G: Dictionary, k: int = -1) -> Array:
	if k < 0:
		k = G.lead
	var d: int = dist(G)
	var s: Array = ["none"]
	if G.f[k].st >= 1:
		if d > 1:
			s.append("in")
		if not on_ropes(G, k) and d < 4:
			s.append("back")
		if on_ropes(G, k):
			s.append("circle")
	return s


static func punches_at(G: Dictionary, k: int, d: int) -> Array:
	var f: Dictionary = G.f[k]
	var out: Array = []
	for id in f.list:
		if reaches(f, D.CARDS[id], d) and not cd_left(f, id):
			out.append(id)
	return out


static func d_of(st: String) -> int:
	return -1 if st == "in" else (1 if st == "back" else 0)


## the moves before each punch, and after the last
static func mv_of(plan: Dictionary) -> Array:
	if plan.get("mv", null):
		var out: Array = []
		for x in plan.mv:
			out.append(x.duplicate())
		return out
	var st = plan.get("step", "none")
	var res: Array = [[st] if st and st != "none" else []]
	for _i in plan.combo:
		res.append([])
	return res


## the range punch j of the combination will be thrown from: where they stand now and the steps still to come before it
static func dist_at(G: Dictionary, j: int) -> int:
	var cur = G.cur
	var d: int = dist(G)
	if cur and cur.get("mv", null):
		var g: int = cur.mvDone
		while g <= j and g < cur.mv.size():
			for st in cur.mv[g]:
				d = D.clampv(d + d_of(st), 1, 4)
			g += 1
	return d


static func plan_legal(G: Dictionary, plan: Dictionary) -> bool:
	return plan_why(G, plan) == ""


static func plan_why(G: Dictionary, plan: Dictionary) -> String:
	var T: Dictionary = G.T
	var k: int = G.lead
	var f: Dictionary = G.f[k]
	if G.phase != "lead":
		return "not your lead"
	var c: Array = plan.combo
	var mv: Array = mv_of(plan)
	var nm: int = 0
	for x in mv:
		nm += x.size()
	var feint: bool = bool(plan.get("feint", 0))
	var fa: int = 1 if feint and T.feintAgain else 0
	var fi: int = fi_of(plan)
	var ff: int = 1 if feint and T.feintFree else 0   # FEINTANY2: the fake does not count against comboMax / seqMax
	var uniq: Dictionary = {}
	for i in c.size():
		if not (fa and i == fi):
			uniq[c[i]] = 1
	if mv.size() != c.size() + 1 or c.size() > T.comboMax + ff or uniq.size() != c.size() - fa:
		return L.count_why(T, mv.size() != c.size() + 1, c.size() > T.comboMax + ff)
	var g: int = 1 if plan.get("guard", 0) else 0
	if g and (not T.leadGuard or c.is_empty() or f.broken or f.gm <= 0 or (T.guardP and c.size() > T.guardP) or (T.guardLead and P.any_rear(c))):
		return L.guard_why(T, f, c)
	if feint and (not T.feint or c.size() < 2 or (T.feintCap and f.get("feintR", 0) >= T.feintCap) or (fi > 0 and not T.feintAny) or fi > c.size() - 2 or fi < 0):   # FEINTANY1: any card but the last
		return L.feint_why(T, f)
	if T.moves:
		if nm > T.moves or nm + c.size() - ff + g > T.seqMax:
			return L.moves_why(T, nm)
	elif nm > (1 if mv[0].size() else 0) or nm > 1:
		return L.moves_why(T, nm)
	if G.get("kb", 0) and not K.plan_ok(T, f, c, nm, fi if feint and T.kickHeight else -1):
		return L.KICK_END if not K.plan_ok(T, f, c, 0, fi if feint and T.kickHeight else -1) else "hurt legs: one move a lead"
	var d: int = dist(G)
	var room: int = G.x[0] if k == 0 else D.RING - 1 - G.x[1]
	var cost = nm + g * T.guardCost
	for i in range(c.size() + 1):
		var last: String = ""
		for st in mv[i]:
			if st == "in":
				if d <= 1 or last == "back":
					return L.step_why(st, room, last)
				d -= 1
				room += 1
			elif st == "back":
				if room <= 0 or d >= 4 or last == "in":
					return L.step_why(st, room, last)
				d += 1
				room -= 1
			elif st == "circle":
				if room > 0 or i > 0 or mv[0].size() > 1:
					return L.step_why(st, room, last)
				room = D.RING - 1 - d
			else:
				return L.step_why(st, room, last)
			last = st
		if i < c.size():
			if not f.list.has(c[i]) or cd_left(f, c[i]) or not reaches(f, D.CARDS[c[i]], d):
				return L.card_why(f, c[i], cd_left(f, c[i]), d)
			cost += feint_price(T, c[i]) if i == fi else D.CARDS[c[i]].cost
	return "" if cost <= f.st else "needs %s stamina, you have %s" % [D.num(cost), D.num(maxf(0, f.st))]


# ---- the defender's options ----
static func answers(G: Dictionary) -> Array:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var f: Dictionary = G.f[o]
	var d: int = dist(G)
	var A: Array = [{"t": "none", "cost": 0}]
	if f.st >= 1:
		if not f.broken and f.gm > 0:
			A.append({"t": "block", "zone": "head", "cost": 1})
			A.append({"t": "block", "zone": "body", "cost": 1})
		var sc = slip_cost(T, f)
		if f.st >= sc:
			A.append({"t": "slip", "cost": sc})
			A.append({"t": "roll", "cost": sc})
		if not on_ropes(G, o) and d < 4:
			A.append({"t": "back", "cost": 1})
		if G.get("kb", 0) and T.inAns and d > 1 and (K.is_kick(cur.combo[0]) or d > 2):
			A.append({"t": "in", "cost": 1})   # KICKFIGHT1: step in under a kick (jams it)
	var gx = P.gas_extra(T, G)   # LOCK1A gasOne / clinchRise (0 = as before)
	for id in punches_at(G, o, d):
		if D.CARDS[id].cost + gx <= f.st:
			A.append({"t": "trade", "id": id, "cost": D.CARDS[id].cost + gx})
	var cc = P.clinch_cost_of(T, f)
	if d <= 2 and f.st >= cc:
		A.append({"t": "clinch", "cost": cc})
	if T.cdAns and f.get("cdA", null):
		var out: Array = []
		for a in A:
			if a.t == "none" or a.t == "trade" or not f.cdA.get(ans_key(a), 0):
				out.append(a)
		return out
	return A


static func same(a: Dictionary, b: Dictionary) -> bool:
	return a.t == b.t and str(a.get("zone", "")) == str(b.get("zone", "")) and str(a.get("id", "")) == str(b.get("id", ""))


static func find_same(list: Array, x: Dictionary):
	return P.find_same(list, x)


## his punches that reach from here and he can pay for, best (damage x hit) first; a stable sort as in JS
static func payable(G: Dictionary, k: int, extra = 0) -> Array:
	var f: Dictionary = G.f[k]
	var P: Array = []
	for id in punches_at(G, k, dist(G)):
		if D.CARDS[id].cost + extra <= f.st and not (G.get("kb", 0) and K.is_kick(id) and K.kicked_already(G.T, G.cur, k)):
			P.append(id)
	return D.stable_sort(P, func(x, y): return dmg_of(f, D.CARDS[y]) * D.CARDS[y].hit - dmg_of(f, D.CARDS[x]) * D.CARDS[x].hit)


static func open_window(G: Dictionary, who: int, kind: String, opts: Array) -> Dictionary:
	G.cur.win = 1
	G.win = {"who": who, "kind": kind, "opts": opts}
	G.phase = "react"
	stat(G, "win_" + kind)
	return G
