extends RefCounted
## LIVEGUARD5 (S602, ops/research/TASK_LIVEGUARD5.md): more RE-KEYED TAKES for the waiting men - the owner on LIVEGUARD4's
## film: "Better, still stiff". THINKLIFE3 / S596's method: the fix goes INTO THE TAKE'S KEYS (a copy of the take with its
## keys edited, played by the game's player exactly as the original), never a layer on the pictures. Two edits here, each
## from a number read on the real fight with LIVEGUARD3's reader (docs/LIVEGUARD5_RESULT.md); the trunk lean, the bounce and
## the slip arms are LIVEGUARD4's (tools/liveguard4_rekey.gd):
##   breathe(anim, skel, lift_u, period_s, phase)  both Shoulder (clavicle) bones turned so the arm roots RISE by up to lift_u
##       (skeleton units) and come back, a breath every period_s - the reader's chest rise (shoulder-to-hip length); only up
##       from the take's own pose, so the take's first picture is unchanged at phase 0.
##   head_life(anim, skel, fwd, nod_deg, f, dips)  the Neck and Head pitched about the body's side axis by a sum of two
##       slow waves (nod_deg each, frequencies f[0], f[1] Hz, not in step with each other), and the trunk (Spine, Chest) dipped
##       DOWN AND TO THE SIDE in short bells (dips: [[t s, width s, deg], ...]; a side bend of deg, pitched forward by DIP_FWD
##       of it) - the small slip-like dip real men make now and then: the head goes off the line, not at the other man (a
##       forward dip of 7 deg put the two men's gloves together at Mid).
## Every edit works on the take's own local rotation keys (made 30 a second where the edit needs them) through FK of the
## take's own keys (tools/liveguard4_rekey.gd fk / _pre): no modifier, no pose read back.

const RK := preload("res://tools/liveguard4_rekey.gd")
const KEYS_PER_S := 30.0
const DIP_FWD := 0.3


## the rotation track of a bone, made dense (KEYS_PER_S) over the whole take; created from the rest when the take has none
static func dense(anim: Animation, skel: Skeleton3D, bone: String) -> int:
	var b := skel.find_bone(bone)
	var tr := RK._track(anim, bone, Animation.TYPE_ROTATION_3D)
	if tr < 0:
		tr = anim.add_track(Animation.TYPE_ROTATION_3D)
		anim.track_set_path(tr, NodePath(str(anim.track_get_path(0)).get_slice(":", 0) + ":" + bone))
		anim.rotation_track_insert_key(tr, 0.0, skel.get_bone_rest(b).basis.get_rotation_quaternion())
		anim.rotation_track_insert_key(tr, anim.length, skel.get_bone_rest(b).basis.get_rotation_quaternion())
	var n := int(ceil(anim.length * KEYS_PER_S))
	for k in n + 1:
		var t := minf(k / KEYS_PER_S, anim.length)
		if anim.track_find_key(tr, t, Animation.FIND_MODE_APPROX) < 0:
			anim.rotation_track_insert_key(tr, t, anim.rotation_track_interpolate(tr, t))
	return tr


## turns bone (and all under it) by q_of.call(t, bone_origin_skel, child_origin_skel) -> Quaternion (skeleton space) at each key
static func turn(anim: Animation, skel: Skeleton3D, bone: String, q_of: Callable) -> void:
	var b := skel.find_bone(bone)
	if b < 0:
		return
	var tr := dense(anim, skel, bone)
	var vals: Array = []
	for k in anim.track_get_key_count(tr):
		var t := anim.track_get_key_time(tr, k)
		var q: Quaternion = q_of.call(t)
		vals.append(RK._pre(anim, skel, b, t, anim.track_get_key_value(tr, k), q))
	for k in vals.size():
		anim.track_set_key_value(tr, k, vals[k])


static func breathe(src: Animation, skel: Skeleton3D, lift_u: float, period_s: float, phase: float = 0.0) -> Animation:
	var anim := src.duplicate(true) as Animation
	for side in ["Left", "Right"]:
		var sb := skel.find_bone(side + "Shoulder")
		var ub := skel.find_bone(side + "UpperArm")
		if sb < 0 or ub < 0:
			continue
		var q_of := func(t: float) -> Quaternion:
			var r := RK.fk(anim, skel, ub, t).origin - RK.fk(anim, skel, sb, t).origin
			var ax := r.cross(Vector3.UP)
			if ax.length() < 1e-5 or r.length() < 1e-4:
				return Quaternion.IDENTITY
			var w := 0.5 - 0.5 * cos(TAU * t / period_s + phase)
			return Quaternion(ax.normalized(), asin(clampf(lift_u * w / r.length(), -0.9, 0.9)))
		turn(anim, skel, side + "Shoulder", q_of)
	return anim


static func head_life(src: Animation, skel: Skeleton3D, fwd: Vector3, nod_deg: float, f: Array, dips: Array) -> Animation:
	var anim := src.duplicate(true) as Animation
	var side := Vector3.UP.cross(fwd).normalized()   # turning about UP x fwd pitches forward (tools/liveguard4_rekey.gd lean)
	var p0 := 1.3 + 0.37 * anim.length   # each take its own phase
	for n in ["Neck", "Head"]:
		var q_of := func(t: float) -> Quaternion:
			var a := 0.5 * deg_to_rad(nod_deg) * (sin(TAU * float(f[0]) * t + p0) + sin(TAU * float(f[1]) * t + 2.1 * p0))
			return Quaternion(side, a)
		turn(anim, skel, n, q_of)
	if not dips.is_empty():
		for n in ["Spine", "Chest"]:
			var q_of2 := func(t: float) -> Quaternion:
				var a := 0.0
				for d in dips:
					var x := (t - float(d[0])) / maxf(float(d[1]) * 0.5, 0.01)
					if absf(x) < 1.0:
						a += 0.5 * deg_to_rad(float(d[2])) * 0.5 * (1.0 + cos(PI * x))
				return Quaternion(fwd.normalized(), a) * Quaternion(side, a * DIP_FWD)
			turn(anim, skel, n, q_of2)
	return anim
