extends RefCounted
## MMA Duel v1.2 activation lifecycle (MMAPORT1, S606): proto/mmaduel/engine/v12/turn.mjs (start, availability,
## the commit check on the success / fail projections, the end with the referee stand-up, the round break) and
## enumeratePlans of v12/sim.mjs (every legal plan, in the JS order, capped at 180).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const J := preload("res://scripts/rules/mmaduel/MDJudges.gd")
const RES := preload("res://scripts/rules/mmaduel/MDResolve.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const A2 := preload("res://scripts/rules/mmaduel/MDAnswer2.gd")   # ANSWER3: a Read earns a second answer
const KD := preload("res://scripts/rules/mmaduel/MDKd2.gd")   # COMEBACK2: what a knockdown costs
const KEEP := ["TAKEDOWN", "PULL_GUARD", "GROUND", "SUB", "FOLLOW", "CLINCH"]


## S610 STANDNODMG: the health of both men (the no-damage stand-up count, engine v12/turn.mjs hpSum)
static func hp_sum(st: Dictionary) -> int:
	return int(st.f[0].head + st.f[0].body + st.f[0].legs + st.f[1].head + st.f[1].body + st.f[1].legs)


static func width(c: Dictionary) -> int:
	return maxi(1, c.ap)


static func start_activation(st: Dictionary) -> void:
	var a: int = st.active
	var f: Dictionary = st.f[a]
	var o: Dictionary = st.f[1 - a]
	st.actNo += 1
	var still: Array = []
	for cd in f.cooldown:
		cd.rem -= 1
		if cd.rem <= 0:
			f.discard.append(cd.iid)
		else:
			still.append(cd)
	f.cooldown = still
	f.sta = mini(st.rules.maxSta, f.sta + S.recovery(st, f))
	f.ribPen = 0
	if st.rules.get("sigStyle"):
		SIG.sig_start(st, a)   # SIGNATURE1: chain reset, Rhythm, Chop legs, Control drain
	for i in int(st.rules.drawPerAct):
		S.draw_one(st, f)
	f.combo = 0
	f.onceAct = []
	f.arm = {}
	f.punches = 0
	f.legHits = 0
	f.landed = 0
	f.bonusDrawn = 0
	f.usedBasics = []
	if st.rules.get("standNoDmg", 0):
		st.hp0 = hp_sum(st)   # S610 STANDNODMG
	f.meaningful = false
	f.spent = false
	f.exposed = false
	f.focus = 0
	f.lastFamily = null
	o.token = 1
	if A2.on(st):
		A2.turn_start(st, o)   # ANSWER2/3: answersPerTurn tokens
	if G15.on(st):
		G15.turn_start(st)   # GUARDPOOL1: last turn's pool is lost, the passive pool is set
	if st.log != null:
		var ids: Array = []
		for i in f.hand:
			ids.append(st.inst[i])
		S.log_ev(st, "START", {"p": a, "sta": f.sta, "fat": f.fat, "mom": f.mom, "reads": [st.f[0].reads, st.f[1].reads],
			"hand": ",".join(ids), "at": S.pos_of(st, a), "range": st.range, "cage": st.cage.n if st.cage.on == a else 0, "limp": S.limping(f)})


static func _attack(c: Dictionary) -> bool:
	return c.tell == "ATTACK" and c.kind != "FEINT"


## what the active fighter could do at commit time (patch 1.2's activation classes)
static func availability(st: Dictionary, pi: int) -> Dictionary:
	var f: Dictionary = st.f[pi]
	var out: Dictionary = {"card": false, "basic": false, "attack": false}
	for iid in f.hand:
		var c: Dictionary = O.card_of(st, iid)
		if O.can_play(st, pi, c):
			out.card = true
			if _attack(c):
				out.attack = true
	for iid in f.basics:
		var c2: Dictionary = O.card_of(st, iid)
		if O.can_play(st, pi, c2):
			out.basic = true
			if _attack(c2):
				out.attack = true
	return out


## the AVAIL line's class of this plan
static func avail_class(st: Dictionary, a: int, av: Dictionary, plan: Array) -> Dictionary:
	var atk: bool = false
	var basic_only: bool = not plan.is_empty()
	for x in plan:
		if _attack(O.card_of(st, x.iid)):
			atk = true
		if not st.f[a].basics.has(x.iid):
			basic_only = false
	var cls: String
	if not av.card and not av.basic:
		cls = "forced_idle"
	elif plan.is_empty():
		cls = "voluntary_pass"
	elif atk:
		cls = "attack"
	elif not av.attack:
		cls = "no_attack"
	else:
		cls = "chose_no_attack"
	return {"p": a, "cls": cls, "card": av.card, "basic": av.basic, "attack": av.attack, "basicOnly": basic_only}


static func _proj(st: Dictionary, pi: int, force: String) -> Dictionary:
	var p: Dictionary = S.clone_state(st)
	p.force = force
	p.plan = {"pi": pi, "cards": []}
	return p


## checkPlan: '' = legal, else the reason. plan = [{iid, zone}] in strip order.
static func check_plan(st: Dictionary, pi: int, plan: Array) -> String:
	var f: Dictionary = st.f[pi]
	var R: Dictionary = st.rules
	var ap: int = 0
	var slots: int = 0
	var seen: Dictionary = {}
	for x in plan:
		if seen.has(x.iid):
			return "card twice"
		seen[x.iid] = true
		if not f.hand.has(x.iid) and not f.basics.has(x.iid):
			return "not in hand"
		var c: Dictionary = O.card_of(st, x.iid)
		ap += c.ap
		slots += width(c)
	if ap > R.ap + SIG.sig_ap(st, pi):
		return "AP cap"
	if slots > (KD.slots_of(st, pi) if KD.on(st) else R.slots):   # COMEBACK2 KDB: fewer places after a knockdown
		return "slots"
	var P: Array = [_proj(st, pi, "success"), _proj(st, pi, "fail")]
	for i in plan.size():
		var c: Dictionary = O.card_of(st, plan[i].iid)
		var z = plan[i].get("zone")
		if (not c.zones.has(z)) if not c.zones.is_empty() else (z != null):
			return "bad target " + c.id
		var ok: bool = false
		for p in P:
			if p.over != null or O.can_play(p, pi, c):
				ok = true
		if not ok:
			return "illegal %s at slot %d" % [c.id, i + 1]
		for p in P:
			if p.over != null:
				continue
			take(p.f[pi], c, plan[i].iid)
			p.plan.cards.append({"iid": plan[i].iid, "zone": z, "tell": c.tell, "timing": c.timing, "start": 0, "width": width(c)})
			SL.resolve_auto(p, i)
	return ""


static func take(f: Dictionary, c: Dictionary, iid: int) -> void:
	if c.get("basic", false):
		f.usedBasics.append(c.id)
	else:
		S.js_remove(f.hand, iid)
	if c.get("once_act", false):
		f.onceAct.append(c.id)
	if c.get("once_round", false):
		f.onceRound.append(c.id)
	if c.get("once_fight", false):
		f.onceFight.append(c.id)


## commitPlan after a passed check_plan: the cards leave the hand onto the strip, the COMMIT line.
static func apply_plan(st: Dictionary, pi: int, plan: Array) -> void:
	var slot: int = 0
	var cards: Array = []
	var ap: int = 0
	var tells: Array = []
	var names: Array = []
	for x in plan:
		var c: Dictionary = O.card_of(st, x.iid)
		take(st.f[pi], c, x.iid)
		var z = x.get("zone")
		var s: Dictionary = {"iid": x.iid, "zone": z, "start": slot, "width": width(c), "tell": c.tell, "timing": c.timing,
			"revealed": false, "resolved": false}
		slot += width(c)
		cards.append(s)
		ap += c.ap
		tells.append(c.tell[0] + c.timing[0] + str(s.width))
		names.append(st.inst[x.iid] + (":" + z if z != null and z != "" else ""))
	st.plan = {"pi": pi, "cards": cards}
	if st.log != null:
		S.log_ev(st, "COMMIT", {"p": pi, "ap": ap, "tells": " ".join(tells), "cards": " ".join(names)})


## endActivation, before the hand-limit discards
static func end_pre(st: Dictionary) -> void:
	st.f[1 - st.active].token = 0
	if st.rules.get("sigStyle"):
		SIG.sig_end(st, st.active)   # SIGNATURE1: Control +1, the full chain for Rhythm


static func needs_discard(st: Dictionary) -> bool:
	return st.f[st.active].hand.size() > st.rules.handLimit


static func apply_discard(st: Dictionary, pick) -> void:
	var f: Dictionary = st.f[st.active]
	var k: int = f.hand.find(pick) if pick != null else -1
	f.discard.append(f.hand.pop_at(k if k >= 0 else 0))


## endActivation, after the discards: fatigue, the referee stand-up (patch 8), the END line
static func end_post(st: Dictionary) -> void:
	var a: int = st.active
	var f: Dictionary = st.f[a]
	var o: Dictionary = st.f[1 - a]
	var R: Dictionary = st.rules
	if f.sta == 0 and f.spent:
		f.fat = mini(R.fatMax, f.fat + 1)
	if f.sureCrit:
		f.sureCrit -= 1
	f.chop = 0
	o.offBal = false
	f.exposed = false
	f.focus = 0
	if st.kd != null and st.kd.down == a:
		st.kd = null
		st.range = "MID"
		S.log_ev(st, "KD_RETREAT", {"p": a})
	if KD.on(st):
		KD.end_turn(st, a)   # COMEBACK2 KDB: his places come back after his turn
	if R.get("standNoDmg", 0):   # S610 STANDNODMG (owner: no damage in 3 turns in a row, either man's, = the referee stands them up)
		if st.ground != null:
			var work: bool = hp_sum(st) < int(st.get("hp0", 0)) or (R.get("standProg", 0) and (f.meaningful or st.bottomProg))   # standProg: a submission step or a better position is work too
			st.noDmg = 0 if work else int(st.get("noDmg", 0)) + 1
			st.bottomProg = false
			if st.noDmg >= int(R.standNoDmg):
				var top: int = st.ground.top
				var bot: Dictionary = st.f[1 - top]
				st.ground = null
				st.sub = null
				st.clinch = false
				st.range = "CLOSE"
				st.stall = [0, 0]
				st.gseq = []
				st.noDmg = 0
				bot.mom = mini(R.momMax, bot.mom + 1)
				S.log_ev(st, "REF_STANDUP", {"top": top})
		else:
			st.noDmg = 0
	elif st.ground != null and st.ground.top == a:
		st.stall[a] = 0 if (f.meaningful or (R.stallBoth and st.bottomProg)) else st.stall[a] + 1
		st.bottomProg = false
		if st.stall[a] >= R.standAfter + (SIG.sig_stall(st, a) if R.get("sigStyle") else 0):
			st.ground = null
			st.sub = null
			st.clinch = false
			st.range = "CLOSE"
			st.stall[a] = 0
			st.gseq = []
			o.mom = mini(R.momMax, o.mom + 1)
			S.log_ev(st, "REF_STANDUP", {"top": a})
	else:
		st.stall[a] = 0
	S.log_ev(st, "END", {"p": a, "sta": f.sta, "fat": f.fat, "at": S.here(st)})


## the AI's / auto discard (defaultDiscard): the least useful card of the hand
static func default_discard(st: Dictionary, pi: int) -> int:
	var f: Dictionary = st.f[pi]
	var seen: Dictionary = {}
	var worst: int = 0
	var wv: float = INF
	for i in f.hand.size():
		var c: Dictionary = O.card_of(st, f.hand[i])
		seen[c.kind] = int(seen.get(c.kind, 0)) + 1
		var n: int = seen[c.kind]
		var v: float
		if c.kind == "REACTION":
			v = 4.0 if n <= 2 else 1.5
		elif c.kind == "STRIKE":
			v = 1.0 + c.dmg
		elif KEEP.has(c.kind):
			v = 5.0 if maxi(f.s.wrestling, f.s.grappling) >= 4 else 1.2
		elif c.kind == "ESCAPE" or c.kind == "STANDUP":
			v = 3.0
		elif c.kind == "MOVE" or c.kind == "CAGE":
			v = 2.5 if n <= 1 else 0.8
		else:
			v = 2.0 if n <= 1 else 0.7
		if v < wv:
			wv = v
			worst = i
	return f.hand[worst]


static func advance(st: Dictionary) -> void:
	st.act += 1
	if st.act < st.order.size():
		st.active = st.order[st.act]
		return
	var R: Dictionary = st.rules
	S.log_ev(st, "ROUND_END", {"sta": [st.f[0].sta, st.f[1].sta], "fat": [st.f[0].fat, st.f[1].fat],
		"hp": [[st.f[0].head, st.f[0].body, st.f[0].legs], [st.f[1].head, st.f[1].body, st.f[1].legs]], "at": S.here(st)})
	if R.get("mustScore", false):   # MMACORE4: momentum at the bell
		for p in 2:
			st.score[st.round - 1][p].mom = st.f[p].mom
	if st.round >= R.rounds:
		if R.get("mustScore", false) or R.get("boutTiebreak", false):
			J.decide_bout13(st)
		else:
			J.decide_bout(st)
		return
	if R.get("readEarnRound", 0):   # READCARD1: the round's winner on the balanced card earns readEarnRound Reads
		var R2: Dictionary = R.duplicate()
		R2.mustScore = true
		var e: Dictionary = J.round_edge(R2, st.score[st.round - 1], J.PROFILES.BALANCED)
		if e.win >= 0:
			RES.earn_read(st, e.win, "round", R.readEarnRound)
	for f in st.f:
		f.sta = mini(R.maxSta, f.sta + R.breakSta)
		f.fat = maxi(0, f.fat - R.breakFat)
		f.mom = maxi(0, f.mom - R.breakMom)
		f.reads = mini(R.readsMax, f.reads + R.readsPerRound)
		f.onceRound = []
		f.roundArm = {}
		f.recycled = []
		f.bodyRound = 0
	if R.get("sigStyle"):
		SIG.sig_break(st)   # SIGNATURE1: meter decay at the break
	if KD.on(st):
		KD.round_end(st)   # COMEBACK2 KDR: the rattle wears off at the bell
	if st.kd != null:
		st.kd = null
		st.range = "MID"
	st.cage = {"on": -1, "n": 0}
	if R.resetStandingAtBreak:
		st.ground = null
		st.clinch = false
		st.sub = null
		st.range = "MID"
		st.stall = [0, 0]
		st.gseq = []
	st.round += 1
	st.act = 0
	st.order = S.round_order(st)
	st.active = st.order[0]
	st.score.append(S.new_round_score())


## enumeratePlans (v12/sim.mjs): every legal plan up to the AP / slot caps, built on the success and fail projections
## (a card is legal if it is legal on either), in the JS order; [] (pass) first. Entries are {iid, zone}.
## with_proj (the bots' GREEDY, MMAPORT2): each entry also carries proj, the projection just before the card resolves.
static func enumerate_plans(st: Dictionary, pi: int, cap: int = 180, with_proj: bool = false) -> Array:
	var ctx: Dictionary = {"out": [[]], "cap": cap, "st": st, "pi": pi, "proj": with_proj}
	_rec(ctx, [_proj(st, pi, "success"), _proj(st, pi, "fail")], [], 0, 0)
	return ctx.out


static func _step(p: Dictionary, pi: int, c: Dictionary, iid: int, z, ap: int, with_proj: bool) -> Array:
	var q: Dictionary = S.clone_state(p)
	take(q.f[pi], c, iid)
	q.plan.cards.append({"iid": iid, "zone": z, "start": ap, "width": width(c), "tell": c.tell, "timing": c.timing})
	var proj = S.clone_state(q) if with_proj else null
	SL.resolve_auto(q, q.plan.cards.size() - 1)
	return [q, proj]


static func _stale(p: Dictionary) -> Dictionary:
	var q: Dictionary = S.clone_state(p)
	q.over = {"stale": true}
	return q


static func _rec(ctx: Dictionary, ps: Array, plan: Array, ap: int, sl: int) -> void:
	if ctx.out.size() >= ctx.cap:
		return
	var live = null
	for p in ps:
		if p.over == null:
			live = p
			break
	if live == null:
		return
	var st: Dictionary = ctx.st
	var pi: int = ctx.pi
	var seen: Dictionary = {}
	for iid in live.f[pi].hand + live.f[pi].basics:
		var c: Dictionary = O.card_of(st, iid)
		if seen.has(c.id) or c.kind == "REACTION" or ap + c.ap > st.rules.ap + SIG.sig_ap(st, pi) or sl + width(c) > (KD.slots_of(st, pi) if KD.on(st) else st.rules.slots):
			continue
		seen[c.id] = true
		var ok_s: bool = ps[0].over == null and O.can_play(ps[0], pi, c)
		var ok_f: bool = ps[1].over == null and O.can_play(ps[1], pi, c)
		if not ok_s and not ok_f:
			continue
		for z in (c.zones if not c.zones.is_empty() else [null]):
			var s = _step(ps[0], pi, c, iid, z, ap, ctx.proj) if ok_s else null
			var f = _step(ps[1], pi, c, iid, z, ap, ctx.proj) if ok_f else null
			var np: Array = plan + [{"iid": iid, "zone": z, "proj": (s if s != null else f)[1]} if ctx.proj else {"iid": iid, "zone": z}]
			ctx.out.append(np)
			if ctx.out.size() >= ctx.cap:
				return
			_rec(ctx, [s[0] if s != null else _stale(ps[0]), f[0] if f != null else _stale(ps[1])], np, ap + c.ap, sl + width(c))
