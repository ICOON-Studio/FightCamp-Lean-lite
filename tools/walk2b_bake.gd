extends SceneTree
## WALK2 phase 2 (WALK2B): the four steps keyed in Cascadeur on our own body (ops/Tools/cascadeur/walk2b/author.py) made into
## step takes the game plays (StepClips' format: bare bone tracks for the 22 game bones, Hips position as travel from the
## rest). The Cascadeur body WAS ours in the guard (st_wait frame 0), so each bone's world turn since frame 0 is laid on the
## guard's own world pose here - frame 0 is the guard exactly, the bone lengths are ours, a foot pinned there is pinned here.
## No retarget, no IK, no smoothing, no offset: the take is what was keyed.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/walk2b_bake.gd -- <rb.json> <name> [out_dir]
## Prints WALK2B_BAKE <name> frames=<n> len=<s> travel=(x, z) m  first_pose_err=<deg> -> <file>.

const FreeRing := preload("res://scripts/freeplay/FreeRing.gd")
const StepClips := preload("res://scripts/fight3d/v2/StepClips.gd")
const FPS := 30.0


func _initialize() -> void:
	var a := OS.get_cmdline_user_args()
	var rb: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(str(a[0])))
	var name := str(a[1])
	var out_dir := str(a[2]) if a.size() > 2 else StepClips.DIR
	var ring = FreeRing.new()
	ring.with_picture = false
	root.add_child(ring)
	ring.setup()
	await process_frame
	var skel: Skeleton3D = ring.boxers[0]["skel"]
	var ap: AnimationPlayer = ring.boxers[0]["ap"]
	for c in skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	ap.play("st_wait")
	ap.seek(0.0, true)
	ap.pause()
	var nb := skel.get_bone_count()
	var lp: Array = []      # the guard's local poses
	var g0: Array = []      # the guard's global poses
	for b in nb:
		lp.append(skel.get_bone_pose(b))
		g0.append(skel.get_bone_global_pose(b))
	var bones: Dictionary = rb["bones"]
	var idx := {}
	for g in bones: idx[skel.find_bone(str(g))] = str(g)
	var n := int(rb["n"])
	var anim := Animation.new()
	anim.length = (n - 1) / FPS
	anim.loop_mode = Animation.LOOP_NONE
	var tr := {}
	var hips := skel.find_bone("Hips")
	var rest_o: Vector3 = skel.get_bone_rest(hips).origin
	var pt := anim.add_track(Animation.TYPE_POSITION_3D)
	anim.track_set_path(pt, NodePath("Hips"))
	for b in idx:
		tr[b] = anim.add_track(Animation.TYPE_ROTATION_3D)
		anim.track_set_path(tr[b], NodePath(idx[b]))
	var err0 := 0.0
	for f in n:
		var glob: Array = []
		glob.resize(nb)
		for b in nb:
			var par := skel.get_bone_parent(b)
			var pg: Transform3D = Transform3D() if par < 0 else glob[par]
			if idx.has(b):
				var bd: Dictionary = bones[idx[b]]
				var d := _m(bd["r"][f]) * _m(bd["r"][0]).inverse()
				var gb := (d * (g0[b] as Transform3D).basis).orthonormalized()
				var go: Vector3 = (g0[b] as Transform3D).origin
				if b == hips:
					go += (_v(bd["p"][f]) - _v(bd["p"][0])) / 100.0
				var gx := Transform3D(gb, go)
				var loc := pg.affine_inverse() * gx if par >= 0 else gx
				if b == hips:
					anim.position_track_insert_key(pt, f / FPS, loc.origin - rest_o)
					glob[b] = gx
				else:
					glob[b] = pg * Transform3D(loc.basis, (lp[b] as Transform3D).origin)
				var q := loc.basis.get_rotation_quaternion()
				anim.rotation_track_insert_key(tr[b], f / FPS, q)
				if f == 0:
					err0 = maxf(err0, rad_to_deg(q.angle_to((lp[b] as Transform3D).basis.get_rotation_quaternion())))
			else:
				glob[b] = pg * (lp[b] as Transform3D)
	var hp: Array = bones["Hips"]["p"]
	var trav := (_v(hp[n - 1]) - _v(hp[0])) / 100.0
	anim.set_meta("walk2b", "ops/Tools/cascadeur/walk2b/author.py")
	DirAccess.make_dir_recursive_absolute(out_dir)
	var path := out_dir.path_join(name + ".res")
	var e := ResourceSaver.save(anim, path)
	print("WALK2B_BAKE %s frames=%d len=%.3f travel=(%.3f, %.3f) m first_pose_err=%.4f deg -> %s %s" % [name, n, anim.length, trav.x, trav.z, err0, path, "OK" if e == OK else "SAVE FAIL %d" % e])
	quit(0)


static func _m(r: Array) -> Basis:   # Cascadeur's 3x3 (row-major) -> Basis (columns)
	return Basis(Vector3(r[0][0], r[1][0], r[2][0]), Vector3(r[0][1], r[1][1], r[2][1]), Vector3(r[0][2], r[1][2], r[2][2]))


static func _v(p: Array) -> Vector3:
	return Vector3(p[0], p[1], p[2])
