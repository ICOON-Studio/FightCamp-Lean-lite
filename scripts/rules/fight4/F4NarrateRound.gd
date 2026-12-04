extends RefCounted
## NARREXE1 (S597): the fight's narrator, part 4 - the status tag beside NEXT, the round's book, the round story at the bell and
## the fight story. TWO HOMES OF ONE THING with proto/twohands/narrate4.js (change both the same day; tests/fight4_narrate_test.gd
## 0 differences). Pure: no UI, no audio.

const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Nc := preload("res://scripts/rules/fight4/F4NarrateCause.gd")


## a small dim tag beside "Next": the state that matters for what comes (never the why)
static func status_tag(N: Dictionary, X: Dictionary) -> String:
	var L: Array = X.L
	var S = L.back().get("s") if not L.is_empty() else null
	var T: Dictionary = N.TUNE
	var ld: Dictionary = X.ld
	var hurt = W.first(X.P, func(l): return W.t(" is HURT", l.get("t")))
	if hurt != null:
		var hk: int = 1 - int(hurt.k)
		return "%s HURT - a crit there can drop %s" % [(W.Whose(N, hk) + " " + str(W.card(N, hurt.id).get("zone"))).to_upper(), W.vb(N, hk, "you", "him")]
	if S != null and T.get("tired") != null:
		for k in [0, 1]:
			if S[k][2] <= T.tired and not W.jt(N.tired[k]):
				N.tired[k] = 1
				return "%s %s TIRED" % [W.Who(N, k).to_upper(), W.vb(N, k, "ARE", "IS")]
	if W.has(ld, "lead") and N.streak[int(ld.lead)] >= 3:
		var Ld: int = int(ld.lead)
		return "%s %s ATTACKED %d IN A ROW" % [W.Who(N, Ld).to_upper(), W.vb(N, Ld, "HAVE", "HAS"), N.streak[Ld]]
	return ""


## the round's book: turning points (with their exchange numbers) and what the player's punches and answers met
static func round_book(N: Dictionary, X: Dictionary, _p: Dictionary) -> void:
	var P: Array = X.P
	var me: int = N.me
	var R: Dictionary = N.rs
	var kind: String = X.kind
	var dmg: int = 0
	for l in P:
		if W.land(l):
			dmg += int(l.dmg) if W.jt(l.get("dmg")) else 0
	var x = X.L[0].get("x") if not X.L.is_empty() and W.jt(X.L[0].get("x")) else N.ex + 1
	var hurt: bool = P.any(func(l): return W.t(" is HURT", l.get("t")))
	var sc: int = 10 if X.kd != null else 6 if kind == "crit" else 5 if hurt else 4 if kind == "feint" else 3 if kind == "stop" or kind == "counter" else 2 if dmg >= 15 else 0
	var kl = X.kl
	var pn: String = W.pn(kl.id, N.CARDS) if kl != null else ""
	var ws: String = W.whose(N, kl.k) if kl != null else ""
	var tw: String = W.who(N, 1 - int(kl.k)) if kl != null else ""
	var tt: String
	if X.kd != null:
		tt = "%s %s put %s down" % [ws, pn, tw]
	elif kind == "crit":
		tt = "%s %s crit, %s%s" % [ws, pn, W.MINUS, W.js(kl.get("dmg"))]
	elif hurt and kl != null:
		tt = "%s %s hurt %s" % [ws, pn, tw]
	elif kind == "feint":
		tt = "%s feint opened up the %s" % [ws, pn]
	elif kind == "stop":
		tt = "%s %s stopped the combination" % [ws, pn]
	elif kind == "counter":
		tt = "%s counter %s" % [ws, pn]
	else:
		tt = "%d %s landed, %s%d" % [P.filter(func(l): return W.land(l)).size(), "strikes" if P.any(func(l): return W.land(l) and W.card(N, l.id).get("kb", 0)) else "punches", W.MINUS, dmg]   # KICKFIGHT2: kicks are strikes
	if sc != 0:
		N.tp.append({"x": x, "s": sc + dmg / 100.0, "k": int(kl.k) if kl != null else X.A, "t": W.cap(tt)})
	for l in P:
		if W.land(l):
			R.cnt[int(l.k)] += 1
	for l in P:
		if l.k == me:
			if W.land(l):
				R.mine.landed[l.id] = int(R.mine.landed.get(l.id, 0)) + 1
			elif l.res == "slipped":
				var w: String = "rolled" if W.card(N, l.id).get("line") == "hook" else "slipped"
				R.mine[w] += 1
			elif l.res == "blocked":
				R.mine.blocked += 1
			elif l.res == "short":
				R.mine.short += 1
	var a = X.ans.get(me)
	if W.jt(a) and not W.t("^(takes it|Trade)$", a):
		R.ans[a] = int(R.ans.get(a, 0)) + 1
		if P.any(func(l): return l.k != me and W.land(l)):
			R.ansHit[a] = int(R.ansHit.get(a, 0)) + 1


## Object.entries(d) sorted by count, most first (stable), the first or null
static func _top(d: Dictionary):
	var e: Array = []
	for k in d:
		e.append([k, d[k]])
	e = W.D.stable_sort(e, func(a, b): return b[1] - a[1])
	return e[0] if not e.is_empty() else null


static func advice(N: Dictionary) -> String:
	if N.get("spec", false):   # a watched bout: no player to advise
		return ""
	var R: Dictionary = N.rs
	var m: Dictionary = R.mine
	var he: String = N.names[1 - N.me]
	var hit = _top(R.ansHit)
	var best = _top(m.landed)
	if hit != null and hit[1] >= 2:
		return "Try: change your defence - %s hit through your %s %d times." % [he, W.lc(hit[0]), hit[1]]
	if m.slipped >= 2:
		return "Try: hooks - %s slipped %d of your straight punches." % [he, m.slipped]
	if m.rolled >= 2:
		return "Try: straight punches - %s rolled under %d of your hooks." % [he, m.rolled]
	if m.blocked >= 3:
		return "Try: aim where his gloves are not - %s blocked %d of your punches." % [he, m.blocked]
	if m.short >= 2:
		return "Try: step in first - %d of your punches fell short." % m.short
	if best != null and best[1] >= 2:
		return "Keep going: your %s landed %d times." % [W.pn(best[0], N.CARDS), best[1]]
	return ""


## AT THE BELL: the round story - the score once, 1-2 turning points with their exchange numbers, one thing to try
static func on_round(N: Dictionary, e: Dictionary) -> Dictionary:
	var nm: Array = N.names
	var m: Array = W.ex("END OF ROUND (\\d+): (?:level 10-10|(\\S+) 10-(\\d))(?: \\(([a-z ]+) (\\d+) v (\\d+)\\))?", e.get("t"))
	if m.is_empty():
		m = [null, null, null, null, null, null, null]
	var w: int = nm.find(m[2]) if W.jt(m[2]) else -1
	var R: int = N.round
	var kds: Array = N.bout.kd.filter(func(kd): return kd.r == R)
	var hi: int = maxi(int(m[5]), int(m[6])) if m[5] != null else 0
	var lo: int = mini(int(m[5]), int(m[6])) if m[5] != null else 0
	var why: Dictionary
	var kw = W.first(kds, func(kd): return kd.k == w)
	if w < 0:
		why = {"key": "an_round_close", "text": "Level round - nothing in it."}
	elif kw != null:
		why = {"key": "an_round_kd", "text": "The knockdown won it%s." % (" - the %s" % kw.by if W.jt(kw.by) else "")}
	elif m[5] != null and hi - lo >= 8:
		why = {"key": "an_round_power", "text": "The heavier punches won it."}
	elif m[5] != null:
		why = {"key": "an_round_volume", "text": "%s edged it - a little more clean work." % W.Who(N, w)}
	else:
		why = {"key": "an_round_close", "text": "Close round."}
	var srt: Array = W.D.stable_sort(N.tp, func(a, b): return (1 if b.k == w else 0) - (1 if a.k == w else 0) if (b.k == w) != (a.k == w) else (1 if b.s > a.s else -1 if b.s < a.s else 0))
	var top = srt[0] if not srt.is_empty() else null
	var others: Array = W.D.stable_sort(N.tp.filter(func(t): return not is_same(t, top)), func(a, b): return 1 if b.s > a.s else -1 if b.s < a.s else 0)
	var other = others[0] if not others.is_empty() else null
	var adv: String = advice(N)
	var tps: Array = []
	if top != null and w >= 0 and top.k == w:
		tps.append("%s won it on exchange %s: %s." % [W.Who(N, w), W.js(top.x), W.lc(top.t) if W.t("^Your ", top.t) else top.t])
	elif top != null:
		tps.append("Exchange %s: %s." % [W.js(top.x), top.t])
	if other != null:
		tps.append("Exchange %s: %s." % [W.js(other.x), other.t])
	var score: String = "LEVEL 10-10" if w < 0 else "%s 10-%s" % ["YOU" if W.me(N, w) else str(nm[w]).to_upper(), m[3]]
	var pk: int = N.me if w < 0 else w
	var pbp: Dictionary = {"k": pk, "text": "Round %d: %s" % [R, W.tk(pk, score)], "voice": W.say(N, "pbp_bell")}
	pbp.voice2 = W.say(N, W.name_key(N, "round", w)) if w >= 0 else null
	why.voice = W.say(N, why.key)
	var pat = Nc.pattern(N, w)   # NARRATE7: one pattern, one turning point, one plan
	var pl: String = Nc.plan(N, e, pat, adv, w)
	var story: Array = []
	if pat != null:
		story.append(pat.text)
	if top != null and not tps.is_empty():
		story.append(tps[0])
	if pl != "":
		story.append(pl)
	if story.size() < 2:
		story.push_front(why.text)
	if story.size() < 2:
		story.append("Clean punches this round: %s %d, %s %d." % [W.who(N, N.me), N.rs.cnt[N.me], nm[1 - N.me], N.rs.cnt[1 - N.me]])
	N.round += 1
	N.used = {}
	N.rl = []
	N.ex = 0
	N.lastAn = -9
	N.tired = [0, 0]
	N.tp = []
	N.rs = W.fresh_round()
	N.beat = null
	N.last = ""
	return {"pbp": pbp, "an": why, "story": story, "adv": pl if pl != "" else adv}


## THE END: two or three lines for the end panel - who and how, the turning point, the pattern
static func fight_story(N: Dictionary, e: Dictionary) -> Dictionary:
	var nm: Array = N.names
	var m: Array = W.ex("^(\\S+) wins by (.*)$", e.get("t"))
	var w: int = nm.find(m[1]) if not m.is_empty() else -1
	var l: int = 1 - w
	var lines: Array = []
	lines.append("A draw." if w < 0 else "%s %s by %s." % [W.Who(N, w), W.vb(N, w, "win", "wins"), W.rx(" \\(.*\\)$").sub(m[2], "")])
	if not N.bout.kd.is_empty():
		var kd: Dictionary = N.bout.kd[0]
		lines.append("The turn: round %s, %s put %s down." % [W.js(kd.r), "%s %s" % [W.whose(N, kd.k), kd.by] if W.jt(kd.by) else W.who(N, kd.k), W.who(N, 1 - int(kd.k))])
	if w >= 0:
		var top = _top(N.bout.ans[l])
		var pun: int = int(N.bout.punished[l].get(top[0], 0)) if top != null else 0
		if top != null and top[1] >= 3:
			lines.append("%s went to %s %d times%s." % [W.Who(N, l), W.lc(top[0]), top[1], " - %s read it %d %s" % [W.who(N, w), pun, "times" if pun > 1 else "time"] if pun != 0 else ""])
		else:
			lines.append("Clean punches: %s %d, %s %d." % [W.who(N, w), N.bout.landed[w], W.who(N, l), N.bout.landed[l]])
	var ko: bool = W.t("knockout|stopp|body shot", e.get("t"))
	var voice: Array = [W.say(N, "pbp_ko") if ko else null, W.say(N, W.name_key(N, "win", w)) if w >= 0 else W.say(N, "pbp_draw"), W.say(N, "an_fight")]
	return {"lines": lines.map(func(s): return W.cap(s)), "voice": voice.filter(func(v): return v != null)}
