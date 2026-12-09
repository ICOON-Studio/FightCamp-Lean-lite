extends SkeletonModifier3D
## MMAGEAR1 (S608) - the bare fingers of an open-finger MMA glove make a fist. The boxing glove cut the hands away, so the
## clips never posed the fingers (15 of 211 key them, from their own captures); with the MMA glove the fingers show, and a
## straight-fingered hand in a guard reads wrong. Every finger joint turns toward the palm by its angle x `curl`
## (1 = a loose fist, 0 = the hand as the clip has it). The turn axis is worked out from the rest pose (the bone's own
## direction x the way to the palm), so it is right for both hands without knowing the rig's bone axes.
##   attach(skel, curl) -> HandCurl (null without finger bones)

const FINGERS := ["Index", "Middle", "Ring", "Little"]
## Degrees at full curl, first bone -> tip; the little and ring fingers close a little more (a real fist).
const FIST := {"Proximal": 78.0, "Intermediate": 92.0, "Distal": 50.0}
const FIST_EXTRA := {"Index": -4.0, "Middle": 0.0, "Ring": 4.0, "Little": 8.0}
## The thumb folds across the front of the index and middle fingers.
const THUMB := {"Metacarpal": 32.0, "Proximal": 42.0, "Distal": 50.0}

var curl := 1.0
var _joints: Array = []   # [bone, rest rotation, axis in the bone's frame, degrees]


static func attach(skel: Skeleton3D, curl_amount: float = 1.0) -> Node:
	var hc: Node = (load("res://scripts/fight3d/HandCurl.gd") as GDScript).new()
	hc.name = "HandCurl"
	hc.curl = curl_amount
	if not hc.setup(skel):
		hc.free()
		return null
	skel.add_child(hc)
	return hc


func setup(skel: Skeleton3D) -> bool:
	_joints.clear()
	for side in ["Left", "Right"]:
		var w := skel.find_bone(side + "Hand")
		var m := skel.find_bone(side + "MiddleProximal")
		var i := skel.find_bone(side + "IndexProximal")
		var l := skel.find_bone(side + "LittleProximal")
		if w < 0 or m < 0 or i < 0 or l < 0:
			continue
		var wp := skel.get_bone_global_rest(w).origin
		var along := (skel.get_bone_global_rest(m).origin - wp).normalized()
		var across := skel.get_bone_global_rest(i).origin - skel.get_bone_global_rest(l).origin
		across = (across - along * across.dot(along)).normalized()   # toward the index finger
		# The palm side (measured S608, tools/mmagear1_probe.gd): -Z of this frame on the left hand, +Z on the right.
		var palm := across.cross(along).normalized() * (-1.0 if side == "Left" else 1.0)
		for f in FINGERS:
			for j in ["Proximal", "Intermediate", "Distal"]:
				_add(skel, side + f + j, _next(f, j, side), palm, float(FIST[j]) + float(FIST_EXTRA[f]))
		# The thumb's base turns in toward the palm; its two bones fold across the front of the fist, toward the little finger.
		_add(skel, side + "ThumbMetacarpal", _next("Thumb", "Metacarpal", side), palm, float(THUMB["Metacarpal"]))
		var across_fist := (palm * 0.5 - across).normalized()
		for j in ["Proximal", "Distal"]:
			_add(skel, side + "Thumb" + j, _next("Thumb", j, side), across_fist, float(THUMB[j]))
	return not _joints.is_empty()


static func _next(f: String, j: String, side: String) -> String:
	var order: Array = ["Metacarpal", "Proximal", "Intermediate", "Distal"] if f != "Thumb" else ["Metacarpal", "Proximal", "Distal"]
	var k := order.find(j)
	return side + f + str(order[k + 1]) if k + 1 < order.size() else ""


func _add(skel: Skeleton3D, bone: String, child: String, toward: Vector3, deg: float) -> void:
	var b := skel.find_bone(bone)
	if b < 0:
		return
	var g := skel.get_bone_global_rest(b)
	var dir: Vector3
	var c := skel.find_bone(child) if child != "" else -1
	if c >= 0:
		dir = skel.get_bone_global_rest(c).origin - g.origin
	else:
		var p := skel.get_bone_parent(b)
		dir = g.origin - skel.get_bone_global_rest(p).origin   # the tip bone keeps its parent's direction
	if dir.length() < 1e-5:
		return
	var axis := dir.normalized().cross(toward)
	if axis.length() < 1e-4:
		return
	var local := (g.basis.inverse() * axis.normalized()).normalized()
	_joints.append([b, skel.get_bone_rest(b).basis.get_rotation_quaternion(), local, deg])


func _process_modification() -> void:
	var skel := get_skeleton()
	if skel == null:
		return
	for jt in _joints:
		var q: Quaternion = jt[1]
		skel.set_bone_pose_rotation(int(jt[0]), q * Quaternion(jt[2] as Vector3, deg_to_rad(float(jt[3]) * curl)))
