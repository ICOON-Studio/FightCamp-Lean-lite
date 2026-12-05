extends RefCounted
## FIGHT4 core: pure helpers on the cards and the answers - no game state, no F4Core preload (F4Core calls these, as
## F4Kick). Moved out of F4Core.gd as they were (NIGHTRED598, the 500-line rule); F4Core keeps its names
## (C.max_reach, C.seen_key, C.ans_key, C.find_same, C._any_rear) and hands over here.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const K := preload("res://scripts/rules/fight4/F4Kick.gd")


static func max_reach(c: Dictionary) -> int:
	var m: int = 0
	for x in c.reach:
		m = max(m, x)
	return m


static func seen_key(id: String) -> String:
	if D.TUNE.kickHide and D.CARDS[id].line == "kick":   # KICKFIGHT1: a kick shows only KICK (KICKFIGHT2: and its height)
		if D.TUNE.kickHeight:
			return "kick:high" if K.kick_high(id) else "kick:low"
		return "kick:kick"
	return D.CARDS[id].zone + ":" + D.CARDS[id].line


static func ans_key(a: Dictionary) -> String:
	if a.t == "block":
		return "block:" + a.zone
	return "trade" if a.t == "trade" else a.t


static func same(a: Dictionary, b: Dictionary) -> bool:
	return a.t == b.t and str(a.get("zone", "")) == str(b.get("zone", "")) and str(a.get("id", "")) == str(b.get("id", ""))


static func find_same(list: Array, x: Dictionary):
	for a in list:
		if same(a, x):
			return a
	return null


## GUARD2: guardLead - a rear-hand punch in the combination
static func any_rear(c: Array) -> bool:
	for id in c:
		if D.CARDS[id].get("hand", "") == "rear":
			return true
	return false
