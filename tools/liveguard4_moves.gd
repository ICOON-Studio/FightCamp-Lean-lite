extends "res://tools/pics2d_anim_ans.gd"
## LIVEGUARD4 (S602, ops/research/TASK_LIVEGUARD4.md): the MOVES of the before | after film, each the game's own run, with
## the takes RE-KEYED (tools/liveguard4_rekey.gd) when asked - nothing layered on a picture:
##   red_step_in_r1 / red_back_off_r2, red_back_off_r3 / red_step_in_r2 (out to Long and back to Mid) (+ blue): pics2d_anim_more._step_run, the refitted step takes st_in_m / st_out_m;
##     after: the trunk pitched forward (lean=) and st_bounce's hip bounce carried through the step (bounce=<amp>)
##   red_feint_r2 (+ blue): pics2d_anim_more's feint (ChoreoWait's paw, pro_left_jab_b under the "feint" hold);
##     after: GuardHold lets the free hand go for the middle of the move (release=a-b s; the kind the hold reads is set
##     to a kind it does not hold, then back - the take's own free hand shows, LIVEGUARD2's finding), and drop= keys
##   red_ans_slip_r2 / red_ans_roll_r2 (+ blue): pics2d_anim_ans's Animo answers (Lay_Back_up, Bend_At_Waist_a50_up), joined
##     as "defence" (no hold); after: drop= keys one or both wrists down for the middle of the move
##   args: <out_dir> art=toon set=m south=blue layers=1 solo=1 px=1024 only=<runs> [lean=deg [lean_blue=deg] [lean_feint=0]] [bounce=amp]
##     [release=a-b] [drop=<take>:<lead|rear>:<cm>:<t0>:<t1>:<peak>;...]   (cm = the reader's cm: shoulder-to-ankle 140)
##     [shell=<take>:<lead gmin>:<rear gmin>:<peak>:<width s>;...]  the answer's arms at the guard but for one dip (RK.guard_arms)
## Prints LG4_MOVES lines; writes frames.json as every pics2d run does (liveguard_film / ground_lock read it unchanged).

const RK := preload("res://tools/liveguard4_rekey.gd")
const SAVE_DIR := "res://ops/Tools/cascadeur/liveguard4/"
const SLIP := ["slip", "Lay_Back_up"]
const ROLL := ["roll", "Bend_At_Waist_a50_up"]
var release := [0.0, 0.0]


func _run() -> void:
	if _arg("layers", "0") == "1":
		mask = Mask.new(root, stage, cam, sv)
		if _arg("solo", "0") == "1":
			for i in 2:
				var v := SubViewport.new()
				v.size = sv.size
				v.transparent_bg = true
				v.msaa_3d = sv.msaa_3d
				v.render_target_update_mode = SubViewport.UPDATE_ALWAYS
				v.world_3d = cam.get_world_3d()
				root.add_child(v)
				var c := Camera3D.new()
				c.environment = cam.environment
				c.attributes = cam.attributes
				v.add_child(c)
				solo_sv.append([v, c])
	if _arg("release", "") != "":
		release = Array(_arg("release", "").split("-")).map(func(x): return float(x))
	for who in 2:
		_add_animo(who, SLIP[1])
		_add_animo(who, ROLL[1])
		_rekey(who)
	for who in 2:
		var col: String = ["red", "blue"][who]
		for st in [["step_in", "_r1"], ["back_off", "_r2"], ["back_off", "_r3"], ["step_in", "_r2"]]:   # the range it ENDS on
			var nm := "%s_%s%s" % [col, st[0], st[1]]
			if _want(nm):
				await _step_run(who, str(st[0]), nm, float(RANGE_IN.get(st[1], 0.0)), true)
		# on his OWN spot (no suffix): out a step and back home - the waiting take moves only red in for Mid, so blue's moves
		# beside it are made on blue's home spot (made at _r2 they put blue in as well: the pair at Inside)
		for st in ["back_off", "step_in"]:
			if _want("%s_%s" % [col, st]):
				await _step_run(who, str(st), "%s_%s" % [col, st])
		for rk in ["_r2", ""]:
			if _want(col + "_feint" + rk):
				await _feint_run(who, col + "_feint" + rk, float(RANGE_IN[rk]))
			for kt in [SLIP, ROLL]:
				var name := "%s_ans_%s%s" % [col, kt[0], rk]
				if _want(name):
					await _ans_run(who, str(kt[1]), 0.0, name, float(RANGE_IN[rk]), false, false)
	_finish()


## the feint: pics2d_anim_more's run, the free hand let go by the hold over release[0]..release[1]
func _feint_run(who: int, name: String, in_m := 0.0) -> void:
	if not _has(who, FEINT[0]):
		return
	var build := func() -> Array:
		await _home_guard(in_m, who)
		return [[0.0, func() -> void: stage.v2._play(who, FEINT[0], 0.0, "feint", false)],
			[float(FEINT[1]), func() -> void:
				stage.v2._join_next = Player2.JOIN_HOME
				stage.v2.guard(who)]]
	var each := func(t: float) -> void:
		var tk: Dictionary = stage.v2._take[who]
		if str(tk.get("clip", "")) != FEINT[0]:
			return
		if float(release[1]) > float(release[0]) and t >= float(release[0]) and t < float(release[1]):
			tk["kind"] = "feint_free"   # GuardHold.HELD has no such kind: it holds no hand (Player2 reads "feint" no more)
		elif str(tk.get("kind", "")) == "feint_free":
			tk["kind"] = "feint"
	await _solo(name, str(FEINT[0]), FEINT_T, build, each)


func _hips_y(a: Animation) -> Vector2:
	var tr := RK._track(a, "Hips", Animation.TYPE_POSITION_3D)
	if tr < 0:
		return Vector2.ZERO
	var lo := INF
	var hi := -INF
	for k in a.track_get_key_count(tr):
		var y: float = (a.track_get_key_value(tr, k) as Vector3).y
		lo = minf(lo, y)
		hi = maxf(hi, y)
	return Vector2(lo, hi)


func _fwd(i: int) -> Vector3:
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	return (skel.global_transform.basis.orthonormalized().inverse() * _node(i).global_transform.basis.z).normalized()


## skeleton units in one of the reader's cm (the reader sets shoulder-to-ankle = 140 cm), read on the take's guard pose
func _per_cm(i: int) -> float:
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	var a: Animation = (stage.boxers[i]["ap"] as AnimationPlayer).get_animation("st_in_m")
	var sh := RK.fk(a, skel, skel.find_bone("LeftUpperArm"), 0.0).origin
	var an := RK.fk(a, skel, skel.find_bone("LeftFoot"), 0.0).origin
	return (sh - an).length() / 140.0


func _rekey(i: int) -> void:
	var ap: AnimationPlayer = stage.boxers[i]["ap"]
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	var col: String = ["red", "blue"][i]
	var deg := float(_arg("lean", "0")) if i == 0 else float(_arg("lean_blue", _arg("lean", "0")))
	var bamp := float(_arg("bounce", "0"))
	var touched := {}
	for clip in ["st_in_m", "st_out_m", FEINT[0]]:
		if not ap.has_animation(str(clip)):
			continue
		var a: Animation = ap.get_animation(str(clip))
		if absf(deg) > 0.01 and (str(clip) != FEINT[0] or _arg("lean_feint", "1") == "1"):
			a = RK.lean(a, skel, _fwd(i), deg, 1.0)
			touched[clip] = "lean %.1f" % deg
		if bamp > 0.0 and str(clip).begins_with("st_") and ap.has_animation("st_bounce"):
			var y0 := _hips_y(a)
			a = RK.bounce(a, ap.get_animation("st_bounce"), bamp)
			var y1 := _hips_y(a)
			print("LG4_MOVES bounce %s %s: hips height range %.3f -> %.3f (skeleton units; %.4f a reader cm), wave range %.3f" % [col, clip, y0.y - y0.x, y1.y - y1.x, _per_cm(i), _hips_y(ap.get_animation("st_bounce")).y - _hips_y(ap.get_animation("st_bounce")).x])
			touched[clip] = str(touched.get(clip, "")) + " bounce x%.2f" % bamp
		if touched.has(clip):
			RK.put(ap, str(clip), a)
	var lead: String = stage.hand_of(i, "LeftHand").trim_suffix("Hand")
	var rear: String = "Right" if lead == "Left" else "Left"
	for spec in _arg("drop", "").split(";", false):
		var p := str(spec).split(":")
		var clip := p[0] if ap.has_animation(p[0]) else "animo_" + p[0]
		if not ap.has_animation(clip):
			print("LG4_MOVES no take %s for drop" % clip)
			continue
		var side := lead if p[1] == "lead" else rear
		var a2 := RK.drop(ap.get_animation(clip), skel, side, float(p[2]) * _per_cm(i), float(p[3]), float(p[4]), float(p[5]))
		RK.put(ap, clip, a2)
		touched[clip] = str(touched.get(clip, "")) + " drop %s %s cm %s-%s s" % [p[1], p[2], p[3], p[4]]
	# shell=<take>:<lead gmin>:<rear gmin>:<peak share>:<width s>;... - the Animo answer's arms back at the guard but for one dip
	var gsrc := ""
	for c in ["st_wait_g", "st_wait", "pro_idle"]:   # st_wait_g: the tight guard the page stands in (step_bake _guard_up)
		if ap.has_animation(c):
			gsrc = c
			break
	for spec in _arg("shell", "").split(";", false):
		var p := str(spec).split(":")
		var clip := p[0] if ap.has_animation(p[0]) else "animo_" + p[0]
		if not ap.has_animation(clip) or gsrc == "":
			print("LG4_MOVES no take %s (or no guard take) for shell" % clip)
			continue
		var a4: Animation = ap.get_animation(clip)
		a4 = RK.guard_arms(a4, ap.get_animation(gsrc), skel, lead, float(p[1]), float(p[3]), float(p[4]))
		a4 = RK.guard_arms(a4, ap.get_animation(gsrc), skel, rear, float(p[2]), float(p[3]), float(p[4]))
		RK.put(ap, clip, a4)
		touched[clip] = str(touched.get(clip, "")) + " arms at the guard (%s) but a dip: lead to %s rear to %s of the take's own at %s, %s s wide" % [gsrc, p[1], p[2], p[3], p[4]]
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE_DIR))
	for clip in touched:
		var a3: Animation = ap.get_animation(str(clip))
		a3.set_meta("liveguard4", touched[clip])
		var path := SAVE_DIR + "%s_%s.res" % [clip, col]
		print("LG4_MOVES rekey %s %s:%s saved (err %d)" % [col, clip, touched[clip], ResourceSaver.save(a3, path)])
