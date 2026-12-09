extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): web/turnui.mjs tipFor + play.mjs's own keys - what every hover panel says, word for
## word: {title, rows: [[label, value, cls]], foot} (PCKit.tip turns it into our Fight4Tip panel). null = no panel.

const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const A3 := preload("res://scripts/ui/mmaduel/PCAnswer3.gd")


static func _res(u, a: String):
	var X = TX.RES.get(a)
	if a == "ANSWER" and A3.answer_tip(u.C.rules) != null:
		X = A3.answer_tip(u.C.rules)   # ANSWER3: a Read earns a second answer
	if a == "CAGE":
		X = W.CG.tip_words(u.C.rules)   # CAGE1: what a point does under the rule set being played
	match a:
		"TURNS":
			X = {"name": "TURNS", "does": "Each round both men get 4 turns, one after the other (blue yours, red his).", "get": ""}
		"JUDGES":
			X = {"name": "THE JUDGES", "does": "Three judges score each round: damage, knockdowns, takedowns, positions, submission attempts. A level round goes to raw damage, then control, then momentum.", "get": ""}
		"SPEED":
			X = {"name": "SPEED", "does": "How fast the cards play out. Space skips ahead.", "get": ""}
		"HINT":
			X = {"name": "HINT", "does": "Off: you pick every card yourself; nothing is chosen for you. On: clicking him puts in the card the computer would play, and a HINT tag marks the best card and the best answer. The numbers on the cards are the same either way.", "get": ""}
		"HAND":
			X = {"name": "YOUR CARDS", "does": "Every card you hold, and the basics you always have. Click to see them all - a card you cannot play now says why.", "get": "You draw " + str(u.C.rules.drawPerAct) + " at the start of each turn; keep " + str(u.C.rules.handLimit) + " at most."}
		"CHANGES":
			var rows: Array = []
			for c in TX.CHANGES:
				rows.append(["v" + str(c[0]), ""])
			return {"title": "WHAT CHANGED", "rows": rows, "foot": TX.CHANGES[0][1]}
		"RULESET":
			return {"title": "RULES", "rows": [], "foot": "Which rules the fight uses. LIVE is the game as it plays now; TEST is the next rules being tried. Your pick stays in the address, so a link plays the same rules."}
		"SEED":
			return {"title": "BOUT No.", "rows": [], "foot": "The number deals the cards and the computer's dice. The same number and the same choices play the same bout."}
	if X == null:
		return null
	return {"title": X.name, "rows": [], "foot": str(X.does) + ("<br>" + str(X.get) if str(X.get) != "" else "")}


static func tip_for(u, key: String):
	var p: PackedStringArray = key.split(":")
	var kind: String = p[0]
	var a: String = p[1] if p.size() > 1 else ""
	var b: String = p[2] if p.size() > 2 else ""
	var c: String = p[3] if p.size() > 3 else ""
	match kind:
		"stat":   # HUDTOP1 (S609): an attribute meter's exact number
			var X = TX.RES.get(a)
			return {"title": str(X.name) + "  " + b + " / " + c, "rows": [], "foot": X.does} if X != null else null
		"res":
			return _res(u, a)
		"rv":
			for r in TX.RULESETS:
				if r.v == a:
					return {"title": "RULES " + str(r.get("label", str(r.v).replace("v1", "1."))), "rows": [], "foot": r.line}
			return null
		"sig":
			var F = u.C.fighters.get(a)
			if F == null or F.get("signature") == null:
				return null
			var R: Dictionary = u.C.rules
			var g: Dictionary = F.signature
			var k: String = g.kind
			var mx = {"COMBO": R.get("comboMax"), "CHOP": R.get("chopMax"), "CONTROL": R.get("ctlMax"), "THREAT": R.get("thrMax")}[k]
			var at = {"COMBO": 1, "CHOP": R.get("chopAt"), "CONTROL": R.get("ctlDrainAt"), "THREAT": R.get("thrMax")}[k]
			return {"title": str(g.name).to_upper() + " - " + str(F.name).to_upper(), "rows": [["holds", mx], ["pays from", str(at) + " (the red mark)"]], "foot": g.text}
		"pos":
			var t = TX.POS_TIP.get(a)
			return {"title": str(TX.POS.get(a, a)).to_upper(), "rows": [], "foot": t} if t != null else null
		"trait":
			var F2 = u.C.fighters.get(a)
			if F2 == null or F2.get("traits") == null or F2.traits.get(b) == null:
				return null
			return {"title": ("EDGE" if b == "edge" else "GAP") + " - " + str(F2.name).to_upper(), "rows": [], "foot": F2.traits[b]}
		"q":
			return {"title": "HIS CARD - HIDDEN", "rows": [], "foot": ("ATTACK: a strike, takedown, clinch or feint comes here." if a == "ATTACK" else "NO ATTACK: a step, set-up or breath.") + "<br>A Read uncovers it. The speed of the card stays hidden."}
		"card":
			return _card(u, a, b)
	if kind.begins_with("g") and u.has_method("gauntlet_tip"):
		return u.gauntlet_tip(key)
	return null


static func _card(u, id: String, row: String):
	var card = u.C.cards.get(id)
	if card == null:
		return null
	var R: Dictionary = u.C.rules
	var rows: Array = []
	var react = card.get("reaction")
	var who0: int = (1 - u.human) if row == "him" else u.human
	if react != null and react.get("kind") == "GUARD":
		return {"title": "GUARD " + str(R.get("guardPool")), "rows": CLEAN.guard_rows(u, who0) + [["on your whole body", str(R.get("guardPool")) + " points"],
			["each hit that lands", "-" + str(R.get("guardPerHit") if R.get("guardPerHit") else R.get("guardPool")) + " damage"],
			["a takedown or submission", str(R.get("guardCtrl")) + " harder"]], "foot": TX.RES.GUARD.does}
	var mv: Dictionary = CLEAN.move_tip(u, card, who0)   # HUDCLEAN1 (owner: "what guard pass does, it has no tooltip")
	if not mv.is_empty():
		return mv
	if card.kind == "REACTION":
		rows.append(["stops", ", ".join(W.answers(u.C.rules, card))])
	else:
		if card.kind == "STRIKE":
			var who: int = (1 - u.human) if row == "him" else u.human
			var pw: int = u.st.f[who].s.power if u.st != null else 3
			var pb: int = S.pmod(pw)
			var tot: int = maxi(0, card.dmg + pb)
			rows.append(["damage", str(tot) + " <small>(" + str(card.dmg) + (" + " if pb >= 0 else " - ") + str(absi(pb)) + " power " + str(pw) + ")</small>", "dm"])
			if card.get("combo_bonus"):
				rows.append(["in a combo", "+" + str(card.combo_bonus), "dm"])
		rows.append(["points", card.ap])
		rows.append(["breath", card.sta, "sg"])
		if card.get("mom"):
			rows.append(["momentum", card.mom])
		var where: String
		if card.source_positions.has("STANDING"):
			where = " / ".join(card.ranges).to_lower() if not card.ranges.is_empty() else "standing"
		else:
			var names: Array = []
			for pp in card.source_positions:
				var n: String = W.pos_name(pp)
				if not names.has(n):
					names.append(n)
			where = ", ".join(names.slice(0, 3))
		rows.append(["from", where])
	return {"title": str(card.name).to_upper(), "rows": rows, "foot": "Your answer on his turn." if card.kind == "REACTION" else W.does(card)}
