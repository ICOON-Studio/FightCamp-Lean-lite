extends RefCounted
## KICKFIGHT1 (S597): the KICKBOXING deck's rules for the port - proto/twohands/core/fight4_rules.mjs (search KICKFIGHT1) is
## the source. Pure helpers on the data only (no F4Core preload: F4Core calls these). A boxing bout never reaches the kick
## parts: every caller checks G.kb (a kickboxing bout) or a kick card first. Also home to punch()'s small helpers (stop_word,
## drain_of) since F4Rules.gd reached the 500-line cap.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

## DECKS > PLAY's deck for the house bout (F4Rules.new_game with no deck reads it); cleared when that fight screen closes
static var deck_pick = null


static func clear_deck_pick() -> void:
	deck_pick = null


static func is_kick(id: String) -> bool:
	return D.CARDS[id].line == "kick"


## KICKFIGHT2: the kick family - what ends a combination (the Knee joins it with kneeKick)
static func is_kick_f(T: Dictionary, id: String) -> bool:
	return D.CARDS[id].line == "kick" or (bool(T.kneeKick) and D.CARDS[id].line == "knee")


## KICKFIGHT2: the height the hip turn shows - LOW = the Low Kick, HIGH = the rest
static func kick_high(id: String) -> bool:
	return D.CARDS[id].zone != "legs"


## KICKFIGHT2 kickHeight: Block low checks LOW, Block high blocks HIGH
static func kick_covered(id: String, a: Dictionary) -> bool:
	return a.get("zone", "") == "body" if D.CARDS[id].zone == "legs" else a.get("zone", "") == "head"


## only a kickboxing bout has a legs bar
static func hurt_legs(T: Dictionary, f: Dictionary) -> bool:
	return bool(f.get("legsMax", 0)) and (f.legs <= f.legsMax * T.hurt or (bool(T.legCount) and f.get("lowN", 0) >= T.legCount))


static func hurt_z(T: Dictionary, f: Dictionary, z: String) -> bool:
	if z == "head":
		return f.head <= f.headMax * T.hurt
	if z == "legs":
		return hurt_legs(T, f)
	return f.body <= f.bodyMax * T.hurt


static func check_p(T: Dictionary, f: Dictionary):
	return D.clampv(T.check0 + T.checkD * f.ks, 5, 95)


static func kick_opens(T: Dictionary, f: Dictionary, id: String) -> bool:
	return bool(T.kickOpen) and (id == "lowk" or id == "teep") and f.get("ks", 0) >= T.kickOpen


static func min_reach(c: Dictionary) -> int:
	var m: int = 99
	for x in c.reach:
		m = min(m, x)
	return m


## the man's kick-bout fields: deck, kicking skill, legs bar (mkF's kb part)
static func kb_fields(T: Dictionary, a: Dictionary, deck: String) -> Dictionary:
	var lm = 20 + 2 * a.get("legs", 5) + T.lp
	return {"deck": deck, "ks": a.get("kick", T.kbKick if deck == "kickboxing" else T.bxKick), "legs": lm, "legsMax": lm, "lowN": 0}


static func deck_of(deck, i: int) -> String:
	var d = deck[i] if typeof(deck) == TYPE_ARRAY else deck
	return str(d) if d != null and str(d) != "" else "boxing"


## planLegal's kick part: a kick ends the combination (a Low Kick or Teep may open one), one kick a combination, hurt legs = one move
static func plan_ok(T: Dictionary, f: Dictionary, c: Array, nm: int, fk: int = -1) -> bool:
	var n: int = 0
	for i in c.size():
		if i != fk and is_kick_f(T, c[i]):   # KICKFIGHT2: a faked kick (fk) is shown, not thrown
			n += 1
			if i != c.size() - 1 and not (i == 0 and kick_opens(T, f, c[i])):
				return false
	if n > 1:
		return false
	return not (T.legSlowLead and hurt_legs(T, f) and nm > 1)


## his press / counter cannot be a second kick
static func kicked_already(T: Dictionary, cur, k: int) -> bool:
	if not T.noKickAfterKick or cur == null:
		return false
	for t in cur.thrown:
		if t.k == k and is_kick(t.id):
			return true
	return false


## the defence's word in a punch line: block / check / roll / slip
static func stop_word(how: String, c: Dictionary, id: String) -> String:
	if how == "blocked":
		return "block"
	if how == "checked":
		return "check"
	return "roll" if c.line == "hook" or id == "headk" else "slip"


## BODYDRAIN1 (S596): the stamina a landed punch takes (0 = none); all switches 0 = only the pressure fighter's body crit, bodyDrain
static func drain_of(T: Dictionary, f: Dictionary, c: Dictionary, res: String):
	var crit: bool = res == "crit"
	var press = T.bdPress if f.style == "press" else 0
	if c.zone == "body":
		if T.bdHit:
			return (c.w - 1) * (2 if crit else 1) * T.bdHit + (press if crit else 0) + (T.bdPressHit if press else 0)
		if T.bdAll:
			return T.bdAll + press if crit else 0
		return T.bodyDrain if crit and press else 0
	return T.headDrain if crit else 0


## KICKFIGHT2: the leader's kick-family card, counted by the range he threw it from (G.hab[k].kk[d][id]) - the answer panel reads it
static func note_kick(G: Dictionary, k: int, id: String) -> void:
	if G.sim or not D.CARDS[id].get("kb", 0) or G.cur == null or k != G.cur.k:
		return
	var d: String = str(int(G.x[1] - G.x[0]))
	var h: Dictionary = G.hab[k]
	if not h.has("kk"):
		h.kk = {}
	if not h.kk.has(d):
		h.kk[d] = {}
	h.kk[d][id] = h.kk[d].get(id, 0) + 1


## a checked low kick: the kicker's own shin pays (KICKFIX4 F1); returns the note's tail
static func on_checked(G: Dictionary, f: Dictionary) -> String:
	var T: Dictionary = G.T
	var wl: bool = hurt_legs(T, f)
	f.legs -= T.checkBack
	if T.checkCounts:
		f.lowN = f.get("lowN", 0) + 1
	if not G.sim:
		G.stats["checkHurt"] = G.stats.get("checkHurt", 0) + 1
	return " - his shin costs " + f.n + " " + D.num(T.checkBack) + " legs" + ((" - " + f.n + "'s legs are HURT") if not wl and hurt_legs(T, f) else "")
