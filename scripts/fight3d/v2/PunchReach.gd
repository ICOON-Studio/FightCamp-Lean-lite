extends RefCounted
## ARMSTRAIGHT1 (S615, the one red test of the 11 Dec nightly - player2_test ARMSTRAIGHT 88% v 90%): WHAT A PUNCH TAKE'S
## OWN GLOVE REACHES ON THE BODY THAT PLAYS IT, and where that man's body stands for the distance.
## The census (tools/clip_census.gd) measures every take once, on mh_boxer_10: `contact_gap_m` is the pelvis-to-pelvis gap
## the take's contact frame is for. The v2 plan stands the pair at that gap x the body's arm size (S537 BOUGHTCLIP1). Two
## things of that measurement do not hold on the two bodies that fight here, and both put the target INSIDE the take's own
## reach (measured: the elbows fold on 6 of player2_test's 10 landed straights):
##   a STRAIGHT's contact frame is "the deepest frame on the line, whatever its height" (census `_land`: a straight is
##   finished by the arm IK). For the takes whose glove arrives low - pro_left_jab's own aim is 31 cm under ours - that
##   deepest frame is deeper than the frame where the glove is level with the face;
##   the census's defender holds his face 0.113 m in front of his hips (meta face_from_hips_m); the fight guard the v2
##   player plays (S531's living wait: st_wait red, st_wait_g blue) holds it 0.16-0.26 m in front of his PLACE.
## So the plan's own distance left the take's glove front 3-16 cm past the drawn face, and the arm finish - which has to
## keep the glove ON the face - brought the wrist back by that much: the elbow folded by 0.85 of it.
## Measured here, once per body, before the bout (no rule, no clip, no new layer):
##   lands(i, take)  the take's own glove front, in front of boxer i's PLACE, on the picture the contact is drawn on
##                   (one frame before the census's own contact frame - measured, see PICTURE_S below)
##   face(i, clip)   the MEAN depth of boxer i's face in front of his place over the guard take he plays (the guard
##                   bounces its head +-4 cm: the plan has to aim at the mean of what it draws)
##   sample(stage, db, player)  fills player._fronts / _rels (PunchAim's prediction), player._lands and player._faces

const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")

## The picture the contact is drawn on sits this far before the census's contact frame, MEASURED on the test's 10 landed
## straights (tests/player2_arms.gd prints `late_s`: the picture sat -1.00 frame on 7 of them, -0.98/-1.02 on three more,
## mean -0.75). A take is seeked to its start at the first tick at or after the plan's start time, so every picture of it
## lands on a tick at or after that, i.e. up to a frame behind the census's continuous contact time - and a jab's glove
## crosses 8-15 cm in the frame either side of its own deepest.
const PICTURE_S := 1.0 / 60.0
## The guard takes the fight plays (Player2.WAITS / MOVING_GUARD / GUARD): every one of them is measured per body.
const GUARDS := ["st_wait", "st_wait_g", "pro_idle", "pro_idle_tired"]


## Every punch take, posed at its own contact on each body: where its glove front ends up (PunchAim's prediction, in the
## body's frame), the wrist -> front vector in the hand's frame, and how far in front of the body's PLACE that reach is.
static func sample(st: Node, db: Dictionary, p: Node) -> void:
	var rows: Dictionary = db.get("rows", {})
	for i in 2:
		var bx: Dictionary = st.boxers[i]
		var skel: Skeleton3D = bx["skel"]
		var ap: AnimationPlayer = bx["ap"]
		var node: Node3D = bx["node"]
		var place: Vector3 = node.global_position
		var s: float = node.scale.x
		# the line the plan's gap is measured along: from this man's place to the other man's (the pair's own distance)
		var other: Node3D = st.boxers[1 - i]["node"]
		var line := Vector3(other.global_position.x - place.x, 0.0, other.global_position.z - place.z).normalized()
		var body_inv := node.global_transform.affine_inverse()
		var cols: Dictionary = p._fronts[i]
		var rels: Dictionary = p._rels[i]
		var lands: Dictionary = p._lands[i]
		# The take's own glove is read with every modifier off: PunchAim (and the arm correctives) are driven by the LAST
		# frame's target, so left on they fold or open the arm toward a stale contact - measured: pro_left_jab read 9 cm
		# longer with them on than the same take reads alone, and than it draws in the fight (0.911 m from the hips there).
		var mods: Array = []
		for c in skel.get_children():
			if c is SkeletonModifier3D:
				mods.append([c, (c as SkeletonModifier3D).active])
		for n in rows:
			var r: Dictionary = rows[n]
			if str(r.get("kind", "")) != "punch" or not (r.get("drop", []) as Array).is_empty() or not ap.has_animation(str(n)):
				continue
			var hand: String = st.hand_of(i, str(r.get("hand", "LeftHand")))
			var cs := float(r.get("contact_s", 0.3))
			var at: float = maxf(cs - PICTURE_S, 0.0)
			var path: PackedVector3Array = RootPath.of(ap.get_animation(str(n)))
			for m in mods:
				((m as Array)[0] as SkeletonModifier3D).active = false
			ap.play(str(n))
			ap.seek(at, true)
			(bx["gloves"] as Node)._follow()   # the glove onto the sampled hand (it follows the skeleton a frame later otherwise)
			var front: Vector3 = st.glove_front(i, hand)
			var travel := RootPath.world(skel.global_transform.basis, RootPath.at(path, at) - RootPath.at(path, 0.0))
			lands[str(n)] = (front + travel - place).dot(line)
			# PunchAim's own prediction, off the same clean pose at the census's contact frame: where the glove front sits
			# on the body, and the wrist -> front vector in the hand's frame
			ap.seek(cs, true)
			(bx["gloves"] as Node)._follow()
			cols[str(n)] = body_inv * st.glove_front(i, hand)
			var hp := skel.get_bone_global_pose(skel.find_bone(hand))
			rels[str(n)] = (skel.global_transform.basis * hp.basis).inverse() * (st.glove_front(i, hand) - skel.global_transform * hp.origin)
			for m in mods:
				((m as Array)[0] as SkeletonModifier3D).active = bool((m as Array)[1])
		# the face over each guard take this body owns: the mean depth in front of his place (over the guard's own bounce)
		var faces: Dictionary = p._faces[i]
		for c in GUARDS:
			if not ap.has_animation(str(c)):
				continue
			var ln: float = ap.get_animation(str(c)).length
			var sum := 0.0
			var n2 := 0
			var k := 0
			while float(k) / 30.0 < ln:
				ap.play(str(c))
				ap.seek(float(k) / 30.0, true)
				var head: Vector3 = skel.global_transform * skel.get_bone_global_pose(skel.find_bone("Head")).origin
				var face_p: Vector3 = head + (node.global_transform.basis.z.normalized() * 0.09 + Vector3.UP * 0.02) * s
				sum += (face_p - place).dot(line)
				n2 += 1
				k += 1
			if n2 > 0:
				faces[str(c)] = sum / float(n2)
		p.guard(i)
