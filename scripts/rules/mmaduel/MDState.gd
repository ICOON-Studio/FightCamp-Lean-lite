extends RefCounted
## MMA Duel v1.2 match state (MMAPORT1, S606): proto/mmaduel/engine/v12/state.mjs. Plain Dictionaries with the
## JS keys, so the port reads line for line. Positions are fighter-relative (patch 2); CAGE_PRESSURE, LIMPING and the
## scored-edge record of the current ground sequence (patch 8). clone_state is the bots' / commit projection copy.

const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1 (off unless rules.cageBite)

const GROUND := ["OPEN_GUARD", "CLOSED_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]
const RANK := {"CLOSED_GUARD": 0, "OPEN_GUARD": 1, "HALF_GUARD": 2, "SIDE_CONTROL": 3, "MOUNT": 4, "BACK_CONTROL": 5}
const ZONES := ["HEAD", "BODY", "LEGS"]
const KD2_KEYS := ["kdBreath", "kdPlaces", "kdRattle", "kdReadLoss", "kdMomGain", "kdReadGain", "kdMomWipe", "kdTkoRound", "kdTkoBout"]   # COMEBACK2 (MDKd2.KEYS)


static func zkey(z) -> String:
	return "head" if z == "HEAD" else ("body" if z == "BODY" else "legs")


static func opp(i: int) -> int:
	return 1 - i


## Math.floor((x - 3) / 2)
static func pmod(x) -> int:
	return floori((float(x) - 3.0) / 2.0)


## logEv: {t, r, a, ...d}; st.log == null (a projection) logs nothing. An empty log Array is still a log.
static func log_ev(st: Dictionary, t: String, d: Dictionary) -> void:
	if st.log == null:
		return
	var e: Dictionary = {"t": t, "r": st.round, "a": st.actNo}
	for k in d:
		e[k] = d[k]
	st.log.append(e)
	var cb = st.get("on_log")   # MMAPORT3: the screen's hook - a snapshot of the moment each event is logged (never in a projection)
	if cb != null:
		cb.call(st)


static func rattled(f: Dictionary) -> bool:
	return f.head <= 6


static func winded(f: Dictionary) -> bool:
	return f.body <= 10


## LIMPING (patch 6.1): leg health at or below half
static func limping(f: Dictionary) -> bool:
	return f.legs * 2 <= f.legsMax


static func pos_of(st: Dictionary, pi: int) -> String:
	if st.kd != null:
		return "KNOCKED_DOWN" if st.kd.down == pi else "OVER_DOWNED"
	if st.ground != null:
		return st.ground.pos + ("_TOP" if st.ground.top == pi else "_BOTTOM")
	return "CLINCH" if st.clinch else "STANDING"


static func here(st: Dictionary) -> String:
	if st.kd != null:
		return "KNOCKDOWN"
	if st.ground != null:
		return st.ground.pos
	return "CLINCH" if st.clinch else "STANDING"


static func new_round_score() -> Array:
	var out: Array = []
	for i in 2:
		out.append({"dmg": {"HEAD": 0, "BODY": 0, "LEGS": 0}, "kd": 0, "td": 0, "adv": 0, "sub": 0})
	return out


## A fighter: fid is a fighter id String (the content's deck and stats) or {"fighter": id, "cards": [...], "stats": {...}}.
static func new_fighter(content: Dictionary, fid, R: Dictionary, idx: int, st: Dictionary) -> Dictionary:
	var fname: String = fid if typeof(fid) == TYPE_STRING else str(fid.fighter)
	var ids: Array = deck_of(content, fid)
	var stats: Dictionary = fid.stats if typeof(fid) == TYPE_DICTIONARY and fid.has("stats") else content.fighters[fname].stats
	var draw: Array = []
	for id in ids:
		st.inst.append(id)
		draw.append(st.inst.size() - 1)
	var basics: Array = []
	if R.basics:
		# TOURNEY1 (S608): rules.kit = {fighter: [card ids]} adds that fighter's own basics (engine v12/state.mjs newFighter)
		var kit: Array = R.get("kit", {}).get(fname, []) if R.get("kit") is Dictionary else []
		for id in content.basics + kit:
			st.inst.append(id)
			basics.append(st.inst.size() - 1)
	return {
		"idx": idx, "id": fname, "s": stats.duplicate(), "draw": draw, "hand": [], "discard": [], "cooldown": [], "exhaust": [],
		"basics": basics, "usedBasics": [], "head": R.head, "body": R.body, "legs": R.legs, "legsMax": R.legs, "sta": R.sta0,
		"mom": 0, "fat": 0, "combo": 0, "reads": R.reads0, "token": 0, "exposed": false, "focus": 0, "offBal": false,
		"sureCrit": 0, "chop": 0, "ribPen": 0, "bodyRound": 0, "limp": false, "onceAct": [], "onceRound": [], "onceFight": [],
		"recycled": [], "bonusDrawn": 0, "meaningful": false, "spent": false, "landed": 0, "punches": 0, "legHits": 0,
		"lastFamily": null, "arm": {}, "roundArm": {}, "used": {}, "defended": false, "momSpent": 0,
	}


static func deck_of(content: Dictionary, fid) -> Array:
	if typeof(fid) == TYPE_DICTIONARY:
		return fid.cards if fid.has("cards") else content.decks[str(fid.fighter)]
	return content.decks[fid]


static func create_match(content: Dictionary, fA, fB, seed: int, over: Dictionary = {}) -> Dictionary:
	var R: Dictionary = content.rules.duplicate(true)
	for k in over:
		R[k] = over[k]
	for k in KD2_KEYS:   # COMEBACK2 (MDKd2.mark, inline: MDKd2 preloads this file): kd2 = 1 when a knockdown key is set
		if int(R.get(k, 0)):
			R["kd2"] = 1
			break
	if R.hpScale != 1:
		R.head = roundi(R.head * R.hpScale)
		R.body = roundi(R.body * R.hpScale)
		R.legs = roundi(R.legs * R.hpScale)
	var st: Dictionary = {
		"rules": R, "C": content.cards, "rng": seed & MDRng.M32, "inst": [], "round": 1, "act": 0, "actNo": 0, "active": 0,
		"first": 0, "order": null, "range": "MID", "clinch": false, "ground": null, "kd": null, "sub": null, "stall": [0, 0],
		"over": null, "plan": null, "force": null, "cage": {"on": -1, "n": 0}, "gseq": [], "score": null, "hist": [], "log": [],
		"bottomProg": false, "slot_ctx": null,
	}
	st.f = [new_fighter(content, fA, R, 0, st), new_fighter(content, fB, R, 1, st)]
	st.decks = [deck_of(content, fA).duplicate(), deck_of(content, fB).duplicate()]
	st.basicIds = content.basics.duplicate() if R.basics else []
	for f in st.f:
		MDRng.shuffle(st, f.draw)
		for i in int(R.hand0):
			f.hand.append(f.draw.pop_back())
	st.first = MDRng.rand_int(st, 2)
	st.order = round_order(st)
	st.active = st.order[0]
	st.score = [new_round_score()]
	return st


static func round_order(st: Dictionary) -> Array:
	var a: int = (st.first + st.round - 1) % 2
	var b: int = 1 - a
	var out: Array = []
	for i in int(st.rules.acts):
		if st.rules.initiative == "pair" and i % 2 == 1:
			out.append_array([b, a])
		else:
			out.append_array([a, b])
	return out


static func _dup(v):
	return v.duplicate(true) if v != null else null


## cloneState: the projection / sample copy (log off). The cards, instance list, decklists and rules are shared.
static func clone_state(st: Dictionary) -> Dictionary:
	var s: Dictionary = st.duplicate()
	s.f = [st.f[0].duplicate(true), st.f[1].duplicate(true)]
	s.ground = _dup(st.ground)
	s.kd = _dup(st.kd)
	s.sub = _dup(st.sub)
	s.over = _dup(st.over)
	s.stall = st.stall.duplicate()
	s.cage = st.cage.duplicate()
	s.gseq = st.gseq.duplicate()
	s.score = st.score.duplicate(true)
	s.plan = _dup(st.plan)
	s.hist = st.hist.duplicate()
	s.slot_ctx = _dup(st.slot_ctx)
	s.log = null
	if st.has("m"):
		s.m = st.m.duplicate(true)
	return s


static func recovery(st: Dictionary, f: Dictionary) -> int:
	var R: Dictionary = st.rules
	var r: int = mini(R.recCap, R.recBase + (R.recCardio5 if f.s.cardio >= 5 else 0))
	r -= (1 if f.fat >= 3 else 0) + (1 if f.fat >= 5 else 0) + (1 if winded(f) else 0) + f.ribPen
	if R.get("cageBite") != null:
		r -= CG.rec_minus(st, f.idx)   # CAGE1: less breath back on the cage
	return maxi(int(R.get("recFloor", 0)) if not (R.get("recFloorStanding", 0) and st.ground != null) else 0, r)   # recFloorStanding: the floor only on the feet   # S610 RECFLOOR: penalties slow, never freeze


static func gassed(f: Dictionary) -> bool:
	return f.fat >= 3


static func draw_one(st: Dictionary, f: Dictionary) -> bool:
	if f.draw.is_empty():
		if f.discard.is_empty():
			log_ev(st, "EMPTY_DRAW", {"p": f.idx})
			return false
		f.draw = MDRng.shuffle(st, f.discard)
		f.discard = []
		log_ev(st, "RESHUFFLE", {"p": f.idx})
	f.hand.append(f.draw.pop_back())
	return true


## Move the fight to a fighter-relative destination (patch 2).
static func go_to(st: Dictionary, a: int, dest, range: String = "CLOSE") -> void:
	if dest == null or dest == "" or dest == "no_change":
		return
	st.kd = null
	if dest == "STANDING":
		st.ground = null
		st.clinch = false
		st.sub = null
		st.range = range
		st.gseq = []
		return
	if dest == "CLINCH":
		st.ground = null
		st.clinch = true
		st.range = "CLOSE"
		return
	var top: bool = dest.ends_with("_TOP")
	st.clinch = false
	st.ground = {"pos": dest.substr(0, dest.rfind("_")), "top": a if top else 1 - a}
	st.cage = {"on": -1, "n": 0}


## CAGE_PRESSURE (patch 7): one 0-3 track on the fighter whose back is to the cage.
static func add_cage(st: Dictionary, on: int, n: int = 1) -> void:
	if not st.rules.cage:
		return
	if st.cage.on != on:
		st.cage = {"on": on, "n": 0}
	st.cage.n = mini(3, st.cage.n + n)
	log_ev(st, "CAGE", {"on": on, "n": st.cage.n})


static func pressured(st: Dictionary, pi: int) -> bool:
	return bool(st.rules.cage) and st.cage.on == pi and st.cage.n >= 1


static func pinned(st: Dictionary, pi: int) -> bool:
	return bool(st.rules.cage) and st.cage.on == pi and st.cage.n >= 3


## Array.splice(arr.indexOf(v), 1): a missing v (-1) removes the LAST element, as the JS does.
static func js_remove(arr: Array, v) -> void:
	var i: int = arr.find(v)
	if i < 0:
		i = arr.size() - 1
	if i >= 0:
		arr.remove_at(i)
