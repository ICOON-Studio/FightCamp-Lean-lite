extends RefCounted
## PRACTICE1 (S604): the feet of the practice room's mover - the three things RINGMOVE1 named as the slide's causes,
## each fixed where it is caused, none a pose layer (the takes still play raw; nothing in scripts/fight3d changed):
## 1. THE BODY: a take's hip travel was played in metres on every body; the step takes were keyed on mh_boxer_11, so on a
##    longer or shorter leg the planted ball rode with the hips (mh_boxer_03, 8% longer legs: median 11.5 mm a step).
##    leg_scale(skel) = this body's leg (hips rest - foot rest) / the author's leg; the path is played at that scale.
## 2. THE TURN: face_bag spun the body about its root with both balls down (30-120 mm a step). Now the turn is taken only
##    about a PLANTED ball while the other is up (a pivot, as a boxer turns), and never while both are down
##    (planted_balls + pivot).
## 1b. MEASURED S604 (tests/practice1_test.gd, the scale sweep in docs/PRACTICE1_RESULT.md): the leg scale is NOT the second
##    body's cause - on mh_boxer_03 the planted ball drifts 0.5-3 mm a frame even in the wait, with no travel at all (13 mm a
##    second); any scale 0.92-1.45 leaves 12-70 mm a step. The take's pose on a body of other proportions moves the foot under
##    the hips. So the body is placed by its PLANTED BALL (anchor): once a ball lands, the body is moved each drawn frame so
##    that ball stays where it landed (one ball down: exactly; both down: the mean of their drifts). The pose is untouched -
##    this is where the mover puts the body, as an action game takes its root motion from the planted foot.
## 3. DIAGONALS: no diagonal step take exists. Where the two steps lead with the same foot (in + left: the lead foot first;
##    out + right: the rear foot first) the two takes are mixed half and half, track by track, into one take
##    (bake_diagonals) - their feet are down at the same times, so the mix keeps them down. The other two diagonals
##    (in + right, out + left) lead with different feet: a mix would shuffle both, so FreeBoxer alternates the two straight
##    steps there (a step in, a step across), each clean.

const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")

## mh_boxer_11, the body the st_* step takes were keyed on (WALK2B: "the steps are keyed on mh_boxer_11 in its own guard"):
## Hips rest y 0.9399 - LeftFoot rest y 0.0786 (measured S604, tests/practice1_test.gd prints each body's scale)
const AUTHOR_LEG_M := 0.8613
const PLANT_UP_M := 0.022      # a ball this near the floor (his feet's level: the ball bone sits ~1 cm up) is down ...
const ANCHOR_FRAME_M := 0.03   # a ball on the floor that moves more than this in one drawn frame is a foot skimming in, not a drift
## [held keys], the mixed take's name, [take A, take B]
const MIXED := {"fp_forward|fp_left": ["st_fl_g", "st_in_g", "st_l_g"], "fp_back|fp_right": ["st_br_g", "st_out_g", "st_r_g"]}
## the diagonals that alternate two straight steps: [first, second]
const ZIG := {"fp_forward|fp_right": ["fp_forward", "fp_right"], "fp_back|fp_left": ["fp_back", "fp_left"]}


static func bone(skel: Skeleton3D, names: String) -> int:
	for n in names.split("|"):
		if skel.find_bone(n) >= 0:
			return skel.find_bone(n)
	return -1


static func leg_scale(skel: Skeleton3D) -> float:
	var h := bone(skel, "Hips|pelvis")
	var f := bone(skel, "LeftFoot|foot_l")
	if h < 0 or f < 0:
		return 1.0
	var leg := skel.get_bone_global_rest(h).origin.y - skel.get_bone_global_rest(f).origin.y
	return clampf(leg / AUTHOR_LEG_M, 0.7, 1.4) if leg > 0.3 else 1.0


## The two held step keys as one key ("fp_forward|fp_left"), "" when not a diagonal.
static func diagonal(held: Dictionary) -> String:
	var f := ("fp_forward" if bool(held.get("fp_forward", false)) else "") if not bool(held.get("fp_back", false)) else ("fp_back" if not bool(held.get("fp_forward", false)) else "")
	var s := ("fp_left" if bool(held.get("fp_left", false)) else "") if not bool(held.get("fp_right", false)) else ("fp_right" if not bool(held.get("fp_left", false)) else "")
	return "" if f == "" or s == "" else f + "|" + s


## The mixed diagonal takes, added to the boxer's library (and their foot_db rows to `steps`).
static func bake_diagonals(ap: AnimationPlayer, steps: Dictionary) -> void:
	var lib: AnimationLibrary = ap.get_animation_library("")
	for key in MIXED:
		var row: Array = MIXED[key]
		if ap.has_animation(str(row[0])) or not ap.has_animation(str(row[1])) or not ap.has_animation(str(row[2])):
			continue
		lib.add_animation(str(row[0]), mix(ap.get_animation(str(row[1])), ap.get_animation(str(row[2]))))
		var a: Dictionary = steps.get(str(row[1]), {})
		var b: Dictionary = steps.get(str(row[2]), {})
		var r := a.duplicate(true)
		if a.has("travel") and b.has("travel"):
			r["travel"] = [(float(a["travel"][0]) + float(b["travel"][0])) * 0.5, (float(a["travel"][1]) + float(b["travel"][1])) * 0.5]
		steps[str(row[0])] = r


## Take a and take b half and half: every key of a, mixed with b sampled at the same time; the hip path likewise.
static func mix(a: Animation, b: Animation) -> Animation:
	var out := a.duplicate(true) as Animation
	for t in out.get_track_count():
		var ty := out.track_get_type(t)
		var j := b.find_track(out.track_get_path(t), ty)
		if j < 0:
			continue
		for k in out.track_get_key_count(t):
			var at := out.track_get_key_time(t, k)
			match ty:
				Animation.TYPE_ROTATION_3D:
					var q: Quaternion = out.track_get_key_value(t, k)
					out.track_set_key_value(t, k, q.slerp(b.rotation_track_interpolate(j, at), 0.5))
				Animation.TYPE_POSITION_3D:
					var p: Vector3 = out.track_get_key_value(t, k)
					out.track_set_key_value(t, k, p.lerp(b.position_track_interpolate(j, at), 0.5))
				Animation.TYPE_SCALE_3D:
					var s: Vector3 = out.track_get_key_value(t, k)
					out.track_set_key_value(t, k, s.lerp(b.scale_track_interpolate(j, at), 0.5))
	var pa := RootPath.of(a)
	if not pa.is_empty():
		var pb := RootPath.of(b)
		var pm := PackedVector3Array()
		for p in pa:
			var q := RootPath.at(pb, p.y)
			pm.append(Vector3((p.x + q.x) * 0.5, p.y, (p.z + q.y) * 0.5))
		out.set_meta(FightClips.ROOT_PATH_META, pm)
	return out


## Which balls are down now (on the floor, whatever their speed: a ball sliding on the floor is still down, and a body is
## never spun about its root while one is): [world position of each planted ball].
static func planted_balls(skel: Skeleton3D, feet: Dictionary) -> Array:
	var out: Array = []
	if feet.is_empty():
		feet["ids"] = [bone(skel, "LeftToes|ball_l"), bone(skel, "RightToes|ball_r")]
	var x := skel.global_transform
	for i in 2:
		var id: int = feet["ids"][i]
		if id < 0:
			continue
		var p: Vector3 = x * skel.get_bone_global_pose(id).origin
		if p.y - skel.global_position.y < PLANT_UP_M:
			out.append(p)
	return out


## Turn `node` by `dyaw` about the world point `about` (it stays where it is; the body swings round it).
static func pivot(node: Node3D, dyaw: float, about: Vector3) -> void:
	var before := about - node.global_position
	node.rotation = Vector3(0.0, node.rotation.y + dyaw, 0.0)
	var after := before.rotated(Vector3.UP, dyaw)
	node.global_position += Vector3(before.x - after.x, 0.0, before.z - after.z)


## The body moved so its planted balls stay put (call once per DRAWN frame, Skeleton3D.skeleton_updated): each frame the
## floor travel of every ball that was down last frame and is down now is taken back off the body (one down: it does not
## move at all; both down: their mean). Frame to frame only, so a foot landing or lifting never makes the body jump.
## Returns the correction applied (world, flat).
static func anchor(skel: Skeleton3D, node: Node3D, mem: Dictionary) -> Vector3:
	if mem.is_empty():
		mem["ids"] = [bone(skel, "LeftToes|ball_l"), bone(skel, "RightToes|ball_r")]
		mem["last"] = [Vector3.INF, Vector3.INF]
	var x := skel.global_transform
	var drift := Vector3.ZERO
	var n := 0
	var now: Array = [Vector3.INF, Vector3.INF]
	for i in 2:
		var id: int = mem["ids"][i]
		if id < 0:
			continue
		var p: Vector3 = x * skel.get_bone_global_pose(id).origin
		if p.y - skel.global_position.y >= PLANT_UP_M:
			continue
		now[i] = p
		var last: Vector3 = mem["last"][i]
		var d := Vector3(p.x - last.x, 0.0, p.z - last.z)
		if last != Vector3.INF and d.length() < ANCHOR_FRAME_M:
			drift += d
			n += 1
	var corr := Vector3.ZERO if n == 0 else -drift / float(n)
	node.global_position += corr
	for i in 2:
		mem["last"][i] = now[i] + corr if now[i] != Vector3.INF else Vector3.INF
	return corr
