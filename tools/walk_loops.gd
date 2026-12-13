extends SceneTree
## PRACTICE3 (S626): LOOPS CUT FROM A CONTINUOUS FOOTWORK TAKE (the bought ActorCore "Footwork Move 02": one boxer advancing on
## the bounce for 8 s). mode=find lists the windows whose first and last pose meet, how he faces against the way he goes and
## how fast; mode=bake writes one as a loop: turned so he faces +Z as our guard does, its last BLEND seconds eased into its
## first pose, its hip travel kept beside it (FightClips.ROOT_PATH_META, read by the mover).
##   Godot --headless --audio-driver Dummy --path . --script res://tools/walk_loops.gd -- mode=find take=<res> t0=3.2 t1=11.2
##   ... -- mode=bake take=<res> a=4.60 b=7.60 name=mv_in out=res://assets/anim/baked/walk/ [back]

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const FreeTakes := preload("res://scripts/freeplay/FreeTakes.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const DT := 1.0 / 60.0

var ap: AnimationPlayer
var skel: Skeleton3D
var args := {}


func _initialize() -> void:
	root.size = Vector2i(640, 360)
	for a in OS.get_cmdline_user_args():
		args[a.get_slice("=", 0)] = a.get_slice("=", 1) if a.contains("=") else "1"
	var fp = FreePlay.open(root, {"glb": "res://assets/models/metahuman/%s.glb" % args.get("glb", "mh_boxer_11"), "room": "free"})
	for i in 20:
		await process_frame
	var bx: Dictionary = fp.ring.boxers[0]
	ap = bx["ap"]
	skel = bx["skel"]
	fp.ring.set_process(false)
	_guard()
	if args.has("rk"):   # a take built at run time by the captured route (the Mixamo side-step walks)
		var a: Animation = load("res://scripts/fight3d/RkClips.gd").build(skel, str(args["rk"]))
		print("RK ", args["rk"], " ", "none" if a == null else "%.2f s, %d tracks, meta %s" % [a.length, a.get_track_count(), str(a.get_meta_list())])
		if a == null:
			quit()
			return
		var pre := str(ap.get_node(ap.root_node).get_path_to(skel))
		for i in a.get_track_count():
			var tp := str(a.track_get_path(i))
			if not tp.begins_with(pre):
				a.track_set_path(i, NodePath(pre + ":" + tp.get_slice(":", tp.get_slice_count(":") - 1)))
		load("res://scripts/fight3d/FightClips.gd").hold_root_xz(a)
		ap.get_animation_library("").add_animation("src", a)
	else:
		FreeTakes.add(bx, "src", str(args["take"]))
	if args.get("mode", "find") == "find":
		_find()
	elif args["mode"] == "feet":
		_feet()
	quit()


func _b(names: String) -> int:
	for n in names.split("|"):
		if skel.find_bone(n) >= 0:
			return skel.find_bone(n)
	return -1


func _pose(clip: String, t: float) -> Dictionary:
	if ap.current_animation != clip:
		ap.play(clip)
	ap.seek(t, true)
	var o := RootPath.at(RootPath.of(ap.get_animation(clip)), t)
	var g := {}
	for k in {"hip": "Hips|pelvis", "chest": "UpperChest|spine_05|Chest", "head": "Head|head", "l": "LeftToes|ball_l", "r": "RightToes|ball_r", "la": "LeftFoot|foot_l",
			"ra": "RightFoot|foot_r", "lh": "LeftHand|hand_l", "rh": "RightHand|hand_r", "ls": "LeftUpperArm|upperarm_l", "rs": "RightUpperArm|upperarm_r", "lt": "LeftUpperLeg|thigh_l", "rt": "RightUpperLeg|thigh_r", "lk": "LeftLowerLeg|calf_l", "rk": "RightLowerLeg|calf_r"}.keys():
		g[k] = skel.get_bone_global_pose(_b({"hip": "Hips|pelvis", "chest": "UpperChest|spine_05|Chest", "head": "Head|head", "l": "LeftToes|ball_l", "r": "RightToes|ball_r", "la": "LeftFoot|foot_l",
			"ra": "RightFoot|foot_r", "lh": "LeftHand|hand_l", "rh": "RightHand|hand_r", "ls": "LeftUpperArm|upperarm_l", "rs": "RightUpperArm|upperarm_r", "lt": "LeftUpperLeg|thigh_l", "rt": "RightUpperLeg|thigh_r", "lk": "LeftLowerLeg|calf_l", "rk": "RightLowerLeg|calf_r"}[k])).origin
	g["o"] = o
	return g


## yaw (deg, 0 = +Z, + = to his left) of the way across the shoulders / hips, the lead-to-rear foot line, the head's gloves
static func _yaw(v: Vector3) -> float:
	return rad_to_deg(atan2(v.x, v.z))


func _facing(g: Dictionary) -> Array:
	var s: Vector3 = g["ls"] - g["rs"]
	var h: Vector3 = g["lt"] - g["rt"]
	var f: Vector3 = g["l"] - g["r"]
	var lt: Vector3 = g["l"] - g["la"]
	var rt: Vector3 = g["r"] - g["ra"]
	return [_yaw(s.cross(Vector3.UP)), _yaw(h.cross(Vector3.UP)), _yaw(f), _yaw(lt), _yaw(rt)]


func _guard() -> void:
	for c in ["st_wait_f", "pro_idle", "st_in_g"]:
		if ap.has_animation(c):
			var f := _facing(_pose(c, 0.2))
			print("GUARD %-10s chest %.0f hips %.0f foot line %.0f lead toe %.0f rear toe %.0f" % [c, f[0], f[1], f[2], f[3], f[4]])


func _dist(a: Dictionary, b: Dictionary) -> float:
	var m := 0.0
	for k in ["hip", "chest", "head", "l", "r", "la", "ra", "lh", "rh", "lk", "rk"]:
		m += (a[k] as Vector3).distance_to(b[k])
	return m / 11.0


func _find() -> void:
	var t0 := float(args.get("t0", "0"))
	var t1 := float(args.get("t1", "99"))
	t1 = minf(t1, ap.get_animation("src").length)
	var P: Array = []
	var t := t0
	while t <= t1:
		var g := _pose("src", t)
		g["t"] = t
		P.append(g)
		t += 1.0 / 30.0
	var sum := [0.0, 0.0, 0.0, 0.0, 0.0]
	for g in P:
		var f := _facing(g)
		for i in 5:
			sum[i] += f[i] / P.size()
	var o: Vector2 = P[-1]["o"] - P[0]["o"]
	print("SRC %.2f-%.2f goes %.0f deg at %.2f m/s | chest %.0f hips %.0f foot line %.0f lead toe %.0f rear toe %.0f" % [t0, t1, rad_to_deg(atan2(o.x, o.y)), o.length() / (t1 - t0), sum[0], sum[1], sum[2], sum[3], sum[4]])
	var L: Array = []
	var lo := int(float(args.get("min", "0.6")) * 30)
	var hi := int(float(args.get("max", "3.2")) * 30)
	for i in P.size():
		for j in range(i + lo, mini(P.size(), i + hi)):
			var d := _dist(P[i], P[j])
			if d < 0.05:
				var e: Vector2 = P[j]["o"] - P[i]["o"]
				L.append([d, P[i]["t"], P[j]["t"], e.length() / (P[j]["t"] - P[i]["t"]), rad_to_deg(atan2(e.x, e.y))])
	L.sort_custom(func(x, y): return x[0] < y[0])
	for k in mini(24, L.size()):
		print("LOOP %.3f m apart  %.2f-%.2f (%.2f s)  %.2f m/s at %.0f deg" % [L[k][0], L[k][1], L[k][2], L[k][2] - L[k][1], L[k][3], L[k][4]])


## When each foot is on the floor and still (ball and ankle), world metres along the way he goes: the steps of the take.
func _feet() -> void:
	var t := float(args.get("t0", "0"))
	var t1 := float(args.get("t1", "99"))
	var u := deg_to_rad(float(args.get("way", "55")))
	var dir := Vector2(sin(u), cos(u))
	var last := {}
	var run := {"l": [], "r": []}
	while t <= minf(t1, ap.get_animation("src").length):
		var g := _pose("src", t)
		for k in ["l", "r"]:
			var p := Vector2(g[k].x, g[k].z) + (g["o"] as Vector2)
			var sp := 0.0 if not last.has(k) else p.distance_to(last[k]) * 60.0
			last[k] = p
			var on := sp < float(args.get("still", "0.30"))
			var R: Array = run[k]
			if on:
				if R.is_empty() or t - float(R[-1][1]) > 0.05:
					R.append([t, t, p, g[k].y, g[k].y])
				R[-1][1] = t
				R[-1][3] = minf(R[-1][3], g[k].y)
				R[-1][4] = maxf(R[-1][4], g[k].y)
		t += DT
	for k in ["l", "r"]:
		var line := "FEET %s: " % k
		for r in run[k]:
			if r[1] - r[0] > 0.04:
				line += " %.2f-%.2f @%.2f/%.2f (y %.3f..%.3f)" % [r[0], r[1], (r[2] as Vector2).dot(dir), (r[2] as Vector2).dot(Vector2(dir.y, -dir.x)), r[3], r[4]]
		print(line)
