extends RefCounted
## FLOATFIX1 (S617, his C611 on the takedown still: "they still float i can see their shadow"). Measured on the skin as drawn
## (tools/floatfix1_probe.gd): the man on his back lay on the canvas, the man over him hung 6-18 cm up, his knees in the air. The
## pair was lifted as ONE (GrappleDrawn.track's `lift`) by what the thick man underneath needs, and nothing put the other man's
## knees and feet back down. Here the recording is fitted to our bodies man by man, the way the recording itself stands on the mat:
##   * HEIGHT: each man's own skin is as far off the canvas as the recorded man is off his mat (a man held up by the other man
##     rides at the other's height);
##   * PARTNER: the two trunks are still kept out of each other (GrappleDrawn's capsules), sideways for both, upward only for the
##     man on top - nobody is pushed into the canvas or off it to make room;
##   * PLANTED: a knee, foot, elbow or hand the recording has on the mat is put on the canvas by turning the limb from its own hip
##     or shoulder (our bone lengths kept), and no limb goes under it.
##   * GRIPS (S624, GrappleHands): a hand the recording has on the other man is on ours.
## The result is handed to the pose as joints (GrapplePose.fit_joints): no correction is laid over the drawn man.
##   fresh() -> st      apply(men, j0, j1, st, dt, scale, floor_y)      skin(skel) -> the body's extreme points, bone by bone

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const GD := preload("res://scripts/grapple/GrappleDrawn.gd")
const Limbs := preload("res://scripts/grapple/GrappleLimbs.gd")
const Pose := preload("res://scripts/grapple/GrapplePose.gd")
const Hands := preload("res://scripts/grapple/GrappleHands.gd")

## how high the recording's own joints lie when that part of the recorded man is on his mat (m; read off the six held positions)
const REST := {"Core": 0.09, "LeftHip": 0.09, "RightHip": 0.09, "LeftShoulder": 0.08, "RightShoulder": 0.08, "Neck": 0.09, "Head": 0.09,
	"LeftKnee": 0.09, "RightKnee": 0.09, "LeftAnkle": 0.06, "RightAnkle": 0.06, "LeftHeel": 0.03, "RightHeel": 0.03, "LeftToe": 0.03, "RightToe": 0.03,
	"LeftElbow": 0.04, "RightElbow": 0.04, "LeftWrist": 0.03, "RightWrist": 0.03, "LeftHand": 0.02, "RightHand": 0.02, "LeftFingers": 0.02, "RightFingers": 0.02}
const TRUNK_J := ["Core", "LeftHip", "RightHip", "LeftShoulder", "RightShoulder", "Neck", "Head"]
const LIMB_J := ["LeftKnee", "RightKnee", "LeftAnkle", "RightAnkle", "LeftHeel", "RightHeel", "LeftToe", "RightToe"]
const TRUNK_B := ["Hips", "Spine", "Chest", "UpperChest", "Neck", "Head", "LeftShoulder", "RightShoulder"]
## [root, middle, end, tip bones] and the joints [root, middle, end, what rides on the end]
const LIMB := [
	[["LeftUpperLeg", "LeftLowerLeg", "LeftFoot", "LeftToes"], ["LeftHip", "LeftKnee", "LeftAnkle", "LeftHeel", "LeftToe"]],
	[["RightUpperLeg", "RightLowerLeg", "RightFoot", "RightToes"], ["RightHip", "RightKnee", "RightAnkle", "RightHeel", "RightToe"]],
	[["LeftUpperArm", "LeftLowerArm", "LeftHand", ""], ["LeftShoulder", "LeftElbow", "LeftWrist", "LeftHand", "LeftFingers"]],
	[["RightUpperArm", "RightLowerArm", "RightHand", ""], ["RightShoulder", "RightElbow", "RightWrist", "RightHand", "RightFingers"]]]
const ON_M := 0.03        # a joint this near its resting height is on the mat; past OFF_M it is not
const OFF_M := 0.10
const KNEE_R := 0.055     # the knee's (elbow's) skin from its joint
const ELBOW_R := 0.04
const EASE_S := 0.06
static var grips: bool = not OS.get_cmdline_user_args().has("nogrip")   # the control arm
const SKIP := ["hair", "brow", "lash", "eye", "teeth", "tongue", "saliva", "cartilage", "fuzz"]


static func fresh() -> Dictionary:
	return {}


## The body's extreme skin points carried by each named bone: bone -> PackedVector3Array in that bone's own space. Read once.
static func skin(skel: Skeleton3D) -> Dictionary:
	if skel.has_meta("seat_skin"):
		return skel.get_meta("seat_skin")
	var named: Array = TRUNK_B.duplicate()
	for l in LIMB:
		named.append_array((l[0] as Array).filter(func(n): return n != ""))
	var dirs: Array = []
	for x in [-1, 0, 1]:
		for y in [-1, 0, 1]:
			for z in [-1, 0, 1]:
				if x != 0 or y != 0 or z != 0:
					dirs.append(Vector3(x, y, z).normalized())
	var home := {}   # bone id -> its nearest named ancestor (the rig's twist and helper bones belong to the limb they sit on)
	for b in skel.get_bone_count():
		var a := b
		while a >= 0 and not named.has(skel.get_bone_name(a)):
			a = skel.get_bone_parent(a)
		home[b] = a
	var best := {}   # named bone -> per direction [reach, point]
	for m in skel.get_parent().find_children("*", "MeshInstance3D", true, false):
		var mi := m as MeshInstance3D
		var low := str(mi.name).to_lower()
		if mi.mesh == null or mi.skin == null or SKIP.any(func(s): return low.contains(s)):
			continue
		var to_home: Array = []   # per bind: [named bone, mesh space -> that bone's space at rest]
		for k in mi.skin.get_bind_count():
			var b := mi.skin.get_bind_bone(k)
			if b < 0:
				b = skel.find_bone(mi.skin.get_bind_name(k))
			var h: int = home.get(b, -1)
			to_home.append([h, skel.get_bone_global_rest(h).affine_inverse() * skel.get_bone_global_rest(b) * mi.skin.get_bind_pose(k) if h >= 0 else Transform3D.IDENTITY])
		for s in mi.mesh.get_surface_count():
			var arr := mi.mesh.surface_get_arrays(s)
			if arr.is_empty() or arr[Mesh.ARRAY_BONES] == null:
				continue
			var vs: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
			var bs: PackedInt32Array = arr[Mesh.ARRAY_BONES]
			var ws: PackedFloat32Array = arr[Mesh.ARRAY_WEIGHTS]
			var per := bs.size() / maxi(1, vs.size())
			for i in range(0, vs.size(), maxi(1, vs.size() / 6000)):
				var top := i * per
				for q in range(1, per):
					if ws[i * per + q] > ws[top]:
						top = i * per + q
				var th: Array = to_home[bs[top]]
				if int(th[0]) < 0:
					continue
				var p: Vector3 = (th[1] as Transform3D) * vs[i]
				if not best.has(th[0]):
					best[th[0]] = {}
				var row: Dictionary = best[th[0]]
				for d in dirs.size():
					var r := p.dot(dirs[d])
					if not row.has(d) or r > float(row[d][0]):
						row[d] = [r, p]
	var out := {}
	for b in best:
		var pts := PackedVector3Array()
		for d in best[b]:
			if not pts.has(best[b][d][1]):
				pts.append(best[b][d][1])
		out[skel.get_bone_name(b)] = pts
	skel.set_meta("seat_skin", out)
	return out


## Both men placed for the joints the recording gives them (world): writes each pose's world_shift and fit_joints.
static func apply(men: Array, j0: PackedVector3Array, j1: PackedVector3Array, st: Dictionary, dt: float, scale: float, floor_y: float) -> Array:
	if men.size() < 2 or j0.size() != DB.JOINTS.size() or j1.size() != DB.JOINTS.size():
		return []
	var js := [j0, j1]
	var b: Array = []       # per man: named bone -> world transform, as the recording alone draws it
	var low: Array = []     # per man: named bone -> its skin's lowest y over the canvas
	var d: Array = []       # per man: GrappleDrawn's bones (origins)
	if not st.has("mem"):
		st["mem"] = [{}, {}]
	for m in 2:
		var skel: Skeleton3D = (men[m] as Node).get_parent()
		var w := _bones(men[m], skel, js[m], st["mem"][m], dt)
		b.append(w)
		d.append(_drawn(skel, w))
		low.append(_lows(w, skin(skel), floor_y))
	# HEIGHT
	var over := [0.0, 0.0]   # how far his trunk is off the recording's mat: the higher of the two is the man on top
	var own := [0.0, 0.0]
	var held := [0.0, 0.0]   # 1 = the mat holds him, 0 = the other man (or the air) does
	for m in 2:
		var ct := _clear(js[m], TRUNK_J, scale, floor_y)
		var cl := _clear(js[m], LIMB_J, scale, floor_y)
		over[m] = ct
		var lt := INF
		for n in TRUNK_B:
			lt = minf(lt, float((low[m] as Dictionary).get(n, INF)))
		var ll := INF
		for l in LIMB.slice(0, 2):
			for n in l[0]:
				ll = minf(ll, float((low[m] as Dictionary).get(n, INF)))
		var k := 1.0 - smoothstep(ON_M, OFF_M, ct)
		own[m] = lerpf(maxf(0.0, cl) - ll, maxf(0.0, ct) - lt, k)
		own[m] = maxf(float(own[m]), -lt)   # whatever holds him, his trunk stays out of the canvas
		held[m] = 1.0 - smoothstep(ON_M, OFF_M * 1.5, minf(ct, cl))
	var lift := [0.0, 0.0]
	for m in 2:
		var o := 1 - m
		lift[m] = lerpf(lerpf(float(own[m]), float(own[o]), float(held[o])), float(own[m]), float(held[m]))
	# PARTNER
	var rel: Vector3 = st.get("rel", Vector3.ZERO)
	var off := _offsets(rel, lift)
	var p0 := GD.parts(_moved(d[0], off[0]))
	var p1 := GD.parts(_moved(d[1], off[1]))
	rel = _apart(rel, GD._nearest(p0, p1, rel.length() < GD.THIGH_REL_MAX), minf(j0[DB.joint("Core")].y, j1[DB.joint("Core")].y) - floor_y < GD.GROUND_CORE_Y, dt)
	# only the man on top is ever lifted to make room: the one under him stays on the canvas
	rel.y = minf(rel.y, 0.0) if float(over[0]) > float(over[1]) else maxf(rel.y, 0.0)
	st["rel"] = rel
	off = _offsets(rel, lift)
	var drawn: Array = []
	var fits: Array = []
	for m in 2:
		var key := "off%d" % m
		if not st.has(key):
			st[key] = off[m]
			st["v" + key] = Vector3.ZERO
		Limbs.ease_to2(st, key, "v" + key, off[m], dt, EASE_S)
		var o: Vector3 = st[key]
		(men[m] as Node).set("world_shift", o)
		fits.append(_planted(js[m], b[m], low[m], o, scale, floor_y))
		drawn.append(_moved(d[m], o))
	if grips:
		Hands.apply(js, b, [st["off0"], st["off1"]], fits, st, dt)
	for m in 2:
		(men[m] as Node).set("fit_joints", fits[m])
	return drawn


## The push between the two bodies (GrappleDrawn.track's rule and rates): man 1 from man 0.
static func _apart(rel: Vector3, near: Dictionary, ground: bool, dt: float) -> Vector3:
	var step := GD.TRACK_RATE * dt
	if float(near["pen"]) > GD.pen_ok:
		rel += (near["pen_n"] as Vector3) * minf((float(near["pen"]) - GD.pen_ok) * GD.TRACK_GAIN * 2.0, step * 2.0)
	elif ground and float(near["gap"]) > GD.GAP_OK:
		var was := rel.y
		rel -= (near["gap_n"] as Vector3) * minf((float(near["gap"]) - GD.GAP_OK) * GD.TRACK_GAIN, step)
		rel.y = clampf(rel.y, minf(was, 0.0), maxf(was, 0.0))   # a gap lowers the man on top, it never lifts the other to him
	elif not ground:
		rel = rel.move_toward(Vector3.ZERO, step * 0.5)
	return (rel * exp(-dt / GD.REL_LEAK_S)).limit_length(GD.REL_MAX)


## Each man's shift: his own height, half the sideways push, and the whole upward push for the one it lifts.
static func _offsets(rel: Vector3, lift: Array) -> Array:
	var flat := Vector3(rel.x, 0.0, rel.z) * 0.5
	return [Vector3(0.0, float(lift[0]) + maxf(0.0, -rel.y), 0.0) - flat, Vector3(0.0, float(lift[1]) + maxf(0.0, rel.y), 0.0) + flat]


static func _bones(pose: Node, skel: Skeleton3D, j_world: PackedVector3Array, mem: Dictionary, dt: float) -> Dictionary:
	var gt := skel.global_transform
	var inv := gt.affine_inverse()
	var j := PackedVector3Array()
	for v in j_world:
		j.append(inv * v)
	var g: Dictionary = pose.pose_globals(skel, j, mem, dt)
	var out := {}
	for n in (skin(skel) as Dictionary).keys() + GD.BONES:
		var i := skel.find_bone(n)
		if i >= 0:
			out[n] = gt * (g[i] as Transform3D)
	return out


static func _drawn(skel: Skeleton3D, w: Dictionary) -> Dictionary:
	var d := {}
	for n in GD.BONES:
		if w.has(n):
			d[n] = (w[n] as Transform3D).origin
	d["Face"] = (w["Head"] as Transform3D) * GD.face_local(skel)
	return d


static func _moved(d: Dictionary, by: Vector3) -> Dictionary:
	var out := {}
	for n in d:
		out[n] = (d[n] as Vector3) + by
	return out


static func _lows(w: Dictionary, pts: Dictionary, floor_y: float) -> Dictionary:
	var out := {}
	for n in pts:
		var t: Transform3D = w[n]
		var lo := INF
		for p in (pts[n] as PackedVector3Array):
			lo = minf(lo, t.basis.x.y * p.x + t.basis.y.y * p.y + t.basis.z.y * p.z)
		out[n] = lo + t.origin.y - floor_y
	return out


## How far the recording holds the lowest of `names` off its mat (negative = the recording sinks it).
static func _clear(j: PackedVector3Array, names: Array, scale: float, floor_y: float) -> float:
	var lo := INF
	for n in names:
		lo = minf(lo, j[DB.joint(n)].y - floor_y - float(REST[n]) * scale)
	return lo


## The joints with every limb the recording has on the mat put on the canvas, for a man shifted by `o`.
static func _planted(j: PackedVector3Array, w: Dictionary, low: Dictionary, o: Vector3, scale: float, floor_y: float) -> PackedVector3Array:
	var out := j.duplicate()
	for l in LIMB:
		var bn: Array = l[0]
		var jn: Array = l[1]
		var h: Vector3 = (w[bn[0]] as Transform3D).origin + o
		var k: Vector3 = (w[bn[1]] as Transform3D).origin + o
		var a: Vector3 = (w[bn[2]] as Transform3D).origin + o
		var la := h.distance_to(k)
		var lb := k.distance_to(a)
		var k_low := k.y - floor_y - (KNEE_R if bn[3] != "" else ELBOW_R)
		var e_low := float(low.get(bn[2], INF))
		if bn[3] != "":
			e_low = minf(e_low, float(low.get(bn[3], INF)))
		e_low += o.y
		var k_dy := _down(_clear(j, [jn[1]], scale, floor_y), k_low)
		var e_dy := _down(_clear(j, jn.slice(2), scale, floor_y), e_low)
		if absf(k_dy[0]) < 1e-4 and absf(e_dy[0]) < 1e-4 and float(k_dy[1]) <= 0.0 and float(e_dy[1]) <= 0.0:
			continue
		# on the knee: the thigh turns until the knee is down, then the shin until the foot is
		var k1 := _level(h, k, k.y + float(k_dy[0]), la)
		var a0 := a + (k1 - k)
		var a1 := a0.lerp(Vector3(a.x, a.y + float(e_dy[0]), a.z), maxf(float(e_dy[1]), 0.0))
		a1.y += maxf(0.0, -(e_low + a1.y - a.y))
		var ak := _level(k1, a1, a1.y, lb)
		# on the foot alone: the knee bends as the recording bends it
		var kf := k1
		var af := ak
		var bend := (k - h).cross(a - k)
		if bend.length() > 1e-3:
			var two := Pose._reach(h, a1, la, lb, bend, bn[3] != "")
			if not two.is_empty():
				kf = h + (two[0] as Vector3)
				af = kf + (two[1] as Vector3)
		var kneel := float(k_dy[1])
		var k2 := kf.lerp(k1, kneel)
		var a2 := af.lerp(ak, kneel)
		var i_r := DB.joint(jn[0])
		var i_m := DB.joint(jn[1])
		var i_e := DB.joint(jn[2])
		var m2 := j[i_r] + (k2 - h).normalized() * j[i_r].distance_to(j[i_m])
		var e2 := m2 + (a2 - k2).normalized() * j[i_m].distance_to(j[i_e])
		out[i_m] = m2
		out[i_e] = e2
		for n in jn.slice(3):
			out[DB.joint(n)] = j[DB.joint(n)] + (e2 - j[i_e])
	return out


## [how far this part moves up or down, how firmly the recording has it on the mat 0..1]. Off the mat it moves only out of the canvas.
static func _down(clear: float, skin_low: float) -> Array:
	var on := 1.0 - smoothstep(ON_M, OFF_M, clear)
	var dy := (maxf(0.0, clear) - skin_low) * on
	if skin_low + dy < 0.0:
		dy = -skin_low
		on = maxf(on, smoothstep(0.0, 0.03, -skin_low))
	return [dy, on]


## The end of a segment of length `len` from `from` toward `to`, put at height `y` (its compass direction kept).
static func _level(from: Vector3, to: Vector3, y: float, length: float) -> Vector3:
	var dy := clampf(y - from.y, -length * 0.999, length * 0.999)
	var flat := Vector3(to.x - from.x, 0.0, to.z - from.z)
	if flat.length() < 1e-4:
		return from + Vector3(0.0, dy, 0.0) + Vector3(sqrt(length * length - dy * dy), 0.0, 0.0)
	return from + flat.normalized() * sqrt(length * length - dy * dy) + Vector3(0.0, dy, 0.0)
