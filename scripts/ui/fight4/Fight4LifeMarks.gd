extends RefCounted
## THINKLIFE5 (S596, ops/research/TASK_THINKLIFE5.md): the wait's MARKS, the other man's answer to a mark, and the walk home at
## the click - split from scripts/ui/fight4/Fight4Life.gd (the 500-line rule). Static: each takes the plan (a Fight4Life).
## THINKLIFE5 (THINKLIFE4's critic: "every position change goes between the same two foot marks", "8 seconds of planted feet",
## "both return to the home pose in the same 125 ms"): MARKS - each man's wait position is one of 2 * MARKS + 1 marks along the
## ring line, a drift row apart (tools/pics2d_life_travel.gd: the out-fighter's bounce step hopf / hopb, the others' creep
## stalk2 / drag back stalkb, ~6 cm). n = his mark (+ = nearer the other); the two marks summed (the gap) stays inside +-GAP
## (no drift to the ropes, no walking into range). He never goes A-B-A-B; his pick leans by style (FWD_P) and by the gap (he
## keeps range); the other man ANSWERS a mark change once (ANSWER_MARK: the pressure fighter closes what was opened, the
## out-fighter resets when he is closed on) - an answer never makes another answer.
const DRIFT := {"out": ["hopf", "hopb"], "press": ["stalk2", "stalkb"], "counter": ["stalk2", "stalkb"]}
const MARK_EVERY := {"out": Vector2(1.3, 2.6), "press": Vector2(1.8, 3.4), "counter": Vector2(3.5, 6.0)}
const MARK_FIRST := Vector2(0.6, 1.8)
const MARKS := 3   # r3 (was 2): the pressure fighter, who gives no ground at rest, has 0..+3 - four marks of his own
const GAP := 2
const GAP_IN := 0   # round 2 (critic, round 1: "they wait at clinch distance ... gloves touch faces"): never nearer than the range spot
const FWD_P := {"out": 0.45, "press": 0.8, "counter": 0.4}
const ANSWER_MARK := {"out": [0.75, 0.3], "press": [0.0, 0.85], "counter": [0.4, 0.4]}   # [he was closed on, he was opened on]; round 3: the pressure fighter never gives ground at rest
const APART_END := 0.3      # two men's moves / steps / drifts never start, nor end (back to the guard), inside this of each other
const HANDS := ["paw", "jabfeint", "crossfeint", "bodyfeint"]
const SETTLE_S := 0.4       # Fight4Ring.SETTLE_S (the click's walk home): the second man's walk starts APART_END later
const TEMPO := [0.9, 1.1]   # Fight4Life.TEMPO
const ONE_WAY := ["hopf", "hopb", "stalk2", "stalkb"]
const Take := preload("res://scripts/ui/fight4/Fight4LifeTake.gd")   # IDLEFIX1


## man m changes mark (one drift row) - the other man answers it once when answer. Returns false when no mark fits.
static func mark(L, m: Dictionary, answer := true, want := 0) -> bool:
	var O: Dictionary = L.men[1 - L.men.find(m)]
	var no: int = n_at(O, float(m.end))
	var gap: int = int(m.n) + no
	var gin: int = GAP_IN   # r3 tried +1 for the out-fighter walking in on taken ground: glove on face at Mid (r3_men 13.75) - out
	var opts := []
	for dir in [1, -1]:
		var nn: int = int(m.n) + dir
		var h: Array = m.hist
		if absi(nn) > MARKS or gap + dir < -GAP or gap + dir > gin or (want != 0 and dir != want):
			continue
		if str(m.style) == "press" and dir < 0 and want == 0 and int(m.n) < MARKS:   # r3: he gives ground of his own only at the band's edge
			continue
		if h.size() >= 3 and int(h[-3]) == int(m.n) and int(h[-2]) == nn:   # never A-B-A-B
			continue
		var w: float = float(FWD_P[m.style]) if dir > 0 else 1.0 - float(FWD_P[m.style])
		w *= 2.0 if (gap > 0 and dir < 0) or (gap < 0 and dir > 0) else 1.0   # he keeps range
		opts.append([dir, w])
	if opts.is_empty():
		return false
	var tot := 0.0
	for o in opts:
		tot += float(o[1])
	var x: float = L.rng.randf() * tot
	var dir: int = int(opts[-1][0])
	for o in opts:
		x -= float(o[1])
		if x <= 0.0:
			dir = int(o[0])
			break
	var row := "life_%s_%s" % [DRIFT[m.style][0 if dir > 0 else 1], m.side]
	if not L.rows.has(row):
		return false
	var t0: float = float(m.end)
	L._push(m, row, float(TEMPO[0 if m.side == "blue" else 1]), "drift")
	L.marks += 1
	m.next_move = maxf(float(m.next_move), float(m.end) + 0.4)
	if answer and not O.tired:   # the other man reads it: closed on (he was come at) or opened on
		var p: Array = ANSWER_MARK[O.style]
		var pc: float = float(p[0]) if str(O.style) != "press" else (0.6 if int(O.n) > 0 else 0.0)   # r3: the presser gives back only ground he took
		if L.rng.randf() < (pc if dir > 0 else float(p[1])):
			answer_mark(L, O, t0 + L.rng.randf_range(0.3, 0.5), -1 if dir > 0 else 1)
	return true


## man m's mark at t (by his queue)
static func n_at(m: Dictionary, t: float) -> int:
	var n: int = int(m.n)
	for s in m.q:
		if float(s.t0) <= t:
			n = int(s.get("n_end", s.get("n", 0))) if float(s.t0) + float((s.offs as Array)[-1]) <= t else int(s.get("n", 0))
	return n


## the other man's one answer to a mark change: his queue cut at t (only in his rhythm, never inside a move or a step pair)
static func answer_mark(L, B: Dictionary, t: float, dir: int) -> void:
	while float(B.end) < t:
		L._push(B, L._rhythm_row(B), float(TEMPO[0 if B.side == "blue" else 1]))
	t = Take.snap(B, t)   # IDLEFIX1: a take man answers from a dock, or not at all
	if t < 0.0:
		return
	for s in B.q:
		if float(s.t0) <= t and float(s.t0) + float((s.offs as Array)[-1]) + float(s.get("hold", 0.0)) > t and (str(s.kind) != "" or bool(s.get("pair", false))):
			return
	var keep: Array = (B.q as Array).duplicate()
	var was := [float(B.end), float(B.o), int(B.n), (B.hist as Array).duplicate(), B.get("tg", 0)]
	cut(L, B, t)
	if not mark(L, B, false, dir):   # no mark that way: his queue as it was
		B.q = keep
		B.end = was[0]
		B.o = was[1]
		B.n = was[2]
		B.hist = was[3]
		B.tg = was[4]   # IDLEFIX1: back on the take picture his kept queue ends on
		return
	L.mark_answers += 1
	B.mark_at = float(B.end) + L.rng.randf_range(MARK_EVERY[B.style].x, MARK_EVERY[B.style].y)


## his queue cut at t (what starts at or after t goes): where he stands goes back to the last kept segment's end
static func cut(_L, m: Dictionary, t: float) -> void:
	while (m.q as Array).size() > 1 and float(m.q[-1].t0) >= t:
		m.q.pop_back()
	m.end = t
	m.o = float(m.q[-1].get("o_end", m.q[-1].o))
	m.n = int(m.q[-1].get("n_end", m.q[-1].get("n", 0)))
	while (m.hist as Array).size() > 1 and int(m.hist[-1]) != int(m.n):
		(m.hist as Array).pop_back()
	Take.after_cut(m, t)   # IDLEFIX1: the take picture he is on


static func _seg_at(L, i: int, t: float) -> int:
	var si := 0
	for j in (L.men[i].q as Array).size():
		if float(L.men[i].q[j].t0) <= t:
			si = j
	return si


## man i is off his spot at t: inside a step pair, a drift, or standing on a mark
static func away(L, i: int, t: float) -> bool:
	var seg: Dictionary = {}
	for s in L.men[i].q:
		if float(s.t0) <= t:
			seg = s
	return not seg.is_empty() and (str(seg.kind) in ["step", "home", "drift"] or bool(seg.get("pair", false)) or absf(float(seg.o)) > 1e-6
		or Take.off_home(L.men[i], Take.g_of(seg, int(L.frame_at(i, t)[1]))))   # IDLEFIX1: the take walked him off his spot


## the walk home from where man i is at t (no stagger): inside a step out or a drift, that row backwards; inside the step home,
## the rest of it; inside a step pair's stay, the whole step home; then, from a mark, the drift rows toward his spot (the
## last one carries what is left onto the spot, as the step home does)
static func _path(L, i: int, t: float) -> Array:
	var m: Dictionary = L.men[i]
	var q: Array = m.q
	var si := _seg_at(L, i, t)
	var seg: Dictionary = q[si]
	var k: int = int(L.frame_at(i, t)[1])
	var out: Array = []
	var o_cur: float = float(seg.o)
	var n_cur: int = int(seg.get("n", 0))
	if str(seg.kind) == "home":
		for j in range(k + 1, (seg.offs as Array).size()):
			out.append([str(seg.row), j, L._dx(seg, j)])
		return out
	if str(seg.kind) in ["step", "drift"]:
		for j in range(k - 1, -1, -1):
			out.append([str(seg.row), j, L._dx(seg, j)])
	elif bool(seg.get("pair", false)):
		for s in q.slice(si + 1):
			if str(s.kind) == "home":
				for j in (s.offs as Array).size():
					out.append([str(s.row), j, L._dx(s, j)])
				return out
	var vv: float = 0.0 if seg.has("g0") else float(seg.get("v", 0.0))   # IDLEFIX1: a row cut in off his spot is drawn there
	if Take.off_home(m, Take.g_of(seg, k)):   # IDLEFIX1: the take's own pictures walk him back onto his spot (or his mark)
		out.append_array(Take.home_path(m, Take.g_of(seg, k), o_cur))
	if absf(o_cur) < 1e-6:
		return out
	var dir: int = -signi(n_cur) if n_cur != 0 else 0
	var rows2: Array = []
	for w in [0, 1]:
		var r: String = "life_%s_%s" % [DRIFT.get(m.style, DRIFT.press)[w], m.side]
		if L.rows.has(r):
			rows2.append(r)
	if rows2.size() < 2:
		return out
	if dir == 0:   # no mark index: the row that moves against o
		var r0: Array = L.rows[rows2[0]][1]
		dir = 1 if (float(r0[-1]) - float(r0[0])) * o_cur < 0.0 else -1
	var row: String = rows2[0 if dir > 0 else 1]
	var rr: Array = L.rows[row][1]
	var moved: float = float(rr[-1]) - float(rr[0])
	var count: int = maxi(1, int(round(absf(o_cur) / maxf(absf(moved), 1e-4))))
	for c in count:
		var nf: int = rr.size()
		var fix: float = -(o_cur + moved) if c == count - 1 else 0.0
		for j in nf:
			out.append([row, j, o_cur + vv + fix * float(j) / float(maxi(1, nf - 1))])
		o_cur += moved
	return out


## the walk home at the click, the second man's start held APART_END after the first's (the ring stretches both over the
## longer path, SETTLE_S at most, 0.12 s a picture): "both return to the home pose in the same 125 ms" (THINKLIFE4's critic)
static func settle_path(L, i: int, t: float) -> Array:
	var p := _path(L, i, t)
	Take.end_walk(L, L.men[i], p, L.frame_at(i, t), L.men[i].q[_seg_at(L, i, t)])   # IDLEFIX1: ends on his spot, not where the take had walked him
	if i != 1 or p.is_empty():
		return p
	var p0 := _path(L, 0, t)
	Take.end_walk(L, L.men[0], p0, L.frame_at(0, t), L.men[0].q[_seg_at(L, 0, t)])
	if p0.is_empty():
		return p
	var pad := 0
	while pad < 400 and float(pad) * minf(0.12, SETTLE_S / float(maxi(p0.size(), p.size() + pad))) < APART_END:
		pad += 1
	var here: Array = L.frame_at(1, t)
	var out: Array = []
	for k in pad:
		out.append(here)
	out.append_array(p)
	return out
