extends RefCounted
## PRACTICE2b (S615): THE OCCLUSION RULER - "camera A hides the opponent". The owner opened the round-1 sheet:
## "in 12 of its 16 frames the blue man is behind the red man's back and legs - only a glove and a shoulder show. Both men
## are inside the frame (your test passes) but the player covers the man he is fighting, so the owner cannot see what he is
## punching." Framing gates cannot see that; this can.
##
## One man's body is projected to the screen as CIRCLES - the parts in SIL_BODY, each with its radius in metres at its own
## depth (a MetaHuman's chest is ~0.36 m across, an upper arm ~0.14, and the bones between them are close enough that the
## union of the circles is the silhouette) - and a point of the other man is HIDDEN when one of those circles stands at
## least NEAR_M nearer the lens and covers the point's own screen position.
##   ids(skel)                    the [bone id, radius m] rows that exist on this body (any of our bodies)
##   silhouette(skel, cam, parts) [[centre in screen pixels, radius in pixels, distance from the lens], ...]
##   hidden(world, sil, cam)      is that world point behind the body?
##   hidden_points(from, parts, to, cam, points)  how many of `points` (bone names on the second body) are hidden
## The test reads OPP_POINTS - the head, the chest and the hips of the man he is fighting - every frame.

## [the names to look for on this body, that part's radius in metres]. Radii are half the part's own thickness: chest 0.36,
## pelvis 0.34, head 0.26, upper arm 0.14, forearm 0.11, glove 0.16, thigh 0.18, calf 0.15, foot 0.12.
const SIL_BODY := [
	[["hips", "pelvis"], 0.17], [["spine_02", "spine_01", "spine"], 0.17], [["chest", "spine_04", "spine_03"], 0.18],
	[["upperchest", "spine_05"], 0.17], [["neck"], 0.08], [["head"], 0.13],
	[["leftshoulder", "shoulder_l", "clavicle_l"], 0.07], [["rightshoulder", "shoulder_r", "clavicle_r"], 0.07],
	[["leftupperarm", "upperarm_l"], 0.07], [["rightupperarm", "upperarm_r"], 0.07],
	[["leftlowerarm", "lowerarm_l"], 0.055], [["rightlowerarm", "lowerarm_r"], 0.055],
	[["lefthand", "hand_l"], 0.08], [["righthand", "hand_r"], 0.08],
	[["leftupperleg", "thigh_l"], 0.09], [["rightupperleg", "thigh_r"], 0.09],
	[["leftlowerleg", "calf_l"], 0.075], [["rightlowerleg", "calf_r"], 0.075],
	[["leftfoot", "foot_l"], 0.06], [["rightfoot", "foot_r"], 0.06],
]
## what must stay visible: the head, the chest and the hips of the man he is fighting
const OPP_POINTS := ["Head", "spine_04|Spine2|spine_05", "Hips|hips|pelvis"]
const NEAR_M := 0.10            # a circle this much nearer the lens is between it and the point


## The parts of this body, as [bone id, radius m] (a part this body does not name is skipped).
static func ids(skel: Skeleton3D) -> Array:
	var out: Array = []
	for part in SIL_BODY:
		for n in part[0]:
			var id := skel.find_bone(str(n))
			if id >= 0:
				out.append([id, float(part[1])])
				break
	return out


## A body as screen circles: [[centre in screen pixels, radius in pixels, distance from the lens], ...].
static func silhouette(skel: Skeleton3D, cam: Camera3D, parts: Array) -> Array:
	var out: Array = []
	var xf := skel.global_transform
	var b3 := cam.global_transform.basis.x
	for b in parts:
		var p: Vector3 = xf * skel.get_bone_global_pose(int(b[0])).origin
		var c := cam.unproject_position(p)
		# the radius in pixels: the same radius laid along the camera's own right axis
		var e := cam.unproject_position(p + b3 * float(b[1]))
		out.append([c, (e - c).length(), p.distance_to(cam.global_position)])
	return out


## Is a world point of the other man behind that body? False when the lens cannot see the point at all (the caller keeps
## its own framing gates for that).
static func hidden(world: Vector3, sil: Array, cam: Camera3D) -> bool:
	if cam.is_position_behind(world):
		return false
	var q := cam.unproject_position(world)
	var qd := world.distance_to(cam.global_position)
	for c in sil:
		if float(c[2]) < qd - NEAR_M and q.distance_to(c[0] as Vector2) < float(c[1]):
			return true
	return false


## How many of `points` (bone names on the body `to`) are hidden behind the body `from`.
static func hidden_points(from_skel: Skeleton3D, parts: Array, to_skel: Skeleton3D, cam: Camera3D, points: Array) -> int:
	var sil := silhouette(from_skel, cam, parts)
	var n := 0
	for pt in points:
		var id := bone(to_skel, str(pt))
		if id < 0:
			continue
		if hidden(to_skel.global_transform * to_skel.get_bone_global_pose(id).origin, sil, cam):
			n += 1
	return n


## The first of the "|" names this body has (the same rule the fight's own code reads bones by).
static func bone(skel: Skeleton3D, names: String) -> int:
	for n in names.split("|"):
		var id := skel.find_bone(n)
		if id >= 0:
			return id
	return -1
