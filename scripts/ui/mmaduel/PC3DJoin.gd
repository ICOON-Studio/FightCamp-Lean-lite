extends RefCounted
## EXEMOTION1 (S624, the owner on the .exe: "there is no blending between animations, it just play a clip with no continuity"; filmed and
## measured: a hand or a hip went 75 to 168 cm in ONE picture when the ground took the men, 33 to 53 cm when they got up). The joiner
## that joins every punch (JoinSmoother) was switched off while GrappleMap drove them. Now it runs on what GrapplePose draws: it carries
## each man from the pose as drawn into GrappleMap's first one, over longer the further he has to go, and back to his guard.
##   under(stage, i, pose) once / take(stage, poses) the ground has them (again when the mat is turned under them) / back(stage, i)

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Grip := preload("res://scripts/grapple/GrappleGrip.gd")
const OVER_S := Vector2(0.32, 0.8)
const OVER_S_PER_M := 0.42
static var on: bool = not OS.get_cmdline_user_args().has("nohand")   # the control arm: the cut it was
static var half := _arg("half=", 0.3)
const REST_M := 0.45        # further than this he starts from a standstill: his last speed carried on would throw him past the mat


static func under(stage: Node, i: int, pose: Node) -> void:
	var js: Node = stage.boxers[i].get("js")
	if js != null:
		pose.get_parent().move_child(pose, js.get_index())


## the fingers close on the other man (GrappleGrip, the Grappling theatre's: the fight never had it), only while the ground has them
static func fingers(poses: Array) -> Array:
	var out: Array = []
	for i in 2:
		var g: Node = Grip.attach(poses[i].get_parent(), poses[i], poses[1 - i])
		if g != null:
			g.active = false
			out.append(g)
	return out


static func take(stage: Node, poses: Array) -> void:
	if not on:
		return
	for i in 2:
		var js: Node = stage.boxers[i].get("js")
		var j: PackedVector3Array = poses[i].joints
		if js == null or j.size() != DB.JOINTS.size():
			continue
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var parent := skel.get_bone_parent(skel.find_bone("Hips"))
		var root := (skel.get_bone_global_rest(parent) if parent >= 0 else Transform3D.IDENTITY) * (js.get("_drawn_root") as Vector3)
		var far: float = (skel.global_transform * root).distance_to((j[DB.joint("LeftHip")] + j[DB.joint("RightHip")]) * 0.5)
		var dur := clampf(OVER_S.x + far * OVER_S_PER_M, OVER_S.x, OVER_S.y)
		js.hand_over(dur * half, dur, far > REST_M)


static func back(stage: Node, i: int) -> void:
	var js: Node = stage.boxers[i].get("js")
	if js != null:
		js.hand_back()


static func _arg(k: String, d: float) -> float:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(k):
			return float(str(a).substr(k.length()))
	return d
