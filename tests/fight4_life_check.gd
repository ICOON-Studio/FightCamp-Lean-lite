extends RefCounted
## THINKLIFE1 + THINKLIFE2 (S596): the men alive while the player thinks (called from tests/fight4_screen_test.gd).
## At the pick, the ring at the page's pace for 3 s (men's set, then women's): the picture changes (frames>1), every picture is
## a wait move (no landed punch: lands=0), both men drawn, a shadow under the boots (shadows=1), and the first beat stops the
## loop the same instant with both men on their guard spots (clean). Then the plan alone (Fight4Life, 60 s, both styles that
## step): steps=N step pairs, every one ending on the spot (drift=0), none in the first STEP_FIRST s, reacts=N answers to a
## lone paw or feint, and a tired man on the slow loop with the lead hand down (tired=1).
## Returns "" or what failed.

const S := preload("res://scripts/ui/fight4/Fight4Set.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")


static func run(tree: SceneTree, scr) -> String:
	var ring = scr.ring
	var pace0: float = ring.pace
	var w0: bool = S.women
	var fails: Array = []
	for women in [false, true]:
		S.women = women
		ring.pace = 1.0
		ring.life_frames = 0
		ring.life_rows = {}
		ring.shadows.drawn = 0
		var stops0: int = ring.life_stops
		ring.idle(C.dist(scr.G))
		var on: bool = ring.life_on
		await tree.create_timer(3.0).timeout
		var frames: int = ring.life_frames
		var rows: Array = ring.life_rows.keys()
		var both: bool = rows.any(func(r): return str(r).ends_with("_blue")) and rows.any(func(r): return str(r).ends_with("_red"))
		var shadows: int = 1 if int(ring.shadows.drawn) > 0 else 0
		await ring._settle()   # THINKLIFE5: as the beat's scene does (Fight4RingPlay) - a man on a mark walks home first
		ring.show_frame("blue_guard_bob", 0, 0.0)   # the first beat's picture
		var stopped: bool = not ring.life_on and ring.life_stops > stops0
		var clean: bool = stopped and ring.life_off_m < 0.05
		await tree.create_timer(0.2).timeout
		var plan := _plan(women)
		print("LIFE%s frames=%d lands=%d rows=%d both=%d started=%d stopped=%d off=%.3f clean=%d steps=%d reacts=%d shadows=%d drift=%.3f first_step=%.1f tired=%d settles=%d settle_end=%.3f circles=%d follows=%d marks=%d answers=%d seen=%d abab=%d same_end=%d settle_apart=%.2f lone=%d hands=%d first_move=%.1f %s" % [
			" women" if women else "", frames, ring.life_lands, rows.size(), int(both), int(on), int(stopped), ring.life_off_m, int(clean),
			plan.steps, plan.reacts, shadows, plan.drift, plan.first, int(plan.tired), plan.settles, plan.settle, plan.circles, plan.follows,
			plan.marks, plan.answers, plan.seen, plan.abab, plan.same_end, plan.apart, plan.lone, plan.hands, plan.first_move, ",".join(PackedStringArray(rows))])
		print("LIFE_MARKS%s %s" % [" women" if women else "", plan.get("seen_all", "")])
		if frames <= 1 or ring.life_lands > 0 or not both or not clean or shadows == 0:
			fails.append("think loop (%s): frames=%d lands=%d both=%s clean=%s shadows=%d" % ["women" if women else "men", frames, ring.life_lands, both, clean, shadows])
		# THINKLIFE5: at least 4 marks each man, never A-B-A-B, no two returns inside APART_END, the click's walks apart, a
		# paw or feint at least 1 in 3 lone moves, the feet off their first mark inside 3 s
		if plan.marks < 6 or plan.answers < 1 or plan.seen < 3 or plan.abab > 0 or plan.same_end > 0 or plan.apart < Life.Marks.APART_END - 0.02 or plan.lone < 3 or plan.hands * 3 < plan.lone or plan.first_move > 3.0:
			fails.append("think marks (%s): marks=%d answers=%d seen=%d abab=%d same_end=%d settle_apart=%.2f lone=%d hands=%d first_move=%.1f" % ["women" if women else "men", plan.marks, plan.answers, plan.seen, plan.abab, plan.same_end, plan.apart, plan.lone, plan.hands, plan.first_move])
		if plan.steps < 2 or plan.reacts < 2 or plan.drift > 0.001 or plan.first < Life.STEP_FIRST or not plan.tired or plan.settles == 0 or plan.settle > 0.02 or plan.circles > 0 or plan.follows == 0:
			fails.append("think plan (%s): steps=%d reacts=%d drift=%.3f first_step=%.1f tired=%s settles=%d settle_end=%.3f circles=%d follows=%d" % ["women" if women else "men", plan.steps, plan.reacts, plan.drift, plan.first, plan.tired, plan.settles, plan.settle, plan.circles, plan.follows])
	S.women = w0
	var burst := await _crit_burst(scr)
	if burst != "":
		fails.append(burst)
	ring.pace = pace0
	return "; ".join(PackedStringArray(fails))


## THINKLIFE4 (the frame critic: "a hit burst at ~17.0 s ... a second after the last punch while both stand still in guard"):
## a CRITICAL punch at the page's pace - its burst plays on the punch's contact frame, inside the scene, never after the scene
## has ended (the men already back in their wait). CRIT_BURST before_end = how many frames before the scene ended it played
## (frames, not ms: the tests run at --fixed-fps 60, faster than the wall clock).
static func _crit_burst(scr) -> String:
	var ring = scr.ring
	var R := preload("res://scripts/ui/fight4/Fight4Ring.gd")
	var id := ""
	var run := ""
	for k in R.FAM:   # a card whose landed run at Long has a contact frame
		if not preload("res://scripts/rules/fight4/F4Data.gd").CARDS.has(k):
			continue
		var r: String = R.run_for("blue", R.FAM[k], "landed", 3)
		if S.runs().has(r) and int(S.runs()[r][1]) > 0:
			id = str(k)
			run = r
			break
	if id == "":
		return "crit burst: no card with a landed run"
	var e := {"k": 0, "d": 3, "id": id, "res": "crit", "r": 1, "x": 1}
	# the bout's own counts stay as they were (the screen test checks a sound per punch played)
	var st0: Dictionary = scr.show.stats.duplicate()
	var snd0: Dictionary = scr.sound.played.duplicate()
	var cues0: Array = ring.cues.duplicate()
	ring.cues.clear()
	ring.pace = 1.0
	scr.show.fx.played_at.erase("crit")
	await scr.show.punch(e, {}, [e], 0)
	var end_f := Engine.get_process_frames()
	scr.show.crit_shown = false
	scr.show.stats = st0
	scr.sound.played = snd0
	ring.cues = cues0
	var at: int = int(scr.show.fx.played_at.get("crit", -1))
	var before := end_f - at if at >= 0 else -1
	print("CRIT_BURST card=%s run=%s contact=%d played=%d before_end=%d frames" % [id, run, int(S.runs()[run][1]), int(at >= 0), before])
	if at < 0 or before < 6:
		return "crit burst: the CRITICAL moment played %s (after the scene = over the wait)" % ("never" if at < 0 else "%d frames before the scene ended" % before)
	return ""


## the plan alone: 60 s of an out-fighter v a pressure fighter at Long and at Mid, then two tired men
static func _plan(women: bool) -> Dictionary:
	var data: Dictionary = LifeData.rows(women)
	var out := {"steps": 0, "reacts": 0, "drift": 0.0, "first": 99.0, "tired": false, "settles": 0, "settle": 0.0, "circles": 0, "follows": 0,
		"marks": 0, "answers": 0, "seen": 99, "abab": 0, "same_end": 0, "apart": 9.0, "lone": 0, "hands": 0, "first_move": 99.0}
	for d in [3, 2]:
		var L := Life.new()
		L.setup(data, d, ["out", "press"], ["", ""], 11 + d)
		var t := 0.0
		while t < 60.0:
			L.fill(t)
			for i in 2:
				var f: Array = L.frame_at(i, t)
				if str(f[0]).contains("_in") or str(f[0]).contains("_out"):
					out.first = minf(float(out.first), t)
				if ["_hopf", "_hopb", "_hop2", "_stalk2", "_stalkb", "_in", "_out"].any(func(k): return str(f[0]).contains(k)):
					out.first_move = minf(float(out.first_move), t)
				if L.away(i, t):   # THINKLIFE3: a click mid-step - the way home ends on the spot
					var p: Array = L.settle_path(i, t)
					if i == 1 and not p.is_empty() and L.away(0, t) and not L.settle_path(0, t).is_empty():   # THINKLIFE5: the second walk starts later
						var held := 0
						while held < p.size() and p[held] == p[0]:
							held += 1
						var n: int = maxi(L.settle_path(0, t).size(), p.size())
						out.apart = minf(float(out.apart), float(held) * minf(0.12, Life.Marks.SETTLE_S / float(n)))
					var g: Array = p[-1] if not p.is_empty() else f
					var rr: Array = data[str(g[0])][1]
					var e: float = float(g[2]) + float(rr[int(g[1])]) - float(rr[0])
					out.settles = int(out.settles) + 1
					out.settle = maxf(float(out.settle), absf(e))
			t += 1.0 / 30.0
		out.steps = int(out.steps) + L.steps
		out.reacts = int(out.reacts) + L.reacts
		out.circles = int(out.circles) + L.circles
		out.follows = int(out.follows) + L.follows
		out.marks = int(out.marks) + L.marks
		out.answers = int(out.answers) + L.mark_answers
		out.lone = int(out.lone) + L.lone
		out.hands = int(out.hands) + L.lone_hands
		var ends: Array = [[], []]
		for i in 2:   # every mark inside the band (THINKLIFE5: was every queue ending on the spot); marks seen; A-B-A-B
			var m: Dictionary = L.men[i]
			var row: String = "life_%s_%s" % [Life.Marks.DRIFT[m.style][0], m.side]
			var rr: Array = data[row][1]
			var step_m: float = absf(float(rr[-1]) - float(rr[0]))
			out.drift = maxf(float(out.drift), maxf(0.0, absf(float(m.o)) - Life.Marks.MARKS * step_m * 1.05))
			var h: Array = m.hist
			var uniq := {}
			for x in h:
				uniq[x] = 1
			out.seen = mini(int(out.seen), uniq.size())
			out["seen_all"] = str(out.get("seen_all", "")) + "%s%d:%s " % [m.style, d, ",".join(PackedStringArray(uniq.keys().map(func(x): return "far" if int(x) == 99 else str(x))))]
			for j in range(3, h.size()):
				if int(h[j]) == int(h[j - 2]) and int(h[j - 1]) == int(h[j - 3]) and int(h[j]) != int(h[j - 1]):
					out.abab = int(out.abab) + 1
			ends[i] = m.ends
		for a in ends[0]:
			for b in ends[1]:
				out.same_end = int(out.same_end) + int(absf(float(a) - float(b)) < Life.Marks.APART_END - 0.01)
	var T := Life.new()
	T.setup(data, 3, ["out", "press"], ["tired", "tired"], 5)
	T.fill(4.0)
	out.tired = str(T.frame_at(0, 2.0)[0]) == "life_hopt_blue" and str(T.frame_at(1, 2.0)[0]) == "life_stalkt_red"
	return out
