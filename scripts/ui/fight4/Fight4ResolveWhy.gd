extends RefCounted
## RESOLVE2 (S600): THE BEAT THAT DECIDED IT, and the beats the resolve plays - the .exe twin of proto/twohands/f4_resolve_why.js,
## word for word (tests/fight4_resolve_why_test.gd). The critic of RESOLVE1 (WHY 4): "the one Why line explains the winner's only
## failure, not the win". The Why names the beat with the biggest damage swing toward the winner, in the winner's terms, worded
## from the rules' own record of that punch (e.c, NARRATE7's cause: what its dice met) - never the winner's own miss.
## A step is a beat of its own here (every beat gets its meeting). Pure: no nodes.

const Bt := preload("res://scripts/rules/fight4/F4NarrateBeat.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

const DEFN := {"block_head": "high block", "block_body": "low block", "slip": "slip", "roll": "roll", "cover": "cover", "guard": "guard", "back": "step back", "in": "step in"}
const STEP := {"in": ["STEP IN", "stepin", "STEPS IN", "STEP IN"], "back": ["STEP BACK", "back", "STEPS BACK", "STEP BACK"]}


static func _me(N: Dictionary, k) -> bool:
	return W.me(N, int(k))


static func _who(N: Dictionary, k) -> String:
	return "You" if _me(N, k) else str(N.names[int(k)])


static func _whose(N: Dictionary, k) -> String:
	return "Your" if _me(N, k) else str(N.names[int(k)]) + "'s"


static func _his(N: Dictionary, k) -> String:
	return "your" if _me(N, k) else "his"


## a step line -> its beat (one card, no answer)
static func step_of(N: Dictionary, e: Dictionary):
	if not W.f(e, "step") or W.f(e, "p"):
		return null
	var s: Array = STEP.get(str(e.step), ["CIRCLE", "back", "CIRCLES OUT", "CIRCLE OUT"])
	var k: int = int(e.k)
	var words: String = "%s %s" % ["YOU" if _me(N, k) else str(N.names[k]).to_upper(), s[3] if _me(N, k) else s[2]]
	return {"kind": "step", "k": k, "d": 1 - k, "id": s[1], "ans": "", "ansArt": "", "stamp": s[0], "dmg": 0, "zone": "", "words": words, "tone": "miss", "num": "", "rest": "", "text": words}


## every beat the resolve plays for these lines, in order, each with its line: [{b, e}]
static func beats_with(N: Dictionary, L: Array) -> Array:
	var out: Array = []
	var acc: Array = []
	for e in L:
		acc.append(e)
		var b = Bt.beat_of(N, e, acc)
		if b == null:
			b = step_of(N, e)
		if b != null:
			out.append({"b": b, "e": e})
	return out


## why the deciding punch got in: the rules' record of what it met (e.c)
static func _reason(N: Dictionary, e: Dictionary, L: Array) -> String:
	var c: Dictionary = e.get("c", {}) if e.get("c") is Dictionary else {}
	var d: int = 1 - int(e.k)
	var a: String = "broken" if W.jt(c.get("bk")) else (str(c.get("a")) if W.jt(c.get("a")) else "none")
	if a == "counter":
		return "a free counter after a miss"
	if W.jt(c.get("p")):
		return "%s %s stops %s%%, not this one" % [_whose(N, d), DEFN.get(a, "defence"), W.js(c.p)]
	if a == "trade":
		return "%s punched back into it" % _who(N, d)
	if a == "in" or a == "back":
		return "%s stepped %s%s" % [_who(N, d), a, ", right onto it" if a == "in" else ", it still reached"]
	if DEFN.has(a) and a != "guard" and a != "cover":
		return "%s %s cannot stop it" % [_his(N, d), DEFN[a]]
	if a == "broken":
		return "%s guard was broken" % _whose(N, d)
	if a == "guard" or a == "cover":
		return "it beat %s guard" % _his(N, d)
	if a == "clinch" or a == "caught_clinch":
		return "%s went for the tie-up" % _who(N, d)
	if a == "bit":
		return "%s bit on the feint" % _who(N, d)
	if a == "caught_back" or a == "caught_in":
		return "%s %s caught stepping %s" % [_who(N, d), "were" if _me(N, d) else "was", "in" if a == "caught_in" else "back"]
	var punching := false
	for l in L:
		if W.f(l, "p") and int(l.k) == d:
			punching = true
	return "%s had no defence%s" % [_who(N, d), (" - %s punching" % ("you were" if _me(N, d) else "he was")) if punching else ""]


## the beat that decided the exchange: {i (1-based beat number), n, b, e, w (the winner, -1 even), text (the Why)} or {} (no damage)
static func decided(N: Dictionary, L: Array) -> Dictionary:
	var B: Array = beats_with(N, L)
	var t := [0, 0]
	for x in B:
		if x.b.kind == "punch":
			t[int(x.b.k)] += int(x.b.dmg)
	if t[0] == 0 and t[1] == 0:
		return {}
	var w: int = 0 if t[0] > t[1] else (1 if t[1] > t[0] else -1)
	var best := -1
	var bs := 0
	for i in B.size():
		var b: Dictionary = B[i].b
		if b.kind != "punch" or int(b.dmg) == 0:
			continue
		var s: int = int(b.dmg) if (w < 0 or int(b.k) == w) else -int(b.dmg)
		if s > bs:
			bs = s
			best = i
	if best < 0:
		return {}
	var b: Dictionary = B[best].b
	var e: Dictionary = B[best].e
	var nm: String = str(W.card(N, b.id).get("n", b.id))
	var text: String = "%s %s (beat %d), %d to the %s: %s." % [_whose(N, b.k), nm, best + 1, int(b.dmg), str(b.zone), W.cap(_reason(N, e, L))]
	return {"i": best + 1, "n": B.size(), "b": b, "e": e, "w": w, "text": ("Even - the biggest: " + text) if w < 0 else text}


## the verb follows the damage, not the crit flag (critic item 7): a small crit says HITS, a big plain hit says ROCKS
static func verb_of(b: Dictionary) -> String:
	var t: String = str(b.words)
	if b.kind != "punch" or int(b.dmg) == 0:
		return t
	if int(b.dmg) >= 10:
		return t.replace(" HITS ", " ROCKS ").replace(" HIT ", " ROCK ")
	return t.replace(" ROCKS ", " HITS ").replace(" ROCK ", " HIT ")
