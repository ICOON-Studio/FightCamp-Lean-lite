extends "res://tools/pics2d_anim_more.gd"
## ANIMOANS1 (S591, ops/research/TASK_ANIMOANS1.md): THE ANSWERS FROM THE ANIMO PACK, AS ONE-MAN RUNS.
## A slip, a roll, a high block and a low block taken from the bought pack (baked by tools/animo_bake.gd, outside the repo)
## and played by ONE man from his own guard at the page's range, the other man standing in his guard: the same camera,
## masks and layers as every run (layers=1, south=blue: docs/FIGHT4PIC_RESULT.md), so tools/layers_cut.py cuts the man.
## The take is joined from our guard (the "defence" join, 0.15 s) and handed back to our guard at its end (the "guard"
## join, 0.30 s): the pack stands in a Philly shell, ours in a high guard.
##   cand=<Take>,<Take>,...   step 2: <col>_cand_<Take>, CAND_N frames spread over the take, at Long (for the sheets)
##   ans=<kind>:<Take>[@<from_s>],...   step 3: <col>_ans_<kind>[_r2|_r1], every STEP_S from the join to the guard back
##   [at=<kind>:<s>,...] the contact by eye where the measure cannot see it (a parry's glove, an elbow block's tuck)
##   [animo=<dir of animo_*.res>] [ranges=3,2,1]  + the usual pics2d_anim.gd args (out_dir first, art=toon set=m layers=1
##   south=blue only=<col>_)
## The frame where the body is furthest from its own guard (head for a slip / roll, the glove for a block) is the run's
## "contact": where the punch would arrive. Prints ANS_RUN <name> take=.. contact=<k> at <s> head [toward, side, up] m.

const ANIMO_DEF := "E:/FightCamp/wt_tmp/animo_baked"
const CAND_N := 10
const STEP_S := 0.08
const JOINED_S := 0.15   # the "defence" join's length: the pose from here on is the take's own
## frames after the take's end: the guard join (0.30 s) and the guard settling. 0.36 s left slip / blocks 9-16 px off the
## guard picture on the last frame (the pack's end pose is further from ours than the roll's); 0.60 s settles them.
const BACK_S := 0.60
const RANGE_OF := {"3": "", "2": "_r2", "1": "_r1"}


func _run() -> void:
	if _arg("layers", "0") == "1":
		mask = Mask.new(root, stage, cam, sv)
		if _arg("solo", "0") == "1":   # FIGHT4PIC4's solo pictures (pics2d_anim._run builds them; this _run replaces it)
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
	for who in 2:
		var col: String = ["red", "blue"][who]
		for take in _arg("cand", "").split(",", false):
			var name := "%s_cand_%s" % [col, take]
			if _want(name):
				await _ans_run(who, str(take), 0.0, name, 0.0, true, false)
		for spec in _arg("ans", "").split(",", false):
			var kind := str(spec).get_slice(":", 0)
			var rest := str(spec).get_slice(":", 1)
			var take := rest.get_slice("@", 0)
			var from_s := float(rest.get_slice("@", 1)) if rest.contains("@") else 0.0
			for r in _arg("ranges", "3,2,1").split(","):
				var rk: String = RANGE_OF[str(r)]
				var name := "%s_ans_%s%s" % [col, kind, rk]
				if _want(name):
					await _ans_run(who, take, from_s, name, float(RANGE_IN[rk]), false, kind.begins_with("block"))
	_finish()


## The take on one boxer's player (a mirrored man gets it mirrored, as the holds do).
func _add_animo(who: int, take: String) -> String:
	var clip := "animo_" + take
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	if ap.has_animation(clip):
		return clip
	var path := _arg("animo", ANIMO_DEF).path_join(clip + ".res")
	if not FileAccess.file_exists(path):
		print("ANS_RUN no baked take %s (run tools/animo_bake.gd takes=%s)" % [path, take])
		return ""
	FightClips._add_baked(ap.get_animation_library(""), skel, str(ap.get_node(ap.root_node).get_path_to(skel)), clip, path)
	if ap.has_animation(clip) and bool(stage.boxers[who].get("south", false)):
		var lib: AnimationLibrary = ap.get_animation_library("")
		var m: Animation = MirrorClip.mirror(lib.get_animation(clip), skel, MirrorClip._plane(skel))
		if m != null:
			lib.remove_animation(clip)
			lib.add_animation(clip, m)
	return clip if ap.has_animation(clip) else ""


func _ans_run(who: int, take: String, from_s: float, name: String, step_in: float, cand: bool, block: bool) -> void:
	var clip := _add_animo(who, take)
	if clip == "" or not _has(who, clip):
		return
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var span: float = ap.get_animation(clip).length - from_s
	var build := func() -> Array:
		await _home_guard(step_in, who)
		return [[0.0, func() -> void: stage.v2._play(who, clip, from_s, "defence", false)],
			[span, func() -> void: stage.v2.guard(who)]]
	# the first pass: where the body is furthest from its guard (the contact), and the numbers at the end
	var base := {}
	var guard0 := {}   # our own guard, t = 0
	var track: Array = []
	var each := func(t: float) -> void:
		var now := _marks(who)
		if guard0.is_empty():
			guard0.merge(now)
		if base.is_empty() and t >= JOINED_S - EPS:   # the take's own first pose: the join from our guard is not the move
			base.merge(now)
		if base.is_empty():
			return
		var fwd: Vector3 = _node(who).global_transform.basis.z.normalized()
		var head: Vector3 = now["Head"] - base["Head"]
		var hand := maxf((now["LeftHand"] - base["LeftHand"]).length(), (now["RightHand"] - base["RightHand"]).length())
		var h0: Vector3 = now["Head"] - guard0["Head"]
		track.append([t, head.length(), hand, head.dot(fwd), head.dot(fwd.cross(Vector3.UP).normalized()), head.y,
			minf(now["LeftFoot"].y, now["RightFoot"].y) - minf(base["LeftFoot"].y, base["RightFoot"].y), h0.dot(fwd), h0.y])
	var t_end := span if cand else span + BACK_S
	await _solo_at(build, each, t_end)
	var times: Array = []
	if cand:
		for k in CAND_N:
			times.append(snappedf(span * k / (CAND_N - 1), 0.001))
	else:
		var t := 0.0
		while t <= t_end + 0.001:
			times.append(snappedf(t, 0.001))
			t += STEP_S
	var best := 0.0
	var best_t := 0.0
	var feet := 0.0
	for row in track:
		feet = maxf(feet, absf(float(row[6])))
		# a slip / roll: how far the head is out of the punch's way - AWAY from the other man plus DOWN, from OUR guard's head
		# (the punch aims at the guard; the pack's take may already lean at its first key, as Lay_Back does)
		var m := float(row[2]) if block else maxf(0.0, -float(row[7])) + maxf(0.0, -float(row[8]))
		if float(row[0]) <= span and m > best:
			best = m
			best_t = float(row[0])
	for o in _arg("at", "").split(",", false):   # at=<kind>:<s>: the contact by eye
		if name.contains("_ans_%s" % str(o).get_slice(":", 0)) and not name.contains("_ans_%sx" % str(o).get_slice(":", 0)):
			best_t = float(str(o).get_slice(":", 1))
	var contact := 0
	for k in times.size():
		if absf(float(times[k]) - best_t) < absf(float(times[contact]) - best_t):
			contact = k
	if track.is_empty():
		return
	var at: Array = track[0]
	for row in track:
		if absf(float(row[0]) - best_t) < 0.009:
			at = row
	var sc: float = _node(who).scale.x
	print("ANS_RUN %s take=%s from=%.2f span=%.2f contact=%d at %.2f s: from our guard the head is %.3f m toward him, %.3f m up; from the take's first pose head %.3f m [toward %.3f, side %.3f, up %.3f], a glove %.3f m; feet off their guard height %.3f m at most" % [
		name, take, from_s, span, contact, best_t, float(at[7]) / sc, float(at[8]) / sc, float(at[1]) / sc, float(at[3]) / sc, float(at[4]) / sc, float(at[5]) / sc, float(at[2]) / sc, feet / sc])
	await _solo(name, clip, times, build)
	if runs.has(name):
		runs[name]["contact"] = contact
		runs[name]["take"] = take
		_save()


func _marks(who: int) -> Dictionary:
	var out := {}
	for b in ["Head", "LeftHand", "RightHand", "LeftFoot", "RightFoot"]:
		out[b] = Gate.world(stage, who, b)
	return out
