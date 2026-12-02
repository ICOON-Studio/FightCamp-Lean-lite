extends RefCounted
## GODOTFIGHT5 (S596): the result page's reader for a bout fought in the card fight (m["f4"]). Pure: it reads the card
## fight's own log (m["f4_log"], kept by BoutNight.f4_finish) and the rounds F4Career.rounds_of made, never the old
## fight's exchange records. Every number the result page shows for a card bout comes from here:
##   exchanges(log) - one row an exchange: round, number, who led, the cards he led with, every punch, landed, damage,
##                    knockdowns, who won it (more damage, then more landed)
##   stats(m)       - the bout's totals each side: thrown, landed, head / body, crits, damage, times hurt, knockdowns
##                    suffered, exchanges won and led, each side's best card
##   cause(m)       - the one line that decided it (a stoppage, a 10-8 round, the tie-break, the clearest round)
##   why(m)         - WHY IT WAS WON / LOST: [headline, line, sharpen line]
## Sides: 0 = his boxer, 1 = the opponent. Names stay in the header (S448): "your boxer" / "the opponent" here.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

const ROLE := ["your boxer", "the opponent"]


static func is_f4(m: Dictionary) -> bool:
	if bool(m.get("f4", false)):
		return true
	var rounds: Array = m.get("rounds", [])
	return not rounds.is_empty() and bool((rounds[0] as Dictionary).get("f4", false))


static func card_name(id: String) -> String:
	return str((D.CARDS.get(id, {}) as Dictionary).get("n", id.capitalize()))


static func zone_of(id: String) -> String:
	return str((D.CARDS.get(id, {}) as Dictionary).get("zone", "head"))


static func exchanges(log: Array) -> Array:
	var out: Array = []
	var by := {}
	for e in log:
		if not (e is Dictionary) or not e.has("r"):
			continue
		var key := "%d_%d" % [int(e.r), int(e.get("x", 1))]
		if not by.has(key):
			by[key] = {"r": int(e.r), "x": int(e.get("x", 1)), "lead": -1, "combo": [], "punches": [], "landed": [0, 0], "dmg": [0, 0],
				"crits": [0, 0], "kd": [0, 0], "hurt": [0, 0], "lines": [], "won": -1}
			out.append(by[key])
		var x: Dictionary = by[key]
		if e.has("combo") and int(x.lead) < 0:
			x.lead = int(e.get("lk", -1))
			x.combo = (e.combo as Array).duplicate()
		if int(e.get("p", 0)):
			var k := int(e.get("k", 0))
			var res := str(e.get("res", ""))
			var hurt := str(e.get("t", "")).contains(" is HURT")
			x.punches.append({"k": k, "id": str(e.get("id", "")), "res": res, "dmg": int(e.get("dmg", 0)), "hurt": hurt})
			if res == "hit" or res == "crit":
				x.landed[k] += 1
				x.dmg[k] += int(e.get("dmg", 0))
				if res == "crit":
					x.crits[k] += 1
			if hurt:
				x.hurt[1 - k] += 1
		if int(e.get("kd", 0)):
			x.kd[1 - int(e.get("k", 0))] += 1
		if str(e.get("t", "")) != "" and not e.get("round", 0):
			(x.lines as Array).append(str(e.t))
	for x in out:
		var d: Array = x.dmg
		var l: Array = x.landed
		if int(x.kd[0]) != int(x.kd[1]):
			x.won = 1 if int(x.kd[0]) > int(x.kd[1]) else 0
		elif int(d[0]) != int(d[1]):
			x.won = 0 if int(d[0]) > int(d[1]) else 1
		elif int(l[0]) != int(l[1]):
			x.won = 0 if int(l[0]) > int(l[1]) else 1
	return out


## The bout's totals, his side first.
static func stats(m: Dictionary) -> Dictionary:
	var s := {"thrown": [0, 0], "landed": [0, 0], "head": [0, 0], "body": [0, 0], "crits": [0, 0], "dmg": [0, 0], "hurt": [0, 0],
		"down": [0, 0], "won": [0, 0], "led": [0, 0], "n": 0, "by_card": [{}, {}], "best": [{}, {}]}
	var exs := exchanges(m.get("f4_log", []))
	s.n = exs.size()
	for x in exs:
		if int(x.won) >= 0:
			s.won[int(x.won)] += 1
		if int(x.lead) >= 0:
			s.led[int(x.lead)] += 1
		for i in [0, 1]:
			s.hurt[i] += int(x.hurt[i])
			s.down[i] += int(x.kd[i])
		for p in x.punches:
			var k := int(p.k)
			s.thrown[k] += 1
			var cards: Dictionary = s.by_card[k]
			if not cards.has(p.id):
				cards[p.id] = {"id": p.id, "thrown": 0, "landed": 0, "dmg": 0, "crits": 0}
			cards[p.id].thrown += 1
			if p.res == "hit" or p.res == "crit":
				s.landed[k] += 1
				s.dmg[k] += int(p.dmg)
				s[zone_of(p.id)][k] += 1
				cards[p.id].landed += 1
				cards[p.id].dmg += int(p.dmg)
				if p.res == "crit":
					s.crits[k] += 1
					cards[p.id].crits += 1
	if exs.is_empty():   # no log kept (an older save): the rounds' own counts
		for r in m.get("rounds", []):
			for i in [0, 1]:
				s.landed[i] += int(((r as Dictionary).get("landed", [0, 0]) as Array)[i])
				s.crits[i] += int(((r as Dictionary).get("crits", [0, 0]) as Array)[i])
				s.head[i] += int(((r as Dictionary).get("landed", [0, 0]) as Array)[i])
	for i in [0, 1]:
		var best := {}
		for c in (s.by_card[i] as Dictionary).values():
			if best.is_empty() or int(c.dmg) > int(best.dmg) or (int(c.dmg) == int(best.dmg) and int(c.landed) > int(best.landed)):
				best = c
		s.best[i] = best
	return s


## The card's totals after each round, his first: [[10, 9], [19, 19], ...].
static func card(m: Dictionary) -> Array:
	var tot := [0, 0]
	for r in m.get("rounds", []):
		var p: Array = (r as Dictionary).get("pts", [0, 0])
		tot = [tot[0] + int(p[0]), tot[1] + int(p[1])]
	return tot


## The one line that decided the bout, in roles (the names are in the title).
static func cause(m: Dictionary) -> String:
	var rounds: Array = m.get("rounds", [])
	if rounds.is_empty():
		return ""
	var outcome := str(m.get("outcome", ""))
	var stop := str(m.get("stopped", ""))
	var win_side := 0 if outcome == "win" else (1 if outcome == "loss" else -1)
	if stop != "":
		var loser: String = ROLE[1 - maxi(win_side, 0)]
		var what := "%s did not beat the count" % loser if stop == "KO" else "%s went down %s and the referee stopped it" % [loser, str(m.get("f4_how", "")).replace(" knockdowns", " times")]
		return "Round %d decided it: %s." % [rounds.size(), what]
	var tot := card(m)
	var big := ""   # the 10-8 round for the winner, if there was one
	for i in rounds.size():
		var p: Array = (rounds[i] as Dictionary).get("pts", [0, 0])
		if big == "" and absi(int(p[0]) - int(p[1])) >= 2 and win_side >= 0 and (int(p[0]) > int(p[1])) == (win_side == 0):
			var sc := "%d-%d" % [maxi(int(p[0]), int(p[1])), mini(int(p[0]), int(p[1]))]
			var kd := str((rounds[i] as Dictionary).get("down", "")) != ""
			big = "Round %d decided it: %s, %s to %s." % [i + 1, "a knockdown" if kd else "a one-sided round", sc, ROLE[win_side]]
	if tot[0] == tot[1]:
		if win_side < 0:
			return "Level on the cards, %d-%d: a draw." % [tot[0], tot[1]]
		return "Level on the cards, %d-%d: %s won it on %s." % [tot[0], tot[1], ROLE[win_side], tie_words(m)]
	if big != "":
		return big
	var best := -1
	var best_gap := -1
	for i in rounds.size():
		var r: Dictionary = rounds[i]
		var p: Array = r.get("pts", [0, 0])
		var gap := (int(p[0]) - int(p[1])) * (1 if win_side == 0 else -1)
		var lg := (int(r.landed[0]) - int(r.landed[1])) * (1 if win_side == 0 else -1)
		if gap > 0 and gap * 100 + lg > best_gap:
			best_gap = gap * 100 + lg
			best = i
	if best < 0:
		return "The cards: %d-%d." % [tot[0], tot[1]]
	var rb: Dictionary = rounds[best]
	var pb: Array = rb.pts
	return "Round %d was the clearest: %d-%d, punches landed %d-%d." % [best + 1, int(pb[0]), int(pb[1]), int(rb.landed[0]), int(rb.landed[1])]


## The tie-break that settled a level card, in words.
static func tie_words(m: Dictionary) -> String:
	var tb := str(m.get("f4_tiebreak", ""))
	if tb != "":
		return tb
	var how := str(m.get("f4_how", ""))
	if how.contains("(level on rounds: "):
		return how.get_slice("(level on rounds: ", 1).trim_suffix(")").replace(" over the bout", "")
	return "the tie-break"


## WHY IT WAS WON / LOST: [[text, kind]] - kind "head" (the headline), "line", "sharpen".
static func why(m: Dictionary) -> Array:
	var s := stats(m)
	var win := str(m.get("outcome", "")) == "win"
	var me := 0 if win or str(m.get("outcome", "")) == "draw" else 1
	var out: Array = []
	var best: Dictionary = s.best[me]
	if not best.is_empty():
		out.append(["%s%s did the work: %d landed, %d damage." % ["The " if me == 0 else "The opponent's ", card_name(str(best.id)),
			int(best.landed), int(best.dmg)], "head"])
	else:
		out.append([cause(m), "head"])
	out.append(["Your boxer won %d of %d exchanges and led %d of them." % [int(s.won[0]), int(s.n), int(s.led[0])], "line"])
	if int(s.down[1]) > 0:
		out.append(["Put the opponent down %d time%s." % [int(s.down[1]), "" if int(s.down[1]) == 1 else "s"], "line"])
	if int(s.down[0]) > 0:
		out.append(["Went down %d time%s." % [int(s.down[0]), "" if int(s.down[0]) == 1 else "s"], "line"])
	var theirs: Dictionary = s.best[1] if me == 0 else s.best[0]
	if me == 0 and not theirs.is_empty():
		out.append(["To sharpen: the opponent's %s landed %d times on your boxer." % [card_name(str(theirs.id)), int(theirs.landed)], "sharpen"])
	elif me == 1 and not theirs.is_empty():
		out.append(["Your boxer's best was the %s: %d landed, %d damage." % [card_name(str(theirs.id)), int(theirs.landed), int(theirs.dmg)], "sharpen"])
	return out
