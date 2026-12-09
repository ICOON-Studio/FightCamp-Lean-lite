extends "res://tools/pics2d_bob.gd".Bob
## THINKLIFE4 (S596, ops/research/TASK_THINKLIFE4.md): the waiting men's rig layer, split from tools/pics2d_life.gd (the
## 500-line rule). The frame critic on THINKLIFE3's films, every round: "feet planted for seconds with only the hips swaying",
## "no heel ever lifts", "the boot floats 30-50 px over its shadow", "every beat starts on one exact home pose", "paws are
## two-handed". So this layer, added LAST on each skeleton, does on top of whatever the take or the held guard shows:
##   heels [lead, rear]: each heel lifts on its own, the foot ROLLED ABOUT THE BALL (the toe bone stays where it stood - the
##     THINKLIFE1 roll turned the foot about the ankle and the ball slid 1.8-2.4 cm, the reason heels stayed small);
##   pin: the boots held on the canvas in a take or a step - an ankle never above its guard height + cap (the paw take's own
##     jab step lifted the lead boot ~25 px; the step takes ~30), the sole turned back toward the guard's as it is held down;
##     plant_rear also holds the rear foot where the guard had it (a feint moves the front foot, never the back one);
##   arm_lock: the rear glove kept at the chin (the rear arm's own turns from the guard, held through the take);
##   turn (head yaw), drop [lead, rear] (rad each upper arm hangs lower; negative raises the glove): the beat-to-beat jitter.
## lift_seen [lead, rear]: the highest each ankle stood above its guard height while pinned (the take gate, LIFE_PIN).
## FEETFIX1 (S610, the owner on the barefoot MMA wait: "look at their feet the are walking wierd" - the rear foot pointed down
## like a dancer's, the heel 16 cm up, the toe 4 cm into the canvas): the heel roll is a BALL roll - the foot turns about the
## ball and the TOES KEEP THEIR KEYED TURN (flat on the canvas: the bend is at the ball joint, as a real foot's), and it stops
## where the foot stands PITCH_MAX deg off level (ankle over ball; the rest foot stands 27 deg): a real foot's range, from the
## real film (tools/feetfix1_real.py, docs/FEETFIX1_RESULT.md). Every foot the rig moves (pin, carry, roll) keeps its toes' turn.

var heels := [0.0, 0.0]        # m each heel lifts: [lead (left), rear (right)]
var roll := 0.0                # rad the chest turns about the up axis
var nod := 0.0                 # rad the neck tips forward
var turn := 0.0                # rad the head turns about the up axis (jitter)
var fwd := Vector3.ZERO        # world, his forward
var chest := -1
var neck := -1
var toes: Array = []           # [left, right] toe bones (-1 none)
var drop := [0.0, 0.0]         # rad [lead, rear] upper arm hangs lower (tired: the lead hand down; jitter: either way)
var arms: Array = [[-1, -1], [-1, -1]]   # [[LeftUpperArm, LeftLowerArm], [RightUpperArm, RightLowerArm]]
var rear_arm: Array = []       # RightShoulder, RightUpperArm, RightLowerArm, RightHand (the ones arm_lock holds)
var pin := false
var cap := 0.02                # m an ankle may rise above its guard height while pinned
var plant_rear := false
var arm_lock := false
var capture := false           # set: the next pass stores the guard (ankles, soles, the rear arm)
var home_a: Array = []         # skeleton space ankles at the guard
var home_q: Array = []         # global foot turns at the guard
var home_arm := {}             # bone -> local turn at the guard
var lift_seen := [0.0, 0.0]
var feet := [Vector3.ZERO, Vector3.ZERO]   # THINKLIFE5: world m each foot (lead, rear) is carried off its place (tools/pics2d_life_travel.gd)
var pitch_max := 40.0           # FEETFIX1: deg off level a foot on its ball may stand (ankle over ball; rest 27 + 13: 42 left a hop's lead foot 16 deg past the shin)
var home_b: Array = []          # FEETFIX1: skeleton space balls at the guard (a ball within 1.5 cm of its guard height is down)


func _process_modification() -> void:
	var skel := get_skeleton()
	if skel == null or hips < 0:
		return
	var xf := skel.global_transform
	var up_s := (xf.basis.inverse() * Vector3.UP).normalized()
	if capture:
		home_a = legs.map(func(ids): return skel.get_bone_global_pose(ids[2]).origin)
		home_q = legs.map(func(ids): return skel.get_bone_global_pose(ids[2]).basis.get_rotation_quaternion())
		home_b = toes.map(func(tb): return skel.get_bone_global_pose(int(tb)).origin if int(tb) >= 0 else Vector3.ZERO)
		home_arm = {}
		for b in rear_arm:
			if int(b) >= 0:
				home_arm[b] = skel.get_bone_pose_rotation(b)
		lift_seen = [0.0, 0.0]
		capture = false
	if arm_lock and not home_arm.is_empty():
		for b in home_arm:
			skel.set_bone_pose_rotation(b, home_arm[b])
	var heel_on: bool = float(heels[0]) != 0.0 or float(heels[1]) != 0.0 or feet[0] != Vector3.ZERO or feet[1] != Vector3.ZERO
	var pinned := pin and home_a.size() == legs.size()
	if dip != 0.0 or sway != Vector3.ZERO or heel_on or pinned:
		var targets: Array = []
		var toe_g: Array = toes.map(func(tb): return skel.get_bone_global_pose(int(tb)).basis.get_rotation_quaternion() if int(tb) >= 0 else Quaternion.IDENTITY)
		for i in legs.size():
			var ag := skel.get_bone_global_pose(legs[i][2])
			var a: Vector3 = ag.origin
			var fq: Quaternion = ag.basis.get_rotation_quaternion()
			var ball: Vector3 = skel.get_bone_global_pose(toes[i]).origin if int(toes[i]) >= 0 else a + fq * Vector3(0, 0, 0.12)
			if pinned:
				var was := fq
				if plant_rear and i == 1:
					a = home_a[i]
					fq = home_q[i]
				else:
					var h: float = (a - (home_a[i] as Vector3)).dot(up_s)
					if h > cap:
						a -= up_s * (h - cap)
						fq = fq.slerp(home_q[i], clampf((h - cap) / 0.03, 0.0, 1.0))
				ball = a + (fq * was.inverse()) * (ball - ag.origin)
			if feet[i] != Vector3.ZERO:   # THINKLIFE5: the foot travels (and lifts a little) with its ball
				var off: Vector3 = xf.basis.inverse() * (feet[i] as Vector3)
				a += off
				ball += off
			var hl: float = float(heels[i])
			var down: bool = pinned and home_b.size() == legs.size() and (ball - (home_b[i] as Vector3)).dot(up_s) < 0.015
			if hl > 0.0 or down:   # the heel rolls up about the ball of the foot: the toe stays where it stood
				var v := a - ball
				var vu := v.dot(up_s)
				var vh := v - up_s * vu
				if vh.length() > 1e-4:
					var hd := vh.normalized()
					var p0 := atan2(vu, vh.length())
					var pm := deg_to_rad(pitch_max)
					var p1 := maxf(p0, minf(asin(clampf((vu + hl) / v.length(), -1.0, 1.0)), maxf(p0, pm))) if hl > 0.0 else p0
					if down and p1 > pm:   # FEETFIX1: a planted foot on its ball stands no steeper than a real foot (the take's push-off)
						p1 = pm
					var q := Quaternion(hd.cross(up_s).normalized(), p1 - p0)
					a = ball + q * v
					fq = q * fq
			targets.append([a, fq])
		if dip != 0.0 or sway != Vector3.ZERO:
			var move := xf.basis.inverse() * (Vector3(0.0, -dip, 0.0) + sway)
			var parent := skel.get_bone_parent(hips)
			var pb := skel.get_bone_global_pose(parent).basis if parent >= 0 else Basis.IDENTITY
			skel.set_bone_pose_position(hips, skel.get_bone_pose_position(hips) + pb.inverse() * move)
		for i in legs.size():
			_reach3(skel, legs[i], targets[i][0], targets[i][1])
			if int(toes[i]) >= 0:   # FEETFIX1: the toes keep their keyed turn (the foot moved under them: the bend is at the ball)
				skel.set_bone_pose_rotation(int(toes[i]), ((targets[i][1] as Quaternion).inverse() * (toe_g[i] as Quaternion)).normalized())
			if pinned:
				lift_seen[i] = maxf(float(lift_seen[i]), ((targets[i][0] as Vector3) - (home_a[i] as Vector3)).dot(up_s))
	var fwd_s := (xf.basis.inverse() * fwd).normalized() if fwd != Vector3.ZERO else Vector3.ZERO
	if roll != 0.0 and chest >= 0:
		_turn(skel, chest, up_s, roll)
	if nod != 0.0 and neck >= 0 and fwd_s != Vector3.ZERO:
		_turn(skel, neck, fwd_s.cross(up_s).normalized(), -nod)
	if turn != 0.0 and neck >= 0:
		_turn(skel, neck, up_s, turn)
	for s in 2:
		var dr: float = float(drop[s])
		var ids: Array = arms[s]
		if dr != 0.0 and int(ids[0]) >= 0 and int(ids[1]) >= 0:   # the upper arm turned toward straight down (or up)
			var dir := (skel.get_bone_global_pose(ids[1]).origin - skel.get_bone_global_pose(ids[0]).origin).normalized()
			var ax := dir.cross(-up_s)
			if ax.length() > 1e-4:
				_turn(skel, ids[0], ax.normalized(), dr)
	seen = [xf * skel.get_bone_global_pose(head).origin, xf * skel.get_bone_global_pose(toes[0] if int(toes[0]) >= 0 else legs[0][2]).origin,
		xf * skel.get_bone_global_pose(toes[1] if int(toes[1]) >= 0 else legs[1][2]).origin]


## Bob._reach with the foot's global turn given (foot); everything read before the first set (the skeleton's global poses
## read stale between two sets inside a modifier)
func _reach3(skel: Skeleton3D, ids: Array, target: Vector3, foot: Quaternion) -> void:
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
	var tn := Quaternion((k - h).normalized(), (k2 - h).normalized())
	var q1 := tn * hg.basis.get_rotation_quaternion()
	var shin := (tn * (a - k)).normalized()
	var q2 := Quaternion(shin, (t2 - k2).normalized()) * tn * kg.basis.get_rotation_quaternion()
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


func off() -> void:
	dip = 0.0
	sway = Vector3.ZERO
	heels = [0.0, 0.0]
	roll = 0.0
	nod = 0.0
	turn = 0.0
	drop = [0.0, 0.0]
	pin = false
	feet = [Vector3.ZERO, Vector3.ZERO]
	plant_rear = false
	arm_lock = false
