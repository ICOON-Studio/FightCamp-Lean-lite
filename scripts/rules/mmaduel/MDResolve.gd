extends RefCounted
## MMA Duel v1.2 strike and control resolution (MMAPORT1, S606): proto/mmaduel/engine/v12/resolve.mjs (roll, stop,
## applyDamage, the reaction contest, strike, control, the scored edge, Ride Clock). The slot lifecycle that calls
## these (the Read / reaction window, effects, moves) is MDSlot.gd.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const KD := preload("res://scripts/rules/mmaduel/MDKd2.gd")   # COMEBACK2: what a knockdown costs
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1 (off unless rules.cageBite)
const WR := preload("res://scripts/rules/mmaduel/MDWrestle.gd")   # WRESTLE0B grip rule (off unless a wr_ key is set)


static func roll(st: Dictionary, chance: int, kind: String) -> bool:
	if st.force != null:
		return st.force == "success" and kind != "crit"
	return MDRng.rand_int(st, 100) + 1 <= chance


static func roll_contest(st: Dictionary, margin: int, rc = null) -> String:
	if st.force != null:
		return "FAIL"
	var o: Dictionary = O.rx_odds(st, rc, margin) if rc != null else O.contest_odds(margin)
	var r: int = MDRng.rand_int(st, 100) + 1
	return "FULL" if r <= o.full else ("PARTIAL" if r <= o.full + o.partial else "FAIL")


static func stop(st: Dictionary, winner: int, method: String) -> void:
	if st.over != null:
		return
	st.over = {"winner": winner, "method": method, "round": st.round, "act": st.act, "actNo": st.actNo}
	S.log_ev(st, "OVER", st.over.duplicate())


static func _combo(f: Dictionary) -> void:
	f.combo = mini(3, f.combo + 1)


static func apply_damage(st: Dictionary, src: int, dst: int, zone: String, d: int) -> void:
	var t: Dictionary = st.f[dst]
	var zk: String = S.zkey(zone)
	t[zk] = maxi(0, t[zk] - d)
	st.score[st.round - 1][src].dmg[zone] += d
	S.log_ev(st, "DMG", {"p": src, "z": zone, "d": d})
	if zone == "LEGS" and not t.limp and S.limping(t):
		t.limp = true
		S.log_ev(st, "LIMPING", {"p": dst})
	if zone == "HEAD" and d >= st.rules.kdDamage and st.ground == null and st.kd == null:
		st.kd = {"down": dst, "by": src}
		st.clinch = false
		st.score[st.round - 1][src].kd += 1
		st.cage = {"on": -1, "n": 0}
		S.log_ev(st, "KNOCKDOWN", {"p": src})
		if KD.on(st) and KD.knockdown(st, src, dst):
			stop(st, src, "TKO_KD")   # COMEBACK2 KD3: the standing count
	if t.head <= 0:
		stop(st, src, "KO")
	elif t.body <= 0:
		stop(st, src, "TKO_BODY")
	elif t.legs <= 0:
		stop(st, src, "TKO_LEGS")


static func change_range(st: Dictionary, dir) -> void:
	if st.ground != null or st.kd != null:
		return
	if st.clinch:
		if dir == "AWAY":
			st.clinch = false
			st.range = "CLOSE"
		return
	var order: Array = ["LONG", "MID", "CLOSE"]
	st.range = order[clampi(order.find(st.range) + (-1 if dir == "AWAY" else 1), 0, 2)]


## READCARD1 (v14): a Read earned by play - at most one per source per activation, never above readsMax (a Read earned at
## the cap is logged with got 0). Every source is a rule key that is off in v12 / v13.
static func earn_read(st: Dictionary, p: int, src: String, n: int = 1) -> bool:
	var f: Dictionary = st.f[p]
	var tag: String = str(st.actNo) + ":" + src
	var earned: String = str(f.get("earned", ""))
	var mine: PackedStringArray = earned.split("|")
	if mine.has(tag):
		return false
	f.earned = (earned + "|" if mine[0] != "" and mine[0].begins_with(str(st.actNo) + ":") else "") + tag
	var got: int = maxi(0, mini(n, st.rules.readsMax - f.reads))
	f.reads += got
	S.log_ev(st, "READ_EARN", {"p": p, "src": src, "got": got})
	return got > 0


## the reaction contest (5): FULL / PARTIAL / FAIL from the published odds; a misfit FAILS
static func contest_rx(st: Dictionary, d: int, rc: Dictionary, c: Dictionary, zone, att: int, sure: bool) -> String:
	var fit = O.reaction_fits(st, rc, c, zone)
	var res: String
	if fit == null:
		res = "FAIL"
	elif sure:
		res = "FULL"
	else:
		res = roll_contest(st, O.reaction_score(st, d, rc, c, zone) - att, rc if st.rules.get("coverCap", false) else null)
	S.log_ev(st, "CONTEST", {"p": d, "card": rc.id, "vs": c.id, "res": res, "fit": fit != null, "fam": O.family_of(c, zone)})
	var E: int = int(st.rules.get("readEarnStop", 0))   # READCARD1: a FULL stop earns the defender a Read
	if E and res == "FULL" and (E == 2 or not rc.get("basic", false)) and (not sure or E == 3):
		earn_read(st, d, "stop")
	return res


## MMACORE4 SPECCOUNTER (specCounter, default 0): a FULL by a fitting specialist hits back N to the head, Read or not
static func spec_counters(st: Dictionary, rc: Dictionary, c: Dictionary, zone, res) -> bool:
	return bool(st.rules.get("specCounter", 0)) and res == "FULL" and not rc.get("basic", false) and O.reaction_fits(st, rc, c, zone) != null


## arm stakesSpecOnly: the Read payoff (a sure FULL + the hit back) only for a specialist card, never Basic Cover
static func staked(st: Dictionary, rc, sure: bool) -> bool:
	return sure and rc != null and not (st.rules.get("stakesSpecOnly", false) and rc.get("basic", false))


static func strike(st: Dictionary, a: int, c: Dictionary, zone, rc, sure0: bool) -> Dictionary:
	var d: int = 1 - a
	var f: Dictionary = st.f[a]
	var o: Dictionary = st.f[d]
	var sure: bool = staked(st, rc, sure0)
	var A: int = O.attack_score(st, a, c, true)
	var D: int = O.defense_score(st, d)
	var mit: int = 0
	var res = null
	if rc != null:
		res = contest_rx(st, d, rc, c, zone, A, sure)
		if sure and res == "FULL":
			apply_damage(st, d, a, "HEAD", st.rules.readStakes)
		elif spec_counters(st, rc, c, zone, res):
			apply_damage(st, d, a, "HEAD", st.rules.specCounter)
		if st.over != null:
			return {"res": res}
		if O.is_block(rc):
			mit = O.block_full(st, d, rc) if res == "FULL" else (rc.reaction.partial if res == "PARTIAL" else 0)
		elif res == "FULL":
			if rc.reaction.kind == "PARRY":
				f.offBal = true
			f.lastFamily = c.get("family")
			if st.rules.get("sigStyle"):
				SIG.sig_strike(st, a, c, zone, 0, res, false)
			return {"res": res}
		elif res == "PARTIAL":
			mit = rc.reaction.get("partial", 0)
	var hit: int = O.hit_chance(A, D)
	if st.log != null:
		S.log_ev(st, "ODDS", {"p": a, "card": c.id, "hit": hit, "crit": 100 if f.sureCrit else O.crit_chance(st, a, c)})
	if not roll(st, hit, "hit"):
		S.log_ev(st, "MISS", {"p": a, "card": c.id, "hit": hit})
		f.lastFamily = c.get("family")
		if st.rules.get("sigStyle"):
			SIG.sig_strike(st, a, c, zone, 0, res, true)
		return {"res": res, "miss": true}
	var crit: bool
	if f.sureCrit:
		crit = true
		f.sureCrit = 0
	else:
		crit = roll(st, O.crit_chance(st, a, c), "crit")
	var cb: int = c.get("combo_bonus", 0) if c.get("combo_bonus") != null else 0
	var dmg: int = c.dmg + S.pmod(f.s.power) + (2 if crit else 0) + (cb if cb and f.combo >= 1 else 0)
	if O.misfit_punished(st, rc, c, zone):
		dmg += st.rules.misfitPunish
		S.log_ev(st, "MISFIT_PUNISH", {"p": a, "card": c.id, "by": rc.id})
	if st.rules.get("sigStyle"):
		dmg += SIG.sig_dmg(st, a, c)   # SIGNATURE1 COMBO
	if f.arm.get("pwDmg", false) and c.get("family") == "PUNCH":
		dmg += 1
		f.arm.pwDmg = false
	dmg = maxi(0, dmg - mit)
	if G15.on(st):
		dmg = G15.soak(st, d, zone, dmg)   # GUARDPOOL1: the Guard / passive pool soaks
	if KD.on(st):
		dmg = KD.head_dmg(st, d, zone, dmg)   # COMEBACK2 KDR: a rattled head takes more
	if crit:
		S.log_ev(st, "CRIT", {"p": a, "card": c.id})
	apply_damage(st, a, d, zone, dmg)
	var EL: int = int(st.rules.get("readEarnLand", 0))   # READCARD1: 1 = a landed FAST strike earns a Read, 2 = any
	if EL and st.over == null and dmg > 0 and (EL == 2 or c.get("timing") == "FAST"):
		earn_read(st, a, "land")
	if st.rules.get("sigStyle") and st.over == null:
		SIG.sig_strike(st, a, c, zone, dmg, res, false)
	_combo(f)
	f.landed += 1
	f.lastFamily = c.get("family")
	if c.get("family") == "PUNCH":
		f.punches += 1
		if f.arm.get("pw", false) and f.punches == 2:
			f.arm.pwReady = true
			f.arm.pwDmg = true
	if zone == "LEGS":
		f.legHits += 1
		if f.arm.get("chop", false) and f.legHits == 2:
			o.chop = 2
	if zone == "BODY" and dmg > 0:
		f.bodyRound += dmg
		if f.roundArm.get("rib", false) and f.bodyRound >= 3:
			o.ribPen = 1
			f.roundArm.rib = false
	if f.arm.get("longline", false) and c.id == "teep":
		f.arm.longReady = true
	if c.get("family") == "GROUND_STRIKE" and dmg >= 1 and st.ground != null and st.ground.top == a:
		f.meaningful = true
		S.log_ev(st, "PROGRESS", {"p": a, "why": "gnp"})
	if rc != null and res == "FULL" and rc.reaction.get("counter", 0) and dmg == 0 and st.over == null:
		apply_damage(st, d, a, "LEGS", rc.reaction.counter)
	if c.get("cage_push", 0) and st.over == null and dmg > 0 and (rc == null or res == "FAIL"):
		S.add_cage(st, d, c.cage_push)
	elif st.rules.get("cageBite") != null and CG.land_push(st, rc, res, dmg):
		S.add_cage(st, d, CG.land_pts(st))   # CAGE1 land: a clean shot up close walks him back
	if c.get("push") != null and c.get("push") != "" and st.over == null:
		change_range(st, c.push)
	tape(st, f)
	return {"res": res, "dmg": dmg, "crit": crit}


static func tape(st: Dictionary, f: Dictionary) -> void:
	if not f.arm.get("tape", false) or f.landed < 2:
		return
	f.arm.tape = false
	while f.bonusDrawn < 2:
		if not S.draw_one(st, f):
			break
		f.bonusDrawn += 1


## a ground edge (patch 8): scored only the first time in the current ground sequence
static func edge(st: Dictionary, a: int, from: String, to: String) -> bool:
	var key: String = ("T" if st.ground.top == a else "B") + str(a) + ":" + from + ">" + to
	var fresh: bool = not st.rules.edgeFarm or not st.gseq.has(key)
	if fresh:
		st.gseq.append(key)
		st.score[st.round - 1][a].adv += 1
	else:
		S.log_ev(st, "EDGE_REPEAT", {"p": a, "key": key})
	return fresh


static func control(st: Dictionary, a: int, c: Dictionary, rc, sure0: bool) -> Dictionary:
	var d: int = 1 - a
	var f: Dictionary = st.f[a]
	var sure: bool = staked(st, rc, sure0)
	var att: int = O.ctrl_att(st, a, c, true)
	if G15.on(st):
		att = G15.ctrl_soak(st, d, c, att)   # GUARDPOOL1 guardCtrl
	var def: int = O.ctrl_def(st, d, c)
	var res = null
	if rc != null:
		res = contest_rx(st, d, rc, c, null, att, sure)
		if sure and res == "FULL":
			apply_damage(st, d, a, "HEAD", st.rules.readStakes)
		elif spec_counters(st, rc, c, null, res):
			apply_damage(st, d, a, "HEAD", st.rules.specCounter)
		if st.over != null:
			return {"res": res}
		if res == "FULL":
			if st.rules.get("sigStyle"):
				SIG.sig_sub_spent(st, a, c)
				SIG.sig_control(st, a, c, S.pos_of(st, a), false)
			if c.kind == "SUB" and st.sub != null and st.sub.att == a:
				st.sub.progress -= 1
				if st.sub.progress <= 0:
					st.sub = null
			if rc.reaction.get("away", false) and st.ground == null and st.kd == null:
				change_range(st, "AWAY")
			if rc.reaction.get("counter_body", 0):
				apply_damage(st, d, a, "BODY", rc.reaction.counter_body)
			if c.kind == "TAKEDOWN":
				f.defended = true
			if st.rules.get("wr_pullPrice", 0):
				WR.pull_failed(st, a, c)   # WRESTLE0 C: a stopped pull costs the puller
			f.lastFamily = "GRAPPLE"
			return {"res": res}
		if res == "PARTIAL":
			att -= 2
			if rc.reaction.get("fatigue", 0):
				f.fat = mini(st.rules.fatMax, f.fat + rc.reaction.fatigue)
		if O.misfit_punished(st, rc, c, null):
			att += st.rules.misfitPunish
			S.log_ev(st, "MISFIT_PUNISH", {"p": a, "card": c.id, "by": rc.id})
	var ch: int = O.ctrl_chance(st, a, c, att, def)
	if st.log != null:
		S.log_ev(st, "ODDS", {"p": a, "card": c.id, "chance": ch})
	f.lastFamily = "GRAPPLE"
	if not roll(st, ch, "ctrl"):
		S.log_ev(st, "FAILED", {"p": a, "card": c.id, "ch": ch})
		if st.rules.get("sigStyle"):
			SIG.sig_sub_spent(st, a, c)
			SIG.sig_control(st, a, c, S.pos_of(st, a), false)
		if c.kind == "TAKEDOWN":
			f.defended = true
		if st.rules.get("wr_pullPrice", 0):
			WR.pull_failed(st, a, c)   # WRESTLE0 C: a failed pull costs the puller
		return {"res": res, "failed": true}
	var sc: Dictionary = st.score[st.round - 1][a]
	var from: String = S.pos_of(st, a)
	var dest: String = O.dest_of(st, a, c)
	match c.kind:
		"TAKEDOWN":
			st.sub = null
			S.go_to(st, a, dest)
			st.gseq = []
			sc.td += 1
			f.meaningful = true
			_combo(f)
			if f.arm.get("ride", false):
				f.arm.ride = false
				ride_advance(st, a)
		"CLINCH":
			S.go_to(st, a, dest)
			_combo(f)
		"PULL_GUARD":
			st.sub = null
			S.go_to(st, a, dest)
			st.gseq = []
			_combo(f)
		"FOLLOW":
			S.go_to(st, a, dest)
			st.gseq = []
			sc.adv += 1
			f.meaningful = true
			_combo(f)
		"GROUND", "ESCAPE":
			var g0: String = st.ground.pos
			var top0: int = st.ground.top
			S.go_to(st, a, dest)
			st.sub = null
			_combo(f)
			var fresh: bool = edge(st, a, from, dest)
			var better: bool = st.ground.top == a and (top0 != a or S.RANK[st.ground.pos] > S.RANK[g0])
			if fresh and better and top0 == a:
				f.meaningful = true
				S.log_ev(st, "PROGRESS", {"p": a, "why": "advance", "to": dest})
			if fresh and st.ground.top == a and top0 != a:
				S.log_ev(st, "PROGRESS", {"p": a, "why": "sweep", "to": dest})
			if top0 != a:
				st.bottomProg = true
		"SUB":
			var gain: int = c.progress
			if f.roundArm.get("chainLock", false):
				gain += 1
				f.roundArm.chainLock = false
			if st.rules.get("sigStyle"):
				gain = SIG.sig_sub_gain(st, a, gain)   # SIGNATURE1 THREAT payoff
			if st.sub != null and st.sub.att == a:
				st.sub.progress += gain
			else:
				st.sub = {"att": a, "progress": gain, "type": c.get("sub")}
			sc.sub += gain
			_combo(f)
			if st.ground != null and st.ground.top == a:
				f.meaningful = true
				S.log_ev(st, "PROGRESS", {"p": a, "why": "sub"})
			else:
				st.bottomProg = true
			if st.sub.progress >= st.rules.subMax:
				stop(st, a, "SUBMISSION")
		"STANDUP":
			S.go_to(st, a, "STANDING", "CLOSE")
			st.stall = [0, 0]
		"CAGE":
			if st.range == "MID":
				st.range = "CLOSE"
			S.add_cage(st, d, CG.cut_pts(st) if st.rules.get("cageBite") != null else 1)   # CAGE1 cut: a harder push
			_combo(f)
	if st.rules.get("sigStyle"):
		SIG.sig_control(st, a, c, from, true)   # SIGNATURE1: THREAT / CONTROL
	S.log_ev(st, "CONTROL_OK", {"p": a, "card": c.id, "pos": S.here(st), "sub": st.sub.progress if st.sub != null else 0, "ch": ch})
	return {"res": res, "ok": true}


static func ride_advance(st: Dictionary, a: int) -> void:
	var nxt = {"OPEN_GUARD": "HALF_GUARD", "CLOSED_GUARD": "HALF_GUARD", "HALF_GUARD": "SIDE_CONTROL", "SIDE_CONTROL": "MOUNT"}.get(st.ground.pos)
	if nxt == null:
		return
	var c: Dictionary = {"kind": "GROUND", "control": 2}
	if roll(st, O.ctrl_chance(st, a, c, O.ctrl_att(st, a, c), O.ctrl_def(st, 1 - a, c)), "ctrl"):
		var from: String = S.pos_of(st, a)
		st.ground.pos = nxt
		if edge(st, a, from, nxt + "_TOP"):
			st.f[a].meaningful = true
		S.log_ev(st, "RIDE_ADVANCE", {"p": a, "pos": nxt})
