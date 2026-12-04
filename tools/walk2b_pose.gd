extends SceneTree
## WALK2 phase 2 (WALK2B): dumps the guard pose the step takes must start and end in - StepClips' st_wait at t=0 on the
## FREE PLAY body (FreeRing.BODY) - with every bone's name, parent, rest and pose (local and global, metres, Godot space),
## plus the glTF node name of each bone (the source GLB's own names, which Blender / Cascadeur see).
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/walk2b_pose.gd -- <out.json> [clip=st_wait] [t=0]

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out := str(args[0]) if args.size() > 0 else "user://walk2b_pose.json"
	var clip := "st_wait"
	var t := 0.0
	for a in args:
		if str(a).begins_with("clip="): clip = str(a).substr(5)
		if str(a).begins_with("t="): t = float(str(a).substr(2))
	var ring = FreeRing.new()
	ring.with_picture = false
	root.add_child(ring)
	ring.setup()
	await process_frame
	var skel: Skeleton3D = ring.boxers[0]["skel"]
	var ap: AnimationPlayer = ring.boxers[0]["ap"]
	for c in skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	ap.stop()
	ap.play(clip)
	ap.seek(t, true)
	ap.pause()
	var anim := ap.get_animation(clip)
	var tracks := []
	for i in mini(anim.get_track_count(), 400):
		tracks.append([str(anim.track_get_path(i)), anim.track_get_type(i)])
	var bones := []
	for b in skel.get_bone_count():
		var rest := skel.get_bone_rest(b)
		var pose := skel.get_bone_pose(b)
		var g := skel.get_bone_global_pose(b)
		var gr := skel.get_bone_global_rest(b)
		bones.append({"name": skel.get_bone_name(b), "parent": skel.get_bone_parent(b),
			"rest": _xf(rest), "pose": _xf(pose), "gpose": _xf(g), "grest": _xf(gr)})
	var node_xf := skel.global_transform
	var res := {"clip": clip, "t": t, "length": anim.length, "skel_path": str(skel.get_path()), "skel_global": _xf(node_xf),
		"tracks": tracks, "bones": bones, "body": FreeRing.BODY}
	var f := FileAccess.open(out, FileAccess.WRITE)
	f.store_string(JSON.stringify(res))
	f.close()
	print("WALK2B_POSE bones=%d tracks=%d clip=%s len=%.3f -> %s" % [bones.size(), tracks.size(), clip, anim.length, out])
	quit(0)


func _xf(x: Transform3D) -> Array:
	var q := x.basis.get_rotation_quaternion()
	return [x.origin.x, x.origin.y, x.origin.z, q.x, q.y, q.z, q.w, x.basis.get_scale().x]
