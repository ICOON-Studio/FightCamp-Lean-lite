extends RefCounted
## FIGHT4 the fake's own beat (feintBeat of proto/twohands/core/fight4_rules.mjs), moved out of F4Rules.gd (FEINTANY2, S596).
## FEINT1: the faked card is shown, not thrown - a slip or roll goes on empty air; a Block holds and may open his counter.
## FEINTANY1: the fake may be any card but the last (cur.fi); a later fake is paid when it is shown.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Ca := preload("res://scripts/rules/fight4/F4Cause.gd")


static func beat(G: Dictionary) -> void:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var k: int = cur.k
	var o: int = 1 - k
	var a = cur.ans
	var fi: int = int(cur.get("fi", 0))
	var id: String = cur.combo[fi]
	cur.i = fi + 1
	cur.feintDone = 1
	if fi:
		G.f[k].st = max(0, G.f[k].st - C.feint_price(T, id))
	Ca.ev(G, {"t": "feint", "id": id, "bit": 1 if a and (a.t == "slip" or a.t == "roll") else 0})   # NARRATE7
	if a and (a.t == "slip" or a.t == "roll"):
		if T.feintOpen == 2:
			cur.feintPen = T.feintLatePen if fi and T.feintLatePen else T.feintPen
		else:
			cur.ans = {"t": "none", "bit": "feint"}
		C.stat(G, "feint_bit")
		C.say(G, G.f[k].n + "'s " + D.CARDS[id].n + " was a FEINT: " + G.f[o].n + "'s " + a.t + " goes on empty air", {"note": 1, "k": k, "feint": 1, "id": id, "bit": 1})
	else:
		C.stat(G, "feint_held")
		C.say(G, G.f[k].n + "'s " + D.CARDS[id].n + " was a FEINT: " + G.f[o].n + " did not bite", {"note": 1, "k": k, "feint": 1, "id": id})
		if T.feintPunish and a and a.t == "block":   # FEINT2: a held feint can be countered
			var opts: Array = []
			for x in C.payable(G, o):
				if D.CARDS[x].w == 1:
					opts.append({"t": "counter", "id": x})
			if opts.size():
				cur.feintPunish = 1
				C.stat(G, "feint_punish")
				opts.append({"t": "stay"})
				C.open_window(G, o, "counter", opts)
