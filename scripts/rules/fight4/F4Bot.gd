extends RefCounted
## FIGHT4 house bot (GODOTFIGHT1A, S596): oddsBot of proto/twohands/core/fight4_bots.mjs, levels 1 and 2.
##  level 1 weighs the SHOWN odds one step ahead: as leader it tries N plans against K answers drawn from the
##    defender's habits; as defender it fills the hidden punches from the leader's habits.
##  level 2 expects the other man to be the level-1 bot (and trusts that model less each time it is wrong).
## Use: var bot = F4Bot.new(level) ; bot.lead(G, r) / bot.answer(G, r) / bot.react(G, r) with r = an F4Rng.
## Same rng order as the JS: tests/fight4_bot_match_test.gd checks every decision against the fixtures.
## The OFF bot switches posSample / posNext / posTurn / stVal / breathVal are NOT ported (push_error if set).

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const S := preload("res://scripts/rules/fight4/F4BotSim.gd")

var level: int = 1
var B: Dictionary = {}


func _init(lv: int = 1, bot_over: Dictionary = {}) -> void:
	level = lv
	B = D.BOT.duplicate()
	for key in bot_over:
		B[key] = bot_over[key]
	for key in ["posSample", "posNext", "posTurn", "stVal", "breathVal"]:
		if B[key]:
			push_error("F4Bot: BOT.%s is not ported to GDScript (GODOTFIGHT1A)" % key)


func lead(G: Dictionary, r) -> Dictionary:
	return choose_lead(G, r, level, B)


func answer(G: Dictionary, r) -> Dictionary:
	return choose_answer(G, r, level, B)


func react(G: Dictionary, r) -> Dictionary:
	return choose_react(G, r, level, B)


# ---- the plans a leader can make ----
static func _mv_plus(mv: Array, x: Array) -> Array:
	var m: Array = mv.duplicate()
	m.append(x)
	return m


static func _rec_moves(f: Dictionary, T: Dictionary, step: String, combo: Array, mv: Array, d: int, used: int, out: Array) -> void:
	var M = T.moves
	for id in f.list:
		if combo.has(id) or not C.reaches(f, D.CARDS[id], d):
			continue
		var c2: Array = combo.duplicate()
		c2.append(id)
		out.append({"step": step, "combo": c2, "mv": _mv_plus(mv, [])})
		if used < M:
			if d > 1:
				out.append({"step": step, "combo": c2, "mv": _mv_plus(mv, ["in"])})
			if d < 4:
				out.append({"step": step, "combo": c2, "mv": _mv_plus(mv, ["back"])})
		if c2.size() < T.comboMax:
			_rec_moves(f, T, step, c2, _mv_plus(mv, []), d, used, out)
			if used < M:
				if d > 1:
					_rec_moves(f, T, step, c2, _mv_plus(mv, ["in"]), d - 1, used + 1, out)
				if d < 4:
					_rec_moves(f, T, step, c2, _mv_plus(mv, ["back"]), d + 1, used + 1, out)


## movement cards anywhere (TUNE.moves): steps before the punches (two at most), between two punches, after the last
static func plans_moves(G: Dictionary) -> Array:
	var T: Dictionary = G.T
	var k: int = G.lead
	var f: Dictionary = G.f[k]
	var out: Array = []
	var d0: int = C.dist(G)
	var room: int = G.x[0] if k == 0 else D.RING - 1 - G.x[1]
	var pres: Array = [[]]
	if f.st >= 1:
		if d0 > 1:
			pres.append(["in"])
		if room > 0 and d0 < 4:
			pres.append(["back"])
		if room == 0:
			pres.append(["circle"])
		if T.moves > 1 and d0 > 2:
			pres.append(["in", "in"])
	for pre in pres:
		var d1: int = d0
		for x in pre:
			d1 += C.d_of(x)
		var step: String = pre[0] if pre.size() else "none"
		out.append({"step": step, "combo": [], "mv": [pre]})
		_rec_moves(f, T, step, [], [pre], d1, pre.size(), out)
	if T.leadGuard and f.gm > 0 and not f.broken:
		for q in out.filter(func(x): return x.combo.size() > 0):
			var g: Dictionary = q.duplicate()
			g.guard = 1
			out.append(g)
	if T.feint:
		for q in out.filter(func(x): return x.combo.size() > 1):
			var fq: Dictionary = q.duplicate()
			fq.feint = 1
			out.append(fq)
			if T.feintAny:   # FEINTANY1: or faking a later card
				for fi in range(1, q.combo.size() - 1):
					var fq2: Dictionary = q.duplicate()
					fq2.feint = 1
					fq2.fi = fi
					out.append(fq2)
	_add_fakes(G, f, out)
	return out.filter(func(p): return C.plan_legal(G, p))


## FEINTANY2: with feintFree the fake is EXTRA - a full combination plus one faked card anywhere but last
static func _add_fakes(G: Dictionary, f: Dictionary, out: Array) -> void:
	var T: Dictionary = G.T
	if not (T.feint and T.feintFree):
		return
	for q in out.filter(func(x): return x.combo.size() == T.comboMax and not x.get("feint", 0)):
		var mv: Array = C.mv_of(q)
		for x in f.list:
			if q.combo.has(x):
				continue
			for fi in q.combo.size():
				if fi and not T.feintAny:
					break
				var p: Dictionary = q.duplicate()
				var c2: Array = q.combo.slice(0, fi)
				c2.append(x)
				c2.append_array(q.combo.slice(fi))
				p.combo = c2
				if q.has("mv"):
					var m2: Array = mv.slice(0, fi + 1)
					m2.append([])
					m2.append_array(mv.slice(fi + 1))
					p.mv = m2
				p.feint = 1
				if fi:
					p.fi = fi
				if C.plan_legal(G, p):
					out.append(p)


## a plan of the S587 kind: one step at most, before the punches
static func plain(p: Dictionary) -> bool:
	if p.get("guard", 0):
		return false
	if not p.get("mv", null):
		return true
	for i in range(1, p.mv.size()):
		if p.mv[i].size():
			return false
	return true


static func plans_of(G: Dictionary) -> Array:
	var T: Dictionary = G.T
	if T.moves:
		return plans_moves(G)
	var k: int = G.lead
	var f: Dictionary = G.f[k]
	var out: Array = []
	for step in C.steps_of(G):
		var d: int = C.dist(G) + C.d_of(step)
		var left = f.st - (0 if step == "none" else 1)
		var P: Array = C.punches_at(G, k, d).filter(func(id): return D.CARDS[id].cost <= left)
		out.append({"step": step, "combo": []})
		for a in P:
			out.append({"step": step, "combo": [a]})
			for b in P:
				if b == a or D.CARDS[a].cost + D.CARDS[b].cost > left:
					continue
				out.append({"step": step, "combo": [a, b]})
				for c in P:
					if c != a and c != b and D.CARDS[a].cost + D.CARDS[b].cost + D.CARDS[c].cost <= left:
						out.append({"step": step, "combo": [a, b, c]})
	if T.feint:
		for q in out.filter(func(x): return x.combo.size() > 1):
			for fi in range(q.combo.size() - 1 if T.feintAny else 1):   # FEINT1; FEINTANY1: any card but the last
				var fq: Dictionary = q.duplicate()
				fq.feint = 1
				if fi:
					fq.fi = fi
				if C.plan_legal(G, fq):
					out.append(fq)
	_add_fakes(G, f, out)
	return out


static func some(list: Array, n: int, r) -> Array:
	if list.size() <= n:
		return list
	var a: Array = list.duplicate()
	for i in n:
		var j: int = i + int(floor(r.next() * (a.size() - i)))
		var t = a[i]
		a[i] = a[j]
		a[j] = t
	return a.slice(0, n)


static func lead_value(G: Dictionary, plan: Dictionary, k: int, seeds: Array, us: Array, fixed, pm: float, B: Dictionary) -> float:
	var v: float = 0.0
	for i in seeds.size():
		var X: Dictionary = S.clone_g(G, seeds[i])
		R.set_lead(X, plan)
		if X.phase == "answer":
			var a = null
			if fixed and ((i % 3 != 2) if pm < 0 else ((i + 0.5) / seeds.size() < pm)):
				for x in C.answers(X):
					if C.ans_key(x) == C.ans_key(fixed) and str(x.get("id", "")) == str(fixed.get("id", "")):
						a = x
						break
			R.set_answer(X, a if a else S.habit_answer(X, us[i], B))
		v += S.value(G, S.settle(X), k, B)
	return v / seeds.size()


## the two-step leader expects a level-1 defender - until the man in front of him shows he is not one (S589, BOT.trust)
static func trust_of(G: Dictionary, k: int) -> Dictionary:
	var o: int = 1 - k
	if not G.has("_trust"):
		G._trust = [{"hit": 0, "n": 0, "pred": null}, {"hit": 0, "n": 0, "pred": null}]
	var tr: Dictionary = G._trust[k]
	var p = tr.pred
	if p:
		if G.hab[o].n > p.tot:
			tr.n += 1
			if G.hab[o].see.get(p.sk, {}).get(p.key, 0) > p.c:
				tr.hit += 1
		tr.pred = null
	return tr


## PERSONA2 (S594, OFF): coast N = the out-fighter N points ahead this round throws one punch at a time; shell N = the counter-puncher, countered N times, stops slipping, rolling and trading
static func persona_lead(G: Dictionary, k: int, all: Array, B: Dictionary) -> Array:
	if not B.coast or G.f[k].style != "out" or G.roundDealt[k] - G.roundDealt[1 - k] < B.coast:
		return all
	var one: Array = all.filter(func(p): return p.combo.size() <= 1)
	return one if one.size() else all


static func persona_ans(G: Dictionary, o: int, all: Array, B: Dictionary) -> Array:
	if not B.shell or G.f[o].style != "counter" or G.f[o].get("ctrR", 0) < B.shell:
		return all
	var safe: Array = all.filter(func(a): return not ["slip", "roll", "trade"].has(a.t))
	return safe if safe.size() else all


static func _memo_key(p: Dictionary, T: Dictionary) -> String:
	var key: String = p.step + p.combo[0] + str(p.combo.size())
	if p.get("mv", null) and T.moves:
		var parts: PackedStringArray = []
		for x in p.mv:
			parts.append(",".join(PackedStringArray(x)))
		key += "|".join(parts)
	return key + ("g" if p.get("guard", 0) else "")


static func choose_lead(G: Dictionary, r, level: int, B: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var k: int = G.lead
	var all: Array = lock_plans(G, k, persona_lead(G, k, plans_of(G), B), B)
	var plans: Array
	if T.moves:
		plans = some(all.filter(func(p): return plain(p)), B.N, r)
		plans = plans + some(all.filter(func(p): return not plain(p)), B.N >> 1, r)
	else:
		plans = some(all, B.N, r)
	var seeds: Array = []
	var us: Array = []
	for _i in B.K:
		seeds.append(S.seed_of(r))
		us.append(r.next())
	var tr = trust_of(G, k) if level > 1 and B.trust and not G.sim else null
	var pm: float = ((2.0 / 3.0) * (tr.hit + B.trust)) / (tr.n + B.trust) if tr else -1.0
	var best: Dictionary = {"step": "none", "combo": []}
	var bv: float = -1e9
	var bf = null
	var memo: Dictionary = {}
	for p in plans:
		var fixed = null
		if level > 1 and p.combo.size():
			var key: String = _memo_key(p, T)
			if not memo.has(key):
				var X: Dictionary = S.clone_g(G, S.seed_of(r))
				X.hab = G.hab
				R.set_lead(X, p)
				memo[key] = choose_answer(X, r, 1, B) if X.phase == "answer" else null
			fixed = memo[key]
		var v: float = lead_value(G, p, k, seeds, us, fixed, pm, B)
		v += (r.next() - 0.5) * 20 * B.noise
		if v > bv:
			bv = v
			best = p
			bf = fixed
	if tr and bf and best.combo.size():
		var sk: String = C.seen_key(best.combo[0])
		var akey: String = C.ans_key(bf)
		tr.pred = {"sk": sk, "key": akey, "c": G.hab[1 - k].see.get(sk, {}).get(akey, 0), "tot": G.hab[1 - k].n}
	return best


static func choose_answer(G: Dictionary, r, level: int, B: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var sc: Array = S.scenarios(G, r, level, B.K, B)
	var seeds: Array = []
	for _x in sc:
		seeds.append(S.seed_of(r))
	var best: Dictionary = {"t": "none"}
	var bv: float = -1e9
	var fg = null
	if T.feint and not cur.i and cur.combo.size() > 1:
		fg = []
		for _x in sc:
			fg.append(1 if r.next() < S.feint_rate(G, cur.k) else 0)
	var fs = null
	if fg != null and T.feintAny:   # FEINTANY1: and where in the combination
		fs = []
		for c in sc:
			fs.append(S.feint_slot(G, cur.k, c.size(), r.next()))
	for a in persona_ans(G, o, C.answers(G), B):
		var v: float = 0.0
		for i in sc.size():
			var X: Dictionary = S.clone_g(G, seeds[i])
			X.cur.combo = sc[i].duplicate()
			if fg != null:
				X.cur.feint = fg[i]
				if fs != null:
					X.cur.fi = fs[i]
			R.set_answer(X, a)
			v += S.value(G, S.settle(X), o, B)
		v = v / sc.size() + (r.next() - 0.5) * 20 * B.noise
		if v > bv:
			bv = v
			best = a
	return best


## LOCK1A reserve N (ON 6 since LOCK1AP, S600; fight4_bots.mjs lockPlans / chooseReact): the bot does not lead a combination
## that leaves him under N stamina, under N with the lead he takes the breath, a press under N banks - unless the other man is
## hurt or 2 exchanges are left
static func reserve_free(G: Dictionary, k: int) -> bool:
	var o: Dictionary = G.f[1 - k]
	return C.hurt_head(G.T, o) or C.hurt_body(G.T, o) or G.T.exch - G.ex <= 2


static func plan_cost(T: Dictionary, p: Dictionary) -> int:
	var c: int = 0
	for x in C.mv_of(p):
		c += x.size()
	if p.get("guard", 0):
		c += T.guardCost
	var fi: int = C.fi_of(p)
	for i in p.combo.size():
		c += C.feint_price(T, p.combo[i]) if i == fi else D.CARDS[p.combo[i]].cost
	return c


static func lock_plans(G: Dictionary, k: int, all: Array, B: Dictionary) -> Array:
	if not B.get("reserve", 0) or G.sim or reserve_free(G, k):
		return all
	var f: Dictionary = G.f[k]
	if f.st < B.reserve:
		var breath: Array = all.filter(func(p): return not p.combo.size() and not _moves(p) and not p.get("guard", 0))
		return breath if breath.size() else all
	var q: Array = all.filter(func(p): return f.st - plan_cost(G.T, p) >= B.reserve)
	return q if q.size() else all


static func _moves(p: Dictionary) -> bool:
	if p.get("mv", null):
		for x in p.mv:
			if x.size():
				return true
	return false


static func choose_react(G: Dictionary, r, level: int, B: Dictionary) -> Dictionary:
	if B.get("reserve", 0) and not G.sim and G.win.kind == "press" and not reserve_free(G, G.win.who):
		var f: Dictionary = G.f[G.win.who]
		var bank = null
		var ok: Array = []
		for x in G.win.opts:
			if x.t == "bank" and bank == null:
				bank = x
			if x.t == "bank" or f.st - D.CARDS[x.id].cost - G.T.pressCost >= B.reserve:
				ok.append(x)
		if bank != null and ok.size() == 1:
			return bank
		if ok.size() < G.win.opts.size():
			G = G.duplicate(false)
			G.win = G.win.duplicate(false)
			G.win.opts = ok
	return _choose_react0(G, r, level, B)


static func _choose_react0(G: Dictionary, r, level: int, B: Dictionary) -> Dictionary:
	var w: Dictionary = G.win
	var hidden: bool = w.who != G.cur.k
	var sc: Array = []
	if hidden:
		sc = S.scenarios(G, r, level, B.M, B)
	else:
		for _i in B.M:
			sc.append(G.cur.combo)
	var seeds: Array = []
	for _x in sc:
		seeds.append(S.seed_of(r))
	var best: Dictionary = w.opts[w.opts.size() - 1]
	var bv: float = -1e9
	for c in w.opts:
		var v: float = 0.0
		for i in sc.size():
			var X: Dictionary = S.clone_g(G, seeds[i])
			X.cur.combo = sc[i].duplicate()
			R.react(X, c)
			v += S.value(G, S.settle(X), w.who, B)
		v = v / sc.size() + (r.next() - 0.5) * 20 * B.noise
		if v > bv:
			bv = v
			best = c
	return best
