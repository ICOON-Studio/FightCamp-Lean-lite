extends "res://tools/pics2d_anim_more.gd"
## KDPIC1 (S585, ops/research/TASK_KDPIC1.md; rule F of ops/research/CORE_SCOPE_S584.md): the KNOCKDOWN in pictures.
##   <col>_<punch>_ko_r2 / _r1 (range=2 / 1): the landed punch's knockdown (as pics2d_anim_more._punch_ko_run) at Mid / Close.
##        The puncher stands in by RANGE_M (as the landed range run) and glides back from the punch's spot to his range spot
##        after the contact exactly as that run does (GLIDE2: pics2d_anim._glide_w); the fall is fitted in the ropes (KoRoom).
##   <col>_getup[_r2|_r1] (range=3 / 2 / 1): <col> = the man who GETS UP. The knockdown of GETUP_REF played to its last
##        picture (its first picture IS that run's last), then the game's beat-the-count take (KnockdownCount RISE_FROM /
##        RISE_TO, GETUP_CLIP) joined from the floor: he rolls over (the fall's turn unwinds), takes a knee, rises (his body
##        carried from where he lay to his own spot) and is handed to his guard. The other man in his guard on his spot -
##        at Mid / Close the OTHER man is the one stood in (the pair of <other>_<punch>_ko_rN).
##   probe_rise=1: the four countdown takes as strips, to watch before choosing (KDPIC1 step 2).
## Pictures are twice as wide (the knockdown runs' own size). layers=1: a part mask beside every picture.
## pics2d_anim_more.gd is at the 500-line rule, so this is its own file.
##   same command as pics2d_anim.gd with --script res://tools/pics2d_down.gd -- <out> art=toon set=m south=blue layers=1 range=<n> [only=a,b]

const KC := preload("res://scripts/fight3d/KnockdownCount.gd")
const HEAD_KO := ["cross", "lead_hook", "rear_hook", "rear_uppercut"]   # the overhand plays the rear hook's pictures (anim_web --alias)
const GETUP_REF := "cross"
## S585 probe (docs/KDPIC1_RESULT.md): v2 rolls to his knees, takes a knee and stands into a guard - a boxer beating the
## count; v1 rises through a crouch on his side, v3 sits up, mc_knockout_count is v1's motion.
const GETUP_CLIP := "pro_knockout_countdown_v2"
const GETUP_FROM := 23.0   # lying, a breath before its rise (RISE_FROM 24.0)
const GETUP_ROLL := [23.2, 24.9]   # rolls to his knees: the fall's turn unwinds
const GETUP_RISE := [26.5, 28.5]   # from the knee to his feet: carried from where he lay to his spot
const GETUP_G := [0.0, 0.35, 0.8, 1.3, 1.8, 2.4, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.05, 6.5]   # s after the knockdown's last picture
const PUNCHER_HOME_G := [0.4, 2.4]   # at Long: the puncher from the punch's spot back to his Long spot over these
var gw_override := Callable()


func _run() -> void:
	ko_clip = _arg("ko_take", KO_CLIP)
	RANGE_AT = int(_arg("range", "0"))
	if _arg("mask", "on") != "off":
		mask = Mask.new(root, stage, cam, sv)
	if _arg("probe_rise", "0") == "1":
		await _probe_rise()
		_finish()
		return
	var sfx: String = {2: "_r2", 1: "_r1"}.get(RANGE_AT, "")
	for who in 2:
		var col: String = ["red", "blue"][who]
		for fam in HEAD_KO:
			var name := "%s_%s_ko%s" % [col, fam, sfx]
			if sfx != "" and FAMILIES.has(fam) and _want(name):
				await _down_run(who, str(fam), name, false)
		# the other man gets up from this one's knockdown. At Long each punch's knockdown (the S553 runs, made with no glide)
		# leaves the puncher on that punch's own spot: one get-up a punch, <col>_getup_<punch> (the cross keeps the plain name)
		for ref in ([GETUP_REF] + (HEAD_KO.slice(1) if RANGE_AT == 3 else [])):
			var up := "%s_getup%s%s" % [["blue", "red"][who], "" if ref == GETUP_REF else "_" + str(ref), sfx]
			if RANGE_AT in [1, 2, 3] and _want(up):
				await _down_run(who, str(ref), up, true)
	_finish()


func _glide_w(off: float) -> float:
	return float(gw_override.call(off)) if gw_override.is_valid() else super._glide_w(off)


## The knockdown (getup=false) or the get-up after it (getup=true): one clock, from the punch to the guard.
func _down_run(who: int, fam: String, name: String, getup: bool) -> void:
	var ko_from := float(_arg("ko_from", str(KO_FROM)))
	var d := 1 - who
	var b := await _find(who, fam, "landed")
	if b.is_empty() or not _has(d, ko_clip) or (getup and not _has(d, GETUP_CLIP)):
		print("PICS2D_ANIM no %s take on %s" % [fam, name])
		refused += 1
		return
	cover = ""
	var body: bool = FAMILIES[fam][1]
	if RANGE_AT in [1, 2]:
		b["glide_from"] = float(RANGE_M[RANGE_AT])
	gw_override = Callable()
	await _pose(who, str(b["clip"]), fam, "landed", float(b["cs"]), b["hand"], body, float(b["step"]), b["side"])
	_aim([0, 1])
	var pl := _plan(who, b, fam, "landed")
	pl["ans"] = ko_clip
	pl["ans_kind"] = "reaction"
	pl["ans_t"] = 1.0 / 60.0
	pl["ans_from"] = ko_from
	var dirv := axis * (1.0 if who == 0 else -1.0)
	var m := {}
	for attempt in 4:   # the landed run's own last step (pics2d_anim_more._punch_ko_run)
		await _pose_at(who, b, pl, Vector3.ZERO, 0.0)
		await process_frame
		m = Gate.punch(stage, who, b["hand"], "landed", body, dirv, _px, SIZE / cam.size, _view())
		if (m["fails"] as Array).is_empty():
			break
		var back := maxf(maxf(Gate.APART_MIN_M - float(m["apart_m"]), Gate.FEET_MIN_M - float(m["feet_m"])), Gate.HEAD_CLEAR_M - float(m["head_clear_m"]))
		b["step"] = float(b["step"]) - back - 0.02 if back > 0.0 else float(b["step"]) + float(m.get("hit_m", 0.0)) - 0.01
	var gate_fails: Array = m.get("fails", [])
	var len := (stage.boxers[d]["ap"] as AnimationPlayer).get_animation(ko_clip).length
	var offs_ko: Array = KO_AFTER.filter(func(o) -> bool: return float(o) <= len - ko_from - 0.05)
	var h0 := 0.0
	var frames: Array = []
	for off in offs_ko:   # the fall measured first as the take plays it, then fitted in the ropes (KoRoom)
		await _pose_at(who, b, pl, Vector3.ZERO, float(off))
		h0 = KoRoom.hips_along(stage, d, dirv) if is_zero_approx(float(off)) else h0
		frames.append(KoRoom.frame(stage, d, dirv, h0))
	var fit := KoRoom.fit(stage, cam, dirv, frames)
	var g_end := float(offs_ko.back())
	var times: Array = offs_ko
	if getup:
		times = GETUP_G.map(func(g) -> float: return snappedf(g_end + float(g), 0.001))
		pl["then"] = [[g_end + 1.0 / 60.0, func() -> void:
				stage.v2._join_next = Vector2(0.15, 0.6)   # KnockdownCount._rise: the join smoother over the cut
				stage.v2._play(d, GETUP_CLIP, GETUP_FROM, "reaction", false)],
			[g_end + float(KC.RISE_TO[GETUP_CLIP]) - GETUP_FROM, func() -> void:
				stage.v2._join_next = Player2.JOIN_HOME
				stage.v2.guard(d)]]
		if RANGE_AT == 3:   # the Long knockdown left the puncher on the punch's spot: he walks back to his Long spot
			b["glide_from"] = 0.0
			gw_override = func(off: float) -> float: return 1.0 - smoothstep(g_end + float(PUNCHER_HOME_G[0]), g_end + float(PUNCHER_HOME_G[1]), off)
	sv.size = Vector2i(SIZE * 2, SIZE)
	var files: Array = []
	var hit_at: Array = []
	var lie := {}   # the floor pose of the knockdown's last picture: his hips (flat) and his turn
	var said: Array = []
	var feet_gap := INF   # KDPIC1 S585: the nearest the fallen man's boots and shins come to the puncher's, m (3D)
	var probe := _arg("feet_probe", "0") == "1"
	for k in times.size():
		var off := float(times[k])
		await _pose_at(who, b, pl, Vector3.ZERO, off)
		var f: Dictionary = KoRoom.frame(stage, d, dirv, h0)
		if not getup or k == 0:
			KoRoom.apply(stage, d, dirv, fit, f if not getup else frames.back())
			if getup:
				lie = {"hips": Gate.world(stage, d, "Hips") * Vector3(1, 0, 1), "yaw": float(fit["yaw"]) * clampf(float((frames.back() as Dictionary)["trav"]) / float(fit["tmax"]), 0.0, 1.0)}
		else:
			var cd := GETUP_FROM + off - g_end
			var q := smoothstep(float(GETUP_ROLL[0]), float(GETUP_ROLL[1]), cd)
			var p := smoothstep(float(GETUP_RISE[0]), float(GETUP_RISE[1]), cd)
			var node := _node(d)
			var o := node.global_position
			node.global_transform = Transform3D(Basis(Vector3.UP, float(lie["yaw"]) * (1.0 - q)) * node.global_transform.basis, o)
			var hips := Gate.world(stage, d, "Hips") * Vector3(1, 0, 1)
			node.global_position = o + ((lie["hips"] as Vector3) - hips) * (1.0 - p)
			said.append("%.2f:%.2f/%.2f" % [cd, q, p])
		if getup or k >= times.size() / 2:   # a knockdown: the fall's second half (on the contact they stand in their guards)
			feet_gap = minf(feet_gap, _feet_gap(d))
		if probe:
			continue
		if mask != null:
			mask.sync()
		await RenderingServer.frame_post_draw
		var fn := "%s_%d" % [name, files.size()]
		sv.get_texture().get_image().save_png(out_dir.path_join(fn + ".png"))
		if mask != null:
			mask.save(out_dir.path_join(fn + "_mask.png"))
		if not getup and k == 0:
			var gp := cam.unproject_position(stage.glove_front(who, b["hand"]))
			hit_at = [snappedf(gp.x / float(SIZE * 2), 0.001), snappedf(gp.y / float(SIZE), 0.001)]
		wrote += 1
		files.append(fn + ".png")
	print("FEET_GAP %s %.3f m" % [name, feet_gap])
	if probe:
		gw_override = Callable()
		sv.size = Vector2i(SIZE, SIZE)
		return
	var bad := _outside(d)
	var row := {"files": files, "offs": times, "contact": -1 if getup else 0, "clip": GETUP_CLIP if getup else str(b["clip"]), "answer": ko_clip, "wide": 2,
		"step": snappedf(float(b["step"]), 0.001), "feet_gap_m": snappedf(feet_gap, 0.001), "gate_fails": gate_fails if not getup else [], "range": RANGE_AT, "from": "%s_%s_ko%s" % [["red", "blue"][who], fam, {2: "_r2", 1: "_r1"}.get(RANGE_AT, "")]}
	if not getup:
		row["hit"] = hit_at
	if getup:
		row["stood"] = _stood(d)
		row["outside"] = bad
	runs[name] = row
	print("PICS2D_ANIM %s = %s then %s, %d frames, step %.2f m, turned %.0f deg, cut %.0f%%, gate %s%s" % [name, b["clip"], GETUP_CLIP if getup else ko_clip, files.size(), float(b["step"]),
		float(fit["deg"]), 100.0 * float(fit["share"]), "PASS" if gate_fails.is_empty() else "FAIL " + "; ".join(PackedStringArray(gate_fails)), (" | GETUP %s stood %s %s" % [" ".join(PackedStringArray(said)), row["stood"], "inside" if bad.is_empty() else "OUT " + str(bad)]) if getup else ""])
	gw_override = Callable()
	sv.size = Vector2i(SIZE, SIZE)
	for f in 3:
		await process_frame
	_save()


## Where the man who got up stands on the last picture: head height, his feet's middle from his own spot (along the line
## / across, m), how far his chest faces off the other man (deg).
func _stood(i: int) -> Dictionary:
	var mid := (Gate.world(stage, i, "LeftFoot") + Gate.world(stage, i, "RightFoot")) * 0.5
	var home_mid: Vector3 = home_t[i].origin
	var off := (mid - home_mid) * Vector3(1, 0, 1)
	var fwd := (_node(i).global_transform.basis.z * Vector3(1, 0, 1)).normalized()
	var want := (axis * (1.0 if i == 0 else -1.0))
	return {"head_m": snappedf(Gate.world(stage, i, "Head").y, 0.01), "hips_from_root_m": snappedf(((Gate.world(stage, i, "Hips") - _node(i).global_position) * Vector3(1, 0, 1)).length(), 0.01),
		"root_from_spot_m": snappedf(((_node(i).global_position - home_t[i].origin) * Vector3(1, 0, 1)).length(), 0.003), "feet_mid_along_m": snappedf(off.dot(axis), 0.01),
		"facing_off_deg": snappedf(rad_to_deg(fwd.angle_to(want)), 0.1)}


## The nearest (3D) any of man i's feet, toes or shins comes to the other man's.
func _feet_gap(i: int) -> float:
	var bones := ["LeftFoot", "RightFoot", "LeftToes", "RightToes", "LeftLowerLeg", "RightLowerLeg"]
	var best := INF
	for a in bones:
		for c in bones:
			best = minf(best, Gate.world(stage, i, str(a)).distance_to(Gate.world(stage, 1 - i, str(c))))
	return best


## Bones of man i outside the (wide) picture on the last pose, by name.
func _outside(i: int) -> Array:
	var out: Array = []
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	for bn in ["Head", "LeftHand", "RightHand", "LeftToes", "RightToes", "Hips"]:
		var p := cam.unproject_position(Gate.world(stage, i, bn))
		if p.x < 0.0 or p.y < 0.0 or p.x > SIZE * 2 or p.y > SIZE:
			out.append(bn)
	return out


## Each countdown take on red at Long from 1 s before its rise to just after its end, blue in his guard; wide picture.
func _probe_rise() -> void:
	for clip in KC.RISE_FROM:
		if not _has(0, str(clip)):
			continue
		var a := float(KC.RISE_FROM[clip]) - 1.0
		var z := float(KC.RISE_TO[clip]) + 0.4
		var times: Array = []
		for k in 12:
			times.append(snappedf(lerpf(a, z, k / 11.0), 0.01))
		_aim([0, 1])
		sv.size = Vector2i(SIZE * 2, SIZE)
		var files: Array = []
		for t in times:
			await _home_guard()
			stage.v2._play(0, str(clip), float(t), "reaction", false)
			for f in 8:
				await process_frame
			_freeze(0)
			_freeze(1)
			await RenderingServer.frame_post_draw
			var f := "probe_%s_%d" % [clip, files.size()]
			sv.get_texture().get_image().save_png(out_dir.path_join(f + ".png"))
			var hips := Gate.world(stage, 0, "Hips") - _node(0).global_position
			print("RISE_PROBE %s t=%.2f hips_from_root [%.2f %.2f %.2f] head_y %.2f" % [clip, t, hips.dot(axis), hips.y, hips.dot(axis.cross(Vector3.UP)), Gate.world(stage, 0, "Head").y])
			files.append(f + ".png")
			wrote += 1
		runs["probe_" + str(clip)] = {"files": files, "offs": times, "contact": -1, "clip": clip}
		sv.size = Vector2i(SIZE, SIZE)
		for f in 3:
			await process_frame
