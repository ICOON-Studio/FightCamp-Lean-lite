extends RefCounted
## MMA Duel bot defence (MMAPORT2, S606): the defence half of proto/mmaduel/engine/v12/bots.mjs - harm, prevented,
## misfitCost, belief, bestReaction, voi, makeDefender's read / react and tellDefender's react. A belief is built from
## what MDView shows (tells, revealed cards, public piles, the history, the public decklist), never the hidden card -
## except the ORACLE control arm, which peeks on purpose and is never the game's opponent.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const V := preload("res://scripts/rules/mmaduel/MDView.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const A2 := preload("res://scripts/rules/mmaduel/MDAnswer2.gd")   # ANSWER3: a Read earns a second answer
const KD := preload("res://scripts/rules/mmaduel/MDKd2.gd")   # COMEBACK2: a knockdown worth more

const CARD_COST := 0.7


static func cost(st: Dictionary, iid: int) -> float:
	var rc: Dictionary = O.card_of(st, iid)
	return (0.2 if rc.get("basic", false) else CARD_COST) + G15.bot_cost(st, rc)   # MMAPORT3 (v15): + the answer's breath


static func _zw(zone) -> float:
	return 1.3 if zone == "HEAD" else (1.0 if zone == "BODY" else 0.9)


## what card c aimed at zone would do to the defender, in harm units
static func harm(st: Dictionary, a: int, c: Dictionary, zone) -> Dictionary:
	var f: Dictionary = st.f[a]
	var d: int = 1 - a
	if c.kind == "STRIKE":
		var hit: float = O.hit_chance(O.attack_score(st, a, c, false), O.defense_score(st, d)) / 100.0
		var cr: float = O.crit_chance(st, a, c) / 100.0
		var dm: int = maxi(0, c.dmg + S.pmod(f.s.power))
		var kd: int = st.rules.kdDamage
		var extra: float = 0.0
		if zone == "HEAD" and st.ground == null and dm + 2 >= kd:
			extra = hit * (1.0 if dm >= kd else cr) * KD.kd_w(st) if KD.on(st) else hit * (4.0 if dm >= kd else 4 * cr)   # COMEBACK2
		return {"hit": hit, "dm": dm, "cr": cr, "v": hit * (dm + 2 * cr) * _zw(zone) + extra}
	if c.kind == "FEINT" or c.tell != "ATTACK":
		return {"v": 0.0}
	var ch: float = O.ctrl_chance(st, a, c, O.ctrl_att(st, a, c), O.ctrl_def(st, d, c)) / 100.0
	var ch2: float = O.ctrl_chance(st, a, c, O.ctrl_att(st, a, c) - 2, O.ctrl_def(st, d, c)) / 100.0
	var prog: int = st.sub.progress if st.sub != null and st.sub.att == a else 0
	var ga: int = st.f[a].s.grappling
	var gd: int = st.f[d].s.grappling
	var w: float
	match c.kind:
		"TAKEDOWN":
			w = 4 + 1.5 * (ga - gd)
		"CLINCH":
			w = 1.2
		"PULL_GUARD":
			w = 2 + ga - gd
		"GROUND":
			w = 2.5
		"SUB":
			w = 60 if prog + 1 >= st.rules.subMax else 3 + 3 * prog
		"FOLLOW":
			w = 3
		_:
			w = 1
	if w == 0:   # the JS {...}[kind] || 1
		w = 1
	w = maxf(0.5, w)
	return {"ch": ch, "ch2": ch2, "v": ch * w, "w": w}


## what reaction card rc prevents against card c aimed at zone (in harm units); a reaction that does not fit FAILS
static func prevented(st: Dictionary, a: int, rc: Dictionary, c: Dictionary, zone, no_ctr: bool = false) -> float:
	if c.kind == "FEINT":
		return -0.6
	if G15.is_guard(st, rc):   # v15: a Guard is priced over the whole turn (pick_guard), not here
		return 0.0
	if O.misfit_punished(st, rc, c, zone):
		return -misfit_cost(st, a, c, zone)
	if O.reaction_fits(st, rc, c, zone) == null:
		return 0.0
	var h: Dictionary = harm(st, a, c, zone)
	var d: int = 1 - a
	var att: int = O.attack_score(st, a, c, false) if c.kind == "STRIKE" else O.ctrl_att(st, a, c)
	var margin: int = O.reaction_score(st, d, rc, c, zone) - att
	var o: Dictionary = O.rx_odds(st, rc, margin) if st.rules.get("coverCap", false) else O.contest_odds(margin)
	var full: float = o.full / 100.0
	var part: float = o.partial / 100.0
	var sc: int = st.rules.get("specCounter", 0)
	var ctr: float = full * sc * 1.3 if not no_ctr and sc and not rc.get("basic", false) else 0.0
	if ctr:
		return ctr + prevented(st, a, rc, c, zone, true)
	if c.kind == "STRIKE":
		var R: Dictionary = rc.reaction
		var eff: float = maxf(0.5, h.dm + 2 * h.cr)
		var rp = R.get("partial", 0)
		var pf: float = minf(1.0, (rp if rp else 1) / eff)
		if O.is_block(rc):
			var blk: int = O.block_full(st, d, rc)
			return h.v * (full * minf(1.0, blk / eff) + part * pf)
		return h.v * (full + part * pf)
	if not h.has("ch"):
		return 0.0
	return full * h.v + part * (h.ch - h.ch2) * h.w


## MMACORE4 MISFIT: the harm a wrong specialist adds (strike: +N damage when it lands; control: +N control score)
static func misfit_cost(st: Dictionary, a: int, c: Dictionary, zone) -> float:
	var N: int = st.rules.misfitPunish
	var d: int = 1 - a
	var h: Dictionary = harm(st, a, c, zone)
	if c.kind == "STRIKE":
		return h.hit * N * _zw(zone)
	var ch3: float = O.ctrl_chance(st, a, c, O.ctrl_att(st, a, c) + N, O.ctrl_def(st, d, c)) / 100.0
	return (ch3 - h.ch) * h.w


## MMACORE4 TELLBAND: the band a card can show - its target zones for a strike, GRAPPLE for any other attack, ANY else
static func band_of(c: Dictionary):
	if c.tell != "ATTACK":
		return "ANY"
	return c.zones if not c.zones.is_empty() else ["GRAPPLE"]


## belief over the card in a hidden slot: the public deck count minus the public piles, filtered by the tell (and the
## timing, the band when shown), legal where the fight is, weighted by this attacker's history under the same tell
static func belief(st: Dictionary, a: int, si: Dictionary, deck_ids: Array) -> Array:
	var out: Dictionary = V.known_out(st, a)
	var cnt: Dictionary = {}
	for id in deck_ids:
		cnt[id] = int(cnt.get(id, 0)) + 1
	var timing = si.get("timing")
	var band = si.get("band")
	var hist: Dictionary = {}
	for h in st.hist:
		if h.p == a and h.tell == si.tell and (timing == null or h.timing == timing):
			hist[h.card] = int(hist.get(h.card, 0)) + 1
			if h.zone != null and h.zone != "":
				var hk: String = h.card + ":" + h.zone
				hist[hk] = int(hist.get(hk, 0)) + 1
	for id in st.basicIds:
		if st.C[id].kind != "REACTION":
			cnt[id] = 1
	if st.rules.get("kit") is Dictionary:  # TOURNEY1: his own kit is public too (engine v12/bots.mjs belief)
		for id in st.rules.kit.get(st.f[a].id, []):
			cnt[id] = 1
	var B: Array = []
	var tot: float = 0.0
	for id in cnt:
		var c: Dictionary = st.C[id]
		if c.kind == "REACTION" or c.tell != si.tell or (timing != null and c.timing != timing):
			continue
		var kind_b: bool = typeof(st.rules.get("tellBand")) == TYPE_STRING and band != null and band != ""   # TOURNEY1 BANDK
		if kind_b:
			if V.kind_band(c, st.rules) != band:
				continue
		elif band != null and band != "":
			var bo = band_of(c)
			if typeof(bo) == TYPE_STRING:
				if bo != "ANY" and not bo.contains(band):
					continue
			elif not bo.has(band):
				continue
		var n: int = cnt[id] - int(out.get(id, 0))
		if n <= 0 or not O.place_ok(st, a, c):
			continue
		var w0: float = n * (1 + 1.5 * int(hist.get(id, 0)))
		var zs: Array = c.zones if not c.zones.is_empty() else [null]
		var zt: int = 0
		for z in zs:
			zt += 1 + (int(hist.get(id + ":" + z, 0)) if z != null else 0)
		for z in zs:
			if band != null and band != "" and not kind_b and z != null and z != band:
				continue
			var hz: int = int(hist.get(id + ":" + z, 0)) if z != null else 0
			var w: float = w0 * (1 + hz) / zt
			B.append({"c": c, "z": z, "w": w})
			tot += w
	if not tot:
		return []
	for b in B:
		b.w /= tot
	return B


static func best_reaction(st: Dictionary, a: int, B: Array, opts: Array) -> Dictionary:
	var best = null
	var bv: float = -INF
	for iid in opts:
		var rc: Dictionary = O.card_of(st, iid)
		var v: float = 0.0
		for b in B:
			v += b.w * prevented(st, a, rc, b.c, b.z)
		v -= cost(st, iid)
		if v > bv:
			bv = v
			best = iid
	return {"iid": best, "v": bv}


## the value of knowing the card (the answer changes)
static func voi(st: Dictionary, a: int, B: Array, opts: Array) -> float:
	if B.is_empty():
		return 0.0
	var informed: float = 0.0
	for b in B:
		var m: float = 0.0
		for iid in opts:
			m = maxf(m, prevented(st, a, O.card_of(st, iid), b.c, b.z) - cost(st, iid))
		informed += b.w * m
	return informed - maxf(0.0, best_reaction(st, a, B, opts).v)


## makeDefender's options: reaction cards in hand (no legality check, as the JS) + Basic Cover while it is left
static func react_opts(st: Dictionary, d: int) -> Array:
	var out: Array = []
	for i in st.f[d].hand:
		if O.card_of(st, i).kind == "REACTION":
			out.append(i)
	for i in st.f[d].basics:
		if O.card_of(st, i).kind == "REACTION" and SL.cover_left(st, d):
			out.append(i)
	return out


static func slot_belief(st: Dictionary, a: int, t: int, k: int, oracle: bool) -> Array:
	if oracle:   # CONTROL ARM ONLY: peeks at the hidden card
		for x in st.plan.cards:
			if t >= x.start and t < x.start + x.width:
				return [{"c": O.card_of(st, x.iid), "z": x.zone, "w": 1}]
		return []
	var strip: Array = V.public_strip(st)
	if t == V.current_slot(st, k):
		var r = V.read_card(st, k)
		if r != null:
			return [{"c": st.C[r.id], "z": r.zone, "w": 1}]
	var s: Dictionary = strip[t]
	if s.card != null:
		return [{"c": st.C[s.card], "z": s.zone, "w": 1}]
	return belief(st, a, s, st.decks[a])


## makeDefender.read: the strip slot to uncover, or null
static func def_read(st: Dictionary, d: int, k: int, reads: bool, oracle: bool):
	var a: int = 1 - d
	if oracle:
		if not st.rules.readStakes or st.f[d].reads <= 0 or st.f[d].token <= 0:
			return null
		var opts0: Array = react_opts(st, d)
		var cur0: int = V.current_slot(st, k)
		var s0 = V.public_strip(st)[cur0]
		if opts0.is_empty() or s0 == null or s0.card != null or s0.tell != "ATTACK":
			return null
		return cur0 if best_reaction(st, a, slot_belief(st, a, cur0, k, true), opts0).v > 0.25 else null
	if not reads or st.f[d].reads <= 0:
		return null
	var opts: Array = react_opts(st, d)
	if opts.is_empty() or st.f[d].token <= 0:
		return null
	var strip: Array = V.public_strip(st)
	var cur: int = V.current_slot(st, k)
	var best_t = null
	var bv: float = 0.0
	for t in range(cur, 4):
		var s = strip[t]
		if s == null or s.card != null or s.tell != "ATTACK":
			continue
		var v: float = voi(st, a, slot_belief(st, a, t, k, false), opts) * (1.0 if t == cur else 0.7)
		if A2.on(st) and st.rules.get("answer2Read", 0) and A2.used(st, d) >= 1 and not st.f[d].get("a2read", false):
			v = maxf(v, best_reaction(st, a, slot_belief(st, a, t, k, false), opts).v * (1.0 if t == cur else 0.7))   # ANSWER2: the Read also opens the second answer
		if v > bv:
			bv = v
			best_t = t
	var R: Dictionary = st.rules
	var theta: float = 0.15 if st.f[d].reads >= R.readsMax else (0.25 if st.round == R.rounds else 0.5)
	return best_t if bv >= theta else null


## makeDefender.react: one of opts or null
static func def_react(st: Dictionary, d: int, k: int, opts: Array, oracle: bool):
	var a: int = 1 - d
	var cur: int = V.current_slot(st, k)
	var strip: Array = V.public_strip(st)
	var now: Dictionary = best_reaction(st, a, slot_belief(st, a, cur, k, oracle), opts)
	var later: float = 0.0
	for t in range(cur + 1, 4):
		var s = strip[t]
		if s == null or s.tell != "ATTACK" or s.resolved:
			continue
		later = maxf(later, best_reaction(st, a, slot_belief(st, a, t, k, oracle), opts).v * (0.95 if s.card != null else 0.8))
	if G15.on(st):
		var g = pick_guard(st, a, k, opts, oracle, now.v, later)
		if g != null:
			return g
	if A2.on(st):   # ANSWER2: the same loop, the token count instead of the flag
		var pr: float = A2.price(st, d)
		if st.f[d].token >= 2:   # a spare answer: what comes later is met by the next (perhaps limited) answer
			var lo: Array = A2.later_opts(st, d, opts)
			var later2: float = 0.0
			if not lo.is_empty():
				for t in range(cur + 1, 4):
					var s2 = strip[t]
					if s2 == null or s2.tell != "ATTACK" or s2.resolved:
						continue
					later2 = maxf(later2, (best_reaction(st, a, slot_belief(st, a, t, k, oracle), lo).v * (0.95 if s2.card != null else 0.8) - 0.5 * float(st.rules.get("answer2Cost", 0))) * A2.later_w(st, d, s2))
			return now.iid if now.v - pr > maxf(0.25, later - maxf(0.0, later2)) else null
		return now.iid if now.v - pr > maxf(0.25, later) else null
	return now.iid if now.v > maxf(0.25, later) else null


## tellDefender.react (inside simulations and GREEDY): blind, by the tell alone, on the first ATTACK it sees
static func tell_react(st: Dictionary, _d: int, k: int, opts: Array):
	var strip: Array = V.public_strip(st)
	var cur: int = V.current_slot(st, k)
	var s: Dictionary = strip[cur]
	var cap: int = int(st.rules.answersPerTurn) if A2.on(st) else 1   # ANSWER2: the first N attacks (N = the token count)
	var seen: int = 0
	for t in cur:
		if strip[t] != null and strip[t].tell == "ATTACK":
			seen += 1
	if seen >= cap:
		return null
	if G15.on(st):
		var g = blind_guard(st, k, opts)
		if g != null:
			return g
	var want: Array
	if st.ground != null or st.kd != null:
		want = ["GROUND_ESCAPE", "BLOCK"]
	elif s.timing == "SLOW":
		want = ["SPRAWL", "CLINCH_DEFENSE", "FRAME", "BLOCK"]
	else:
		want = ["BLOCK", "EVADE", "PARRY"]
	for kind in want:
		for x in opts:
			if O.card_of(st, x).reaction.kind == kind:
				return x
	for x in opts:
		if O.card_of(st, x).get("basic", false):
			return x
	return opts[0]


## ---- v15 (GUARDPOOL1 bots, v15g/guard.mjs guardValue / pickGuard / blindGuard) ----
## the expected harm the Guard g soaks over the attacks still to come this turn (k = the card resolving now), each from
## the defender's own belief; the pool drains in order by the expected soak
static func guard_value(st: Dictionary, a: int, g: Dictionary, k: int, oracle: bool) -> float:
	var d: int = 1 - a
	var D: int = O.defense_score(st, d)
	var pool: float = g.n
	var v: float = 0.0
	var cap: float = float(st.rules.get("guardPerHit", 0)) if st.rules.get("guardPerHit", 0) else INF
	var gc: int = int(st.rules.get("guardCtrl", 0))
	var j: int = k
	while j < st.plan.cards.size() and pool > 0:
		var s: Dictionary = st.plan.cards[j]
		j += 1
		if s.tell != "ATTACK" or (s.get("resolved", false) and j - 1 != k):
			continue
		var ex: float = 0.0
		var ev: float = 0.0
		for b in slot_belief(st, a, s.start, k, oracle):
			if b.c.kind != "STRIKE" and gc and g.zone == "ALL" and b.c.tell == "ATTACK" and b.c.kind != "FEINT" and pool >= 1:
				var h: Dictionary = harm(st, a, b.c, b.z)
				var after: float = O.ctrl_chance(st, a, b.c, O.ctrl_att(st, a, b.c) - gc, O.ctrl_def(st, d, b.c)) / 100.0
				ex += b.w
				ev += b.w * maxf(0.0, h.ch - after) * h.w
				continue
			if b.c.kind != "STRIKE" or (g.zone != "ALL" and b.z != g.zone):
				continue
			var hit: float = O.hit_chance(O.attack_score(st, a, b.c, false), D) / 100.0
			var cr: float = O.crit_chance(st, a, b.c) / 100.0
			var eff: float = maxi(0, b.c.dmg + S.pmod(st.f[a].s.power)) + 2 * cr
			var sk: float = minf(minf(pool, eff), cap)
			ex += b.w * hit * sk
			ev += b.w * hit * sk * (_zw(b.z) if b.z != null else 1.0)
		v += ev
		pool -= ex
	return v


## LOOKAHEAD's Guard: the best Guard among the options, taken when it beats both the best answer now and the best later
static func pick_guard(st: Dictionary, a: int, k: int, opts: Array, oracle: bool, now_v: float, later_v: float):
	var best = null
	var bv: float = -INF
	for iid in opts:
		var g = G15.guard_of(st, O.card_of(st, iid))
		if g == null:
			continue
		var v: float = guard_value(st, a, g, k, oracle) - cost(st, iid)
		if v > bv:
			bv = v
			best = iid
	return best if best != null and bv > maxf(maxf(0.25, now_v), later_v) else null


## the blind defender (simulations, GREEDY): a Guard when two or more attacks are still to come
static func blind_guard(st: Dictionary, k: int, opts: Array):
	var gs: Array = []
	for i in opts:
		if G15.is_guard(st, O.card_of(st, i)):
			gs.append(i)
	if gs.is_empty():
		return null
	var n: int = 0
	for j in range(k, st.plan.cards.size()):
		if st.plan.cards[j].tell == "ATTACK":
			n += 1
	if n < 2:
		return null
	for z in ["ALL", "HEAD"]:
		for i in gs:
			if G15.guard_of(st, O.card_of(st, i)).zone == z:
				return i
	return gs[0]
