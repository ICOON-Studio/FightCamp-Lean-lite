extends "res://tools/grapple_orbit.gd"
## GROUNDVIEW1 (S601) - a look proof, nothing enters the game (ops/research/TASK_GROUNDVIEW1.md). Owner (5 Dec): "the view
## when the game goes to the ground i think should go to top down with nice camera transition".
## GrappleMap recordings played PURE (the data on our two MEN, no correction layer: GrapplePlayer contact off, no IK, no grip)
## on the fight's own ring (RingSet), filmed by a camera that is the fight's side view while they stand and RISES over RISE_S
## (eased, no cut) to a top-down view TOP_OFF_M off the vertical when a move takes them to the mat - heads up the screen for
## the man on top, both bodies whole in frame with MARGIN each side; it comes back down the same way on a stand-up.
## S602 GROUNDFIX4 ("ground truth work measures the DATA, not the drawn pair"): this arm measures the data and nothing else.
## The two carried DISPLAY layers are OFF - GrappleDrawn.track's whole-body placement (GrapplePlayer._place, which pushed the
## raw guard apart and then outlived it) and GrappleLimbs' offsets; and the step is PINNED (GAME_STEP_S for the player, 1/FPS
## for the poses, which is the game's own elapsed time per measured frame), because the placement's rate used the real frame
## time and made every number depend on the machine's speed (GROUNDFIX3: pos_99's parked limb 1.7/1.8/2.7/5.2 cm at fixed
## 30/60/120/240 fps). The pose memory (`_mem`) is emptied at every recording's own start, so each move is measured alone.
## The game arm (`game=1` in grapple_orbit.gd) keeps both layers and its own pinned step - that is the pair as drawn.
## Measured on the men as drawn with grapple_orbit.gd's own numbers (this script extends it): torso_in_m, limb_park_m and
## the one-frame pop spike_m, against GRAPPLEFIX1's bars (BAR_*); a chain over a bar is filmed anyway and its worst number
## printed (GV_JSON), the proof stays honest. Every frame checks both men's joints inside the picture (out_frames).
## Modes (one per run):
##   chain=<id>,<id>,...  name=<dir>   a standing start to the mat; ids are GrappleMap transitions, "r" = played reversed
##   cards=<id>[+<id>],...             each card alone, from the top (the escape tree's cards), one dir per card
##   joins=<a>:<b>,...                 nofilm: how far card b's first keyframe sits from card a's last (Graph.align + _mismatch)
##   count=<id>,... | count=@<file>     nofilm: every move alone, pure, a GV_COUNT_JSON row each (the job's size)
##   out=<dir>  nofilm=1 (numbers only, headless)
##   python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . --windowed --resolution 1280x720 --audio-driver Dummy \
##       --script res://tools/groundview1_film.gd -- out=<dir> name=double chain=1745,1748,1742,1741

const RingSet := preload("res://scripts/fight3d/RingSet.gd")
## The fight's men (assets/models/metahuman/*.json: sex M), one weight class apart at most, never identical.
const MEN := ["res://assets/models/metahuman/mh_boxer_01.glb", "res://assets/models/metahuman/mh_boxer_03.glb"]
const GV_W := 1280
const GV_H := 720
const FOV_V := 40.0
const RISE_S := 1.0           # the camera's climb to the top view (task: 0.8-1.2 s, eased)
const TOP_OFF_M := 0.5        # the top view stands this far off the vertical (task: 0.4-0.6 m)
const SIDE_ELEV_DEG := 15.0
const MARGIN_EDGE := 0.15   # the 15% margin, checked on the picture itself
const OCC := 0.85             # the fit's first guess (15% margin each side); _reach then checks it on the picture
const BODY_R := 0.16          # a joint is a centre: the body around it
const DIST_TAU_S := 0.8
const LOOK_TAU_S := 0.35
const START_HOLD_S := 1.0
const END_HOLD_S := 1.2
const CARD_HOLD_S := 0.4
const BAR_TORSO := 0.03
const BAR_PARK := 0.02
const BAR_POP := 0.03
## S602 GROUNDFIX4: this arm's step (the game's own frame time) and the display layers it must not lay on.
const GAME_STEP_S := 1.0 / 60.0
const PURE_LAYERS := false

var gv_poses: Array = []
var gv_legs: Array = []
var gv_player: Node
var gv_cam: Camera3D
var gv_vp: SubViewport
var gv_graph
var gv_db: Array = []
var rig := {}


func _initialize() -> void:
	var mode := ""
	var toks: Array = []
	var name := "chain"
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("out="):
			out_dir = s.substr(4)
		elif s.begins_with("name="):
			name = s.substr(5)
		elif s == "nofilm=1":
			nofilm = true
		else:
			for m in ["chain", "cards", "joins", "count"]:
				if s.begins_with(m + "="):
					mode = m
					var v := s.substr(m.length() + 1)
					if v.begins_with("@"):
						v = FileAccess.get_file_as_string(v.substr(1)).strip_edges()
					toks = Array(v.split(",", false))
	if mode in ["joins", "count"]:
		nofilm = true
	await _setup()
	match mode:
		"chain":
			await _chain_film(toks, name)
		"cards":
			for tok in toks:   # a card may be two recordings back to back: 866+860
				await _chain_film(Array(str(tok).split("+", false)), "card_" + str(tok).replace("+", "_"), true)
		"joins":
			for pair in toks:
				await _join(str(pair))
		"count":
			await _count(toks)
		_:
			print("GROUNDVIEW1_FILM FAILED: no mode (chain= cards= joins= count=)")
			quit(1)
			return
	print("GROUNDVIEW1_FILM DONE %s %d" % [mode, toks.size()])
	quit(0)


func _setup() -> void:
	gv_vp = SubViewport.new()
	gv_vp.size = Vector2i(GV_W, GV_H)
	gv_vp.msaa_3d = Viewport.MSAA_4X
	gv_vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(gv_vp)
	var world := Node3D.new()
	gv_vp.add_child(world)
	if not nofilm:
		var ring := RingSet.new()
		world.add_child(ring)
		ring.build(5.5, 0.6)   # FightStage.RING_M / APRON_M
		for e in ring.find_children("*", "WorldEnvironment", true, false):
			(e as WorldEnvironment).environment.glow_enabled = false   # owner S597: no glow anywhere
	gv_cam = Camera3D.new()
	gv_cam.fov = FOV_V
	gv_cam.near = 0.05
	world.add_child(gv_cam)
	gv_cam.current = true
	for i in 2:
		var body := MH.load_fighter(MEN[i])
		world.add_child(body)
		MH.colour_trunks(body, TRUNKS[i])
		Kit.colour_vest(body, TOPS[i], 0.8)
		_mma_trim(body, TRUNKS[i].darkened(TRIM_DARKEN))
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		var pose: Node = Pose.attach(skel)
		pose.set("ik", false)
		pose.set("step_dt", 1.0 / FPS)   # a fixed step: the same numbers on every run
		gv_poses.append(pose)
		var sw := skel.global_transform
		gv_legs.append((sw * skel.get_bone_global_rest(skel.find_bone("LeftUpperLeg")).origin).distance_to(
			sw * skel.get_bone_global_rest(skel.find_bone("LeftFoot")).origin))
		_watch(skel, i)
	gv_player = Player.new()
	gv_player.set("contact", false)   # PURE: the recording, nothing laid on top
	gv_player.set("paused", true)     # in the tree (its transforms read right), moved only by seek()
	gv_player.set("_place_on", PURE_LAYERS)   # GROUNDFIX4: the whole-body placement is a display layer, not the data
	gv_player.set("_limbs_on", PURE_LAYERS)   # and so are GrappleLimbs' offsets
	gv_player.set("step_dt", GAME_STEP_S)     # pinned: no number may depend on the machine's frame time
	root.add_child(gv_player)
	gv_graph = Graph.new()
	gv_db = DB.load_db()
	await process_frame
	print("GV_ARM pure place=%s limbs=%s step=%.5f pose_step=%.5f contacts=%s" % [
		"on" if gv_player.get("_place_on") else "OFF", "on" if gv_player.get("_limbs_on") else "OFF",
		float(gv_player.get("step_dt")), float(gv_poses[0].get("step_dt")), "on" if gv_player.get("contact") else "OFF"])


## S602 GROUNDFIX4: a recording measured on its own - the player's carried layers back to rest and the pose memory emptied,
## so the pose drawn this frame is the DATA's own solve and never the last move's (groundfix1_check and the count arm call it).
func _fresh() -> void:
	gv_player.reset_layers()
	for p in gv_poses:
		p.set("_mem", {})


func _tok(tok: String) -> Dictionary:
	var idx := int(tok.rstrip("rl"))
	var tr: Dictionary = gv_graph.get_entry(idx)
	if idx < 0 or idx >= gv_db.size() or tr.is_empty():
		return {}
	var rev := tok.contains("r")
	var start: Variant = tr["to"] if rev else tr["from"]
	var land: Variant = tr["from"] if rev else tr["to"]
	var st_standing := start != null and BjjMatch.classify(gv_db[int(start)]["tags"]) == "standing"
	var ground := land == null or BjjMatch.classify(gv_db[int(land)]["tags"]) != "standing"
	return {"idx": idx, "rev": rev, "frames": gv_db[idx]["frames"], "title": Graph.clean(str(gv_db[idx]["title"])),
		"ground": ground, "lands": st_standing and ground}


## Pass 1 builds the plan (each stretch laid on the last one's end, as GrappleBrowser chains them) and measures the joins;
## pass 2 plays it back and films / measures every frame.
func _plan(toks: Array, card: bool) -> Dictionary:
	var plan: Array = []
	var joins: Array = []
	for i in toks.size():
		var m := _tok(str(toks[i]))
		if m.is_empty():
			print("GV MISSING ", toks[i])
			continue
		var frames: Array = m["frames"]
		var placed: Array
		if plan.is_empty():
			var g := (gv_db[int(m["idx"])] as Dictionary).duplicate()
			if bool(m["rev"]):
				var fr: Array = frames.duplicate()
				fr.reverse()
				g["frames"] = fr
			gv_player.play(g, gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
			placed = gv_player.seq["frames"]
			var hold := CARD_HOLD_S if card else START_HOLD_S
			plan.append({"frames": [placed[0], placed[0]], "times": PackedFloat32Array([0.0, hold]), "ground": card, "title": "hold"})
		else:
			var first: Array = frames.back() if bool(m["rev"]) else frames[0]
			var how: Dictionary = Graph.align(gv_player.shown_frame(), first)
			placed = Graph.placed(frames, how, bool(m["rev"]))
			joins.append({"to": str(toks[i]), "mismatch_m": snappedf(_mismatch(gv_player, placed[0]), 0.001),
				"align_err_m": snappedf(float(how["err"]), 0.001)})
		var times := Browser.move_times(placed, bool(m["lands"]))
		gv_player.play_frames(placed, times)
		gv_player.seek(gv_player.length_s())
		plan.append({"frames": placed, "times": times, "ground": card or bool(m["ground"]), "title": m["title"]})
	var last: Array = gv_player.shown_frame()
	plan.append({"frames": [last, last], "times": PackedFloat32Array([0.0, CARD_HOLD_S if card else END_HOLD_S]),
		"ground": plan.back()["ground"] if not plan.is_empty() else card, "title": "hold"})
	var js: Array = gv_player.joints_at(gv_player.length_s())
	return {"plan": plan, "joins": joins, "end_js": js}


func _chain_film(toks: Array, name: String, card: bool = false) -> Dictionary:
	_fresh()   # GROUNDFIX4: a chain / card measured on its own starts from the data, not from the last one's state
	var built := _plan(toks, card)
	var plan: Array = built["plan"]
	if plan.size() < 3:
		return {}
	var dir := out_dir.path_join(name)
	if not nofilm:
		DirAccess.make_dir_recursive_absolute(dir)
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
	rig = {"f": 0, "lin": 1.0 if card else 0.0, "out": 0, "out_worst": 0.0, "u": _heads_up(built["end_js"]),
		"rise_at": -1, "top_at": -1}
	# the side the camera stands on: across the pair, on the side whose climb ends with the top man's head up the screen
	var g0 := _tok(str(toks[0]))
	gv_player.play(gv_db[int(g0["idx"])], gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
	var js0: Array = gv_player.joints_at(0.0)
	var core := DB.joint("Core")
	var ax: Vector3 = (js0[1] as PackedVector3Array)[core] - (js0[0] as PackedVector3Array)[core]
	var side := Vector3(ax.z, 0.0, -ax.x).normalized()
	if side.length() < 0.5:
		side = Vector3.BACK
	if (-side).dot(rig["u"]) < 0.0:
		side = -side
	rig["side"] = side
	# the pair placed so the move's start and end sit either side of the ring's middle (a long drive stays off the ropes)
	var mid: Vector3 = (_mat_centre(js0) + _mat_centre(built["end_js"])) * 0.5
	var place := Transform3D(Basis.IDENTITY, Vector3(-mid.x, 0.0, -mid.z))
	for i in plan.size():
		var p: Dictionary = plan[i]
		if i == 0:
			gv_player.play({"frames": p["frames"]}, gv_poses, Player.pair_scale(gv_legs), place)
			gv_player.play_frames(p["frames"], p["times"])
			gv_player.seek(0.0)
			await _frame()
		else:
			gv_player.play_frames(p["frames"], p["times"])
		await _run(float(gv_player.length_s()), bool(p["ground"]), dir, tracks, tin, limb_depth)
	var n := int(rig["f"])
	var row := _numbers(tracks, PackedFloat32Array(), n / FPS)
	_inside_numbers(row, tin, limb_depth)
	var fails: Array = []
	if float(row["torso_in_m"]) > BAR_TORSO:
		fails.append("torso %.1f cm" % (float(row["torso_in_m"]) * 100.0))
	if float(row["limb_park_m"]) > BAR_PARK:
		fails.append("parked %.1f cm (%s)" % [float(row["limb_park_m"]) * 100.0, row["limb_park_at"]])
	if float(row["spike_m"]) > BAR_POP:
		fails.append("pop %.1f cm (%s)" % [float(row["spike_m"]) * 100.0, row["spike_at"]])
	var out := {"name": name, "toks": ",".join(toks), "titles": plan.map(func(x): return x["title"]).slice(1, plan.size() - 1),
		"frames": n, "torso_in_m": row["torso_in_m"], "limb_park_m": row["limb_park_m"], "limb_park_at": row["limb_park_at"],
		"pop_m": row["spike_m"], "pop_at": row["spike_at"], "jerk_p95": row["jerk_p95"], "pass": fails.is_empty(),
		"worst": "; ".join(fails), "joins": built["joins"], "out_frames": rig["out"], "margin_frames": int(rig.get("margin", 0)),
		"out_worst_px": snappedf(float(rig["out_worst"]), 0.1), "rise_at_s": snappedf(int(rig["rise_at"]) / FPS, 0.01),
		"top_at_s": snappedf(int(rig["top_at"]) / FPS, 0.01)}
	print("GV_JSON " + JSON.stringify(out))
	return out


func _run(length: float, ground: bool, dir: String, tracks: Array, tin: PackedFloat32Array, limb_depth: Dictionary) -> void:
	var steps := maxi(1, int(round(length * FPS)))
	for q in steps:
		var t := minf(float(q + 1) / FPS, length)
		gv_player.seek(t)
		var js: Array = gv_player.joints_at(t)
		_aim(js, ground)
		await _frame()
		var f := int(rig["f"])
		if not nofilm:
			gv_vp.get_texture().get_image().save_jpg(dir.path_join("f%04d.jpg" % f), 0.86)
		_in_frame(js)
		for w in 2:
			for k in TRACK.size():
				(tracks[w][k] as Array).append(_cache[w].get(TRACK[k], Vector3.ZERO))
		_inside(tin, limb_depth)
		rig["f"] = f + 1


## The top man's pelvis -> head on the mat: the direction that points up the screen from above.
func _heads_up(js: Array) -> Vector3:
	var core := DB.joint("Core")
	var head := DB.joint("Head")
	# the man on top = the higher HEAD (a turtled man's hips stand higher than the sprawling man's core)
	var top: PackedVector3Array = js[0] if (js[0] as PackedVector3Array)[head].y >= (js[1] as PackedVector3Array)[head].y else js[1]
	var u := Vector3(top[head].x - top[core].x, 0.0, top[head].z - top[core].z)
	if u.length() < 0.05:   # standing straight: along the pair, from the lower man to the top man
		var lo: PackedVector3Array = js[1] if top == js[0] else js[0]
		u = Vector3(top[core].x - lo[core].x, 0.0, top[core].z - lo[core].z)
	return u.normalized() if u.length() > 0.01 else Vector3.FORWARD


## The camera this frame: the side view and the top view each fitted to the bodies, blended by the eased climb.
func _aim(js: Array, ground: bool) -> void:
	var f := int(rig["f"])
	var k := 1.0 - exp(-1.0 / (FPS * LOOK_TAU_S))
	var kd := 1.0 - exp(-1.0 / (FPS * DIST_TAU_S))
	var lin_was := float(rig["lin"])
	rig["lin"] = move_toward(lin_was, 1.0 if ground else 0.0, 1.0 / (RISE_S * FPS))
	if lin_was == 0.0 and float(rig["lin"]) > 0.0 and int(rig["rise_at"]) < 0:
		rig["rise_at"] = f
	if float(rig["lin"]) >= 1.0 and lin_was < 1.0:
		rig["top_at"] = f
	var s := smoothstep(0.0, 1.0, float(rig["lin"]))
	var u: Vector3 = rig["u"]   # fixed: the landed position's top man, heads up (no roll while they scramble)
	var side: Vector3 = rig["side"]
	var tan_v := tan(deg_to_rad(FOV_V * 0.5))
	var tan_h := tan_v * float(GV_W) / float(GV_H)
	# side view: across the pair, extents along the screen's right and up
	var r_s := Vector3.UP.cross(side).normalized()
	var ex := _extent(js, r_s, Vector3.UP)
	var top_y := float(ex["hi"].y)
	var base := _mat_centre(js)
	var look_s := Vector3(base.x, 0.0, base.z) + r_s * (float(ex["mid"].x) - r_s.dot(Vector3(base.x, 0.0, base.z))) + Vector3.UP * clampf(top_y * 0.5, 0.3, 1.0)
	var d_s := maxf(float(ex["half"].x) / tan_h, (top_y * 0.5 + BODY_R) / tan_v) / OCC + 0.3
	# top view: extents along the screen's right (u x down) and up (u)
	var r_t := u.cross(Vector3.DOWN).normalized()
	var et := _extent(js, r_t, u)
	var look_t := Vector3(r_t.x, 0.0, r_t.z) * float(et["mid"].x) + u * float(et["mid"].y)
	look_t = Vector3(look_t.x, 0.2, look_t.z)
	var h_t := maxf(float(et["half"].x) / tan_h, float(et["half"].y) / tan_v) / OCC + 0.2
	if f == 0 or not rig.has("look_s"):
		rig["look_s"] = look_s
		rig["look_t"] = look_t
		rig["d_s"] = d_s
		rig["h_t"] = h_t
	rig["look_s"] = (rig["look_s"] as Vector3).lerp(look_s, k)
	rig["look_t"] = (rig["look_t"] as Vector3).lerp(look_t, k)
	rig["d_s"] = lerpf(float(rig["d_s"]), d_s, kd)
	rig["h_t"] = lerpf(float(rig["h_t"]), h_t, kd)
	var el := deg_to_rad(SIDE_ELEV_DEG)
	var ls: Vector3 = rig["look_s"]
	var pos_s: Vector3 = ls + side * float(rig["d_s"]) * cos(el) + Vector3.UP * float(rig["d_s"]) * sin(el)
	var lt: Vector3 = rig["look_t"]
	var pos_t: Vector3 = lt + Vector3.UP * float(rig["h_t"]) - u * TOP_OFF_M
	var q_s := Transform3D.IDENTITY.looking_at(ls - pos_s, Vector3.UP).basis.get_rotation_quaternion()
	var q_t := Transform3D.IDENTITY.looking_at(lt - pos_t, u).basis.get_rotation_quaternion()
	var aim := Transform3D(Basis(q_s.slerp(q_t, s)), pos_s.lerp(pos_t, s))
	# both men whole with the margin: as drawn from this camera, how far the farthest joint reaches toward the edge (1 = the
	# edge); the camera backs off along its line at once when they need room and closes in slowly (no pumping)
	var look: Vector3 = ls.lerp(lt, s)
	var zoom := 1.0
	for _it in 3:
		gv_cam.global_transform = Transform3D(aim.basis, look + (aim.origin - look) * zoom)
		zoom *= _reach(js)
	zoom = maxf(zoom, 1.0)
	rig["zoom"] = zoom if f == 0 or zoom > float(rig.get("zoom", 1.0)) else lerpf(float(rig["zoom"]), zoom, kd)
	gv_cam.global_transform = Transform3D(aim.basis, look + (aim.origin - look) * float(rig["zoom"]))


## As drawn from the camera now: the farthest joint's reach toward the picture's edge over the allowed (1 - margin).
func _reach(js: Array) -> float:
	var need := 0.0
	for w in 2:
		for p in (js[w] as PackedVector3Array):
			if gv_cam.is_position_behind(p):
				return 1.5
			var sp := gv_cam.unproject_position(p)
			need = maxf(need, maxf(absf(sp.x - GV_W * 0.5) / (GV_W * 0.5), absf(sp.y - GV_H * 0.5) / (GV_H * 0.5)) / (1.0 - MARGIN_EDGE))
	return maxf(need, 0.05)


func _mat_centre(js: Array) -> Vector3:
	var core := DB.joint("Core")
	return ((js[0] as PackedVector3Array)[core] + (js[1] as PackedVector3Array)[core]) * 0.5


## Both men's joints along two axes (on the mat plane for the top view): low / high / middle / half spread, with the body.
func _extent(js: Array, ax: Vector3, ay: Vector3) -> Dictionary:
	var lo := Vector2(INF, INF)
	var hi := Vector2(-INF, -INF)
	var hy := -INF
	for w in 2:
		for p in (js[w] as PackedVector3Array):
			var v := Vector2(ax.dot(p), ay.dot(p))
			lo = lo.min(v)
			hi = hi.max(v)
			hy = maxf(hy, p.y)
	lo -= Vector2.ONE * BODY_R
	hi += Vector2.ONE * BODY_R
	return {"mid": (lo + hi) * 0.5, "half": (hi - lo) * 0.5, "hi": Vector3(0, hy, 0)}


## Every joint (plus the body around it) inside the picture? Counts the frames that are not and the worst overshoot (px).
func _in_frame(js: Array) -> void:
	var worst := 0.0
	var edge := 0.0
	for w in 2:
		for p in (js[w] as PackedVector3Array):
			if gv_cam.is_position_behind(p):
				worst = maxf(worst, 999.0)
				continue
			var sp := gv_cam.unproject_position(p)
			worst = maxf(worst, maxf(maxf(-sp.x, sp.x - GV_W), maxf(-sp.y, sp.y - GV_H)))
			edge = maxf(edge, maxf(absf(sp.x - GV_W * 0.5) / (GV_W * 0.5), absf(sp.y - GV_H * 0.5) / (GV_H * 0.5)))
	if edge > 1.0 - MARGIN_EDGE + 0.01:
		rig["margin"] = int(rig.get("margin", 0)) + 1
	if worst > 0.0:
		rig["out"] = int(rig["out"]) + 1
		rig["out_worst"] = maxf(float(rig["out_worst"]), worst)


## How far card b's first keyframe, laid on card a's last, sits from it: the join a chain of cards must cross.
func _join(pair: String) -> void:
	var ab := pair.split(":")
	var a := _tok(ab[0])
	var b := _tok(ab[1])
	if a.is_empty() or b.is_empty():
		print("GV MISSING ", pair)
		return
	var built := _plan([ab[0]], true)
	var first: Array = (b["frames"] as Array).back() if bool(b["rev"]) else (b["frames"] as Array)[0]
	var how: Dictionary = Graph.align(gv_player.shown_frame(), first)
	var placed: Array = Graph.placed(b["frames"], how, bool(b["rev"]))
	await process_frame
	print("GV_JOIN " + JSON.stringify({"a": ab[0], "b": ab[1], "mismatch_m": snappedf(_mismatch(gv_player, placed[0]), 0.001),
		"align_err_m": snappedf(float(how["err"]), 0.001), "swap": how["swap"], "mirror": how["mirror"]}))
	built.clear()


## Every move alone, pure, on the men (the count of item 5): the same numbers and bars as the films.
func _count(ids: Array) -> void:
	var passed := 0
	for id in ids:
		var m := _tok(str(id))
		if m.is_empty():
			print("GV MISSING ", id)
			continue
		var seq: Dictionary = gv_db[int(m["idx"])]
		_fresh()   # GROUNDFIX4: every move alone (the count's numbers no longer depend on the order of the ids)
		gv_player.play(seq, gv_poses, Player.pair_scale(gv_legs), Transform3D.IDENTITY)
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
		var n := int(ceil(length / speed * FPS)) + 1
		for f in n:
			gv_player.seek(minf(float(f) / FPS * speed, length))
			await _frame()
			for w in 2:
				for k in TRACK.size():
					(tracks[w][k] as Array).append(_cache[w].get(TRACK[k], Vector3.ZERO))
			_inside(tin, limb_depth)
		var row := _numbers(tracks, PackedFloat32Array(), length / speed)
		_inside_numbers(row, tin, limb_depth)
		var ok := float(row["torso_in_m"]) <= BAR_TORSO and float(row["limb_park_m"]) <= BAR_PARK and float(row["spike_m"]) <= BAR_POP
		passed += 1 if ok else 0
		print("GV_COUNT_JSON " + JSON.stringify({"id": int(m["idx"]), "title": m["title"], "tags": gv_db[int(m["idx"])].get("tags", []),
			"torso_in_m": row["torso_in_m"], "limb_park_m": row["limb_park_m"], "limb_park_at": row["limb_park_at"],
			"pop_m": row["spike_m"], "pass": ok}))
	print("GV_COUNT passed %d of %d" % [passed, ids.size()])
