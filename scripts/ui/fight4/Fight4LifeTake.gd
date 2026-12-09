extends RefCounted
## IDLEFIX1 (S608): the waiting men play their LIVEGUARD6 take as ONE continuous run. The owner, 8 Dec, on the .exe: "bothe
## fighters start to have shaky legs and their movement becomes erratic". Measured (docs/IDLEFIX1_RESULT.md): the take had
## been cut in six pieces (life_lg .. life_lg6, each piece's last picture the next one's first) and Fight4Life picked a
## random piece every cycle, re-anchored each piece on the spot, and started every hold, move, step and mark from the
## take's FIRST picture wherever the man was - 3 to 5 jumps between stances every 10 s (legs up to 74 px, head 54 px).
## Now: the pieces in order (Fight4LifeDocks: one run g = 0 .. G-1, looped), drawn on the take's first root; a rhythm
## cycle plays from the picture after the one shown to the next DOCK (a picture within a few px of the plain guard), so
## the scheduler only ever acts on a dock; a hold holds the picture shown; a move / step / mark is drawn where he stands
## (v = the take's root there); a cut (an answer, a follow) waits for the next dock, or is dropped when that is too late.
## Only for a man whose rhythm is the take (out / press, fresh, the men's set); the others play their rows as before.
## Pure: no node, no picture.

const Docks := preload("res://scripts/ui/fight4/Fight4LifeDocks.gd")
const DocksMma := preload("res://scripts/ui/fight4/Fight4LifeDocksMma.gd")   # MMAGEAR1D: the MMA kit's pictures (make_docks.py --mma)
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const ROW := "@take"     # what Fight4Life._rhythm_row returns for a take man (Fight4Life._push plays it here)
const LATE := 0.6        # s: an answer / follow that would wait longer than this for a dock is not played
const START_GAP := 12    # pictures: the run starts on a dock whose next dock is at most this far (moves come early)
const HOME_M := 0.015    # m: a take picture where he stands this near his spot is HOME (the take walks him up to 0.5 m off it)
const WALK_N := 12       # the click's walk home (Fight4Ring._settle, SETTLE_S 0.4 s): at most this many of the take's own pictures


## at setup, after m has its side / state: the take, or nothing (the man keeps his rows)
static func setup(L, m: Dictionary) -> void:
	m.erase("take")
	var D: Dictionary = (DocksMma.M if Set.mma and not Set.women else Docks.M).get(str(m.side), {})
	if str(m.state) != "" or D.is_empty() or not str(L._base_row(m)).begins_with("life_lg_"):
		return
	for r in D.chain:
		if not L.rows.has(r):
			return
	var T := {"chain": D.chain, "row": [], "k": [], "dock": {}, "root": D.root, "v": [], "skip": D.get("skip", [])}
	var r0: float = float(L.rows[D.chain[0]][1][0])
	for ci in (D.chain as Array).size():
		var rr: Array = L.rows[D.chain[ci]][1]
		for k in range(0 if ci == 0 else 1, rr.size()):
			T.row.append(ci)
			T.k.append(k)
			T.v.append(float(rr[0]) - r0)   # the piece's own anchor, undone: the take stays where it was rendered
	if (T.row as Array).size() != (D.root as Array).size():
		return   # the table is stale (the take was re-rendered): docs/idlefix1/make_docks.py
	var starts: Array = []
	var ds: Array = D.docks
	for j in ds.size():
		T.dock[int(ds[j])] = true
		var nx: int = int(ds[(j + 1) % ds.size()]) + (T.row.size() if j + 1 == ds.size() else 0)
		if nx - int(ds[j]) <= START_GAP:
			starts.append(int(ds[j]))
	if starts.is_empty():
		return
	m.take = T
	m.tg = int(starts[L.rng.randi() % starts.size()])   # each man his own place in his take: never in step


static func on(m: Dictionary) -> bool:
	return m.has("take")


## where he stands now, from the take's first root (a move, step, mark or hold is drawn there)
static func v(m: Dictionary) -> float:
	return float(m.take.root[int(m.tg)]) if m.has("take") else 0.0


## a move row a take man may play (Fight4LifeDocks skip: it does not end standing as it starts - a jump back into the take)
static func move_ok(m: Dictionary, k: String) -> bool:
	return not m.has("take") or not (m.take.skip as Array).has("life_%s_%s" % [k, m.side])


static func at_dock(m: Dictionary) -> bool:
	return not m.has("take") or m.take.dock.has(int(m.tg))


## the picture shown, held s (a hold never shows another picture than the one he is on)
static func hold(m: Dictionary, s: float) -> Dictionary:
	var T: Dictionary = m.take
	var g: int = int(m.tg)
	return {"row": str(T.chain[int(T.row[g])]), "offs": [0.0], "k0": int(T.k[g]), "g0": g, "t0": float(m.end), "hold": s,
		"o": float(m.o), "o_end": float(m.o), "v": float(T.v[g]), "kind": "", "pair": m.pair, "n": int(m.n)}


## one rhythm cycle: the take from the picture after the one shown to the next dock (a piece at a time)
static func push(L, m: Dictionary) -> void:
	var T: Dictionary = m.take
	var n: int = (T.row as Array).size()
	var g: int = int(m.tg)
	while true:
		var g1: int = (g + 1) % n
		var ci: int = int(T.row[g1])
		var row: String = str(T.chain[ci])
		var times: Array = L.rows[row][0]
		var gs: Array = [g1]
		while not T.dock.has(int(gs[-1])) and int(gs[-1]) + 1 < n and int(T.row[int(gs[-1]) + 1]) == ci:
			gs.append(int(gs[-1]) + 1)
		var k0: int = int(T.k[g1])
		var offs: Array = []
		for j in gs.size():
			offs.append(float(times[k0 + j]) - float(times[k0]))
		var kl: int = k0 + gs.size() - 1
		var dt: float = float(times[kl + 1]) - float(times[kl]) if kl + 1 < times.size() else float(times[kl]) - float(times[kl - 1])
		m.q.append({"row": row, "offs": offs, "k0": k0, "g0": g1, "t0": float(m.end), "o": float(m.o), "o_end": float(m.o),
			"v": float(T.v[g1]), "kind": "", "pair": m.pair, "n": int(m.n), "n_end": int(m.n)})
		m.end = float(m.end) + float(offs[-1]) + dt
		g = int(gs[-1])
		m.tg = g
		if T.dock.has(g):
			return


## the time at or after t when man m is on a dock (his queue already reaches t), or -1 when that is more than LATE away
static func snap(m: Dictionary, t: float) -> float:
	if not m.has("take"):
		return t
	for s in m.q:
		if not s.has("g0"):
			continue
		var offs: Array = s.offs
		if s.has("hold"):
			if float(s.t0) <= t and t < float(s.t0) + float(s.hold) and m.take.dock.has(int(s.g0)):
				return t
			continue
		for j in offs.size():
			var t_end: float = float(s.t0) + (float(offs[j + 1]) if j + 1 < offs.size() else float(offs[j]) + 0.083)
			if t_end >= t and m.take.dock.has(int(s.g0) + j):
				return t_end if t_end - t <= LATE else -1.0
	return -1.0


## after his queue is cut at t (Fight4LifeMarks.cut): the picture he is on is the last one the kept queue shows before t
static func after_cut(m: Dictionary, t: float) -> void:
	if not m.has("take"):
		return
	for i in range((m.q as Array).size() - 1, -1, -1):
		var s: Dictionary = m.q[i]
		if not s.has("g0"):
			continue
		var j := 0
		for jj in (s.offs as Array).size():
			if float(s.t0) + float(s.offs[jj]) < t - 1e-6:
				j = jj
		m.tg = int(s.g0) + j
		return


## the take picture man m shows in segment seg at its picture k (or -1: not a take segment)
static func g_of(seg: Dictionary, k: int) -> int:
	return int(seg.g0) + k - int(seg.get("k0", 0)) if seg.has("g0") else -1


## off his spot in the take (not on a home picture) - the click walks him home first (Fight4LifeMarks.away / _path)
static func off_home(m: Dictionary, g: int) -> bool:
	return m.has("take") and g >= 0 and absf(float(m.take.root[g])) > HOME_M


## the walk home from take picture g: the take's own pictures toward its nearest home picture, on or back (the shorter
## way), at most WALK_N of them; [[row, k, dx]...] with dx = o (his mark) + the piece's anchor
static func home_path(m: Dictionary, g: int, o: float) -> Array:
	var T: Dictionary = m.take
	var n: int = (T.row as Array).size()
	var f := 1
	var b := 1
	while f < n and absf(float(T.root[(g + f) % n])) > HOME_M:
		f += 1
	while b < n and absf(float(T.root[(g - b + n) % n])) > HOME_M:
		b += 1
	var dir := 1 if f <= b else -1
	var span: int = mini(f, b)
	var steps: int = mini(WALK_N, span)
	var out: Array = []
	for s in range(1, steps + 1):
		var x: int = (g + dir * int(round(float(s * span) / float(steps))) + n) % n
		out.append([str(T.chain[int(T.row[x])]), int(T.k[x]), o + float(T.v[x])])
	return out


## the take picture of (row, k), or -1 (not a take picture; k 0 of a later piece is the piece before's last)
static func g_from(m: Dictionary, row: String, k: int) -> int:
	if not m.has("take"):
		return -1
	var ci: int = (m.take.chain as Array).find(row)
	if ci < 0:
		return -1
	for x in (m.take.row as Array).size():
		if int(m.take.row[x]) == ci and int(m.take.k[x]) >= k:
			return x - (1 if int(m.take.k[x]) > k else 0)
	return -1


## the click's walk home ends ON his spot (Fight4LifeMarks.settle_path): when the pictures before end where the take had
## walked him (a move, step or mark cut in on a dock off his spot draws there), the take's own pictures from that dock home
static func end_walk(L, m: Dictionary, out: Array, here: Array, seg: Dictionary) -> void:
	if not m.has("take"):
		return
	var last: Array = out[-1] if not out.is_empty() else here   # an empty walk: from the picture he shows
	var rr: Array = L.rows[str(last[0])][1]
	var e: float = float(last[2]) + float(rr[int(last[1])]) - float(rr[0])
	if absf(e) <= HOME_M:
		return
	var g: int = g_from(m, str(last[0]), int(last[1]))
	if g < 0:   # an inserted row: the dock it was cut in on (his segment at the click, or the step home the walk plays)
		g = int(seg.get("gd", -1))
		for s in m.q:
			if str(s.kind) == "home" and str(seg.row) != str(last[0]) and float(s.t0) > float(seg.t0) and str(s.row) == str(last[0]) and s.has("gd"):
				g = int(s.gd)
				break
	if g >= 0 and off_home(m, g):
		out.append_array(home_path(m, g, e - float(m.take.root[g])))

