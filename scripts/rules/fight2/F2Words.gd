extends RefCounted
## FIGHT2PORT3A: proto/mmaduel/fight2/engine/words.mjs - ONE PLAIN LINE FOR EVERYTHING THAT HAPPENS, from the player's seat
## (you = the side he plays); null means there is nothing to say. Plus screens.mjs tally() (the end screen's best turn).
## Every case of the JS switch, to the letter: upper case, full stops, "tr" + "y"/"ies", "catch"/"catches".
const F2Text = preload("res://scripts/rules/fight2/F2Text.gd")
const PL := {
	"guard": "in guard", "side": "in side control", "mount": "in mount", "back": "on the back"
}
const ZONE := {"head": "to the head", "body": "to the body", "legs": "to the legs"}
const KIND := {
	"shot": "takedown",
	"clinch": "clinch",
	"hold": "hold",
	"pass": "pass",
	"sweep": "sweep",
	"escape": "getting up"
}
const HOW := {
	"ko": "by knockout",
	"body": "by a body shot",
	"legs": "on leg kicks",
	"tap": "by submission",
	"points": "on points"
}
const ELBOW_CARDS := ["double-leg", "single-leg", "pass"]
const QUIET_BREATH := ["step", "getup", "break", "feint", "cradle", "letup"]


## a value in a template string: null prints "null" (as `${null}` does in JS)
static func _text(value) -> String:
	return "null" if value == null else str(value)


## a table read in a template string: a missing key prints "undefined" (as `${TABLE[k]}` does in JS)
static func _look(dict: Dictionary, key) -> String:
	return _text(dict[key]) if dict.has(key) else "undefined"


## an event field as a plain string: a missing or null one is "" (so it matches no branch, as in the JS)
static func _s(e: Dictionary, key: String) -> String:
	var value = e.get(key)
	return "" if value == null else str(value)


## an event field as a number
static func _n(e: Dictionary, key: String) -> int:
	var value = e.get(key)
	if value == null or typeof(value) == TYPE_BOOL:
		return 0
	return int(value)


## a card's name in a template string (N(...) in the JS, which prints "null" for a card that is not one of the page's)
static func _name(id, at := "") -> String:
	return _text(F2Text.name(id, at))


## words.mjs HIT: a takedown card used from mount is an elbow - the line says what was thrown, not the card's name.
static func _hit(e: Dictionary) -> String:
	if _s(e, "kind") == "elbow" and ELBOW_CARDS.has(_s(e, "card")) and _s(e, "at") != "under":
		return "The elbow"
	return _name(e.get("card"), _s(e, "at"))


## words.mjs words(e, me, names): one plain line for one log event, or null.
static func words(e: Dictionary, me: String, names: Dictionary):
	var ew = e.get("w")
	var mine: bool = ew != null and str(ew) == me
	var S: String = "You" if mine else _look(names, ew)
	var s: String = "" if mine else "s"
	var his: String = "your" if mine else "his"
	var got_have: String = "have" if mine else "has"
	match _s(e, "t"):
		"round":
			return "ROUND %d" % _n(e, "n")
		"turn":
			return "YOUR TURN" if mine else "%s'S TURN" % S.to_upper()
		"play":
			var play_cost: int = _n(e, "cost")
			return (
				"%s play%s %s%s."
				% [
					S,
					s,
					_name(e.get("id"), _s(e, "where")),
					" (%d breath)" % play_cost if play_cost != 0 else " (free)"
				]
			)
		"try":
			return "%s tr%s to get up (%d breath)." % [S, "y" if mine else "ies", _n(e, "cost")]
		"answer":
			return "%s answer%s with %s." % [S, s, _name(e.get("id"), _s(e, "at"))]
		"cover":
			var cover_hard: String = " hard" if bool(e.get("hard", false)) else ""
			var cover_b: String = " (%d breath)." % _n(e, "cost")
			var cover_him: String = "him" if mine else "you"
			var cover_tr: String = "%s %s to" % [S, "try" if mine else "tries"]
			match _s(e, "kind"):
				"hold":
					return "%s pull%s free%s" % [S, s, cover_b]
				"shot":
					return "%s resist the takedown%s%s" % [cover_tr, cover_hard, cover_b]
				"clinch":
					return "%s push %s off%s" % [cover_tr, cover_him, cover_b]
				"escape":
					return "%s hold %s down%s" % [cover_tr, cover_him, cover_b]
				"pass":
					return "%s block %s%s" % [cover_tr, cover_him, cover_b]
				"sweep":
					return "%s keep %s balance%s" % [cover_tr, his, cover_b]
			return "%s cover%s up (1 breath): 1 less damage." % [S, s]
		"fooled":
			return (
				"%s went for the legs: the kick goes high." % S
				if bool(e.get("trick", false))
				else "%s was the wrong answer." % _name(e.get("id"))
			)
		"late":
			return "%s comes too late." % _name(e.get("id"), _s(e, "at"))
		"hit":
			var hit_name: String = _hit(e)
			var hit_dmg: int = _n(e, "dmg")
			if hit_dmg != 0:
				var hit_crit: String = (
					". CLEAN HIT, half as hard again" if bool(e.get("crit", false)) else ""
				)
				return (
					"%s lands: %d %s%s." % [hit_name, hit_dmg, _look(ZONE, _s(e, "zone")), hit_crit]
				)
			if _s(e, "zone") == "legs":
				return "%s is taken on the shin: no damage." % hit_name
			return "%s lands on the guard: no damage." % hit_name
		"hurt":
			if _s(e, "why") == "cut":
				return "%s cut bleeds: %d." % ["Your" if mine else "His", _n(e, "n")]
			if _s(e, "why") == "slam":
				return "%s hit%s the mat: %d to the body." % [S, s, _n(e, "n")]
			if _s(e, "why") == "counter":
				return "The counter lands: %d to the head." % _n(e, "n")
			return null
		"stop":
			if e.get("card") == null and _s(e, "kind") == "escape":   # S621: it read "You stop the getting up."
				return "%s stop%s %s getting up%s." % [S, s, "him" if mine else "you", ". Clean: the turn is over" if bool(e.get("clean", false)) else ""]
			var stop_what: String = ""
			if _s(e, "kind") == "elbow" and _hit(e) == "The elbow":
				stop_what = "elbow"
			elif e.get("card") != null and _s(e, "kind") != "pass":
				stop_what = _name(e.get("card"), _s(e, "at"))
			else:
				stop_what = _look(KIND, _s(e, "kind"))
			return (
				"%s stop%s the %s%s."
				% [
					S,
					s,
					stop_what,
					". Clean: the turn is over" if bool(e.get("clean", false)) else ""
				]
			)
		"sure":
			if _s(e, "kind") == "set":
				return null
			return "%s cannot answer this one." % ("He" if mine else "You")
		"draw":
			if not mine:
				return null
			if _n(e, "n") == 1:
				var drawn: Array = e.get("ids", [])
				return "You draw %s." % _name(drawn[0] if not drawn.is_empty() else null)
			return "You draw %d cards." % _n(e, "n")
		"breath":
			var br_n: int = _n(e, "n")
			if _s(e, "why") == "turn":
				return "%s get%s %d breath back." % [S, s, br_n]
			if QUIET_BREATH.has(_s(e, "why")):
				return null
			if br_n > 0:
				return "%s get%s %d breath back." % [S, s, br_n]
			return "%s lose%s %d breath." % [S, s, -br_n]
		"mark":
			return (
				"%s %s %s (%s)."
				% [
					S,
					got_have,
					"a Dead Leg" if _s(e, "k") == "dead" else "been Winded",
					_text(e.get("at"))
				]
			)
		"lock":
			var lock_who: String = "you" if mine else S
			var lock_by: String = _look(
				{
					"rubber": "Rubber Guard: the hit tightens it. ",
					"frame": "Post and Frame: the hit tightens it. ",
					"pull": "",
					"slack": "The hold slips: "
				},
				_s(e, "why")
			)
			if lock_by == "undefined":
				lock_by = ""
			if e.get("less") != null and _n(e, "less") != 0:
				if _n(e, "n") > 0:
					return (
						"Heavy Hips takes %d off the hold: the Lock on %s goes up to %d of 6."
						% [_n(e, "less"), lock_who, _n(e, "at")]
					)
				return (
					"Heavy Hips: the hold does not tighten (the Lock on %s stays at %d)."
					% [lock_who, _n(e, "at")]
				)
			if _n(e, "n") > 0:
				return "%sThe Lock on %s goes up to %d of 6." % [lock_by, lock_who, _n(e, "at")]
			return (
				"%s%s Lock on %s goes down to %d."
				% [lock_by, "the" if lock_by != "" else "The", lock_who, _n(e, "at")]
			)
		"ground":
			var g_why: String = _s(e, "why")
			var g_place: String = _look(PL, _s(e, "place"))
			if g_why == "up" or g_why == "back":
				return "%s move%s up: %s." % [S, s, g_place]
			if g_why == "hips":
				return "Back to guard."
			if g_why == "shrimp":
				return "%s out: %s." % ["He slides" if mine else "You slide", g_place]
			if g_why == "catch":
				return (
					"%s catch%s the kick and put%s %s down: on top, %s."
					% [S, "" if mine else "es", s, "him" if mine else "you", g_place]
				)
			return "%s land%s on top, %s." % [S, s, g_place]
		"pull":
			return (
				"The trip fails: %s into the guard."
				% ("you sit back and pull him" if mine else "%s sits back and pulls you" % S)
			)
		"tear":
			return (
				"%s tear%s free of the hold and stand%s up (%d breath)." % [S, s, s, _n(e, "cost")]
			)
		"stand":
			if _s(e, "why") == "tear":
				return null
			if _s(e, "why") == "letup":
				return "%s let%s %s up." % [S, s, "him" if mine else "you"]
			return "%s get%s back to %s feet." % [S, s, his]
		"step":
			if _s(e, "d") == "knocked":
				return "%s %s knocked back." % [S, "are" if mine else "is"]
			if e.get("w") == null:
				return null
			if _s(e, "d") == "lean":
				return "%s lean%s back out of reach (long range)." % [S, s]
			return (
				"%s step%s %s (%s range)."
				% [S, s, "in" if _s(e, "d") == "in" else "out", _text(e.get("range"))]
			)
		"clinch":
			return "%s tie%s %s up in the clinch." % [S, s, "him" if mine else "you"]
		"free":
			return "%s break%s the clinch." % [S, s]
		"room":
			return "%s make%s room: getting up costs %d less this turn." % [S, s, _n(e, "n")]
		"feint":
			if bool(e.get("buck", false)):
				if bool(e.get("paid", false)):
					return (
						"%s %s it out (%s breath pays)."
						% [S, "ride" if mine else "rides", "your" if mine else "his"]
					)
				return (
					"%s %s off balance: %s cannot stop the next get-up."
					% [S, "are" if mine else "is", "you" if mine else "he"]
				)
			if bool(e.get("paid", false)):
				return (
					"%s react%s to the feint (%s breath pays)." % [S, s, "your" if mine else "his"]
				)
			return (
				"%s do%s not react: %s cannot answer the next one."
				% [S, "" if mine else "es", "you" if mine else "he"]
			)
		"return":
			return "%s comes back to %s hand, free this turn." % [_name(e.get("id")), his]
		"fetch":
			if _s(e, "from") == "disc":
				return "%s goes back to %s hand." % [_name(e.get("id")), his]
			if mine:
				return "You take %s from your draw pile." % _name(e.get("id"))
			return "%s take%s a card from %s draw pile." % [S, s, his]
		"throw":
			return "You throw away %s." % _name(e.get("id")) if mine else null
		"snap":
			return (
				"%s lose%s %s." % [S, s, _name(e.get("id"))]
				if e.get("id") != null
				else "%s had no answer card to lose." % S
			)
		"liver":
			return "%s start%s the next turn with 1 less breath." % [S, s]
		"push":
			if _s(e, "why") == "elbow":
				return "%s %s pushed off to mid range." % [S, "are" if mine else "is"]
			return (
				"%s %s pushed back. %s next attack costs 1 more."
				% [S, "are" if mine else "is", "Your" if mine else "His"]
			)
		"cut":
			return "%s %s cut." % [S, "are" if mine else "is"]
		"fence":
			return "%s walk%s %s to the fence." % [S, s, "him" if mine else "you"]
		"wait":
			return "%s wait%s for %s to get up." % [S, s, "him" if mine else "you"]
		"matreturn":
			return "%s drag%s %s straight back down." % [S, s, "him" if mine else "you"]
		"cradle":
			return (
				"%s %s held in the cradle: %d breath to play a card."
				% [S, "are" if mine else "is", _n(e, "n")]
			)
		"uncradle":
			return "%s break%s the cradle." % [S, s]
		"read":
			return "You see his hand." if mine else "%s read%s your hand." % [S, s]
		"down":
			return "KNOCKDOWN. %s %s down." % [S, "are" if mine else "is"]
		"stumble":
			return "%s stumble%s but stay%s up." % [S, s, s]
		"end":
			if _s(e, "why") == "stopped":
				return null
			return "%s stop%s with %d breath." % [S, s, _n(e, "breath")]
		"bell":
			var bell_score: Array = e.get("score", []).duplicate()
			var bell_dmg = e.get("dmg")
			if bell_dmg != null:
				bell_dmg = bell_dmg.duplicate()
			if me != "A":
				bell_score.reverse()
				if bell_dmg != null:
					bell_dmg.reverse()
			var bell_line: String = ""
			for part in bell_score:
				bell_line += ("" if bell_line == "" else "-") + _text(part)
			var bell_him: String = _text(names.get("B" if me == "A" else "A"))
			var bell_who: String = "An even round"
			if float(bell_score[0]) > float(bell_score[1]):
				bell_who = "Your round"
			elif float(bell_score[0]) < float(bell_score[1]):
				bell_who = "%s's round" % bell_him
			var bell_out: String = "The bell. %s, %s." % [bell_who, bell_line]
			if bell_dmg != null and not bell_dmg.is_empty():
				bell_out += " Damage: you %s, %s %s." % [_text(bell_dmg[0]), bell_him, _text(bell_dmg[1])]
			return bell_out
		"over":
			if e.get("w") == null:
				return "A draw."
			return "%s WIN%s %s." % [S, "" if mine else "S", _look(HOW, _s(e, "how"))]
	return null


## screens.mjs tally(s, x): the best turn of a man in a finished bout - the most damage, then the most Lock put on, then the
## most cards: best = [cards, damage, Lock] (S621).
static func tally(s: Dictionary, x: String) -> Dictionary:
	var turns: Array = []
	var cards: int = 0
	var turn_dmg: int = 0
	var turn_lock: int = 0
	var dmg: int = 0
	for e in s.get("log", []):
		var t: String = _s(e, "t")
		var ew = e.get("w")
		if t == "turn" and ew == x:
			cards = 0
			turn_dmg = 0
			turn_lock = 0
		if t == "play" and ew == x:
			cards += 1
		if t == "lock" and _n(e, "n") > 0 and ew != x:
			turn_lock += _n(e, "n")
		var n: int = 0
		if t == "hit" and ew == x:
			n = _n(e, "dmg")
		elif t == "hurt" and (_s(e, "why") == "slam" or _s(e, "why") == "counter") and ew != x:
			n = _n(e, "n")
		turn_dmg += n
		dmg += n
		if (t == "end" and ew == x) or t == "over":
			turns.append([cards, turn_dmg, turn_lock])
	var lock: int = 0
	for e in s.get("log", []):
		if _s(e, "t") == "lock" and _n(e, "n") > 0 and e.get("w") != x:
			lock = maxi(lock, _n(e, "at"))
	var best: Array = [0, 0, 0]
	for b in turns:
		if int(b[1]) > int(best[1]) or (int(b[1]) == int(best[1]) and (int(b[2]) > int(best[2]) or (int(b[2]) == int(best[2]) and int(b[0]) > int(best[0])))):
			best = b
	return {"dmg": dmg, "lock": lock, "best": best}
