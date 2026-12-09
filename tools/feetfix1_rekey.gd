extends RefCounted
## FEETFIX1 (S610, ops/research/TASK_FEETFIX1.md): the waiting takes' TOE channels re-keyed. The owner on the MMA waiting still:
## "the fighters still do not look normal look at their feet the are walking wierd" - barefoot, the toes hang down past the
## ball like a dancer's point (the take's own toe keys curl 15 deg down at the guard and up to 37 deg on a lifted step foot;
## measured off the skeleton, docs/FEETFIX1_RESULT.md). A real boxer between punches stands on the BALLS of his feet with the
## toes flat on the canvas (K46). So, IN THE TAKE'S KEYS (THINKLIFE3 / LIVEGUARD4's method: a copy of the take with its keys
## edited, played by the game's player exactly as the take was; never a layer on the pictures):
##   toes(anim, skel, down_deg)  each Toes (ball) joint keyed so the toe points no lower than down_deg below level (skeleton
##       space, Y up), by FK of the take's own keys; a toe already level or up is left as keyed. Dense keys (30 a second)
##       where the edit needs them; a take with no toe track gets one from the rest (level).
## every_clip(ap, skel) re-keys every take in a man's player (the waiting renders play many: the chain, the wait moves, the
## guard the loops hold) and returns how many keys it turned.

const RK := preload("res://tools/liveguard4_rekey.gd")
const RK5 := preload("res://tools/liveguard5_rekey.gd")
const SIDES := ["Left", "Right"]


## the toe's direction (ball -> tip) at rest, skeleton space: along the rest foot, level (the rest foot stands flat)
static func toe_dir0(skel: Skeleton3D, side: String) -> Vector3:
	var a := skel.get_bone_global_rest(skel.find_bone(side + "Foot")).origin
	var b := skel.get_bone_global_rest(skel.find_bone(side + "Toes")).origin
	return ((b - a) * Vector3(1, 0, 1)).normalized()


## deg the toe points below level for a toe bone's skeleton-space turn g
static func down_deg(skel: Skeleton3D, side: String, g: Quaternion) -> float:
	var qr := skel.get_bone_global_rest(skel.find_bone(side + "Toes")).basis.get_rotation_quaternion()
	var d := (g * qr.inverse()) * toe_dir0(skel, side)
	return rad_to_deg(atan2(-d.y, Vector2(d.x, d.z).length()))


static func toes(src: Animation, skel: Skeleton3D, down_max: float = 0.0) -> Array:
	var anim := src.duplicate(true) as Animation
	var turned := 0
	for side in SIDES:
		var tb := skel.find_bone(side + "Toes")
		if tb < 0:
			continue
		var qr := skel.get_bone_global_rest(tb).basis.get_rotation_quaternion()
		var d0 := toe_dir0(skel, side)
		var tr := RK5.dense(anim, skel, side + "Toes")
		var vals: Array = []
		for k in anim.track_get_key_count(tr):
			var t := anim.track_get_key_time(tr, k)
			var local: Quaternion = anim.track_get_key_value(tr, k)
			var g := RK.fk(anim, skel, tb, t).basis.get_rotation_quaternion()
			var d := (g * qr.inverse()) * d0
			var dn := rad_to_deg(atan2(-d.y, Vector2(d.x, d.z).length()))
			if dn <= down_max + 0.05:
				vals.append(local)
				continue
			var ax := d.cross(Vector3.UP)
			if ax.length() < 1e-5:
				vals.append(local)
				continue
			var q := Quaternion(ax.normalized(), deg_to_rad(dn - down_max))   # about d x UP: the tip turns up
			if (q * d).y < d.y:
				q = q.inverse()
			vals.append(RK._pre(anim, skel, tb, t, local, q))
			turned += 1
		for k in vals.size():
			anim.track_set_key_value(tr, k, vals[k])
	return [anim, turned]


## every take of one man re-keyed in his player (RK.put keeps the library the player reads)
static func every_clip(ap: AnimationPlayer, skel: Skeleton3D, down_max: float = 0.0) -> Array:
	var n := 0
	var keys := 0
	for lib_name in ap.get_animation_library_list():
		var lib := ap.get_animation_library(lib_name)
		for clip in lib.get_animation_list():
			var a: Animation = lib.get_animation(clip)
			if a == null or a.get_track_count() == 0:
				continue
			var r := toes(a, skel, down_max)
			if int(r[1]) == 0:
				continue
			(r[0] as Animation).set_meta("feetfix1", "toes no lower than %.0f deg below level (%d keys turned)" % [down_max, r[1]])
			lib.remove_animation(clip)
			lib.add_animation(clip, r[0])
			n += 1
			keys += int(r[1])
	return [n, keys]
