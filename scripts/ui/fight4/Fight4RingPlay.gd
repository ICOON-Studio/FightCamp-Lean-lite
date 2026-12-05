extends RefCounted
## EXCHFLOW1 (S596): the ring's scenes played frame by frame (fight4.html playScene / drawPlan), split out of Fight4Ring.gd
## (500-line rule) when the exchange learnt to FLOW. The critics, every round: "between two punches of a combination the
## men stand in the guard 0.4-0.9 s"; "after the exchange they snap back to the stance". Now:
## - cin (Fight4Show.chained: the next punch of one combination): its run starts at frame 1 - frame 0 is the guard - and
##   nothing waits before it (the screen holds no note inside a combination either);
## - cout (the combination goes on): the punch is cut where it is nearest the guard, after its contact - the next punch
##   starts as this one comes back (the critic's "start N+1 when N is 50-60% retracted") - no hold, no walk home;
## - the exchange's end: the men walk home (Fight4RingTail.steps), never the guard in one frame.

const Tail := preload("res://scripts/ui/fight4/Fight4RingTail.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

var ring
var last_step := {}   # EXCHFLOW2: the last picture drawn as a plan step {blue, red, pos, hit?} (Tail.carry_in)
var last_file := ""   # HUDC5: the last pair picture scene() drew ("" after a plan / layers / the walk home)


func _init(r) -> void:
	ring = r


func scene(list: Array, cin: bool, cout: bool) -> void:
	await ring._settle()
	ring.life_stop()
	var todo: Array = []
	for x in list:
		if ring.check(str(x.get("r", ""))):
			todo.append(x)
	if todo.is_empty():
		ring.flush_cues()
		await ring._wait(450)
		return
	for x in todo:
		var r: String = x.r
		ring.played.append(r)
		if ring.pace <= 0.0:
			continue
		var offs: Array = Set.runs()[r][2]
		var n: int = int(x.get("to", 0)) if int(x.get("to", 0)) > 0 else offs.size()
		var sp := 400.0 if x.has("up") else 1000.0 if ring.is_wide(r) else 0.0
		var span: float = float(offs[-1]) - float(offs[0])
		var last: bool = x == todo[-1]
		if cout and last and sp == 0.0 and not x.has("to"):
			n = Tail.cut_pair(r, int(Set.runs()[r][1]), n, ring.dist)
		var slide := func(i: int) -> float: return ring.slide_m(r, (float(offs[i]) - float(offs[0])) / (span if span != 0.0 else 1.0))
		var a0 := 1 if cin and x == todo[0] and n > 2 and sp == 0.0 else 0
		var C: Array = []
		if a0 == 1:
			C = await _carried(r, a0, n, slide)
			if C.is_empty():
				a0 = match_in(last_file, r, n)
		last_file = ""
		for i in (range(a0, n) if C.is_empty() else []):
			ring.show_frame(r, i, slide.call(i))
			last_file = Set.dir() + str(Set.frames(r)[i])
			if i == int(Set.runs()[r][1]):
				ring._cue()
			await ring._wait(maxf(60.0, (float(offs[i + 1]) - float(offs[i])) * sp) if sp > 0.0 and i + 1 < n else 75.0)
		var lp: Dictionary = ring.last_pic
		last_step = C[-1] if not C.is_empty() else Tail.from_pair(str(lp.run), int(lp.k), float(lp.m)) if sp == 0.0 and not lp.is_empty() else {}
		if not x.has("to") and not (cout and last):
			var st: Dictionary = last_step if last and sp == 0.0 and not lp.is_empty() else {}
			if st.is_empty() and last and sp == 0.0 and not lp.is_empty():
				await pair_home(r, n - 1)   # a run without one-man layers (missed, blocked, short): the pair guard, nearest first
			else:
				await home(st)
	ring.flush_cues()
	if not cout:   # EXCHFLOW2: the loop on the next frame (after a fall / get-up: when the screen waits, as before)
		if ring.is_wide(str(todo[-1].r)):
			ring._life_later()
		else:
			ring.life_now()


## EXCHFLOW2: the next punch of a combination drawn from its one-man layers (frames a..n-1) with the man hit by the punch
## before carrying his reaction on into it (Tail.carry_in); [] (nothing drawn) when a layer is missing or nobody was hit
func _carried(r: String, a: int, n: int, slide: Callable) -> Array:
	if last_step.is_empty() or str(last_step.get("hit", "")) == "":
		return []
	var real := Tail.Lay.real(r)
	var S := Tail.pair_steps(r, real, a, n, slide)
	if S.is_empty() or not ring.check_plan({"files": Tail.files(S)}):
		return []
	var c := 0
	for k in S.size():
		if S[k].has("contact"):
			c = k
	Tail.carry_in(last_step, S, c, ring.dist)
	for s in S:
		if Tail.front(s) != "":
			ring._front(Tail.front(s))
		ring.draw_step(s)
		ring.last_pic = {"run": real, "k": int(s.k), "m": float(slide.call(int(s.k)))}
		if s.has("contact"):
			ring._cue()
		await ring._wait(float(s.get("hold", 75.0)))
	return S


## HUDC5 (TASK_HUDC5 item 11, SHARPMEN1's trace: a 59 px cut men / 57 px women at red_body_hook_missed_r1 ->
## red_rear_hook_landed_r1, over the 50 px bar): the next punch of a combination starts on the wind-up frame (1 .. contact - 1)
## NEAREST the pair picture on screen (both men compared, Tail.mask / diff), not always on frame 1
static func match_in(prev: String, r: String, n: int) -> int:
	var fs: Array = Set.frames(r)
	var contact := int(Set.runs()[r][1]) if Set.runs().has(r) else -1
	if prev == "" or fs.size() < 3 or contact < 2:
		return 1
	var best := 1
	var bd := 1 << 30
	var a := Tail.mask(prev, true)
	for k in range(1, mini(mini(n, fs.size()) - 1, contact)):
		var dk := Tail.diff(a, Tail.mask(Set.dir() + str(fs[k]), true))
		if dk < bd:
			bd = dk
			best = k
	return best


## the walk home after the exchange's last picture (was: the last picture held 380 ms, then the guard in one frame)
func home(last: Dictionary) -> void:
	var T: Array = Tail.steps(last, ring.dist) if not last.is_empty() else []
	if T.is_empty() or not ring.check_plan({"files": Tail.files(T)}):
		await ring._wait(380)
		return
	for s in T:
		ring.draw_step(s)
		await ring._wait(75)


## the walk home of a pair run that has no one-man layers: the range's guard bob (both men in one picture) from the frame
## nearest the end picture to frame 0
func pair_home(run: String, k: int) -> void:
	var g := "blue_guard_bob" + Tail.Lay.sfx(ring.dist)
	if not Set.runs().has(g) or not ring.check(g):
		await ring._wait(380)
		return
	for i in Tail.pair_path(Set.dir() + str(Set.frames(run)[k]), g):
		ring.show_frame(g, i, 0.0)
		await ring._wait(75)


## top = who is in front first; follow = the take's own order
func plan(P: Dictionary, top: String, follow: bool, cin: bool, cout: bool) -> void:
	await ring._settle()
	ring.life_stop()
	ring.life_pos = {}
	if not ring.check_plan(P):
		ring.flush_cues()
		return
	ring.played.append("plan")
	if ring.pace <= 0.0:
		ring.flush_cues()
		return
	ring._front(top)
	last_file = ""
	var S: Array = P.steps.filter(func(s): return not s.has("tail"))
	while cin and S.size() > 2 and str(S[0].blue.file).ends_with("_0.webp") and str(S[0].red.file).ends_with("_0.webp"):
		S = S.slice(1)   # S600: a plan can open on TWO guard steps (a body jab into a low block): every one goes, not only the first
	if cout:
		S = S.slice(0, Tail.cut_plan(S, ring.dist))
	if cin:   # EXCHFLOW2: the man hit by the punch before carries his reaction into the plan
		var c := 0
		for k in S.size():   # a trade marks no contact: its first step at or after the contact time (Tail.cut_plan's rule)
			if S[k].has("contact") or (S[k].has("t") and float(S[k].t) >= 0.0):
				c = k
				break
		S = S.map(func(s): return s.duplicate(true))
		Tail.carry_in(last_step, S, c, ring.dist)
	last_step = {}
	for s in S:
		if follow and Tail.front(s) != "":
			ring._front(Tail.front(s))
		ring.draw_step(s)
		if s.has("contact"):
			ring._cue()
		await ring._wait(75.0 if s == S[-1] else float(s.get("hold", 75)))
	ring.flush_cues()
	last_step = S[-1] if not S.is_empty() else {}
	if cout:
		return
	await home(S[-1])
	ring.life_now()
