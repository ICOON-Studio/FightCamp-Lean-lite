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


## why the deciding punch got in: the rules' record of what it met (e.c), as a clause after "because" (RESOLVE3 item 2: one
## sentence, no colon chains; a counter after his feint says the feint, never "after a miss")
static func _reason(N: Dictionary, e: Dictionary, L: Array, short: bool = false) -> String:
	var c: Dictionary = e.get("c", {}) if e.get("c") is Dictionary else {}
	var d: int = 1 - int(e.k)
	var a: String = "broken" if W.jt(c.get("bk")) else (str(c.get("a")) if W.jt(c.get("a")) else "none")
	var wd: String = "were" if _me(N, d) else "was"
	var who: String = _wl(N, d)
	if a == "counter":
		var feint := false
		var miss := false
		for l in L:
			if is_same(l, e):
				break
			if W.f(l, "feint") and int(l.get("k", -1)) == d:
				feint = true
			if W.f(l, "p") and int(l.k) == d and not (str(l.get("res")) in ["hit", "crit"]):
				miss = true
		if feint:
			return "%s %s open after %s feint" % [who, wd, _his(N, d)]
		if miss:
			return "%s %s open after %s miss" % [who, wd, _his(N, d)]
		return "it was a free counter"
	if W.jt(c.get("p")):
		if short:   # RESOLVE4 (critic: the chance was for the choice, not the result): the verdict card's Why has no %
			return "%s %s could not stop it" % [_whose(N, d).to_lower() if _me(N, d) else _whose(N, d), DEFN.get(a, "defence")]
		return "%s %s only stops %s%%" % [_whose(N, d).to_lower() if _me(N, d) else _whose(N, d), DEFN.get(a, "defence"), W.js(c.p)]
	if a == "trade":
		return "%s punched back into it" % who
	if a == "in":
		return "%s stepped in right onto it" % who
	if a == "back":
		return "it still reached when %s stepped back" % who
	if DEFN.has(a) and a != "guard" and a != "cover":
		return "%s %s cannot stop it" % [_his(N, d), DEFN[a]]
	if a == "broken":
		return "%s guard was broken" % (_whose(N, d).to_lower() if _me(N, d) else _whose(N, d))
	if a == "guard" or a == "cover":
		return "it beat %s guard" % _his(N, d)
	if a == "clinch" or a == "caught_clinch":
		return "%s went for the tie-up" % who
	if a == "bit":
		return "%s bit on the feint" % who
	if a == "caught_back" or a == "caught_in":
		return "%s %s caught stepping %s" % [who, wd, "in" if a == "caught_in" else "back"]
	var an: Dictionary = {}   # CUTWHY1 (S604, owner: "so how the player knwos why his punch did nothing ?"): his combination was cut - say which punches never came
	var done := 0
	for l in L:
		if an.is_empty() and l.get("combo") is Array and W.has(l, "lk") and int(l.lk) == d:
			an = l
		if int(l.get("k", -1)) == d and (W.f(l, "p") or (W.f(l, "feint") and W.f(l, "note"))):
			done += 1
	if not an.is_empty() and an.combo.size() > done:
		var nms: PackedStringArray = []
		for id in an.combo.slice(done):
			nms.append(str(W.card(N, id).get("n", id)))
		var nm: String = " and ".join(nms)
		if nms.size() > 2:
			nm = ", ".join(nms.slice(0, nms.size() - 1)) + " and " + nms[nms.size() - 1]
		if short:
			return ("%s last %d punches never came" % [_his(N, d), nms.size()]) if nms.size() > 2 else ("%s %s never came" % [_his(N, d), nm])
		return "it landed first"   # the booth keeps it short (the verdict card and the NOT THROWN tiles name the punches)
	for l in L:
		if W.f(l, "p") and int(l.k) == d:
			return "%s %s punching too" % [who, wd]
	return "%s had no defence" % who


## RESOLVE4: the verdict card's Why - the same reason, short (no %), as its own sentence: "You were punching too."
static func why_short(N: Dictionary, e: Dictionary, L: Array) -> String:
	var s := _reason(N, e, L, true)
	return s.substr(0, 1).to_upper() + s.substr(1) + "."


## "you" or his name, mid-sentence
static func _wl(N: Dictionary, k) -> String:
	return "you" if _me(N, k) else str(N.names[int(k)])


## the beat that decided the exchange: {i (1-based beat number), n, b, e, w (the winner, -1 even), text (the Why)} or {} (no damage).
## The Why is ONE sentence with the beat's number as a tag [n] (the booth paints it yellow)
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
	var why: String = _reason(N, e, L)
	var text: String
	if w < 0:
		text = "The biggest punch was %s %s [%d], %d to the %s, because %s." % [_whose(N, b.k).to_lower() if _me(N, b.k) else _whose(N, b.k), nm, best + 1, int(b.dmg), str(b.zone), why]
	else:
		text = "%s %s [%d] landed %d to the %s because %s." % [_whose(N, b.k), nm, best + 1, int(b.dmg), str(b.zone), why]
	return {"i": best + 1, "n": B.size(), "b": b, "e": e, "w": w, "text": text}


## the verb follows the damage, not the crit flag (critic item 7): a small crit says HITS, a big plain hit says ROCKS
static func verb_of(b: Dictionary) -> String:
	var t: String = str(b.words)
	if b.kind != "punch" or int(b.dmg) == 0:
		return t
	if int(b.dmg) >= 10:
		return t.replace(" HITS ", " ROCKS ").replace(" HIT ", " ROCK ")
	return t.replace(" ROCKS ", " HITS ").replace(" ROCK ", " HIT ")
