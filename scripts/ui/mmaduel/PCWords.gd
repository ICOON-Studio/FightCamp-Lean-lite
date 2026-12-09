extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/words.mjs's functions - what a card does, what an answer stops, why a card
## fizzled. The words themselves are PCText (generated from the page). Display only, no rule.

const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const CG := preload("res://scripts/rules/mmaduel/MDCage.gd")   # CAGE1: the cage words follow the rule set
const NEXT := {"CLOSER": {"LONG": "MID", "MID": "CLOSE"}, "AWAY": {"CLOSE": "MID", "MID": "LONG"}}


static func pos_name(p) -> String:
	return str(TX.POS.get(str(p).trim_suffix("_TOP").trim_suffix("_BOTTOM"), p))


static func _dest(c: Dictionary) -> String:
	var d = c.get("destination_position_on_success")
	var s = d.values()[0] if typeof(d) == TYPE_DICTIONARY and not d.is_empty() else d
	if s == null or s == "" or s == "no_change":
		return ""
	var k: String = str(s).trim_suffix("_TOP").trim_suffix("_BOTTOM")
	return str(TX.POS.get(k, s))


static func _steps(c: Dictionary) -> String:
	var t: Array = []
	for r in c.get("ranges", []):
		if NEXT[c.dir].has(r):
			t.append(str(r).to_lower() + " to " + str(NEXT[c.dir][r]).to_lower())
	return ("step in: " if c.dir == "CLOSER" else "step back: ") + (" or ".join(t) if not t.is_empty() else "one step")


static func _amount(c: Dictionary, dflt: int = 1) -> int:
	var a = c.get("amount")
	return int(a) if a else dflt


## what a card does, first words first
static func does(c: Dictionary) -> String:
	var e = c.get("effect_id")
	if e != null and TX.EFFECT.has(e):
		return str(TX.EFFECT[e]).replace("{n}", str(_amount(c)))
	match c.kind:
		"STRIKE":
			var zs: Array = []
			for z in c.zones:
				zs.append(TX.ZONE[z])
			return "hits his " + " or ".join(zs)
		"FEINT":
			return "looks like an attack - if he answers it, his answer is spent and you get +1 momentum; if not, your next strike +1 to hit"
		"RECOVERY":
			return "+" + str(_amount(c, 2)) + " breath, 1 fatigue off"
		"MOVE":
			return _steps(c) if c.get("dir") == "CLOSER" or c.get("dir") == "AWAY" else "a step"
		"TAKEDOWN":
			return "takes him down - you on top" + (" in " + _dest(c).to_lower() if _dest(c) != "" else "")
		"CLINCH":
			return "tie him up in the clinch"
		"PULL_GUARD":
			return "pull him down into your guard"
		"GROUND":
			return "to " + _dest(c).to_lower() if _dest(c) != "" else "a better position"
		"SUB":
			return "submission: +" + str(c.get("progress", 1) if c.get("progress") else 1) + " - at 3 he taps"
		"FOLLOW":
			return "follow him down to the ground, on top"
		"ESCAPE":
			return "escape" + (" to " + _dest(c).to_lower() if _dest(c) != "" else "")
		"STANDUP":
			return "back to your feet"
		"DISENGAGE":
			return "stand up out of his guard"
		"CAGE":
			return CG.card_words(CG.words_r)
	return ""


## the families an answer card stops (NARROW: a specialist only its first one; Basic Cover all, weakly)
static func answers(rules: Dictionary, rc: Dictionary) -> Array:
	var k: Array = rc.reaction.get("answers", {}).keys()
	if rules.get("narrow", false) and not rc.get("basic", false):
		k = k.slice(0, 1)
	var out: Array = []
	for f in k:
		out.append(TX.FAM.get(f, f))
	return out


## why a committed card did nothing when it came up (FIZZLE), in a few plain words (web/words.mjs fizzleWhy; REVIEWFIX1 D5)
static func _grounded(p: String) -> bool:
	return p.ends_with("_TOP") or p.ends_with("_BOTTOM")


## RULEFIX1 D: ex = PCRuleFix.fizzle_extra (cost = the taxed cost, tax = what added to it, mine = the player's card) - optional
static func fizzle_why(c: Dictionary, at: String, rng, sta: int, mom: int = 9, ex: Dictionary = {}) -> String:
	var src: Array = c.source_positions
	var mine = ex.get("mine")
	var his: bool = typeof(mine) == TYPE_BOOL and not mine   # his card (mine false); null = nobody's view
	var yours: bool = typeof(mine) == TYPE_BOOL and mine
	if not src.has(at) and at == "KNOCKED_DOWN":
		return "he was knocked down" if his else ("you were knocked down" if yours else "knocked down")
	if not src.has(at) and at == "OVER_DOWNED":
		return "you were knocked down" if his else "he was knocked down"
	if not src.has(at):
		var feet: bool = src.has("STANDING") or src.has("CLINCH")
		var ground: bool = false
		for x in src:
			if _grounded(str(x)):
				ground = true
		if _grounded(at) and not ground:
			return "the fight went to the ground"
		if not _grounded(at) and not feet:
			return "already back on the feet"
		if at == "CLINCH" and not src.has("CLINCH"):
			return "tied up in the clinch"
		if at == "STANDING" and not src.has("STANDING"):
			return "the clinch was broken"
		if _grounded(at):
			var base: String = at.trim_suffix("_TOP").trim_suffix("_BOTTOM")
			return "the position changed: " + str(TX.POS.get(base, at)).to_lower() + (", on top" if at.ends_with("_TOP") else ", underneath")
		return "the fight moved"
	var rs: Array = c.ranges
	if not rs.is_empty() and rng != null and (at == "STANDING" or at == "CLINCH") and not rs.has("CLOSE" if at == "CLINCH" else str(rng)):
		return "out of range - " + str(rng).to_lower() + ", needs " + " or ".join(rs).to_lower()
	if c.kind == "MOVE" and c.get("dir") == "CLOSER":
		return "already close"
	if c.kind == "MOVE" and c.get("dir") == "AWAY":
		return "already far"
	if int(c.get("mom", 0) if c.get("mom") else 0) > mom:
		return "not enough momentum"
	var cost: int = int(ex.get("cost", c.sta))
	if sta < cost:
		if cost <= int(c.sta):
			return "too tired"
		var tax = ex.get("tax")
		return "too tired: " + (str(tax) + ", costs " if tax != null else "costs ") + str(cost) + ", " + ("he has " if his else "you have ") + str(sta)
	if (c.get("requires_status", []) if c.get("requires_status") != null else []).has("CAGE_PRESSURE"):
		return "not on the cage"
	if c.kind == "GROUND" or c.kind == "ESCAPE":
		return "already there"
	return "too tired or not possible from there"


## a card face drops " (basic)" from its name
static func nm(c: Dictionary) -> String:
	return str(c.name).replace(" (basic)", "")


static func pct(v) -> String:
	return str(roundi(float(v))) + "%"
