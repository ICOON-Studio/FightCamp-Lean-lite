extends RefCounted
## FIGHT4 house bot, the look-ahead half (GODOTFIGHT1A, S596): port of proto/twohands/core/fight4_bots.mjs -
## cloneG, value, the rule-of-thumb reactions inside a look-ahead (quick / settle), the habits model
## (pattern, habitAnswer, guessCombo, likelyCombos, scenarios). B = the bot's BOT dictionary.
## It never reads the hidden punches: every look-ahead of the defender replaces them with its own guess first.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")


static func seed_of(r) -> int:
	return int(floor(r.next() * 1e9)) + 1


## where he stands: what his three best punches from here are worth, less what the other man's are
static func threat(G: Dictionary, k: int) -> float:
	var v: Array = []
	for id in C.punches_at(G, k, C.dist(G)):
		v.append(float(C.dmg_of(G.f[k], D.CARDS[id]) * D.CARDS[id].hit) / 100.0)
	v.sort()
	v.reverse()
	var t: float = 0.0
	for i in min(3, v.size()):
		t += v[i]
	return t


static func pos(G: Dictionary, k: int) -> float:
	return threat(G, k) - threat(G, 1 - k)


## {...G} with its own dice and copies of what a look-ahead changes (the habits stay shared, as in the JS)
static func clone_g(G: Dictionary, seed) -> Dictionary:
	var c = G.cur
	var X: Dictionary = G.duplicate(false)
	X.r = D.rng_of(seed)
	X.sim = 1
	X.f = [G.f[0].duplicate(false), G.f[1].duplicate(false)]
	X.x = G.x.duplicate()
	X.score = G.score.duplicate()
	X.kds = G.kds.duplicate()
	X.kdR = G.kdR.duplicate()
	X.roundDealt = G.roundDealt.duplicate()
	X.pts = G.pts.duplicate()
	X.flipAt = 0
	if G.get("dedR", null):
		X.dedR = G.dedR.duplicate()
		X.dedT = G.dedT.duplicate()
	if c:
		var y: Dictionary = c.duplicate(false)
		y.combo = c.combo.duplicate()
		y.ans = c.ans.duplicate() if c.ans else c.ans
		y.thrown = c.thrown.duplicate()
		y.landed = c.landed.duplicate()
		y.prevJab = c.prevJab.duplicate()
		y.bodyHit = c.bodyHit.duplicate()
		X.cur = y
	X.win = G.win.duplicate(false) if G.win else G.win
	return X


static func worth(f: Dictionary, B: Dictionary, T: Dictionary) -> float:
	var w: float = f.head + 0.8 * f.body + 0.3 * f.gm + 0.5 * f.st
	if f.get("legsMax", 0):   # KICKFIGHT2: the legs carry his punches
		w += B.legs * f.legs - (B.legHurt if KB.hurt_legs(T, f) else 0)
	return w


static func value(G: Dictionary, X: Dictionary, k: int, B: Dictionary) -> float:
	var dk: float = worth(X.f[k], B, G.T) - worth(G.f[k], B, G.T)
	var dk1: float = worth(X.f[1 - k], B, G.T) - worth(G.f[1 - k], B, G.T)
	var end: float
	if X.over:
		end = 100 if X.winner == k else (0 if X.winner < 0 else -100)
	else:
		end = B.lead * (1 if X.lead == k else -1)
	var gd: Array = G.get("dedT", null) if G.get("dedT", null) else [0, 0]
	var ded = B.ded * ((X.dedT[k] - gd[k]) - (X.dedT[1 - k] - gd[1 - k])) if X.get("dedT", null) else 0
	return dk - dk1 + end + B.kd * ((X.kds[k] - G.kds[k]) - (X.kds[1 - k] - G.kds[1 - k])) + B.pts * ((X.pts[k] - G.pts[k]) - (X.pts[1 - k] - G.pts[1 - k])) + B.pos * (pos(X, k) - pos(G, k)) - B.ropes * (1 if C.on_ropes(X, k) else 0) - ded


## inside a look-ahead a reaction is settled by a rule of thumb (no recursion)
static func quick(X: Dictionary) -> Dictionary:
	var w: Dictionary = X.win
	var f: Dictionary = X.f[w.who]
	var o: Array = w.opts
	if w.kind == "counter":
		return o[0]
	if w.kind == "hurt":
		for x in o:
			if x.t == "cover":
				return x
		for x in o:
			if x.t == "clinch":
				return x
		return o[o.size() - 1]
	return o[0] if f.st - D.CARDS[o[0].id].cost - X.T.pressCost >= 2 else o[o.size() - 1]


static func settle(X: Dictionary) -> Dictionary:
	while X.phase == "react":
		R.react(X, quick(X))
	return X


static func right_of(line: String) -> String:
	return "slip" if line == "straight" else ("roll" if line == "hook" else "")


## the pattern across kinds (S589, BOT.gen): how often he blocked where the first punch went / made the right read, against every OTHER kind
static func pattern(see: Dictionary, sk0: String) -> Array:
	var bz = 0
	var rr = 0
	for sk in see:
		if sk == sk0:
			continue
		var parts: PackedStringArray = sk.split(":")
		bz += see[sk].get("block:" + parts[0], 0)
		rr += see[sk].get(right_of(parts[1] if parts.size() > 1 else ""), 0)
	return [bz, rr]


## what he will answer, drawn from his habits (u in 0..1 picks the same 'scenario' for every plan it is tried on)
static func habit_answer(X: Dictionary, u: float, B: Dictionary) -> Dictionary:
	var o: int = 1 - X.cur.k
	var A: Array = C.answers(X)
	var h: Dictionary = X.hab[o].ans
	var sk0: String = C.seen_key(X.cur.combo[0])
	var hs: Dictionary = X.hab[o].see.get(sk0, {}) if B.see else {}
	var keys: Array = []
	for a in A:
		var kk: String = C.ans_key(a)
		if not keys.has(kk):
			keys.append(kk)
	var c0: Dictionary = D.CARDS[X.cur.combo[0]]
	var right: String = right_of(c0.line)
	var z0: String = (("head" if KB.kick_high(X.cur.combo[0]) else "body") if X.T.kickHeight else c0.zone) if hid_kick(X) else c0.zone   # KICKFIGHT2: a hidden kick's sensible block is by the height he saw
	var pr: Array = pattern(X.hab[o].see, sk0) if (B.gen or B.genR > 0) else [0, 0]
	var w: Array = []
	var tot = 0
	for kk in keys:
		var g = 0
		if kk == "block:" + z0:
			g = B.gen * pr[0]
		elif kk == right:
			g = (B.gen if B.genR < 0 else B.genR) * pr[1]
		var p = B.pb if kk == "block:" + z0 else (B.pr if kk == right else 1)
		var wi = h.get(kk, 0) + B.see * hs.get(kk, 0) + g + B.prior * p
		w.append(wi)
		tot += wi
	var x: float = u * tot
	var key: String = keys[keys.size() - 1]
	for i in keys.size():
		x -= w[i]
		if x < 0:
			key = keys[i]
			break
	var same: Array = A.filter(func(a): return C.ans_key(a) == key)
	return same[int(floor(u * 997)) % same.size()]


## KICKFIGHT1 kickHide: a kick shows only KICK - the defender guesses WHICH kick from what this man opens with
static func hid_kick(G: Dictionary) -> bool:
	return bool(G.T.kickHide) and bool(G.get("kb", 0)) and not G.cur.i and D.CARDS[G.cur.combo[0]].line == "kick"


static func guess_kick(G: Dictionary, r, B: Dictionary) -> String:
	var cur: Dictionary = G.cur
	var f: Dictionary = G.f[cur.k]
	var n: int = cur.combo.size()
	var h: Dictionary = G.hab[cur.k].follow.get("^", {})
	var P: Array = []
	for id in f.list:
		if D.CARDS[id].line == "kick" and C.reaches(f, D.CARDS[id], C.dist_at(G, 0)) and D.CARDS[id].cost <= f.st and (n == 1 or KB.kick_opens(G.T, f, id)) and (not G.T.kickHeight or KB.kick_high(id) == KB.kick_high(cur.combo[0])):   # KICKFIGHT2: he saw the height
			P.append(id)
	if P.is_empty():
		return cur.combo[0]
	var w: Array = []
	var tot = 0
	for id in P:
		var wi = h.get(id, 0) + B.prior
		w.append(wi)
		tot += wi
	var x: float = r.next() * tot
	for i in P.size():
		x -= w[i]
		if x < 0:
			return P[i]
	return P[P.size() - 1]


## the hidden punches, drawn from his habits (what he threw after what)
static func guess_combo(G: Dictionary, r, B: Dictionary) -> Array:
	var cur: Dictionary = G.cur
	var k: int = cur.k
	var f: Dictionary = G.f[k]
	var h: Dictionary = G.hab[k].follow
	var seen: Array = [guess_kick(G, r, B)] if hid_kick(G) else cur.combo.slice(0, cur.i if cur.i else 1)
	var out: Array = seen.duplicate()
	var left = f.st - (0 if cur.i else D.CARDS[seen[0]].cost)
	while out.size() < cur.combo.size():
		var prev: String = out[out.size() - 1]
		var P: Array = []
		for id in C.punches_at(G, k, C.dist_at(G, out.size())):
			if not out.has(id) and D.CARDS[id].cost <= left and not (G.get("kb", 0) and D.CARDS[id].line == "kick"):
				P.append(id)
		if P.is_empty():
			break
		var w: Array = []
		var tot = 0
		var hp: Dictionary = h.get(prev, {})
		for id in P:
			var wi = hp.get(id, 0) + B.prior
			w.append(wi)
			tot += wi
		var x: float = r.next() * tot
		var pickd: String = P[P.size() - 1]
		for i in P.size():
			x -= w[i]
			if x < 0:
				pickd = P[i]
				break
		out.append(pickd)
		left -= D.CARDS[pickd].cost
	return out


static func _rec_combos(G: Dictionary, k: int, seen: Array, n: int, c: Array, l, out: Array) -> void:
	if c.size() == n:
		out.append(c)
		return
	for id in C.punches_at(G, k, C.dist_at(G, c.size())):
		if seen.has(id) or c.has(id) or D.CARDS[id].cost > l:
			continue
		var c2: Array = c.duplicate()
		c2.append(id)
		_rec_combos(G, k, seen, n, c2, l - D.CARDS[id].cost, out)


## every combination that fits what the defender sees, and how a level-1 leader would rate it (against MY habits)
static func likely_combos(G: Dictionary, r, B: Dictionary) -> Array:
	if hid_kick(G):
		return []
	var cur: Dictionary = G.cur
	var k: int = cur.k
	var f: Dictionary = G.f[k]
	var seen: Array = cur.combo.slice(0, cur.i if cur.i else 1)
	var out: Array = []
	var left = f.st - (0 if cur.i else D.CARDS[seen[0]].cost)
	_rec_combos(G, k, seen, cur.combo.size(), seen.duplicate(), left, out)
	if out.size() < 2:
		return out
	var seeds: Array = [seed_of(r), seed_of(r), seed_of(r), seed_of(r)]
	var us: Array = []
	for _s in seeds:
		us.append(r.next())
	var rated: Array = []
	for c in out:
		var v: float = 0.0
		for i in seeds.size():
			var X: Dictionary = clone_g(G, seeds[i])
			X.cur.combo = c.duplicate()
			if X.phase == "answer":
				R.set_answer(X, habit_answer(X, us[i], B))
			v += value(G, settle(X), k, B)
		rated.append([v, c])
	rated = D.stable_sort(rated, func(a, b): return b[0] - a[0])
	var top: Array = []
	for i in min(3, rated.size()):
		top.append(rated[i][1])
	return top


static func scenarios(G: Dictionary, r, level: int, n: int, B: Dictionary) -> Array:
	var sc: Array = []
	if level > 1 and G.cur.combo.size() > (G.cur.i if G.cur.i else 1):
		var top: Array = likely_combos(G, r, B)
		for i in n:
			var pickd = null
			if i < n / 2.0:
				pickd = top[0] if top.size() > 0 else null
			elif i < (5.0 * n) / 6.0:
				pickd = top[1] if top.size() > 1 else null
			sc.append(pickd if pickd else guess_combo(G, r, B))
	else:
		for i in n:
			sc.append(guess_combo(G, r, B))
	return sc


## FEINT1: the defender cannot see a feint - his look-ahead guesses it from how often this man has opened with one
static func feint_rate(G: Dictionary, k: int) -> float:
	var h: Dictionary = G.hab[k]
	return (h.get("feints", 0) + 0.5) / (h.get("leads2", 0) + 4)


## FEINTANY1: and WHERE in the combination, from the slots he has faked before (0.5 a slot before he has shown one)
static func feint_slot(G: Dictionary, k: int, n: int, u: float) -> int:
	var h: Dictionary = G.hab[k]
	var w: Array = []
	var tot: float = 0.0
	for j in range(n - 1):
		w.append(h.get("fs%d" % j, 0) + 0.5)
	for x in w:
		tot += x
	var left: float = u * tot
	for j in w.size():
		left -= w[j]
		if left < 0:
			return j
	return w.size() - 1
