extends RefCounted
## MMA Duel v1.2 slot lifecycle (MMAPORT1, S606): resolveSlot of proto/mmaduel/engine/v12/resolve.mjs, cut at the
## two places it asks the defender (the Read loop, the reaction window), so the game can ask the player there:
## slot_begin -> [apply_read]* -> react_window -> [apply_react] -> slot_finish. resolve_auto is the no-controller path
## (commit projections, bots' simulations). Effects (special) and moves live here too.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const RES := preload("res://scripts/rules/mmaduel/MDResolve.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const A2 := preload("res://scripts/rules/mmaduel/MDAnswer2.gd")   # ANSWER3: a Read earns a second answer
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1 (off unless rules.cageBite)


static func special(st: Dictionary, a: int, c: Dictionary) -> void:
	var f: Dictionary = st.f[a]
	match c.get("effect_id"):
		"FOCUS":
			f.focus += c.amount
		"RECYCLE":
			var best: int = -1
			var bv: int = -1
			for i in f.discard.size():
				var iid: int = f.discard[i]
				var x: Dictionary = O.card_of(st, iid)
				if x.kind == "REACTION" or f.recycled.has(iid):
					continue
				var v: int = x.dmg * 2 + (x.get("control", 0) if x.get("control") != null else 0) * 2 + x.ap
				if v > bv:
					bv = v
					best = i
			if best >= 0:
				var got: int = f.discard.pop_at(best)
				f.hand.append(got)
				f.recycled.append(got)
		"TAPE":
			f.arm.tape = true
			RES.tape(st, f)
		"SURE_CRIT":
			f.sureCrit = 2
		"PRESSURE_WAVE":
			f.arm.pw = true
			if f.punches >= 2:
				f.arm.pwReady = true
				f.arm.pwDmg = true
		"PERFECT_READ":
			f.roundArm.perfectRead = true
		"LONGLINE":
			f.arm.longline = true
		"RIB_TAX":
			f.roundArm.rib = true
			if f.bodyRound >= 3:
				st.f[1 - a].ribPen = 1
				f.roundArm.rib = false
		"RIDE_CLOCK":
			f.arm.ride = true
		"CHAIN_LOCK":
			f.roundArm.chainLock = true
		"CHOP_DOWN":
			f.arm.chop = true
			if f.legHits >= 2:
				st.f[1 - a].chop = 2
		"SWITCH_STANCE":
			f.arm.switch = true
		"PRESSURE_BURST":
			f.mom -= c.mom
			f.momSpent += c.mom
			f.arm.burst = c.amount
			S.log_ev(st, "MOM_SPENT", {"p": a, "card": c.id})
		"CHAIN_DRIVE":
			f.mom -= c.mom
			f.momSpent += c.mom
			f.arm.chain = c.amount
			S.log_ev(st, "MOM_SPENT", {"p": a, "card": c.id})
		"PIVOT_OUT":
			st.cage = {"on": -1, "n": 0}
			S.log_ev(st, "PIVOT_OUT", {"p": a})
		"STUDY":   # READCARD1: the Read card (content_v14 on)
			var am = c.get("amount")
			RES.earn_read(st, a, "study", am if am else 1)


static func move(st: Dictionary, a: int, c: Dictionary) -> void:
	if c.get("effect_id") != null and c.get("effect_id") != "":
		special(st, a, c)
		return
	if c.get("clinch_break", 0) and st.clinch:   # Step Back from the clinch: a contested break (H5)
		var ch: int = O.ctrl_chance(st, a, c, O.ctrl_att(st, a, c), O.ctrl_def(st, 1 - a, c))
		if RES.roll(st, ch, "ctrl"):
			st.clinch = false
			st.range = "CLOSE"
			S.log_ev(st, "CLINCH_BREAK", {"p": a, "ch": ch})
		else:
			S.log_ev(st, "FAILED", {"p": a, "card": c.id, "ch": ch})
		return
	var dir = c.get("dir")
	RES.change_range(st, dir if dir != null and dir != "" else null)
	if dir == "AWAY" and st.cage.on == a and st.cage.n > 0:
		st.cage.n -= 1


## The k-th committed card starts: fizzle check, stamina, the SLOT line. false = it fizzled (the slot is done).
static func slot_begin(st: Dictionary, k: int) -> bool:
	var P: Dictionary = st.plan
	var a: int = P.pi
	var f: Dictionary = st.f[a]
	var s: Dictionary = P.cards[k]
	var c: Dictionary = O.card_of(st, s.iid)
	var basic: bool = c.get("basic", false)
	s.resolved = true
	var cost: int = O.sta_cost(st, a, c)
	if not O.legal_now(st, a, c):
		s.fizzled = true
		s.revealed = true
		if not basic:
			f.discard.append(s.iid)
		S.log_ev(st, "FIZZLE", {"p": a, "card": c.id, "at": S.pos_of(st, a)})
		st.hist.append({"p": a, "card": c.id, "zone": s.zone, "k": k, "tell": s.tell, "timing": s.timing, "at": S.here(st), "r": st.round, "fizzled": true})
		return false
	s.paid = cost   # RULEFIX1 A: the screen shows his breath without this cost until the card is shown (PCRuleFix.shown_sta)
	f.sta -= cost
	if cost > 0:
		f.spent = true
	if st.rules.get("sigStyle"):
		SIG.sig_paid(st, a, c)   # SIGNATURE1: a step / escape taxed by his meter
	if f.arm.get("switchDisc", false):
		f.arm.switchDisc = false
	var at: String = S.here(st)
	st.slot_ctx = {"at": at, "prevFam": f.lastFamily, "rc": null, "readHere": bool(s.get("readBy", false)), "n": 0}
	S.log_ev(st, "SLOT", {"p": a, "k": k, "card": c.id, "zone": s.zone, "sta": f.sta, "at": at, "basic": basic})
	return true


## One Read by the defender: sl = the strip slot (0-3) or null. true = the Read landed (the loop may ask again).
static func apply_read(st: Dictionary, k: int, sl) -> bool:
	var P: Dictionary = st.plan
	var d: int = 1 - P.pi
	var o: Dictionary = st.f[d]
	var j: int = -1
	if sl != null:
		for i in P.cards.size():
			var x: Dictionary = P.cards[i]
			if sl >= x.start and sl < x.start + x.width:
				j = i
				break
	if j < k or P.cards[j].revealed:
		return false
	o.reads -= 1
	if A2.on(st):
		A2.read_spent(st, d)   # ANSWER2/3: the Read opens the second answer (BX2: feeds his chain)
	P.cards[j].revealed = true
	P.cards[j].readBy = true
	if j == k:
		st.slot_ctx.readHere = true
	S.log_ev(st, "READ", {"p": d, "k": j, "card": st.inst[P.cards[j].iid], "zone": P.cards[j].zone})
	return true


## The defender's options: legal reaction cards in hand + Basic Cover (always, with the token).
static func react_options(st: Dictionary, d: int) -> Array:
	var o: Dictionary = st.f[d]
	var opts: Array = []
	for i in o.hand:
		var c: Dictionary = O.card_of(st, i)
		if c.kind == "REACTION" and O.reaction_legal(st, d, c):
			opts.append(i)
	for i in o.basics:
		var c2: Dictionary = O.card_of(st, i)
		if c2.kind == "REACTION" and O.reaction_legal(st, d, c2) and cover_left(st, d):
			opts.append(i)
	if st.rules.get("cageBite") != null:   # CAGE1: he must pay the cage price
		var op2: Array = []
		for i in opts:
			if o.sta >= CG.rx_plus(st, d, O.card_of(st, i)) + (G15.breath_of(st, O.card_of(st, i)) if G15.on(st) else 0):
				op2.append(i)
		opts = op2
	return G15.filter_opts(st, d, opts) if G15.on(st) else opts   # GUARDPOOL1: Guard cards by their key, breath


## MMACORE4 COVER1 (coverPerRound, default 0 = no limit): Basic Cover this many times a round
static func cover_left(st: Dictionary, d: int) -> bool:
	var n: int = st.rules.get("coverPerRound", 0)
	return not n or int(st.f[d].roundArm.get("cover", 0)) < n


## The reaction window of slot k (an ATTACK tell only): the options (empty = nobody is asked) + the RXOPP line.
static func react_window(st: Dictionary, k: int) -> Array:
	var P: Dictionary = st.plan
	var d: int = 1 - P.pi
	var s: Dictionary = P.cards[k]
	if s.tell != "ATTACK":
		return []
	var c: Dictionary = O.card_of(st, s.iid)
	var opts: Array = SIG.sig_opts(st, d, c, react_options(st, d)) if st.f[d].token > 0 else []
	if A2.on(st) and not opts.is_empty():
		opts = A2.filter(st, d, opts, c)   # ANSWER2/3: the second answer's limits
	if st.log != null:
		var fit: bool = false
		var spec: bool = false
		for i in opts:
			if O.reaction_fits(st, O.card_of(st, i), c, s.zone) != null:
				fit = true
				if not O.card_of(st, i).get("basic", false):
					spec = true
		var tok: bool = st.f[d].token > 0 and (not A2.on(st) or A2.used(st, d) == 0 or opts.size() > 0)
		S.log_ev(st, "RXOPP", {"p": d, "token": tok, "fit": fit, "spec": spec})
	return opts


## The defender's answer: pick = one of opts or null (no reaction).
static func apply_react(st: Dictionary, k: int, pick, opts: Array) -> void:
	if pick == null or not opts.has(pick):
		return
	var P: Dictionary = st.plan
	var d: int = 1 - P.pi
	var o: Dictionary = st.f[d]
	var c: Dictionary = O.card_of(st, P.cards[k].iid)
	var rc: Dictionary = O.card_of(st, pick)
	o.token -= 1
	o.offBal = false
	if A2.on(st):
		A2.answered(st, d)   # ANSWER2/3: count it
	if st.rules.get("sigStyle"):
		SIG.sig_reacted(st, d, rc)   # SIGNATURE1: a slip taxed by Chop
	if rc.get("basic", false) and st.rules.get("coverPerRound", 0):
		o.roundArm.cover = int(o.roundArm.get("cover", 0)) + 1
	if not rc.get("basic", false):
		S.js_remove(o.hand, pick)
		o.discard.append(pick)
	if st.rules.get("cageBite") != null:   # CAGE1: an answer on the cage costs breath
		var cb: int = CG.rx_plus(st, d, rc)
		if cb:
			o.sta = maxi(0, o.sta - cb)
			S.log_ev(st, "CAGE_BITE", {"p": d, "card": rc.id, "sta": cb})
	st.slot_ctx.rc = rc
	var ev: Dictionary = {"p": d, "card": rc.id, "vs": c.id, "k": k, "read": st.slot_ctx.readHere}
	if A2.on(st):
		ev.n = A2.used(st, d)
		ev.sta = o.sta
	S.log_ev(st, "REACT", ev)


## The card does what it does, then it is parked (cooldown / discard; a basic stays with the fighter).
static func slot_finish(st: Dictionary, k: int) -> void:
	var P: Dictionary = st.plan
	var a: int = P.pi
	var d: int = 1 - a
	var f: Dictionary = st.f[a]
	var o: Dictionary = st.f[d]
	var s: Dictionary = P.cards[k]
	var c: Dictionary = O.card_of(st, s.iid)
	var ctx: Dictionary = st.slot_ctx
	var rc = ctx.rc
	var read_here: bool = ctx.readHere
	var stakes: bool = bool(st.rules.readStakes) and read_here
	var rcx = G15.after_react(st, d, rc) if G15.on(st) else rc   # GUARDPOOL1: breath, GUARD_SET; a Guard is no contest
	s.revealed = true
	var out = null
	match c.kind:
		"STRIKE":
			out = RES.strike(st, a, c, s.zone, rcx, stakes)
		"FEINT":
			if rc != null:
				f.mom = mini(st.rules.momMax, f.mom + 1)
				S.log_ev(st, "BAITED", {"p": a, "by": rc.id})
			else:
				f.exposed = true
				if st.rules.get("readEarnFeint", 0):
					RES.earn_read(st, a, "feint")
			f.lastFamily = "FEINT"
		"MOVE":
			move(st, a, c)
		"RECOVERY":
			f.sta = mini(st.rules.maxSta, f.sta + c.amount)
			f.fat = maxi(0, f.fat - 1)
		"SETUP", "SPECIAL", "MOMENTUM":
			special(st, a, c)
		"DISENGAGE":
			S.go_to(st, a, "STANDING", "CLOSE")
			st.stall = [0, 0]
			S.log_ev(st, "DISENGAGE", {"p": a})
		_:
			out = RES.control(st, a, c, rcx, stakes)
	if rc != null and read_here and out != null and out.res == "FULL" and o.roundArm.get("perfectRead", false):
		for i in o.discard.size():
			if O.card_of(st, o.discard[i]).kind == "REACTION":
				o.hand.append(o.discard.pop_at(i))
				o.roundArm.perfectRead = false
				break
	var prev = ctx.prevFam
	if f.arm.get("switch", false) and not f.arm.get("switchUsed", false) and prev != null and prev != "" \
			and ((prev == "GRAPPLE") != (f.lastFamily == "GRAPPLE")):
		f.arm.switchDisc = true
		f.arm.switchUsed = true
	st.hist.append({"p": a, "card": c.id, "zone": s.zone, "k": k, "tell": s.tell, "timing": s.timing, "at": ctx.at, "r": st.round,
		"read": read_here, "rx": rc.id if rc != null else null})
	if not c.get("basic", false):
		if c.get("cd", 0) > 0:
			f.cooldown.append({"iid": s.iid, "rem": c.cd})
		else:
			f.discard.append(s.iid)


## resolveSlot with no controller (or under st.force): no Read, no reaction.
static func resolve_auto(st: Dictionary, k: int) -> void:
	if slot_begin(st, k):
		slot_finish(st, k)
