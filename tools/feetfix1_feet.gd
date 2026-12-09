extends RefCounted
## FEETFIX1 (S610, ops/research/TASK_FEETFIX1.md): the waiting men's FEET read off the render's own skeleton, per picture.
## The owner on the MMA waiting still: "the fighters still do not look normal look at their feet the are walking wierd" -
## barefoot, the feet hang pointed down like a dancer's. Per man and foot, at each picture:
##   pf    deg the foot is pointed (plantar flexion) past the body's own rest: angle(shin, ankle->ball) at rest minus now
##         (0 = as standing flat, + = toes down / heel up, - = toes up)
##   ball  cm the ball (the Toes joint) stands over its height standing flat; tip: cm the toe tip (5 cm along the toe bone
##         from the ball) over ITS standing height; contact = the lower of the two
##   drop  cm the toe tip hangs BELOW the ball (0 when level or above: "toes never below the ball")
##   planted = contact <= PLANT_CM (a hop's 2 cm air or a step's lift is airborne)
##   sole  deg the sole line (heel -> toe tip) stands off level, heel up = + (what the eye reads as "pointed": a rear shin that
##         leans back makes a steep foot even with a normal ankle; standing flat = 0). heel = cm the heel is over its rest
##         height. The heel point: HEEL_M behind the ankle along the rest foot, on the floor, carried by the foot bone.
##   toe   deg the toe (ball -> tip) points below level (+ = down into the canvas)
const PLANT_CM := 1.5
const TOE_M := 0.05
const HEEL_M := 0.045
const FEET := [["LeftUpperLeg", "LeftLowerLeg", "LeftFoot", "LeftToes"], ["RightUpperLeg", "RightLowerLeg", "RightFoot", "RightToes"]]


## [[pf, ball, tip, drop, contact, planted], [..]] for the [left, right] foot of a skeleton (cm, deg)
static func read(skel: Skeleton3D) -> Array:
	var xf := skel.global_transform
	var out: Array = []
	for f in FEET:
		var ids: Array = (f as Array).map(func(n): return skel.find_bone(str(n)))
		var k: Vector3 = xf * skel.get_bone_global_pose(int(ids[1])).origin
		var a: Vector3 = xf * skel.get_bone_global_pose(int(ids[2])).origin
		var b: Vector3 = xf * skel.get_bone_global_pose(int(ids[3])).origin
		var kr: Vector3 = xf * skel.get_bone_global_rest(int(ids[1])).origin
		var ar: Vector3 = xf * skel.get_bone_global_rest(int(ids[2])).origin
		var br: Vector3 = xf * skel.get_bone_global_rest(int(ids[3])).origin
		var ang_rest := rad_to_deg((ar - kr).angle_to(br - ar))
		var ang := rad_to_deg((a - k).angle_to(b - a))
		# the toe's direction standing: along the foot, level (the rest foot flat); now: turned as the toe bone turned
		var d0 := (br - ar) * Vector3(1, 0, 1)
		d0 = d0.normalized() * TOE_M
		var qr := (xf.basis.orthonormalized() * skel.get_bone_global_rest(int(ids[3])).basis.orthonormalized()).get_rotation_quaternion()
		var qn := (xf.basis.orthonormalized() * skel.get_bone_global_pose(int(ids[3])).basis.orthonormalized()).get_rotation_quaternion()
		var tip := b + (qn * qr.inverse()) * d0
		var tip_r := br + d0
		var ball_h := (b.y - br.y) * 100.0
		var tip_h := (tip.y - tip_r.y) * 100.0
		var contact := minf(ball_h, tip_h)
		var qf_r := (xf.basis.orthonormalized() * skel.get_bone_global_rest(int(ids[2])).basis.orthonormalized()).get_rotation_quaternion()
		var qf_n := (xf.basis.orthonormalized() * skel.get_bone_global_pose(int(ids[2])).basis.orthonormalized()).get_rotation_quaternion()
		var heel_r := Vector3(ar.x, br.y, ar.z) - d0.normalized() * HEEL_M
		var heel := a + (qf_n * qf_r.inverse()) * (heel_r - ar)
		var sole := tip - heel
		var sole_deg := rad_to_deg(atan2(heel.y - tip.y, Vector2(sole.x, sole.z).length()))
		var tv := tip - b
		var toe_deg := rad_to_deg(atan2(-tv.y, Vector2(tv.x, tv.z).length()))
		out.append([ang_rest - ang, ball_h, tip_h, maxf(0.0, (b.y - tip.y) * 100.0), contact, contact <= PLANT_CM, sole_deg, (heel.y - heel_r.y) * 100.0, toe_deg])
	return out


## one line a man a picture: FEETFIX_PIC <run> <picture> <man> L pf ball tip drop contact planted sole heel toe R ...
## Read in skeleton_updated: the FINAL pose (after the rig modifier: heel rolls, the pin, the hop's air) that skins the mesh -
## read outside it, get_bone_global_pose gives the take's pose before the modifier (heels down in a hop loop).
static func log_pic(tree: SceneTree, stage: Node, name: String) -> void:
	var got := [null, null]
	for m in 2:
		var skel: Skeleton3D = stage.boxers[m]["skel"]
		var mm := m
		skel.skeleton_updated.connect(func() -> void: got[mm] = read(skel), CONNECT_ONE_SHOT)
	for f in 3:
		await tree.process_frame
		if got[0] != null and got[1] != null:
			break
	for m in 2:
		var r: Array = got[m] if got[m] != null else []
		if r.is_empty():
			print("FEETFIX_PIC_MISS %s %s" % [name, ["red", "blue"][m]])
			continue
		var parts: PackedStringArray = []
		for s in 2:
			var v: Array = r[s]
			parts.append("%s %.1f %.2f %.2f %.2f %.2f %d %.1f %.2f %.1f" % [["L", "R"][s], v[0], v[1], v[2], v[3], v[4], 1 if v[5] else 0, v[6], v[7], v[8]])
		print("FEETFIX_PIC %s %s %s" % [name, ["red", "blue"][m], " ".join(parts)])
