extends RefCounted
## LIVEGUARD4 (S602, ops/research/TASK_LIVEGUARD4.md): RE-KEYED TAKES - the owner on LIVEGUARD3's film: "you need to add more
## leaning of the body , hoping while moving, hands slighting dropingduring fake and slips not still like robot". THINKLIFE3's
## method: the fix goes INTO THE TAKE'S KEYS (a copy of the take with its keys edited, played by the game's player exactly as
## the take was), never a layer on the pictures. Three edits, each from a number read on the real fight with LIVEGUARD3's
## reader (docs/LIVEGUARD4_RESULT.md):
##   lean(anim, skel, fwd, deg, amp)  the trunk (Spine, Chest, UpperChest) pitched forward by deg in all (split over the three,
##       the Neck giving back NECK_BACK of it so the eyes stay on the other man), and the take's own trunk motion about
##       its mean widened by amp (side to side and fore-aft). Forward = toward the other man (the body's +z, skeleton space).
##   bounce(anim, src, amp, from_s)   the Hips height of another take (st_bounce, Mixamo "Bouncing_Boxing_Idle") added to
##       this take's Hips height, its highest point = 0 (the hips only sink and come back: a planted boot is never lifted
##       by it; the leg pin bends the knees), looped over this take's length.
##   drop(anim, skel, side, units, t0, t1, peak) the wrist of one arm keyed DOWN by up to units (skeleton space) over
##       t0..t1 (s), lowest at peak (share), a smooth bell: the upper arm turned about the shoulder toward straight down.
## Every edit works on the take's own local rotation keys, through FK of the take's own keys (no modifier, no pose read
## back), so the copy plays in the game's player as the original does.

const TRUNK := ["Spine", "Chest", "UpperChest"]
const NECK_BACK := 0.5


static func _track(anim: Animation, bone: String, type: int) -> int:
	for t in anim.get_track_count():
		if anim.track_get_type(t) == type and str(anim.track_get_path(t)).get_slice(":", 1) == bone:
			return t
	return -1


## the take's own local rotation of a bone at time t (its track, else the rest)
static func _lrot(anim: Animation, skel: Skeleton3D, b: int, t: float) -> Quaternion:
	var tr := _track(anim, skel.get_bone_name(b), Animation.TYPE_ROTATION_3D)
	if tr >= 0:
		return anim.rotation_track_interpolate(tr, t)
	return skel.get_bone_rest(b).basis.get_rotation_quaternion()


static func _lpos(anim: Animation, skel: Skeleton3D, b: int, t: float) -> Vector3:
	var tr := _track(anim, skel.get_bone_name(b), Animation.TYPE_POSITION_3D)
	if tr >= 0:
		return anim.position_track_interpolate(tr, t)
	return skel.get_bone_rest(b).origin


## skeleton-space transform of bone b at time t by FK of the take's keys
static func fk(anim: Animation, skel: Skeleton3D, b: int, t: float) -> Transform3D:
	var chain: Array = []
	var c := b
	while c >= 0:
		chain.push_front(c)
		c = skel.get_bone_parent(c)
	var g := Transform3D.IDENTITY
	for x in chain:
		g = g * Transform3D(Basis(_lrot(anim, skel, x, t)), _lpos(anim, skel, x, t))
	return g


## local' so that the bone (and all under it) turns by q_world (skeleton space) about its own origin, at time t
static func _pre(anim: Animation, skel: Skeleton3D, b: int, t: float, local: Quaternion, q_world: Quaternion) -> Quaternion:
	var p := skel.get_bone_parent(b)
	var pr: Quaternion = fk(anim, skel, p, t).basis.get_rotation_quaternion() if p >= 0 else Quaternion.IDENTITY
	return (pr.inverse() * q_world * pr * local).normalized()


static func _mean(anim: Animation, tr: int) -> Quaternion:
	var acc := Vector4.ZERO
	var q0: Quaternion = anim.track_get_key_value(tr, 0)
	for k in anim.track_get_key_count(tr):
		var q: Quaternion = anim.track_get_key_value(tr, k)
		if q.dot(q0) < 0.0:
			q = -q
		acc += Vector4(q.x, q.y, q.z, q.w)
	acc = acc.normalized()
	return Quaternion(acc.x, acc.y, acc.z, acc.w)


static func lean(src: Animation, skel: Skeleton3D, fwd: Vector3, deg: float, amp: float) -> Animation:
	var anim := src.duplicate(true) as Animation
	var side := Vector3.UP.cross(fwd).normalized()   # pitch forward: turning about UP x fwd carries UP toward fwd
	var bones: Array = TRUNK.filter(func(n): return skel.find_bone(n) >= 0)
	var per := deg / maxf(bones.size(), 1)
	# 1) the take's own trunk motion widened about its mean (each bone's own local keys)
	if absf(amp - 1.0) > 0.001:
		for n in bones:
			var tr := _track(anim, str(n), Animation.TYPE_ROTATION_3D)
			if tr < 0 or anim.track_get_key_count(tr) < 2:
				continue
			var m := _mean(anim, tr)
			for k in anim.track_get_key_count(tr):
				var d: Quaternion = m.inverse() * (anim.track_get_key_value(tr, k) as Quaternion)
				var ang := d.get_angle()
				if ang > PI:
					ang -= TAU
				var ax := d.get_axis()
				if absf(ang) < 1e-5 or ax.length() < 1e-6:
					continue
				anim.track_set_key_value(tr, k, (m * Quaternion(ax.normalized(), ang * amp)).normalized())
	# 2) the forward pitch, bone by bone from the hips up (each read on the copy as edited so far), the neck giving some back
	var order: Array = bones.duplicate()
	if skel.find_bone("Neck") >= 0:
		order.append("Neck")
	for n in order:
		var b := skel.find_bone(str(n))
		var tr := _track(anim, str(n), Animation.TYPE_ROTATION_3D)
		if tr < 0:
			tr = anim.add_track(Animation.TYPE_ROTATION_3D)
			anim.track_set_path(tr, NodePath(str(anim.track_get_path(0)).get_slice(":", 0) + ":" + str(n)))
			anim.rotation_track_insert_key(tr, 0.0, skel.get_bone_rest(b).basis.get_rotation_quaternion())
			anim.rotation_track_insert_key(tr, anim.length, skel.get_bone_rest(b).basis.get_rotation_quaternion())
		var a := deg_to_rad(-deg * NECK_BACK if str(n) == "Neck" else per)
		var vals: Array = []
		for k in anim.track_get_key_count(tr):
			var t := anim.track_get_key_time(tr, k)
			vals.append(_pre(anim, skel, b, t, anim.track_get_key_value(tr, k), Quaternion(side, a)))
		for k in vals.size():
			anim.track_set_key_value(tr, k, vals[k])
	return anim


static func bounce(src: Animation, wave_src: Animation, amp: float, from_s: float = 0.0) -> Animation:
	var anim := src.duplicate(true) as Animation
	var th := _track(anim, "Hips", Animation.TYPE_POSITION_3D)
	var tw := _track(wave_src, "Hips", Animation.TYPE_POSITION_3D)
	if th < 0 or tw < 0:
		return anim
	var L := wave_src.length - from_s
	var top := -INF
	var n := 60
	for k in n:
		top = maxf(top, wave_src.position_track_interpolate(tw, from_s + L * k / float(n)).y)
	for k in anim.track_get_key_count(th):
		var t := anim.track_get_key_time(th, k)
		var y := wave_src.position_track_interpolate(tw, from_s + fposmod(t, L)).y - top
		var v: Vector3 = anim.track_get_key_value(th, k)
		anim.track_set_key_value(th, k, v + Vector3(0.0, y * amp, 0.0))
	return anim


## the wrist down by drop_u skeleton units at the bell's top; returns the copy
static func drop(src: Animation, skel: Skeleton3D, side: String, drop_u: float, t0: float, t1: float, peak: float) -> Animation:
	var anim := src.duplicate(true) as Animation
	var ua := skel.find_bone(side + "UpperArm")
	var hd := skel.find_bone(side + "Hand")
	var tr := _track(anim, side + "UpperArm", Animation.TYPE_ROTATION_3D)
	if ua < 0 or hd < 0 or tr < 0:
		return anim
	var t := t0
	while t <= t1:   # keys dense enough for the bell (30 a second over the window)
		if anim.track_find_key(tr, t, Animation.FIND_MODE_APPROX) < 0:
			anim.rotation_track_insert_key(tr, t, anim.rotation_track_interpolate(tr, t))
		t += 1.0 / 30.0
	var vals := {}
	for k in anim.track_get_key_count(tr):
		var kt := anim.track_get_key_time(tr, k)
		if kt <= t0 or kt >= t1:
			continue
		var u := (kt - t0) / (t1 - t0)
		var w := smoothstep(0.0, peak, u) if u < peak else 1.0 - smoothstep(peak, 1.0, u)
		var sh := fk(anim, skel, ua, kt).origin
		var wr := fk(anim, skel, hd, kt).origin
		var r := wr - sh
		var ax := r.cross(Vector3.DOWN)
		if ax.length() < 1e-5:
			continue
		ax = ax.normalized()
		var want := drop_u * w
		var a := want / maxf(r.length(), 0.05)
		for _i in 3:   # the angle for the wanted drop of the wrist (the arm turns as one about the shoulder)
			var got := -((Basis(ax, a) * r).y - r.y)
			if got < 1e-5:
				break
			a *= want / got
		vals[k] = _pre(anim, skel, ua, kt, anim.track_get_key_value(tr, k), Quaternion(ax, a))
	for k in vals:
		anim.track_set_key_value(tr, k, vals[k])
	return anim


## the arms of one side keyed back to where the guard has them (the guard take's own local arm keys at its first picture:
## the gloves ride the trunk at the guard place, as GuardHold holds them on a fidget) over the whole take, EXCEPT a bell of
## width_s at peak (share of the take) where the take's own arm comes back to (1 - gmin) of it: the glove dips there and
## comes back - the real slip's short dip (docs/LIVEGUARD4_RESULT.md), not a shell held the whole move.
static func guard_arms(src: Animation, guard: Animation, skel: Skeleton3D, side: String, gmin: float, peak: float, width_s: float) -> Animation:
	var anim := src.duplicate(true) as Animation
	var L := anim.length
	for bn in [side + "Shoulder", side + "UpperArm", side + "LowerArm", side + "Hand"]:
		var b := skel.find_bone(bn)
		var tr := _track(anim, bn, Animation.TYPE_ROTATION_3D)
		if b < 0 or tr < 0:
			continue
		var g := _lrot(guard, skel, b, 0.0)
		for k in anim.track_get_key_count(tr):
			var kt := anim.track_get_key_time(tr, k)
			var x := (kt - peak * L) / maxf(width_s * 0.5, 0.01)
			var bell := 0.0 if absf(x) >= 1.0 else 0.5 * (1.0 + cos(PI * x))
			var w := 1.0 - (1.0 - gmin) * bell
			var q: Quaternion = anim.track_get_key_value(tr, k)
			if q.dot(g) < 0.0:
				q = -q
			anim.track_set_key_value(tr, k, q.slerp(g, w).normalized())
	return anim


## replaces a clip in one boxer's library with its re-keyed copy (same name, so every run plays it unchanged)
static func put(ap: AnimationPlayer, clip: String, anim: Animation) -> void:
	var lib: AnimationLibrary = ap.get_animation_library("")
	if lib.has_animation(clip):
		lib.remove_animation(clip)
	lib.add_animation(clip, anim)
