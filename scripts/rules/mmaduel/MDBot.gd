extends RefCounted
## MMA Duel bots (MMAPORT2, S606): proto/mmaduel/engine/v12/bots.mjs, bot for bot. The game's opponent is
##   var bot = MDBot.new("LOOKAHEAD", seed, {})
##   var p = MDRules.pending(st); if p.who == bot_seat: answer(st, p) -> the argument MDRules.commit / read / react / discard takes
## Kinds: LOOKAHEAD (k1 3, k2 8, top 6; opts reads / react / oracle / k1 / k2 / top), LOOKAHEAD_NOREAD, LOOKAHEAD_NOREACT,
## LOOKAHEAD_ORACLE (control arm: peeks), GREEDY, REACTIVE, RANDOM, DEFEND (alias DEFENDER: the patch-12.4 always-defend
## baseline), ATTACK_NODEF. The bot sees the bout only through MDView (tells, revealed cards, public piles, history) and
## its own hand; its sampling uses its own generator (seeded like run.mjs: hashSeed(boutSeed, 'a' | 'b')), never the
## bout's. A discard is the engine's default_discard (the JS bots have none).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const T := preload("res://scripts/rules/mmaduel/MDTurn.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const SIM := preload("res://scripts/rules/mmaduel/MDSim.gd")
const DEF := preload("res://scripts/rules/mmaduel/MDBotDef.gd")
const V := preload("res://scripts/rules/mmaduel/MDView.gd")

const KINDS := ["LOOKAHEAD", "LOOKAHEAD_NOREAD", "LOOKAHEAD_NOREACT", "LOOKAHEAD_ORACLE", "GREEDY", "REACTIVE", "RANDOM",
	"DEFEND", "DEFENDER", "ATTACK_NODEF"]

var kind: String
var rng: Dictionary
var k1: int = 3
var k2: int = 8
var top: int = 6
var reads: bool = true
var oracle: bool = false
var reacts: bool = true
var read_w = null   ## READCARD1 readW: the bot's value of a held Read (null = 0.9)
var last_ms: float = 0.0   ## the time the last commit decision took (the timing check)


func _init(bot_kind: String = "LOOKAHEAD", seed: int = 0, opts: Dictionary = {}) -> void:
	kind = "DEFEND" if bot_kind == "DEFENDER" else bot_kind
	if not KINDS.has(kind):
		push_error("MDBot: unknown kind " + bot_kind)
		kind = "LOOKAHEAD"
	rng = MDRng.make_rng(seed)
	k1 = int(opts.get("k1", 3))
	k2 = int(opts.get("k2", 8))
	top = int(opts.get("top", 6))
	reads = bool(opts.get("reads", kind != "LOOKAHEAD_NOREAD"))
	oracle = bool(opts.get("oracle", kind == "LOOKAHEAD_ORACLE"))
	reacts = bool(opts.get("react", kind != "LOOKAHEAD_NOREACT"))
	read_w = opts.get("readW")


## the answer to MDRules.pending(st): commit -> [{iid, zone}], read -> slot or null, react -> iid or null, discard -> iid
func answer(st: Dictionary, p: Dictionary):
	match p.what:
		"commit":
			var t0: int = Time.get_ticks_usec()
			var plan: Array = commit(st, p.who)
			last_ms = (Time.get_ticks_usec() - t0) / 1000.0
			return plan
		"read":
			return read(st, p.who, p.k)
		"react":
			return react(st, p.who, p.k, p.opts)
		"discard":
			return T.default_discard(st, p.who)
	return null


func commit(st: Dictionary, pi: int) -> Array:
	match kind:
		"LOOKAHEAD", "LOOKAHEAD_NOREAD", "LOOKAHEAD_NOREACT", "LOOKAHEAD_ORACLE":
			return _lookahead(st, pi)
		"GREEDY", "REACTIVE":
			return greedy_commit(st, pi)
		"RANDOM":
			var P: Array = T.enumerate_plans(st, pi)
			return SIM.strip_plan(P[MDRng.int_of(rng, P.size())])
		"DEFEND":
			for p in T.enumerate_plans(st, pi):
				if p.size() == 1 and ["RECOVERY", "STANDUP", "ESCAPE"].has(O.card_of(st, p[0].iid).kind) and st.f[pi].sta < 8:
					return SIM.strip_plan(p)
			return []
		"ATTACK_NODEF":
			return _attack_nodef(st, pi)
	return []


func read(st: Dictionary, d: int, k: int):
	match kind:
		"LOOKAHEAD", "LOOKAHEAD_NOREAD", "LOOKAHEAD_NOREACT", "LOOKAHEAD_ORACLE":
			return DEF.def_read(st, d, k, reads and not oracle, oracle) if reacts else null
		"RANDOM":
			if MDRng.float_of(rng) > 0.2:
				return null
			var cur: int = V.current_slot(st, k)
			return cur + MDRng.int_of(rng, 4 - cur)
		"DEFEND":
			var cs: int = V.current_slot(st, k)
			return cs if V.public_strip(st)[cs].tell == "ATTACK" else null
	return null


func react(st: Dictionary, d: int, k: int, opts: Array):
	match kind:
		"LOOKAHEAD", "LOOKAHEAD_NOREAD", "LOOKAHEAD_NOREACT", "LOOKAHEAD_ORACLE":
			return DEF.def_react(st, d, k, opts, oracle) if reacts else null
		"REACTIVE":
			return DEF.def_react(st, d, k, opts, false)
		"GREEDY":
			return DEF.tell_react(st, d, k, opts)
		"RANDOM":
			return opts[MDRng.int_of(rng, opts.size())] if MDRng.float_of(rng) < 0.5 else null
		"DEFEND":
			var r = V.read_card(st, k)
			if r == null:
				return opts[0]
			for x in opts:
				if O.reaction_fits(st, O.card_of(st, x), st.C[r.id], r.zone) != null:
					return x
			return null
	return null


## LOOKAHEAD: every legal plan x k1 determinized samples, the top plans x k2 more; the opponent in the samples is the
## tell defender. Ties keep the enumeration order (the JS sort is stable: sorted here by value, then index).
func _lookahead(st: Dictionary, pi: int) -> Array:
	var plans: Array = T.enumerate_plans(st, pi)
	if plans.size() == 1:
		return []
	var seeds1: Array = []
	for i in k1:
		seeds1.append(MDRng.next_u32(rng))
	var react_cb: Callable = Callable(DEF, "tell_react")
	var scored: Array = []
	for i in plans.size():
		var sp: Array = SIM.strip_plan(plans[i])
		var v: float = 0.0
		for s in seeds1:
			v += SIM.simulate(st, pi, sp, MDRng.make_rng(s), react_cb, read_w)
		scored.append({"sp": sp, "v": v / k1, "i": i})
	scored.sort_custom(func(x, y): return x.v > y.v or (x.v == y.v and x.i < y.i))
	var seeds2: Array = []
	for i in k2:
		seeds2.append(MDRng.next_u32(rng))
	var best: Dictionary = scored[0]
	var bv: float = -INF
	for j in mini(top, scored.size()):
		var e: Dictionary = scored[j]
		var v2: float = e.v * k1
		for x in seeds2:
			v2 += SIM.simulate(st, pi, e.sp, MDRng.make_rng(x), react_cb, read_w)
		v2 /= k1 + k2
		if v2 > bv:
			bv = v2
			best = e
	return best.sp


## GREEDY (and REACTIVE's offence): the plan with the best immediate expected value, the pass if none beats 0
static func greedy_commit(st: Dictionary, pi: int) -> Array:
	var best: Array = []
	var bv: float = 0.0
	for p in T.enumerate_plans(st, pi, 180, true):
		var v: float = SIM.plan_ev(st, pi, p)
		if v > bv:
			bv = v
			best = p
	return SIM.strip_plan(best)


## designer baseline (12.4): always attack, target-aware, no defence
static func _attack_nodef(st: Dictionary, pi: int) -> Array:
	var o: Dictionary = st.f[1 - pi]
	var R: Dictionary = st.rules
	var zw: Dictionary = {"HEAD": 1 + (1 - float(o.head) / R.head) * 2, "BODY": 1 + (1 - float(o.body) / R.body) * 2,
		"LEGS": 1 + (1 - float(o.legs) / R.legs) * 2}
	var best: Array = []
	var bv: float = 0.0
	for p in T.enumerate_plans(st, pi):
		var v: float = 0.0
		for x in p:
			var c: Dictionary = O.card_of(st, x.iid)
			if c.kind == "STRIKE":
				v += (c.dmg + 0.5) * zw[x.zone]
			elif c.tell == "ATTACK" and c.kind != "FEINT":
				v += 2
			elif c.kind == "MOVE":
				v += 0.1
		if v > bv:
			bv = v
			best = p
	return SIM.strip_plan(best)
