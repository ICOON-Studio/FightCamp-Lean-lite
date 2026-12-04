extends RefCounted
## NARREXE1 (S597): the fight's narrator, part 2 of 3 - the chain, the NEXT line, the big beats and the exchange headline.
## TWO HOMES OF ONE THING: proto/twohands/narrate4.js (web) and F4Narrate*.gd (.exe) - same words from the same log lines;
## change both the same day, tests/fight4_narrate_test.gd must show 0 differences. Pure: reads the game log, no UI, no audio.
## Use: var S := F4Narrate.session({names, ids, me, TUNE, have}); for each log line after its picture: var o := F4Narrate.feed(S, e)
## (o.t: "line" with b (a big beat) / part (the slab so far) / ex (the exchange's headline, WHY, NEXT, row), "round", "end").

const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Y := preload("res://scripts/rules/fight4/F4NarrateWhy.gd")
const Rd := preload("res://scripts/rules/fight4/F4NarrateRound.gd")

const TAGS := [[" counters$", "Counter"], [" presses$", "Press"], [" fires back$", "Fires back"]]
## NARRATE6: each jargon word glossed once a fight, in grey, on the exchange where it first shows
const GLOSS := {"Trade": "punches back instead of defending", "Slip": "dodges straight punches", "Roll": "ducks under hooks", "Block high": "covers the head", "Block low": "covers the body",
	"Clinch": "holds to stop the punches", "No defence": "takes it", "Guard up": "the attacker's own block", "Counter": "a free punch after a miss", "Press": "one more punch while he is hurt",
	"Fires back": "punches back in the middle of the combination", "fake": "a feint: shown, not thrown", "CRIT": "critical hit: extra damage", "GUARD BROKEN": "his block is gone for this combination", "Tie-up": "holds to stop the punches"}
## NARRATE6: the lead rule the rules applied (core finish() why), in plain words
const RULE := {"the knockdown": "a knockdown takes the lead", "the critical hit": "a crit takes the lead", "made him miss and countered": "make him miss and counter: the lead is yours",
	"he made him miss": "make him miss and the lead is yours", "the faster man after the break": "after a tie-up the faster man leads", "he broke the guard": "break his guard and you keep the lead",
	"he hit air": "punches that only hit air lose the lead", "his jab won it": "a jab that lands in the trade takes the lead", "a missed heavy punch": "miss a heavy punch and you lose the lead",
	"more of his punches landed than were stopped": "land more than he stops and you keep the lead", "more were stopped than landed": "more stopped than landed: the lead goes over",
	"he landed more": "the man who lands more leads", "level: it changes hands": "level: the lead changes hands", "a clean punch landed": "land clean and you keep the lead",
	"he threw nothing": "throw nothing and you lose the lead", "every punch was stopped": "stop every punch and you take the lead", "the trade landed": "land your trade punch and you take the lead",
	"he keeps it": "nothing decided it: the lead stays"}
const DEFN := "^\\S+ (is caught stepping back|cannot tie him up|covers up)\\b"


static func gl(N: Dictionary, w: String) -> String:
	if not N.has("gl"):
		N.gl = {}
	var x: int = int(N.round) * 100 + int(N.ex)
	if not GLOSS.has(w):
		return ""
	if not N.gl.has(w):
		N.gl[w] = x
	return " [[q|(%s)]]" % GLOSS[w] if N.gl[w] == x else ""


static func rule_of(N: Dictionary, ld) -> String:
	if ld == null or not W.has(ld, "lead") or (W.jt(N.TUNE.get("exch")) and W.has(ld, "x") and ld.x >= N.TUNE.exch):
		return ""
	if ld.get("why") == "he keeps it" and ld.get("ended") == "clinch":
		return "a tie-up ends it: the lead stays"
	return str(RULE.get(str(ld.get("why", "")), ""))


static func _answ(a: String) -> String:
	if W.t("^Trade", a):
		return "Trade"
	if W.t("^takes it", a):
		return "No defence"
	return a


static func _clinch_k(N: Dictionary, l: Dictionary) -> int:
	var k: int = N.names.find(W.tx(l).split(" ")[0])
	return k if k >= 0 else (int(l.k) if W.has(l, "k") else 0)


## the whole exchange as the strip shows it: [owner, words] units in order, both men
static func units_of(N: Dictionary, L: Array) -> Array:
	var u: Array = []
	var C: Dictionary = N.CARDS
	var ld = W.first(L, func(l): return W.has(l, "lead"))
	var tg: Dictionary = {}
	for l in L:
		var lt: String = W.tx(l)
		if not W.f(l, "p") and not W.f(l, "feint") and not W.f(l, "step") and lt != "":
			for pr in TAGS:
				if W.t(pr[0], lt):
					var k: int = int(l.k) if W.has(l, "k") else N.names.find(lt.split(" ")[0])
					if k >= 0:
						tg[k] = pr[1]
		if W.f(l, "p"):
			var k: int = int(l.k)
			var rw: String = W.res_word(N, l)
			var g2: String = gl(N, "CRIT") if W.t("CRIT$", rw) else gl(N, "GUARD BROKEN") if W.t("GUARD BROKEN", rw) else ""
			u.append([k, (str(tg[k]) + ": " if tg.has(k) else "") + "%s → %s" % [W.pn(l.get("id"), C), rw] + (gl(N, tg[k]) if tg.has(k) else "") + g2])
			tg.erase(k)
		elif W.f(l, "feint") and W.f(l, "id") and W.has(l, "k"):
			var o: int = 1 - int(l.k)
			var bit: bool = W.f(l, "bit") or W.t("empty air", lt)
			u.append([int(l.k), "fake %s - %s %s" % [W.pn(l.id, C), "you" if W.me(N, o) else str(N.names[o]), "bit" if bit else "did not bite"] + gl(N, "fake")])
		elif W.f(l, "note") and W.t(W.ANS, lt):
			var m: Array = W.ex(W.ANS, lt)
			var k: int = N.names.find(m[1])
			if k >= 0:
				u.append([k, "defends: [[a|%s]]%s" % [_answ(m[2]), gl(N, _answ(m[2]))], 1])
		elif W.f(l, "combo") and W.t(" his guard up$", lt) and W.has(l, "lk"):
			u.append([int(l.lk), "[[d|Guard up]]" + gl(N, "Guard up")])
		elif W.f(l, "note") and W.t(DEFN, lt):
			var k: int = N.names.find(lt.split(" ")[0])
			var m: Array = W.ex(DEFN, lt)
			if k >= 0:
				u.append([k, "[[d|%s]]" % ("Step back - caught" if m[1] == "is caught stepping back" else "Tie-up failed" if m[1] == "cannot tie him up" else "Cover up")])
		elif W.f(l, "clinch"):
			u.append([_clinch_k(N, l), "Tie-up" + gl(N, "Tie-up")])
		elif W.f(l, "step") and W.has(l, "k"):
			var rg: String = W.rng(l.get("d"))
			u.append([int(l.k), "Circle out" if l.step == "circle" else "%s to %s" % [W.MVW.get(l.step, "Move"), rg if rg != "undefined" and rg != "" else "?"]])
	if ld != null and ld.get("left") is Array and not ld.left.is_empty() and W.has(ld, "lk"):
		for id in ld.left:
			u.append([int(ld.lk), "[[g|%s: not thrown (%s)]]" % [W.pn(id, C), "stopped" if ld.get("ended") == "stopped" else "combo cut"]])
	# NARRATE6: the defence choice first, labelled ("IRON defends: TRADE")
	return u.filter(func(x): return x.size() > 2) + u.filter(func(x): return x.size() <= 2)


## NARRATE6: one unit a line, each with its man's chip
static func chain_of(N: Dictionary, L: Array) -> String:
	return "\n".join(units_of(N, L).map(func(u): return W.tk(u[0], W.Who(N, u[0]).to_upper()) + W.NB + str(u[1])))


## NEXT with its reason in a few words, from the rules' own why (said from the player's side)
static func lead_reason(N: Dictionary, ld, P: Array = []) -> String:
	if ld == null or not W.has(ld, "lead"):
		return ""
	var L: int = int(ld.lead)
	var A: int = int(ld.lk) if W.has(ld, "lk") else (int(ld.was) if W.has(ld, "was") else 1 - L)
	var me: int = N.me
	var C: Dictionary = N.CARDS
	var Wo := func(k): return "you" if W.me(N, k) else str(N.names[k])
	var Ws := func(k): return "your" if W.me(N, k) else str(N.names[k]) + "'s"
	var pn := func(l): return W.pn(l.id, C)
	var fL = W.first(P, func(l): return l.k == L and W.land(l))
	var gL = W.first(P, func(l): return l.k == 1 - L and W.land(l))
	var hook := func(l): return W.card(N, l.id).get("line") == "hook"
	match str(ld.get("why", "")):
		"he made him miss":
			var s = W.last(P, func(l): return l.k == A and l.res == "slipped")
			return "%s %s %s %s" % [Wo.call(L), "rolled under" if hook.call(s) else "slipped", Ws.call(A), pn.call(s)] if s != null else "%s made %s miss" % [Wo.call(L), Wo.call(A)]
		"made him miss and countered":
			var s = W.last(P, func(l): return l.k == A and l.res != "hit" and l.res != "crit")
			var h: String = "%s %s %s %s" % [Wo.call(L), "blocked" if s.res == "blocked" else "rolled under" if hook.call(s) else "slipped", Ws.call(A), pn.call(s)] if s != null else "%s made %s miss" % [Wo.call(L), Wo.call(A)]
			return h + (" and countered" if fL != null else "")
		"every punch was stopped":
			return "every punch of yours was stopped" if W.me(N, A) else "every punch %s threw was stopped" % N.names[A]
		"a clean punch landed":
			if fL == null:
				return "%s landed clean" % Wo.call(L)
			if gL != null and P.find(gL) < P.find(fL):
				return "%s still landed the %s" % [Wo.call(L), pn.call(fL)]
			return "%s %s landed first" % [Ws.call(L), pn.call(fL)] if gL != null else "%s %s landed" % [Ws.call(L), pn.call(fL)]
		"his jab won it":
			return "%s jab won the trade" % Ws.call(L)
		"the critical hit":
			var cs: Array = W.D.stable_sort(P.filter(func(l): return l.k == L and l.res == "crit"), func(x, y): return int(y.get("dmg", 0)) - int(x.get("dmg", 0)))
			var c = cs[0] if not cs.is_empty() else null
			return "%s %s crit" % [Ws.call(L), pn.call(c)] if c != null else "%s crit" % Ws.call(L)
		"the knockdown":
			return "%s knockdown" % Ws.call(L)
		"the trade landed":
			return "only %s %s landed" % [Ws.call(L), pn.call(fL)] if fL != null else "%s trade punch landed" % Ws.call(L)
		"a missed heavy punch":
			var hs: Array = W.D.stable_sort(P.filter(func(l): return l.k == A and not W.land(l) and l.res != "blocked"), func(x, y): return int(W.card(N, y.id).get("w", 0)) - int(W.card(N, x.id).get("w", 0)))
			return "%s missed the heavy %s" % [Wo.call(A), pn.call(hs[0])] if not hs.is_empty() else "%s missed a heavy punch" % Wo.call(A)
		"he hit air":
			return "%s punches all fell short" % Ws.call(A)
		"he threw nothing":
			return "%s threw nothing" % Wo.call(A)
		"he keeps it":
			var kept: bool = W.has(ld, "was") and int(ld.was) == L
			var any: bool = P.any(func(l): return W.land(l))
			return ("the tie-up ended it, " if ld.get("ended") == "clinch" else "") + "%s %s the lead%s" % [Wo.call(L), W.vb(N, L, "keep", "keeps") if kept else W.vb(N, L, "take", "takes"), ", nothing landed" if not any and ld.get("ended") != "clinch" else ""]
		"he landed more":
			return "%s landed %d, %s %d" % [Wo.call(L), P.filter(func(l): return l.k == L and W.land(l)).size(), Wo.call(1 - L), P.filter(func(l): return l.k == 1 - L and W.land(l)).size()]
		"more of his punches landed than were stopped":
			return "more of %s punches landed than were stopped" % Ws.call(L)
		"more were stopped than landed":
			return "more of %s punches were stopped than landed" % Ws.call(A)
		"level: it changes hands":
			return "level, so the lead changes hands"
		"the faster man after the break":
			return "%s %s faster out of the clinch" % [Wo.call(L), W.vb(N, L, "are", "is")]
		"he broke the guard":
			return "%s broke %s guard" % [Wo.call(L), Ws.call(1 - L)]
	return str(ld.get("why", "")) if W.jt(ld.get("why")) else ""


## on the round's last exchange the next thing is the bell
static func next_of(N: Dictionary, ld, P: Array) -> String:
	if ld == null or not W.has(ld, "lead"):
		return ""
	if W.jt(N.TUNE.get("exch")) and W.has(ld, "x") and ld.x >= N.TUNE.exch:
		return "Next: the bell"
	var r: String = lead_reason(N, ld, P)
	return ("Next: you attack" if W.me(N, ld.lead) else "Next: %s attacks" % N.names[ld.lead]) + (" - " + r if r != "" else "")


## ONE LINE as it plays: only the big beats (knockdown, crit, guard break, a feint that bit). { k, text, key, icon, big, voice } or null
static func on_line(N: Dictionary, e: Dictionary):
	var r = null
	if W.f(e, "kd"):
		var nk = W.name_key(N, "kd", e.k)
		r = {"k": e.k, "text": "%s %s %s down!" % [W.tk(e.k, W.Who(N, e.k).to_upper()), W.vb(N, e.k, "put", "puts"), W.who(N, 1 - e.k)], "key": nk if nk != null else "pbp_kd", "icon": "kd", "big": 1}
	elif W.f(e, "p") and e.get("res") == "crit":
		r = {"k": e.k, "text": "%s lands flush! %s%s %s" % [W.head(N, e), W.MINUS, W.js(e.get("dmg")), W.card(N, e.get("id")).get("zone", "")], "key": "pbp_crit", "icon": "crit", "big": 1}
	elif W.f(e, "p") and W.t("HIS GUARD BREAKS", e.get("t")):
		r = {"k": e.k, "text": "%s breaks %s guard!" % [W.head(N, e), W.whose(N, 1 - e.k)], "key": "pbp_guardbreak", "icon": "shield", "big": 0}
	elif W.f(e, "feint") and (W.f(e, "bit") or W.t("empty air", e.get("t"))):
		r = {"k": e.k, "text": "%s - %s %s!" % [W.tk(e.k, (W.Whose(N, e.k) + " feint").to_upper()), W.who(N, 1 - e.k), W.vb(N, 1 - e.k, "bite", "bites")], "key": "pbp_feint_bit", "icon": "feint", "big": 0}
	if r == null:
		return null
	r.voice = null
	if r.big or not W.jt(N.beatSpoke):
		var v = W.say(N, r.key)
		if v == null and str(r.key).begins_with("nm_"):
			v = W.say(N, "pbp_kd")
		if v != null:
			N.beatSpoke = 1
		r.voice = v
	N.beat = r
	return r


## WHILE THE EXCHANGE PLAYS: the slab so far - the last big beat (or "Iron attacks") and the chain. Its side is the attacker's
static func on_partial(N: Dictionary, L: Array) -> Dictionary:
	var P: Array = L.filter(func(l): return W.f(l, "p"))
	var c = W.first(L, func(l): return W.has(l, "lk"))
	var A: int = 0
	if c != null:
		A = int(c.lk)
	elif not P.is_empty():
		A = int(P[0].k)
	else:
		var hk = W.first(L, func(l): return W.has(l, "k"))
		A = int(hk.k) if hk != null else 0
	var b = N.beat
	var lp = P.back() if not P.is_empty() else null
	var ct: bool = L.any(func(l): return W.t(" counters$", W.tx(l)))
	var text: String
	if b != null:
		text = b.text
	elif lp != null and int(lp.k) != A:
		text = "%s %s" % [W.tk(lp.k, W.Who(N, lp.k).to_upper()), W.vb(N, lp.k, "counter", "counters") if ct else W.vb(N, lp.k, "fire back", "fires back")]
	else:
		text = "%s %s" % [W.tk(A, W.Who(N, A).to_upper()), W.vb(N, A, "attack", "attacks")]
	return {"k": A, "last": N.last if W.jt(N.last) else "", "text": text, "chain": chain_of(N, L), "icon": b.icon if b != null else "hit"}


## THE EXCHANGE, at its lead line: { pbp: { k, text, key, icon, chain, side, total, voice }, an: { text, key, tip, voice }, next, tag, row }
static func on_exchange(N: Dictionary, L: Array) -> Dictionary:
	var nm: Array = N.names
	var C: Dictionary = N.CARDS
	var P: Array = L.filter(func(l): return W.f(l, "p"))
	var ldv = W.first(L, func(l): return W.has(l, "lead"))
	var ld: Dictionary = ldv if ldv != null else {}
	var A: int = int(ld.lk) if W.has(ld, "lk") else (int(P[0].k) if not P.is_empty() else 0)
	var B: int = 1 - A
	var byA: Array = P.filter(func(l): return l.k == A and W.land(l))
	var byB: Array = P.filter(func(l): return l.k == B and W.land(l))
	var kd = W.first(L, func(l): return W.f(l, "kd"))
	var crit = Y.big1(P.filter(func(l): return l.res == "crit"))
	var hurt = W.first(P, func(l): return W.t(" is HURT", l.get("t")))
	var ctr = W.first(L, func(l): return W.t(" counters$", W.tx(l)))
	var feint_bit = W.first(L, func(l): return W.f(l, "feint") and (W.f(l, "bit") or W.t("empty air", l.get("t"))))
	var feint_held = W.first(L, func(l): return W.f(l, "feint") and W.t("did not bite", l.get("t")))
	var cl = W.first(L, func(l): return W.f(l, "clinch"))
	var warn = W.first(L, func(l): return W.t("the referee (warns|takes)", W.tx(l)))
	var gb = W.first(P, func(l): return W.t("HIS GUARD BREAKS", l.get("t")))
	var stop = W.first(L, func(l): return W.t("^it stops", W.tx(l)))
	var ans: Dictionary = {}
	for l in L:
		var m: Array = W.ex(W.ANS, W.tx(l))
		if not m.is_empty():
			var k: int = nm.find(m[1])
			if k >= 0:
				ans[k] = W.rx("^Trade, .*").sub(m[2], "Trade")
	for l in P:
		if W.land(l):
			N.bout.landed[int(l.k)] += 1
	for l in P:
		if l.res == "crit":
			N.bout.crits[int(l.k)] += 1
	if kd != null:
		N.bout.kd.append({"r": kd.get("r"), "k": kd.k, "by": W.pn(crit.id, C) if crit != null else ""})
	for k in [0, 1]:
		if W.jt(ans.get(k)):
			N.ans[k].append(ans[k])
			N.bout.ans[k][ans[k]] = int(N.bout.ans[k].get(ans[k], 0)) + 1
	var H: Dictionary = Y.headline(N, {"A": A, "B": B, "P": P, "byA": byA, "byB": byB, "kd": kd, "crit": crit, "hurt": hurt, "ctr": ctr,
		"feintBit": feint_bit, "feintHeld": feint_held, "cl": cl, "warn": warn, "gb": gb, "stop": stop})
	var p: Dictionary = H.p
	var kind: String = H.kind
	p.chain = chain_of(N, L)
	var took: Array = W.took_of(P)
	p.side = A
	p.total = "Damage: you took %d - %s took %d" % [took[N.me], N.names[1 - N.me], took[1 - N.me]] if took[0] != 0 or took[1] != 0 else ""
	if N.get("spec", false) and p.total != "":
		p.total = "Damage: %s took %d - %s took %d" % [N.names[0], took[0], N.names[1], took[1]]
	var nxt: String = next_of(N, ld, P)
	var X: Dictionary = {"kind": kind, "kl": H.kl, "A": A, "B": B, "L": L, "P": P, "ans": ans, "ld": ld, "byA": byA, "kd": kd, "feintBit": feint_bit, "stop": stop, "gb": gb}
	var why: Dictionary = Y.fresh1(N, Y.analyst(N, X))
	var tag: String = Rd.status_tag(N, X)
	var big: bool = kd != null or crit != null or hurt != null
	p.voice = null if W.jt(N.beatSpoke) else W.say(N, p.key)
	why.voice = null
	if why.key != null and (big or int(N.ex) - int(N.lastAn) >= 2):
		why.voice = W.say(N, why.key)
		if why.voice != null:
			N.lastAn = N.ex
	Rd.round_book(N, X, p)
	var row: Dictionary = {"n": L[0].get("x") if not L.is_empty() else N.ex + 1, "k": A, "total": p.total, "cards": P.filter(func(l): return l.k == A).map(func(l): return l.id),
		"res": p.icon, "text": p.text, "chain": p.chain, "why": why.text, "sub": why.get("sub", ""), "next": nxt, "rule": rule_of(N, ld), "tag": tag}
	N.rl.append(row)
	N.ex += 1
	N.beatSpoke = 0
	N.beat = null
	N.last = W.plain(p.text)
	return {"pbp": p, "an": why, "next": nxt, "rule": row.rule, "tag": tag, "row": row}


## a narrator session for one bout: the narrator + the lines of the exchange so far
static func session(o: Dictionary) -> Dictionary:
	return {"N": W.new_narrator(o), "acc": []}


## the booth's line(): every log line after its picture. Returns { t: "line" | "round" | "end" | "corner", ... }
static func feed(S: Dictionary, e: Dictionary) -> Dictionary:
	var N: Dictionary = S.N
	if W.f(e, "round"):
		S.acc = []
		var r: Dictionary = Rd.on_round(N, e)
		return {"t": "round", "pbp": r.pbp, "an": r.an, "story": r.story, "adv": r.adv}
	if W.f(e, "end"):
		var s: Dictionary = Rd.fight_story(N, e)
		return {"t": "end", "lines": s.lines, "voice": s.voice}
	if W.has(e, "corner"):
		return {"t": "corner"}
	S.acc.append(e)
	var out: Dictionary = {"t": "line", "b": on_line(N, e)}
	if not W.has(e, "lead"):
		out.part = on_partial(N, S.acc)
	else:
		out.ex = on_exchange(N, S.acc)
		out.ex.last = N.last
		S.acc = []
	return out


## the moment an exchange starts: a one-line LAST and who attacks (the booth's begin())
static func begin(S: Dictionary, e: Dictionary, side: int) -> Dictionary:
	var N: Dictionary = S.N
	var k: int = side
	if W.has(e, "lk"):
		k = int(e.lk)
	elif e.get("v") is Dictionary and W.has(e.v, "lead"):
		k = int(e.v.lead)
	elif W.has(e, "k"):
		k = int(e.k)
	return {"n": e.get("x"), "k": k, "last": N.last if W.jt(N.last) else "", "text": "%s %s" % [W.tk(k, W.Who(N, k).to_upper()), W.vb(N, k, "attack", "attacks")], "chain": ""}
