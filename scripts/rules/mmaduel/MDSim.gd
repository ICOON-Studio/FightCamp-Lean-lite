extends RefCounted
## MMA Duel bot machinery (MMAPORT2, S606): proto/mmaduel/engine/v12/sim.mjs - determinize, fastCommit, simulate,
## evaluate, quickEV, planEV (enumeratePlans is MDTurn.enumerate_plans). Pure static functions on the bout Dictionary.
## Floats are evaluated in the JS operation order (the plan ranking must match the JS to the last bit).
## determinize's canonical order: the JS sorts the pool by card id (string <, then iid) - ids are ASCII, so GDScript's
## String < (code points) gives the same order; the comparator is total (iids are unique), so stability never matters.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const T := preload("res://scripts/rules/mmaduel/MDTurn.gd")
const J := preload("res://scripts/rules/mmaduel/MDJudges.gd")
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1 (off unless rules.cageBite)
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const KD := preload("res://scripts/rules/mmaduel/MDKd2.gd")   # COMEBACK2

const POS := {"OPEN_GUARD": 1.5, "CLOSED_GUARD": -0.5, "HALF_GUARD": 2.5, "SIDE_CONTROL": 4.0, "MOUNT": 6.0, "BACK_CONTROL": 7.0}
const SUBV := [0, 3, 7, 14, 30]
const ZW := {"HEAD": 1.3, "BODY": 1.0, "LEGS": 0.9}

static var _fit_cache: Dictionary = {}
static var _fit_cards = null


static func strip_plan(plan: Array) -> Array:
	var out: Array = []
	for x in plan:
		out.append({"iid": x.iid, "zone": x.zone})
	return out


static func canon(s: Dictionary, list: Array) -> Array:
	var inst: Array = s.inst
	var out: Array = list.duplicate()
	out.sort_custom(func(x, y): return inst[x] < inst[y] or (inst[x] == inst[y] and x < y))
	return out


## a determinized copy for one sample: own rng, the opponent's unseen cards re-dealt (canonical order first), own draw
## order re-shuffled. rng: the sample's generator (MDRng.make_rng).
static func determinize(st: Dictionary, me: int, rng: Dictionary) -> Dictionary:
	var s: Dictionary = S.clone_state(st)
	s.rng = MDRng.next_u32(rng)
	var o: Dictionary = s.f[1 - me]
	var can: Array = canon(s, o.hand + o.draw)
	var ids: Array = []
	for i in can:
		ids.append(s.inst[i])
	var slots: Array = can.duplicate()
	slots.sort()
	s.inst = s.inst.duplicate()
	for j in slots.size():
		s.inst[slots[j]] = ids[j]
	var pool: Array = slots.duplicate()
	MDRng.shuffle(s, pool)
	var nh: int = o.hand.size()
	o.hand = pool.slice(0, nh)
	o.draw = pool.slice(nh)
	s.f[me].draw = canon(s, s.f[me].draw)
	MDRng.shuffle(s, s.f[me].draw)
	return s


## commit without the projection check (the plan came from enumerate_plans on the same hand)
static func fast_commit(s: Dictionary, pi: int, plan: Array) -> void:
	var slot: int = 0
	var f: Dictionary = s.f[pi]
	var cards: Array = []
	for x in plan:
		var c: Dictionary = O.card_of(s, x.iid)
		T.take(f, c, x.iid)
		cards.append({"iid": x.iid, "zone": x.zone, "start": slot, "width": T.width(c), "tell": c.tell, "timing": c.timing,
			"revealed": false, "resolved": false})
		slot += T.width(c)
	s.plan = {"pi": pi, "cards": cards}


## one sample of the plan: the opponent defends with react (st, d, k, opts) -> iid or null; never Reads.
static func simulate(st: Dictionary, me: int, plan: Array, rng: Dictionary, react: Callable, read_w = null) -> float:
	var s: Dictionary = determinize(st, me, rng)
	s.log = null
	if read_w != null:   # READCARD1: a bot's own value of a held Read (default 0.9; the never-Read bot: 0)
		s.readW = read_w
	fast_commit(s, me, plan)
	var k: int = 0
	while k < s.plan.cards.size() and s.over == null:
		if SL.slot_begin(s, k):
			var opts: Array = SL.react_window(s, k)
			if not opts.is_empty():
				SL.apply_react(s, k, react.call(s, 1 - me, k, opts), opts)
			SL.slot_finish(s, k)
		k += 1
	if s.over == null:
		T.end_pre(s)
		while T.needs_discard(s):
			T.apply_discard(s, T.default_discard(s, s.active))
		T.end_post(s)
	s.plan = null
	return evaluate(s, me)


static func _hurt(h: int, mx: int) -> float:
	return (mx - h) + 20.0 * pow(1.0 - float(h) / float(mx), 3.0)


static func _ground_skill(f: Dictionary) -> float:
	return 0.6 + 0.15 * f.s.grappling


static func side(st: Dictionary, p: int) -> float:
	var f: Dictionary = st.f[p]
	var R: Dictionary = st.rules
	var v: float = -(_hurt(f.head, R.head) * 1.3 + _hurt(f.body, R.body) * 1.0 + _hurt(f.legs, R.legs) * 0.9)
	v += 0.5 * mini(f.sta, 6) + 0.15 * maxi(0, f.sta - 6) - 1.2 * f.fat + 0.3 * f.hand.size() + float(st.get("readW", 0.9)) * f.reads + 0.15 * f.mom \
		+ 0.3 * S.recovery(st, f)
	var rx: int = 0
	for iid in f.hand:
		if O.card_of(st, iid).kind == "REACTION":
			rx += 1
	v += 0.5 * mini(rx, 3)
	if st.ground != null:
		var top: bool = st.ground.top == p
		v += (1 if top else -1) * POS[st.ground.pos] * (_ground_skill(f) if top else 1.0)
	if st.kd != null and st.kd.down == p:
		v -= 3
	if st.sub != null and st.sub.att == p:
		v += SUBV[mini(4, st.sub.progress)]
	if st.ground != null and st.ground.top == p and ((int(st.get("noDmg", 0)) >= int(st.rules.standNoDmg) - 1) if st.rules.get("standNoDmg", 0) else st.stall[p] >= 1):   # S610 STANDNODMG
		v -= 1.5
	if st.ground == null and st.kd == null:
		v += 2 * range_fit(st, p)
	if st.clinch:
		v += 0.5 * (f.s.wrestling - 3)
	if st.cage.on == p:
		v -= CG.weight(st) * st.cage.n   # CAGE1: the bots' value of a cage point
	v += 0.4 * J.judge_points(st.score[st.round - 1][p], J.PROFILES.BALANCED)
	if st.rules.get("sigStyle"):
		v += SIG.sig_value(st, p)   # SIGNATURE1: a held meter is worth what it buys
	if KD.on(st):
		v -= KD.side_cost(st, p)   # COMEBACK2: a knockdown's cost still to pay (places, a rattled head)
	return v


## the share of a fighter's attack cards (public decklist) legal at the current standing range (cached per deck + range)
static func range_fit(st: Dictionary, p: int) -> float:
	if not is_same(_fit_cards, st.C):
		_fit_cards = st.C
		_fit_cache = {}
	var r: String = "CLINCH" if st.clinch else st.range
	var key: String = ",".join(st.decks[p]) + r
	if _fit_cache.has(key):
		return _fit_cache[key]
	var n: int = 0
	var ok: int = 0
	for id in st.decks[p]:
		var c: Dictionary = st.C[id]
		var src: Array = c.source_positions
		if c.tell != "ATTACK" or c.kind == "FEINT" or not (src.has("STANDING") or src.has("CLINCH")):
			continue
		n += 1
		if (src.has("CLINCH") and (c.ranges.is_empty() or c.ranges.has("CLOSE"))) if r == "CLINCH" else (src.has("STANDING") and c.ranges.has(r)):
			ok += 1
	var v: float = float(ok) / float(n) if n else 0.0
	_fit_cache[key] = v
	return v


static func evaluate(st: Dictionary, me: int) -> float:
	if st.over != null:
		var w = st.over.get("winner")
		return 1e4 if w == me else (0.0 if w < 0 else -1e4)
	var v: float = side(st, me) - side(st, 1 - me)
	var bal: Dictionary = J.PROFILES.BALANCED
	for r in st.round - 1:
		if st.rules.get("mustScore", false):
			var e: Dictionary = J.round_edge(st.rules, st.score[r], bal)
			v += 0 if e.win < 0 else (3 if e.win == me else -3)
			continue
		var a: float = J.judge_points(st.score[r][me], bal)
		var b: float = J.judge_points(st.score[r][1 - me], bal)
		v += 3 if a > b else (-3 if a < b else 0)
	return v


## the immediate expected value of one card on a projection state (GREEDY): no opponent model
static func quick_ev(p: Dictionary, pi: int, c: Dictionary, zone) -> float:
	var f: Dictionary = p.f[pi]
	var od = O.odds_for(p, pi, c, zone)
	match c.kind:
		"STRIKE":
			var dm: int = c.dmg + S.pmod(f.s.power)
			return (od.hit / 100.0) * (maxi(0, dm) + 2 * od.crit / 100.0) * ZW[zone] + (1.5 if zone == "HEAD" and dm >= 5 else 0.0)
		"TAKEDOWN":
			return (od.chance / 100.0) * 5
		"CLINCH":
			return (od.chance / 100.0) * 1.2
		"PULL_GUARD":
			return (od.chance / 100.0) * (4 if f.s.grappling >= 4 else 0)
		"GROUND":
			return (od.chance / 100.0) * 2.5
		"SUB":
			return (od.chance / 100.0) * (4 + 3 * (p.sub.progress if p.sub != null and p.sub.att == pi else 0))
		"FOLLOW":
			return (od.chance / 100.0) * 3 if f.s.grappling >= 3 else -1.0
		"ESCAPE", "STANDUP":
			return (od.chance / 100.0) * 4
		"CAGE":
			return (od.chance / 100.0) * 1
		"MOMENTUM":
			return 0.9
		"DISENGAGE":
			return -1.0 if f.s.grappling + f.s.wrestling >= 7 else 1.5
		"RECOVERY":
			return 3.0 if f.sta <= 4 else 0.3
		"SETUP", "SPECIAL":
			return 0.0 if c.get("effect_id") == "STUDY" else 0.8   # READCARD1: GREEDY never Reads
		"FEINT":
			return 0.6
		"MOVE":
			return 0.8 * p.cage.n if c.get("effect_id") == "PIVOT_OUT" else 0.05
	return 0.0


## plan entries carry proj (MDTurn.enumerate_plans(..., true))
static func plan_ev(st: Dictionary, pi: int, plan: Array) -> float:
	var v: float = 0.0
	for x in plan:
		var c: Dictionary = O.card_of(st, x.iid)
		v += quick_ev(x.proj, pi, c, x.zone) - 0.25 * O.sta_cost(x.proj, pi, c)
	return v
