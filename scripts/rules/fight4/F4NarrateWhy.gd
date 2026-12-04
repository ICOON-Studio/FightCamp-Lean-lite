extends RefCounted
## NARREXE1 (S597): the fight's narrator, part 3 of 3 - the headline, the WHY (one a row, from the rules' own roll), the status
## tag, the round's book, the round story at the bell and the fight story. TWO HOMES OF ONE THING with proto/twohands/narrate4.js
## (change both the same day; tests/fight4_narrate_test.gd 0 differences). Pure: no UI, no audio.

const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

## never the same WHY twice in a round: a repeat gets a second wording
const ALT := [
	["^(\\S+) (?:is|are) tired - tired punches land less\\.$", "tired"],
	["^(\\S+) made (\\S+) miss, then countered - a counter crits more\\.$", "counter"],
	["^(\\S+) picked no defence - it came in clean\\.$", "nodef"],
	["^(\\S+) (?:was|were) punching too - a punch into a punch crits more\\.$", "into"],
]
## NARRATE6: what answers a defence picked again and again
const ANSWERS_IT := [["^Trade", "a feint or a body shot answers it"], ["^Slip", "hooks and uppercuts beat it"], ["^Roll", "straight punches and uppercuts beat it"], ["(?i)^Block high", "body punches go under it"], ["(?i)^Block low", "head punches go over it"]]
const CRIT_RE := "crit \\d+% \\(([^)]*)\\)"


static func _alt(kind: String, m: Array) -> String:
	match kind:
		"tired":
			return "%s %s running on empty - another tired punch that missed." % [m[1], "are" if m[1] == "You" else "is"]
		"counter":
			return "Another counter - %s missed, and %s waiting for it." % [m[2], "you were" if m[1] == "You" else m[1] + " was"]
		"nodef":
			return "%s took it again with no defence - nothing stood in the way." % m[1]
	return "%s walked onto it again - a punch into a punch crits more." % m[1]


## RESOLVE1 (NARRATE8 item 2): an EVEN TRADE never reads as one man's clean punch alone
static func even_why(took: Array, w: Dictionary) -> Dictionary:
	var t: String = str(w.get("text", ""))
	if int(took[0]) != 0 and int(took[0]) == int(took[1]) and t.ends_with(" came in clean."):
		w = w.duplicate()
		w.text = t.substr(0, t.length() - " came in clean.".length()) + " came in clean - and the same came back."
	return w


static func fresh1(N: Dictionary, w: Dictionary) -> Dictionary:
	if not N.rs.has("whys"):
		N.rs.whys = []
	var seen: Array = N.rs.whys
	if seen.has(w.text):
		var lw: String = W.lc(w.text) if w.text.begins_with("You ") or w.text.begins_with("Your ") else w.text   # NARRATE7: a name keeps its capital
		var t2: String = "Again: %s" % lw
		for a in ALT:
			var m: Array = W.ex(a[0], w.text)
			if not m.is_empty():
				t2 = _alt(a[1], m)
				break
		var t0: String = w.text
		w = w.duplicate()
		var t3: String = "Same story: %s" % lw if seen.has(t2) else t2
		var n4: int = 4
		while seen.has(t3):   # RESOLVE1 (NARRATE8 item 2): a fourth time never repeats the third
			t3 = "%dth time: %s" % [n4, lw]
			n4 += 1
		w.text = t3
	seen.append(w.text)
	return w


## NARRATE6: the biggest punch (by damage, the first of equals), or null
static func big1(a: Array):
	var s: Array = W.D.stable_sort(a, func(x, y): return int(y.get("dmg", 0)) - int(x.get("dmg", 0)))
	return s[0] if not s.is_empty() else null


## " -12" after a headline (NARRATE6: the headline freezes on the biggest punch, with its number)
static func dm(l) -> String:
	return " %s%s" % [W.MINUS, W.js(l.dmg)] if l != null and W.jt(l.get("dmg")) else ""


## NARRATE6: when his picks explain it, the read and its answer
static func read_of(N: Dictionary, o: int, a) -> String:
	if W.me(N, o) or not W.jt(a):
		return ""
	var h: Array = N.ans[o].filter(func(x): return not W.t("^takes it", x))
	var n: int = h.filter(func(x): return x == a).size()
	for w in ANSWERS_IT:
		if W.t(w[0], a):
			return "%s has picked %s %d of %d - %s." % [N.names[o], W.lc(a), n, h.size(), w[1]] if h.size() >= 4 and n * 2 >= h.size() else ""
	return ""


static func how(d: String) -> String:
	return "rolled" if d == "roll" else "slipped" if d == "slip" else "blocked"


## PLAY-BY-PLAY: the biggest thing first, the thrower named first. { p: { k, text, key, icon }, kind, kl }
static func headline(N: Dictionary, h: Dictionary) -> Dictionary:
	var nm: Array = N.names
	var C: Dictionary = N.CARDS
	var A: int = h.A
	var B: int = h.B
	var P: Array = h.P
	var byA: Array = h.byA
	var byB: Array = h.byB
	var kl = null
	var kind: String
	var k: int
	var text: String
	var key
	var icon: String
	if h.kd != null:
		var kd: Dictionary = h.kd
		kl = h.crit if h.crit != null else W.last(P, func(l): return W.land(l))
		kind = "kd"
		k = int(kd.k)
		text = "%s puts %s down!" % [W.head(N, kl), W.who(N, 1 - k)] if kl != null else "%s %s %s down!" % [W.tk(k, W.Who(N, k).to_upper()), W.vb(N, k, "put", "puts"), W.who(N, 1 - k)]
		key = W.name_key(N, "kd", k)
		if key == null:
			key = "pbp_kd"
		icon = "kd"
	elif h.crit != null:
		kl = h.crit
		kind = "crit"
		k = int(kl.k)
		text = "%s lands flush!%s" % [W.head(N, kl), dm(kl)]
		key = "pbp_crit"
		icon = "crit"
	elif h.warn != null:
		kind = "warn"
		k = A
		text = W.cap(W.rep1(str(h.warn.t), str(nm[N.me]), "you")) + "."
		key = "pbp_deduct" if W.t("takes", h.warn.t) else "pbp_warn"
		icon = "card"
	elif h.hurt != null:
		kl = h.hurt
		kind = "land"
		k = int(kl.k)
		text = "%s hurts %s!%s" % [W.head(N, kl), W.who(N, 1 - k), dm(kl)]
		key = "pbp_hurt"
		icon = "hurt"
	elif h.ctr != null and not byB.is_empty():
		kl = big1(byB)
		kind = "counter"
		k = B
		text = "%s lands on the counter!%s" % [W.head(N, kl), dm(kl)]
		key = "pbp_counter"
		icon = "counter"
	elif h.gb != null:
		var gb: Dictionary = h.gb
		kl = gb
		kind = "land" if not byA.is_empty() or not byB.is_empty() else "block"
		k = int(gb.k)
		text = "%s breaks %s guard!" % [W.head(N, gb), W.whose(N, 1 - k)]
		key = "pbp_guardbreak"
		icon = "shield"
		if kind == "land":
			kl = big1(byA if not byA.is_empty() else byB)
			text = "%s breaks the guard - %s lands!%s" % [W.head(N, gb), W.hp(N, kl), dm(kl)]
	elif h.feintBit != null and not byA.is_empty():
		kl = big1(byA)
		kind = "feint"
		k = A
		text = "%s works - %s lands!%s" % [W.tk(A, (W.Whose(N, A) + " feint").to_upper()), W.hp(N, kl), dm(kl)]
		key = "pbp_feint_bit"
		icon = "feint"
	elif h.stop != null and not byB.is_empty():
		kl = byB[0]
		kind = "stop"
		k = B
		text = "%s stops %s combination!%s" % [W.head(N, kl), W.whose(N, A), dm(kl)]
		key = "pbp_stopped"
		icon = "counter"
	elif not byA.is_empty() and not byB.is_empty():
		kind = "trade"
		var f1: Dictionary = W.first(P, func(l): return W.land(l))
		kl = f1
		k = int(f1.k)
		text = "%s lands first in the trade!%s" % [W.head(N, f1), dm(f1)]
		key = "pbp_trade"
		icon = "trade"
	elif h.cl != null:
		var ck: int = maxi(0, nm.find(W.tx(h.cl).split(" ")[0]))
		kind = "clinch"
		k = ck
		text = "%s %s %s up." % [W.tk(ck, W.Who(N, ck).to_upper()), W.vb(N, ck, "tie", "ties"), W.who(N, 1 - ck)]
		key = "pbp_clinch"
		icon = "clinch"
	elif not byA.is_empty() or not byB.is_empty():
		var by: Array = byA if not byA.is_empty() else byB
		k = int(by[0].k)
		kl = big1(by)
		kind = "land"
		var body: bool = by.all(func(l): return W.card(N, l.id).get("zone") == "body")
		var jab: bool = by.all(func(l): return W.jt(W.card(N, l.id).get("jab")))
		text = W.head(N, kl) + " lands" + (" - his leg" if W.card(N, kl.id).get("zone") == "legs" else " to the body" if body and not W.t("^Body", W.pn(kl.id, C)) else "") + "!" + dm(kl) + (" (+%d more)" % (by.size() - 1) if by.size() > 1 else "")
		key = "pbp_body" if body else "pbp_jab" if jab else "pbp_land"
		icon = "hit"
	elif P.any(func(l): return l.k == A and l.res == "checked"):   # KICKFIGHT1: kick words
		kl = W.first(P, func(l): return l.k == A and l.res == "checked")
		kind = "block"
		k = A
		text = "%s is CHECKED - the kicker's own leg pays." % W.head(N, kl)
		key = "pbp_block"
		icon = "shield"
	elif P.any(func(l): return l.k == A and l.res == "jammed"):
		kl = W.first(P, func(l): return l.k == A and l.res == "jammed")
		kind = "miss"
		k = A
		text = "%s is JAMMED - too close to kick." % W.head(N, kl)
		key = "pbp_miss"
		icon = "miss"
	elif P.any(func(l): return l.k == A and l.res == "slipped"):
		kl = W.first(P, func(l): return l.k == A and l.res == "slipped")
		kind = "slip"
		k = A
		text = "%s is %s." % [W.head(N, kl), "rolled under" if W.card(N, kl.id).get("line") == "hook" else "slipped"]
		key = "pbp_slip"
		icon = "miss"
	elif P.any(func(l): return l.k == A) and P.filter(func(l): return l.k == A).all(func(l): return l.res == "blocked"):
		var ps: Array = P.filter(func(l): return l.k == A)
		kl = ps[0]
		kind = "block"
		k = A
		text = "%s: all blocked." % W.tk(A, (W.Whose(N, A) + " " + str(ps.size()) + " punches").to_upper()) if ps.size() > 1 else "%s is blocked." % W.head(N, kl)
		key = "pbp_block"
		icon = "shield"
	elif h.feintHeld != null and P.is_empty():
		var fk: int = int(h.feintHeld.k) if W.has(h.feintHeld, "k") else A
		kind = "feintHeld"
		k = fk
		text = "%s - %s %s not bite." % [W.tk(fk, (W.Whose(N, fk) + " feint").to_upper()), W.who(N, 1 - fk), W.vb(N, 1 - fk, "do", "does")]
		key = "pbp_feint_held"
		icon = "feint"
	elif P.any(func(l): return l.k == A and l.res == "short"):
		kl = W.first(P, func(l): return l.k == A and l.res == "short")
		kind = "short"
		k = A
		var sh: Array = P.filter(func(l): return l.k == A)
		text = "%s all fall short." % W.tk(A, (W.Whose(N, A) + " " + str(sh.size()) + " punches").to_upper()) if sh.size() > 1 and sh.all(func(l): return l.res == "short") else "%s falls short." % W.head(N, kl)
		key = "pbp_miss"
		icon = "miss"
	elif not P.is_empty():
		kl = W.first(P, func(l): return l.k == A)
		if kl == null:
			kl = P[0]
		kind = "miss"
		k = int(kl.k)
		text = "%s misses." % W.head(N, kl)
		key = "pbp_miss"
		icon = "miss"
	else:
		kind = "breath"
		k = A
		text = "%s %s a breath." % [W.tk(A, W.Who(N, A).to_upper()), W.vb(N, A, "take", "takes")]
		key = "pbp_breath"
		icon = "breath"
	return {"p": {"k": k, "text": text, "key": key, "icon": icon}, "kind": kind, "kl": kl}


static func _critwhy(N: Dictionary, id: String, k: int, o: int, c: Dictionary) -> Array:
	var cn: String = str(c.n) if not c.is_empty() else "punch"
	match id:
		"counter":
			return ["%s made %s miss, then countered - a counter crits more." % [W.Who(N, k), W.who(N, o)], "an_counter"]
		"he is punching":
			return ["%s %s punching too - a punch into a punch crits more." % [W.Who(N, o), W.vb(N, o, "were", "was")], "an_trade_crit"]
		"he has no stamina":
			return ["%s had no stamina left - %s could not cover." % [W.Who(N, o), W.vb(N, o, "you", "he")], "an_tired"]
		"he is hurt":
			return ["%s %s already hurt there - a hurt man gets hit flush." % [W.Who(N, o), W.vb(N, o, "were", "was")], "an_hurt"]
		"the ropes":
			return ["%s %s on the ropes - nowhere to go." % [W.Who(N, o), W.vb(N, o, "were", "was")], null]
		"fresh":
			return ["%s %s still fresh - sharp punches crit more." % [W.Who(N, k), W.vb(N, k, "were", "was")], null]
		"the lead holds":
			return ["%s kept the lead - the attack gets sharper each exchange." % W.Who(N, k), "an_dictate"]
		"guard broken":
			return ["%s guard was broken - nothing to stop it." % W.Whose(N, o), null]
		"he moved into it":
			return ["%s moved the wrong way - right into the punch." % W.Who(N, o), null]
		"the press":
			return ["%s walked in behind it - the press adds power." % W.Who(N, k), null]
		"at full reach":
			return ["%s %s was thrown at full reach - a straight punch is best at the end of its range." % [W.Whose(N, k), cn], null]
		"behind the jab":
			return ["The jab set up %s %s - a punch behind the jab crits more." % [W.whose(N, k), cn], null]
		"after the body punch":
			return ["The body punch brought %s guard down - then %s %s went upstairs." % [W.whose(N, o), W.whose(N, k), cn], null]
	return []


static func crit_parts(t) -> Array:
	var m: Array = W.ex(CRIT_RE, t)
	if m.is_empty():
		return []
	var out: Array = []
	for s in str(m[1]).split(", "):
		var x: Array = W.ex("^([+-]?\\d+) (.*)$", s)
		if not x.is_empty():
			out.append([x[2], int(x[1])])
	return out


static func pct_of(t, re: String):
	var m: Array = W.ex(re, t)
	return int(m[1]) if not m.is_empty() else null


static func caught(N: Dictionary, L: Array, o: int) -> bool:
	return L.any(func(l): return W.f(l, "note") and W.tx(l).begins_with(str(N.names[o]) + " is caught stepping back"))


## the answer that did not fit the punch: a slip beats straight punches, a roll beats hooks, a block covers one zone
static func misfit(N: Dictionary, c: Dictionary, a: String, o: int) -> Array:
	if W.t("^Slip", a) and c.line != "straight":
		return ["%s slipped - a slip only beats straight punches, and the %s is %s." % [W.Who(N, o), c.n, "a hook" if c.line == "hook" else "an uppercut"], "an_wrong_slip"]
	if W.t("^Roll", a) and c.line == "straight":
		return ["%s rolled - a roll only beats hooks, and the %s came straight." % [W.Who(N, o), c.n], "an_wrong_roll"]
	if W.rx("(?i)^Block high").search(a) != null and c.zone == "body":
		return ["%s blocked high - the %s went to the body." % [W.Who(N, o), c.n], "an_wrong_block"]
	if W.rx("(?i)^Block low").search(a) != null and c.zone == "head":
		return ["%s blocked low - the %s went upstairs." % [W.Who(N, o), c.n], "an_wrong_low"]
	return []


static func _r(text: String, key = null, tip = "", sub := "") -> Dictionary:
	return {"text": text, "key": key, "tip": tip, "sub": sub}


## THE WHY: exactly one a row, about the punch the headline names. tip = the numbers for the hover
static func analyst(N: Dictionary, X: Dictionary) -> Dictionary:
	var C: Dictionary = N.CARDS
	var T: Dictionary = N.TUNE
	var kind: String = X.kind
	var kl = X.kl
	var A: int = X.A
	var B: int = X.B
	var L: Array = X.L
	var P: Array = X.P
	var ld: Dictionary = X.ld
	var c: Dictionary = W.card(N, kl.id) if kl != null else {}
	var S = L.back().get("s") if not L.is_empty() else null
	var k: int = int(kl.k) if kl != null else A
	var o: int = 1 - k
	var a: String = str(X.ans.get(o, "")) if W.jt(X.ans.get(o)) else ""
	var tip: String = str(kl.t) if kl != null and W.has(kl, "t") else ""
	# NARRATE7: the lead streak is counted in F4Narrate.on_exchange (every exchange, whichever WHY speaks)
	if kind == "kd":
		return _r("%s head was already hurt - a crit there puts a man down." % W.Whose(N, 1 - int(X.kd.k)), "an_kd_hurt", W.tx(X.kd) if W.has(X.kd, "t") else "")
	if kind == "crit":
		var parts: Array = crit_parts(kl.get("t")).filter(func(x): return x[1] > 0 and x[0] != c.n and not W.t("^(Timing|his Chin)$", x[0]))
		parts = W.D.stable_sort(parts, func(x, y): return y[1] - x[1])
		var cm: Array = W.ex(CRIT_RE, kl.get("t"))
		var ctip: String = "crit: %s" % (cm[1] if not cm.is_empty() and W.jt(cm[1]) else "")
		var cp = pct_of(kl.get("t"), "crit (\\d+)%")
		var csub: String = "Its crit chance was %d%%." % cp if cp != null else ""
		var mis: Array = misfit(N, c, a, o)
		if not parts.is_empty():
			var cw: Array = _critwhy(N, parts[0][0], k, o, c)
			if not cw.is_empty():
				return _r(cw[0], cw[1], ctip, csub)
		if not mis.is_empty():
			return _r(mis[0], mis[1], ctip, csub)
		var df: Array = W.ex("(?:his|your) (block|slip|roll) (\\d+)%: rolled \\d+, it comes through", W.tx(kl))
		var sbk = W.first(L, func(l): return l.get("step") == "back" and l.get("k") == o)
		var thru: String
		if not df.is_empty() and df[1] == "block" and o == A:
			thru = "The %s got past %s raised guard - it stops %s%%, this one came through" % [c.n, W.whose(N, o), df[2]]
		elif df.is_empty() and a == "" and sbk != null:
			thru = "%s stepped back to %s - the %s still reached" % [W.Who(N, o), W.rng(sbk.get("d")), c.n]
		elif not df.is_empty():
			thru = "%s %s - the right answer, it works %s%% of the time; this time the %s got through" % [W.Who(N, o), how(df[1]), df[2], c.n]
		elif o == A:
			thru = "%s %s punching - nothing covered the %s" % [W.Who(N, o), W.vb(N, o, "were", "was"), c.n]
		elif caught(N, L, o):
			thru = "%s %s caught stepping back - the %s came in clean" % [W.Who(N, o), W.vb(N, o, "were", "was"), c.n]
		elif a == "" or W.t("^takes it", a):
			thru = "%s picked no defence - the %s came in clean" % [W.Who(N, o), c.n]
		else:
			thru = "The %s got through" % c.n
		return _r("%s, and it crit." % thru, null, ctip, csub)
	if kind == "feint":
		return _r("%s feint pulled %s defence - the real punch was free." % [W.Whose(N, A), W.whose(N, B)], "an_feint", W.tx(X.feintBit) if X.feintBit != null and W.has(X.feintBit, "t") else "")
	if kind == "stop":
		var cut: Dictionary = W.card(N, ld.left[0]) if ld.get("left") is Array and not ld.left.is_empty() else {}
		var rd: String = read_of(N, B, X.ans.get(B))
		var ikl: int = P.find(kl)
		var first_in: bool = not P.any(func(l): return l.k == A and W.land(l) and P.find(l) < ikl)
		if not cut.is_empty() and first_in and W.spd(c) > W.spd(cut):
			return _r("%s %s beat %s %s - the faster punch goes first." % [W.Whose(N, B), c.n, W.whose(N, A), cut.n], "an_trade", tip, rd if rd != "" else "Speed %d against %d." % [W.spd(c), W.spd(cut)])
		if not cut.is_empty() and first_in and W.spd(c) == W.spd(cut):
			return _r("Same speed - a tie goes to the man who traded, and %s did." % W.who(N, B), "an_trade", tip, rd if rd != "" else "Both speed %d." % W.spd(c))
		return _r("%s traded and %s %s landed - that ends the combination%s." % [W.Who(N, B), W.whose(N, B), c.n, " (the %s never came)" % cut.n if not cut.is_empty() else ""], "an_trade", tip, rd)
	if kind == "counter":
		var m = W.first(P, func(l): return l.k == A and (l.res == "slipped" or l.res == "short"))
		var bl = W.first(P, func(l): return l.k == A and l.res == "blocked")
		var fh = W.first(L, func(l): return W.f(l, "feint") and W.t("did not bite", l.get("t")))
		var rd: String = read_of(N, B, X.ans.get(B))
		var cn: String = "%s %s" % [W.whose(N, B), c.n]
		if m == null and fh != null:
			return _r("%s did not bite on %s feint - %s was a free counter." % [W.Who(N, B), W.whose(N, A), cn], "an_counter", tip, rd)
		if m != null:
			return _r("%s %s %s %s - %s was a free counter." % [W.Who(N, B), "stepped back from" if m.res == "short" else "rolled under" if W.card(N, m.id).get("line") == "hook" else "slipped", W.whose(N, A), W.pn(m.id, C), cn], "an_counter", tip, rd)
		if bl != null:
			return _r("%s blocked %s %s, then countered with %s." % [W.Who(N, B), W.whose(N, A), W.pn(bl.id, C), cn], "an_counter", tip, rd)
		return _r("%s countered into the opening with %s." % [W.Who(N, B), cn], "an_counter", tip, rd)
	if kind == "land" or kind == "trade":
		var mis: Array = misfit(N, c, a, o)
		if not mis.is_empty():
			return _r(mis[0], mis[1], tip)
		var h: Array = N.ans[o]
		var run: String = ""
		if h.size() >= 3 and h.slice(-3).all(func(x): return x == h.back()):
			run = h.back()
		if run != "" and run == a and not W.t("^(takes it|Trade)$", run):
			N.bout.punished[o][run] = int(N.bout.punished[o].get(run, 0)) + 1
			return _r("%s picked %s %d times - %s %s read it." % [W.Who(N, o), W.lc(run), h.filter(func(x): return x == run).size(), W.who(N, k), W.vb(N, k, "have", "has")], "an_read", "%s answers so far: %s" % [W.Whose(N, o), ", ".join(h)])
		var st: Array = W.ex("his (block|slip|roll) (\\d+)%: rolled (\\d+), it comes through", W.tx(kl))
		if not st.is_empty() and st[1] == "block" and o == A:
			return _r("%s %s got past %s raised guard - it stops %s%%, this one was in the other %d%%." % [W.Whose(N, k), c.n, W.whose(N, o), st[2], 100 - int(st[2])], null, tip)
		if not st.is_empty() and st[1] == "block":
			var bz: bool = c.zone == "body"
			return _r("%s %s got past %s %s block - it stops %s%% of %s punches, this one was in the %d%%." % [W.Whose(N, k), c.n, W.whose(N, o), "low" if bz else "high", st[2], "body" if bz else "head", 100 - int(st[2])], null, tip)
		if not st.is_empty():
			return _r("%s %s - the right answer, it works %s%% of the time; the %s was in the other %d%%." % [W.Who(N, o), how(st[1]), st[2], c.n, 100 - int(st[2])], null, tip)
		if kind == "trade" or a == "Trade":
			return _r("Both threw at once - the faster punch lands first.", "an_trade", tip, read_of(N, o, a))
		if caught(N, L, o):
			return _r("%s %s caught stepping back - the %s came in clean." % [W.Who(N, o), W.vb(N, o, "were", "was"), c.n], null, tip)
		var sb = W.first(L, func(l): return l.get("step") == "back" and l.get("k") == o)
		if sb != null and a == "":
			return _r("%s stepped back to %s - the %s still reached." % [W.Who(N, o), W.rng(sb.get("d")), c.n], null, tip)
		if o == A and a == "":
			return _r("%s %s punching - nothing covered the %s." % [W.Who(N, o), W.vb(N, o, "were", "was"), c.n], null, tip)
		if a == "" or W.t("^takes it", a):
			return _r("%s picked no defence - it came in clean." % W.Who(N, o), null, tip)
		var lp = pct_of(kl.get("t"), "under (\\d+)%")
		return _r("%s picked %s - it does not cover the %s." % [W.Who(N, o), W.lc(a), c.n], null, tip, "It had %d%% to land." % lp if lp != null else "")
	if kind == "slip":
		var roll: bool = c.line == "hook"
		var p = pct_of(kl.get("t"), "his (?:slip|roll) (\\d+)%")
		var rd: String = read_of(N, B, X.ans.get(B))
		return _r("%s %s - a %s, and %s %s is %s." % [W.Who(N, B), "rolled" if roll else "slipped", "roll beats hooks" if roll else "slip beats straight punches", W.whose(N, A), c.n, "a hook" if roll else "straight"], null, tip, rd if rd != "" else ("It works %d%% of the time." % p if W.jt(p) else ""))
	if kind == "block" and X.gb != null:
		return _r("%s %s hit the block so hard it broke %s guard - heavy punches into a guard wear it down." % [W.Whose(N, X.gb.k), W.pn(X.gb.id, C), W.whose(N, 1 - int(X.gb.k))], null, tip)
	if kind == "block":
		var zs: Array = []
		for l in P:
			if l.k == A and not zs.has(W.card(N, l.id).zone):
				zs.append(W.card(N, l.id).zone)
		var p = pct_of(kl.get("t"), "his block (\\d+)%")
		var went: String = ("to the body" if zs[0] == "body" else ("to the legs" if zs[0] == "legs" else "to the head")) if zs.size() == 1 else "where the gloves were"
		var rd: String = read_of(N, B, X.ans.get(B))
		var sw := "strikes" if P.any(func(l): return l.k == A and W.card(N, l.id).get("kb", 0)) else "punches"   # KICKFIGHT2 (critic A 11): a kick or a knee is a strike
		return _r("%s blocked %s and %s %s went %s - right into the block." % [W.Who(N, B), "low" if zs.size() == 1 and zs[0] != "head" else "high", W.whose(N, A), sw, went], null, tip, rd if rd != "" else ("It stops %d%% of each." % p if W.jt(p) else ""))
	if kind == "short":
		var sb = W.first(L, func(l): return l.get("step") == "back" and l.get("k") == o)
		return _r("%s stepped back to %s - the %s could not reach." % [W.Who(N, o), W.rng(sb.get("d")), c.n] if sb != null else "%s is too far for the %s." % [W.rng(kl.get("d")), c.n], null, tip)
	if kind == "miss":
		var sb = W.first(L, func(l): return l.get("step") == "back" and l.get("k") == o)
		if sb != null:
			return _r("%s stepped back to %s - the %s lost its reach and missed." % [W.Who(N, o), W.rng(sb.get("d")), c.n], null, tip)
		if S != null and T.get("tired") != null and S[k][2] <= T.tired:
			return _r("%s %s tired - tired punches land less." % [W.Who(N, k), W.vb(N, k, "are", "is")], "an_tired", tip)
		if c.line == "straight" and kl.get("d") == 1:
			return _r("Too close for a straight punch - it gets smothered.", null, tip)
		var hpp = pct_of(kl.get("t"), "over (\\d+)%")
		var rg: String = W.rng(kl.get("d"))
		if hpp != null and hpp < 60:
			return _r("%s is a hard range for the %s." % [rg, c.n], null, tip, "Only %d%% to land from there." % hpp)
		var cause: String
		if W.t("^Trade", a):
			cause = "%s chose to trade - %s stood and punched back, and the %s just missed." % [W.Who(N, o), W.vb(N, o, "you", "he"), c.n]
		elif a == "" or W.t("^takes it", a):
			cause = "Nothing stopped it - the %s just missed." % c.n
		else:
			cause = "The %s just missed." % c.n
		var sub: String = ("It lands %d%% from %s: a miss is about 1 in %d." % [hpp, rg, maxi(2, W.D.jround(100.0 / maxi(1, 100 - hpp)))] if hpp != null else "") + (" Keep throwing it." if W.me(N, k) else "")
		return _r(cause, null, tip, sub.strip_edges())
	if kind == "feintHeld":
		return _r("%s held still - a feint only works if he moves." % W.Who(N, B), null, "")
	if kind == "clinch":
		return _r("Holding buys stamina - the referee breaks them at Mid.", null, "")
	if kind == "warn":
		return _r("Too many holds this round - the referee counts every one.", null, "")
	return _r("No punch thrown - %s %s stamina back." % [W.who(N, A), W.vb(N, A, "get", "gets")], null, "")
