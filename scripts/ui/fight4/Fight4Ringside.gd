extends RefCounted
## GODOTFIGHT3 (S596): RINGSIDE - the announcer's ONE short line after an exchange, ported from proto/twohands/fight4_hud.js
## ringside(): who led and the big thing (a knockdown, a crit, a slip that took the lead, a hurt, a feint that bit, a hold
## warned). Plain words, 16 at most, no numbers. Pure: the same lines give the same words. tests/fight4_ringside_test.gd.
## Also the page's exchange-start rule (fight4.html playNew st / pendSt), so the screen knows when the line becomes LAST.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Beats := preload("res://scripts/ui/fight4/Fight4Beats.gd")


static func _pn(l) -> String:
	if l is Dictionary and l.has("id") and D.CARDS.has(l.id):
		var n: String = str(D.CARDS[l.id].n)
		for pre in ["Left ", "Right "]:
			if n.begins_with(pre):
				n = n.substr(pre.length())
		return n.to_lower()
	return "punch"


static func _landed(P: Array, k: int) -> Array:
	return P.filter(func(l): return int(l.k) == k and (l.res == "hit" or l.res == "crit"))


## lines: the log lines of the exchange; names: the two men's names by side
static func line(lines: Array, names: Array = ["You", "Him"]) -> String:
	var L: Array = lines.filter(func(l): return l is Dictionary and not l.is_empty())
	if L.is_empty():
		return ""
	var nm := func(k: int) -> String: return str(names[k]) if k >= 0 and k < names.size() else "He"
	var P: Array = L.filter(func(l): return Beats.has(l, "p"))
	var ld = null
	for i in range(L.size() - 1, -1, -1):
		if L[i].get("lead", null) != null:
			ld = L[i]
			break
	var A: int = 0
	if ld != null and ld.get("lk", null) != null:
		A = int(ld.lk)
	elif not P.is_empty():
		A = int(P[0].k)
	else:
		for l in L:
			if l.get("k", null) != null:
				A = int(l.k)
				break
	var kd = _first(L, func(l): return Beats.has(l, "kd"))
	var crit = null
	for i in range(P.size() - 1, -1, -1):
		if P[i].res == "crit":
			crit = P[i]
			break
	var hurt = _first(P, func(l): return str(l.get("t", "")).contains(" is HURT"))
	var fe = _first(L, func(l): return Beats.has(l, "feint") and Beats.has(l, "note"))
	var warn = null
	for i in range(L.size() - 1, -1, -1):
		if Beats.has(L[i], "warn"):
			warn = L[i]
			break
	var cl = _first(L, func(l): return Beats.has(l, "clinch"))
	var changed: bool = ld != null and ld.get("was", null) != null and ld.lead != ld.was
	var nl: int = int(ld.lead) if ld != null else A
	var why: String = str(ld.get("why", "")) if ld != null else ""
	var other = _first(P, func(l): return int(l.k) != nl)
	var s: Array = []
	if kd != null:
		var by: Array = _landed(P, int(kd.k))
		s.append("%s drops %s with the %s!" % [nm.call(int(kd.k)), nm.call(1 - int(kd.k)), _pn(crit if crit != null else (by[-1] if not by.is_empty() else null))])
	elif crit != null:
		s.append("%s lands a crushing %s on %s!" % [nm.call(int(crit.k)), _pn(crit), nm.call(1 - int(crit.k))])
	elif changed and why.contains("made him miss"):   # as the page: /made him miss/ also takes "he made him miss"
		s.append("%s slips the %s and makes him pay!" % [nm.call(nl), _pn(other)])
	elif changed and (why.contains("he made him miss") or why.contains("hit air")):
		s.append("%s makes %s miss the %s." % [nm.call(nl), nm.call(1 - nl), _pn(other)])
	elif changed and why.contains("every punch was stopped"):
		s.append("%s blocks everything %s throws." % [nm.call(nl), nm.call(1 - nl)])
	elif changed and (why.contains("trade landed") or why.contains("jab won")):
		s.append("%s trades and lands first." % nm.call(nl))
	elif changed and why.contains("heavy"):
		s.append("%s swings big and misses." % nm.call(1 - nl))
	elif changed and why.contains("threw nothing"):
		s.append("%s takes a breath." % nm.call(1 - nl))
	elif fe != null and Beats.has(fe, "bit"):
		s.append("%s sells the feint and %s bites." % [nm.call(int(fe.k)), nm.call(1 - int(fe.k))])
	elif hurt != null:
		s.append("%s hurts %s with the %s!" % [nm.call(int(hurt.k)), nm.call(1 - int(hurt.k)), _pn(hurt)])
	elif cl != null:
		s.append("%s ties him up to survive." % nm.call(int(cl.k)))
	elif not _landed(P, A).is_empty():
		s.append("%s lands the %s." % [nm.call(A), _pn(_landed(P, A)[0])])
	elif not P.is_empty():
		s.append("%s throws, nothing clean lands." % nm.call(A))
	else:
		s.append("%s takes a breath." % nm.call(A))
	if hurt != null and kd == null and not str(s[0]).contains("hurts"):
		s.append("%s is hurt!" % nm.call(1 - int(hurt.k)))
	if fe != null and not Beats.has(fe, "bit") and not str(s[0]).contains("feint"):
		s.append("%s does not bite on the feint." % nm.call(1 - int(fe.k)))
	if warn != null:
		s.append(("The referee takes a point from %s." if int(warn.warn) > 1 else "The referee warns %s for holding.") % nm.call(int(warn.k)))
	if changed and kd == null:
		s.append("Now it is %s's lead." % nm.call(nl))
	var out: String = s[0]
	for x in s.slice(1):
		if (out + " " + str(x)).split(" ", false).size() <= 16:
			out += " " + str(x)
	var rx := RegEx.create_from_string("\\d+")
	return rx.sub(out, "", true)


## HUDC4 (critic 3 item 2: "let the narrator line say the reaction only ... instead of repeating the punch and number"): the
## same moment as line() said as the OTHER man's answer - never the punch's name, never a number (the slab and the tile say
## those). Items 10: one short sentence first; the screen adds the second only if both fit one line.
static func react(lines: Array, names: Array = ["You", "Him"]) -> String:
	var L: Array = lines.filter(func(l): return l is Dictionary and not l.is_empty())
	if L.is_empty():
		return ""
	var nm := func(k: int) -> String: return str(names[k]) if k >= 0 and k < names.size() else "He"
	var P: Array = L.filter(func(l): return Beats.has(l, "p"))
	var ld = null
	for i in range(L.size() - 1, -1, -1):
		if L[i].get("lead", null) != null:
			ld = L[i]
			break
	var A: int = int(P[0].k) if not P.is_empty() else 0
	if ld != null and ld.get("lk", null) != null:
		A = int(ld.lk)
	var kd = _first(L, func(l): return Beats.has(l, "kd"))
	var crit = null
	for i in range(P.size() - 1, -1, -1):
		if P[i].res == "crit":
			crit = P[i]
			break
	var hurt = _first(P, func(l): return str(l.get("t", "")).contains(" is HURT"))
	var fe = _first(L, func(l): return Beats.has(l, "feint") and Beats.has(l, "note"))
	var cl = _first(L, func(l): return Beats.has(l, "clinch"))
	var changed: bool = ld != null and ld.get("was", null) != null and ld.lead != ld.was
	var nl: int = int(ld.lead) if ld != null else A
	var why: String = str(ld.get("why", "")) if ld != null else ""
	var s: Array = []
	if kd != null:
		s.append("%s goes down!" % nm.call(1 - int(kd.k)))
	elif crit != null:
		s.append("%s is rocked%s" % [nm.call(1 - int(crit.k)), " and hurt!" if hurt != null else "!"])
	elif hurt != null:
		s.append("%s is hurt!" % nm.call(1 - int(hurt.k)))
	elif changed and why.contains("made him miss"):
		s.append("%s slips it and takes over." % nm.call(nl))
	elif changed and (why.contains("hit air")):
		s.append("%s hits nothing but air." % nm.call(1 - nl))
	elif changed and why.contains("every punch was stopped"):
		s.append("%s covers up - nothing gets through." % nm.call(nl))
	elif changed and (why.contains("trade landed") or why.contains("jab won")):
		s.append("%s wins the trade." % nm.call(nl))
	elif changed and why.contains("heavy"):
		s.append("%s swings big and finds air." % nm.call(1 - nl))
	elif fe != null and Beats.has(fe, "bit"):
		s.append("%s bites on the feint." % nm.call(1 - int(fe.k)))
	elif cl != null:
		s.append("%s ties him up to survive." % nm.call(int(cl.k)))
	elif not _landed(P, A).is_empty():
		s.append("%s takes it clean." % nm.call(1 - A))
	elif not P.is_empty():
		s.append("%s stays clean." % nm.call(1 - A))
	else:
		s.append("%s takes a breath." % nm.call(A))
	if fe != null and not Beats.has(fe, "bit"):
		s.append("%s does not bite on the feint." % nm.call(1 - int(fe.k)))
	var rx := RegEx.create_from_string("\\d+")
	return rx.sub(" ".join(s), "", true)


static func _first(a: Array, f: Callable):
	for x in a:
		if f.call(x):
			return x
	return null


## the page's exchange start (fight4.html playNew): the rules mark END OF ROUND as a start - the next round's first line opens
## it. st: {"pend": bool}. True when this line opens a new exchange.
static func opens(e: Dictionary, st: Dictionary) -> bool:
	var round_or_end := Beats.has(e, "round") or Beats.has(e, "end")
	var s := Beats.has(e, "start") and not round_or_end
	if Beats.has(e, "start") and not s:
		st.pend = true
	elif st.get("pend", false) and not round_or_end:
		s = true
		st.pend = false
	return s
