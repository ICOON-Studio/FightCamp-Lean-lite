extends RefCounted
## MMAGEAR1 (S608) - MMA trunks: a shorter leg than the boxing trunks (M37 kit table row 4: "board-style or vale-tudo
## shorts", hem not below the knee). The trunks are not a garment here: MH_Trunks is a surface of the body's own skin
## (the S299 export), so there is no leg-length shape key (M37 row 1's shape key does not exist on these bodies). The leg is
## shortened by handing the trunks' triangles below the new hem back to the skin: same vertices, same UVs (the trunks
## were cut from the skin and share its map), the body's own skin material.
##   shorten(body, hem) -> triangles given back. hem = the new hem's height between the knee (0) and the hip joint (1).

const HEM_MMA := 0.5   # mid-thigh (the boxing trunks end just above the knee)


static func shorten(body: Node3D, hem: float = HEM_MMA) -> int:
	var skels := body.find_children("*", "Skeleton3D", true, false)
	if skels.is_empty():
		return 0
	var skel := skels[0] as Skeleton3D
	var knee := skel.find_bone("LeftLowerLeg")
	var hip := skel.find_bone("LeftUpperLeg")
	if knee < 0 or hip < 0:
		return 0
	var cut_y := lerpf(skel.get_bone_global_rest(knee).origin.y, skel.get_bone_global_rest(hip).origin.y, hem)
	var given := 0
	for found in body.find_children("*", "MeshInstance3D", true, false):
		var mi := found as MeshInstance3D
		if mi.skin == null or not (mi.mesh is ArrayMesh) or (mi.mesh as ArrayMesh).get_blend_shape_count() > 0:
			continue
		given += _split(mi, skel, cut_y)
	return given


static func _split(mi: MeshInstance3D, skel: Skeleton3D, cut_y: float) -> int:
	var mesh := mi.mesh as ArrayMesh
	var trunks := -1
	var skin_s := -1
	for s in mesh.get_surface_count():
		var m := mesh.surface_get_material(s)
		if m == null:
			continue
		if m.resource_name.begins_with("MH_Trunks"):
			trunks = s
		elif m.resource_name.begins_with("MH_Skin_Body"):
			skin_s = s
	if trunks < 0 or skin_s < 0:
		return 0
	var bind_bone := {}
	for bi in mi.skin.get_bind_count():
		var nm := str(mi.skin.get_bind_name(bi))
		bind_bone[bi] = skel.find_bone(nm) if not nm.is_empty() else mi.skin.get_bind_bone(bi)
	var arr: Array = mesh.surface_get_arrays(trunks)
	var verts: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
	var bones: PackedInt32Array = arr[Mesh.ARRAY_BONES]
	var index: PackedInt32Array = arr[Mesh.ARRAY_INDEX]
	if bones.is_empty() or index.is_empty():
		return 0
	var per: int = bones.size() / verts.size()
	var height := PackedFloat32Array()
	height.resize(verts.size())
	for v in verts.size():
		var b0: int = bones[v * per]
		height[v] = (skel.get_bone_global_rest(int(bind_bone.get(b0, 0))) * mi.skin.get_bind_pose(b0) * verts[v]).y
	var keep := PackedInt32Array()
	var give := PackedInt32Array()
	for t in range(0, index.size(), 3):
		var y := (height[index[t]] + height[index[t + 1]] + height[index[t + 2]]) / 3.0
		(give if y < cut_y else keep).append_array([index[t], index[t + 1], index[t + 2]])
	if give.is_empty():
		return 0
	# A clean hem: the vertices the kept and the given triangles share slide up or down the leg onto the cut line (they
	# belong to the trunks surface alone, so nothing opens); without this the hem is a saw of whole triangles.
	var in_keep := {}
	for k in keep:
		in_keep[k] = true
	var moved := {}
	for k in give:
		if in_keep.has(k) and not moved.has(k):
			moved[k] = true
			var b0: int = bones[k * per]
			var to_skel: Transform3D = skel.get_bone_global_rest(int(bind_bone.get(b0, 0))) * mi.skin.get_bind_pose(b0)
			verts[k] += to_skel.basis.inverse() * Vector3(0.0, cut_y - height[k], 0.0)
	arr[Mesh.ARRAY_VERTEX] = verts
	# Rebuild with the same surfaces in the same order (the overrides by index stay right), the given-back leg last.
	var out := ArrayMesh.new()
	var mats: Array = []
	for s in mesh.get_surface_count():
		var a: Array = mesh.surface_get_arrays(s)
		if s == trunks:
			a[Mesh.ARRAY_INDEX] = keep
			a[Mesh.ARRAY_VERTEX] = verts
		out.add_surface_from_arrays(mesh.surface_get_primitive_type(s), a, [], {}, mesh.surface_get_format(s) & Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS)
		out.surface_set_material(s, mesh.surface_get_material(s))
		out.surface_set_name(s, mesh.surface_get_name(s))
		mats.append(mi.get_surface_override_material(s))
	arr[Mesh.ARRAY_INDEX] = give
	out.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr, [], {}, mesh.surface_get_format(trunks) & Mesh.ARRAY_FLAG_USE_8_BONE_WEIGHTS)
	var last := out.get_surface_count() - 1
	out.surface_set_material(last, mesh.surface_get_material(skin_s))
	out.surface_set_name(last, "MH_Skin_Body_leg")
	var skin_active := mi.get_active_material(skin_s)
	mi.mesh = out
	for s in mats.size():
		mi.set_surface_override_material(s, mats[s])
	mi.set_surface_override_material(last, skin_active)
	return give.size() / 3
