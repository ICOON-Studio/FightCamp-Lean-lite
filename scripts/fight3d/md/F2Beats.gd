extends RefCounted
## FIGHT2PORT3C (S621, owner Q-S294-456 "Yes, go 3D"): THE NEW FIGHT's log -> the beats our two 3D men play, one event at a time,
## in MDBeatList's keys (t from the event's own moment, k, who, move, result lands|blocked|misses, def, big, kind, card, zone, gap;
## from / to / top / ids / ok / sub / fin / dur on the ground). Pure: the same event in the same place gives the same beats, and
## nothing here decides anything - scripts/rules/fight2 already has. METHOD FIGHTPLAYER2: no correction layer; a card with no take
## of its own is SHOWN by the nearest take or by its caption, and is LISTED here (gap) and by gaps(), never faked.
##   st = fresh()                    where the picture has the men: {range, ground {top, place}, clinch, card, by}
##   beat(e, near, st) -> [beats]    near = the events after e (a knockdown belongs to the punch that gave it)
##   after(st, e) -> st              where they are once e has happened

const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const Holds := preload("res://scripts/fight3d/md/F2Holds.gd")

const POS := {"guard": "OPEN_GUARD", "side": "SIDE_CONTROL", "mount": "MOUNT", "back": "BACK_CONTROL"}
const HELD := "no ground strike take: the man holds his place, the hit shows on the other man"
const NO_TIE := "no take of two men tied up: they stand at close range"

## card -> {kind, move, gap}: what it is ON THE FEET (kind ground = only there); gap = what is missing, in plain words ("" = its own
## take). On the ground every strike is HELD and every move is GROUND's row by what the rules say happened, not by its card.
const CARDS := {
	"jab": {"kind": "punch", "move": "jab", "gap": ""},
	"cross": {"kind": "punch", "move": "cross", "gap": ""},
	"lead-hook": {"kind": "punch", "move": "lead_hook", "gap": ""},
	"body-hook": {"kind": "punch", "move": "body_hook", "gap": ""},
	"liver-shot": {"kind": "punch", "move": "body_hook", "gap": ""},
	"uppercut": {"kind": "punch", "move": "rear_uppercut", "gap": ""},
	"overhand": {"kind": "punch", "move": "rear_hook", "gap": "no overhand take in the 3D fight: a rear hook"},
	"superman-punch": {"kind": "punch", "move": "rear_hook", "gap": "no leaping punch take: he steps in with a rear hook"},
	"dirty-boxing": {"kind": "punch", "move": "lead_hook", "gap": "no punch from the clinch: a lead hook at close range"},
	"low-kick": {"kind": "kick", "move": "md_low_kick", "gap": "the kick is its own take; the man hit does not buckle (no leg-hit take)"},
	"teep": {"kind": "kick", "move": "md_teep", "gap": ""},
	"roundhouse": {"kind": "kick", "move": "md_roundhouse", "gap": ""},
	"head-kick": {"kind": "kick", "move": "md_head_kick", "gap": ""},
	"question-mark-kick": {"kind": "kick", "move": "md_head_kick", "gap": "no low-then-high kick take: a plain head kick"},
	"short-knee": {"kind": "kick", "move": "md_knee_short", "gap": ""},
	"flying-knee": {"kind": "kick", "move": "md_knee_short", "gap": "no flying knee take: a short knee from the floor"},
	"elbow": {"kind": "punch", "move": "rear_hook", "gap": "no elbow take in the 3D fight: a rear hook"},
	"ground-and-pound": {"kind": "kick", "move": "md_knee_short", "gap": HELD},   # on the feet the rules make it a knee
	"double-leg": {"kind": "takedown", "move": "double_leg", "gap": ""},
	"single-leg": {"kind": "takedown", "move": "double_leg", "gap": "no single leg finish: the double leg"},
	"mat-return": {"kind": "takedown", "move": "double_leg", "gap": "no lift and slam: the double leg"},
	"cradle": {"kind": "takedown", "move": "double_leg", "gap": "no cradle: the double leg, then side control"},
	"trip": {"kind": "takedown", "move": "bodylock_throw", "gap": "no trip: the body lock throw"},
	"pull-guard": {"kind": "takedown", "move": "pull_guard", "gap": ""},
	"body-lock": {"kind": "clinch", "move": "clinch", "gap": NO_TIE},
	"thai-clinch": {"kind": "clinch", "move": "clinch", "gap": NO_TIE},
	"pass": {"kind": "ground", "move": "guard_pass", "gap": "its snap-down on the feet has no take: caption only"},
	"back-take": {"kind": "ground", "move": "take_the_back", "gap": "only from on top; from underneath the men blend to the back; on the feet " + NO_TIE},
	"armbar": {"kind": "ground", "move": "armbar", "gap": "none from the back; on the feet " + NO_TIE},
	"triangle": {"kind": "ground", "move": "triangle_choke", "gap": "none from the back"},
	"choke": {"kind": "ground", "move": "rear_naked_choke", "gap": ""},
	"squeeze": {"kind": "clinch", "move": "", "gap": "on the feet " + NO_TIE},
	"slip": {"kind": "answer", "move": "slip", "gap": ""},
	"high-guard": {"kind": "answer", "move": "block", "gap": ""},
	"check": {"kind": "answer", "move": "block", "gap": "no shin check take: his guard"},
	"lean-back": {"kind": "answer", "move": "pull", "gap": ""},
	"counter-right": {"kind": "answer", "move": "slip", "gap": ""},   # then his cross lands (the hurt event)
	"post-and-frame": {"kind": "answer", "move": "block", "gap": "no framing take: his guard"},
	"hip-escape": {"kind": "answer", "move": "pull", "gap": "his slide back to guard is its own take; a caught kick is a step back, then the double leg"},
	"sprawl": {"kind": "answer", "move": "", "gap": "no sprawl: the man who shot ends up underneath by the guard pull's fall"},
	"underhook": {"kind": "answer", "move": "block", "gap": "no underhook take: caption only (a stopped knee meets his guard)"},
	"shoulder-feint": {"kind": "feint", "move": "", "gap": "no feint take: caption only"},
	"breathe-behind-the-jab": {"kind": "setup", "move": "", "gap": ""},
	"one-two": {"kind": "setup", "move": "", "gap": ""},
	"pour-it-on": {"kind": "setup", "move": "", "gap": ""},
	"switch-stance": {"kind": "setup", "move": "", "gap": "no stance switch take: caption only"},
	"kick-off-the-jab": {"kind": "setup", "move": "", "gap": ""},
	"conditioned-shins": {"kind": "setup", "move": "", "gap": ""},
	"grind": {"kind": "setup", "move": "", "gap": ""},
	"level-change": {"kind": "setup", "move": "", "gap": "no level change take: caption only"},
	"cage-pressure": {"kind": "setup", "move": "", "gap": ""},   # the fence event walks the pair there
	"heavy-hips": {"kind": "setup", "move": "", "gap": ""},
	"angle": {"kind": "setup", "move": "", "gap": ""},
	"patience": {"kind": "setup", "move": "", "gap": ""},
	"rubber-guard": {"kind": "setup", "move": "", "gap": "no rubber guard: caption only"},
	"switch-the-attack": {"kind": "setup", "move": "", "gap": ""},
	"deep-breath": {"kind": "setup", "move": "", "gap": ""},
	"read-him": {"kind": "setup", "move": "", "gap": ""},
	"second-wind": {"kind": "setup", "move": "", "gap": ""},
	"corner-advice": {"kind": "setup", "move": "", "gap": ""},
	"old-trick": {"kind": "setup", "move": "", "gap": ""},
}

## every event -> how it shows. beat: the men move; card: part of another event's beat; quiet: a number, a bar or a line; gap: should
## move a body and no take exists (EVENT_GAP says what he sees instead).
const EVENTS := {"round": "quiet", "turn": "quiet", "play": "beat", "try": "quiet", "answer": "card", "cover": "card", "fooled": "card",
	"late": "card", "take": "card", "hit": "beat", "hurt": "beat", "stop": "beat", "sure": "quiet", "draw": "quiet", "breath": "quiet",
	"mark": "quiet", "lock": "beat", "ground": "beat", "pull": "card", "tear": "card", "stand": "beat", "step": "beat", "push": "gap",
	"clinch": "gap", "free": "beat", "fence": "beat", "room": "quiet", "feint": "gap", "return": "quiet", "fetch": "quiet",
	"throw": "quiet", "snap": "quiet", "liver": "quiet", "cut": "quiet", "wait": "quiet", "matreturn": "card", "cradle": "gap",
	"uncradle": "quiet", "read": "quiet", "down": "card", "stumble": "gap", "end": "quiet", "bell": "beat", "over": "beat"}
const EVENT_GAP := {"push": "no shove take: the pair walks apart", "clinch": NO_TIE,
	"feint": "no feint take and nobody bites on it: caption only", "cradle": "no cradle hold: the place is held",
	"stumble": "no stagger take: the punch's own reaction, then the line in the log"}
## what a ground move that has no sequence of its own looks like, by what the rules call it
const GROUND_GAP := {"knockdown": "no follow-down: a cut from the man down to the guard", "matreturn": "no drag back down: the men settle back into the guard",
	"back": "no back take from underneath: the men blend to the back", "stopped": "a stopped move on the ground: the place is held",
	"stopped_shot": "a stopped takedown: they stay on their feet", "stopped_clinch": "a stopped tie-up: they stay where they stand",
	"tap": "no tap take: the hold stays on, the referee's call is words", "sub_feet": "no standing hold: they stay on their feet",
	"from_back": "no clean way out of back control: the men settle into the new place", "no_hold": "no such hold from this place: the place is held", "tap_hold": "stand-in: the hold we have from that place"}
const STAND_IN := {"sprawl": "stand-in: the guard pull's fall (no sprawl)", "catch": "stand-in: the double leg (no caught kick)",
	"shrimp": "stand-in: the side control hip escape", "hips": "stand-in: the side control hip escape",
	"sweep": "stand-in: the scissor sweep from guard", "stand": "stand-in: both men up from seated (one stand-up for every place)"}

const STRIKES := ["punch", "kick", "knee", "elbow"]
const ENDS := ["play", "turn", "bell", "round", "end"]   # the events another choice starts with: what is after them is not this one's
const HOOKS := ["lead_hook", "rear_hook"]

## seconds each ground beat is given (GrappleMap is played to fit; a fall from the feet keeps its own real speed)
const TD_S := 3.0
const MOVE_S := 1.9
const SUB_S := 2.4
const SUB_MORE_S := 0.6   # ... and this much for each transition after the first (he wins his guard back, then the hold)
const TIGHT_S := 0.9     # the same hold again: he pulls it tighter
const UP_S := 2.0
const HOLD_S := 0.5


static func fresh() -> Dictionary:
	return {"range": "mid", "ground": null, "clinch": null, "card": "", "by": "", "grip": ""}


static func after(st: Dictionary, e: Dictionary) -> Dictionary:
	var n := st.duplicate(true)
	match str(e.t):
		"round":
			n.merge({"range": "mid", "ground": null, "clinch": null, "card": "", "by": "", "grip": ""}, true)
		"play", "try":
			n.card = str(e.get("id", ""))
			n.by = str(e.w)
		"lock":   # HOLDS1: the hold the two of them are in ("" = only the place)
			if int(e.get("at", 1)) <= 0:
				n.grip = ""
			elif int(e.n) > 0 and str(e.why) == "hold" and not _hold_of(_other(str(e.w)), str(st.card), st).is_empty():
				n.grip = _other(str(e.w)) + str(st.card)
		"ground":
			n.grip = ""
			n.ground = {"top": str(e.w), "place": str(e.place)}
			n.clinch = null
			n.range = "close"
		"stand":
			n.grip = ""
			n.ground = null
			n.clinch = null
			n.range = str(e.range)
		"step", "push":
			n.range = str(e.range)
		"clinch":
			n.clinch = str(e.w)
			n.range = "close"
		"free":
			n.clinch = null
			n.range = "mid"
	return n


## what one event looks like: [] = nothing for a body to do
static func beat(e: Dictionary, near: Array, st: Dictionary) -> Array:
	var w := str(e.w) if e.get("w") != null else ""
	match str(e.t):
		"hit":
			return _strike(w, str(e.get("card", "")), e, near, st)
		"stop":
			if STRIKES.has(str(e.kind)):
				return _strike(_other(w), str(e.get("card", "")), e, [], st)
			return _stopped(_other(w), e, st)
		"hurt":
			return _hurt(w, e, near, st)
		"lock":
			if int(e.n) <= 0:
				return [_let_go(_other(w), st)] if int(e.get("at", 1)) <= 0 and str(st.get("grip", "")) != "" and st.ground != null else []
			if str(e.why) == "hold" and Holds.ROWS.has(str(st.card)):
				return [_sub(_other(w), str(st.card), st, true, _over(near) == "tap")]
			if _over(near) == "tap" and st.ground != null:
				return [_last_hold(_other(w), st)]
			return []
		"ground":
			return [_place(w, str(e.place), str(e.why), st)]
		"stand":
			return [_stand(w, st)]
		"bell":
			return [_stand("A", st)] if st.ground != null else [_beat("A", "bell", "bell")]
		"step":
			var mover: String = w if w != "" else str(st.by)
			return [_range(mover, "step_in" if str(e.d) == "in" else "step_out", e)]
		"push":
			return [_range(w, "step_out", e, str(EVENT_GAP.push))]
		"free":
			return [_range(w, "step_out", {"range": "mid"})]
		"clinch":
			var c := _beat(w, "clinch", "clinch", NO_TIE)
			c.result = "lands"
			c.range = "close"
			return [c]
		"fence":
			return [_beat(w, "cage", "cage")]
		"play":
			var row: Dictionary = CARDS.get(str(e.id), {})
			if not str(row.get("kind", "")) in ["setup", "feint"]:
				return []   # an attack or a tie-up is shown by what comes of it
			var b := _beat(w, str(row.kind), "", str(row.gap))
			b.card = str(e.id)
			return [b]
		"stumble":
			return [_beat(w, "setup", "", str(EVENT_GAP.stumble))]
		"over":
			if w == "":
				return []
			if st.ground != null:
				return [_beat(w, "setup", "", str(GROUND_GAP.tap))]
			var f := _beat(w, "end", "end")
			f.result = "lands"
			return [f]
	return []


# ---- strikes -----------------------------------------------------------------------------------------------------------
## a strike by `w`: e = its hit, or the stop that met it; a knockdown / knockout it gives is its second beat
static func _strike(w: String, id: String, e: Dictionary, near: Array, st: Dictionary) -> Array:
	var row: Dictionary = CARDS.get(id, {"kind": "punch", "move": "jab", "gap": "a card with no row: a jab"})
	var stop := str(e.t) == "stop"
	if st.ground != null:
		var h := _held(w, id, st, HELD if not stop else str(GROUND_GAP.stopped))
		h.result = "misses" if stop else ("lands" if int(e.dmg) > 0 else "blocked")
		h.zone = "HEAD" if stop else str(e.zone).to_upper()
		h.dmg = 0 if stop else int(e.dmg)
		return [h]
	var b := _beat(w, str(row.kind), str(row.move), str(row.gap) if str(row.gap) != HELD else "")
	if not str(row.kind) in ["punch", "kick"]:   # a wrestling card the rules turned into a strike on the feet (none today)
		b.kind = "punch"
		b.move = "jab"
		b.gap = "no take for this strike: a jab"
	b.card = id
	if stop:
		var ans: Dictionary = CARDS.get(str(e.get("by", "")), {})
		b.def = str(ans.get("move", "")) if str(ans.get("move", "")) in ["block", "slip", "pull"] else "pull"
		if b.def == "slip" and HOOKS.has(b.move):
			b.def = "weave"   # he goes under a hook, round a straight one
		b.result = "blocked" if b.def == "block" else "misses"
		if str(ans.get("gap", "")) != "":
			b.gap = (str(b.gap) + "; " if str(b.gap) != "" else "") + str(ans.gap)
		return [b]
	b.zone = str(e.zone).to_upper()
	b.dmg = int(e.dmg)
	if int(e.get("less", 0)) > 0 or int(e.dmg) == 0:
		b.result = "blocked"
		b.def = "block"
	else:
		b.result = "lands"
		b.big = bool(e.get("crit", false))
	return [b] + _falls(_other(w), near)


## a hurt of its own: a counter that lands; a cut or a slam only when it ends the bout on the feet
static func _hurt(w: String, e: Dictionary, near: Array, st: Dictionary) -> Array:
	if str(e.why) == "hit" or st.ground != null:
		return []
	if str(e.why) == "counter":
		var b := _beat(_other(w), "punch", "cross")
		b.card = "counter-right"
		b.result = "lands"
		b.dmg = int(e.n)
		return [b] + _falls(w, near)
	return _falls(w, near)


## the fall this strike gives, if it gives one: a knockdown, or the knockout
static func _falls(down: String, near: Array) -> Array:
	var over := _over(near)
	var ko := over in ["ko", "body", "legs"]
	var kd := ko
	for x in near:
		if ENDS.has(str(x.t)) or str(x.t) == "hit":
			break
		kd = kd or (str(x.t) == "down" and str(x.w) == down)
	if not kd:
		return []
	var c := _beat(down, "count", "count")
	c.stop = "KO" if ko else ""
	return [c]


## how the bout ends before another choice is made ("" = it goes on)
static func _over(near: Array) -> String:
	for x in near:
		if str(x.t) == "over":
			return str(x.how)
		if ENDS.has(str(x.t)) or str(x.t) == "hit":
			return ""
	return ""


# ---- the ground --------------------------------------------------------------------------------------------------------
## the men go to a place: from the feet, or from one place to the next. `w` is the man on top after it.
static func _place(w: String, place: String, why: String, st: Dictionary) -> Dictionary:
	var to: String = POS[place]
	var feet: bool = st.ground == null
	var from: String = ("KNOCKDOWN" if why == "knockdown" else "STANDING") if feet else str(POS[st.ground.place])
	var under := not feet and str(st.ground.top) != w
	var doer := _other(w) if why in ["pull", "hips", "shrimp"] else w
	var b := _beat(doer, "takedown" if feet else "ground", "grapplemap")
	b.merge({"card": str(st.card), "from": from, "to": to, "top": _k(w), "ok": true, "sub": false, "fin": false, "result": "lands", "ids": []}, true)
	var seq := ""
	match why:
		"shot", "trip", "slam":
			var row: Dictionary = CARDS.get(str(st.card), CARDS["double-leg"])
			seq = str(row.move) if str(row.kind) == "takedown" else "double_leg"
			b.gap = str(row.gap)
		"pull":
			seq = "pull_guard"
		"sprawl":
			seq = "pull_guard"
			b.gap = str(STAND_IN.sprawl)
		"catch":
			seq = "double_leg"
			b.gap = str(STAND_IN["catch"])
		"up":
			seq = "guard_pass" if place == "side" else "side_control_advance"
		"back":
			if under:
				b.gap = str(GROUND_GAP.back)
			else:
				seq = "take_the_back"
		"sweep":
			seq = "scissor_sweep" if under else ""
			b.gap = "" if from == "OPEN_GUARD" else str(STAND_IN.sweep)
		"hips", "shrimp":
			seq = "hip_escape"
			b.gap = "" if from == "SIDE_CONTROL" and to == "OPEN_GUARD" else str(STAND_IN[why])
		_:
			b.gap = str(GROUND_GAP.get(why, GROUND_GAP.stopped))
	if from == "BACK_CONTROL":   # the scissor sweep starts face to face (it swapped the men), the back escape lifts one into the air
		seq = ""
		b.gap = str(GROUND_GAP.from_back)
	if seq != "" and (from != to or under):
		b.ids = MDGround.steps_for(seq, from, to, true).ids
	elif from == to and why == "up":
		b.gap = ""
	b.dur = TD_S if feet else (MOVE_S if not (b.ids as Array).is_empty() else 0.9)
	return b


## a hold: shown where GrappleMap has it from this place, else the place held
static func _sub(by: String, id: String, st: Dictionary, ok: bool, fin: bool) -> Dictionary:
	if st.ground == null:
		var f := _beat(by, "setup", "", str(GROUND_GAP.sub_feet))
		f.card = id
		return f
	var b := _held(by, id, st, str(GROUND_GAP.no_hold))
	b.result = "lands" if ok else "misses"
	b.ok = ok
	b.sub = true
	b.fin = fin
	b.stay = ok   # the Lock is on: they stay in the hold (a hold he pulled out of goes back to the place)
	var h := _hold_of(by, id, st)
	if not h.is_empty():
		b.ids = h.ids
		b.gap = ""
		b.tight = str(st.get("grip", "")) == by + id
		b.dur = TIGHT_S if b.tight else SUB_S + SUB_MORE_S * ((h.ids as Array).size() - 1)
	return b


static func _hold_of(by: String, id: String, st: Dictionary) -> Dictionary:
	return Holds.row(id, "top" if str(st.ground.top) == by else "under", str(st.ground.place)) if st.ground != null else {}


## the Lock is off: out of the hold, back to the place
static func _let_go(by: String, st: Dictionary) -> Dictionary:
	var b := _held(by, "", st, "")
	b.settle = true
	return b


## he taps to a Lock another card finished (an angle, a frame): the hold that place has, else the place held
static func _last_hold(by: String, st: Dictionary) -> Dictionary:
	var side := "top" if str(st.ground.top) == by else "under"
	var grip := str(st.get("grip", ""))
	var id: String = grip.substr(1) if grip.begins_with(by) else Holds.any(side, str(st.ground.place))
	if id != "":
		var b := _sub(by, id, st, true, true)
		b.gap = str(GROUND_GAP.tap_hold) if grip == "" else ""
		return b
	var h := _held(by, str(st.card), st, str(GROUND_GAP.no_hold))
	h.fin = true
	return h


## an attack that is not a strike and was stopped: a hold is tried and broken, anything else leaves them where they are
static func _stopped(by: String, e: Dictionary, st: Dictionary) -> Array:
	var id := str(e.card) if e.get("card") != null else ""
	if str(e.kind) == "hold" and Holds.ROWS.has(id):
		return [_sub(by, id, st, false, false)]
	if st.ground != null:
		var h := _held(by, id, st, str(GROUND_GAP.stopped))
		h.result = "misses"
		h.ok = false
		return [h]
	var b := _beat(by, "setup", "", str(GROUND_GAP.stopped_shot if str(e.kind) == "shot" else GROUND_GAP.stopped_clinch))
	b.merge({"card": id, "from": "STANDING", "to": "STANDING", "ok": false}, true)
	return [b]


static func _stand(w: String, st: Dictionary) -> Dictionary:
	var b := _beat(w, "standup", "grapplemap", str(STAND_IN.stand))
	var from: String = str(POS[st.ground.place]) if st.ground != null else "STANDING"
	b.merge({"card": "stand", "from": from, "to": "STANDING", "top": _k(str(st.ground.top)) if st.ground != null else _k(w), "ok": true, "result": "lands",
		"sub": false, "fin": false, "ids": MDGround.steps_for("technical_standup", from, "STANDING", true).ids, "dur": UP_S}, true)
	return b


static func _held(w: String, id: String, st: Dictionary, gap: String) -> Dictionary:
	var at: String = POS[st.ground.place]
	var b := _beat(w, "ground", "", gap)
	b.merge({"card": id, "from": at, "to": at, "top": _k(str(st.ground.top)), "ok": true, "sub": false, "fin": false, "ids": [], "dur": HOLD_S}, true)
	return b


# ---- small -------------------------------------------------------------------------------------------------------------
static func _range(w: String, move: String, e: Dictionary, gap: String = "") -> Dictionary:
	var b := _beat(w, "step", move, gap)
	b.range = str(e.range)
	return b


static func _beat(w: String, kind: String, move: String, gap: String = "") -> Dictionary:
	return {"t": 0.0, "k": _k(w), "who": "a" if w == "A" else "b", "move": move, "kind": kind, "result": "misses", "def": "", "big": false,
		"knockback": false, "caption": "", "line": -1, "r": 1, "card": "", "zone": "HEAD", "gap": gap}


static func _other(w: String) -> String:
	return "B" if w == "A" else "A"


static func _k(w: String) -> int:
	return 0 if w == "A" else 1


## what the 3D does not have, in the words of what he sees instead: card -> words, "event:<type>" -> words, "ground:<why>" -> words
static func gaps() -> Dictionary:
	var out := {}
	for id in CARDS:
		if str(CARDS[id].gap) != "":
			out[id] = str(CARDS[id].gap)
	for t in EVENT_GAP:
		out["event:" + t] = str(EVENT_GAP[t])
	for y in GROUND_GAP:
		out["ground:" + y] = str(GROUND_GAP[y])
	for y in STAND_IN:
		out["ground:" + y] = str(STAND_IN[y])
	return out
