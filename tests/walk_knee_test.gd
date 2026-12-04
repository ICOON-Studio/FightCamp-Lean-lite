extends SceneTree
## WALK4 (S599, ops/research/TASK_WALK4.md): THE GUARD'S KNEES and THE WEIGHT BEFORE THE STEP, on the takes FREE PLAY plays
## (scripts/freeplay/FreeKeys.gd: the four short steps + WAIT), read on the FREE PLAY body frame by frame (the take itself:
## skeleton modifiers off, he faces +Z, his left = +X).
##   KNEE  - both knees, two ways, each gated at KNEE_M inward on every frame of every take:
##           TOES  - seen from the front of its own foot: the knee's offset from the plane through the hip-ankle line (UpperLeg
##                   to Foot joint) that holds the foot's flat direction (ankle -> ball); + = inward (the knee bends inside its
##                   toes' line: valgus). Main's guard: the rear knee 6.4 cm (24 deg) inside its toes.
##           FRONT - the camera's front view (the X-Y plane): the knee against the hip-ankle line at its height, + = toward his
##                   middle. Main's guard: the LEAD knee 6.3-8.3 cm inside (its toes point ~35 deg across his body); the rear
##                   knee reads 12 cm OUTSIDE here (its foot points ~75 deg out). The WALK3 front critic's "back knee drops in
##                   toward the front knee, the shin angles out" is this lead knee (docs/WALK4_RESULT.md).
##   WEIGHT - each step from where FREE PLAY starts it (foot_db move_s[0] - FreeBoxer.STEP_LEAD_S): the hips' flat travel
##           toward the foot that stays, until the stepping foot's ball leaves the floor (rises LEAVE_M or moves LEAVE_M flat).
##           At least WEIGHT_M.
##   PIVOT - a pivot turns on the lead foot's ball: that ball moves at most PIVOT_BALL_M (flat) through the take; printed with
##           the hips' turn and the rear ball's highest rise (it sweeps in the air, never sliding).
## Prints KNEE <take> toes: ... front: ..., WEIGHT <take> shift=<m> leave_s=<s>, WALKKNEE failures=N.
##   <godot> --headless --audio-driver Dummy --path . --script res://tests/walk_knee_test.gd [-- set=a,b,c,d,wait]

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const FreeBoxer := preload("res://scripts/freeplay/FreeBoxer.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const KNEE_M := 0.02
const WEIGHT_M := 0.02
const LEAVE_M := 0.01
const FPS := 30.0
const PIVOT_BALL_M := 0.01
## the foot that moves first and the foot that stays, per step key
## the pivots (WALK4, not wired: FREE PLAY has no turn slot) are held to the same knee gate when they are in the library
const PIVOTS := ["st_pivot_l_d", "st_pivot_r_d"]
const FIRST := {"fp_forward": ["l", "r"], "fp_back": ["r", "l"], "fp_left": ["l", "r"], "fp_right": ["r", "l"]}

var failures := 0
var skel: Skeleton3D
var ap: AnimationPlayer
var node: Node3D


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	var ring = FreeRing.new()
	ring.with_picture = false
	root.add_child(ring)
	ring.setup()
	await process_frame
	skel = ring.boxers[0]["skel"]
	ap = ring.boxers[0]["ap"]
	node = ring.boxers[0]["node"]
	for c in skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	var moves := {}
	for a in FreeKeys.MOVES: moves[a] = str(FreeKeys.MOVES[a][0])
	var wait := FreeKeys.WAIT
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var p := str(a).substr(4).split(",")
			var keys := FIRST.keys()
			for i in mini(p.size(), 4): moves[keys[i]] = p[i]
			if p.size() > 4: wait = p[4]
	var db: Dictionary = (JSON.parse_string(FileAccess.get_file_as_string(FreeBoxer.FOOT_DB)) as Dictionary).get("steps", {})
	print("WALKKNEE set ", JSON.stringify(moves), " wait ", wait)
	for clip in [wait] + moves.values():
		_knee(str(clip))
	for clip in PIVOTS:
		if ap.has_animation(clip):
			_knee(clip, false)   # a pivot turns him 30 deg away from the camera's front: the toes measure only
			_pivot(clip)
	for a in moves:
		_weight(str(moves[a]), a, db)
	print("WALKKNEE failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## The take at clip time t, the body where FREE PLAY puts it (started at from_s, standing at the origin).
func _pose(clip: String, t: float, from_s: float = 0.0) -> void:
	ap.play(clip)
	ap.seek(t, true)
	ap.pause()
	node.global_position = Vector3.ZERO
	RootPath.place(node, skel, RootPath.of(ap.get_animation(clip)), Vector3.ZERO, from_s, t)


## The joint in the world (the body placed by the take's own root path, as FREE PLAY does: RootPath.place).
func _p(names: String) -> Vector3:
	for n in names.split("|"):
		var i := skel.find_bone(n)
		if i >= 0: return skel.global_transform * skel.get_bone_global_pose(i).origin
	return Vector3.ZERO


## + = inward: the knee's offset from the plane of the hip-ankle line and the foot's own direction (metres).
static func knee_valgus(hip: Vector3, knee: Vector3, ankle: Vector3, ball: Vector3, right: bool) -> float:
	var d := (ankle - hip).normalized()
	var kp := (knee - hip) - d * (knee - hip).dot(d)
	var fd := Vector2(ball.x - ankle.x, ball.z - ankle.z)
	var kd := Vector2(kp.x, kp.z)
	var dl := wrapf(atan2(kd.x, kd.y) - atan2(fd.x, fd.y), -PI, PI)
	return kp.length() * sin(dl if right else -dl)


## + = inward: the knee's camera-front offset from the hip-ankle line toward his middle (mid = the hips' X).
static func knee_in(hip: Vector3, knee: Vector3, ankle: Vector3, mid_x: float) -> float:
	var u := 0.0 if absf(hip.y - ankle.y) < 1e-4 else (knee.y - ankle.y) / (hip.y - ankle.y)
	var line_x := ankle.x + u * (hip.x - ankle.x)
	return (knee.x - line_x) * signf(mid_x - hip.x)


func _knee(clip: String, front_gate: bool = true) -> void:
	if not ap.has_animation(clip):
		_fail("%s missing" % clip)
		return
	var n := int(round(ap.get_animation(clip).length * FPS)) + 1
	var rear := -INF
	var lead := -INF
	var rear0 := 0.0
	var cam := -INF
	var camL := -INF
	for f in n:
		_pose(clip, f / FPS)
		var mid := _p("Hips|pelvis").x
		var rh := _p("RightUpperLeg|thigh_r")
		var rk := _p("RightLowerLeg|calf_r")
		var ra := _p("RightFoot|foot_r")
		var r := knee_valgus(rh, rk, ra, _p("RightToes|ball_r"), true)
		var l := knee_valgus(_p("LeftUpperLeg|thigh_l"), _p("LeftLowerLeg|calf_l"), _p("LeftFoot|foot_l"), _p("LeftToes|ball_l"), false)
		cam = maxf(cam, knee_in(rh, rk, ra, mid))
		camL = maxf(camL, knee_in(_p("LeftUpperLeg|thigh_l"), _p("LeftLowerLeg|calf_l"), _p("LeftFoot|foot_l"), mid))
		if f == 0: rear0 = r
		rear = maxf(rear, r)
		lead = maxf(lead, l)
	print("KNEE %s frames=%d toes: rear_frame0=%.3f rear_max=%.3f lead_max=%.3f  front: rear_max=%.3f lead_max=%.3f" % [clip, n, rear0, rear, lead, cam, camL])
	for c in [["rear knee inside its toes", rear], ["lead knee inside its toes", lead], ["rear knee inside, from the front", cam], ["lead knee inside, from the front", camL]]:
		if float(c[1]) > KNEE_M and (front_gate or not str(c[0]).ends_with("front")):
			_fail("%s: the %s %.3f m (gate %.2f)" % [clip, c[0], c[1], KNEE_M])


func _weight(clip: String, key: String, db: Dictionary) -> void:
	if not ap.has_animation(clip):
		return
	var mv: Array = db.get(clip, {}).get("move_s", [0.0, 0.0])
	var t0 := maxf(0.0, float(mv[0]) - FreeBoxer.STEP_LEAD_S)
	var s: String = FIRST[key][0]
	var k: String = FIRST[key][1]
	var ball_names := {"l": "LeftToes|ball_l", "r": "RightToes|ball_r"}
	var ankle_names := {"l": "LeftFoot|foot_l", "r": "RightFoot|foot_r"}
	_pose(clip, t0, t0)
	var hip0 := _p("Hips|pelvis")
	var ball0 := _p(ball_names[s])
	var stay := _p(ankle_names[k])
	var to := Vector2(stay.x - hip0.x, stay.z - hip0.z).normalized()
	var t := t0
	var shift := 0.0
	var leave := -1.0
	var end := ap.get_animation(clip).length
	while t <= end + 0.0001:
		_pose(clip, t, t0)
		var b := _p(ball_names[s])
		var h := _p("Hips|pelvis")
		if b.y - ball0.y > LEAVE_M or Vector2(b.x - ball0.x, b.z - ball0.z).length() > LEAVE_M:
			leave = t
			break
		shift = maxf(shift, Vector2(h.x - hip0.x, h.z - hip0.z).dot(to))
		t += 1.0 / FPS
	print("WEIGHT %s start_s=%.3f leave_s=%.3f shift=%.3f" % [clip, t0, leave, shift])
	if shift < WEIGHT_M:
		_fail("%s: the hips move %.3f m toward the standing foot before the ball leaves (gate %.2f)" % [clip, shift, WEIGHT_M])


func _pivot(clip: String) -> void:
	var n := int(round(ap.get_animation(clip).length * FPS)) + 1
	_pose(clip, 0.0)
	var b0 := _p("LeftToes|ball_l")
	var r0 := _p("RightToes|ball_r")
	var hb := skel.get_bone_global_pose(skel.find_bone("Hips")).basis
	var drift := 0.0
	var rise := 0.0
	var yaw := 0.0
	for f in n:
		_pose(clip, f / FPS)
		var b := _p("LeftToes|ball_l")
		drift = maxf(drift, Vector2(b.x - b0.x, b.z - b0.z).length())
		rise = maxf(rise, _p("RightToes|ball_r").y - r0.y)
		var z := skel.get_bone_global_pose(skel.find_bone("Hips")).basis * (hb.inverse() * Vector3(0, 0, 1))
		yaw = rad_to_deg(atan2(z.x, z.z))
	print("PIVOT %s lead_ball_drift=%.4f rear_ball_rise=%.3f hips_turn=%.1f deg" % [clip, drift, rise, yaw])
	if drift > PIVOT_BALL_M:
		_fail("%s: the lead ball moves %.3f m in the pivot (gate %.2f)" % [clip, drift, PIVOT_BALL_M])
