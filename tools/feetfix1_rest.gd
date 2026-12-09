extends SceneTree
## FEETFIX1: each MetaHuman body's rest foot (skeleton space x its scale): ankle and ball heights, the ankle->ball pitch below
## level, the shin's tilt, and the rest angle(shin, foot) feetfix1_feet.gd measures from.
const MH := preload("res://scripts/fight3d/MHRig.gd")


func _initialize() -> void:
	var dir := DirAccess.open("res://assets/models/metahuman")
	for f in dir.get_files():
		if not f.ends_with(".glb") or not f.begins_with("mh_boxer"):
			continue
		var body := MH.load_fighter("res://assets/models/metahuman/" + f)
		root.add_child(body)
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		var xf := skel.global_transform
		for s in ["Left", "Right"]:
			var k: Vector3 = xf * skel.get_bone_global_rest(skel.find_bone(s + "LowerLeg")).origin
			var a: Vector3 = xf * skel.get_bone_global_rest(skel.find_bone(s + "Foot")).origin
			var b: Vector3 = xf * skel.get_bone_global_rest(skel.find_bone(s + "Toes")).origin
			var v := b - a
			print("FF_REST %s %s ankle_y %.3f ball_y %.3f foot_len %.3f foot_pitch_down %.1f shin_tilt %.1f angle %.1f" % [f, s, a.y, b.y, v.length(),
				rad_to_deg(atan2(-v.y, Vector2(v.x, v.z).length())), rad_to_deg((a - k).angle_to(Vector3.DOWN)), rad_to_deg((a - k).angle_to(v))])
		body.queue_free()
	quit(0)
