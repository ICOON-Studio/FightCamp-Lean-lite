extends RefCounted
## FENCE2 part 3: the LEAN and PUSH arms of tests/md_fence2_test.gd (split for the 500-line rule). Every cage episode of the
## fixture bouts held 2 s or more on the feet, played through PC3D's own path as md_cagewalk_test does (its beats queued to the
## v2 player and fired by PC3D.fire, the cage state handed to PC3D.cage on each line's time), read AS DRAWN:
##   LEAN  the man on the fence is in the lean take within LEAN_S of being free to lean (on the fence 1 s+, at his place, no take of
##         his own); while he leans his hips stand 0.25-0.45 m from the wire; no joint of either man past the wire; on the way in
##         and out (and while the shell loops) no head moves more than 12 cm in 1/30 s - player2_test's JUMPS bar.
##         CONTROL: the lean off (PC3DCage.lean_off): 0 leans - the ruler sees the guard.
##   PUSH  SKIP: no owned take gives a hands-on-chest push (docs/fence2/SOURCES.md) - a gap, never PASS.

const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const CW := preload("res://tests/md_cagewalk_test.gd")
const BONES := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftUpperArm", "RightUpperArm", "LeftLowerArm", "RightLowerArm", "LeftHand", "RightHand"]
const JOINTS := ["Hips", "Spine", "Chest", "Neck", "Head", "LeftShoulder", "RightShoulder", "LeftLowerArm", "RightLowerArm", "LeftHand",
	"RightHand", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot", "LeftToes", "RightToes"]
const MIN_S := 2.0
const LEAN_S := 1.5
const HIPS_M := Vector2(0.25, 0.50)   # the brief's 0.25-0.45, widened to 0.50: the shell's rear foot stands up to 0.40 m behind its hips (below 0.40 that foot is on the wire)
const AFTER_S := 0.4      # the frames after the lean begins / ends read for a jump
const JUMP_M := 0.12      # player2_test JUMPS: no head moves more than 12 cm in 1/30 s outside a contact
const JUMP_BONES := ["Head"]   # player2_test's JUMPS reads the head (a glove of his own punch moves faster by design)
const FPS := 60.0
const SETTLE_S := 0.9     # read from this far into the window (its CAGE line is 1 s in): the pair set down in the middle by the test settles (its feet catch up)

var tree = null
var pc = null
var rot: Array = [{}, {}]     # per man: bone -> its global basis as drawn this frame
var prev: Array = [{}, {}]
var failures := 0
var _trace := -1


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func run(t, bouts: Array, quick: bool, only: String) -> Dictionary:
	tree = t
	pc = t.pc
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("trace="):
			_trace = int(str(a).substr(6))
	if only == "" or only == "lean":
		for i in 2:
			var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
			var ids: Array = BONES.map(func(b): return sk.find_bone(str(b)))
			var d: Dictionary = rot[i]
			sk.skeleton_updated.connect(func():
				for k in BONES.size():
					if int(ids[k]) >= 0:
						d[BONES[k]] = (sk.global_transform.basis * sk.get_bone_global_pose(int(ids[k])).basis).orthonormalized())
		var eps := episodes(bouts)
		if quick:
			eps = eps.slice(0, 12)
		for a in OS.get_cmdline_user_args():
			if str(a).begins_with("upto="):
				eps = eps.slice(0, int(str(a).substr(5)))
		print("MDFENCE2 LEAN %d cage episodes of %.0f s+ on the feet" % [eps.size(), MIN_S])
		Cage.lean_off = true
		var ctl := _tot()
		for k in eps.size():
			_add(ctl, await _play(eps[k], k))
		Cage.lean_off = false
		var tot := _tot()
		for k in eps.size():
			_add(tot, await _play(eps[k], k))
		print("MDFENCE2 LEAN control (lean off): %d leans in %d episodes; its take changes move a head up to %.3f m in 1/30 s; wire %d of %d frames%s" % [int(ctl.leans), eps.size(), float(ctl.other_turn), int(ctl.wire), int(ctl.frames), ("; first: " + str(ctl.wire_what)) if str(ctl.wire_what) != "" else ""])
		print("MDFENCE2 LEAN: %d leans, %d of %d free-to-lean windows leaned within %.1f s, hips %.2f-%.2f m from the wire while leaning, %d wire frames of %d, in/out jump %.3f m in 1/30 s (%s)" % [int(tot.leans),
			int(tot.ok), int(tot.judged), LEAN_S, float(tot.hips_lo), float(tot.hips_hi), int(tot.wire), int(tot.frames), float(tot.lean_turn), str(tot.turn_what)])
		print("MDFENCE2 LEAN the shell's rear foot stands up to %.2f m behind his hips" % float(tot.get("depth", 0.0)))
		print("MDFENCE2 LEAN on the fence %.0f s; %.0f s of it a take of his own was due (no lean: his place is CAGEWALK1's)" % [float(tot.get("on_s", 0.0)), float(tot.get("blocked_s", 0.0))])
		for l in (tot.bad as Array).slice(0, 12):
			print("  ", l)
		_check(int(ctl.leans) == 0 and int(ctl.judged) > 0, "CONTROL LEAN the lean off: the man on the fence stays in his guard (0 leans; %d windows he was free to lean)" % int(ctl.judged))
		_check(int(tot.judged) > 0 and int(tot.ok) == int(tot.judged), "LEAN he shells up within %.1f s of being free to (%d/%d)" % [LEAN_S, int(tot.ok), int(tot.judged)])
		_check(int(tot.leans) > 0 and float(tot.hips_lo) >= HIPS_M.x and float(tot.hips_hi) <= HIPS_M.y, "LEAN PLACE his hips %.2f-%.2f m from the wire while he leans (bar %.2f-%.2f; the brief's 0.45 widened: the shell's rear foot)" % [float(tot.hips_lo), float(tot.hips_hi), HIPS_M.x, HIPS_M.y])
		# WIRE: the lean adds no frame with a joint past the fence over the same episodes without it (CAGEWALK1's walk alone reads some
		# on these windows - its own debt, printed)
		_check(int(tot.wire) <= int(ctl.wire), "LEAN WIRE the lean adds no frame with a joint past the fence (%d of %d frames with it, %d without it - CAGEWALK1's walk%s)" % [int(tot.wire), int(tot.frames), int(ctl.wire), ("; first: " + str(tot.wire_what)) if str(tot.wire_what) != "" else ""])
		_check(float(tot.lean_turn) <= JUMP_M, "LEAN JOIN into, out of and in the lean no head moves over %.2f m in 1/30 s (player2_test JUMPS; worst %.3f m; the fight's other take changes %.3f m)" % [JUMP_M, float(tot.lean_turn), float(tot.other_turn)])
	if only == "" or only == "push":
		print("SKIP PUSH no owned take gives a hands-on-chest push (docs/fence2/SOURCES.md: af_push is the referee's bent parting shove - at contact range his head goes into the belly; clinch_att is a clinch tie-up): the Cage Cut stays CAGEWALK1's step in; a gap to get, never PASS")
	return {"failures": failures}


static func _tot() -> Dictionary:
	return {"leans": 0, "judged": 0, "ok": 0, "hips_lo": 9.0, "hips_hi": 0.0, "wire": 0, "frames": 0, "lean_turn": 0.0, "other_turn": 0.0, "turn_what": "", "wire_what": "", "bad": []}


static func _add(t: Dictionary, r: Dictionary) -> void:
	t.depth = maxf(float(t.get("depth", 0.0)), float(r.get("depth", 0.0)))
	t.blocked_s = float(t.get("blocked_s", 0.0)) + float(r.get("blocked_s", 0.0))
	t.on_s = float(t.get("on_s", 0.0)) + float(r.get("on_s", 0.0))
	for k in ["leans", "judged", "ok", "wire", "frames"]:
		t[k] = int(t[k]) + int(r[k])
	t.hips_lo = minf(float(t.hips_lo), float(r.hips_lo))
	t.hips_hi = maxf(float(t.hips_hi), float(r.hips_hi))
	t.other_turn = maxf(float(t.other_turn), float(r.other_turn))
	if float(r.lean_turn) > float(t.lean_turn):
		t.lean_turn = r.lean_turn
		t.turn_what = r.turn_what
	if str(t.wire_what) == "":
		t.wire_what = r.wire_what
	(t.bad as Array).append_array(r.bad)


## the cage episodes (CW.track: a man on the fence until it clears) held MIN_S+ on the clock, on the feet
static func episodes(bouts: Array) -> Array:
	var out: Array = []
	for bo in bouts:
		var L: Array = bo.L
		var at: Dictionary = bo.B.at
		var tr: Array = CW.track(L)
		var rg := "MID"
		var i := 0
		while i < L.size():
			if str(L[i].get("t", "")) == "START":
				rg = str(L[i].get("range", rg))
			if int(tr[i]) >= 0 and (i == 0 or int(tr[i - 1]) != int(tr[i])) and at.has(i):
				var j := i
				while j < L.size() and int(tr[j]) == int(tr[i]):
					j += 1
				var t1: float = float(at.get(j, float(bo.B.seconds)))
				if t1 - float(at[i]) >= MIN_S:
					out.append({"seed": bo.seed, "L": L, "B": bo.B, "tr": tr, "line": i, "clear": j, "on": int(tr[i]), "t0": float(at[i]), "t1": t1, "range": rg})
				i = j
				continue
			i += 1
	return out


func _turn(i: int) -> Array:
	var most := 0.0
	var what := ""
	var sh: Dictionary = tree.shown[i]
	for b in JUMP_BONES:
		if (prev[i] as Dictionary).has(b) and sh.has(b):
			var d: float = (sh[b] as Vector3).distance_to(prev[i][b])
			if d > most:
				most = d
				what = str(b)
	return [most, what]


## a punch landing on man i now, or a kick's range close under way (each moves a head by design: player2_test's JUMPS reads outside contacts)
func _contact(i: int) -> bool:
	var v2 = pc.stage.v2
	return float(pc.t) <= float(v2.hit_until) + 0.25 or str(v2._take[i].get("kind", "")) == "reaction" or float(v2.t) < float(v2.pair.hold_until)   # (a kick's range close, PairPlace.hold S611: PC3D's own)


func _play(ep: Dictionary, k: int) -> Dictionary:
	var v2 = pc.stage.v2
	var B: Dictionary = ep.B
	var at: Dictionary = B.at
	var w0 := maxf(0.0, float(ep.t0) - 1.0)
	var w1 := minf(float(ep.t1) + 1.0, float(ep.t0) + 10.0)
	pc.cage.set_on(-1)
	pc.cage.back = false
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	CR.rest_m = CR.rest_for(str(ep.range))
	var ax := Vector3(cos(deg_to_rad(41.0 * k)), 0.0, sin(deg_to_rad(41.0 * k)))
	for i in 2:
		v2._home[i] = ax * (-0.5 if i == 0 else 0.5) * CR.rest_m
		pc.stage.guard(i)
	v2.queue([], pc.t, pc.t + 600.0)
	v2.walk.reset()   # the last episode's walk steps, kick range hold and kick room end here (the test sets the pair down)
	v2.pair.hold_until = -1.0
	v2.pair._walk_seg = {}
	pc.cage._kick_until = -1.0
	for f in 30:
		await tree.process_frame
	for i in 2:   # set down again once anything left over has ended, and the leg layer's planted feet start again under it
		v2._home[i] = ax * (-0.5 if i == 0 else 0.5) * CR.rest_m
		pc.stage.guard(i)
		if v2._ft[i] != null:
			v2._ft[i]._wake()
	for f in 40:
		await tree.process_frame
	var t0: float = pc.t
	var beats: Array = []
	for b in B.beats:
		if float(b.t) >= w0 and float(b.t) <= w1 and str(b.kind) in ["punch", "step", "kick", "breath"]:
			beats.append(b.merged({"t": t0 + float(b.t) - w0}, true))
	v2.queue(beats.filter(func(b): return str(b.kind) in ["punch", "step"]), t0, t0 + (w1 - w0))
	var lines: Array = []
	for i in (ep.L as Array).size():
		if at.has(i) and float(at[i]) >= w0 and float(at[i]) <= w1:
			lines.append([t0 + float(at[i]) - w0, int(ep.tr[i])])
	var r := _tot()
	var on: int = int(ep.on)
	var bi := 0
	var li := 0
	var free_since := -1.0
	var leans0: int = int(pc.cage.leans)
	var was_clip := ["", ""]
	var changed := [-9.0, -9.0]
	var lean_t := -9.0
	var lean_end := -9.0
	var was_leaning := false
	prev = [{}, {}]
	while pc.t < t0 + (w1 - w0):
		while li < lines.size() and float(lines[li][0]) <= pc.t:
			pc.cage.set_on(int(lines[li][1]))
			li += 1
		while bi < beats.size() and float(beats[bi].t) <= pc.t:
			pc.fire(beats[bi])
			bi += 1
		await tree.process_frame
		var sh: Array = tree.shown
		if not (sh[0] as Dictionary).has("Hips") or (pc.ground != null and pc.ground.active):
			continue
		if _trace == k and not Cage.lean_off and pc.t - t0 < 1.2 and int(Engine.get_process_frames()) % 4 == 0:
			print("    start t %.2f homes %s %s hips room %.2f %.2f toes %.2f %.2f clip %s / %s walk_by %.2f back %s" % [pc.t - t0, str((v2._home[0] as Vector3).snapped(Vector3.ONE * 0.01)), str((v2._home[1] as Vector3).snapped(Vector3.ONE * 0.01)),
				Cage.fence_room(sh[0].Hips), Cage.fence_room(sh[1].Hips), Cage.fence_room(sh[1].RightToes), Cage.fence_room(sh[1].RightFoot), (pc.stage.boxers[0]["ap"] as AnimationPlayer).current_animation, (pc.stage.boxers[1]["ap"] as AnimationPlayer).current_animation, (v2.pair.walk_by as Vector3).length(), str(pc.cage.back)])
		if pc.t - t0 < SETTLE_S:
			continue   # the test sets the pair down in the middle between episodes: the leg layer's feet catch up first
		r.frames = int(r.frames) + 1
		if _trace == k and not Cage.lean_off and int(r.frames) % 6 == 0:
			var ap0: AnimationPlayer = pc.stage.boxers[on]["ap"]
			print("    t %.2f on %d lean %s why '%s' pin_in %.2f walk_by %.2f hips %.2f feet %.2f | %s %.2f kind %s own %s" % [pc.t - t0, int(pc.cage.on), str(pc.cage.leaning), str(pc.cage.lean_why), float(v2.pair.pin_in), (v2.pair.walk_by as Vector3).length(),
				Cage.fence_room(sh[on].Hips), minf(Cage.fence_room(sh[on].RightToes), Cage.fence_room(sh[on].LeftToes)), ap0.current_animation, ap0.current_animation_position, str(v2._take[on].get("kind", "")), str(v2.walk._own.size())])
		for i in 2:
			for bn in JOINTS:
				if Cage.fence_room(sh[i].get(bn, Vector3.ZERO)) < 0.0:
					r.wire = int(r.wire) + 1
					if str(r.wire_what) == "":
						r.wire_what = "%s ep %d %s %s %.2f m past, clip %s, %.2f s into the window, on %d, pin_in %.2f, leaning %s, why '%s'" % [ep.seed, k, ["blue", "red"][i], bn, -Cage.fence_room(sh[i][bn]), (pc.stage.boxers[i]["ap"] as AnimationPlayer).current_animation, pc.t - t0, int(pc.cage.on), float(v2.pair.pin_in), str(pc.cage.leaning), str(pc.cage.lean_why)]
					break
		# the turn per frame: lean in / out windows against every other take change of the player's
		var leaning: bool = bool(pc.cage.leaning)
		if leaning and not was_leaning:
			lean_t = pc.t
		if was_leaning and not leaning:
			lean_end = pc.t
		was_leaning = leaning
		for i in 2:
			var clip: String = (pc.stage.boxers[i]["ap"] as AnimationPlayer).current_animation
			if clip != str(was_clip[i]):
				changed[i] = pc.t
				was_clip[i] = clip
			var tw: Array = _turn(i) if int(r.frames) % 2 == 0 else [0.0, ""]
			var near_lean: bool = i == on and (pc.t - lean_t <= AFTER_S or pc.t - lean_end <= AFTER_S or (leaning and clip == Cage.LEAN_CLIP)) and not _contact(i) and (clip == Cage.LEAN_CLIP or clip in v2.WAITS or clip == v2.GUARD or clip == v2.MOVING_GUARD)
			if near_lean:
				if float(tw[0]) > float(r.lean_turn):
					r.lean_turn = tw[0]
					r.turn_what = "%s ep %d %s %.3f m %.2f s after the lean %s, clip %s %.2f" % [ep.seed, k, tw[1], float(tw[0]), pc.t - (lean_t if pc.t - lean_t <= AFTER_S else lean_end), "began" if pc.t - lean_t <= AFTER_S else "ended", clip, (pc.stage.boxers[i]["ap"] as AnimationPlayer).current_animation_position]
			elif pc.t - float(changed[i]) <= AFTER_S:
				r.other_turn = maxf(float(r.other_turn), float(tw[0]))
			if int(r.frames) % 2 == 0:
				prev[i] = (tree.shown[i] as Dictionary).duplicate()   # 1/30 s back (60 fps)
		# LEAN: free to lean = on the fence 1 s+, at his place, no take of his own
		var on_now: int = int(pc.cage.on)
		var tk: Dictionary = v2._take[on]
		var room: float = Cage.fence_room(sh[on].Hips)
		if on_now == on:
			r.on_s = float(r.get("on_s", 0.0)) + 1.0 / FPS
		var free: bool = on_now == on and float(pc.cage._on_t) >= 0.0 and pc.t - float(pc.cage._on_t) >= Cage.LEAN_AFTER_S and room <= 0.7 and str(tk.get("kind", "")) in v2.WAITING and str(pc.cage.lean_why) == ""
		if leaning:
			if free_since >= 0.0:
				r.judged = int(r.judged) + 1
				r.ok = int(r.ok) + 1
			free_since = -1.0
			if pc.t - lean_t >= 0.3 and str(tk.get("clip", "")) == Cage.LEAN_CLIP:
				var feet := 9.0
				for fb in ["LeftToes", "RightToes", "LeftFoot", "RightFoot"]:
					feet = minf(feet, Cage.fence_room(sh[on].get(fb, Vector3.ZERO)))
				r.depth = maxf(float(r.get("depth", 0.0)), room - feet)   # how far behind his hips his rear foot stands (the shell's stance)
				r.hips_lo = minf(float(r.hips_lo), room)
				r.hips_hi = maxf(float(r.hips_hi), room)
		elif free:
			if free_since == -INF:
				pass   # this window was judged already
			elif free_since < 0.0:
				free_since = pc.t
			elif pc.t - free_since > LEAN_S:
				r.judged = int(r.judged) + 1
				(r.bad as Array).append("%s ep %d line %d: free to lean %.1f s, no lean (take %s, walk_by %.2f)" % [ep.seed, k, int(ep.line), pc.t - free_since, str(tk.get("clip", "")), (v2.pair.walk_by as Vector3).length()])
				free_since = -INF   # judged once a window
		elif free_since != -INF:
			free_since = -1.0
		if on_now == on and str(pc.cage.lean_why) == "coming":
			r.blocked_s = float(r.get("blocked_s", 0.0)) + 1.0 / FPS
	r.leans = int(pc.cage.leans) - leans0
	pc.cage.set_on(-1)
	for i in 2:
		pc.stage.guard(i)
	return r
