extends RefCounted
## EXCHFLOW1 (S596): the exchange plays as one flowing action. One bout (seed 77, the film's) drawn at a fast pace (beat 0.004 s:
## every picture is drawn, every wait is 1% long) with the ring's trace on. For every punch that is the NEXT punch of one
## combination (Fight4Show.chained), between the last picture of the punch before it and its own first moving picture:
## GUARD frames drawn (a punch run's frame 0, a guard tail step) and the STATUE ms waited beyond one frame (75 ms), at the
## page's pace. Both must be 0. And the exchange's end walks back: no TAIL jump is checked here (pixels: tools/exchflow_frames.py
## trace <file> on the trace this writes). Prints FLOW set=<s> chains=N guard_frames=G statue_ms_max=M statue_ms_sum=S.
##   called from tests/fight4_screen_test.gd; tools/exchflow_trace.gd runs it alone (before / after measures)

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const S := preload("res://scripts/ui/fight4/Fight4Set.gd")
const FRAME_MS := 75.0


static func run(tree: SceneTree, scr, women: bool, out_path := "") -> Dictionary:
	S.force_women = women
	scr.fight_again()
	await tree.process_frame
	scr.beat_s = 0.004
	scr.sound.enabled = false
	scr.seed_override = 77
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.ring.trace = []
	scr.start_bout()
	var answers := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 900000:   # the heat governor may pause a run on RED
		await tree.process_frame
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 2:
						break
					var c: Dictionary = D.CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == ["slip", "trade", "block"][answers % 3]:
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	var tr: Array = scr.ring.trace
	scr.ring.trace = null
	S.force_women = false
	var res := measure(tr)
	res.set = "women" if women else "men"
	res.over = scr.state == "end"
	print("FLOW set=%s chains=%d guard_frames=%d statue_ms_max=%d statue_ms_sum=%d pictures=%d over=%s" % [res.set, res.chains,
		res.guard, int(res.statue_max), int(res.statue_sum), res.pictures, res.over])
	for w in res.worst.slice(0, 6):
		print("FLOW chain ", w)
	if out_path != "":
		var f := FileAccess.open(out_path, FileAccess.WRITE)
		if f != null:
			f.store_string(JSON.stringify(tr))
	return res


## the screen test's one call: the men's bout, a FAIL on any guard frame or statue wait inside a combination
static func gate(test, scr) -> void:
	var r: Dictionary = await run(test, scr, false)
	if r.chains == 0 or r.guard > 0 or r.statue_max > 0.0 or not r.over:
		test._fail("the exchange does not flow: chains=%d guard_frames=%d statue_ms_max=%d over=%s" % [r.chains, r.guard, int(r.statue_max), r.over])


static func is_draw(x: Array) -> bool:
	return x[0] in ["men", "pair", "life"]


## a guard picture: a run's frame 0, a guard tail step (the guard bob rows) - nothing of the punch moves yet
static func is_guard(x: Array) -> bool:
	if x[0] == "men":
		return str(x[1]).ends_with("_0.webp") or str(x[1]).contains("guard")
	if x[0] == "pair":
		var a := str(x[1])
		var b := str(x[3])
		return (a.ends_with("_0.webp") and b.ends_with("_0.webp")) or a.contains("guard_bob") or b.contains("guard_bob")
	return false


static func measure(tr: Array) -> Dictionary:
	var chains := 0
	var guard := 0
	var smax := 0.0
	var ssum := 0.0
	var pictures := 0
	var worst: Array = []
	for i in tr.size():
		var x: Array = tr[i]
		if is_draw(x):
			pictures += 1
		if x[0] != "beat" or not bool(x[2]):
			continue
		chains += 1
		var a := i - 1   # the last picture of the punch before
		while a >= 0 and not is_draw(tr[a]):
			a -= 1
		var g := 0
		var ms := 0.0
		var j := a + 1
		while j < tr.size():
			var y: Array = tr[j]
			if y[0] == "wait":
				ms += float(y[1])
			elif is_draw(y) and j > i:
				if is_guard(y):
					g += 1
				else:
					break
			elif y[0] == "beat" and j > i:
				break
			j += 1
		var statue := maxf(0.0, ms - FRAME_MS)
		guard += g
		smax = maxf(smax, statue)
		ssum += statue
		if g > 0 or statue > 0.0:
			worst.append("%s guard=%d statue_ms=%d" % [x[3], g, int(statue)])
	return {"chains": chains, "guard": guard, "statue_max": smax, "statue_sum": ssum, "pictures": pictures, "worst": worst}
