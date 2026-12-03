extends "res://tools/pics2d_bob.gd"
## THINKLIFE1 (S596, ops/research/TASK_THINKLIFE1.md): the men are ALIVE while the player thinks. Owner, 3 Dec: "the fighters do
## need to be alive when player things maybe let exchange some punches"; "make it look real, the fighters as i asked can hop
## while player thinks". Each run here is ONE wait move done by both men at once on the guard spots at Long; layers=1 solo=1
## cuts each man into his own layer (life_<move>_blue / _red), and the ring (Fight4Life.gd) plays each man's moves on his own
## clock, by his style - never in step with the other.
## TWO KINDS OF RUN:
##   the game's own wait vocabulary (scripts/fight3d/v2/ChoreoWait.gd BEATS / FIDGETS, GuardLife.gd KINDS - tuned on the 3D
##   films S503-S531 with the critics: "a pawing lead hand (20-30 cm out and back, 6-8 frames) every 1.5-3 s, a feint every
##   2-4 s", "a pressure fighter and an out-boxer should wait differently"): the paw, four feints, three Punch Pro fidgets,
##   two weaves - each from the guard, through the player's join, and back home with JOIN_HOME (the feint run's own way).
##   a RHYTHM layer over the held guard (the Bob modifier of pics2d_bob.gd, widened here: heels, chest, head): hop (the out-
##   fighter on his toes, ~2.2 a second), stalk (the pressure fighter flat-footed, the weight rocking front foot to back,
##   the shoulders rolling), sit (the counter-puncher still and sitting, breathing). Feet pinned: the toes never move.
##   same command as pics2d_anim.gd with --script res://tools/pics2d_life.gd -- <out_dir> art=toon set=m south=blue layers=1 solo=1 [only=life_hop,...]
## Prints LIFE_GATE <run>: toes and head movement per man.

## [clip, to_s (the take is pulled home from here; 0 = played whole), kind, picture times]
const TAKES := {
	"paw": ["pro_left_jab_b", 0.20, "feint", [0.0, 0.07, 0.13, 0.20, 0.27, 0.36, 0.46]],
	"jabfeint": ["pro_left_jab_b", 0.12, "feint", [0.0, 0.06, 0.12, 0.19, 0.27, 0.37]],
	"crossfeint": ["pro_right_cross", 0.15, "feint", [0.0, 0.07, 0.15, 0.22, 0.30, 0.40]],
	"bodyfeint": ["pro_body_shot", 0.24, "feint", [0.0, 0.08, 0.16, 0.24, 0.32, 0.42, 0.52]],
	"level": ["pro_quick_weave", 0.22, "feint", [0.0, 0.08, 0.16, 0.22, 0.30, 0.40, 0.50]],
	"fidget2": ["pro_idle_fidget_v2", 0.0, "fidget", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.84, 0.96]],
	"fidget7": ["pro_idle_fidget_v7", 0.0, "fidget", [0.0, 0.09, 0.18, 0.27, 0.36, 0.45, 0.54, 0.63, 0.72, 0.81, 0.90, 0.99, 1.08, 1.2, 1.32]],
	"fidget3": ["pro_idle_fidget_v3", 0.0, "fidget", [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.92, 2.04]],
	"weave_l": ["pro_left_weave", 0.0, "defence", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.80, 0.88, 1.0, 1.12]],
	"weave_r": ["pro_right_weave", 0.0, "defence", [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.48, 0.56, 0.64, 0.72, 0.80, 0.88, 1.0, 1.12]],
	# THINKLIFE2 (S596 critic: "no reaction when the other paws"): the start of a cover and of a pull, 3 pictures out and home
	"flinch": ["pro_idle_to_block", 0.2, "defence", [0.0, 0.06, 0.12, 0.18, 0.26, 0.36, 0.48]],
	"pull": ["pro_back_dodge", 0.18, "defence", [0.0, 0.06, 0.12, 0.18, 0.26, 0.36, 0.48]],
}
## THINKLIFE2 (S596 critic: "feet bolted, no micro-steps"): the step takes (pics2d_anim_more STEPS) done by BOTH men at once,
## each cut to his own layer - row -> [step, the range it ends on (m in from Long), ranged (pics2d_anim_more._step_run)].
## The ring chains two (in then back out, or out then back in), so a man always comes back to his range's spot.
const STEPRUNS := {
	"in3": ["step_in", 0.0, false],        # from a step outside Long onto Long
	"in2": ["step_in", RANGE_MID_M, true],   # Long -> Mid
	"in1": ["step_in", RANGE_INSIDE_M, true],   # Mid -> Close
	"out4": ["back_off", 0.0, false],      # Long -> a step outside
	"out3": ["back_off", RANGE_LONG_M, true],   # Mid -> Long
	"out2": ["back_off", RANGE_MID_M, true],    # Close -> Mid
}
## THINKLIFE3 (THINKLIFE2's "circling: the out-fighter circles"; the S596 frame critic: "nobody circles"): the v2 side-step
## takes on our rig (scripts/fight3d/v2/StepClips.gd REFIT st_l_m / st_r_m: Mixamo Medium_Left / Medium_Right_Boxing_Side_Step,
## refitted onto the guard's stance, ~0.34 m each) done by BOTH men at once and cut one man a layer, as STEPRUNS. The body is
## carried across the ring line (toward or away from the camera) by the share of the take's own hip travel; sider starts
## where sidel ended, so the pair brings him home. row -> [take, starts where this take ended (or "")]
const SIDERUNS := {"sidel": ["st_l_m", ""], "sider": ["st_r_m", "st_l_m"]}
## the rhythm loops: cycle s, pictures, and the wave of each part over one cycle p = 0..TAU (metres / degrees):
## up = the hips rise onto the toes, dip = the knees bend, heel = the heels lift (the toes stay), sway = forward (+) / back,
## roll = the shoulders turn, nod = the head tips forward. Numbers: a bounce on the toes ~2 a second (the brief; GuardLife
## TEMPO 0.93-1.08 of a 2 s guard loop), 2-4 cm of height (BOB_DIP 2.6 cm read as "barely moving" on the first strips).
const LOOPS := {
	# THINKLIFE3 (the frame critic on THINKLIFE2's film: "no bounce, rocking or breathing can be seen", "a few pixels of torso
	# sway"): at the ring's scale (~150 px a metre on a 1920 screen) 3 cm is 4-5 px. Bigger where the gate allows: the hop's
	# hips 4.5 cm, the stalk's rock 7 cm, the breath deeper; the toes stay inside TOE_M, the head inside HEAD_M.
	"hop": {"cycle": 0.46, "n": 10, "up": 0.045, "dip": 0.035, "heel": 0.035, "sway": 0.02, "roll": 4.0, "nod": 2.5},
	"stalk": {"cycle": 1.0, "n": 16, "up": 0.0, "dip": 0.025, "heel": 0.0, "sway": 0.07, "roll": 6.0, "nod": 3.5},
	"sit": {"cycle": 1.5, "n": 12, "up": 0.0, "dip": 0.022, "heel": 0.0, "sway": -0.02, "roll": 3.0, "nod": -3.5},
	# THINKLIFE2 (the brief: "tired men slow to ~1.2 bounces a second and drop the lead hand a little"): drop = rad the lead
	# upper arm hangs lower (~0.2 rad = the glove ~9 cm down), breathing deeper
	"hopt": {"cycle": 0.83, "n": 14, "up": 0.018, "dip": 0.028, "heel": 0.02, "sway": 0.012, "roll": 2.5, "nod": 2.0, "drop": 0.28},
	"stalkt": {"cycle": 1.4, "n": 16, "up": 0.0, "dip": 0.022, "heel": 0.0, "sway": 0.035, "roll": 3.5, "nod": 2.5, "drop": 0.28},
	"sitt": {"cycle": 1.9, "n": 14, "up": 0.0, "dip": 0.024, "heel": 0.0, "sway": -0.015, "roll": 2.0, "nod": -3.0, "drop": 0.28},
}
## S596 video critic on the first loops (6 / 8 / 8 pictures, hop 2.2 cm): "a 3-pose ping-pong bounce", "~7 updates a second read
## as stutter", "head, torso, hips and gloves move as one rigid brick", "no heel lift": more pictures a cycle (10 / 16 / 12, 20-24
## a second at the page's pace), a bigger hop with the heels up 3.5 cm, and the chest and head a little behind the hips (LAG).
const LAG := 0.6   # rad of the cycle the shoulders and head trail the hips
const TOE_M := 0.025     # bar: a toe this near where the guard has it (the feet are pinned; a heel lift rolls the ball of the foot
                         # about the ankle: 1.8 cm at a 3 cm lift, 2.4 cm at the 3.5 cm the critic's "no heel lift" asked for -
                         # ~5 px at the ring's scale)
const HEAD_M := 0.09     # bar: the head inside this of the guard's (a rhythm, not a duck)


class Life extends Bob:
	var heel := 0.0          # m the heels lift (the toes stay)
	var roll := 0.0          # rad the chest turns about the up axis
	var nod := 0.0           # rad the neck tips forward
	var fwd := Vector3.ZERO  # world, his forward
	var chest := -1
	var neck := -1
	var toes: Array = []     # [left, right] toe bones (-1 none)
	var drop := 0.0          # THINKLIFE2: rad the lead upper arm hangs lower (tired)
	var arm := [-1, -1]      # [LeftUpperArm, LeftLowerArm]

	func _process_modification() -> void:
		var skel := get_skeleton()
		if skel == null or hips < 0:
			return
		var xf := skel.global_transform
		if dip != 0.0 or sway != Vector3.ZERO or heel != 0.0:
			var ankles: Array = legs.map(func(ids): return skel.get_bone_global_pose(ids[2]).origin)
			var up_s := (xf.basis.inverse() * Vector3.UP)
			var move := xf.basis.inverse() * (Vector3(0.0, -dip, 0.0) + sway)
			var parent := skel.get_bone_parent(hips)
			var pb := skel.get_bone_global_pose(parent).basis if parent >= 0 else Basis.IDENTITY
			skel.set_bone_pose_position(hips, skel.get_bone_pose_position(hips) + pb.inverse() * move)
			for i in legs.size():
				var lift := Quaternion.IDENTITY
				if heel > 0.0 and int(toes[i]) >= 0:   # the foot turns about its ankle so the toe stays where it stood
					var was: Vector3 = skel.get_bone_global_pose(toes[i]).origin - (ankles[i] as Vector3)
					var want: Vector3 = was - up_s * heel
					lift = Quaternion(was.normalized(), want.normalized())
				_reach2(skel, legs[i], (ankles[i] as Vector3) + up_s * heel, lift)
		var fwd_s := (xf.basis.inverse() * fwd).normalized() if fwd != Vector3.ZERO else Vector3.ZERO
		var up_n := (xf.basis.inverse() * Vector3.UP).normalized()
		if roll != 0.0 and chest >= 0:
			_turn(skel, chest, up_n, roll)
		if nod != 0.0 and neck >= 0 and fwd_s != Vector3.ZERO:
			_turn(skel, neck, fwd_s.cross(up_n).normalized(), -nod)
		if drop != 0.0 and int(arm[0]) >= 0 and int(arm[1]) >= 0:   # the upper arm turned toward straight down
			var dir := (skel.get_bone_global_pose(arm[1]).origin - skel.get_bone_global_pose(arm[0]).origin).normalized()
			var ax := dir.cross(-up_n)
			if ax.length() > 1e-4:
				_turn(skel, arm[0], ax.normalized(), drop)
		seen = [xf * skel.get_bone_global_pose(head).origin, xf * skel.get_bone_global_pose(toes[0] if int(toes[0]) >= 0 else legs[0][2]).origin,
			xf * skel.get_bone_global_pose(toes[1] if int(toes[1]) >= 0 else legs[1][2]).origin]

	## Bob._reach with the foot's global turn changed by `lift` (computed here: the skeleton's global poses read stale
	## between two sets inside a modifier, so nothing is read back after a set)
	func _reach2(skel: Skeleton3D, ids: Array, target: Vector3, lift: Quaternion) -> void:
		var hg := skel.get_bone_global_pose(ids[0])
		var kg := skel.get_bone_global_pose(ids[1])
		var ag := skel.get_bone_global_pose(ids[2])
		var h := hg.origin
		var k := kg.origin
		var a := ag.origin
		var l1 := (k - h).length()
		var l2 := (a - k).length()
		var to := target - h
		if l1 < 1e-5 or l2 < 1e-5 or to.length() < 1e-5:
			return
		var d := clampf(to.length(), absf(l1 - l2) + 1e-3, (l1 + l2) * 0.999)
		var dir := to.normalized()
		var n := (k - h).cross(a - h)
		if n.length() < 1e-6:
			n = hg.basis.x
		n = n.normalized()
		var perp := n.cross(dir).normalized()
		if (k - h).dot(perp) < 0.0:
			perp = -perp
		var ca := clampf((l1 * l1 + d * d - l2 * l2) / (2.0 * l1 * d), -1.0, 1.0)
		var k2 := h + (dir * ca + perp * sqrt(1.0 - ca * ca)) * l1
		var t2 := h + dir * d
		var foot := lift * ag.basis.get_rotation_quaternion()
		var turn := Quaternion((k - h).normalized(), (k2 - h).normalized())
		var q1 := turn * hg.basis.get_rotation_quaternion()
		var shin := (turn * (a - k)).normalized()
		var q2 := Quaternion(shin, (t2 - k2).normalized()) * turn * kg.basis.get_rotation_quaternion()
		var parent := skel.get_bone_parent(ids[0])
		var qp := skel.get_bone_global_pose(parent).basis.get_rotation_quaternion() if parent >= 0 else Quaternion.IDENTITY
		skel.set_bone_pose_rotation(ids[0], (qp.inverse() * q1).normalized())
		skel.set_bone_pose_rotation(ids[1], (q1.inverse() * q2).normalized())
		skel.set_bone_pose_rotation(ids[2], (q2.inverse() * foot).normalized())

	func _turn(skel: Skeleton3D, bone: int, axis: Vector3, ang: float) -> void:
		var g := skel.get_bone_global_pose(bone).basis.get_rotation_quaternion()
		var parent := skel.get_bone_parent(bone)
		var qp := skel.get_bone_global_pose(parent).basis.get_rotation_quaternion() if parent >= 0 else Quaternion.IDENTITY
		skel.set_bone_pose_rotation(bone, (qp.inverse() * Quaternion(axis, ang) * g).normalized())


var lifes: Array = []


func _run() -> void:
	if _arg("layers", "0") == "1":   # pics2d_anim._run's own set-up (this _run replaces it): the part mask and the solo views
		layer_mask = LMask.new(root, stage, cam, sv)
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
	for i in 2:
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var b := Life.new()
		b.name = "ThinkLife"
		b.hips = skel.find_bone("Hips")
		b.head = skel.find_bone("Head")
		b.chest = skel.find_bone("Chest")
		b.neck = skel.find_bone("Neck")
		b.toes = [skel.find_bone("LeftToes"), skel.find_bone("RightToes")]
		b.arm = [skel.find_bone("LeftUpperArm"), skel.find_bone("LeftLowerArm")]
		for leg in [["LeftUpperLeg", "LeftLowerLeg", "LeftFoot"], ["RightUpperLeg", "RightLowerLeg", "RightFoot"]]:
			b.legs.append((leg as Array).map(func(n): return skel.find_bone(str(n))))
		skel.add_child(b)
		lifes.append(b)
	for key in LOOPS:
		if _want("life_" + str(key)):
			await _loop_run(str(key), "life_" + str(key))
	for key in TAKES:
		if _want("life_" + str(key)):
			await _take_run(str(key), "life_" + str(key))
	for key in STEPRUNS:
		if _want("life_" + str(key)):
			await _step_both(str(key), "life_" + str(key))
	for key in SIDERUNS:
		if _want("life_" + str(key)):
			await _side_both(str(key), "life_" + str(key))
	_finish()


func _life_off() -> void:
	for b in lifes:
		b.dip = 0.0
		b.sway = Vector3.ZERO
		b.heel = 0.0
		b.roll = 0.0
		b.nod = 0.0
		b.drop = 0.0


## one rhythm picture at time t: each man the same wave (each is cut into his own layer; the ring sets the phases)
func _life_at(L: Dictionary, t: float) -> void:
	var p := TAU * t / float(L.cycle)
	for i in 2:
		var b: Life = lifes[i]
		b.fwd = (_node(i).global_transform.basis.z * Vector3(1, 0, 1)).normalized()
		var s := sin(p)
		var c := 0.5 * (1.0 - cos(p))
		if float(L.up) > 0.0:   # on the toes: up while the heels lift, the knees give on the way down
			b.dip = -float(L.up) * maxf(0.0, s) + float(L.dip) * maxf(0.0, -s)
			b.heel = float(L.heel) * maxf(0.0, s)
		else:
			b.dip = float(L.dip) * c
			b.heel = 0.0
		b.sway = b.fwd * float(L.sway) * (s if float(L.sway) > 0.0 else c)
		b.roll = deg_to_rad(float(L.roll)) * sin(p - LAG)
		b.nod = deg_to_rad(float(L.nod)) * (sin(p - LAG) if float(L.nod) > 0.0 else 0.5 * (1.0 - cos(p - LAG)))
		b.drop = float(L.get("drop", 0.0)) * (0.85 + 0.15 * c)   # the hand sags a little more as he breathes in


func _loop_run(key: String, name: String) -> void:
	var L: Dictionary = LOOPS[key]
	var times: Array = []
	for k in int(L.n):
		times.append(snappedf(float(L.cycle) * k / float(L.n), 0.001))
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		return []
	await _solo_at(build, Callable(), 0.0)
	await process_frame
	_aim([0, 1])
	await process_frame
	var ref := _bob_read_life()
	var worst := [[0.0, 0.0], [0.0, 0.0]]
	var files: Array = []
	for t in times:
		_life_at(L, float(t))
		for _k in 2:
			await process_frame
		var now := _bob_read_life()
		for i in 2:
			worst[i][0] = maxf(worst[i][0], (now[i][0] as Vector3).distance_to(ref[i][0]))
			worst[i][1] = maxf(worst[i][1], maxf((now[i][1] as Vector3).distance_to(ref[i][1]), (now[i][2] as Vector3).distance_to(ref[i][2])))
		var f := "%s_%d" % [name, files.size()]
		if not await _frame(f):
			refused += 1
			_life_off()
			return
		files.append(f + ".png")
	_life_off()
	var fails: Array = []
	for i in 2:
		if worst[i][0] > HEAD_M:
			fails.append("%s head %.3f m from the guard's (bar %.2f)" % [["red", "blue"][i], worst[i][0], HEAD_M])
		if worst[i][1] > TOE_M:
			fails.append("%s toe %.3f m off the guard's (bar %.3f)" % [["red", "blue"][i], worst[i][1], TOE_M])
	print("LIFE_GATE %s: red head %.3f toe %.4f, blue head %.3f toe %.4f m %s" % [name, worst[0][0], worst[0][1], worst[1][0], worst[1][1], "PASS" if fails.is_empty() else "FAIL " + "; ".join(PackedStringArray(fails))])
	if not fails.is_empty():
		failed.append(name)
	runs[name] = {"files": files, "offs": times, "contact": -1, "clip": "guard+" + key, "loop": L.cycle, "gate_fails": fails}
	print("PICS2D_ANIM %s = guard + %s, %d frames" % [name, key, files.size()])
	_save()


func _bob_read_life() -> Array:
	var out: Array = []
	for i in 2:
		var sc: float = _node(i).scale.x
		var s: Array = lifes[i].seen
		out.append([(s[0] as Vector3) / sc, (s[1] as Vector3) / sc, (s[2] as Vector3) / sc])
	return out


## a wait take by both men from their guard: through the player's join, pulled home at to_s (0 = whole), as the feint run
func _take_run(key: String, name: String) -> void:
	var T: Array = TAKES[key]
	var clip := str(T[0])
	if not _has(0, clip) or not _has(1, clip):
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var to_s: float = float(T[1]) if float(T[1]) > 0.0 else ap.get_animation(clip).length - 0.02
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		var ev: Array = []
		for i in 2:
			var who: int = i
			ev.append([0.0, func() -> void: stage.v2._play(who, clip, 0.0, str(T[2]), false)])
			ev.append([to_s, func() -> void:
				stage.v2._join_next = Player2.JOIN_HOME
				stage.v2.guard(who)])
		return ev
	await _solo(name, clip, T[3], build)


## THINKLIFE2: a step take by both men at once (pics2d_anim_more._step_run's carry, for each man): the take played on the
## spot, each body carried along the line by the share of its hip travel made so far; each man cut to his own layer.
func _step_both(key: String, name: String) -> void:
	var S: Array = STEPRUNS[key]
	var skey := str(S[0])
	var clip: String = STEPS[skey][0]
	if not _has(0, clip) or not _has(1, clip):
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var way := float(STEPS[skey][1])
	var dist := float(STEPS[skey][2])
	var end_in := float(S[1])
	var froms: Array = []
	var toward: Array = []
	for who in 2:
		toward.append(axis * (1.0 if who == 0 else -1.0))
		var from: Vector3 = home_t[who].origin - ((toward[who] as Vector3) * dist if way > 0.0 else Vector3.ZERO)
		if bool(S[2]):
			var ins := [RANGE_LONG_M, RANGE_MID_M, RANGE_INSIDE_M]
			var at := ins.find(end_in)
			var start_in: float = end_in - way * dist
			if at >= 0:
				start_in = float(ins[at - 1]) if way > 0.0 and at > 0 else (float(ins[at + 1]) if way < 0.0 and at < 2 else start_in)
			from = home_t[who].origin + (toward[who] as Vector3) * start_in
		froms.append(from)
	var start_in0: float = (froms[0] as Vector3 - home_t[0].origin).dot(toward[0])
	var travel: float = absf(end_in - start_in0) if bool(S[2]) else float(STEPS[skey][2])
	var path := RootPath.of(ap.get_animation(clip))
	var len := ap.get_animation(clip).length
	var times := STEP_T.filter(func(t) -> bool: return float(t) <= len)
	var span := [1.0]
	if skey == "back_off" and not path.is_empty() and not times.is_empty():
		var whole0 := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
		if whole0.length() > 0.01:
			span[0] = clampf((RootPath.at(path, float(times.back())) - RootPath.at(path, 0.0)).dot(whole0) / whole0.length_squared(), 0.5, 1.0)
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		for who in 2:
			_node(who).global_position = froms[who]
		for f in 20:
			await process_frame
		return [[0.0, func() -> void:
			for who in 2:
				stage.v2._play(who, clip, 0.0, "step", false)]]
	var each := func(_t: float) -> void:
		var pos := ap.current_animation_position if str(ap.current_animation) == clip else len
		var frac := smoothstep(0.17 * len, 0.82 * len, pos)
		if not path.is_empty():
			var whole := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
			if whole.length() > 0.01:
				frac = clampf((RootPath.at(path, pos) - RootPath.at(path, 0.0)).dot(whole) / whole.length_squared(), 0.0, 1.0)
		frac = minf(frac / span[0], 1.0)
		for who in 2:
			_node(who).global_position = (froms[who] as Vector3) + (toward[who] as Vector3) * way * travel * frac
	await _solo(name, clip, times, build, each)
	print("LIFE_STEP %s: %s carried %.3f m each" % [name, clip, travel])


## THINKLIFE3: where man who's body goes over the whole of a side-step take (world, on the canvas): the take's hip travel
## (RootPath, the skeleton's space) turned into the world by the skeleton's transform
func _side_way(who: int, clip: String) -> Vector3:
	var ap: AnimationPlayer = stage.boxers[0]["ap"]   # the take's path is kept on one man's copy only (the other read 0): his body's own way
	var path := RootPath.of(ap.get_animation(clip))
	if path.is_empty():
		return Vector3.ZERO
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	return RootPath.world(skel.global_transform.basis, RootPath.at(path, 99.0) - RootPath.at(path, 0.0))


## THINKLIFE3: a side-step take by both men at once, each carried across the ring line by the share of its hip travel
func _side_both(key: String, name: String) -> void:
	var S: Array = SIDERUNS[key]
	var clip := str(S[0])
	if not _has(0, clip) or not _has(1, clip):
		print("LIFE_SIDE %s: no take %s" % [name, clip])
		return
	var ap: AnimationPlayer = stage.boxers[0]["ap"]
	var len := ap.get_animation(clip).length
	var times: Array = []
	for k in 9:
		times.append(snappedf(len * k / 8.0, 0.001))
	var path := RootPath.of(ap.get_animation(clip))
	var froms: Array = []
	var ways: Array = []
	for who in 2:
		froms.append(home_t[who].origin + (_side_way(who, str(S[1])) if str(S[1]) != "" else Vector3.ZERO))
		ways.append(_side_way(who, clip))
	var build := func() -> Array:
		_life_off()
		await _home_guard()
		for who in 2:
			_node(who).global_position = froms[who]
		for f in 20:
			await process_frame
		return [[0.0, func() -> void:
			for who in 2:
				stage.v2._play(who, clip, 0.0, "step", false)]]
	var each := func(_t: float) -> void:
		var pos := ap.current_animation_position if str(ap.current_animation) == clip else len
		var frac := smoothstep(0.1 * len, 0.9 * len, pos)
		if not path.is_empty():
			var whole := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
			if whole.length() > 0.01:
				frac = clampf((RootPath.at(path, pos) - RootPath.at(path, 0.0)).dot(whole) / whole.length_squared(), 0.0, 1.0)
		for who in 2:
			_node(who).global_position = (froms[who] as Vector3) + (ways[who] as Vector3) * frac
	await _solo(name, clip, times, build, each)
	print("LIFE_SIDE %s: %s carried blue %.3f red %.3f m, along the ring line %.3f / %.3f" % [name, clip, (ways[1] as Vector3).length(),
		(ways[0] as Vector3).length(), absf((ways[1] as Vector3).dot(axis)), absf((ways[0] as Vector3).dot(axis))])
