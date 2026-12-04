extends RefCounted
## KICKFIGHT2 (S597): the answer screen against a HIDDEN kick (.exe) - the rules show only its HEIGHT (LOW = the Low Kick, HIGH = Body
## Kick, Head Kick or Teep: the hip turn), never which kick. Critic A of KICKFIGHT1: the .exe printed the hidden kick's name and its true
## odds (CARDS[combo[0]]) - a rules leak. This file masks it as the web does (fight4.html kAvg) and says what each answer does to each
## height. Fight4Answer.gd calls it; nothing here names the kick he chose.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")

const KN := {"lowk": "Low", "bodyk": "Body", "headk": "Head", "teep": "Teep", "knee": "Knee"}


## his first card is a kick the rules hide (he leads, nothing thrown yet)
static func hidden(G: Dictionary) -> bool:
	var cur = G.cur
	return cur != null and bool(G.get("kb", 0)) and bool(G.T.kickHide) and int(cur.k) == 1 and not cur.i and D.CARDS[cur.combo[0]].line == "kick"


static func high(G: Dictionary) -> bool:
	return KB.kick_high(G.cur.combo[0]) if G.T.kickHeight else true


## the masked first card: what the screen may say about it
static func mask(G: Dictionary) -> Dictionary:
	var hi: bool = high(G)
	var word: String = ("HIGH" if hi else "LOW") if G.T.kickHeight else "?"
	return {"n": "Kick", "word": word, "zone": "head" if hi else "legs", "line": "kick", "w": 2, "reach": [2, 3] if hi else [2], "high": hi}


## the kicks of that height he could throw from range d
static func pool(G: Dictionary, d: int) -> Array:
	var f: Dictionary = G.f[1]
	var hi: bool = high(G)
	var out: Array = []
	for id in f.list:
		if D.CARDS[id].line == "kick" and C.reaches(f, D.CARDS[id], d) and (not G.T.kickHeight or KB.kick_high(id) == hi):
			out.append(id)
	return out


## the averaged odds of those kicks (fight4.html kAvg): hit, crit, dmg
static func avg(G: Dictionary, d: int) -> Dictionary:
	var ks: Array = pool(G, d)
	var t := {"hit": 0.0, "crit": 0.0, "dmg": 0.0}
	for id in ks:
		var od: Dictionary = C.odds(G, 1, id, {})
		for key in t:
			t[key] += float(od[key])
	var n: float = maxf(1.0, ks.size())
	return {"hit": roundi(t.hit / n), "crit": roundi(t.crit / n), "dmg": roundi(t.dmg / n), "n": ks.size()}


## the face-down card's two lines
static func sub(G: Dictionary, d: int) -> String:
	var a: Dictionary = avg(G, d)
	var short := {"lowk": "Low", "bodyk": "Body", "headk": "Head", "teep": "Teep"}
	var names: Array = []
	for id in pool(G, d):
		names.append(short.get(id, D.CARDS[id].n))
	return "%s\nHIT ~%d%%  DAMAGE ~%d" % ["/".join(names) if names.size() else "?", a.hit, a.dmg]   # the name says KICK - LOW / HIGH; this line, which kicks it may be


static func tip(G: Dictionary, d: int) -> String:
	var names: Array = []
	for id in pool(G, d):
		names.append(D.CARDS[id].n)
	var m: Dictionary = mask(G)
	return "# His kick - %s\nYOU SEE|the hip turn: %s, not which kick\nIT CAN BE|%s\nTHE NUMBERS|the average of those\n%s" % [m.word, m.word, ", ".join(names) if names.size() else "nothing reaches", rows(G)]


## his kicks by the range he threw them from (G.hab[1].kk), the read the panel offers
static func habits(G: Dictionary, d: int) -> String:
	var kk: Dictionary = G.hab[1].get("kk", {}).get(str(d), {})
	var lo: int = int(kk.get("lowk", 0))
	var hi: int = int(kk.get("bodyk", 0)) + int(kk.get("headk", 0)) + int(kk.get("teep", 0))
	return "HIS KICKS FROM %s: LOW %d - HIGH %d (Head %d, Body %d, Teep %d)" % [str(D.RANGE_N[mini(4, d)]).to_upper(), lo, hi, int(kk.get("headk", 0)), int(kk.get("bodyk", 0)), int(kk.get("teep", 0))]


## what each answer does to each height (KICKFIGHT2 item 7), the numbers from the rules
static func rows(G: Dictionary) -> String:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	var hb: int = int(D.clampv(C.block_p(T, f) - (T.kickBlock + T.checkD * (T.kbKick - f.get("ks", T.kbKick)) if T.kickBlock else 0), 5, 95))
	return "BLOCK LOW|checks a LOW kick %d%% (his shin pays %s)\nBLOCK HIGH|blocks a HIGH kick %d%%\nROLL|ducks the Head Kick only (+%s)\nSTEP IN|jams any kick at Mid %s%% - caught: it lands clean, crit +%s, damage +%s\nSTEP BACK|the Low Kick falls short, the high kicks reach" % [int(KB.check_p(T, f)), D.num(T.checkBack), hb, D.num(T.rollKick), D.num(C.in_p(G, f)), D.num(T.cWrong), D.num(T.wrongDmg)]


## KICKFIGHT2 item 7 (critic B 8): one effect line on each kick-family card in his hand (18 characters fit); the Low Kick previews
## his legs ("legs 36 -> 31", critic B 1). Fight4Hand.gd and fight4.html put it on the card face.
static func kick_line(G: Dictionary, k: int, id: String, d: int) -> String:
	var o: Dictionary = G.f[1 - k]
	match id:
		"lowk":
			return "legs %s -> %s" % [D.num(maxi(0, int(o.get("legs", 0)))), D.num(maxi(0, int(o.get("legs", 0)) - int(C.odds(G, k, id, {"d": d}).dmg)))]
		"bodyk":
			return "Block high stops"
		"headk":
			return "a Roll ducks it"
		"teep":
			return "keeps the lead"
		"knee":
			return "+crit on ropes"
	return ""


## the block card's % against the height shown
static func block_pct(G: Dictionary) -> int:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[0]
	if not high(G):
		return int(KB.check_p(T, f))
	return int(D.clampv(C.block_p(T, f) - (T.kickBlock + T.checkD * (T.kbKick - f.get("ks", T.kbKick)) if T.kickBlock else 0), 5, 95))
