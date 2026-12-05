extends RefCounted
## FIGHT4 rules: the clinch roll - fight4_rules.mjs's tryClinch (GODOTFIGHT1A, S596), moved out of F4Rules.gd as it was
## (NIGHTRED598, the 500-line rule). F4Rules calls it from advance() and react(); same seed, same log as the JS
## (tests/fight4_rules_match_test.gd).

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Ca := preload("res://scripts/rules/fight4/F4Cause.gd")


static func try_clinch(G: Dictionary) -> void:
	var T: Dictionary = G.T
	var cur: Dictionary = G.cur
	var o: int = 1 - cur.k
	var f: Dictionary = G.f[o]
	var r: int = C.roll(G)
	cur.clinchDone = 1
	if T.feintRefund and cur.get("feint", 0) and not cur.get("feintDone", 0):   # FEINT2: the hold swallowed the feint
		var L: Dictionary = G.f[cur.k]
		if not cur.get("fi", 0):
			L.st = min(L.stMax, L.st + C.feint_price(T, cur.combo[0]))
		L.feintR = max(0, L.get("feintR", 0) - 1)
		cur.feint = 0
	var cp = C.clinch_p(T, f, G)   # LOCK1AP: clinchUp reads his first card
	if not G.sim and C.P.clinch_up_hit(T, G):
		C.stat(G, "clinch_up")
	Ca.ev(G, {"t": "tie", "w": o, "held": 1 if r <= cp else 0})
	if r <= cp:
		cur.ended = "clinch"
		f.clR += 1
		if T.clinchHead:
			f.head = min(f.headMax, f.head + T.clinchHead)
		for i in [0, 1]:   # clinchNoBack 2: only the man who clinched gets the stamina
			var x: Dictionary = G.f[i]
			if not (T.clinchNoBack == 1 and i == o) and not (T.clinchNoBack == 2 and i != o):
				x.st = min(x.stMax, x.st + T.clinchBack)
		while C.dist(G) < 2:
			if not C.on_ropes(G, cur.k):
				C.move(G, cur.k, "back")
			else:
				C.move(G, o, "back")
		C.stat(G, "clinch")
		C.say(G, f.n + " ties him up (rolled " + D.num(r) + " under " + D.num(cp) + "%): the referee breaks them at Mid", {"clinch": 1, "k": o, "note": 1})
		if T.holdWarn:
			if f.clR >= T.holdWarn:
				if not G.get("dedR", null):
					G.dedR = [0, 0]
				G.dedR[o] += 1
				if not G.get("dedT", null):
					G.dedT = [0, 0]
				G.dedT[o] += 1
				C.stat(G, "holdPoint")
				C.say(G, "the referee takes a point from " + f.n + " for holding", {"note": 1, "k": o, "warn": 2})
			elif f.clR == T.holdWarn - 1:
				C.say(G, "the referee warns " + f.n + " for holding", {"note": 1, "k": o, "warn": 1})
	else:
		cur.ans = {"t": "none", "failed": "clinch"}
		C.say(G, f.n + " cannot tie him up (rolled " + D.num(r) + " over " + D.num(cp) + "%)", {"note": 1})
