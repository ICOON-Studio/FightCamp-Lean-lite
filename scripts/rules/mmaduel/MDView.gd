extends RefCounted
## MMA Duel: what a seat may see (MMAPORT2, S606): proto/mmaduel/engine/v12/view.mjs. Per-slot tells, revealed cards,
## the public history and piles - never the hand or an unrevealed card. The bots (MDBot*) read the plan ONLY through
## these functions (information parity). MMACORE4's tellBand / tellHide change what the strip shows.

const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")


## the 4 strip slots: null or {tell, timing, resolved, card (id if revealed), zone (if revealed), head[, band]}
## TOURNEY1 BANDK (engine v12/view.mjs kindBand): a strike or a feint shows STRIKE, any other attack GRAPPLE
static func kind_band(c: Dictionary, rules = null) -> String:
	if c.kind == "STRIKE" or c.kind == "FEINT":
		return "STRIKE"
	if c.get("family", "") == "MOVEMENT":
		return "PUSH"   # S610 BANDFIX: Cage Cut is a push, not a grapple
	if rules is Dictionary and rules.get("tellGround", 0):
		return ground_word(c)
	return "GRAPPLE"


## GROUNDLADDER1 (owner Q-S294-454 "Yes, ladder + words"; rules.tellGround, off by default; engine v12/view.mjs groundWord):
## a grapple attack names its kind - SUBMIT, PASS (a position climb), TAKEDOWN (a takedown, a throw, Pull Guard); the clinch
## entry stays GRAPPLE. Read from the card (kind, attack_family).
static func ground_word(c: Dictionary) -> String:
	if c.kind == "SUB":
		return "SUBMIT"
	if str(c.get("attack_family", "")) == "POSITION_ADVANCE":
		return "PASS"
	if c.kind == "TAKEDOWN" or c.kind == "PULL_GUARD":
		return "TAKEDOWN"
	return "GRAPPLE"


static func public_strip(st: Dictionary) -> Array:
	var out: Array = [null, null, null, null]
	var P = st.plan
	if P == null:
		return out
	var tb = st.rules.get("tellBand", false)
	var band_kind: bool = typeof(tb) == TYPE_STRING and tb == "kind"   # TOURNEY1 BANDK: STRIKE or GRAPPLE only
	var band_on: bool = band_kind or (typeof(tb) == TYPE_BOOL and tb)
	var hide: bool = st.rules.get("tellHide", false)
	for s in P.cards:
		var x: int = s.start
		while x < s.start + s.width and x < 4:
			var rev: bool = s.get("revealed", false)
			var e: Dictionary = {"tell": s.tell, "timing": s.timing, "resolved": s.get("resolved", false),
				"card": st.inst[s.iid] if rev else null, "zone": s.zone if rev else null, "head": true if x == s.start and rev else null}
			if band_kind and s.tell == "ATTACK":
				e.band = kind_band(st.C[st.inst[s.iid]], st.rules)
			elif band_on and s.tell == "ATTACK":
				e.band = s.zone if s.zone != null and s.zone != "" else "GRAPPLE"
			if hide:
				e.timing = null
			out[x] = e
			x += 1
	return out


## the slot where the card now resolving starts
static func current_slot(st: Dictionary, k: int) -> int:
	return st.plan.cards[k].start


## the current card's identity if it has been read, else null
static func read_card(st: Dictionary, k: int):
	var s: Dictionary = st.plan.cards[k]
	return {"id": st.inst[s.iid], "zone": s.zone} if s.get("revealed", false) else null


## public counts: copies of each card id the attacker cannot be holding (discard, cooldown, exhaust, revealed this plan)
static func known_out(st: Dictionary, pi: int) -> Dictionary:
	var f: Dictionary = st.f[pi]
	var out: Dictionary = {}
	var iids: Array = f.discard.duplicate()
	for c in f.cooldown:
		iids.append(c.iid)
	iids.append_array(f.exhaust)
	if st.plan != null and st.plan.pi == pi:
		for s in st.plan.cards:
			if s.get("revealed", false) and not s.get("resolved", false):
				iids.append(s.iid)
	for iid in iids:
		if f.basics.has(iid):
			continue
		var id: String = st.inst[iid]
		out[id] = int(out.get(id, 0)) + 1
	return out


static func hand_ids(st: Dictionary, pi: int) -> Array:
	var out: Array = []
	for i in st.f[pi].hand:
		out.append(st.inst[i])
	return out
