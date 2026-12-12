extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/options.mjs - what the screen offers and the numbers it shows. Every list is the
## engine's own legality (MDTurn.check_plan, MDSlot.react_options, the Read rule) and every number is MDOdds on the engine's
## own projection. No second formula.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const T := preload("res://scripts/rules/mmaduel/MDTurn.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const SIM := preload("res://scripts/rules/mmaduel/MDSim.gd")
const V := preload("res://scripts/rules/mmaduel/MDView.gd")
const DEF := preload("res://scripts/rules/mmaduel/MDBotDef.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const WR := preload("res://scripts/rules/mmaduel/MDWrestle.gd")   # WRESTLE0B grip rule
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const A2 := preload("res://scripts/rules/mmaduel/MDAnswer2.gd")   # ANSWER3: a Read earns a second answer
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")   # COMEBACK2: 2 places after a knockdown


## the two projections check_plan walks (every roll succeeds / fails), after the cards already on the strip
static func projections(st: Dictionary, pi: int, plan: Array) -> Array:
	var out: Array = []
	for force in ["success", "fail"]:
		var p: Dictionary = S.clone_state(st)
		p.force = force
		p.plan = {"pi": pi, "cards": []}
		var i: int = 0
		while i < plan.size() and p.over == null:
			var c: Dictionary = O.card_of(p, plan[i].iid)
			T.take(p.f[pi], c, plan[i].iid)
			p.plan.cards.append({"iid": plan[i].iid, "zone": plan[i].zone, "tell": c.tell, "timing": c.timing, "start": 0, "width": T.width(c)})
			SL.resolve_auto(p, i)
			i += 1
		out.append(p)
	return out


static func plan_ap(st: Dictionary, plan: Array) -> int:
	var n: int = 0
	for x in plan:
		n += O.card_of(st, x.iid).ap
	return n


static func plan_slots(st: Dictionary, plan: Array) -> int:
	var n: int = 0
	for x in plan:
		n += T.width(O.card_of(st, x.iid))
	return n


## where the player clicks for a card: his head / body / legs, the floor (steps), or yourself
static func target_of(c: Dictionary, zone) -> String:
	match c.kind:
		"STRIKE":
			return "legs" if zone == "LEGS" else ("body" if zone == "BODY" else "head")
		"FEINT":
			return "head"
		"TAKEDOWN":
			return "body" if c.id == "bodylock_throw" else "legs"
		"SUB":
			return "body" if c.id == "armbar" else "head"
		"CLINCH", "PULL_GUARD", "GROUND", "FOLLOW", "CAGE":
			return "body"
		"MOVE", "DISENGAGE":
			return "floor"
	return "self"


## the numbers of one card at the moment it would resolve (the success projection; the fail one when only legal there)
static func card_numbers(st: Dictionary, pi: int, plan: Array, iid: int, zone, P = null) -> Dictionary:
	if P == null:
		P = projections(st, pi, plan)
	var c: Dictionary = O.card_of(st, iid)
	var base: Dictionary = P[0] if P[0].over == null and O.can_play(P[0], pi, c) else P[1]
	var q: Dictionary = S.clone_state(base)
	T.take(q.f[pi], c, iid)
	var od = O.odds_for(q, pi, c, zone)
	var f: Dictionary = q.f[pi]
	var out: Dictionary = {"sta": O.sta_cost(q, pi, c), "mom": int(c.get("mom", 0) if c.get("mom") else 0), "ap": c.ap, "ev": SIM.quick_ev(q, pi, c, zone)}
	if c.kind == "STRIKE":
		out.hit = od.hit
		out.crit = od.crit
		var cb = c.get("combo_bonus")
		out.dmg = maxi(0, c.dmg + S.pmod(f.s.power) + (int(cb) if cb and f.combo >= 1 else 0))
		out.critDmg = out.dmg + 2
	elif od != null and typeof(od) == TYPE_DICTIONARY and od.get("chance") != null:
		out.chance = od.chance
	return out


static func _goes_on_plays(P: Array, pi: int, c: Dictionary) -> bool:
	for p in P:
		if p.over == null and O.can_play(p, pi, c):
			return true
	return false

## every card + target the player may add now (each passes check_plan with the cards already on the strip)
static func plan_options(st: Dictionary, pi: int, plan: Array) -> Array:
	var f: Dictionary = st.f[pi]
	var used: Dictionary = {}
	for x in plan:
		used[x.iid] = true
	var seen: Dictionary = {}
	var out: Array = []
	var P: Array = projections(st, pi, plan)
	for iid in f.hand + f.basics:
		var c: Dictionary = O.card_of(st, iid)
		if used.has(iid) or c.kind == "REACTION" or seen.has(c.id):
			continue
		var any: bool = false
		for zone in (c.zones if not c.zones.is_empty() else [null]):
			if T.check_plan(st, pi, plan + [{"iid": iid, "zone": zone}]) != "":
				continue
			# v0.607.4 (owner S607: "why i have option to standup from standing position ?"): after a strip card that could end
			# the fight the engine calls any card legal; offer a later card only if a projection where the fight goes on can play it
			if not plan.is_empty() and not _goes_on_plays(P, pi, c):
				continue
			any = true
			out.append({"iid": iid, "id": c.id, "card": c, "zone": zone, "target": target_of(c, zone),
				"n": card_numbers(st, pi, plan, iid, zone, P), "ifWorks": rely_on(st, pi, plan, c, P)})
		if any:
			seen[c.id] = true
	return out


## a card legal only if an earlier strip card works names that card and its chance (S606)
static func rely_on(st: Dictionary, pi: int, plan: Array, c: Dictionary, P = null):
	if P == null:
		P = projections(st, pi, plan)
	if plan.is_empty() or P[1].over != null or O.can_play(P[1], pi, c) or P[0].over != null or not O.can_play(P[0], pi, c):
		return null
	# S617 (owner on Follow Down "ONLY IF STUDY HIM WORKS": "wtf is follow down doing here ?"): a card for a man who is DOWN names the
	# strike that would drop him, never the last card on the strip
	if (P[0].kd == null) != (P[1].kd == null):
		for i in range(plan.size() - 1, -1, -1):
			var K0: Array = projections(st, pi, plan.slice(0, i + 1))
			var K1: Array = projections(st, pi, plan.slice(0, i))
			if (K0[0].kd == null) != (K1[0].kd == null):
				return {"name": str(O.card_of(st, plan[i].iid).name).trim_suffix(" (basic)"), "chance": null, "drops": true}
	for i in range(plan.size() - 1, -1, -1):
		var Q: Array = projections(st, pi, plan.slice(0, i + 1))
		if S.pos_of(Q[0], pi) != S.pos_of(Q[1], pi) or Q[0].range != Q[1].range or bool(Q[0].clinch) != bool(Q[1].clinch):
			var pc: Dictionary = O.card_of(st, plan[i].iid)
			var n: Dictionary = card_numbers(st, pi, plan.slice(0, i), plan[i].iid, plan[i].zone)
			return {"name": str(pc.name).trim_suffix(" (basic)"), "chance": n.get("chance", n.get("hit"))}
	var pc2: Dictionary = O.card_of(st, plan[-1].iid)
	return {"name": str(pc2.name).trim_suffix(" (basic)"), "chance": null}


static func _ev(o: Dictionary) -> float:
	return o.n.ev - 0.25 * o.n.sta


## the options at a target, the one the bots' own value (quickEV less breath) rates best first (stable, as the JS sort)
static func for_target(opts: Array, target: String) -> Array:
	var xs: Array = []
	for i in opts.size():
		if opts[i].target == target:
			xs.append([opts[i], i])
	xs.sort_custom(func(a, b): return _ev(a[0]) > _ev(b[0]) or (_ev(a[0]) == _ev(b[0]) and a[1] < b[1]))
	return xs.map(func(x): return x[0])


## HINT off: a target's cards in a plain order (cheapest first, then by name) so the list suggests nothing
static func plain_for(opts: Array, target: String) -> Array:
	var xs: Array = []
	for i in opts.size():
		if opts[i].target == target:
			xs.append([opts[i], i])
	xs.sort_custom(func(a, b):
		var x: Dictionary = a[0]
		var y: Dictionary = b[0]
		if x.card.ap != y.card.ap:
			return x.card.ap < y.card.ap
		if x.n.sta != y.n.sta:
			return x.n.sta < y.n.sta
		if x.card.name != y.card.name:
			return str(x.card.name).naturalnocasecmp_to(str(y.card.name)) < 0
		if str(x.zone) != str(y.zone):
			return str(x.zone).naturalnocasecmp_to(str(y.zone)) < 0
		return a[1] < b[1])
	return xs.map(func(x): return x[0])


static func target_opts(opts: Array, target: String, hints: bool) -> Array:
	return for_target(opts, target) if hints else plain_for(opts, target)


static func best_for(opts: Array, target: String):
	var l: Array = for_target(opts, target)
	return l[0] if not l.is_empty() else null


## keep a plan legal after a card was taken out or swapped
static func repair(st: Dictionary, pi: int, plan: Array) -> Array:
	var out: Array = []
	for x in plan:
		if T.check_plan(st, pi, out + [x]) == "":
			out.append(x)
	return out


## why a card in the hand cannot go on the strip now - two or three plain words
static func why_not(st: Dictionary, pi: int, plan: Array, iid: int) -> String:
	var c: Dictionary = O.card_of(st, iid)
	var f: Dictionary = st.f[pi]
	if c.kind == "REACTION":
		return "his turn only"
	for x in plan:
		if x.iid == iid:
			return "on the strip"
	if plan_ap(st, plan) + c.ap > st.rules.ap:
		return "no points left"
	if plan_slots(st, plan) + T.width(c) > KDC.places_of(st, pi):
		return "knocked down: 2 places" if KDC.places_of(st, pi) < int(st.rules.slots) else "no slot left"
	if c.get("once_round", false) and f.onceRound.has(c.id):
		return "once a round"
	if c.get("once_fight", false) and f.onceFight.has(c.id):
		return "once a fight"
	# RULEFIX1 E: read it where the fight goes on (the success projection can end it: a KO ahead leaves no reason there)
	var pp: Array = projections(st, pi, plan)
	var p: Dictionary = pp[0]
	for x2 in pp:
		if x2.over == null:
			p = x2
			break
	if p.over != null:
		return "the strip can end the fight first"
	var at: String = S.pos_of(p, pi)
	# REVIEWFIX1 D6: these reasons are read where the strip leaves you, so with cards on the strip they say so
	var r: String = _why_place(p, pi, c, at)
	if r == "":
		return "not now"
	return r + (" after strip" if not plan.is_empty() and strip_moves(r) else "")


## the reasons a strip card can change (where you stand, the range, your breath) - only these get "after strip" (options.mjs STRIP_MOVES)
static func strip_moves(r: String) -> bool:
	if r.begins_with("needs momentum") or r.begins_with("needs the cage") or r.begins_with("needs him knocked"):
		return false
	for k in ["needs", "on the", "not in", "pass his", "too tired", "already"]:
		if r.begins_with(k):
			return true
	return false


## REVIEWFIX1 D4: a card refused for where you are names what it needs, in the position box's own words (web/options.mjs posNeed)
static func _grounded(x: String) -> bool:
	return x.ends_with("_TOP") or x.ends_with("_BOTTOM")


static func pos_need(c: Dictionary, at: String) -> String:
	var src: Array = c.source_positions
	if src.has("OVER_DOWNED"):
		return "needs him knocked down"
	if src.has("KNOCKED_DOWN"):
		return "only when you are down"
	var g: bool = false
	var top: Array = []
	var bot: bool = false
	for x in src:
		if _grounded(str(x)):
			g = true
		if str(x).ends_with("_TOP"):
			top.append(str(x).trim_suffix("_TOP"))
		if str(x).ends_with("_BOTTOM"):
			bot = true
	var s: bool = src.has("STANDING")
	var cl: bool = src.has("CLINCH")
	if not g:
		if at == "CLINCH" and s:
			return "not in the clinch"
		return "needs the clinch" if cl and not s else "on the feet only"
	if not s and not cl and not _grounded(at):
		return "on the ground only"
	if not top.is_empty() and not bot and at.ends_with("_BOTTOM"):
		return "needs you on top"
	if bot and top.is_empty() and at.ends_with("_TOP"):
		return "needs you underneath"
	var past: bool = not top.is_empty()
	for x in top:
		if ["OPEN_GUARD", "CLOSED_GUARD"].has(x):   # from half guard or better = "past his guard" seen from open / closed guard
			past = false
	if past and (at == "OPEN_GUARD_TOP" or at == "CLOSED_GUARD_TOP"):
		return "pass his guard first"
	var names: Array = []
	for x in src:
		if _grounded(str(x)):
			var nm2: String = str(W.pos_name(str(x).trim_suffix("_TOP").trim_suffix("_BOTTOM"))).to_lower()
			if not names.has(nm2):
				names.append(nm2)
	return "needs " + " or ".join(names.slice(0, 2)) + (" or better" if names.size() > 2 else "")


static func _why_place(p: Dictionary, pi: int, c: Dictionary, at: String) -> String:
	if not c.source_positions.has(at):
		return pos_need(c, at)
	var pl: String = "CLOSE" if p.clinch else p.range
	if not c.ranges.is_empty() and (at == "STANDING" or at == "CLINCH") and not c.ranges.has(pl):
		return "needs " + " or ".join(c.ranges)
	if p.rules.get("wr_pullNeedsGrip", 0) and WR.grip_blocked(p, pi, c):
		return WR.GRIP_WHY   # WRESTLE0B: the grip rule
	if c.get("retreat", false) and S.pinned(p, pi):
		return "back on the cage"
	if (c.get("requires_status", []) if c.get("requires_status") != null else []).has("CAGE_PRESSURE") and not S.pressured(p, pi):
		return "needs the cage"
	if int(c.get("mom", 0) if c.get("mom") else 0) > p.f[pi].mom:
		return "needs momentum"
	if p.f[pi].sta < O.sta_cost(p, pi, c):
		return "too tired"
	if c.kind == "MOVE" and c.get("dir") == "CLOSER":
		return "already close"
	if c.kind == "MOVE" and c.get("dir") == "AWAY":
		return "already far"
	return ""


## the slots a Read may uncover now: the card resolving now or a later one, not uncovered yet
static func read_options(st: Dictionary, d: int, k: int) -> Array:
	if st.f[d].reads <= 0:
		return []
	var out: Array = []
	for j in st.plan.cards.size():
		var s: Dictionary = st.plan.cards[j]
		if j >= k and not s.get("revealed", false):
			out.append(s.start)
	return out


static func _guard_view(st: Dictionary, g: Dictionary) -> Dictionary:
	return {"guard": g.n, "perHit": int(st.rules.get("guardPerHit", 0)), "ctrl": int(st.rules.get("guardCtrl", 0))}


## the contest of reaction rc against the card now resolving (FULL / PARTIAL / FAIL) - a known card only
static func contest_view(st: Dictionary, d: int, k: int, rc_iid: int) -> Dictionary:
	var a: int = 1 - d
	var s: Dictionary = st.plan.cards[k]
	var c: Dictionary = O.card_of(st, s.iid)
	var rc: Dictionary = O.card_of(st, rc_iid)
	var zone = s.zone
	var g = G15.guard_of(st, rc)
	if g != null:
		var gv: Dictionary = _guard_view(st, g)
		gv.merge({"fit": true, "full": 0, "partial": 0, "fail": 0, "fam": O.family_of(c, zone)})
		return gv
	var fit = O.reaction_fits(st, rc, c, zone)
	if fit == null:
		return {"fit": false, "full": 0, "partial": 0, "fail": 100, "fam": O.family_of(c, zone)}
	var sure: bool = bool(st.rules.readStakes) and bool(s.get("readBy", false)) and not (st.rules.get("stakesSpecOnly", false) and rc.get("basic", false))
	if sure:
		return {"fit": true, "sure": true, "full": 100, "partial": 0, "fail": 0, "back": st.rules.readStakes, "fam": O.family_of(c, zone)}
	var m: int = O.reaction_score(st, d, rc, c, zone) - O.attack_score(st, a, c, false) if c.kind == "STRIKE" else O.reaction_score(st, d, rc, c, zone) - O.ctrl_att(st, a, c)
	var o: Dictionary = O.rx_odds(st, rc, m) if st.rules.get("coverCap", false) else O.contest_odds(m)
	var sc = st.rules.get("specCounter", 0)
	return {"fit": true, "sure": false, "full": o.full, "partial": o.partial, "fail": o.get("fail", 100 - o.full - o.partial),
		"back": sc if not rc.get("basic", false) and sc else 0, "fam": O.family_of(c, zone)}


## what a FULL / PARTIAL of rc does to that kind of card
static func answer_effect(st: Dictionary, d: int, rc_iid: int, c) -> Dictionary:
	var rc: Dictionary = O.card_of(st, rc_iid)
	var R: Dictionary = rc.reaction
	if c != null and c.kind != "STRIKE":
		return {"full": "stopped", "partial": "-12% to him"}
	var part = R.get("partial", 0)
	if O.is_block(rc):
		return {"full": "-" + str(O.block_full(st, d, rc)) + " dmg", "partial": "-" + str(part if part else 0) + " dmg"}
	return {"full": "no hit", "partial": "-" + str(part if part else 0) + " dmg"}


## a hidden card: the share of what he may hold (the bots' own belief) that this answer fits, and the FULL chance over it
static func blind_view(st: Dictionary, d: int, k: int, rc_iid: int) -> Dictionary:
	var a: int = 1 - d
	var t: int = V.current_slot(st, k)
	var info: Dictionary = V.public_strip(st)[t]
	var rc: Dictionary = O.card_of(st, rc_iid)
	var g = G15.guard_of(st, rc)
	if g != null:
		var n: int = 0
		for j in st.plan.cards.size():
			if j >= k and st.plan.cards[j].tell == "ATTACK":
				n += 1
		var gv: Dictionary = _guard_view(st, g)
		gv.attacks = n
		return gv
	var fit: float = 0.0
	var full: float = 0.0
	for b in DEF.belief(st, a, info, st.decks[a]):
		if O.reaction_fits(st, rc, b.c, b.z) == null:
			continue
		fit += b.w
		var att: int = O.attack_score(st, a, b.c, false) if b.c.kind == "STRIKE" else O.ctrl_att(st, a, b.c)
		var m: int = O.reaction_score(st, d, rc, b.c, b.z) - att
		full += b.w * (O.rx_odds(st, rc, m) if st.rules.get("coverCap", false) else O.contest_odds(m)).full
	return {"fit": roundi(100.0 * fit), "full": roundi(full)}


## the answers the engine will offer at this slot (react_options with the token), one per card id (sig_opts with k)
static func answer_options(st: Dictionary, d: int, k = null) -> Array:
	if st.f[d].token <= 0:
		return []
	var raw: Array = SL.react_options(st, d)
	var opts: Array = raw
	var c = null
	if k != null and st.plan != null and k < st.plan.cards.size():
		c = O.card_of(st, st.plan.cards[k].iid)
		opts = SIG.sig_opts(st, d, c, raw)
	if A2.on(st) and not opts.is_empty():
		opts = A2.filter(st, d, opts, c)   # ANSWER3: the second answer only after a Read (and the chain rule)
	var seen: Dictionary = {}
	var out: Array = []
	for iid in opts:
		var id: String = st.inst[iid]
		if not seen.has(id):
			seen[id] = true
			out.append(iid)
	return out


## RULEFIX1 B: what the screen OFFERS - from public information only. While his card is hidden, an answer his card alone would forbid
## (Basic Cover against a full-threat submission) is still offered: picked, it does nothing and says why once his card is shown
## (PCRuleFix.refused_why). answer_options stays the engine's own offer (the bots, the tests).
static func offer_options(st: Dictionary, d: int, k: int) -> Array:
	if st.plan == null or k >= st.plan.cards.size() or st.plan.cards[k].get("revealed", false) or st.f[d].token <= 0:
		return answer_options(st, d, k)
	var opts: Array = SIG.sig_opts(st, d, {"kind": "HIDDEN"}, SL.react_options(st, d))
	if A2.on(st) and not opts.is_empty():
		opts = A2.filter(st, d, opts, O.card_of(st, st.plan.cards[k].iid))
	var seen: Dictionary = {}
	var out: Array = []
	for iid in opts:
		var id: String = st.inst[iid]
		if not seen.has(id):
			seen[id] = true
			out.append(iid)
	return out


## why Basic Cover is not offered at this slot, or "" - RULEFIX1 B: only once his card is shown (before that it names his card)
static func cover_gone(st: Dictionary, d: int, k: int) -> String:
	if st.f[d].token <= 0 or st.plan == null or k >= st.plan.cards.size() or not st.plan.cards[k].get("revealed", false):
		return ""
	if A2.on(st) and A2.used(st, d) >= 1:
		return ""   # ANSWER3: a second answer says its own why (PCAnswer3.second_why)
	var bc := func(l: Array) -> bool:
		for i in l:
			if st.inst[i] == "basic_cover":
				return true
		return false
	if bc.call(SL.react_options(st, d)) and not bc.call(answer_options(st, d, k)):
		return "NO BASIC COVER: his Submission threat is full - only a real answer card stops this one"
	return ""


## ANSWER3: the engine's chain rule holds at slot k (his Combo chain has a link: no second answer here)
static func chain_blocks(st: Dictionary, d: int, k: int) -> bool:
	if not A2.on(st) or not st.rules.get("answer2Chain", 0) or st.plan == null or k >= st.plan.cards.size():
		return false
	return A2.chained(st, 1 - d, O.card_of(st, st.plan.cards[k].iid))
