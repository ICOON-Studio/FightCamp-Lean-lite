extends RefCounted
## Puncher's Chance rules v15 (MMAPORT3, S607): the Guard pool of GUARDPOOL1, proto/mmaduel/engine/v15g/guard.mjs, line for
## line. Every key is off (absent / 0) in v12, v13 and v14, so their bouts do not move. Hooks:
##   MDSlot.react_options -> filter_opts, MDSlot.slot_finish -> after_react (breath, GUARD_SET; a Guard is no contest),
##   MDResolve.strike -> soak (GUARD_SOAK), MDResolve.control -> ctrl_soak, MDTurn.start_activation -> turn_start.
## The bots' half (guardValue / pickGuard / blindGuard / botCost) is in MDBotDef (it needs harm).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")

const KEYS15 := ["guardPool", "guardZonePool", "coverGuard", "guardPassive", "rxBreathSpec", "rxBreathGuard", "rxBreathCover",
	"guardPerHit", "guardCtrl"]
const BIG := 1 << 30   # Infinity for guardPerHit 0 (no cap)


static func on(st: Dictionary) -> bool:
	var R: Dictionary = st.rules
	return bool(R.get("guardPool", 0) or R.get("guardZonePool", 0) or R.get("coverGuard", 0) or R.get("guardPassive", 0)
		or R.get("rxBreathSpec", 0) or R.get("rxBreathGuard", 0) or R.get("rxBreathCover", 0))


## the pool an answer card sets: {n, zone} (zone ALL = the whole body), or null when it is not a Guard under these rules
static func guard_of(st: Dictionary, rc):
	if rc == null or rc.get("reaction") == null:
		return null
	var R: Dictionary = st.rules
	var k = rc.reaction.kind
	if k == "GUARD":
		var gz = rc.reaction.get("guardZone")
		var z: String = gz if gz != null and gz != "" else "ALL"
		var n: int = int(R.get("guardPool", 0)) if z == "ALL" else int(R.get("guardZonePool", 0))
		return {"n": n, "zone": z} if n > 0 else null
	if k == "COVER" and rc.get("basic", false) and int(R.get("coverGuard", 0)) > 0:
		return {"n": int(R.coverGuard), "zone": "ALL"}
	return null


static func is_guard(st: Dictionary, rc) -> bool:
	return guard_of(st, rc) != null


static func breath_of(st: Dictionary, rc: Dictionary) -> int:
	var R: Dictionary = st.rules
	if is_guard(st, rc):
		return int(R.get("rxBreathGuard", 0))
	return int(R.get("rxBreathCover", 0)) if rc.get("basic", false) else int(R.get("rxBreathSpec", 0))


## a Guard card its own size key leaves off is never offered; an answer he cannot pay the breath for is not offered
static func filter_opts(st: Dictionary, d: int, opts: Array) -> Array:
	var o: Dictionary = st.f[d]
	var out: Array = []
	for i in opts:
		var rc: Dictionary = st.C[st.inst[i]]
		if (rc.reaction.kind != "GUARD" or is_guard(st, rc)) and o.sta >= breath_of(st, rc):
			out.append(i)
	return out


## once the slot's reaction window closed (rc = the answer or null): breath, the pool; returns what the contest sees
## (null for a Guard: no contest)
static func after_react(st: Dictionary, d: int, rc):
	st.g15ans = rc != null
	if rc == null:
		return rc
	var b: int = breath_of(st, rc)
	var o: Dictionary = st.f[d]
	if b:
		o.sta = maxi(0, o.sta - b)
		S.log_ev(st, "RX_BREATH", {"p": d, "card": rc.id, "sta": b})
	var g = guard_of(st, rc)
	if g == null:
		return rc
	o.gN = g.n
	o.gZ = g.zone
	S.log_ev(st, "GUARD_SET", {"p": d, "n": g.n, "zone": g.zone, "by": rc.id})
	return null


## damage of a landed strike on fighter p's zone: the Guard pool soaks first, then the passive pool (unanswered slots only)
static func soak(st: Dictionary, p: int, zone, dmg: int) -> int:
	var f: Dictionary = st.f[p]
	var left: int = dmg
	var cap: int = int(st.rules.get("guardPerHit", 0))
	if not cap:
		cap = BIG
	if left > 0 and int(f.get("gN", 0)) > 0 and (f.get("gZ") == "ALL" or f.get("gZ") == zone):
		var s1: int = mini(mini(f.gN, left), cap)
		f.gN -= s1
		left -= s1
		S.log_ev(st, "GUARD_SOAK", {"p": p, "d": s1, "left": f.gN, "zone": zone, "pool": "guard"})
	if left > 0 and int(f.get("pN", 0)) > 0 and not st.get("g15ans", false):
		var s2: int = mini(f.pN, left)
		f.pN -= s2
		left -= s2
		S.log_ev(st, "GUARD_SOAK", {"p": p, "d": s2, "left": f.pN, "zone": zone, "pool": "passive"})
	return left


## a control attack's score against a whole-body Guard with points left (guardCtrl): N less, one point used
static func ctrl_soak(st: Dictionary, p: int, c: Dictionary, att: int) -> int:
	var f: Dictionary = st.f[p]
	var N: int = int(st.rules.get("guardCtrl", 0))
	if not N or not (int(f.get("gN", 0)) > 0) or f.get("gZ") != "ALL" or c.tell != "ATTACK":
		return att
	f.gN -= 1
	S.log_ev(st, "GUARD_SOAK", {"p": p, "d": 1, "left": f.gN, "zone": "CONTROL", "pool": "guard", "ctrl": N})
	return att - N


## a new activation: every pool left from the last turn is lost; the defender gets his passive pool
static func turn_start(st: Dictionary) -> void:
	for f in st.f:
		f.gN = 0
		f.gZ = null
		f.pN = 0
	var n: int = int(st.rules.get("guardPassive", 0))
	var d: int = 1 - st.active
	if n > 0:
		st.f[d].pN = n
		S.log_ev(st, "GUARD_SET", {"p": d, "n": n, "zone": "ALL", "by": "passive"})


## the bots' price of an answer: its breath (0.5 a point), on top of the card / token price
static func bot_cost(st: Dictionary, rc: Dictionary) -> float:
	return 0.5 * breath_of(st, rc) if on(st) else 0.0
