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
		for i in range(1 if cin and x == todo[0] and n > 2 and sp == 0.0 else 0, n):
			ring.show_frame(r, i, ring.slide_m(r, (float(offs[i]) - float(offs[0])) / (span if span != 0.0 else 1.0)))
			if i == int(Set.runs()[r][1]):
				ring._cue()
			await ring._wait(maxf(60.0, (float(offs[i + 1]) - float(offs[i])) * sp) if sp > 0.0 and i + 1 < n else 75.0)
		if not x.has("to") and not (cout and last):
			var lp: Dictionary = ring.last_pic
			var st: Dictionary = Tail.from_pair(str(lp.run), int(lp.k), float(lp.m)) if last and sp == 0.0 and not lp.is_empty() else {}
			if st.is_empty() and last and sp == 0.0 and not lp.is_empty():
				await pair_home(r, n - 1)   # a run without one-man layers (missed, blocked, short): the pair guard, nearest first
			else:
				await home(st)
	ring.flush_cues()
	if not cout:
		ring._life_later()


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
	var S: Array = P.steps.filter(func(s): return not s.has("tail"))
	if cin and S.size() > 2 and str(S[0].blue.file).ends_with("_0.webp") and str(S[0].red.file).ends_with("_0.webp"):
		S = S.slice(1)
	if cout:
		S = S.slice(0, Tail.cut_plan(S, ring.dist))
	for s in S:
		if follow and Tail.front(s) != "":
			ring._front(Tail.front(s))
		ring.draw_step(s)
		if s.has("contact"):
			ring._cue()
		await ring._wait(75.0 if s == S[-1] else float(s.get("hold", 75)))
	ring.flush_cues()
	if cout:
		return
	await home(S[-1])
	ring._life_later()
