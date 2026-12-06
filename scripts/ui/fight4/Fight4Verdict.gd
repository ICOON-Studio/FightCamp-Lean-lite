extends RefCounted
## RESOLVE4 (S601): THE VERDICT, ONE CARD - the .exe twin of proto/twohands/f4_verdict.js, word for word. The RESOLVE3 critic
## (docs/resolve3/critic_review.md, list item 1): "One verdict card, one place": the deciding event in the winner's colour, a tug bar
## with both damage numbers, a Why of at most 10 words, and the one next action. Pure: no nodes. Fight4VerdictCard.gd draws it.
## VW is THE ONE WORDS TABLE (the web's VW, held equal by proto/twohands/tools/narrate_check.mjs); every outcome word comes from VW.out.

const RW := preload("res://scripts/ui/fight4/Fight4ResolveWhy.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

const VW := { "through_you": "YOUR %s GOT THROUGH", "through_him": "%s'S %s GOT THROUGH", "even": "EVEN", "blocked": "NOTHING LANDED", "none": "NO PUNCHES", "why_blocked": "Every punch missed or was stopped.", "why_none": "Nobody threw a punch.", "why_even": "Both men did %s damage.", "lead_you": "YOUR LEAD", "lead_you_sub": "PICK PUNCHES", "lead_him": "%s LEADS", "lead_him_sub": "READY", "next_round": "NEXT ROUND", "the_result": "THE RESULT", "go_sub": "CONTINUE", "you": "YOU", "damage": "DAMAGE", "round_so_far": "ROUND SO FAR", "the_card": "THE CARD", "out": { "land": "LANDED", "crit": "CRIT", "trade": "TRADED", "stop": "BLOCKED", "dodge": "SLIPPED", "miss": "MISSED", "feint": "FEINT USED", "kd": "DOWN", "none": "NOT THROWN", "nobite": "DID NOT BITE", "step": "MOVED" } }


static func _fmt(s: String, a: Array) -> String:
	var out := s
	for v in a:
		var at := out.find("%s")
		if at < 0:
			break
		out = out.substr(0, at) + str(v) + out.substr(at + 2)
	return out


static func _name(N: Dictionary, k: int) -> String:
	return str(N.names[k]).to_upper()


static func _is_me(N: Dictionary, k: int) -> bool:
	return W.me(N, k)


## the verdict of one exchange: L its lines (the verdict line excluded), lead who leads next (-1: none).
## {head, side (whose colour: 0 / 1, -1 neither), dmg [yours, his], names [left, right], why, next: {k, word, sub}, i (the deciding beat, 1-based; 0 none)}
static func verdict_of(N: Dictionary, L: Array, lead: int) -> Dictionary:
	var B: Array = RW.beats_with(N, L)
	var t := [0, 0]
	var punches := 0
	for x in B:
		if x.b.kind == "punch":
			punches += 1
			t[int(x.b.k)] += int(x.b.dmg)
	var spec := W.jt(N.get("spec"))
	var m: int = 0 if spec else int(N.me)
	var h: int = 1 - m
	var d: Dictionary = RW.decided(N, L)
	var head := ""
	var side := -1
	var why := ""
	var i := 0
	if t[0] == 0 and t[1] == 0:
		head = VW.blocked if punches > 0 else VW.none
		why = VW.why_blocked if punches > 0 else VW.why_none
	elif d.is_empty() or int(d.w) < 0:
		head = VW.even
		why = _fmt(VW.why_even, [t[0]])
		i = int(d.get("i", 0))
	else:
		var nm: String = str(W.card(N, d.b.id).get("n", d.b.id)).to_upper()
		side = int(d.w)
		i = int(d.i)
		head = _fmt(VW.through_you, [nm]) if _is_me(N, int(d.b.k)) else _fmt(VW.through_him, [_name(N, int(d.b.k)), nm])
		why = RW.why_short(N, d.e, L)
	var next: Dictionary
	if lead < 0:
		next = {"k": -1, "word": VW.next_round, "sub": VW.go_sub}
	elif _is_me(N, lead):
		next = {"k": lead, "word": VW.lead_you, "sub": VW.lead_you_sub}
	else:
		next = {"k": lead, "word": _fmt(VW.lead_him, [_name(N, lead)]), "sub": VW.lead_him_sub}
	return {"head": head, "side": side, "dmg": [t[m], t[h]], "names": [VW.you if _is_me(N, m) else _name(N, m), _name(N, h)], "why": why, "next": next, "i": i}


## ONE WORD PER OUTCOME (critic items 3 and 11): a beat's stamp word, from VW.out by its tone (CHECKED / JAMMED say BLOCKED,
## ROLLED says SLIPPED, SHORT says MISSED, FEINT says FEINT USED); a step keeps its move ("STEP IN")
static func stamp_word(b: Dictionary) -> String:
	return str(b.stamp) if b.kind == "step" else str(VW.out.get(str(b.tone), b.stamp))


## COLOUR = WHOSE GOOD NEWS (critic item 4): the side a beat's result is good for - a landed punch (or a knockdown, or a bitten
## feint) is the thrower's, a stopped / slipped / missed punch (or an unbitten feint) is the other man's; a step is nobody's (-1)
static func good_side(b: Dictionary) -> int:
	if b.kind == "step":
		return -1
	if b.kind == "kd":
		return int(b.k)
	if b.kind == "feint":
		return int(b.k) if str(b.ans).begins_with("Bit") else int(b.d)
	return int(b.k) if str(b.tone) in ["land", "crit", "trade"] else int(b.d)


## one line of it for the tests and the twin dump (f4_verdict.js verdictLine)
static func line(v: Dictionary) -> String:
	return " | ".join([v.head, str(v.side), "%d:%d" % [int(v.dmg[0]), int(v.dmg[1])], v.why, v.next.word, str(v.i)])
