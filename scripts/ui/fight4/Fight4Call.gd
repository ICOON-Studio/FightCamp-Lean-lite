extends RefCounted
## S597 (owner, on the "YOU LAND / 1 HIT / -12 HEAD" replay words: "make it like a speaker would say it 'hits him with the jab for
## ##'"): the replay words after an exchange read as a ringside call, three rows -
##   "YOU HIT HIM WITH" / "IRON HITS YOU WITH"   (a crit: "ROCK(S)")
##   "THE LEFT HOOK" / "THE JAB AND THE CROSS" / "JAB, CROSS AND HOOK" / "4 PUNCHES"
##   "FOR 12 TO THE HEAD" / "FOR 19, HEAD AND BODY"
## Pure: the HUD (Fight4Hud.replay) lays the rows out; the web page has the same words (fight4.html comboHit).


## who: "YOU" or his name; names: the landed punches in order; head / body: what they took; crit: one of them crit
static func rows(who: String, names: Array, head: int, body: int, crit: bool) -> Array:
	var you := who == "YOU"
	var verb := ("ROCK" if crit else "HIT") + ("" if you else "S")
	var r1 := "%s %s %s WITH" % [who, verb, "HIM" if you else "YOU"]
	var n: Array = []
	for x in names:
		n.append(str(x).to_upper())
	var r2 := ""
	if n.size() == 0:
		r2 = "A PUNCH"
	elif n.size() == 1:
		r2 = "THE " + str(n[0])
	elif n.size() == 2:
		r2 = "THE %s AND THE %s" % [n[0], n[1]]
	else:
		r2 = ", ".join(n.slice(0, n.size() - 1)) + " AND " + str(n[-1])
		if r2.length() > 26:
			r2 = "%d PUNCHES" % n.size()
	var r3 := "FOR %d" % (head + body)
	if head > 0 and body > 0:
		r3 += ", HEAD AND BODY"
	elif head > 0:
		r3 += " TO THE HEAD"
	else:
		r3 += " TO THE BODY"
	return [r1, r2, r3]


## HUDC6: the third row split round its number - "FOR 7 TO THE HEAD" -> ["FOR", "7", "TO THE HEAD"], "FOR 12, HEAD AND BODY" ->
## ["FOR", "12", "HEAD AND BODY"]: the HUD draws the number biggest (critic 5 item 5, his words kept)
static func num_row(r3: String) -> Array:
	var m := RegEx.create_from_string("^FOR (\\d+),? ?(.*)$").search(r3)
	if m == null:
		return ["", r3, ""]
	return ["FOR", m.get_string(1), m.get_string(2)]


## a font size that fits `t` in `w` pixels of the condensed arcade face (about half an em a letter), never above `top`
static func fit(t: String, w: float, top: int, low: int) -> int:
	return clampi(int(w / (0.5 * maxf(1.0, float(t.length())))), low, top)
