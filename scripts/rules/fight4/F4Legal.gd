extends RefCounted
## KICKUI1 (S600, owner: "One combination rule, one message, enforced at the click"): the plain reasons F4Core.plan_why gives when a
## plan is not legal - the twin of the JS guardWhy / feintWhy / stepWhy / KICK_END in proto/twohands/core/fight4_rules.mjs. The screen
## shows the reason in red on the card at the click and on THROW; the same words in both homes.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const KICK_END := "A kick ends the combination"   # the Knee counts as a kick here (kneeKick)


static func count_why(T: Dictionary, bad_mv: bool, too_many: bool) -> String:
	if bad_mv:
		return "not a legal combination"
	return "%s punches at most" % D.num(T.comboMax) if too_many else "each card once a combination"


static func guard_why(T: Dictionary, f: Dictionary, c: Array) -> String:
	if not T.leadGuard:
		return "no Guard card"
	if c.is_empty():
		return "the Guard needs a punch"
	if f.broken or f.gm <= 0:
		return "your guard is broken"
	if T.guardP and c.size() > T.guardP:
		return "the Guard goes with %s punches at most" % D.num(T.guardP)
	return "Guard up: lead hand only"


static func feint_why(T: Dictionary, f: Dictionary) -> String:
	if not T.feint:
		return "no feint"
	if T.feintCap and f.get("feintR", 0) >= T.feintCap:
		return "one feint a round: used"
	return "the fake needs a real punch after it"


static func moves_why(T: Dictionary, nm: int) -> String:
	var mx: int = int(T.moves) if T.moves else 1
	if nm > mx:
		return "%d move%s at most" % [mx, "s" if mx > 1 else ""]
	return "%s cards at most" % D.num(T.seqMax)


static func step_why(st: String, room: int, last: String) -> String:
	if st == "circle":
		return "circle out only first, off the ropes"
	if (st == "in" and last == "back") or (st == "back" and last == "in"):
		return "undoes your last step"
	if st == "in":
		return "already at Close"
	if st == "back":
		return "the ropes are behind you" if room <= 0 else "already out of reach"
	return "not a move"


static func card_why(f: Dictionary, id: String, cd, d: int) -> String:
	if not f.list.has(id):
		return "not in your hand"
	if cd:
		return "back in %s" % D.num(cd)
	return "%s does not reach from %s" % [D.CARDS[id].n, "that far away" if d >= 4 else str(D.RANGE_N[d])]
