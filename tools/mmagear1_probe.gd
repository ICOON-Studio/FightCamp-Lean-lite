extends SceneTree
## MMAGEAR1 (S608): measures our men's hands for the MMA glove - the palm frame the glove rides (X index->little knuckle,
## Y wrist->middle knuckle, Z = X x Y), the finger joints in it, which side of Z is the back of the hand, and the hand's
## skin points (rest pose) so tools/mmagear1_glove.py fits the pads to a real hand. Also: do the clips key the fingers?
##   <godot> --headless --path . --audio-driver Dummy --script res://tools/mmagear1_probe.gd -- <out_dir> [bodies=02,01]

const MH := preload("res://scripts/fight3d/MHRig.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const FINGERS := ["Thumb", "Index", "Middle", "Ring", "Little"]
const JOINTS := ["Metacarpal", "Proximal", "Intermediate", "Distal"]


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out_dir := str(args[0]) if not args.is_empty() else "user://mmagear1_probe"
	var bodies := "02,01"
	for a in args:
		if str(a).begins_with("bodies="):
			bodies = str(a).substr(7)
	DirAccess.make_dir_recursive_absolute(out_dir)
	var report := {}
	for id in bodies.split(","):
		var body := MH.load_fighter("res://assets/models/metahuman/mh_boxer_%s.glb" % id)
		root.add_child(body)
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		var rep := {}
		for side in ["Left", "Right"]:
			rep[side] = _hand(body, skel, side, out_dir, id)
		if id == bodies.split(",")[0]:
			var ap := body.find_children("*", "AnimationPlayer", true, false)[0] as AnimationPlayer
			FightClips.load_into(ap, skel)
			var keyed := {}
			var clips := 0
			for anim_name in ap.get_animation_list():
				clips += 1
				var anim := ap.get_animation(anim_name)
				for t in anim.get_track_count():
					var bone := str(anim.track_get_path(t).get_concatenated_subnames())
					for f in FINGERS:
						if bone.contains(f):
							keyed[bone] = int(keyed.get(bone, 0)) + 1
			rep["clips"] = clips
			rep["finger_tracks"] = keyed
		report[id] = rep
		body.queue_free()
	var f := FileAccess.open(out_dir.path_join("probe.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, "  "))
	f.close()
	print("MMAGEAR1_PROBE wrote ", out_dir.path_join("probe.json"))
	quit(0)


static func _frame(skel: Skeleton3D, side: String) -> Transform3D:
	var w := skel.get_bone_global_rest(skel.find_bone(side + "Hand")).origin
	var m := skel.get_bone_global_rest(skel.find_bone(side + "MiddleProximal")).origin
	var i := skel.get_bone_global_rest(skel.find_bone(side + "IndexProximal")).origin
	var l := skel.get_bone_global_rest(skel.find_bone(side + "LittleProximal")).origin
	var along := (m - w).normalized()
	var across := (i - l) - along * (i - l).dot(along)
	across = across.normalized()
	return Transform3D(Basis(across, along, across.cross(along).normalized()), w)


func _hand(body: Node3D, skel: Skeleton3D, side: String, out_dir: String, id: String) -> Dictionary:
	var fr := _frame(skel, side)
	var inv := fr.affine_inverse()
	var joints := {}
	var hand_bones := {}
	hand_bones[skel.find_bone(side + "Hand")] = "Hand"
	for f in FINGERS:
		for j in JOINTS:
			var b := skel.find_bone(side + f + j)
			if b >= 0:
				joints[f + j] = _v(inv * skel.get_bone_global_rest(b).origin)
				hand_bones[b] = f + j
	# Helper bones of the MetaHuman palm (index_metacarpal_l ...) count as the hand.
	var tag := "_l" if side == "Left" else "_r"
	for b in skel.get_bone_count():
		var bn := str(skel.get_bone_name(b))
		if bn.ends_with(tag) and (bn.begins_with("index_") or bn.begins_with("middle_") or bn.begins_with("ring_") or bn.begins_with("pinky_") or bn.begins_with("thumb_")):
			if not hand_bones.has(b):
				hand_bones[b] = bn
	var pts := PackedStringArray()
	var arm := PackedStringArray()
	var lo := Vector3(9, 9, 9)
	var hi := -lo
	for found in body.find_children("*", "MeshInstance3D", true, false):
		var mi := found as MeshInstance3D
		if mi.skin == null or not (mi.mesh is ArrayMesh):
			continue
		var bind_bone := {}
		for bi in mi.skin.get_bind_count():
			var nm := str(mi.skin.get_bind_name(bi))
			bind_bone[bi] = skel.find_bone(nm) if not nm.is_empty() else mi.skin.get_bind_bone(bi)
		var mesh := mi.mesh as ArrayMesh
		for s in mesh.get_surface_count():
			var mat := mesh.surface_get_material(s)
			if mat == null or not mat.resource_name.begins_with("MH_Skin"):
				continue
			var arr: Array = mesh.surface_get_arrays(s)
			var verts: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
			var bones: PackedInt32Array = arr[Mesh.ARRAY_BONES]
			var weights: PackedFloat32Array = arr[Mesh.ARRAY_WEIGHTS]
			if bones.is_empty():
				continue
			var per: int = bones.size() / verts.size()
			for v in verts.size():
				var w := 0.0
				var top := -1
				var top_w := 0.0
				for k in per:
					var sb: int = int(bind_bone.get(bones[v * per + k], -1))
					if hand_bones.has(sb):
						w += weights[v * per + k]
						if weights[v * per + k] > top_w:
							top_w = weights[v * per + k]
							top = bones[v * per + k]
				if w < 0.5:
					# The wrist and forearm skin the strap goes round (any bone; the rest pose puts every bind in one place).
					var b0: int = bones[v * per]
					var q := inv * (skel.get_bone_global_rest(int(bind_bone[b0])) * mi.skin.get_bind_pose(b0) * verts[v])
					if q.y > -0.10 and q.y < 0.02 and Vector2(q.x, q.z).length() < 0.075:
						arm.append("%.5f %.5f %.5f arm" % [q.x, q.y, q.z])
					continue
				var p := inv * (skel.get_bone_global_rest(int(bind_bone[top])) * mi.skin.get_bind_pose(top) * verts[v])
				lo = lo.min(p)
				hi = hi.max(p)
				pts.append("%.5f %.5f %.5f %s" % [p.x, p.y, p.z, hand_bones[int(bind_bone[top])]])
	var f := FileAccess.open(out_dir.path_join("hand_%s_%s.txt" % [id, side]), FileAccess.WRITE)
	f.store_string("\n".join(pts))
	f.close()
	f = FileAccess.open(out_dir.path_join("arm_%s_%s.txt" % [id, side]), FileAccess.WRITE)
	f.store_string("\n".join(arm))
	f.close()
	# Which side is the back of the hand: the metacarpal stretch, skin above (+Z) and below (-Z) the bone line.
	var up := 0.0
	var down := 0.0
	var len_m: float = (joints["MiddleProximal"] as Array)[1]
	for line in pts:
		var c := line.split(" ")
		var y := float(c[1])
		if y > 0.3 * len_m and y < 0.75 * len_m and absf(float(c[0])) < 0.02:
			up = maxf(up, float(c[2]))
			down = minf(down, float(c[2]))
	return {"frame_origin": _v(fr.origin), "frame_x": _v(fr.basis.x), "frame_y": _v(fr.basis.y), "frame_z": _v(fr.basis.z),
		"joints": joints, "skin_box": [_v(lo), _v(hi)], "skin_points": pts.size(), "metacarpal_skin_plus_z": up, "metacarpal_skin_minus_z": down}


static func _v(p: Vector3) -> Array:
	return [snappedf(p.x, 0.0001), snappedf(p.y, 0.0001), snappedf(p.z, 0.0001)]
