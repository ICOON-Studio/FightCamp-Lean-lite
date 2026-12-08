extends RefCounted
## COMEBACK2 (S608, owner Q-S294-440 "Knockdowns worth more"): what a knockdown costs - the port of
## proto/mmaduel/engine/comeback2/kd2.mjs. Every key is off (absent / 0) by default, so every default bout plays as before.
## kdBreath N (the downed man gets up with N less breath), kdPlaces N (his next strip has N places), kdRattle N (every landed
## head hit on him does +N until the bell), kdReadLoss N (he loses N Reads), kdMomGain N / kdReadGain N (the scorer gains
## Momentum / Reads), kdMomWipe 1 (the downed man's Momentum to 0), kdTkoRound N / kdTkoBout N (the standing count: a TKO).
## State: f.kd2 = {cap, capAct, rattle} on the downed man. Log: KD_COST. Hooks: MDResolve (apply_damage, strike), MDTurn
## (check_plan, _rec, end_post, the round break), MDSim.side, MDBotDef.harm.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const KEYS := ["kdBreath", "kdPlaces", "kdRattle", "kdReadLoss", "kdMomGain", "kdReadGain", "kdMomWipe", "kdTkoRound", "kdTkoBout"]


static func on(st: Dictionary) -> bool:
	return bool(st.rules.get("kd2", 0))


## create_match: kd2 = 1 when a knockdown key is set (so a hot path reads one flag; kd2.mjs mark)
static func mark(R: Dictionary) -> void:
	for k in KEYS:
		if int(R.get(k, 0)):
			R["kd2"] = 1
			return


static func _k(R: Dictionary, key: String) -> int:
	return int(R.get(key, 0))


## a knockdown was just scored by src on dst (after the KNOCKDOWN line); true = the standing count stops it (TKO_KD)
static func knockdown(st: Dictionary, src: int, dst: int) -> bool:
	var R: Dictionary = st.rules
	var o: Dictionary = st.f[dst]
	var f: Dictionary = st.f[src]
	if not o.has("kd2"):
		o.kd2 = {"cap": 0, "capAct": -1, "rattle": 0}
	var k: Dictionary = o.kd2
	var out: Dictionary = {"p": dst, "by": src}
	if _k(R, "kdBreath"):
		var s0: int = o.sta
		o.sta = maxi(0, o.sta - _k(R, "kdBreath"))
		out.sta = o.sta - s0
	if _k(R, "kdPlaces"):
		k.cap = _k(R, "kdPlaces")
		k.capAct = st.actNo
		out.places = _k(R, "kdPlaces")
	if _k(R, "kdRattle"):
		k.rattle = _k(R, "kdRattle")
		out.rattle = _k(R, "kdRattle")
	if _k(R, "kdReadLoss"):
		var r0: int = o.reads
		o.reads = maxi(0, o.reads - _k(R, "kdReadLoss"))
		out.reads = o.reads - r0
	if _k(R, "kdMomWipe"):
		out.momWipe = -o.mom
		o.mom = 0
	if _k(R, "kdMomGain"):
		var m0: int = f.mom
		f.mom = mini(R.momMax, f.mom + _k(R, "kdMomGain"))
		out.mom = f.mom - m0
	if _k(R, "kdReadGain"):
		var g0: int = f.reads
		f.reads = mini(R.readsMax, f.reads + _k(R, "kdReadGain"))
		out.readGain = f.reads - g0
	var tko: bool = false
	if _k(R, "kdTkoRound") or _k(R, "kdTkoBout"):
		var in_round: int = st.score[st.round - 1][src].kd
		var in_bout: int = 0
		for r in st.score:
			in_bout += r[src].kd
		out.count = [in_round, in_bout]
		tko = (_k(R, "kdTkoRound") and in_round >= _k(R, "kdTkoRound")) or (_k(R, "kdTkoBout") and in_bout >= _k(R, "kdTkoBout"))
	S.log_ev(st, "KD_COST", out)
	return tko


## the places fighter pi may fill this turn
static func slots_of(st: Dictionary, pi: int) -> int:
	var k = st.f[pi].get("kd2")
	return mini(st.rules.slots, k.cap) if k != null and k.cap else st.rules.slots


## the extra head damage on dst for a landed hit (dmg > 0 only)
static func head_dmg(st: Dictionary, dst: int, zone, dmg: int) -> int:
	var k = st.f[dst].get("kd2")
	return dmg + k.rattle if zone == "HEAD" and dmg > 0 and k != null and k.rattle else dmg


## end of fighter a's activation: his places come back once the turn after the knockdown has been played
static func end_turn(st: Dictionary, a: int) -> void:
	var k = st.f[a].get("kd2")
	if k != null and k.cap and k.capAct < st.actNo:
		k.cap = 0
		k.capAct = -1


## the bell: the rattle wears off
static func round_end(st: Dictionary) -> void:
	for f in st.f:
		if f.has("kd2"):
			f.kd2.rattle = 0


## the bots: the harm weight of a knockdown (today 4) + what it costs now (kd2.mjs kdW, the same sum in the same order)
static func kd_w(st: Dictionary) -> float:
	var R: Dictionary = st.rules
	var w: float = 4 + 0.5 * _k(R, "kdBreath")
	w += 1.5 * (R.slots - _k(R, "kdPlaces")) if _k(R, "kdPlaces") else 0.0
	w += 1.5 * _k(R, "kdRattle") if _k(R, "kdRattle") else 0.0
	w += 0.9 * _k(R, "kdReadLoss")
	w += 0.9 * _k(R, "kdReadGain")
	w += 0.15 * _k(R, "kdMomGain")
	w += 0.3 if _k(R, "kdMomWipe") else 0.0
	w += 2.0 if _k(R, "kdTkoRound") or _k(R, "kdTkoBout") else 0.0
	return w


## the value side() takes off a fighter still carrying a knockdown's cost
static func side_cost(st: Dictionary, p: int) -> float:
	var k = st.f[p].get("kd2")
	if k == null:
		return 0.0
	return (1.5 * (st.rules.slots - k.cap) if k.cap else 0.0) + (1.5 * k.rattle if k.rattle else 0.0)
