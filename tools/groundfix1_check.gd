extends "res://tools/groundview1_film.gd"
## GROUNDFIX1 (S601) - the measuring probe for ONE GrappleMap recording, pure on our two men (ops/research/TASK_GROUNDFIX1.md).
## A measurement of a method, nothing enters the game: scripts/grapple is not edited. It plays the map's recording, or the
## hand-authored copy (assets/grapplemap/authored/<id>.json, same keyframe format) in its place - a lookup by id that
## lives in this tool only - with grapple_orbit.gd's own measure (GrappleDrawn.parts on the drawn bones, torso_in_m,
## limb_park_m over PARK_F frames, the pop spike_m) and GRAPPLEFIX1's bars (BAR_* in groundview1_film.gd).
##   id=<n>                 the recording (default 989)
##   authored=<res path>    play the authored copy in its place (default: none = the map's recording, the RED arm)
##   trace=1                every frame a limb is inside the other man over 2 cm: who, which limb, which body part, depth,
##                          the push-out normal (data space = world space here: place IDENTITY), the keyframe u
##   joins=<a>:<b>,...      the joins either side (GV_JOIN), on the authored copy when one is given
##   stills=<t>,...  out=<dir>   top and side stills at those times (s), windowed on the hidden desktop only
## GROUNDFIX2 (S602): a POSITION (one keyframe, ids 0-600) is measured held POS_HOLD_S (as a film holds it); its authored
## copy is assets/grapplemap/authored/pos_<id>.json (the same lookup: authored=res://...pos_99.json).
## Prints GF_JSON {bars row} and GROUNDFIX1_CHECK PASS|FAIL; exit 0 either way (the numbers are the result).
##   godot --headless --path . --audio-driver Dummy --script res://tools/groundfix1_check.gd -- id=989 [authored=...] nofilm=1
## GROUNDFIX4 (S602): this is the PURE arm - the data on our two men, with BOTH display layers off (the whole-body placement
## and GrappleLimbs) and the step pinned, and every recording measured from a fresh state (`_fresh`), so the numbers are the
## data's own and are the same at any frame rate. The game arm (grapple_orbit `game=1`) keeps both layers: that is the pair
## as drawn. Any authoring round runs the ground gate first (it is where this tool's numbers are covered):
##   TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh

const AUTH_DIR := "res://assets/grapplemap/authored/"

var gf_id := 989
var gf_trace := false
var gf_times := PackedFloat32Array()
## contact kept: each limb's surface gap to the other man's body (torso / head) every frame; < 0 = inside
const CONTACT_LIMBS := ["forearmL", "forearmR", "upperarmR", "thighR", "shinR"]
const TOUCH_M := 0.03
const POS_HOLD_S := 0.5
var gf_gap := {}
var gf_stills: Array = []
var gf_u: Array = []   # the authored copy's keyframes as the original's keyframe index (inserted ones fractional)


func _initialize() -> void:
	var authored := ""
	var joins: Array = []
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("id="):
			gf_id = int(s.substr(3))
		elif s.begins_with("authored="):
			authored = s.substr(9)
		elif s == "trace=1":
			gf_trace = true
		elif s.begins_with("joins="):
			joins = Array(s.substr(6).split(",", false))
		elif s.begins_with("stills="):
			gf_stills = Array(s.substr(7).split(",", false)).map(func(x): return float(x))
		elif s.begins_with("out="):
			out_dir = s.substr(4)
		elif s == "nofilm=1":
			nofilm = true
	if gf_stills.is_empty():
		nofilm = true
	await _setup()
	if authored != "":
		var orig: Array = (gv_db[gf_id] as Dictionary)["frames"]
		var err := use_authored(gv_db, gf_id, authored)
		gf_u = authored_u(authored)
		gf_times = timed(Timing.key_times(orig), gf_u)
		if err != "":
			print("GROUNDFIX1_CHECK FAILED: " + err)
			quit(1)
			return
	var seq: Dictionary = gv_db[gf_id]
	if (seq["frames"] as Array).size() == 1:   # a position: held, two equal keyframes
		seq = seq.duplicate()
		seq["frames"] = [seq["frames"][0], seq["frames"][0]]
		gf_times = PackedFloat32Array([0.0, POS_HOLD_S])
	var steady: Array = Graph.steady(seq["frames"])
	var relabel := 0.0
	for k in steady.size():
		relabel = maxf(relabel, _gap_max(steady[k], seq["frames"][k]))
	print("GF_INFO " + JSON.stringify({"id": gf_id, "title": seq["title"], "keyframes": (seq["frames"] as Array).size(),
		"authored": authored, "steady_relabel_m": snappedf(relabel, 0.001), "arm": "pure place=%s limbs=%s step=%.5f"
		% ["on" if gv_player.get("_place_on") else "OFF", "on" if gv_player.get("_limbs_on") else "OFF",
			float(gv_player.get("step_dt"))]}))
	if not gf_stills.is_empty():
		await _stills(seq)
	else:
		var row := await _measure(seq)
		for pair in joins:
			await _join(str(pair))
		var ok := bool(row["pass"])
		print("GF_JSON " + JSON.stringify(row))
		print("GROUNDFIX1_CHECK %s %d torso %.1f cm, parked %.1f cm (%s), pop %.1f cm" % ["PASS" if ok else "FAIL", gf_id,
			float(row["torso_in_m"]) * 100.0, float(row["limb_park_m"]) * 100.0, row["limb_park_at"], float(row["pop_m"]) * 100.0])
	quit(0)


## The lookup by id (this tool only): the authored copy's keyframes replace the map's recording in the loaded database.
static func use_authored(db: Array, id: int, path: String) -> String:
	var j: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	if typeof(j) != TYPE_DICTIONARY or int(j.get("source_id", -1)) != id:
		return "authored file %s is not a copy of %d" % [path, id]
	var frames: Array = []
	for kf in j["frames"]:
		var men: Array = []
		for man in kf:
			var p := PackedVector3Array()
			for v in man:
				p.append(Vector3(float(v[0]), float(v[1]), float(v[2])))
			if p.size() != DB.JOINTS.size():
				return "keyframe with %d joints" % p.size()
			men.append(p)
		frames.append(men)
	var seq: Dictionary = (db[id] as Dictionary).duplicate()
	seq["frames"] = frames
	db[id] = seq
	return ""


## The authored keyframes keep the ORIGINAL recording's timing: an inserted keyframe at u sits at the time u had (the
## move's pace unchanged; GrappleTiming's per-gap floor would otherwise slow a move that gained keyframes).
static func authored_u(path: String) -> Array:
	var j: Variant = JSON.parse_string(FileAccess.get_file_as_string(path))
	return (j as Dictionary).get("keyframe_u", []) if typeof(j) == TYPE_DICTIONARY else []


static func timed(kt: PackedFloat32Array, us: Array) -> PackedFloat32Array:
	var out := PackedFloat32Array()
	for u in us:
		var i := mini(int(floor(float(u))), kt.size() - 2)
		out.append(lerpf(kt[i], kt[i + 1], float(u) - i))
	return out


static func _gap_max(a: Array, b: Array) -> float:
	var m := 0.0
	for w in 2:
		for j in DB.JOINTS.size():
			m = maxf(m, (a[w] as PackedVector3Array)[j].distance_to((b[w] as PackedVector3Array)[j]))
	return m


## As GROUNDVIEW1's count (the same play, speed and numbers), plus the trace of every frame over the limb bar.
func _measure(seq: Dictionary) -> Dictionary:
	_fresh()   # GROUNDFIX4: this recording measured on its own (the data's own solve, no carried layer or memory)
	gv_player.play(seq, gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
	if gf_times.size() == (seq["frames"] as Array).size():
		gv_player.play_frames(Graph.steady(seq["frames"]), gf_times)
	var length: float = gv_player.length_s()
	var speed := maxf(1.0, length / PLAY_MAX_S)
	gv_player.seek(0.0)
	await _frame()
	var tracks: Array = []
	for w in 2:
		var per: Array = []
		for _b in TRACK:
			per.append([])
		tracks.append(per)
	var tin := PackedFloat32Array()
	var limb_depth := {}
	for k in LIMB_KEYS:
		limb_depth[k] = PackedFloat32Array()
	var kt: PackedFloat32Array = gv_player.key_times()
	var n := int(ceil(length / speed * FPS)) + 1
	for f in n:
		var t := minf(float(f) / FPS * speed, length)
		gv_player.seek(t)
		await _frame()
		for w in 2:
			for k in TRACK.size():
				(tracks[w][k] as Array).append(_cache[w].get(TRACK[k], Vector3.ZERO))
		_inside(tin, limb_depth)
		if gf_trace:   # u on the ORIGINAL recording's keyframes (the keys' own u), also on an authored copy
			_trace(f, t, _orig_u(_u(kt, t)))
		_gaps()
	var row := _numbers(tracks, PackedFloat32Array(), length / speed)
	_inside_numbers(row, tin, limb_depth)
	var ok := float(row["torso_in_m"]) <= BAR_TORSO and float(row["limb_park_m"]) <= BAR_PARK and float(row["spike_m"]) <= BAR_POP
	var worst := {}
	for k in limb_depth:   # each limb's own parked depth (the bar's min over PARK_F frames), to see what is left
		var arr: PackedFloat32Array = limb_depth[k]
		var best := 0.0
		for i in range(0, arr.size() - PARK_F + 1):
			var lo := INF
			for q in PARK_F:
				lo = minf(lo, arr[i + q])
			best = maxf(best, lo)
		if best > 0.005:
			worst[k] = snappedf(best * 100.0, 0.1)
	var touch := {}
	for key in gf_gap:   # % of frames the limb touches the other man (gap <= TOUCH_M, inside counted as touching)
		var arr: Array = gf_gap[key]
		var n_t := arr.filter(func(x): return x <= TOUCH_M).size()
		touch[key] = roundi(100.0 * n_t / maxf(1.0, arr.size()))
	return {"id": gf_id, "touch_pct": touch, "scale": snappedf(Player.pair_scale(gv_legs), 0.001), "length_s": snappedf(length, 0.01), "speed": snappedf(speed, 0.01), "frames": n,
		"key_times": Array(kt).map(func(x): return snappedf(x, 0.01)), "torso_in_m": row["torso_in_m"],
		"limb_park_m": row["limb_park_m"], "limb_park_at": row["limb_park_at"], "pop_m": row["spike_m"], "pop_at": row["spike_at"],
		"park_cm_by_limb": worst, "pass": ok}


func _gaps() -> void:
	if _cache[0].size() < GD.BONES.size() or _cache[1].size() < GD.BONES.size():
		return
	var p := [GD.parts(_cache[0]), GD.parts(_cache[1])]
	for w in 2:
		var body: Array = []
		for c in p[1 - w]["all"]:
			if str(c[0]) in BODY_KEYS:
				body.append(c)
		for c in p[w]["all"]:
			if str(c[0]) in CONTACT_LIMBS:
				var key := "man%d %s" % [w, c[0]]
				if not gf_gap.has(key):
					gf_gap[key] = []
				(gf_gap[key] as Array).append(-GD.deepest([c], body) if GD.deepest([c], body) > 0.0 else _gap([c], body))


static func _gap(xs: Array, ys: Array) -> float:
	var best := INF
	for x in xs:
		for y in ys:
			var pts := Geometry3D.get_closest_points_between_segments(x[1], x[2], y[1], y[2])
			best = minf(best, (pts[0] as Vector3).distance_to(pts[1]) - float(x[3]) - float(y[3]))
	return best


func _orig_u(au: float) -> float:
	if gf_u.size() < 2:
		return au
	var i := mini(int(floor(au)), gf_u.size() - 2)
	return lerpf(float(gf_u[i]), float(gf_u[i + 1]), au - i)


func _u(kt: PackedFloat32Array, t: float) -> float:
	for i in kt.size() - 1:
		if t <= kt[i + 1]:
			return i + (t - kt[i]) / maxf(0.0001, kt[i + 1] - kt[i])
	return kt.size() - 1.0


## Every limb of each man inside the other's torso / head over 2 cm this frame: where, how deep, and the way out.
func _trace(f: int, t: float, u: float) -> void:
	if _cache[0].size() < GD.BONES.size() or _cache[1].size() < GD.BONES.size():
		return
	var p := [GD.parts(_cache[0]), GD.parts(_cache[1])]
	for w in 2:   # GROUNDFIX2: torso in torso too (TORSO:<part>), over the torso bar
		for c in p[w]["torso"]:
			for bc in p[1 - w]["torso"]:
				var tp := Geometry3D.get_closest_points_between_segments(c[1], c[2], bc[1], bc[2])
				var td: float = float(c[3]) + float(bc[3]) - (tp[0] as Vector3).distance_to(tp[1])
				if td > BAR_TORSO:
					var tn: Vector3 = ((tp[0] as Vector3) - (tp[1] as Vector3)).normalized()
					print("GF_TRACE %d %.2f u%.2f man%d TORSO:%s in %s %.1fcm along0.50 n(%.2f,%.2f,%.2f)" % [f, t, u, w, c[0],
						bc[0], td * 100.0, tn.x, tn.y, tn.z])
	for w in 2:
		var body: Array = []
		for c in p[1 - w]["all"]:
			if str(c[0]) in BODY_KEYS:
				body.append(c)
		for c in p[w]["all"]:
			if not str(c[0]) in LIMB_KEYS:
				continue
			for bc in body:
				var pts := Geometry3D.get_closest_points_between_segments(c[1], c[2], bc[1], bc[2])
				var d: float = float(c[3]) + float(bc[3]) - (pts[0] as Vector3).distance_to(pts[1])
				if d > BAR_PARK:
					var nrm: Vector3 = ((pts[0] as Vector3) - (pts[1] as Vector3)).normalized()
					var along := 0.0
					var seg: Vector3 = (c[2] as Vector3) - (c[1] as Vector3)
					if seg.length() > 0.001:
						along = ((pts[0] as Vector3) - (c[1] as Vector3)).dot(seg) / seg.length_squared()
					print("GF_TRACE %d %.2f u%.2f man%d %s in %s %.1fcm along%.2f n(%.2f,%.2f,%.2f)" % [f, t, u, w, c[0], bc[0],
						d * 100.0, along, nrm.x, nrm.y, nrm.z])


## Top and side stills at the given times: one fixed side (across the pair at the start), the top view heads up for man 0.
func _stills(seq: Dictionary) -> void:
	DirAccess.make_dir_recursive_absolute(out_dir)
	_fresh()
	gv_player.play(seq, gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
	if gf_times.size() == (seq["frames"] as Array).size():
		gv_player.play_frames(Graph.steady(seq["frames"]), gf_times)
	gv_player.seek(0.0)
	await _frame()
	var js0: Array = gv_player.joints_at(0.0)
	var core := DB.joint("Core")
	var ax: Vector3 = (js0[1] as PackedVector3Array)[core] - (js0[0] as PackedVector3Array)[core]
	ax.y = 0.0
	var side := Vector3(ax.z, 0.0, -ax.x).normalized()
	if side.length() < 0.5:
		side = Vector3.BACK
	for t in gf_stills:
		gv_player.seek(float(t))
		await _frame()
		var js: Array = gv_player.joints_at(float(t))
		var c := _mat_centre(js)
		c.y = 0.25
		for view in ["top", "side"]:
			if view == "top":
				gv_cam.global_transform = Transform3D.IDENTITY.looking_at(Vector3(0, -1, 0), ax.normalized())
				gv_cam.global_position = c + Vector3.UP * 3.2
			else:
				var pos := c + side * 2.3 + Vector3.UP * 0.9   # inside the ropes (the ring is 5.5 m)
				gv_cam.global_transform = Transform3D.IDENTITY.translated(pos).looking_at(c, Vector3.UP)
			await RenderingServer.frame_post_draw
			await RenderingServer.frame_post_draw
			var path := out_dir.path_join("%s_%d_%04d.jpg" % [view, gf_id, roundi(float(t) * 100.0)])
			gv_vp.get_texture().get_image().save_jpg(path, 0.88)
			print("GF_STILL " + path)
