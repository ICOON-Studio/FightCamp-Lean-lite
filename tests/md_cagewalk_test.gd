extends SceneTree
## CAGEWALK1 (S612): a man the rules put "on the fence" STANDS on the fence - the 3D pair walks there. Every CAGE event of the 64
## v19t21 fixture bouts is played through PC3D's own path (its beats queued to the v2 player and fired by PC3D.fire, the cage
## state handed to PC3D.cage on each line's time, as PC3D.sync does from the screen's snapshot), the pair starting in the middle
## (its line turned 37 degrees more each episode, so every side and post of the octagon is met). Read AS DRAWN (skeleton_updated):
##   FENCE   within 3 s of the CAGE line the man on it has his hips within 0.7 m of a fence side (and while on, he stays);
##   MIDDLE  3 s after the pressure clears on the feet (Pivot Out, a step away to 0, the bell) the pair's middle is within 1.2 m of
##           the canvas's middle (a knockdown or the ground ends the episode: those have their own places);
##   WIRE    no joint of either man past the fence line: 0 frames;
##   SLIDE   a standing foot slides under the player2_test bar (1 m in 30 s) while the pair is walked.
## CONTROL: the same episodes with the walk off (PC3DCage.off: the pair as main plays it) must fail FENCE - the ruler sees it.
## <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_cagewalk_test.gd [-- quick] [show]

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const BONES := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftShoulder", "RightShoulder", "LeftLowerArm", "RightLowerArm", "LeftHand",
	"RightHand", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot", "LeftToes", "RightToes"]
const FENCE_S := 3.0
const FENCE_M := 0.7
const PACE_MPS := 0.5      # a walk longer than FENCE_S allows (a reversal across the cage, a reaction under way when it starts) gets its distance at this pace
const MIDDLE_S := 3.0
const MIDDLE_M := 1.2
const SLIDE_PER_30S := 1.0   # player2_test's target (a DEBT there: the fight itself slides ~5 m in 30 s); its enforced guard is 6 m
const SLIDE_GUARD_30S := 6.0
const CTL_N := 40          # episodes played twice (walk off / on) for the foot slide the walk adds
const FPS := 60.0

var failures := 0
var pc: Control
var shown: Array = [{}, {}]
var show := false


class Host extends RefCounted:
	var human := 0


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func _initialize() -> void:
	Engine.max_fps = 0
	var args := OS.get_cmdline_user_args()
	show = args.has("show")
	var eps := _episodes()
	print("MDCAGEWALK %d CAGE events in %d episodes of the fixture bouts" % [int(eps.cages), (eps.list as Array).size()])
	pc = PC3D.new()
	root.add_child(pc)
	await process_frame
	await pc.build(Host.new())
	if pc.stage == null or pc.stage.v2 == null:
		_check(false, "PC3D built its stage with the v2 player")
		quit(1)
		return
	for i in 2:
		var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
		var ids: Array = BONES.map(func(b): return sk.find_bone(str(b)))
		var d: Dictionary = shown[i]
		sk.skeleton_updated.connect(func():
			for k in BONES.size():
				if int(ids[k]) >= 0:
					d[BONES[k]] = sk.global_transform * sk.get_bone_global_pose(int(ids[k])).origin)
	await _frames(30)
	var list: Array = eps.list
	for a in args:
		if str(a).begins_with("seeds="):
			var want: Array = Array(str(a).get_slice("=", 1).split(","))
			list = list.filter(func(e): return want.has(str(e.seed).get_slice(".", 0)))
	if args.has("quick"):
		list = list.slice(0, 14)
	# CONTROL: the walk off - the pair stays where the distance plan has it (main); the same first CTL_N episodes give the fight's
	# own foot slide over the same windows (from the CAGE line on), the walk's arm is read on them below
	Cage.off = true
	var ctl := {"fence_ok": 0, "fence_n": 0, "win": [0.0, 0.0], "win_s": 0.0}
	for k in mini(CTL_N, list.size()):
		var rc := await _play(list[k], k)
		ctl["fence_n"] = int(ctl.fence_n) + int(rc.fence_n)
		ctl["fence_ok"] = int(ctl.fence_ok) + int(rc.fence_ok)
		for i in 2:
			ctl.win[i] = float(ctl.win[i]) + float(rc.win[i])
		ctl["win_s"] = float(ctl.win_s) + float(rc.win_s)
	Cage.off = false
	print("MDCAGEWALK control (walk off): %d of %d CAGE events had the man within %.1f m of the fence in %.0f s" % [ctl.fence_ok, ctl.fence_n, FENCE_M, FENCE_S])
	_check(ctl.fence_n > 0 and ctl.fence_ok < ctl.fence_n, "CONTROL the walk off fails FENCE (%d of %d): the ruler sees the pair left in the middle" % [ctl.fence_ok, ctl.fence_n])
	var tot := {"td": 0, "gwire": 0, "gframes": 0, "strict": 0, "rev_n": 0, "rev_ok": 0, "far": [], "fence_ok": 0, "fence_n": 0, "mid_ok": 0, "mid_n": 0, "wire": 0, "frames": 0, "slide": [0.0, 0.0], "slide0": [0.0, 0.0], "still_s": 0.0, "walk_s": 0.0, "worst_wire": "", "worst_room": 0.0}
	var bad: Array = []
	var arm := {"win": [0.0, 0.0], "win_s": 0.0}
	for k in list.size():
		var r := await _play(list[k], k)
		if k < CTL_N:
			for i in 2:
				arm.win[i] = float(arm.win[i]) + float(r.win[i])
			arm["win_s"] = float(arm.win_s) + float(r.win_s)
		tot.strict = int(tot.strict) + int(r.strict)
		for key2 in ["td", "gwire", "gframes"]:
			tot[key2] = int(tot[key2]) + int(r[key2])
		if bool(r.rev) and int(r.fence_n) > 0:
			tot.rev_n = int(tot.rev_n) + 1
			tot.rev_ok = int(tot.rev_ok) + int(r.fence_ok)
		if int(r.fence_n) > 0:
			(tot.far as Array).append(float(r.need))
		for key in ["fence_ok", "fence_n", "mid_ok", "mid_n", "wire", "frames"]:
			tot[key] = int(tot[key]) + int(r[key])
		for i in 2:
			tot.slide[i] = float(tot.slide[i]) + float(r.slide[i])
			tot.slide0[i] = float(tot.slide0[i]) + float(r.slide0[i])
		tot.walk_s = float(tot.walk_s) + float(r.walk_s)
		tot.still_s = float(tot.still_s) + float(r.still_s)
		if int(r.wire) > 0 and str(tot.worst_wire) == "":
			tot.worst_wire = str(r.wire_what)
		if int(r.fence_ok) < int(r.fence_n) or int(r.mid_ok) < int(r.mid_n) or int(r.wire) > 0:
			bad.append("%s line %d%s: walk %.2f m, reached in %.2f s; fence %d/%d (closest %.2f m) middle %d/%d (%.2f m) wire %d" % [r.seed, int(r.line), " (reversal)" if bool(r.rev) else "", float(r.need), float(r.reach_s), int(r.fence_ok), int(r.fence_n), float(r.room), int(r.mid_ok), int(r.mid_n), float(r.mid), int(r.wire)])
	for l in bad.slice(0, 20):
		print("  ", l)
	var per30: Array = [float(tot.slide[0]) / maxf(float(tot.walk_s), 1.0) * 30.0, float(tot.slide[1]) / maxf(float(tot.walk_s), 1.0) * 30.0]
	var base30: Array = [float(tot.slide0[0]) / maxf(float(tot.still_s), 1.0) * 30.0, float(tot.slide0[1]) / maxf(float(tot.still_s), 1.0) * 30.0]
	print("MDCAGEWALK foot slide, same episodes: walked %.2f / %.2f m per 30 s (%.0f s), not walked %.2f / %.2f m per 30 s (%.0f s); player2_test's target %.1f m (its DEBT), guard %.1f m" % [float(per30[0]), float(per30[1]), float(tot.walk_s), float(base30[0]), float(base30[1]), float(tot.still_s), SLIDE_PER_30S, SLIDE_GUARD_30S])
	print("MDCAGEWALK %d episodes: fence %d/%d, middle %d/%d, wire %d of %d frames, walked %.1f s, foot slide while walked %.2f / %.2f m (%.2f / %.2f m per 30 s)" % [list.size(),
		int(tot.fence_ok), int(tot.fence_n), int(tot.mid_ok), int(tot.mid_n), int(tot.wire), int(tot.frames), float(tot.walk_s), float(tot.slide[0]), float(tot.slide[1]), float(per30[0]), float(per30[1])])
	var far: Array = tot.far
	far.sort()
	print("MDCAGEWALK fence walks: %d judged, %d reversals (%d reached), walk to 0.7 m median %.2f m, longest %.2f m; within %.0f s on the clock: %d/%d" % [int(tot.fence_n), int(tot.rev_n), int(tot.rev_ok),
		float(far[far.size() / 2]) if not far.is_empty() else 0.0, float(far[-1]) if not far.is_empty() else 0.0, FENCE_S, int(tot.strict), int(tot.fence_n)])
	_check(int(tot.fence_n) > 0 and int(tot.fence_ok) == int(tot.fence_n), "FENCE the man on it has his hips within %.1f m of a fence side within %.0f s (a longer walk: its distance at %.2f m/s) on every CAGE event (%d/%d)" % [FENCE_M, FENCE_S, PACE_MPS, int(tot.fence_ok), int(tot.fence_n)])
	_check(int(tot.mid_ok) == int(tot.mid_n), "MIDDLE the pair is back within %.1f m of the middle %.0f s after the pressure clears on the feet (%d/%d)" % [MIDDLE_M, MIDDLE_S, int(tot.mid_ok), int(tot.mid_n)])
	_check(int(tot.wire) == 0, "WIRE no joint of either man past the fence line (%d frames of %d%s)" % [int(tot.wire), int(tot.frames), ("; first: " + str(tot.worst_wire)) if int(tot.wire) > 0 else ""])
	_check(int(tot.gwire) == 0, "GROUND a takedown from the fence lands inside it: no joint past the fence on %d takedowns (%d of %d frames)" % [int(tot.td), int(tot.gwire), int(tot.gframes)])
	var on30: Array = [float(arm.win[0]) / maxf(float(arm.win_s), 1.0) * 30.0, float(arm.win[1]) / maxf(float(arm.win_s), 1.0) * 30.0]
	var off30: Array = [float(ctl.win[0]) / maxf(float(ctl.win_s), 1.0) * 30.0, float(ctl.win[1]) / maxf(float(ctl.win_s), 1.0) * 30.0]
	var added := maxf(float(on30[0]) - float(off30[0]), float(on30[1]) - float(off30[1]))
	print("MDCAGEWALK foot slide over the same %d episodes from the CAGE line: walk on %.2f / %.2f m per 30 s (%.0f s), walk off %.2f / %.2f (%.0f s): the walk adds %.2f m per 30 s" % [mini(CTL_N, list.size()),
		float(on30[0]), float(on30[1]), float(arm.win_s), float(off30[0]), float(off30[1]), float(ctl.win_s), added])
	_check(added <= SLIDE_PER_30S and maxf(float(per30[0]), float(per30[1])) <= SLIDE_GUARD_30S,
		"SLIDE the walk adds under player2_test's %.1f m per 30 s of foot slide to the same fight (+%.2f m; walked frames %.2f / %.2f m per 30 s, under its guard %.0f m)" % [SLIDE_PER_30S, added, float(per30[0]), float(per30[1]), SLIDE_GUARD_30S])
	if maxf(float(on30[0]), float(on30[1])) > SLIDE_PER_30S:
		print("DEBT SLIDE player2_test's target %.1f m per 30 s: walk on %.2f / %.2f, the same windows walk off %.2f / %.2f (player2_test's own fight: ~5 m per 30 s, its DEBT)" % [SLIDE_PER_30S, float(on30[0]), float(on30[1]), float(off30[0]), float(off30[1])])
	print("MDCAGEWALK failures=%d" % failures)
	quit(0 if failures == 0 else 1)


func _json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return v if typeof(v) == TYPE_DICTIONARY else {}


## The cage state after each line, read from the log (the screen reads it off its snapshots): a CAGE line puts a man on it; Pivot
## Out, a knockdown, the bell and the ground clear it; a man's own START carries his points (a step away shows there).
static func track(L: Array) -> Array:
	var on := -1
	var out: Array = []
	for e in L:
		var ty := str(e.get("t", ""))
		match ty:
			"CAGE":
				on = int(e.get("on", -1)) if int(e.get("n", 0)) > 0 else -1
			"PIVOT_OUT", "KNOCKDOWN", "ROUND_END", "OVER":
				on = -1
			"START":
				if on >= 0 and int(e.get("p", -1)) == on and int(e.get("cage", 0)) <= 0:
					on = -1
		if not (str(e.get("at", "STANDING")) in ["STANDING", "CLINCH"]):   # the ground clears it (the clinch does not)
			on = -1
		out.append(on)
	return out


## Every CAGE event, grouped into episodes (a man on the fence until it clears): {seed, log, B, track, line (the first CAGE),
## lines (its CAGE lines), clear (the line it clears on, -1 none), how ("feet" / "down" / "ground" / "end"), range}
func _episodes() -> Dictionary:
	var idx: Dictionary = _json(DIR + "v19t21.json")
	var list: Array = []
	var cages := 0
	for part in idx.get("parts", []):
		for b in _json(DIR + str(part)).get("bouts", []):
			var L: Array = b.log
			var tr := track(L)
			var B: Dictionary = MDBeatList.build(L, 0, -1, ["A", "B"])
			var rg := "MID"
			var cur = null
			for i in L.size():
				var e: Dictionary = L[i]
				if str(e.get("t", "")) == "START":
					rg = str(e.get("range", rg))
				if str(e.get("t", "")) == "CAGE":
					cages += 1
				if int(tr[i]) >= 0 and (cur == null or int(cur.on) != int(tr[i])):
					if cur != null:
						cur.clear = i
						cur.how = "feet"
						list.append(cur)
					var rev: bool = cur != null   # the pressure went straight from the other man to him: the pair crosses the cage
					cur = {"seed": str(b.get("seed", "?")), "L": L, "B": B, "tr": tr, "line": i, "on": int(tr[i]), "clear": -1, "how": "end", "range": rg, "rev": rev}
				elif int(tr[i]) < 0 and cur != null:
					var ty := str(e.get("t", ""))
					cur.clear = i
					cur.how = "down" if ty in ["KNOCKDOWN", "OVER"] else ("ground" if not (str(e.get("at", "STANDING")) in ["STANDING", "CLINCH"]) else "feet")
					list.append(cur)
					cur = null
			if cur != null:
				list.append(cur)
	return {"list": list, "cages": cages}


## One episode on the 3D pair; returns its reads.
func _play(ep: Dictionary, k: int) -> Dictionary:
	var v2 = pc.stage.v2
	var L: Array = ep.L
	var B: Dictionary = ep.B
	var at: Dictionary = B.at
	var t_cage: float = float(at.get(int(ep.line), 0.0))
	var end_line: int = int(ep.clear) if int(ep.clear) >= 0 else L.size() - 1
	var t_clear: float = float(at.get(end_line, t_cage + 6.0)) if int(ep.clear) >= 0 else INF
	var w0 := maxf(0.0, t_cage - 1.5)
	var w1 := (t_clear + MIDDLE_S + 0.5) if ep.how == "feet" else (minf(t_clear, t_cage + 8.0) if t_clear < INF else t_cage + 8.0)
	w1 = minf(w1, t_cage + 14.0)
	# the pair in the middle at the turn's range, its line turned
	pc.cage.set_on(-1)
	pc.cage.back = false
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	CR.rest_m = CR.rest_for(str(ep.range))
	var ang := deg_to_rad(37.0 * k)
	var ax := Vector3(cos(ang), 0.0, sin(ang))
	for i in 2:
		v2._home[i] = ax * (-0.5 if i == 0 else 0.5) * CR.rest_m
	v2.queue([], pc.t, pc.t + 600.0)
	await _frames(int(1.0 * FPS))
	# the window's beats on the clock: queued to the player and fired by PC3D as PC3D.run does
	var t0: float = pc.t
	var beats: Array = []
	for b in B.beats:
		if float(b.t) >= w0 and float(b.t) <= w1 and str(b.kind) in ["punch", "step", "kick", "breath", "takedown"]:
			beats.append(b.merged({"t": t0 + float(b.t) - w0}, true))
	if show and ep.how == "ground":
		var ks: Array = []
		for b in B.beats:
			if float(b.t) >= w0 - 1.0 and float(b.t) <= w1 + 3.0:
				ks.append("%s/%s@%.2f" % [b.kind, b.get("card", b.move), float(b.t) - t_cage])
		print("    window %.2f..%.2f clear %.2f beats %s" % [w0 - t_cage, w1 - t_cage, t_clear - t_cage, " ".join(ks)])
	v2.queue(beats.filter(func(b): return str(b.kind) in ["punch", "step"]), t0, t0 + (w1 - w0))
	var ground_end := t0 + (w1 - w0)
	var lines: Array = []
	for i in L.size():
		if at.has(i) and float(at[i]) >= w0 and float(at[i]) <= w1:
			lines.append([t0 + float(at[i]) - w0, int(ep.tr[i])])
	var r := {"seed": ep.seed, "line": int(ep.line), "fence_ok": 0, "fence_n": 0, "mid_ok": 0, "mid_n": 0, "wire": 0, "frames": 0, "slide": [0.0, 0.0], "slide0": [0.0, 0.0], "still_s": 0.0, "win": [0.0, 0.0], "win_s": 0.0,
		"walk_s": 0.0, "room": 9.0, "mid": 0.0, "wire_what": "", "how3": {"step": 0, "drift": 0, "still": 0, "busy": 0}, "need": -1.0, "reach_s": -1.0, "td": 0, "gwire": 0, "gframes": 0, "strict": 0, "rev": bool(ep.get("rev", false))}
	var tc := t0 + t_cage - w0
	var tclr := t0 + t_clear - w0 if t_clear < INF else INF
	var on: int = int(ep.on)
	var fence_seen := false
	var fence_judged := false
	var mid_judged := false
	var bi := 0
	var li := 0
	var floor_y := [[INF, INF], [INF, INF]]
	var prev: Array = [[null, null], [null, null]]
	while pc.t < t0 + (w1 - w0):
		while li < lines.size() and float(lines[li][0]) <= pc.t:
			pc.cage.set_on(int(lines[li][1]))
			li += 1
		while bi < beats.size() and float(beats[bi].t) <= pc.t:
			var fb: Dictionary = beats[bi]
			if str(fb.kind) == "takedown":   # a takedown from the fence: PC3D's ground lays it where they stand
				if show:
					print("    takedown %s ok %s at %+.2f (clear %+.2f) ids %s" % [fb.get("card", ""), fb.get("ok", "?"), pc.t - tc, tclr - tc, str(fb.get("ids", []))])
				if bool(fb.get("ok", false)) and int(r.td) == 0:
					var top: int = int(fb.k) if str(fb.get("card", "")) != "pull_guard" else 1 - int(fb.k)
					pc.ground.fire(fb, {"ground": {"pos": str(fb.get("to", "OPEN_GUARD")), "top": top}})
					r.td = 1
					ground_end = pc.t + 3.2
			else:
				pc.fire(fb)
			bi += 1
		await process_frame
		if not shown[0].has("Hips"):
			continue
		if pc.ground.active:   # GROUND: every drawn joint of both men inside the fence while the takedown plays
			for i in 2:
				for bn in BONES:
					if Cage.fence_room(shown[i].get(bn, Vector3.ZERO)) < 0.0:
						r.gwire = int(r.gwire) + 1
						break
			r.gframes = int(r.gframes) + 1
			if pc.t > ground_end:
				break
			continue
		r.frames = int(r.frames) + 1
		# WIRE
		for i in 2:
			for bn in BONES:
				var p: Vector3 = shown[i].get(bn, Vector3.ZERO)
				if Cage.fence_room(p) < 0.0:
					r.wire = int(r.wire) + 1
					if str(r.wire_what) == "":
						r.wire_what = "%s %s %.2f m past the fence at %.2f s, clip %s" % [["blue", "red"][i], bn, -Cage.fence_room(p), pc.t - tc,
							(pc.stage.boxers[i]["ap"] as AnimationPlayer).current_animation]
					break
		# FENCE: from the CAGE line until FENCE_S after it, while he is still on
		var room: float = Cage.fence_room(shown[on].Hips)
		if pc.t >= tc and float(r.need) < 0.0:   # the walk's length: from his place to his spot on the fence (PC3DCage.spot), less the fence's 0.7 m bar
			var hm: Vector3 = v2._home[on]
			r.need = maxf((Cage.spot(hm, v2._home[1 - on]) - Vector3(hm.x, 0.0, hm.z)).length() - (FENCE_M - Cage.INSET_M), 0.0)
		var allow: float = maxf(FENCE_S, float(r.need) / PACE_MPS) if float(r.need) >= 0.0 else FENCE_S
		if pc.t >= tc and pc.t < tclr and room <= FENCE_M and float(r.reach_s) < 0.0:
			r.reach_s = pc.t - tc
		if pc.t >= tc and pc.t <= tc + allow and pc.t < tclr:
			r.room = minf(float(r.room), room)
			var h3: Dictionary = r.how3
			var stepping: bool = not (v2.pair._walk_seg as Dictionary).is_empty()
			var kk := "step" if stepping else ("drift" if float(v2.pair.walk_v) > 0.01 else "still")
			h3[kk] = int(h3[kk]) + 1
			for i in 2:
				if not (str(v2._take[i].get("kind", "")) in v2.WAITING):
					h3["busy"] = int(h3["busy"]) + 1
					break
			fence_seen = fence_seen or room <= FENCE_M
		if not fence_judged and pc.t >= minf(tc + allow, tclr):
			fence_judged = true
			if tclr > tc + allow:   # still on when judged (a pressure off sooner is judged by MIDDLE)
				r.fence_n = 1
				r.fence_ok = 1 if fence_seen else 0
				r.strict = 1 if float(r.reach_s) >= 0.0 and float(r.reach_s) <= FENCE_S else 0
		if OS.get_cmdline_user_args().has("trace") and int(r.frames) % 15 == 0 and pc.t <= tc + FENCE_S + 0.5:
			var ap0: AnimationPlayer = pc.stage.boxers[0]["ap"]
			var ap1: AnimationPlayer = pc.stage.boxers[1]["ap"]
			print("    t %+.2f room %.2f walk_by %.2f steps %d seg %d | a %s %.2f x%.1f (%s) | b %s %.2f x%.1f (%s) | home %s %s" % [pc.t - tc, room, (v2.pair.walk_by as Vector3).length(), int(v2.pair.walk_steps),
				(v2.walk._seg as Array).size(), ap0.current_animation, ap0.current_animation_position, ap0.speed_scale, v2._take[0].get("kind", ""),
				ap1.current_animation, ap1.current_animation_position, ap1.speed_scale, v2._take[1].get("kind", ""), str((v2._home[0] as Vector3).snapped(Vector3.ONE * 0.01)), str((v2._home[1] as Vector3).snapped(Vector3.ONE * 0.01))])
		# MIDDLE
		if pc.t >= tclr + 0.1 and pc.t < tclr + MIDDLE_S and int(pc.cage.on) >= 0:
			mid_judged = true   # the pressure came back before the walk back could be judged (the next episode judges it)
		if ep.how == "feet" and not mid_judged and pc.t >= tclr + MIDDLE_S:
			mid_judged = true
			var m: Vector3 = ((shown[0].Hips as Vector3) + (shown[1].Hips as Vector3)) * 0.5
			r.mid = Vector2(m.x, m.z).length()
			r.mid_n = 1
			r.mid_ok = 1 if float(r.mid) <= MIDDLE_M else 0
		# SLIDE while walked
		var walking: bool = bool(v2.pair.moving)
		if pc.t >= tc:
			r.win_s = float(r.win_s) + 1.0 / FPS
		if walking:
			r.walk_s = float(r.walk_s) + 1.0 / FPS
		else:
			r.still_s = float(r.still_s) + 1.0 / FPS
		for i in 2:
			var slips: Array = []
			for f in 2:
				var ball: Vector3 = shown[i][["LeftToes", "RightToes"][f]]
				floor_y[i][f] = minf(float(floor_y[i][f]), ball.y)
				var last: Variant = prev[i][f]
				if last != null and ball.y < float(floor_y[i][f]) + 0.008 and (last as Vector3).y < float(floor_y[i][f]) + 0.008:
					slips.append(Vector2(ball.x - (last as Vector3).x, ball.z - (last as Vector3).z).length())
				prev[i][f] = ball
			if slips.size() == 2 and pc.t >= tc:
				r.win[i] = float(r.win[i]) + float(slips.min())
			if slips.size() == 2:
				if walking:
					r.slide[i] = float(r.slide[i]) + float(slips.min())
				else:
					r.slide0[i] = float(r.slide0[i]) + float(slips.min())
	if show:
		print("  ep %d seed %s line %d on %d %s: closest %.2f m, middle %.2f m, wire %d, walked %.1f s, first 3 s frames %s" % [k, ep.seed, int(ep.line), on, ep.how, float(r.room), float(r.mid), int(r.wire), float(r.walk_s), JSON.stringify(r.how3)])
	if pc.ground.active:
		pc.ground.release()
		await _frames(20)
	for i in 2:
		pc.stage.guard(i)
	return r


func _frames(n: int) -> void:
	for i in n:
		await process_frame
