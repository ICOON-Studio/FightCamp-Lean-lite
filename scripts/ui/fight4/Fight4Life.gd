extends RefCounted
## THINKLIFE1 (S596): the men are ALIVE while the player thinks. Owner, 3 Dec, playing the .exe: "the fighters do need to be alive when player things maybe let exchange some punches"; on the 2D route: "ok but make it look real, the fighters as i
## asked can hop while player thinks etc". Before: one held guard frame (Fight4Ring.idle), two statues. WHAT EACH MAN DOES (his own clock, by his style; never in step with the other):
##   a RHYTHM loop under everything (tools/pics2d_life.gd LOOPS): the out-fighter HOPS on his toes (~2.2 a second), the
##   pressure fighter STALKS flat-footed (the weight rocking front foot to back, the shoulders rolling), the counter-puncher
##   SITS still and breathes. Tired (stamina under a third): everyone sits and breathes, slower.
##   every 1.2-4 s a WAIT MOVE between two rhythm cycles: the game's own wait vocabulary from the 3D fight (ChoreoWait /
##   GuardLife, tuned with the critics S503-S531: "a pawing lead hand every 1.5-3 s, a feint every 2-4 s", each style its
##   mix): the paw (lead hand half out and back), jab / cross / body feints, a level change, a fidget.
##   (fidget7 is rendered but not used: it drops into a deep crouch mid-clip - the 3D critics' "a duck under a punch nobody
##   threw reads as a glitch", S530, the reason GuardLife dropped fidget_v6.)
##   now and then a SHADOW EXCHANGE: one man paws or feints, the other dips under it, then the other way - two or three
##   punches that FALL SHORT. Nothing lands: the ring never shows a hit the rules did not make (the paw is shown only at Long,
##   the feints at Long and Mid; at Close only the rhythm, the level change and the fidgets). Every move starts and ends on the plain guard picture (the rhythm loop's first picture), so a move never pops in or out.
## Pure: no node, no picture; Fight4Ring draws what frame_at() says.

const STYLE := {
	"out": {"base": "hop", "wait": "lg", "every": Vector2(0.8, 2.2), "mix": {"paw": 3, "jabfeint": 2, "crossfeint": 2, "bodyfeint": 1, "level": 1, "fidget2": 1}},
	"press": {"base": "stalk", "wait": "lg", "every": Vector2(1.1, 2.8), "mix": {"bodyfeint": 3, "crossfeint": 3, "paw": 2, "level": 1, "fidget2": 1}},
	"counter": {"base": "sit", "every": Vector2(1.8, 3.4), "mix": {"crossfeint": 3, "jabfeint": 2, "paw": 1, "level": 1, "fidget3": 1}},
}
## S596 video critic on the first film: "the exact same lead-glove flick twice in 1.2 s", "the same guard-lift 3 times", "both fighters trigger fidgets simultaneously", "folds nearly 90 deg at the waist, eyes to the canvas" (the weave): a move
## waits COOLDOWN_S before it comes back (the paw and the jab feint are one family: both read as a lead flick), a man does not start a move within APART_S of the other's (but in a shadow exchange, where one answers the other), and the weaves are out.
const COOLDOWN_S := 6.0
const FAMILY := {"paw": "lead", "jabfeint": "lead"}
const FAMILY_S := 3.0
const APART_S := 0.6
const TEMPO := [0.9, 1.1]              # GuardLife.TEMPO 0.93 / 1.08, wider (THINKLIFE3 critic: "the sways look in phase")
## the closest range (3 Long, 2 Mid, 1 Close) a hand move is shown at. S596 critic, second film: the body feint's lunge at Mid "drives his lead glove right into the other man's face" - Long only.
const NEAREST := {"paw": 2, "jabfeint": 2, "crossfeint": 2, "bodyfeint": 3}   # THINKLIFE5: the paw at Mid too (pinned, no lunge)
const SPEED := {"jabfeint": 1.2, "crossfeint": 1.15, "bodyfeint": 1.3, "level": 1.2}   # GuardLife.KINDS speeds
const SHADOW_EVERY := Vector2(5.0, 9.0)
const TIRED := 0.30                    # THINKLIFE2 brief: stamina under 30% = the slow tired rhythm, the lead hand down
const TIRED_ROW := {"hop": "hopt", "stalk": "stalkt", "sit": "sitt"}   # tools/pics2d_life.gd LOOPS: ~1.2 bounces a second
const HURT := 0.4                      # head share under which he only breathes too (S596 critic: "took a -26 crit, half a second later bounces with the same fresh, carefree tempo")
const BASE := ["life_hop", "life_stalk", "life_sit"]
## THINKLIFE2 (S596 critic: "feet bolted, no micro-steps", "no reaction when the other paws"): STEPS: a step and the step back (tools/pics2d_life.gd STEPRUNS, one man a layer), so a man always comes home to his
## range's spot - the pressure fighter stalks in and back, the out-fighter drifts out and back, the counter-puncher now and then. Rows by the range he stands at: "in" = [step in, step back out], "out" = [step out, step back in]. Never in the
## first STEP_FIRST s of a wait (the beat most often starts from the spot), never while tired or hurt.
const STEP := {"press": {"kind": "in", "every": Vector2(10.0, 15.0)}, "out": {"kind": "out", "every": Vector2(7.0, 12.0)},
	"counter": {"kind": "out", "every": Vector2(10.0, 16.0)}}   # THINKLIFE5: rarer - the marks carry the feet now
## A step in only from Long: from Mid the one-man step put his glove in the other man's face on the first film (THINKLIFE2).
const STEP_ROWS := {"in": {3: ["in2", "out3"]}, "out": {3: ["out4", "in3"], 2: ["out3", "in2"], 1: ["out2", "in1"]}}
const STEP_FIRST := 3.5
## THINKLIFE3 (the frame critic on THINKLIFE2's film: "a step-and-return in half a second reads as a twitch", "nobody circles"): a man STAYS where his step put him STAY s (his rhythm there) before the step home; the out-fighter circles (a
## side step and back, SIDE: tools/pics2d_life.gd SIDERUNS) as often as he steps out, the others now and then.
const STAY := Vector2(0.8, 1.8)
const SIDE := ["sidel", "sider"]
## round 3: OFF. From the fight's side-on camera a side step moves the man up or down the picture - the critic read it as a hop, rising tall, a boot floating over its shadow ("the pressure fighter hops onto his toes", "rear boot drops below his
## foot line") in two rounds. The rows stay rendered (sidel / sider), never picked, as fidget7 and the weaves.
const SIDE_P := {"out": 0.0, "press": 0.0, "counter": 0.0}
## round 2 critic: "Blue backs off and Red does not follow" - the pressure fighter FOLLOWS the other man's step out: a step in FOLLOW_AFTER s later, held while the other is away, and back out as he steps home (the gap stays; the pair drifts)
const FOLLOW_AFTER := 0.25
const FOLLOW_BACK := 0.35   # s before the other man's step home the follower steps back out
## REACTIONS: a lone paw or feint makes the other man cover (flinch) or pull his head back, 0.1 s after it starts round 2 critic: the pull "gloves flung above the head, leaning back" read as a startled flinch - out; the cover only
## round 3: the cover (pro_idle_to_block) read as "both gloves forward plus a front knee lift", a copy of the paw: the answer is the head dip (the level change, the shadow exchange's own answer)
const REACT := {"paw": "level", "jabfeint": "level", "crossfeint": "level", "bodyfeint": "level"}
const REACT_P := 0.85
## THINKLIFE3 (critic: "Red always copies Blue 0.25 s later with the same two-glove pose"): the answer by his style - the out-fighter takes a step out (his feet answer), the counter-puncher answers smallest (the pull or nothing), the pressure
## fighter covers or holds his ground. [answer, weight]; "" = he does not answer. THINKLIFE5 r3 (critic: "Iron's paw gets no answer", "Iron backs off"): the out-fighter's feet drift back, the presser holds
const ANSWER := {"out": [["drift", 3], ["step", 1], ["react", 2], ["", 1]], "counter": [["", 2], ["react", 2], ["drift", 1]],
	"press": [["react", 3], ["", 1]]}
const REACT_AFTER := Vector2(0.18, 0.32)   # round 2 critic: at 0.1 s "both lead hands come up at the same moment, mirroring"
## THINKLIFE5: the wait's MARKS and the walk home - scripts/ui/fight4/Fight4LifeMarks.gd (the 500-line rule)
const Marks := preload("res://scripts/ui/fight4/Fight4LifeMarks.gd")
const Take := preload("res://scripts/ui/fight4/Fight4LifeTake.gd")   # IDLEFIX1: the waiting take as one run, moves on its docks

var rows: Dictionary = {}              # row -> [offs, root] (Fight4LifeData)
var d := 3
var men: Array = []                    # [blue, red]: {side, style, tired, q: [{row, offs, t0}], end, next_move, last}
var rng := RandomNumberGenerator.new()
var shadow_at := 0.0
var shadows := 0
var steps := 0                         # tests: step pairs planned
var reacts := 0                        # tests: reactions planned
var circles := 0                       # tests: side-step pairs planned (THINKLIFE3)
var follows := 0                       # tests: the pressure fighter followed a step out (THINKLIFE3)
var marks := 0                         # tests (THINKLIFE5): mark changes, answers to one, lone moves, lone paws / feints
var mark_answers := 0
var lone := 0
var lone_hands := 0
var _in_shadow := false


## state per man: "" | "tired" (the slow loop, the lead hand down) | "hurt" (only breathes) - a bool true reads as "hurt"
func setup(data: Dictionary, dist: int, styles: Array, tired: Array, seed_v: int) -> void:
	rows = data
	d = clampi(dist, 1, 3)
	rng.seed = seed_v
	men = []
	for i in 2:
		var side: String = ["blue", "red"][i]
		var st: String = str(styles[i]) if STYLE.has(str(styles[i])) else ["out", "press"][i]
		var stt: String = ("hurt" if tired[i] else "") if tired[i] is bool else str(tired[i])
		var m := {"side": side, "style": st, "tired": stt != "", "state": stt, "q": [], "end": 0.0, "last": "", "used": {},
			"starts": [], "o": 0.0, "n": 0, "hist": [0], "ends": [], "pair": false}
		m.mark_at = _r(Marks.MARK_FIRST) + 0.5 * i
		m.next_move = _r(STYLE[st].every) * rng.randf_range(0.3, 1.0)   # THINKLIFE3: either man may start (was blue first)
		m.step_at = STEP_FIRST + rng.randf_range(0.0, 3.0) + 1.5 * i
		Take.setup(self, m)
		_hold(m, rng.randf_range(0.0, 0.12) + 0.07 * i)   # never in step: each starts his rhythm at his own moment
		men.append(m)
	shadow_at = _r(SHADOW_EVERY) * 0.6


func ok() -> bool:
	for i in 2:
		if not rows.has(_base_row(men[i])):
			return false
	return true


func _r(v: Vector2) -> float:
	return rng.randf_range(v.x, v.y)


func _base_row(m: Dictionary) -> String:
	var b: String = "life_" + str(STYLE[m.style].get("wait", "") if rows.has("life_%s_%s" % [STYLE[m.style].get("wait", ""), m.side]) else STYLE[m.style].base)   # LIVEGUARD6: round 3's take where rendered
	if m.state == "hurt":
		b = "life_sit"
	elif m.state == "tired":
		var t := "life_" + str(TIRED_ROW[str(STYLE[m.style].base)])
		b = t if rows.has(t + "_" + str(m.side)) else "life_sit"
	return b + "_" + str(m.side)


## THINKLIFE4 (data hook, no new beat): a rhythm cycle plays the base loop or its second take (tools/pics2d_life.gd JITTER: the guard, head and hips a little off between the seams) - the frame critic's "every move returns to the same key pose",
## "no pose should repeat on a 12 s cycle". Both takes start and end on the same guard picture.
func _rhythm_row(m: Dictionary) -> String:
	if Take.on(m):
		return Take.ROW
	var b := _base_row(m)
	var alt := b.trim_suffix("_" + str(m.side)) + str(2 + rng.randi() % 8 if b.begins_with("life_lg_") else 2) + "_" + str(m.side)   # LIVEGUARD6: round 3's cycles
	var one_way: bool = Marks.DRIFT.values().any(func(p): return alt.begins_with("life_%s_" % p[0]))   # THINKLIFE5: stalk2 creeps (a mark)
	return alt if rows.has(alt) and not one_way and rng.randf() < 0.5 else b


func _push(m: Dictionary, row: String, speed: float, kind := "") -> void:
	if row == Take.ROW:
		Take.push(self, m)
		return
	var offs: Array = []
	for t in rows[row][0]:
		offs.append(float(t) / speed)
	var last: float = float(offs[-1]) + (float(offs[-1]) - float(offs[-2]) if offs.size() > 1 else 0.1)
	if kind != "":   # THINKLIFE5: his start and his return to the guard never inside APART_END of the other man's
		var O: Dictionary = men[1 - men.find(m)]
		for _k in 4:
			var moved_on := false
			for pr in [[O.ends, last], [O.get("begins", []), 0.0]]:
				for x in pr[0]:
					var e0: float = float(m.end) + float(pr[1])
					if absf(float(x) - e0) < Marks.APART_END:
						var wait: float = float(x) + Marks.APART_END - e0
						if wait > 0.15 and rows.has(_base_row(m)):   # round 3 (critic: "Silk freezes for 0.95 s"): a live rhythm cycle, not a statue
							_push(m, _rhythm_row(m), float(TEMPO[0 if m.side == "blue" else 1]))
						else:
							_hold(m, wait)
						moved_on = true
			if not moved_on:
				break
		if not m.has("begins"):
			m["begins"] = []
		(m.begins as Array).append(float(m.end))
		if (m.begins as Array).size() > 64:
			(m.begins as Array).pop_front()
		var e: float = float(m.end) + last
		(m.ends as Array).append(e)
		if (m.ends as Array).size() > 64:
			(m.ends as Array).pop_front()
	var seg := {"row": row, "offs": offs, "t0": float(m.end), "o": float(m.o), "kind": kind, "pair": m.pair, "n": int(m.n), "v": Take.v(m), "gd": int(m.get("tg", -1))}
	if kind == "drift":   # THINKLIFE5: the drift row carries him to the next mark (its root track)
		var rd: Array = rows[row][1]
		m.o = float(m.o) + float(rd[-1]) - float(rd[0])
	if kind == "step" or kind == "home":   # the man is carried by the step's own track (the row's roots)
		var r: Array = rows[row][1]
		var moved: float = float(r[-1]) - float(r[0])
		if kind == "home":   # the step back lands him ON his spot: what the two tracks miss is spread over the step
			seg["fix"] = -(float(m.o) + moved)
			m.o = 0.0
			m.n = 0
			(m.hist as Array).append(0)
		else:
			m.o = float(m.o) + moved
	if kind == "drift":
		m.n = int(m.n) + (1 if row.begins_with("life_%s_" % Marks.DRIFT[m.style][0]) else -1)
		(m.hist as Array).append(int(m.n))
	seg["o_end"] = float(m.o)
	seg["n_end"] = int(m.n)
	m.q.append(seg)
	m.end = float(m.end) + last


## the plain guard held (the rhythm loop's first picture)
func _hold(m: Dictionary, s: float) -> void:
	m.q.append(Take.hold(m, s) if Take.on(m) else {"row": _base_row(m), "offs": [0.0], "t0": float(m.end), "hold": s, "o": float(m.o), "o_end": float(m.o), "kind": "", "pair": m.pair, "n": int(m.n)})
	m.end = float(m.end) + s


func _move_ok(mv: String) -> bool:
	return d >= int(NEAREST.get(mv, 1))


func _free(m: Dictionary, k: String, at: float) -> bool:
	if not _move_ok(k) or k == m.last or not rows.has("life_%s_%s" % [k, m.side]) or not Take.move_ok(m, k):
		return false
	if m.used.has(k) and at - float(m.used[k]) < COOLDOWN_S:
		return false
	var fam: String = FAMILY.get(k, "")
	if fam != "" and m.used.has("fam_" + fam) and at - float(m.used["fam_" + fam]) < FAMILY_S:
		return false
	return true


func _pick(m: Dictionary) -> String:
	var mix: Dictionary = STYLE[m.style].mix
	var at: float = float(m.end)
	var tot := 0.0
	for k in mix:
		if _free(m, k, at):
			tot += float(mix[k])
	var x := rng.randf() * tot
	for k in mix:
		if _free(m, k, at):
			x -= float(mix[k])
			if x <= 0.0:
				return k
	return ""


func _do(m: Dictionary, mv: String) -> void:
	m.last = mv
	m.used[mv] = float(m.end)
	if FAMILY.has(mv):
		m.used["fam_" + str(FAMILY[mv])] = float(m.end)
	if not _in_shadow:   # THINKLIFE5: the lone moves and how many are the lead hand's (paws and feints)
		lone += 1
		lone_hands += int(mv in Marks.HANDS)
	(m.starts as Array).append(float(m.end))
	if (m.starts as Array).size() > 6:
		(m.starts as Array).pop_front()
	var t0 := float(m.end)
	_push(m, "life_%s_%s" % [mv, m.side], float(SPEED.get(mv, 1.0)) * (0.85 if m.tired else 1.0), "move")
	if REACT.has(mv) and not _in_shadow and rng.randf() < REACT_P:
		var B: Dictionary = men[1 - men.find(m)]
		var a := _answer(str(B.style))
		if a == "drift" and not B.tired:
			var n0: int = mark_answers
			Marks.answer_mark(self, B, t0 + _r(REACT_AFTER), -1)
			reacts += int(mark_answers > n0)
		elif a != "":
			_react(B, t0 + _r(REACT_AFTER), str(REACT[mv]) if a == "react" else a)


func _answer(style: String) -> String:
	var opts: Array = ANSWER.get(style, [["react", 1]])
	var tot := 0.0
	for o in opts:
		tot += float(o[1])
	var x := rng.randf() * tot
	for o in opts:
		x -= float(o[1])
		if x <= 0.0:
			return str(o[0])
	return ""


## the other man answers a paw or a feint: his queue is cut at t (only rhythm there, on his spot) and the reaction goes in
func _react(B: Dictionary, t: float, kind: String) -> void:
	if kind == "step" and t < STEP_FIRST:   # no step in a wait's first STEP_FIRST s (the beat most often starts from the spot)
		kind = "level"
	var row := "life_%s_%s" % [kind, B.side]
	if B.tired or (kind != "step" and not rows.has(row)):
		return
	while float(B.end) < t:   # his queue does not reach t yet: his rhythm on to there first
		_push(B, _rhythm_row(B), float(TEMPO[0 if B.side == "blue" else 1]))
	t = Take.snap(B, t)   # IDLEFIX1: a take man answers from a dock, or not at all
	if t < 0.0:
		return
	for s in B.q:
		# THINKLIFE4: only what has STARTED by t (the longer loops queue further ahead; a step queued after t is cut below)
		if float(s.t0) <= t and float(s.t0) + float((s.offs as Array)[-1]) + float(s.get("hold", 0.0)) > t and (str(s.kind) != "" or bool(s.get("pair", false))):
			return   # he is in a move or a step then: no reaction
	_cut(B, t)
	if kind == "step":   # THINKLIFE3: the out-fighter's feet answer - a step out (and home later)
		if not _step(B, ["out4", "in3"] if d >= 3 else ["out3", "in2"] if d == 2 else ["out2", "in1"]):
			_push(B, _rhythm_row(B), float(TEMPO[0 if B.side == "blue" else 1]))
			return
		B.step_at = float(B.end) + _r(STEP[B.style].every)
	else:
		_push(B, row, 1.0, "move")
		_hold(B, rng.randf_range(0.05, 0.15))
	B.next_move = maxf(float(B.next_move), float(B.end) + 0.8)
	reacts += 1


func _cut(m: Dictionary, t: float) -> void:
	Marks.cut(self, m, t)


## a step and the step back (STEP_ROWS, or the side steps SIDE; pr given = that pair): the man ends on his spot. THINKLIFE3: he stays where the step put him STAY s, his rhythm there, before the step home.
func _step(m: Dictionary, pr: Array = []) -> bool:
	if pr.is_empty():
		var k: String = STEP[m.style].kind
		var side_ok := rows.has("life_%s_%s" % [SIDE[0], m.side]) and rows.has("life_%s_%s" % [SIDE[1], m.side])
		if side_ok and rng.randf() < float(SIDE_P.get(m.style, 0.0)):
			pr = SIDE
		elif (STEP_ROWS[k] as Dictionary).has(d):
			pr = STEP_ROWS[k][d]
		else:   # the pressure fighter does not step back to wait: at Mid and Close he holds his ground (and follows)
			return false
	for n in pr:
		if not rows.has("life_%s_%s" % [n, m.side]):
			return false
	var h: Array = m.hist
	if h.size() >= 2 and int(h[-2]) == 99 and int(h[-1]) == int(m.n):   # THINKLIFE5: a mark between two step pairs (no toggle)
		return false
	var t_step: float = float(m.end)
	m.pair = true
	_push(m, "life_%s_%s" % [pr[0], m.side], 1.0, "step")
	(m.hist as Array).append(99)   # THINKLIFE5: the step's far place, in his marks' history (a step pair is not a toggle)
	var stay_to: float = float(m.end) + _r(STAY)
	while float(m.end) < stay_to:   # his rhythm where the step put him
		_push(m, _rhythm_row(m), float(TEMPO[0 if m.side == "blue" else 1]), "")
	_hold(m, rng.randf_range(0.0, 0.2))
	_push(m, "life_%s_%s" % [pr[1], m.side], 1.0, "home")
	m.pair = false
	steps += 1
	if pr == SIDE:
		circles += 1
	elif str(pr[0]).begins_with("out"):
		_follow(men[1 - men.find(m)], t_step + FOLLOW_AFTER, float(m.q[-1].t0))
	return true


## the pressure fighter F follows the other man's step out: in at t, held, back out at t_home (as the other steps home)
func _follow(F: Dictionary, t: float, t_home: float) -> void:
	if F.tired or str(F.style) != "press" or t_home - t < 1.3:   # room for his step in (0.86 s) and FOLLOW_BACK
		return
	for n in ["in2", "out3"]:
		if not rows.has("life_%s_%s" % [n, F.side]):
			return
	if (F.hist as Array).size() >= 2 and int(F.hist[-2]) == 99:
		return
	while float(F.end) < t:
		_push(F, _rhythm_row(F), float(TEMPO[0 if F.side == "blue" else 1]))
	t = Take.snap(F, t)
	if t < 0.0 or t_home - t < 1.3:
		return
	for s in F.q:
		# THINKLIFE4: only what has STARTED by t (the longer loops queue further ahead; a step queued after t is cut below)
		if float(s.t0) <= t and float(s.t0) + float((s.offs as Array)[-1]) + float(s.get("hold", 0.0)) > t and (str(s.kind) != "" or bool(s.get("pair", false))):
			return   # he is in a move or a step then
	_cut(F, t)
	F.pair = true
	_push(F, "life_in2_" + str(F.side), 1.0, "step")
	(F.hist as Array).append(99)
	while float(F.end) < t_home - FOLLOW_BACK:   # round 5: he gives the ground back first (the two lead feet crossed when both moved at once)
		_push(F, _rhythm_row(F), float(TEMPO[0 if F.side == "blue" else 1]))
	_push(F, "life_out3_" + str(F.side), 1.0, "home")
	F.pair = false
	F.step_at = float(F.end) + _r(STEP[F.style].every)
	F.next_move = maxf(float(F.next_move), float(F.end) + 0.6)
	follows += 1


## fills both men's queues to time t
func fill(t: float) -> void:
	if not ok():
		return
	if t + 1.0 >= shadow_at and d >= 2 and not men[0].tired and not men[1].tired and _home_after(t + 1.0):
		_shadow()
	for m in men:
		while float(m.end) < t + 1.0:
			if not Take.at_dock(m):   # IDLEFIX1: nothing cuts into the take between two docks
				_push(m, Take.ROW, 1.0)
				continue
			if not m.tired and float(m.end) >= float(m.mark_at) and float(m.end) < float(m.step_at):
				if _near_other(m):
					m.mark_at = float(m.end) + 0.35
				else:
					m.mark_at = float(m.end) + _r(Marks.MARK_EVERY[m.style])
					if _mark(m):
						continue
			if not m.tired and float(m.end) >= float(m.step_at):
				if _near_other(m):   # the other man is starting something: the step a moment later
					m.step_at = float(m.end) + 0.4
				else:
					m.step_at = float(m.end) + _r(STEP[m.style].every)
					if _step(m):
						m.next_move = maxf(float(m.next_move), float(m.end) + 0.6)
						continue
			var due: bool = not m.tired and float(m.end) >= float(m.next_move)
			if due and _near_other(m):   # the other man is starting something: one more cycle of rhythm first
				due = false
				m.next_move = float(m.end) + 0.3
			if due:
				var mv := _pick(m)
				if mv != "":
					_do(m, mv)
					_hold(m, rng.randf_range(0.05, 0.2))
				m.next_move = float(m.end) + _r(STYLE[m.style].every) * (1.6 if m.tired else 1.0)
			else:
				var tempo: float = float(TEMPO[0 if m.side == "blue" else 1]) * (0.8 if m.state == "hurt" else 1.0)
				_push(m, _rhythm_row(m), tempo)
	# drop what is long past
	for m in men:
		while (m.q as Array).size() > 2 and float(m.q[1].t0) < t - 2.0:
			m.q.pop_front()


## both men's queues end outside a step pair, on marks at most one apart from the range (THINKLIFE5: was on their spots)
func _home_after(_t: float) -> bool:
	return not men[0].pair and not men[1].pair and absf(float(men[0].n) + float(men[1].n)) <= 1.0



func _mark(m: Dictionary, answer := true, want := 0) -> bool:
	return Marks.mark(self, m, answer, want)


func _near_other(m: Dictionary) -> bool:
	for o in men:
		if o == m:
			continue
		for s in o.starts:
			if absf(float(s) - float(m.end)) < APART_S:
				return true
	return false


## one man paws (or feints, at Mid), the other dips under it; then the other way. Both wait for the later of the two.
func _shadow() -> void:
	var t0: float = maxf(float(men[0].end), float(men[1].end))
	for m in men:
		if float(m.end) < t0:
			_hold(m, t0 - float(m.end))
	var a: int = rng.randi_range(0, 1)
	var hand := "paw" if d >= 3 else "jabfeint"
	_in_shadow = true
	for turn in 2:
		var A: Dictionary = men[a if turn == 0 else 1 - a]
		var B: Dictionary = men[1 - a if turn == 0 else a]
		if not rows.has("life_%s_%s" % [hand, A.side]) or not rows.has("life_level_" + str(B.side)):
			_in_shadow = false
			return
		_do(A, hand if turn == 0 or rng.randf() < 0.5 else "crossfeint" if rows.has("life_crossfeint_" + str(A.side)) else hand)
		_hold(B, 0.08)
		_do(B, "level")
		var e: float = maxf(float(A.end), float(B.end)) + 0.1
		for m in [A, B]:
			_hold(m, e - float(m.end))
		if turn == 1 and rng.randf() < 0.4:
			break
	_in_shadow = false
	shadows += 1
	shadow_at = maxf(float(men[0].end), float(men[1].end)) + _r(SHADOW_EVERY)
	for m in men:
		m.next_move = float(m.end) + _r(STYLE[m.style].every) * 0.7


## what man i shows at time t: [row, frame, dx] (fill(t) first); he stands at his spot + dx + (root[frame] - root[0])
func frame_at(i: int, t: float) -> Array:
	var q: Array = men[i].q
	var seg: Dictionary = q[0]
	for s in q:
		if float(s.t0) <= t:
			seg = s
		else:
			break
	var k := 0
	var n: int = (seg.offs as Array).size()
	for j in n:
		if float(seg.offs[j]) <= t - float(seg.t0) + 1e-6:
			k = j
	return [str(seg.row), int(seg.get("k0", 0)) + k, _dx(seg, k)]


func _dx(seg: Dictionary, k: int) -> float:
	var n: int = (seg.offs as Array).size()
	return float(seg.get("o", 0.0)) + float(seg.get("v", 0.0)) + float(seg.get("fix", 0.0)) * (float(k) / float(maxi(1, n - 1)))


## man i is off his spot at t: inside a step pair, a drift, or standing on a mark (THINKLIFE5)
func away(i: int, t: float) -> bool:
	return Marks.away(self, i, t)


## the pictures that take man i home to his spot from where he is at t, [[row, frame, dx]...] (Fight4LifeMarks.settle_path):
## the ring plays them in SETTLE_S before the beat's first picture. Empty when he stands on his spot.
func settle_path(i: int, t: float) -> Array:
	return Marks.settle_path(self, i, t)


## true when man i stands on his plain guard at t (between two things)
func at_guard(i: int, t: float) -> bool:
	var f := frame_at(i, t)
	return int(f[1]) == 0
