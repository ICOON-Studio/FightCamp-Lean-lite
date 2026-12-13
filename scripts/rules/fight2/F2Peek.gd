extends RefCounted
## FIGHT2PORT3A: proto/mmaduel/fight2/engine/peek.mjs, function for function.
## What a card would REALLY do if played now - worked out by playing it on a copy of the fight (no crits, he lets it land) -
## and what it would do for the other cards in the hand. Nothing here knows any card by name, so a card can never promise
## what the rules do not give.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
const F2Text = preload("res://scripts/rules/fight2/F2Text.gd")


## peek.mjs dry(): a copy of the fight where the card is sure to land - no crits, no knockdown, and health to spare.
## F2Fight.clone() is a deep copy, so changing the copy's R never reaches the state it was taken from.
static func dry(s: Dictionary) -> Dictionary:
	var c: Dictionary = F2Fight.clone(s)
	c.R["crit"] = -9999
	c.R["kd"] = 9999
	for w in ["A", "B"]:
		c.f[w].hp = int(c.f[w].hp) + 500
	return c


## peek.mjs playOut(s, w, u): a copy of the fight after the card landed, and what happened.
static func play_out(s: Dictionary, w: String, u: int) -> Dictionary:
	var c: Dictionary = dry(s)
	F2Fight.act(c, {"k": "card", "u": u})
	var p = c.pend.duplicate(true) if c.phase == "answer" and c.pend != null else null
	var n: int = 0
	while c.phase == "answer" and n < 4:
		n += 1
		F2Fight.act(c, {"k": "take"})
	return {"c": c, "p": p, "log": c.log}


## peek.mjs peek(s, w, card): what this card would do now.
## a card he cannot pay for right now still shows what it would do (the copy's breath is filled up first); a card blocked
## for any other reason says only why, and carries no numbers.
static func peek(s: Dictionary, w: String, card: Dictionary) -> Dictionary:
	var d: Dictionary = F2Cards.card_data(str(card.get("id", "")))
	var n: int = F2Fight.cost(s, w, card)
	var why = F2Fight.blocked(s, w, card)
	var out: Dictionary = {
		"cost": n,
		"base": int(d.get("cost", 0)),
		"why": why,
		"dmg": 0,
		"breath": 0,
		"draw": 0,
		"sure": false,
		"crit": false,
		"lock": 0,
		"lockAt": 0
	}
	var c: Dictionary = F2Fight.clone(s)
	var f: Dictionary = c.f[w]
	var short: bool = why != null and n > int(s.f[w].breath) and str(d.get("type", "")) != "Answer"
	if why != null and not short:
		return out
	if short:
		f.breath = int(f.max)
	var play: Dictionary = play_out(c, w, int(card.get("u", 0)))
	for e in play.log:
		var t: String = str(e.get("t", ""))
		var ew = e.get("w")
		if t == "hit" and ew == w:
			out.dmg = int(out.dmg) + F2Fight.num(e, "dmg")
		if t == "hurt" and ew != w and str(e.get("why", "")) == "slam":
			out.dmg = int(out.dmg) + F2Fight.num(e, "n")
		if t == "breath" and ew == w:
			out.breath = int(out.breath) + F2Fight.num(e, "n")
		if t == "draw" and ew == w:
			out.draw = int(out.draw) + F2Fight.num(e, "n")
		if t == "sure":
			out.sure = true
		if t == "lock" and ew != w and F2Fight.num(e, "n") > 0:
			out.lock = int(out.lock) + F2Fight.num(e, "n")
			out.lockAt = F2Fight.num(e, "at")
	if play.p != null and bool(play.p.get("crit", false)):
		out.crit = true
	return out


## peek.mjs trap(s, w, card): a card that would leave him nothing to play although he could pay for more - what to tell him
## ON the card before he plays it, or null. (S620, found playing by hand: Deep Breath before a hand of attacks kills the turn.)
static func trap(s: Dictionary, w: String, card: Dictionary):
	var t = _turn_trap(s, w, card)
	if t != null or F2Fight.blocked(s, w, card) != null:
		return t
	# S621: a card that draws while the draw pile is empty says so before it is played
	if s.f[w].pile.is_empty():
		var txt: String = F2Text.says(F2Text.card(str(card.get("id", ""))), F2Fight.where(s, w))
		if txt.contains("draw") or txt.contains("Draw"):
			return "Your draw pile is empty: this draws nothing now."
	return null


static func _turn_trap(s: Dictionary, w: String, card: Dictionary):
	if F2Fight.blocked(s, w, card) != null:
		return null
	var now: Array = []
	for x in s.f[w].hand:
		if int(x.get("u", 0)) != int(card.get("u", 0)) and F2Fight.blocked(s, w, x) == null:
			now.append(x)
	if now.is_empty():
		return null
	var played: Dictionary = play_out(s, w, int(card.get("u", 0)))
	var c: Dictionary = played.c
	if c.over != null or str(c.turn) != w or str(c.phase) != "main":
		return null
	for x in c.f[w].hand:
		if F2Fight.blocked(c, w, x) == null:
			return null
	var why = null
	for x in now:
		var still: bool = false
		for h in c.f[w].hand:
			if int(h.get("u", 0)) == int(x.get("u", 0)):
				still = true
				break
		if not still:
			continue
		var reason = F2Fight.blocked(c, w, x)
		if reason != null and not needs_breath(str(reason)):
			why = reason
			break
	if why == null:
		return null
	if str(why).contains("catching your breath"):
		return "No other card to play first: after it your attacks wait until next turn."
	return "After it you can play nothing else this turn."


## peek.mjs /^Needs \d+ breath/: "Needs ", one or more ASCII digits, " breath" - written out, not as a RegEx.
static func needs_breath(reason: String) -> bool:
	if not reason.begins_with("Needs "):
		return false
	var i: int = 6
	while i < reason.length() and reason.unicode_at(i) >= 48 and reason.unicode_at(i) <= 57:
		i += 1
	return i > 6 and reason.substr(i).begins_with(" breath")


## peek.mjs helps(s, w, card): playing this card first - how every other card in the hand changes.
## { u: ["1 breath cheaper", "+2 damage", ...] } with the card numbers u as int keys.
static func helps(s: Dictionary, w: String, card: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	var f: Dictionary = s.f[w]
	if F2Fight.blocked(s, w, card) != null:
		return out
	var played: Dictionary = play_out(s, w, int(card.get("u", 0)))
	var c: Dictionary = played.c
	var p = played.p
	var maybe: String = ""
	if p != null and str(p.get("kind", "")) == "feint":
		maybe = " if he stays still"
	if c.over != null or str(c.turn) != w or str(c.phase) != "main":
		return out
	c.R = s.R
	for x in f.hand:
		if int(x.get("u", 0)) == int(card.get("u", 0)):
			continue
		if (
			str(F2Cards.card_data(str(x.id)).get("type", "")) == "Answer"
			and F2Fight.cost(c, w, x) == F2Fight.cost(s, w, x)
		):
			continue
		var still: bool = false
		for h in c.f[w].hand:
			if int(h.get("u", 0)) == int(x.get("u", 0)):
				still = true
				break
		if not still:
			continue
		var a: Dictionary = peek(s, w, x)
		var b: Dictionary = peek(c, w, x)
		var t: Array = []
		if int(b.cost) < int(a.cost):
			t.append(
				"FREE" if int(b.cost) == 0 else "%d breath cheaper" % (int(a.cost) - int(b.cost))
			)
		var a_why: bool = a.why != null and str(a.why) != ""
		var b_why: bool = b.why != null and str(b.why) != ""
		if a_why and not b_why:
			if not str(a.why).contains("breath"):
				t.append("can be played")
		elif not a_why:
			if int(b.dmg) > int(a.dmg) and int(a.dmg) != 0:
				t.append("+%d damage" % (int(b.dmg) - int(a.dmg)))
			if bool(b.sure) and not bool(a.sure):
				t.append("no answer" + maybe)
			if bool(b.crit) and not bool(a.crit):
				t.append("sure crit")
			if int(b.breath) > int(a.breath) and int(s.f[w].breath) < int(f.max) - int(a.breath):
				t.append("+%d breath" % (int(b.breath) - int(a.breath)))
		if not t.is_empty():
			out[int(x.get("u", 0))] = t
	return out


## peek.mjs threat(s, w, card): one of the OTHER man's cards, what it would do to you at the start of his next turn from where it reaches, and whether
## it reaches you now (S623: "i want to know potential damage and the distance"; in the game since S625). {type, dmg, lock, from, here}
static func threat(s: Dictionary, w: String, card: Dictionary) -> Dictionary:
	var txt: Dictionary = F2Text.card(str(card.id))
	var from: String = str(txt.where)
	var out := {"type": str(txt.type), "dmg": 0, "lock": 0, "from": from, "here": false}
	if out.type != "Attack":
		return out
	var c: Dictionary = F2Fight.clone(s)
	var f: Dictionary = c.f[w]
	c.turn = w
	c.phase = "main"
	c.pend = null
	f.breath = int(f.max)
	f.t = {"cards": 0, "landed": 0, "head": 0, "last": null, "kicked": false, "shot": false, "free": 0, "slipCrit": false, "cradle": 0, "dear": 0}
	out.here = F2Fight.blocked(c, w, card) == null
	if not out.here and c.ground == null and c.clinch == null:
		var ranges := ["close", "mid", "long"]
		var at: int = ranges.find(str(s.range))
		var to := -1
		for i in 3:
			if from.contains(ranges[i]) and (to < 0 or absi(i - at) < absi(to - at)):
				to = i
		if to >= 0:
			c.range = ranges[to]
	if F2Fight.blocked(c, w, card) != null:
		return out
	var p: Dictionary = peek(c, w, card)
	out.dmg = int(p.dmg)
	out.lock = int(p.lock)
	return out
