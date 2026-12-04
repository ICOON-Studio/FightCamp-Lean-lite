extends RefCounted
## FIGHT4 corner (GODOTFIGHT1A, S596): between rounds each man's corner does ONE thing (CORNER, CORNER3 of
## proto/twohands/core/fight4_rules.mjs): cornerGives, breathNow, cornerAuto, doCorner. setCorner is in F4Finish.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")


static func corner_gives(T: Dictionary, f: Dictionary, pick: String):
	if pick == "legs":
		return min(T.cornerSt, f.stMax - f.st)
	if pick == "body":
		return min(T.cornerBody, f.bodyMax - f.body)
	if pick == "cut":
		return min(T.cornerHead, f.headMax - f.head)
	return 0


## the body pick's breath this exchange (G.ex counts from 0)
static func breath_now(G: Dictionary, f: Dictionary):
	var b = f.get("breathR", 0)
	return b if b and (not G.T.cornerBreathN or G.ex <= G.T.cornerBreathN) else 0


static func corner_auto(G: Dictionary, k: int) -> String:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	if KB.hurt_legs(T, f) and not C.hurt_head(T, f):   # KICKFIGHT1: his legs first when they are hurt
		return "legs"
	if T.cornerSmart and T.cornerBreath:
		if C.hurt_head(T, f):
			return "cut"
		if f.st <= (T.cornerLow / 100.0) * f.stMax:
			return "legs"
		var vL = 0.5 * corner_gives(T, f, "legs")
		var bn = T.cornerBreathN if T.cornerBreathN else T.exch
		var vB = corner_gives(T, f, "body") + 0.5 * T.cornerBreath * bn * T.cornerSmart / 10.0
		var vC = corner_gives(T, f, "cut") * (0.5 if C.hurt_body(T, f) else 1)
		if vB >= vC and vB >= vL:
			return "body"
		return "cut" if vC >= vL else "legs"
	if C.hurt_head(T, f):
		return "cut"
	if C.hurt_body(T, f):
		return "body"
	if f.st <= 0.6 * f.stMax:
		return "legs"
	return "cut" if float(f.headMax - f.head) / f.headMax >= float(f.bodyMax - f.body) / f.bodyMax else "body"


static func do_corner(G: Dictionary, k: int, pick: String) -> void:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	if not D.CORNER.has(pick):
		push_error("corner pick " + pick)
		return
	var n = corner_gives(T, f, pick)
	if pick == "legs":
		f.st += n
		if f.get("legsMax", 0) and T.cornerLegs:   # KICKFIGHT1: the legs pick also gives the legs bar back
			var l = min(T.cornerLegs, f.legsMax - f.legs)
			f.legs += l
			f.legsBack = l
			if f.get("lowN", 0):
				f.lowN -= 1
	elif pick == "body":
		f.body += n
		if T.cornerBreath:
			f.breathR = T.cornerBreath
	else:
		f.head += n
	var cd: Array = G.cornerDone.duplicate()
	cd[k] = pick
	G.cornerDone = cd
	C.stat(G, "corner_" + pick)
	var what: String = ("his legs, +" + D.num(n) + " stamina" + ((", legs +" + D.num(f.get("legsBack", 0))) if f.get("legsMax", 0) and T.cornerLegs else "")) if pick == "legs" else (("his body, +" + D.num(n)) if pick == "body" else ("his head, +" + D.num(n)))
	C.say(G, f.n + "'s corner: " + what, {"corner": k, "pick": pick, "n": n})
