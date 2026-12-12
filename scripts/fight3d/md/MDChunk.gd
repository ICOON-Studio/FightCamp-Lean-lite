extends RefCounted
## S617 (owner on the .exe, v0.609.32: "many resolution do not happen on his turn, it seems it just skips his plays"): the screen plays
## the log in pieces, one up to each question the player is asked. His attack's SLOT line is in the log BEFORE the player is asked to
## answer it: that piece ended on the SLOT, the 3D played the card there with no result (a miss, whatever came of it), and the next
## piece - the answer, the hit, the block, the counter - began past the SLOT and had no beat at all. A card that waits for the
## player's answer is now held back whole and played with its result in the piece that has it.
##   cut(log, shown, held, q) -> {"from", "to", "held"}   q: the question asked now ({t, k}, null = none); build MDBeatList over
##   [from, to); held = the SLOT still waiting (-1 none). PRE: the lines of a card that are shown BEFORE its body moves (the answer).

## between a card's SLOT and its outcome, while the player is asked: nothing of the result yet
const WAITING := ["READ", "RXOPP", "METER", "AVAIL", "ODDS", "READ_EARN"]
const PRE := ["REACT", "GUARD_SET", "ODDS", "RXOPP", "METER", "READ_EARN", "READ"]


static func waiting_slot(log: Array) -> int:
	for j in range(log.size() - 1, -1, -1):
		var ty := str(log[j].get("t", ""))
		if ty == "SLOT":
			return j
		if not WAITING.has(ty):
			return -1
	return -1


static func cut(log: Array, shown: int, held: int, q) -> Dictionary:
	var now := waiting_slot(log) if q != null else -1
	if now >= 0 and int(log[now].get("k", -1)) != int(q.k):   # his next card is asked about: this one is done, it plays now
		now = -1
	return {"from": held if held >= 0 else shown, "to": now if now >= 0 else log.size(), "held": now}


## the card of SLOT line `i` is turned over on the strip from here to the end of its turn
static func reveal(log: Array, snaps: Array, i: int) -> void:
	var k := int(log[i].get("k", -1))
	var j := i
	while j < snaps.size() and (j == i or not str(log[j].t) in ["COMMIT", "START", "ROUND_END"]):
		var P = snaps[j].plan
		if P != null and k >= 0 and k < P.cards.size() and int(P.pi) == int(log[i].p):
			P.cards[k].revealed = true
		j += 1


## the v2 player's own contact for a punch beat (its plan may slide a punch: ChoreoRules)
static func v2_contact(stage, b: Dictionary) -> float:
	if stage.v2 == null or (stage.v2.plan as Dictionary).is_empty():
		return float(b.t) + 0.35
	var best := INF
	for e in stage.v2.plan["tracks"][str(b.who)]:
		if str(e.get("kind", "")) == "punch" and e.has("contact_t") and float(e.contact_t) >= float(b.t) - 0.05 and float(e.contact_t) < best:
			best = float(e.contact_t)
	return best if best < INF else float(b.t) + 0.35
