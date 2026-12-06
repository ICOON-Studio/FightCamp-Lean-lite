extends RefCounted
## FIGHT4 end of an exchange and of a round (GODOTFIGHT1A, S596): finish() and setCorner() of
## proto/twohands/core/fight4_rules.mjs - who has the lead and why, the habits, the exit step, walk-through,
## cooldowns, stamina back, the round card, the judges, the corner between rounds.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const K := preload("res://scripts/rules/fight4/F4Corner.gd")
const Ca := preload("res://scripts/rules/fight4/F4Cause.gd")


## LOCK2 heavyStop: his heaviest punch(es) of a combination of mixed weights were all stopped
static func _heavy_stopped(cur: Dictionary, k: int) -> bool:
	var th: Array = cur.thrown.filter(func(t): return t.k == k and str(t.get("how", "")) != "counter")
	if th.size() < 2:
		return false
	var ws: Array = th.map(func(t): return int(D.CARDS[t.id].w))
	var mw: int = ws.max()
	if mw <= int(ws.min()):
		return false
	return th.filter(func(t): return int(D.CARDS[t.id].w) == mw).all(func(t): return t.res in ["blocked", "slipped", "checked", "jammed", "short"])


static func finish(G: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var k: int = cur.k
	var o: int = 1 - k
	var F: Array = G.f
	var was: int = G.lead
	var nl: int = k
	var why: String = "he keeps it"
	var n: int = cur.combo.size()
	var cz = null if G.sim else Ca.cause_of(G, cur)   # NARRATE7: what decided the exchange, before the stamina ticks
	if cur.get("feint", 0) and cur.get("fi", 0) and not cur.get("feintDone", 0):   # FEINTANY1: the exchange ended before his fake was shown - not paid, the once-a-round comes back
		G.f[k].feintR = max(0, G.f[k].get("feintR", 0) - 1)
	if cur.kd >= 0:
		nl = cur.kd
		why = "the knockdown"
	elif cur.lastCrit >= 0 and not (int(T.get("critKeep", 1)) == 0 and cur.lastCrit == k):   # LOCK2 critKeep 0: the leader's crit alone does not keep it
		nl = cur.lastCrit
		why = "the critical hit"
	elif cur.countered:
		if T.counterLead:
			nl = o
			why = "made him miss and countered"
	elif cur.get("slipEnded", 0):
		nl = o
		why = "he made him miss"
	elif cur.ended == "clinch":
		if T.clinchLead:
			var s0 = F[0].a.speed
			var s1 = F[1].a.speed
			nl = k if s0 == s1 else (0 if s0 > s1 else 1)
			why = "the faster man after the break"
	elif T.tradeLead and cur.landed[k] > 0 and cur.landed[o] > 0:   # FIGHT4FIX1: in a trade the harder punches take the lead
		var da = cur.dmgX[k]
		var db = cur.dmgX[o]
		nl = o if db > da else k
		why = "his trade landed harder" if db > da else ("his punches landed harder" if da > db else "level trade: he keeps it")
	elif T.breakLead and cur.broke:
		nl = k
		why = "he broke the guard"
	elif T.shortLead and n and cur.thrown.filter(func(x): return x.k == k).all(func(x): return x.res == "short"):
		nl = o
		why = "he hit air"
	elif cur.jabLead:
		nl = o
		why = "his jab won it"
	elif cur.heavyMiss and T.heavyMiss:
		nl = o
		why = "a missed heavy punch"
	elif T.get("heavyStop", 0) and cur.landed[k] > 0 and _heavy_stopped(cur, k):   # LOCK2
		nl = o
		why = "his heaviest punch was stopped"
	elif T.leadMore and n:
		var a = cur.landed[k]
		var b = cur.stopped + cur.landed[o] if T.leadMore > 1 else cur.landed[o]
		nl = k if a > b else o
		if a > b:
			why = "more of his punches landed than were stopped" if T.leadMore > 1 else "he landed more"
		elif a < b:
			why = "more were stopped than landed" if T.leadMore > 1 else "he landed more"
		elif not a and cur.thrown.any(func(x): return x.k == k) and cur.thrown.all(func(x): return x.k != k or x.res == "short"):   # LOCK2 critic A: only fell short
			why = "he hit air"
		else:
			why = "level: it changes hands"
	elif cur.landed[k] > 0:
		nl = k
		why = "a clean punch landed"
	elif cur.get("teepLanded", 0):   # KICKFIGHT1
		nl = o
		why = "a teep does not keep the lead"
	elif not n:
		nl = o
		why = "he threw nothing"
	elif T.blockKeep and not cur.landed[o] and cur.stopped > 0 and cur.blocked == cur.stopped:   # FIGHT4FIX1: a block alone does not take the lead
		why = "a block does not take the lead"
	elif cur.stopped > 0 or cur.landed[o] > 0:
		nl = o
		why = "every punch was stopped" if cur.stopped else "the trade landed"
	if T.get("leadCap", 0) and nl == k and F[k].get("ledRun", 0) + 1 >= T.leadCap and cur.kd != k and (T.get("leadCapK", 0) or cur.lastCrit != k):   # LOCK2 leadCap
		nl = o
		why = "he has led long enough"
	if not G.sim and n:
		var h: Dictionary = G.hab[k]
		var th: Array = []
		for t in cur.thrown:
			if t.k == k:
				th.append(t.id)
		h.count[n] = h.count.get(n, 0) + 1
		for i in th.size():
			var p: String = th[i - 1] if i else "^"
			if not h.follow.has(p):
				h.follow[p] = {}
			h.follow[p][th[i]] = h.follow[p].get(th[i], 0) + 1
	# the step after the last punch: lost when the combination was stopped, countered or tied up
	if n and cur.i >= n and cur.mvDone <= n and not G.over and (not cur.ended or cur.ended == "press" or cur.ended == "bank"):
		for st in cur.mv[n]:
			C.mid_move(G, k, st, "mv_exit")
		cur.mvDone = n + 1
	if T.landBack and cur.landed[0] != cur.landed[1] and not G.over:
		var w: Dictionary = F[0 if cur.landed[0] > cur.landed[1] else 1]
		w.st = min(w.stMax, w.st + T.landBack)
	if T.walkThrough and F[o].style == "press" and ((cur.blocked >= n) if T.walkThrough > 1 else cur.blocked) and cur.blocked and C.dist(G) > 1 and cur.ended != "clinch" and not G.over:
		C.move(G, o, "in")
		C.say(G, F[o].n + " walks through it - " + D.RANGE_N[C.dist(G)], {"step": "in", "k": o, "note": 1})
	if G.over:
		G.phase = "over"
		G.cur = null
		return G
	var a0: String = cur.get("ans0", "")
	if (T.slipTire or T.slipDull) and a0:
		F[o].slipRun = F[o].get("slipRun", 0) + 1 if a0 == "slip" or a0 == "roll" else 0
	if T.cd or T.cdAns:
		for i in [0, 1]:
			var f: Dictionary = F[i]
			var cd: Dictionary = {}
			var cdA: Dictionary = {}
			var fcd: Dictionary = f.get("cd", {})
			for id in fcd:
				if fcd[id] > 1:
					cd[id] = fcd[id] - 1
			var fca: Dictionary = f.get("cdA", {})
			for an in fca:
				if fca[an] > 1:
					cdA[an] = fca[an] - 1
			if T.cd:
				for t in cur.thrown:
					if t.k == i:
						var m: int = C.cd_for(T, f, t.id, t.get("how", null))
						if m > 0:
							cd[t.id] = max(cd.get(t.id, 0), m)
			if T.cdAns and i == o and a0 and a0 != "none" and a0 != "trade":
				cdA[a0] = T.cdAns
			f.cd = cd
			f.cdA = cdA
	for f in F:
		f.st = max(0, min(f.stMax, f.st + T.stBack + K.breath_now(G, f) - (1 if C.hurt_body(T, f) else 0)))
		if f.broken:
			f.broken -= 1
			if not f.broken:
				f.gm = T.breakBack
		else:
			f.gm = min(T.gmax, f.gm + T.regen)
	if T.genTie:   # CARDS2: ring generalship - the other man on the ropes at the end, the leader closed the distance
		for i in [0, 1]:
			var g: int = T.genRopes if C.on_ropes(G, 1 - i) else 0
			if i == k and G.has("d0") and C.dist(G) < G.d0:
				g += T.genPush
			if g:
				F[i].genR = F[i].get("genR", 0) + g
	if T.get("leadCap", 0):   # LOCK2: exchanges led in a row
		F[k].ledRun = F[k].get("ledRun", 0) + 1
		F[o].ledRun = 0
	G.lead = nl
	F[0].leadStreak = F[0].leadStreak + 1 if nl == 0 else 0
	F[1].leadStreak = F[1].leadStreak + 1 if nl == 1 else 0
	if nl != was:
		C.stat(G, "leadChange")
	C.stat(G, "exch")
	var lm: Dictionary = {"lead": nl, "why": why, "was": was, "lk": k, "left": cur.combo.slice(cur.i), "ended": cur.ended}
	if cz != null:
		lm.cause = cz
	C.say(G, F[nl].n + " has the lead (" + why + ")", lm)
	G.ex += 1
	G.cur = null
	G.phase = "lead"
	G.newEx = 1
	if G.ex >= T.exch:
		_end_round(G)
	return G


static func _end_round(G: Dictionary) -> void:
	var T: Dictionary = G.T
	var F: Array = G.f
	var r: Array = G.roundDealt
	var q: Array = G.kdR
	var w: int
	var cw: String = "points" if T.judge > 1 else ("clean punches" if T.judge else "damage")
	if q[0] != q[1]:
		w = 0 if q[0] > q[1] else 1
		cw = "the knockdown"
	elif T.genTie and abs(r[0] - r[1]) <= T.genClose:   # CARDS2: level (or inside genClose) goes to the other criteria, in the judges' order
		var gn: Array = [F[0].get("genR", 0), F[1].get("genR", 0)]
		var ag: Array = [F[0].get("aggR", 0) - T.aggrHold * F[0].get("clR", 0), F[1].get("aggR", 0) - T.aggrHold * F[1].get("clR", 0)]
		if gn[0] != gn[1]:
			w = 0 if gn[0] > gn[1] else 1
			cw = "ring generalship"
		elif ag[0] != ag[1]:
			w = 0 if ag[0] > ag[1] else 1
			cw = "effective aggression"
		elif r[0] != r[1]:
			w = 0 if r[0] > r[1] else 1
			cw = "the closer work"
		else:
			w = -1
	else:
		w = -1 if r[0] == r[1] else (0 if r[0] > r[1] else 1)
	var gap = 0
	if w >= 0:
		var wide_hit: bool = T.wide and abs(r[0] - r[1]) >= T.wide and (not T.wideRatio or r[1 - w] < (r[w] * T.wideRatio) / 100.0)
		gap = absi(q[0] - q[1]) + (1 if wide_hit else 0)
	if w < 0:
		G.score[0] += 10
		G.score[1] += 10
	else:
		G.score[w] += 10
		G.score[1 - w] += 9 - min(2, gap)
	if G.get("dedR", null):
		for i in [0, 1]:
			G.score[i] -= G.dedR[i]
		G.dedR = [0, 0]
	G.ex = T.exch - 1
	var res: String = "level 10-10" if w < 0 else F[w].n + " 10-" + D.num(9 - min(2, gap)) + (" on " + cw if T.genTie else "")
	var what: String = "points" if T.judge > 1 else ("clean punches" if T.judge else "damage")
	var cols: String = (" | ring " + D.num(F[0].get("genR", 0)) + "-" + D.num(F[1].get("genR", 0)) + " | aggression " + D.num(F[0].get("aggR", 0)) + "-" + D.num(F[1].get("aggR", 0))) if T.genTie else ""
	C.say(G, "END OF ROUND " + D.num(G.round) + ": " + res + " (" + what + " " + D.num(r[0]) + " v " + D.num(r[1]) + cols + ") - cards " + D.num(G.score[0]) + "-" + D.num(G.score[1]), {"round": 1})
	if G.round < T.rounds:
		G.rlPrev = G.rl
		G.rl = [[], []]
		G.roundDealt = [0, 0]
		G.kdR = [0, 0]
		G.ex = 0
	if G.round >= T.rounds:
		G.over = true
		G.phase = "over"
		G.winner = -1 if G.score[0] == G.score[1] else (0 if G.score[0] > G.score[1] else 1)
		G.how = "the judges"
		if G.winner < 0 and T.tie > 1 and G.pts[0] != G.pts[1]:
			G.winner = 0 if G.pts[0] > G.pts[1] else 1
			G.how = "the judges (level on rounds: more " + ("points" if T.judge > 1 else "clean punches") + " over the bout)"
		if G.winner < 0 and T.tie and F[0].dealt != F[1].dealt:
			G.winner = 0 if F[0].dealt > F[1].dealt else 1
			G.how = "the judges (level on rounds: more damage done)"
		C.say(G, "A draw" if G.winner < 0 else F[G.winner].n + " wins by " + G.how, {"end": 1})
		return
	G.round += 1
	G.x = C.start_x(G)
	for f in F:
		if f.get("feintR", 0):
			f.feintR = 0
		if f.get("ctrR", 0):
			f.ctrR = 0
		if f.get("breathR", 0):
			f.breathR = 0
		if f.has("cd") or f.has("cdA"):
			f.cd = {}
			f.cdA = {}
		if f.get("slipRun", 0):
			f.slipRun = 0
		if f.get("ledRun", 0):   # LOCK2: the run of leads starts again at the bell
			f.ledRun = 0
		if f.get("genR", 0):
			f.genR = 0
		if f.get("aggR", 0):
			f.aggR = 0
		f.gm = T.gmax
		f.broken = 0
		f.covered = 0
		f.clR = 0
		f.st = min(f.stMax, f.st + T.stRound + T.stRoundC * f.a.cardio)
	if T.corner:
		G.cornerDone = [null, null]
		var ask = G.get("askCorner", null)
		var of = G.get("cornerOf", null)
		for k in [0, 1]:
			if not (ask and ask[k]):
				var pick: String = of[k].call(G, k) if of and of[k] else K.corner_auto(G, k)
				K.do_corner(G, k, pick)
		if G.cornerDone.has(null):
			G.phase = "corner"


## a corner the driver asked for (G.askCorner[k] = 1): phase 'corner' until both are in
static func set_corner(G: Dictionary, k: int, pick: String) -> Dictionary:
	if G.phase != "corner" or G.cornerDone[k] != null:
		push_error("no corner pick open")
		return G
	K.do_corner(G, k, pick)
	if not G.cornerDone.has(null):
		G.phase = "lead"
	return G
