extends "res://tools/pics2d_anim_more.gd"
## HEADPICS1 (S560-S561, ops/research/TASK_HEADPICS1.md): THE HEAD MOVES OF head.html IN PICTURES. head.html plays four head
## moves on the feet switch (slip, roll, lean back = pull, slip in) and a punch they make miss showed the plain "missed" run.
##   <col>_<punch>_slipped   the jab / cross, the other man SLIPS
##   <col>_<punch>_rolled    the lead hook / overhand (the rear hook take, as the page borrows it), he ROLLS: pro_*_weave
##   <col>_<punch>_leaned    the jab / cross / lead hook / overhand, he LEANS BACK: pro_back_dodge
##   <col>_slip_in[_r2|_r1]  the st_in_m step with the slip's lean on the way in; drawn as the steps are
## <col> is the PUNCHER's corner (the page's runOf: blue_jab_slipped = blue's jab, red slips it); a slip in is the stepper's.
## STAGING (S561, after two tries read as "he stood too far away"): the plain missed run gives the other man ground until the
## glove is clear of his face, so the punch fell 0.11-0.33 m short of where the head had been. A head move is the opposite: the
## punch is thrown AT the head (the puncher stands where his glove goes through the place the head is in the guard) and the
## head is not there any more. Nothing is given, nobody steps.
## THE SLIP IS A LEAN, NOT A TAKE: pro_left/right_dodge step 0.3-0.6 m across the line (ChoreoReact, S531 "NO SIDE DODGE";
## try 1: his boot at his own knee, it read as a duck). The slip here is the guard with the trunk leant off the line toward
## the camera and a little in, from the Spine bone up (the gloves ride with it: the guard stays), eased in before the contact
## and out after it - a SkeletonModifier3D, so no take is changed and nothing is saved. slip=take plays R.WEAVE_STRAIGHT instead.
## Printed per run: HEAD_GATE <run> gap_m (the glove to his head on the picture, at the contact) over_m (the glove's front
## over the top of his head) drop_m (a roll: how far his head went down) passes_m (how far the glove gets past the place his head WAS) ear_m (his rear glove ahead
## of his head bone) turn_deg (his shoulders off square to the line) foot_y (his lowest foot bone over the canvas).
##   same command as pics2d_anim.gd with --script res://tools/pics2d_head.gd -- <out_dir> art=toon set=m south=blue [only=...]

const HEAD_RUNS := {"jab_slipped": ["jab", "slip"], "cross_slipped": ["cross", "slip"], "lead_hook_rolled": ["lead_hook", "roll"],
	"overhand_rolled": ["rear_hook", "roll"], "jab_leaned": ["jab", "pull"], "cross_leaned": ["cross", "pull"],
	"lead_hook_leaned": ["lead_hook", "pull"], "overhand_leaned": ["rear_hook", "pull"],
	"body_jab_slipped": ["body_jab", "slip"], "rear_hook_rolled": ["rear_hook", "roll"], "body_hook_rolled": ["body_hook", "roll"]}   # ROLLPIC1
const KIND := {"slip": "weave", "roll": "weave", "pull": "pull"}
const GAP_M := 0.12        # the task's bar: the head this far off the glove on the picture
const ROLL_DROP_M := 0.20  # a roll: his head this far under where it was in the guard (try 4: pro_left_weave left him standing)
const ROLL_TAKE := "pro_right_weave"   # the duck that goes down on both men; pro_left_weave's head goes UP (clip_db head_dir y +0.88)
const EAR_M := 0.05        # GUARDEAR1: the rear glove ahead of the ear line
const TURN_MAX_DEG := 75.0 # past this his back is turning to the camera / the other man
const FOOT_MIN_Y := -0.03  # a foot bone under the canvas
const FOOT_MAX_Y := 0.12   # both feet over this = he floats
## Where the glove's front ends, in m past the front of his face in the guard. A slip and a roll: THROUGH the place his head
## was. A lean back: SHORT of it - he sways 0.2 m and his own gloves ride in front of his face, so a punch thrown through
## the old place ended on his gloves and read as a block (tries 3 and 4); it stops in the air in front of him instead.
const THROUGH_M := {"slip": 0.13, "lean": 0.13, "roll": 0.10, "pull": -0.14}

var slip_deg := [22.0, 5.0]     # the slip: degrees toward the camera, degrees in toward the other man
var slipin_deg := [18.0, 8.0]  # the slip in: the same lean, deeper in, at the middle of the step
var head_kind := ""
var head_m := {}
var head_was := Vector3.INF
var head_rows := {}
var leans: Array = [null, null]
var lean_step := -1   # the boxer whose step in carries the slip
## GLIDE2 (S562, owner: "the distance between fighters is not consistant when clips play"; "i select hold your ground yet the
## animation showed my fighter moving"): range=<1|2|3> makes the head-move runs at a page range, as GLIDE1 does for the
## punches (pics2d_anim.gd): the PUNCHER starts and ends on his spot at that range and steps into the punch's spot between;
## the man who moves his head stays on his own spot (his head moves, his feet stay). Names: plain = Long, _r2 Mid, _r1 Inside.
## The ranges each run happens at on head.html (ACT reach; a lean back only at Mid or Long):
const HEAD_RANGES := {"jab_slipped": [3, 2, 1], "cross_slipped": [2, 1], "lead_hook_rolled": [2, 1], "overhand_rolled": [2, 1],
	"jab_leaned": [3, 2], "cross_leaned": [2], "lead_hook_leaned": [2], "overhand_leaned": [2],
	"body_jab_slipped": [3, 2, 1], "rear_hook_rolled": [1], "body_hook_rolled": [1]}   # ROLLPIC1 S584: what core2.html plays
## ROLLPIC1 (S584): a slip of a BODY punch leans further (the rib target sits near the Spine pivot, so 22 degrees moved it
## only a few cm); the glove is aimed THROUGH the place the ribs were.
var bslip_deg := [32.0, 6.0]
## ROLLPIC1: the head moves with NO punch coming and the circle out (alone=1): <col> is the man who moves.
##   <col>_roll[_r2|_r1]  pro_right_weave from the guard and back, both men on their range spots, feet still
##   <col>_slip[_r2|_r1]  the slip's Spine lean eased in and out, nothing else moves
##   <col>_circle_out[...] the side step take (st_l_m: StepPlay.TAKES "left", the game's own; clip_db's strafe_left / right
##                        carry 0.03 m and are never played) carried across the line, both men turning to face again;
##                        the distance along the line stays (the rules: Circle Out keeps the range)
const ALONE_T := [0.0, 0.08, 0.16, 0.24, 0.32, 0.40, 0.50, 0.62]
const ROLL_T := [0.0, 0.12, 0.24, 0.36, 0.46, 0.56, 0.66, 0.78, 0.90, 1.02, 1.14]
const SLIP_OFF_M := 0.10   # the slip with no punch: his head this far off where it was, on the picture
const FEET_STILL_M := 0.05 # a head move: no foot further than this off where it stood
var place_was := Vector3.INF
## glide_a (the run's first kept picture: the glide in starts there) is pics2d_anim.gd's own since S564 - declared here too
## it stopped this tool from loading at all ("member already exists in parent class"); LAYERS1 S572 removed the copy.


## The trunk turned from one bone up, in the world's own axes, after the take has been applied (and before the skin).
class Lean extends SkeletonModifier3D:
	var world_rot := Quaternion.IDENTITY
	var bone := -1
	func _process_modification() -> void:
		var sk := get_skeleton()
		if sk == null or bone < 0 or world_rot.is_equal_approx(Quaternion.IDENTITY):
			return
		var wb := sk.global_transform.basis.orthonormalized()
		var g := sk.get_bone_global_pose(bone)
		sk.set_bone_global_pose(bone, Transform3D(wb.inverse() * Basis(world_rot) * wb * g.basis, g.origin))


func _run() -> void:
	for k in 2:
		slip_deg[k] = float(_arg("slip_deg", "%f,%f" % slip_deg).split(",")[k])
		slipin_deg[k] = float(_arg("slipin_deg", "%f,%f" % slipin_deg).split(",")[k])
	RANGE_AT = int(_arg("range", "0"))
	if _arg("alone", "0") == "1":
		await _alone_all()
		return
	for who in 2:
		var col: String = ["red", "blue"][who]
		for key in HEAD_RUNS:
			# any_range=1 (MMAGEAR1C): a run at a range its HEAD_RANGES row no longer lists - the page's older Long runs re-dressed
			if RANGE_AT != 0 and not (HEAD_RANGES[key] as Array).has(RANGE_AT) and _arg("any_range", "0") != "1":
				continue
			var name := "%s_%s" % [col, key] + ("_r%d" % RANGE_AT if RANGE_AT in [1, 2] else "")
			if _want(name):
				await _head_run(who, str(HEAD_RUNS[key][0]), str(HEAD_RUNS[key][1]), name)
	if RANGE_AT != 0:   # a range render makes the head-move runs only (the slip in has its own per-range runs)
		for n in head_rows:
			if runs.has(n):
				(runs[n] as Dictionary)["head"] = head_rows[n]
		_save()
		_finish()
		return
	for who in 2:
		var col: String = ["red", "blue"][who]
		lean_step = who
		if _want(col + "_slip_in"):
			await _step_run(who, "step_in", col + "_slip_in")
		for rk in ["_r2", "_r1"]:
			if _want(col + "_slip_in" + rk):
				await _step_run(who, "step_in", col + "_slip_in" + rk, float(RANGE_IN[rk]), true)
		lean_step = -1
		_lean(who, 0.0, 0.0)
	for n in head_rows:
		if runs.has(n):
			(runs[n] as Dictionary)["head"] = head_rows[n]
	_save()
	_finish()


func _lean(i: int, side_deg: float, in_deg: float) -> void:
	var sk: Skeleton3D = stage.boxers[i]["skel"]
	if leans[i] == null:
		var l := Lean.new()
		l.bone = sk.find_bone("Spine")
		sk.add_child(l)
		leans[i] = l
	var toward := axis * (1.0 if i == 0 else -1.0)
	var camdir := ((cam.global_position - _node(i).global_position) * Vector3(1, 0, 1)).normalized()
	(leans[i] as Lean).world_rot = Quaternion(Vector3.UP.cross(camdir).normalized(), deg_to_rad(side_deg)) * Quaternion(Vector3.UP.cross(toward).normalized(), deg_to_rad(in_deg))


## How much of the slip is on, `off` s from the contact: on its way from -0.22, whole from -0.05 to +0.08, gone by +0.30.
func _env(off: float) -> float:
	return smoothstep(-0.22, -0.05, off) if off <= 0.0 else 1.0 - smoothstep(0.08, 0.30, off)


## A bone's world point with the lean on it (the modifier's pose lasts one draw: the skeleton reads back the take's own).
func _leant(i: int, bone: String) -> Vector3:
	return _leant_p(i, Gate.world(stage, i, bone))


func _leant_p(i: int, p: Vector3) -> Vector3:
	if leans[i] == null or (leans[i] as Lean).world_rot.is_equal_approx(Quaternion.IDENTITY):
		return p
	var o := Gate.world(stage, i, "Spine")
	return o + (leans[i] as Lean).world_rot * (p - o)


func _head_run(who: int, fam: String, kind: String, name: String) -> void:
	head_kind = "lean" if kind == "slip" and _arg("slip", "lean") == "lean" else kind
	head_m = {}
	head_was = Vector3.INF
	place_was = Vector3.INF
	var takes := _takes(who, fam)
	if takes.is_empty():
		print("PICS2D_ANIM no %s take on %s" % [fam, name])
		refused += 1
		head_kind = ""
		return
	var d := 1 - who
	var body: bool = FAMILIES[fam][1]
	var clip: String = takes[0]
	var row: Dictionary = stage.v2.db["rows"][clip]
	var cs := float(row.get("contact_s", 0.3))
	var hand: String = stage.hand_of(who, str(row.get("hand", "LeftHand")))
	var dirv := axis * (1.0 if who == 0 else -1.0)
	var step := 0.0
	cover = ""
	for attempt in 3:   # the take's own glove through the place his face is in the guard
		await _home_guard(step, who)
		stage.v2._play(who, clip, 0.0, "punch", false)
		await _to_contact(who, clip, cs)
		step += (stage.v2.target(d, body) + dirv * float(THROUGH_M[head_kind]) - stage.glove_front(who, hand)).dot(dirv)
	var b := {"clip": clip, "cs": cs, "hand": hand, "step": step, "side": Vector3.ZERO, "cover": ""}
	await _home_guard(step, who)
	_aim([0, 1])
	var pl := _plan(who, b, fam, "missed")
	var first := 0   # the offsets before anything starts are all the guard: keep the last of them only
	for k in offs.size():
		if float(offs[k]) <= float(pl["t0"]):
			first = k
	glide_a = float(offs[first])
	if RANGE_AT in [1, 2, 3]:
		b["glide_from"] = float(RANGE_IN[["_r1", "_r2", ""][RANGE_AT - 1]])   # the range's spot as the hold pictures stand (one shared table)
	var files: Array = []
	var times: Array = []
	var hit_at: Array = []
	for k in range(first, offs.size()):
		var off := float(offs[k])
		await _pose_at(who, b, pl, Vector3.ZERO, off)
		var f := "%s_%d" % [name, files.size()]
		if not await _frame(f):
			refused += 1
			head_kind = ""
			_lean(d, 0.0, 0.0)
			return
		if is_zero_approx(off):
			var gp: Vector2 = _px(stage.glove_front(who, hand))
			hit_at = [snappedf(gp.x / SIZE, 0.001), snappedf(gp.y / SIZE, 0.001)]
		files.append(f + ".png")
		times.append(off)
	_lean(d, 0.0, 0.0)
	runs[name] = {"files": files, "offs": times, "contact": times.find(0.0), "clip": clip, "cover": "", "answer": str(pl["ans"]) if str(pl["ans"]) != "" else "slip lean",
		"step": snappedf(step, 0.001), "gate_fails": [], "hit": hit_at, "range": RANGE_AT, "glide_from": snappedf(float(b.get("glide_from", -1.0)), 0.001)}
	print("PICS2D_ANIM %s = %s, answer %s, %d frames, step %.2f m" % [name, clip, runs[name]["answer"], files.size(), step])
	var fails: Array = []
	var gap := float(head_m.get("gap_m", 0.0))
	if gap < GAP_M:
		fails.append("gap_m %.3f < %.2f" % [gap, GAP_M])
	if kind == "roll" and float(head_m.get("drop_m", 0.0)) < ROLL_DROP_M:
		fails.append("drop_m %.3f < %.2f (he did not go under)" % [float(head_m.get("drop_m", 0.0)), ROLL_DROP_M])
	if kind != "pull" and float(head_m.get("passes_m", -1.0)) < -0.03:
		fails.append("passes_m %.3f (the glove stops short of where his head was)" % float(head_m.get("passes_m", -1.0)))
	if float(head_m.get("ear_m", 0.0)) < EAR_M:
		fails.append("ear_m %.3f < %.2f (his rear glove not ahead of the ear)" % [float(head_m.get("ear_m", 0.0)), EAR_M])
	if float(head_m.get("turn_deg", 0.0)) > TURN_MAX_DEG:
		fails.append("turn_deg %.0f > %.0f (his back turns)" % [float(head_m.get("turn_deg", 0.0)), TURN_MAX_DEG])
	if float(head_m.get("foot_y", 0.0)) < FOOT_MIN_Y or float(head_m.get("foot_y", 0.0)) > FOOT_MAX_Y:
		fails.append("foot_y %.3f (a foot under the canvas or both off it)" % float(head_m.get("foot_y", 0.0)))
	head_m["fails"] = fails
	head_rows[name] = head_m.duplicate()
	(runs[name] as Dictionary)["gate_fails"] = fails
	print("HEAD_GATE %s %s %s" % [name, JSON.stringify(head_m), "PASS" if fails.is_empty() else "FAIL"])
	if not fails.is_empty():
		failed.append(name)
	head_kind = ""
	_save()


## GLIDE2: the glide in starts on the run's first DRAWN picture (on its range spot there), not at the first offset.
func _glide_w(off: float) -> float:
	var a := glide_a if glide_a > -INF else float(offs[0])
	var z := float(offs[offs.size() - 1])
	if off <= GLIDE_IN_TO:
		return smoothstep(a, GLIDE_IN_TO, off)
	if off >= GLIDE_OUT_FROM:
		return 1.0 - smoothstep(GLIDE_OUT_FROM, z, off)
	return 1.0


## The other man's answer is the head move instead of the plain miss.
func _plan(who: int, b: Dictionary, fam: String, res: String) -> Dictionary:
	var pl: Dictionary = super(who, b, fam, res)
	if head_kind == "":
		return pl
	pl["weave"] = false
	if head_kind == "lean":   # the slip: he stays in the guard, the lean is the move
		pl["ans"] = ""
		pl["ans_t"] = INF
		pl["t0"] = float(pl["punch_t"])
		return pl
	var dap: AnimationPlayer = stage.boxers[1 - who]["ap"]
	var rows: Dictionary = stage.v2.db["rows"]
	var has := func(c: String) -> bool: return dap.has_animation(c)
	var clip: String = R.WEAVE_STRAIGHT if head_kind == "slip" and dap.has_animation(R.WEAVE_STRAIGHT) else ROLL_TAKE if head_kind == "roll" and dap.has_animation(ROLL_TAKE) else BeatClips.defence(str(KIND[head_kind]), fam, str(b["hand"]) == "LeftHand", false, has)
	if clip == "" or not dap.has_animation(clip):
		print("HEADPICS no %s take for %s" % [head_kind, fam])
		return pl
	pl["ans"] = clip
	pl["ans_kind"] = "defence"
	pl["dpeak"] = float((rows.get(clip, {}) as Dictionary).get("head_peak_s", dap.get_animation(clip).length * 0.42))
	_dodge_at(pl, 1.0)   # at its deepest ON the contact: the glove goes through the place his head was
	pl["t0"] = minf(float(pl["punch_t"]), float(pl["ans_t"]))
	return pl


## Measured on the pose the run draws: the guard (where his head WAS) and the contact.
func _pose_at(who: int, b: Dictionary, pl: Dictionary, give: Vector3, off: float) -> void:
	await super(who, b, pl, give, off)
	if head_kind == "":
		return
	var d := 1 - who
	var body: bool = FAMILIES[str(pl["fam"])][1]
	if head_kind == "lean":
		var deg: Array = bslip_deg if body else slip_deg
		_lean(d, float(deg[0]) * _env(off), float(deg[1]) * _env(off))
	if off <= float(pl["t0"]):
		head_was = Gate.world(stage, d, "Head")
		place_was = _place(d, body)
		return
	if not is_zero_approx(off):
		return
	if not head_was.is_finite():   # where his head was: the guard on the same spots, just before anything starts
		await super(who, b, pl, give, float(pl["t0"]) - 0.01)
		head_was = Gate.world(stage, d, "Head")
		place_was = _place(d, body)
		await super(who, b, pl, give, off)
	var dirv := axis * (1.0 if who == 0 else -1.0)
	var sc: float = _node(d).scale.x
	var g: Vector3 = stage.glove_front(who, str(b["hand"]))
	var head := _leant(d, "Head")
	var ppm := SIZE / cam.size
	head_m["gap_m"] = snappedf(_px(g).distance_to(_px(_place(d, body))) / ppm, 0.001)   # ROLLPIC1: a body punch, to the ribs
	head_m["over_m"] = snappedf(g.y - (head.y + 0.12 * sc), 0.001)
	head_m["drop_m"] = snappedf(head_was.y - head.y, 0.001) if head_was.is_finite() else 0.0
	head_m["passes_m"] = snappedf((g - place_was).dot(dirv), 0.001) if place_was.is_finite() else -9.0
	var rear: String = str(stage.hand_of(d, "RightHand"))
	head_m["ear_m"] = snappedf((_leant(d, rear) - head).dot(-dirv), 0.001)
	var sh := Gate.world(stage, d, "RightUpperArm") - Gate.world(stage, d, "LeftUpperArm")
	sh.y = 0.0
	head_m["turn_deg"] = snappedf(rad_to_deg(absf(asin(clampf(absf(sh.normalized().dot(dirv)), 0.0, 1.0)))), 0.1)
	var ground: float = _node(d).global_position.y
	var low := INF
	for f in ["LeftToes", "RightToes", "LeftFoot", "RightFoot"]:
		var p := Gate.world(stage, d, f)
		if p.is_finite():
			low = minf(low, p.y - ground)
	head_m["foot_y"] = snappedf(low, 0.001)


## The slip in: the step's own pictures with the slip's lean on the stepper, none at the first picture, whole at the
## middle of the step, gone on the last (the next picture is his guard).
func _frame(name: String, who: Array = [0, 1]) -> bool:
	if lean_step >= 0:
		var ap: AnimationPlayer = stage.boxers[lean_step]["ap"]
		var pos := ap.current_animation_position if str(ap.current_animation) == str(STEPS["step_in"][0]) else 99.0
		var e := sin(PI * clampf(pos / float(STEP_T[-1]), 0.0, 1.0))
		_lean(lean_step, float(slipin_deg[0]) * e, float(slipin_deg[1]) * e)
	return await super._frame(name, who)


## ROLLPIC1: where a punch goes on him, the lean on it - his head, or his ribs (Player2.target's body point).
func _place(i: int, body: bool) -> Vector3:
	if not body:
		return _leant(i, "Head")
	var fwd: Vector3 = _node(i).global_transform.basis.z.normalized()
	return _leant_p(i, Gate.world(stage, i, "Chest") + (fwd * 0.11 + Vector3.DOWN * 0.14) * _node(i).scale.x)


func _alone_all() -> void:
	for who in 2:
		var col: String = ["red", "blue"][who]
		for rk in RANGE_IN:
			for kind in ["roll", "slip", "circle_out"]:
				var name := "%s_%s%s" % [col, kind, rk]
				if _want(name):
					await _alone_run(who, kind, name, float(RANGE_IN[rk]), {"": 3, "_r2": 2, "_r1": 1}[rk])
		_lean(who, 0.0, 0.0)
	_save()
	_finish()


## One run with no punch: the mover `who` stands on his range spot (moved in by `in_m`, as the holds stand), the other
## man in his guard on his own spot. Gate (read over every picture's pass): roll drop_m, slip off_m, feet_m (feet still),
## circle across_m / turn_deg / line_m (the distance along the line kept).
func _alone_run(who: int, kind: String, name: String, in_m: float, rng: int) -> void:
	var clip := ROLL_TAKE if kind == "roll" else _arg("circle_take", "st_l_m") if kind == "circle_out" else "guard"
	if kind != "slip" and not _has(who, clip):
		return
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var len := ap.get_animation(clip).length if kind != "slip" else 0.62
	var times: Array = ALONE_T
	if kind == "roll":
		times = ROLL_T.filter(func(t) -> bool: return float(t) <= len + 0.2)
	elif kind == "circle_out":
		times = STEP_T.filter(func(t) -> bool: return float(t) < len - 0.02) + [snappedf(len, 0.001)]
	var path := RootPath.of(ap.get_animation(clip)) if kind == "circle_out" else PackedVector3Array()
	var pw := who   # whose take carries the path: blue's mirrored step take keeps no root path (MirrorClip), so red's is
	if kind == "circle_out" and path.is_empty():   # read - mirrored AND facing the other way, his side step crosses the
		pw = 1 - who                                   # line to the same side of the ring as red's own left step
		path = RootPath.of((stage.boxers[pw]["ap"] as AnimationPlayer).get_animation(clip))
	var m := {"feet_m": 0.0, "drop_m": 0.0, "off_m": 0.0}
	var st := {"head0": Vector3.INF, "feet0": {}, "from": Vector3.ZERO, "o": Vector3.ZERO}
	var ppm := SIZE / cam.size
	var build := func() -> Array:
		await _home_guard(in_m, who)
		st["from"] = _node(who).global_position
		st["o"] = _node(1 - who).global_position
		st["sb"] = (stage.boxers[pw]["skel"] as Skeleton3D).global_transform.basis
		if kind == "slip":
			return []
		var todo: Array = [[0.0, func() -> void: stage.v2._play(who, clip, 0.0, "step" if kind == "circle_out" else "defence", false)]]
		if kind == "roll":
			todo.append([len - 0.04, func() -> void:
				stage.v2._join_next = Player2.JOIN_HOME
				stage.v2.guard(who)])
		return todo
	var each := func(t: float) -> void:
		if kind == "slip":
			var e := smoothstep(0.0, 0.16, t) * (1.0 - smoothstep(0.32, 0.56, t))
			_lean(who, float(slip_deg[0]) * e, float(slip_deg[1]) * e)
		if kind == "circle_out" and not path.is_empty():
			var pos := ap.current_animation_position if str(ap.current_animation) == clip else len
			var sb: Basis = st["sb"]   # the path's man's skeleton at home (both men turn during the run)
			var whole := RootPath.world(sb, RootPath.at(path, 99.0) - RootPath.at(path, 0.0))
			var now := RootPath.world(sb, RootPath.at(path, pos) - RootPath.at(path, 0.0))
			var across := whole - axis * whole.dot(axis)
			var frac := clampf(now.dot(whole) / maxf(whole.length_squared(), 0.0001), 0.0, 1.0)
			_node(who).global_position = (st["from"] as Vector3) + across * frac
			for i in 2:   # both turn to face each other again: the pair's line turned about the man who stood
				var was_d: Vector3 = (home_t[1 - i].origin - home_t[i].origin) * Vector3(1, 0, 1)
				var now_d: Vector3 = (_node(1 - i).global_position - _node(i).global_position) * Vector3(1, 0, 1)
				var ang := was_d.signed_angle_to(now_d, Vector3.UP)
				_node(i).global_transform.basis = Basis(Vector3.UP, ang) * home_t[i].basis
			m["across_m"] = snappedf(across.length() * frac, 0.001)
			m["turn_deg"] = snappedf(rad_to_deg(absf(((st["o"] as Vector3) - (st["from"] as Vector3)).signed_angle_to((st["o"] as Vector3) - _node(who).global_position, Vector3.UP))), 0.1)
			m["line_m"] = snappedf((_node(who).global_position - (st["from"] as Vector3)).dot(axis), 0.003)
		var head := _leant(who, "Head")
		if t < 0.001:
			st["head0"] = head
			for f in ["LeftFoot", "RightFoot", "LeftToes", "RightToes"]:
				(st["feet0"] as Dictionary)[f] = Gate.world(stage, who, f)
			st["last"] = (st["feet0"] as Dictionary).duplicate()
			m["skate_m"] = 0.0
			st["low"] = {}
			return
		m["drop_m"] = snappedf(maxf(float(m["drop_m"]), (st["head0"] as Vector3).y - head.y), 0.001)
		m["off_m"] = snappedf(maxf(float(m["off_m"]), _px(head).distance_to(_px(st["head0"])) / ppm), 0.001)
		for f in (st["feet0"] as Dictionary):   # feet_m: the ankles (the gate); toes_m: the toes, which pivot on a bent knee
			var p := Gate.world(stage, who, str(f))
			var key := "feet_m" if str(f).ends_with("Foot") else "toes_m"
			if kind != "circle_out":
				var mv: float = ((p - (st["feet0"] as Dictionary)[f]) * Vector3(1, 0, 1)).length()
				m[key] = snappedf(maxf(float(m.get(key, 0.0)), mv), 0.001)
				if key == "feet_m":   # where the ankles are NOW: the gate reads it after the pass to the last picture = his end
					st["end"] = mv if str(f) == "LeftFoot" else maxf(float(st.get("end", 0.0)), mv)
					m["feet_end_m"] = snappedf(float(st["end"]), 0.001)
			elif key == "toes_m":   # the circle: a STANDING toe (within 1.5 cm of its lowest) sliding over the canvas = skating
				var lo: float = minf(float((st["low"] as Dictionary).get(f, INF)), p.y)
				(st["low"] as Dictionary)[f] = lo
				var was: Vector3 = (st["last"] as Dictionary)[f]
				if p.y < lo + 0.015 and was.y < lo + 0.015:
					m["skate_m"] = snappedf(float(m.get("skate_m", 0.0)) + ((p - was) * Vector3(1, 0, 1)).length(), 0.001)
				(st["last"] as Dictionary)[f] = p
	var gate := func() -> Dictionary:
		var fails: Array = []
		if kind == "roll" and float(m["drop_m"]) < ROLL_DROP_M:
			fails.append("drop_m %.3f < %.2f" % [float(m["drop_m"]), ROLL_DROP_M])
		if kind == "slip" and float(m["off_m"]) < SLIP_OFF_M:
			fails.append("off_m %.3f < %.2f" % [float(m["off_m"]), SLIP_OFF_M])
		# the slip: no ankle moves (the lean is from the Spine up; what moves is the guard's own sway). The roll: the weave
		# take shifts an ankle 0.10-0.13 m in the dip (the take the page's *_rolled runs already play) - the bar is that he
		# ENDS where he stood (the next hold picture), and the dip's number is said, not failed.
		var fk := "feet_end_m" if kind == "roll" else "feet_m"
		if kind != "circle_out" and float(m.get(fk, 0.0)) > FEET_STILL_M:
			fails.append("%s %.3f > %.2f (his feet move)" % [fk, float(m.get(fk, 0.0)), FEET_STILL_M])
		if kind == "circle_out" and absf(float(m.get("line_m", 0.0))) > 0.03:
			fails.append("line_m %.3f (the distance along the line changed)" % float(m.get("line_m", 0.0)))
		m["fails"] = fails
		print("HEAD_GATE %s %s %s" % [name, JSON.stringify(m), "PASS" if fails.is_empty() else "FAIL"])
		return {"fails": fails}
	await _solo(name, clip, times, build, each, false, gate)
	if kind == "slip":
		_lean(who, 0.0, 0.0)
	if runs.has(name):
		(runs[name] as Dictionary)["range"] = rng
		(runs[name] as Dictionary)["head"] = m.duplicate()
		_save()
