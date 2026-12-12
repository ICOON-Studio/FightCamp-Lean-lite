extends RefCounted
## FIGHT3D1 (S611, owner Q-S294-456 "Yes, go 3D"): Puncher's Chance's settled log -> the beats our 3D ring plays (the MMA duel's
## F4BeatList). Pure and exact: the same log lines always give the same beats. The 3D view never decides - every beat is a line
## the rules (scripts/rules/mmaduel) already settled. Cards with no take of their own are SHOWN by the nearest take (STAND_IN)
## or by a caption only, and every one is LISTED (CARDS[id].gap, docs/FIGHT3D1_RESULT.md) - METHOD FIGHTPLAYER2: no new
## correction layer in scripts/fight3d, the missing takes are listed, never faked.
## Beat keys (BeatFire's + ours): t, k, who "a"|"b", move, result lands|blocked|misses, def, big, knockback, caption, line, r,
## kind, card, zone, gap. Kinds BeatFire plays: punch, step, clinch, count, breath. Kinds PC3D plays itself: kick (an MD take,
## MDTakes), rise (back in the guard after a knockdown), bell, end. GROUND3D1: takedown, ground, standup are GrappleMap on our
## men (PC3DGround; their sequences and gaps: MDGround) - each carries from / to (the duel positions), ok, fin.
## Caption-only kinds: feint, setup. A cage beat captions; the pair walks to the fence on the CAGE line itself (CAGEWALK1, PC3DCage).

const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")

## every log event the rules write -> how the 3D shows it. beat: it makes a beat of its own; card: part of a card's beat (its
## answer, its result); quiet: a number / HUD line only (nothing for a body to do); gap: should move a body, no take yet.
const EVENTS := {"START": "quiet", "AVAIL": "quiet", "COMMIT": "beat", "SLOT": "beat", "RXOPP": "quiet", "REACT": "card",
	"GUARD_SET": "card", "ODDS": "card", "GUARD_SOAK": "card", "DMG": "card", "CRIT": "card", "MISS": "card", "CONTEST": "card",
	"CAGE": "beat", "READ_EARN": "quiet", "END": "quiet", "READ": "quiet", "METER": "quiet", "METER_PAY": "quiet",
	"PIVOT_OUT": "beat", "BAITED": "card", "KNOCKDOWN": "beat", "KD_COST": "quiet", "OVER": "beat", "FIZZLE": "card",
	"CONTROL_OK": "card", "FAILED": "card", "ROUND_END": "beat", "MOM_SPENT": "quiet", "PROGRESS": "quiet",
	"REF_STANDUP": "beat", "RESHUFFLE": "quiet", "DISENGAGE": "beat", "CLINCH_BREAK": "beat", "KD_RETREAT": "beat",
	"EDGE_REPEAT": "quiet", "LIMPING": "gap", "RIDE_ADVANCE": "gap", "MISFIT_PUNISH": "quiet",
	"PULL_OFFBAL": "gap"}   # S616: the grip rule on TEST 2.1 (a stopped / failed pull leaves him off balance)
const EVENT_GAP := {"LIMPING": "no limping walk: caption only", "RIDE_ADVANCE": "no ride sequence: the position held",
	"PULL_OFFBAL": "no stumble take after a failed guard pull: caption only"}

## card -> {kind, move (the fight3d move / MD take), gap (what is missing, in words; "" = its own take)}. Zone-split strikes
## carry a per-zone move: {"HEAD": ..., "BODY": ...}.
const CARDS := {
	"jab": {"kind": "punch", "move": "jab", "gap": ""},
	"basic_jab": {"kind": "punch", "move": "jab", "gap": ""},
	"long_jab_w": {"kind": "punch", "move": "jab", "gap": "no long-jab take: a plain jab"},
	"cross": {"kind": "punch", "move": {"HEAD": "cross", "BODY": "body_hook"}, "gap": "no body-cross take: to the body the lead body hook"},
	"hook": {"kind": "punch", "move": {"HEAD": "lead_hook", "BODY": "body_hook"}, "gap": ""},
	"body_jab": {"kind": "punch", "move": "jab", "gap": "no body-jab take: a jab (to the head)"},
	"teep": {"kind": "kick", "move": "md_teep", "gap": ""},
	"low_kick": {"kind": "kick", "move": "md_low_kick", "gap": ""},
	"roundhouse": {"kind": "kick", "move": {"HEAD": "md_head_kick", "BODY": "md_roundhouse"}, "gap": ""},
	"spinning_back_kick": {"kind": "kick", "move": "md_spin_back_kick", "gap": ""},
	"short_knee": {"kind": "kick", "move": "md_knee_short", "gap": ""},
	"ground_pound": {"kind": "ground", "move": "", "gap": "no ground-strike sequence in GrappleMap: the position held, the hit on the man"},
	"ground_strike_basic": {"kind": "ground", "move": "", "gap": "no ground-strike sequence in GrappleMap: the position held, the hit on the man"},
	"basic_upkick": {"kind": "ground", "move": "", "gap": "no upkick sequence in GrappleMap: the position held, the hit on the man"},
	"shoulder_feint": {"kind": "feint", "move": "", "gap": "no feint take: caption only"},
	"focus": {"kind": "setup", "move": "", "gap": ""},
	"study_him": {"kind": "setup", "move": "", "gap": ""},
	"recover_breath": {"kind": "breath", "move": "tired", "gap": ""},
	"breathe_basic": {"kind": "breath", "move": "tired", "gap": ""},
	"second_wind": {"kind": "breath", "move": "tired", "gap": ""},
	"step_in": {"kind": "step", "move": "step_in", "gap": ""},
	"step_in_basic": {"kind": "step", "move": "step_in", "gap": ""},
	"close_distance": {"kind": "step", "move": "step_in", "gap": ""},
	"step_back": {"kind": "step", "move": "step_out", "gap": ""},
	"reset_distance": {"kind": "step", "move": "step_out", "gap": ""},
	"pivot_out": {"kind": "step", "move": "step_out", "gap": "no pivot take: a step out"},
	"cage_cut": {"kind": "step", "move": "step_in", "gap": ""},   # CAGEWALK1: his step in is the push; the CAGE line walks the pair to the fence (PC3DCage)
	"clinch_entry": {"kind": "clinch", "move": "clinch", "gap": "the v2 player holds no two-man take (FIGHTPLAYER2 8.8): they stay at range"},
	"single_leg": {"kind": "takedown", "move": "grapplemap", "gap": ""},
	"double_leg": {"kind": "takedown", "move": "grapplemap", "gap": ""},
	"bodylock_throw": {"kind": "takedown", "move": "grapplemap", "gap": ""},
	"pull_guard": {"kind": "takedown", "move": "grapplemap", "gap": ""},
	"follow_down_basic": {"kind": "ground", "move": "", "gap": "no follow-down sequence: a cut to the position"},
	"technical_standup": {"kind": "standup", "move": "grapplemap", "gap": ""},
	"technical_standup_basic": {"kind": "standup", "move": "grapplemap", "gap": ""},
	"stand_away": {"kind": "standup", "move": "grapplemap", "gap": ""},
	"pressure_burst": {"kind": "setup", "move": "", "gap": ""},
	"chain_drive": {"kind": "setup", "move": "", "gap": ""},
}
## every other card of the content: a ground move (GrappleMap, MDGround) or a special (caption only) - card_row reads the family
const GROUND_KINDS := ["GROUND", "SUB", "ESCAPE", "FOLLOW"]
## answers -> BeatFire's defence: block, slip, weave, pull
const ANSWER := {"guard": "block", "basic_cover": "block", "high_guard": "block", "body_shell": "block", "ground_cover": "block",
	"slip": "slip", "step_out": "pull", "parry": "block", "check_kick": "block", "frame_and_circle": "pull", "intercept_teep": "block"}
const ANSWER_GAP := {"parry": "no parry take: the guard catches it", "check_kick": "no shin-check take in the ring: the guard",
	"frame_and_circle": "no frame take: a step back", "intercept_teep": "no catch take: the guard"}

## seconds on the 3D clock (REPLAY3D1's pace: 0.48 s a punch, 1.3 s an exchange, a knockdown with its slow replay)
const LEAD_S := 0.25    # S617: played through, GO to the first move took 2.3 s (was 0.5 + 1.3)
const PUNCH_S := 0.48
const KICK_S := 0.95
const BIG_S := 0.9
const STEP_S := 0.7
const CLINCH_S := 2.6
const EX_GAP_S := 0.5
const KD_S := 6.5
const RISE_S := 1.2
const BELL_S := 1.5
const END_S := 3.0
const GROUND_S := 0.9   # a ground hold / strike / breath: the position held
const TD_S := 3.0       # GROUND3D1: a takedown / guard pull (GrappleMap, played to fit)
const GMOVE_S := 2.6    # a pass, sweep, escape, back take
const SUB_S := 3.0      # a submission attempt (the tap or the escape after it)
const UP_S := 2.4       # a stand-up back to the feet
const SAY_S := 0.6


static func card_row(id: String, family: String = "", kind: String = "") -> Dictionary:
	if CARDS.has(id):
		return CARDS[id]
	if kind in GROUND_KINDS or family == "GRAPPLE" or family == "ESCAPE":
		return {"kind": "ground", "move": "grapplemap" if MDGround.MOVES.has(id) else "", "gap": "" if MDGround.MOVES.has(id) else "no GrappleMap sequence: the position held"}
	if family == "REACTION":
		return {"kind": "answer", "move": str(ANSWER.get(id, "block")), "gap": str(ANSWER_GAP.get(id, ""))}
	return {"kind": "setup", "move": "", "gap": ""}


static func move_of(id: String, zone) -> String:
	var m = card_row(id).get("move", "")
	if typeof(m) == TYPE_DICTIONARY:
		return str(m.get(str(zone), m.get("HEAD", "")))
	return str(m)


## L: the whole log; lines [from, to) are built; t0: the clock at line `from`; pos0: where the men are at `from`
## ("STANDING", "KNOCKDOWN" or a ground position). Returns {beats, at (line -> clock), seconds, gaps {what: n}, unknown [types]}.
static func build(L: Array, from: int = 0, to: int = -1, names: Array = ["", ""], t0: float = 0.0, pos0: String = "STANDING") -> Dictionary:
	if to < 0 or to > L.size():
		to = L.size()
	var beats: Array = []
	var at: Dictionary = {}
	var gaps: Dictionary = {}
	var unknown: Array = []
	var t := t0
	var pos := pos0
	var first := true
	var i := from
	while i < to:
		var e: Dictionary = L[i]
		var ty := str(e.get("t", ""))
		at[i] = snappedf(t, 0.001)
		if not EVENTS.has(ty):
			if not unknown.has(ty):
				unknown.append(ty)
			i += 1
			continue
		if EVENT_GAP.has(ty):
			_gap(gaps, ty)
		var r := int(e.get("r", 1))
		match ty:
			"COMMIT":
				if not first:
					t += EX_GAP_S
					at[i] = snappedf(t, 0.001)
				t += LEAD_S
			"SLOT":
				if str(e.get("at", "")) != "":
					pos = str(e.at)
				var res := _slot(L, i, to, names, t, pos, gaps)
				for b in res.beats:
					beats.append(b)
				t = float(res.t)
				pos = str(res.pos)
			"CAGE":
				var c := _beat(t, 1 - int(e.get("on", 0)), "cage", "cage", i, r)
				c["caption"] = "%s IS ON THE FENCE" % _n(names, int(e.get("on", 0))).to_upper()   # CAGEWALK1: the pair walks there (PC3DCage)
				beats.append(c)
			"PIVOT_OUT":
				beats.append(_beat(t, int(e.get("p", 0)), "step_out", "step", i, r))
				t += STEP_S
			"DISENGAGE", "KD_RETREAT":
				if pos == "STANDING":
					beats.append(_beat(t, int(e.get("p", 0)), "step_out", "step", i, r))
					t += STEP_S
			"CLINCH_BREAK":
				var br := _beat(t, int(e.get("p", 0)), "step_out", "step", i, r)
				br["ref"] = 1   # both push off to range (BeatFire)
				beats.append(br)
				t += STEP_S
			"KNOCKDOWN":
				pos = "KNOCKDOWN"
				var down := 1 - int(e.get("p", 0))
				var last: Dictionary = beats[beats.size() - 1] if not beats.is_empty() else {}
				var c2 := _beat(float(last.get("t", t)) if last.get("kind", "") in ["punch", "kick"] else t, down, "count", "count", i, r)
				c2["stop"] = "KO" if _over_next(L, i, to) else ""
				c2["caption"] = "KNOCKDOWN - %s IS DOWN" % _n(names, down).to_upper()
				beats.append(c2)
				t = float(c2.t) + KD_S
			"REF_STANDUP":
				var su := _beat(t, int(e.get("top", 0)), "standup", "standup", i, r)
				su["card"] = "ref_standup"
				su["from"] = pos
				su["to"] = "STANDING"
				su["ok"] = true
				su["ids"] = MDGround.steps_for("ref_standup", pos, "STANDING", true).ids
				su["dur"] = UP_S
				su["caption"] = "THE REFEREE STANDS THEM UP"
				beats.append(su)
				pos = "STANDING"
				t += UP_S
			"ROUND_END":
				var bl := _beat(t, 0, "bell", "bell", i, r)
				bl["caption"] = "END OF ROUND %d" % r
				beats.append(bl)
				pos = str(e.get("at", "STANDING")) if str(e.get("at", "")) == "STANDING" else pos
				t += BELL_S
			"OVER":
				var en := _beat(t, int(e.get("winner", 0)), "end", "end", i, r)
				en["caption"] = "%s WINS - %s" % [_n(names, int(e.get("winner", 0))).to_upper(), str(e.get("method", ""))]
				en["method"] = str(e.get("method", ""))
				beats.append(en)
				t += END_S
		first = false
		i += 1
	return {"beats": beats, "at": at, "seconds": snappedf(t, 0.001), "gaps": gaps, "unknown": unknown, "pos": pos}


## one card from its SLOT line: its beat(s) and the clock after it. The lines after it (to the next SLOT / END / START) say how
## it went; they are read here, never changed.
static func _slot(L: Array, i: int, to: int, names: Array, t: float, pos: String, gaps: Dictionary) -> Dictionary:
	var e: Dictionary = L[i]
	var id := str(e.get("card", ""))
	var att := int(e.get("p", 0))
	var r := int(e.get("r", 1))
	var zone = e.get("zone")
	var row := card_row(id)
	var kind := str(row.kind)
	var out: Array = []
	var stand_in: bool = str(row.get("gap", "")) != "" and not (id == "cross" and str(zone) != "BODY")
	# what happened to it
	var o := _outcome(L, i, to, att)
	if MDGround.POS.has(pos):   # GROUND3D1: on the ground, GrappleMap on our men (MDGround); the clinch stands
		return _ground(L, i, to, names, t, pos, gaps, id, att, r, o)
	if pos == "KNOCKDOWN":   # the man down gets up (technical stand-up / breathe on the canvas): back in his guard
		if kind == "standup" or str(o.get("pos", "")) == "STANDING":
			var up := _beat(t, att, "rise", "rise", i, r)
			up["caption"] = "%s IS BACK UP" % _n(names, att).to_upper()
			out.append(up)
			return {"beats": out, "t": t + RISE_S, "pos": "STANDING"}
		return {"beats": out, "t": t + SAY_S * 0.5, "pos": pos}
	if stand_in:   # standing: a stand-in take or a caption (the ground counts its own: _ground)
		_gap(gaps, id)
	match kind:
		"punch", "kick":
			var b := _beat(t, att, move_of(id, zone), kind, i, r)
			b["card"] = id
			b["zone"] = str(zone) if zone != null else "HEAD"
			b["result"] = str(o.result)
			b["def"] = str(o.def)
			b["big"] = bool(o.crit)
			b["knockback"] = bool(o.crit)
			b["dmg"] = int(o.dmg)
			b["answer"] = str(o.answer)
			if str(o.answer) != "" and ANSWER_GAP.has(str(o.answer)):
				_gap(gaps, "answer:" + str(o.answer))
			if stand_in:
				b["gap"] = str(row.gap)
			b["caption"] = "%s: %s - %s" % [_n(names, att).to_upper(), id.to_upper().replace("_", " "), _said(b)]
			out.append(b)
			var dt: float = (KICK_S if kind == "kick" else PUNCH_S) + (BIG_S if bool(o.crit) else 0.0)
			if int(o.counter) > 0:   # a FULL answer that hits back (the Read's stakes / a specialist's counter): his straight lands
				var cb := _beat(t + dt * 0.6, 1 - att, "cross", "punch", i, r)
				cb["result"] = "lands"
				cb["card"] = "counter"
				cb["zone"] = "HEAD"
				cb["dmg"] = int(o.counter)
				cb["caption"] = "%s COUNTERS" % _n(names, 1 - att).to_upper()
				out.append(cb)
				dt += PUNCH_S
			return {"beats": out, "t": t + dt, "pos": str(o.get("pos", pos))}
		"step":
			var s := _beat(t, att, str(row.move), "step", i, r)
			s["card"] = id
			if str(row.gap) != "":
				s["gap"] = str(row.gap)
			out.append(s)
			return {"beats": out, "t": t + STEP_S, "pos": pos}
		"clinch":
			var c := _beat(t, att, "clinch", "clinch", i, r)
			c["card"] = id
			c["result"] = "lands" if bool(o.ok) else "misses"
			c["dur"] = CLINCH_S - 0.4
			c["gap"] = str(row.gap)
			c["caption"] = "%s TIES HIM UP" % _n(names, att).to_upper() if bool(o.ok) else "%s: CLINCH - STOPPED" % _n(names, att).to_upper()
			out.append(c)
			return {"beats": out, "t": t + (CLINCH_S if bool(o.ok) else STEP_S), "pos": pos}
		"breath":
			var br := _beat(t, att, "tired", "breath", i, r)
			br["card"] = id
			out.append(br)
			return {"beats": out, "t": t + SAY_S, "pos": pos}
		"takedown", "standup", "ground":   # from the feet: a shot / guard pull (a stopped one stays standing: MDGround gap)
			return _ground(L, i, to, names, t, pos, gaps, id, att, r, o)
	# feint, setup: a caption on the clock, no body move
	var f := _beat(t, att, kind, kind, i, r)
	f["card"] = id
	f["gap"] = str(row.gap)
	f["caption"] = "%s: %s" % [_n(names, att).to_upper(), id.to_upper().replace("_", " ")]
	out.append(f)
	return {"beats": out, "t": t + SAY_S, "pos": pos}


## GROUND3D1: a card on the ground (or a shot / guard pull from the feet): one beat PC3DGround plays as the GrappleMap
## sequence MDGround names for it (from -> to), or the position held where it names none (its gap counted, by card)
static func _ground(L: Array, i: int, to: int, names: Array, t: float, pos: String, gaps: Dictionary, id: String, att: int,
		r: int, o: Dictionary) -> Dictionary:
	var dest: String = str(o.get("pos", "")) if bool(o.ok) and str(o.get("pos", "")) != "" else pos
	var fin := _fin(L, i, to)
	var row: Dictionary = MDGround.steps_for(id, pos, dest, bool(o.ok), fin)
	var kind: String = "takedown" if not MDGround.POS.has(pos) else ("standup" if not MDGround.POS.has(dest) else "ground")
	var g := _beat(t, att, kind, kind, i, r)
	g["card"] = id
	g["from"] = pos
	g["to"] = dest
	g["ok"] = bool(o.ok)
	g["fin"] = fin
	g["result"] = "lands" if bool(o.ok) or int(o.dmg) > 0 else "misses"
	g["dmg"] = int(o.dmg)
	g["ids"] = row.ids
	var held: bool = (row.ids as Array).is_empty()
	g["gap"] = str(row.gap)
	if str(row.gap) != "":
		_gap(gaps, "ground:" + id)
	elif str(row.get("stand_in", "")) != "":
		g["gap"] = "stand-in: " + str(row.stand_in)
		_gap(gaps, "ground stand-in:" + id)
	var said := "TAPS HIM" if fin else ("IN" if bool(o.ok) else ("LANDS" if int(o.dmg) > 0 else "STOPPED"))
	g["caption"] = "%s: %s - %s" % [_n(names, att).to_upper(), id.to_upper().replace("_", " "), said]
	var dt: float = GROUND_S
	if not held:
		dt = TD_S if kind == "takedown" else (UP_S if kind == "standup" else (SUB_S if bool(row.get("sub", false)) else GMOVE_S))
	g["dur"] = dt
	g["sub"] = bool(row.get("sub", false))
	return {"beats": [g], "t": t + dt, "pos": dest}


## a submission that ends the bout: an OVER by SUBMISSION before the next card
static func _fin(L: Array, i: int, to: int) -> bool:
	var j := i + 1
	while j < mini(to, i + 14):
		var x: Dictionary = L[j]
		var ty := str(x.get("t", ""))
		if ty == "OVER":
			return str(x.get("method", "")) == "SUBMISSION"
		if ty in ["SLOT", "COMMIT", "START", "ROUND_END"]:
			return false
		j += 1
	return false


## the lines after a SLOT up to the next card: {result, def, answer, crit, dmg, counter, ok, pos}
static func _outcome(L: Array, i: int, to: int, att: int) -> Dictionary:
	var o := {"result": "misses", "def": "", "answer": "", "crit": false, "dmg": 0, "counter": 0, "ok": false, "landed": false,
		"res": "", "soak": false, "missed": false}
	var j := i + 1
	while j < to:
		var x: Dictionary = L[j]
		var ty := str(x.get("t", ""))
		if ty in ["SLOT", "END", "START", "COMMIT", "ROUND_END"]:
			break
		match ty:
			"REACT":
				if int(x.get("p", -1)) != att:
					o.answer = str(x.get("card", ""))
			"CONTEST":
				o.res = str(x.get("res", ""))
			"GUARD_SOAK":
				o.soak = true
			"MISS":
				if int(x.get("p", -1)) == att:
					o.missed = true
			"CRIT":
				if int(x.get("p", -1)) == att:
					o.crit = true
			"DMG":
				if int(x.get("p", -1)) == att:
					o.landed = true
					o.dmg = int(o.dmg) + int(x.get("d", 0))
				elif not bool(o.landed) and str(x.get("z", "")) == "HEAD":
					o.counter = int(o.counter) + int(x.get("d", 0))
			"CONTROL_OK":
				if int(x.get("p", -1)) == att:
					o.ok = true
					o.pos = str(x.get("pos", ""))
		j += 1
	var ak := str(ANSWER.get(str(o.answer), "")) if str(o.answer) != "" else ""
	if bool(o.landed):
		var blocked: bool = int(o.dmg) == 0 or (ak == "block" and str(o.res) in ["FULL", "PARTIAL"]) or (bool(o.soak) and int(o.dmg) <= 1)
		o.result = "blocked" if blocked and not bool(o.crit) else "lands"
		o.def = "block" if str(o.result) == "blocked" else ""
	elif bool(o.missed):   # S617: the rules say it missed - a guard that was up did not block it
		o.result = "misses"
		o.def = ak if ak != "" and ak != "block" else "pull"
	elif str(o.res) == "FULL" and ak != "":
		o.result = "blocked" if ak == "block" else "misses"
		o.def = ak
	elif ak != "" and ak != "block":
		o.def = ak
	else:
		o.def = "pull"
	return o


static func _said(b: Dictionary) -> String:
	if bool(b.big):
		return "CRIT"
	match str(b.result):
		"lands":
			return "LANDS"
		"blocked":
			return "BLOCKED"
	return "SLIPPED" if str(b.def) == "slip" else "MISSES"


static func _beat(t: float, k: int, move: String, kind: String, line: int, r: int) -> Dictionary:
	return {"t": snappedf(t, 0.001), "k": k, "who": "a" if k == 0 else "b", "move": move, "kind": kind, "result": "misses",
		"def": "", "big": false, "knockback": false, "caption": "", "line": line, "r": r, "gap": ""}


static func _n(names: Array, k: int) -> String:
	return str(names[k]) if k < names.size() and str(names[k]) != "" else ("Blue" if k == 0 else "Red")


static func _gap(gaps: Dictionary, what: String) -> void:
	gaps[what] = int(gaps.get(what, 0)) + 1


## the bout ends on this knockdown (an OVER before the next card)
static func _over_next(L: Array, i: int, to: int) -> bool:
	var j := i + 1
	while j < mini(to, i + 6):
		var ty := str((L[j] as Dictionary).get("t", ""))
		if ty == "OVER":
			return true
		if ty in ["SLOT", "COMMIT", "START"]:
			return false
		j += 1
	return false


## the beats that differ between two lists (0 = the same); the first difference in words
static func diff(a: Array, b: Array) -> Dictionary:
	var n := 0
	var first := ""
	for i in maxi(a.size(), b.size()):
		var x: Dictionary = a[i] if i < a.size() else {}
		var y: Dictionary = b[i] if i < b.size() else {}
		if JSON.stringify(x, "", true) != JSON.stringify(y, "", true):
			n += 1
			if first == "":
				first = "beat %d: %s | %s" % [i, JSON.stringify(x), JSON.stringify(y)]
	return {"n": n, "first": first}
