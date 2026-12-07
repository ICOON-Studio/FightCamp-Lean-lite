extends RefCounted
## Puncher's Chance rules v15 (MMAPORT3, S607): the four style meters of SIGNATURE1, proto/mmaduel/engine/v15s/sig.mjs, line
## for line. Reached only when st.rules.sigStyle is set (fighter id -> COMBO / CHOP / CONTROL / THREAT, read from the content's
## signatures by MDContent.load_tune), so v12 / v13 / v14 never call them. METER p kind v when a meter moves; METER_PAY p kind
## what n when it changes the fight.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")

const KINDS := ["COMBO", "CHOP", "CONTROL", "THREAT"]
const SWITCH := {"COMBO": "sigCombo", "CHOP": "sigChop", "CONTROL": "sigControl", "THREAT": "sigThreat"}


## the kind fighter p builds, or null (switch off, or his seat masked by sigMask)
static func kind_of(st: Dictionary, p: int):
	var R: Dictionary = st.rules
	var ss = R.get("sigStyle")
	if not ss:
		return null
	var k = ss.get(st.f[p].id)
	if k == null or k == "" or not R.get(SWITCH[k], 0):
		return null
	var mask = R.get("sigMask")
	if mask and not mask[p]:
		return null
	return k


static func _max_of(R: Dictionary, k: String) -> int:
	return R.comboMax if k == "COMBO" else (R.chopMax if k == "CHOP" else (R.ctlMax if k == "CONTROL" else R.thrMax))


static func meter(st: Dictionary, p: int) -> int:
	return int(st.f[p].get("sigV", 0))


static func _set_m(st: Dictionary, p: int, k: String, v: int) -> void:
	var f: Dictionary = st.f[p]
	var n: int = maxi(0, mini(_max_of(st.rules, k), v))
	if n == int(f.get("sigV", 0)):
		return
	f.sigV = n
	S.log_ev(st, "METER", {"p": p, "kind": k, "v": n})


static func _pay(st: Dictionary, p: int, k: String, what: String, n) -> void:
	S.log_ev(st, "METER_PAY", {"p": p, "kind": k, "what": what, "n": n})


## the chain bonus on a landed punch (after the hit roll, before mitigation)
static func sig_dmg(st: Dictionary, a: int, c: Dictionary) -> int:
	if kind_of(st, a) != "COMBO" or c.get("family") != "PUNCH":
		return 0
	var v: int = meter(st, a)
	if not v:
		return 0
	_pay(st, a, "COMBO", "dmg", v * st.rules.comboDmg)
	return v * st.rules.comboDmg


## after a strike resolves: res = the contest result (null = unanswered), dmg = damage done
static func sig_strike(st: Dictionary, a: int, c: Dictionary, zone, dmg: int, res, missed: bool) -> void:
	var ka = kind_of(st, a)
	if ka == "COMBO" and c.get("family") == "PUNCH":
		if missed or res == "FULL":
			_set_m(st, a, "COMBO", 0)
		elif dmg > 0:
			_set_m(st, a, "COMBO", meter(st, a) + 1)
	elif ka == "COMBO" and (missed or res == "FULL"):
		_set_m(st, a, "COMBO", 0)
	if kind_of(st, a) == "CHOP" and c.get("family") == "KICK" and (zone == "LEGS" or st.rules.get("chopFrom", 0)) and dmg > 0 \
			and res != "FULL":
		_set_m(st, a, "CHOP", meter(st, a) + 1)


## breath (MDOdds.sta_cost): + for the victim's steps / escapes, - for the kickboxer's own leg kicks
static func sig_cost(st: Dictionary, pi: int, c: Dictionary) -> int:
	var R: Dictionary = st.rules
	var o: int = 1 - pi
	var x: int = 0
	if c.kind == "REACTION":
		return 0
	var ko = kind_of(st, o)
	if ko == "CHOP" and R.get("chopHis", 0) and c.get("family") == "KICK" and meter(st, o) >= R.chopAt:
		x += R.chopHis
	if ko == "CHOP" and c.kind == "MOVE" and meter(st, o) >= R.chopAt:
		x += R.chopCost
		if not R.get("chopStack", 0) and c.get("retreat", false) and S.limping(st.f[pi]):
			x = maxi(0, x - 1)
	if ko == "CONTROL" and under(st, pi) and _escape_card(st, pi, c):
		x += _ctl_cost(st, o)
	if R.get("chopKick", 0) and kind_of(st, pi) == "CHOP" and meter(st, pi) >= R.chopAt and c.get("family") == "KICK" \
			and c.zones.has("LEGS"):
		x -= R.chopKick
	return x


static func _ctl_cost(st: Dictionary, w: int) -> int:
	return mini(st.rules.ctlCostMax, floori(float(meter(st, w)) / float(st.rules.ctlStep)))


static func _in_guard(st: Dictionary) -> bool:
	return st.ground.pos == "OPEN_GUARD" or st.ground.pos == "CLOSED_GUARD"


## on his back under the wrestler, or his back on the cage
static func under(st: Dictionary, pi: int) -> bool:
	var cg = st.rules.get("ctlGuard", 0)
	if st.ground != null and st.ground.top != pi and not (cg and _in_guard(st) and meter(st, 1 - pi) < cg):
		return true
	return st.ground == null and st.cage.on == pi and st.cage.n > 0


static func _escape_card(st: Dictionary, pi: int, c: Dictionary) -> bool:
	if st.ground != null:
		return c.kind == "ESCAPE" or c.kind == "STANDUP"
	return (c.kind == "MOVE" and (c.get("retreat", false) or c.get("effect_id") == "PIVOT_OUT")) or bool(c.get("clinch_break", 0))


## the breath a paid answer costs the defender (CHOP: slips and other EVADE answers)
static func sig_rx_cost(st: Dictionary, d: int, rc: Dictionary) -> int:
	var o: int = 1 - d
	if rc.reaction.kind == "EVADE" and kind_of(st, o) == "CHOP" and meter(st, o) >= st.rules.chopAt:
		return st.rules.chopCost
	return 0


## the answers the defender may give to card c: the ones he can pay for; no Basic Cover against a THREAT payoff submission
static func sig_opts(st: Dictionary, d: int, c: Dictionary, opts: Array) -> Array:
	if not st.rules.get("sigStyle"):
		return opts
	var a: int = 1 - d
	var f: Dictionary = st.f[d]
	var out: Array = []
	for i in opts:
		var rc: Dictionary = st.C[st.inst[i]]
		if sig_rx_cost(st, d, rc) > f.sta:
			continue
		if rc.get("basic", false) and c.kind == "SUB" and kind_of(st, a) == "THREAT" and st.rules.get("thrNoCover", 0) \
				and meter(st, a) >= st.rules.thrMax:
			continue
		out.append(i)
	return out


static func sig_reacted(st: Dictionary, d: int, rc: Dictionary) -> void:
	var x: int = sig_rx_cost(st, d, rc)
	if not x:
		return
	st.f[d].sta -= x
	_pay(st, 1 - d, "CHOP", "slip", x)


## a step / escape paid with the meter's tax (after the cost is taken)
static func sig_paid(st: Dictionary, a: int, c: Dictionary) -> void:
	var o: int = 1 - a
	var R: Dictionary = st.rules
	if c.kind == "REACTION":
		return
	var ko = kind_of(st, o)
	if ko == "CHOP" and R.get("chopHis", 0) and c.get("family") == "KICK" and meter(st, o) >= R.chopAt:
		_pay(st, o, "CHOP", "kick", R.chopHis)
	if ko == "CHOP" and c.kind == "MOVE" and meter(st, o) >= R.chopAt:
		S.log_ev(st, "METER_PAY", {"p": o, "kind": "CHOP", "what": "step", "n": R.chopCost,
			"limp": S.limping(st.f[a]) and bool(c.get("retreat", false))})
	if ko == "CONTROL" and under(st, a) and _escape_card(st, a, c) and _ctl_cost(st, o) > 0:
		_pay(st, o, "CONTROL", "escape", _ctl_cost(st, o))


## control cards (MDResolve.control): from = the actor's position before, ok = it worked
static func sig_control(st: Dictionary, a: int, c: Dictionary, from: String, ok: bool) -> void:
	var d: int = 1 - a
	var R: Dictionary = st.rules
	if kind_of(st, a) == "THREAT":
		if ok and (c.kind == "GROUND" or c.kind == "FOLLOW" or (R.get("thrPull", 0) and (c.kind == "PULL_GUARD" or (c.kind == "SUB" and st.over == null)))):
			_set_m(st, a, "THREAT", meter(st, a) + 1)
		if not ok and c.kind == "SUB":
			_set_m(st, a, "THREAT", meter(st, a) + 1)
	if kind_of(st, d) == "THREAT" and ok:
		var swept: bool = c.kind == "GROUND" and from.ends_with("_BOTTOM") and st.ground != null and st.ground.top == a
		if swept or c.kind == "STANDUP" or (c.kind == "ESCAPE" and st.ground == null):
			_set_m(st, d, "THREAT", meter(st, d) - 1)
	if kind_of(st, d) == "CONTROL" and ok and (c.kind == "ESCAPE" or c.kind == "STANDUP"):
		_set_m(st, d, "CONTROL", meter(st, d) - R.ctlClear)


## the submission gain with the THREAT payoff (the attempt spends the threat)
static func sig_sub_gain(st: Dictionary, a: int, gain: int) -> int:
	if kind_of(st, a) != "THREAT" or meter(st, a) < st.rules.thrMax:
		return gain
	_set_m(st, a, "THREAT", 0)
	_pay(st, a, "THREAT", "sub", gain * (st.rules.thrDouble - 1))
	return gain * st.rules.thrDouble


## a submission attempt at full threat that was stopped or failed still spends it
static func sig_sub_spent(st: Dictionary, a: int, c: Dictionary) -> void:
	if c.kind == "SUB" and kind_of(st, a) == "THREAT" and meter(st, a) >= st.rules.thrMax:
		_set_m(st, a, "THREAT", 0)
		_pay(st, a, "THREAT", "tried", 0)


## the turn start: chain reset, Rhythm, Chop legs, Control drain
static func sig_start(st: Dictionary, a: int) -> void:
	var f: Dictionary = st.f[a]
	var o: int = 1 - a
	var R: Dictionary = st.rules
	if kind_of(st, a) == "COMBO" and not R.get("comboCarry", 0):
		_set_m(st, a, "COMBO", 0)
	f.sigRhythm = 0
	if kind_of(st, a) == "COMBO" and R.get("comboRhythm", 0) and f.get("sigFull", 0):
		f.sigRhythm = 1
		_pay(st, a, "COMBO", "rhythm", 1)
	f.sigFull = 0
	if kind_of(st, o) == "CHOP" and R.get("chopRec", 0) and meter(st, o) >= R.chopAt and f.sta > 0:
		f.sta = maxi(0, f.sta - R.chopRec)
		_pay(st, o, "CHOP", "legs", R.chopRec)
	if kind_of(st, o) == "CONTROL" and R.get("ctlDrain", 0) and under(st, a) and meter(st, o) >= R.ctlDrainAt and f.sta > 0:
		f.sta -= R.ctlDrain
		_pay(st, o, "CONTROL", "drain", R.ctlDrain)


## CONTROL ctlStall: from ctlStallAt the referee waits ctlStall more stalled turns
static func sig_stall(st: Dictionary, a: int) -> int:
	var R: Dictionary = st.rules
	if not R.get("ctlStall", 0) or kind_of(st, a) != "CONTROL" or meter(st, a) < R.ctlStallAt:
		return 0
	if st.stall[a] >= R.standAfter:
		S.log_ev(st, "METER_PAY", {"p": a, "kind": "CONTROL", "what": "ride", "n": 1})
	return R.ctlStall


## the extra points / slots this turn (Rhythm)
static func sig_ap(st: Dictionary, pi: int) -> int:
	return int(st.f[pi].get("sigRhythm", 0)) if st.rules.get("sigStyle") else 0


static func sig_end(st: Dictionary, a: int) -> void:
	var f: Dictionary = st.f[a]
	var o: int = 1 - a
	if kind_of(st, a) == "COMBO":
		f.sigFull = 1 if meter(st, a) >= st.rules.comboMax else 0
	if kind_of(st, a) == "CONTROL" and ((st.ground != null and st.ground.top == a) or (st.ground == null and st.cage.on == o and st.cage.n > 0)):
		_set_m(st, a, "CONTROL", meter(st, a) + 1)


static func sig_break(st: Dictionary) -> void:
	var R: Dictionary = st.rules
	for p in [0, 1]:
		var k = kind_of(st, p)
		if k == "CONTROL" and R.get("ctlBreak", 0):
			_set_m(st, p, k, meter(st, p) - R.ctlBreak)
		if k == "CHOP" and R.get("chopBreak", 0):
			_set_m(st, p, k, meter(st, p) - R.chopBreak)
		if k == "COMBO":
			_set_m(st, p, k, 0)


## the bots' value of a held meter (MDSim.side), weight sigW
static func sig_value(st: Dictionary, p: int) -> float:
	var k = kind_of(st, p)
	var R: Dictionary = st.rules
	if k == null:
		return 0.0
	var v: int = meter(st, p)
	var w: float = float(R.sigW)
	if k == "COMBO":
		return w * 0.6 * v if R.get("comboCarry", 0) else 0.0
	if k == "CHOP":
		return w * (0.5 * v + (1 if v >= R.chopAt else 0))
	if k == "CONTROL":
		return w * 0.6 * v
	return w * 0.8 * v
