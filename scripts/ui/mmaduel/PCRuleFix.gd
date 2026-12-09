extends RefCounted
## RULEFIX1 (S609): web/rulefix.mjs - the screen shows only what the player may know, and every no-effect says why. No rule here:
## every list and cost is the engine's own (MDOdds.sta_cost, MDSlot.react_options, MDSig, MDAnswer2, MDGuard).
##  A shown_sta  - his breath before the card now resolving, until that card is shown (Read, answer or resolved).
##  B refused_why - an answer his hidden card forbade did nothing: said once his card is shown (PCOptions.offer_options offers it).
##  C answer_why / held_off - why an answer card you hold cannot answer now (the NOT NOW line of the answer panel).
##  D fizzle_extra - the taxed cost and whose card it was, for PCWords.fizzle_why (Control tax, knockdowns).
##  F empty_why  - a card that came up and did nothing (Study Him with Reads full, Recover Breath when fresh).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const G15 := preload("res://scripts/rules/mmaduel/MDGuard.gd")
const A2 := preload("res://scripts/rules/mmaduel/MDAnswer2.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")


## A: viewer = the player's seat (-1: hide every unshown card's cost); his own card he knows
static func shown_sta(st: Dictionary, p: int, viewer: int = -1) -> int:
	var P = st.plan
	var f: Dictionary = st.f[p]
	if P == null or P.pi != p or viewer == p:
		return int(f.sta)
	for s in P.cards:
		if s.get("resolved", false) and not s.get("revealed", false) and not s.get("fizzled", false):
			var paid: int = int(s.paid) if s.has("paid") else O.sta_cost(st, p, O.card_of(st, s.iid))
			return int(f.sta) + paid
	return int(f.sta)


## D: the breath card c costs p, read from a snapshot (PCDecor.snap carries id, sw, legs, sigV): MDOdds.sta_cost on a view
static func cost_shown(R: Dictionary, s: Dictionary, p: int, c: Dictionary) -> int:
	var fs: Array = []
	for i in s.f.size():
		var x: Dictionary = s.f[i].duplicate()
		x.idx = i
		x.arm = {"switchDisc": bool(x.get("sw", false))}
		fs.append(x)
	var v: Dictionary = {"rules": R, "ground": s.ground, "cage": s.cage, "kd": s.kd, "clinch": s.clinch, "range": s.range, "f": fs}
	return O.sta_cost(v, p, c)


static func fizzle_extra(R: Dictionary, s: Dictionary, p: int, c: Dictionary, human: int = -1) -> Dictionary:
	var cost: int = cost_shown(R, s, p, c)
	var o: Dictionary = s.f[1 - p]
	var tax = null
	if cost > int(c.sta):
		tax = "Control tax" if o.get("sig") == "CONTROL" else ("Chop" if o.get("sig") == "CHOP" else ("limping" if s.f[p].get("limp", false) else null))
	return {"cost": cost, "tax": tax, "mine": null if human < 0 else p == human}


## C: why answer card iid (held by d) cannot answer the card at slot k now - plain words, never blank
static func answer_why(st: Dictionary, d: int, k: int, iid: int) -> String:
	var rc: Dictionary = O.card_of(st, iid)
	var f: Dictionary = st.f[d]
	var at: String = S.pos_of(st, d)
	var R: Dictionary = st.rules
	if f.token <= 0:
		return "answer used"
	if not rc.source_positions.has(at):
		return "you are down" if at == "KNOCKED_DOWN" else OP.pos_need(rc, at)
	var rs: Array = rc.ranges
	if not rs.is_empty() and (at == "STANDING" or at == "CLINCH") and not rs.has("CLOSE" if at == "CLINCH" else str(st.range)):
		return "needs " + " or ".join(rs).to_lower() + " range"
	if rc.get("retreat", false) and S.pinned(st, d):
		return "back on the cage"
	if rc.get("basic", false) and not SL.cover_left(st, d):
		return "used up this round"
	if G15.on(st) and rc.reaction.kind == "GUARD" and not G15.is_guard(st, rc):
		return "no Guard in these rules"
	if G15.on(st) and f.sta < G15.breath_of(st, rc):
		return "costs " + str(G15.breath_of(st, rc)) + " breath, you have " + str(f.sta)
	var x: int = SIG.sig_rx_cost(st, d, rc)
	if x > f.sta:
		return "Chop: costs " + str(x - int(f.sta)) + " more breath than you have"
	var s = st.plan.cards[k] if st.plan != null and k < st.plan.cards.size() else null
	var c = O.card_of(st, s.iid) if s != null else null
	if rc.get("basic", false) and s != null and s.get("revealed", false) and c.kind == "SUB" and SIG.kind_of(st, 1 - d) == "THREAT" \
			and R.get("thrNoCover", 0) and SIG.meter(st, 1 - d) >= int(R.thrMax):
		return "his Submission threat is full"
	if A2.on(st) and int(f.get("a2n", 0)) > 0:
		if R.get("answer2Read", 0) and not f.get("a2read", false):
			return "a second answer needs a Read"
		if R.get("answer2Chain", 0) and c != null and A2.chained(st, 1 - d, c):
			return "no second answer on his chain"
		if R.get("answer2Cost", 0) and f.sta < int(R.answer2Cost):
			return "a second answer costs " + str(R.answer2Cost) + " breath"
		if R.get("answer2Basic", 0) and not rc.get("basic", false):
			return "second answer: Basic Cover only"
	return "not now"


## C: every answer card d holds (hand + basics) not in offered, once per card, with its reason
static func held_off(st: Dictionary, d: int, k: int, offered: Array) -> Array:
	var have: Dictionary = {}
	for i in offered:
		have[st.inst[i]] = true
	var seen: Dictionary = {}
	var out: Array = []
	for iid in st.f[d].hand + st.f[d].basics:
		var rc: Dictionary = O.card_of(st, iid)
		if rc.kind != "REACTION" or have.has(rc.id) or seen.has(rc.id):
			continue
		seen[rc.id] = true
		out.append({"iid": iid, "id": rc.id, "name": str(rc.name).trim_suffix(" (basic)"), "why": answer_why(st, d, k, iid)})
	return out


## B: the player picked an answer the engine did not take (his hidden card forbade it) - said once his card is shown
static func refused_why(st: Dictionary, d: int, k: int, iid: int) -> String:
	var rc: Dictionary = O.card_of(st, iid)
	var c: Dictionary = O.card_of(st, st.plan.cards[k].iid)
	var nm: String = str(rc.name).trim_suffix(" (basic)")
	if rc.get("basic", false) and c.kind == "SUB":
		return "his Submission threat was full: " + nm + " cannot stop a submission"
	return nm + ": " + answer_why(st, d, k, iid)


## F: what a card that came up changed (b / a = snapshots of its man before / after): "" = it did something
## REVIEWFIX2 2: Recover Breath logs no event, so the "after" snapshot was the one before it (the card had worked). It did
## nothing only when it could do nothing: breath full, no fatigue (MDResolve: sta = min(maxSta, sta + amount), fat - 1). R = rules.
static func empty_why(c, b, a, R = null) -> String:
	if c == null or b == null or a == null:
		return ""
	if c.kind == "RECOVERY" and int(b.sta) >= (int(R.maxSta) if R != null and R.has("maxSta") else 1 << 30) and int(b.fat) <= 0:
		return "no effect: already fresh"
	if c.get("effect_id") == "STUDY" and int(a.reads) == int(b.reads):
		return "no effect: Reads already full"
	return ""
