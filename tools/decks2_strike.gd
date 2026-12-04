extends SceneTree
## DECKS2 (S597): our rig in a plain studio for the deck pictures - the KICKCLIPS2 takes (tools/kick_sheet.gd's route: RkRetarget,
## raw, no modifiers) with the ATTACKER in the blue corner, both men barefoot (BoxerBuild's discipline switch: kickboxing wears
## no boots), no ring and no crowd (the repaint paints each sport's own place). Per moment and side: <take>_r<range cm>_a<az>_<k>.png.
##   python ops/Tools/godot_slot.py run --who decks2 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##       --windowed --resolution 1280x960 --audio-driver Dummy --script res://tools/decks2_strike.gd -- out=<dir> \
##       shots=kicks/low_kick@1.15@0.2@0.4,kicks/knee@0.78@0.25@0.55   (take@range m@first share@last share)  n=6  az=0,180

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const RkRetarget := preload("res://scripts/fight3d/RkRetarget.gd")
const Orbit := preload("res://tools/clip_orbit.gd")

var st: Node3D
var cam: Camera3D


func _arg(key: String, def: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(key + "="):
			return str(a).substr(key.length() + 1)
	return def


func _w(skel: Skeleton3D, bone: String) -> Vector3:
	return skel.global_transform * skel.get_bone_global_pose(skel.find_bone(bone)).origin


func _clip(bx: Dictionary, path: String, nm: String) -> Animation:
	var skel: Skeleton3D = bx["skel"]
	var ap: AnimationPlayer = bx["ap"]
	var anim := RkRetarget.build(skel, path, 0.0, 999.0, true)
	if anim == null:
		return null
	var prefix := str(ap.get_node(ap.root_node).get_path_to(skel))
	for t in anim.get_track_count():
		anim.track_set_path(t, NodePath("%s:%s" % [prefix, str(anim.track_get_path(t))]))
	var lib: AnimationLibrary = ap.get_animation_library("")
	if lib.has_animation(nm):
		lib.remove_animation(nm)
	lib.add_animation(nm, anim)
	return anim


func _seek(bx: Dictionary, nm: String, t: float) -> void:
	var ap: AnimationPlayer = bx["ap"]
	ap.play(nm)
	ap.seek(t, true)


## the studio: the ring's own lights and environment; its ropes, posts, apron, floor and crowd hidden; a plain grey floor
func _studio() -> void:
	var ring := st.get_node_or_null("RingSet")
	if ring != null:
		for g in ring.find_children("*", "GeometryInstance3D", true, false):
			(g as GeometryInstance3D).visible = false
	var floor := MeshInstance3D.new()
	var plane := PlaneMesh.new()
	plane.size = Vector2(14, 14)
	floor.mesh = plane
	var m := StandardMaterial3D.new()
	m.albedo_color = Color(0.55, 0.56, 0.58)
	m.roughness = 0.95
	floor.material_override = m
	floor.name = "StudioFloor"
	st.add_child(floor)


func _initialize() -> void:
	FightClips.untouched = true
	var out := _arg("out", "E:/FightCamp/wt_tmp/DECKS2/render")
	DirAccess.make_dir_recursive_absolute(out)
	var n := int(_arg("n", "6"))
	var shots: Array = Array(_arg("shots", "kicks/low_kick@1.15@0.2@0.4").split(","))
	var azs: Array = Array(_arg("az", "0").split(","))
	st = Stage.new()
	root.add_child(st)
	await process_frame
	var disc := _arg("discipline", "kickboxing")
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_02.glb", "corner": "blue", "stance": "orthodox", "discipline": disc},
		{"glb": "res://assets/models/metahuman/mh_boxer_01.glb", "corner": "red", "stance": "orthodox", "discipline": disc})
	await process_frame
	st.set_process(false)
	_studio()
	var a: Dictionary = st.boxers[0]
	var b: Dictionary = st.boxers[1]
	for bx in [a, b]:
		Orbit.strip_modifiers(bx["skel"])
	var node_a: Node3D = a["node"]
	var node_b: Node3D = b["node"]
	var fwd := (node_a.global_transform.basis.z * Vector3(1, 0, 1)).normalized()
	var side := fwd.cross(Vector3.UP).normalized()
	var b0 := node_b.global_transform
	cam = Camera3D.new()
	cam.fov = 38.0
	root.add_child(cam)
	cam.current = true
	for shot in shots:
		var parts := str(shot).split("@")
		var take := parts[0]
		var rng := float(parts[1]) if parts.size() > 1 else 1.25
		var s0 := float(parts[2]) if parts.size() > 2 else 0.2
		var s1 := float(parts[3]) if parts.size() > 3 else 0.5
		var nm := take.get_file()
		var anim := _clip(a, "res://assets/anim/%s_mixamo.fbx" % take, "ds_" + nm)
		if anim == null:
			print("DECKS2_STRIKE MISSING ", take)
			continue
		var home := b0
		home.origin = node_a.global_position + fwd * rng
		node_b.global_transform = home
		(b["ap"] as AnimationPlayer).stop()   # the target keeps the guard the stage gave him (kick_sheet's route)
		for azs_i in azs:
			var az := deg_to_rad(float(azs_i))
			var tag := "%s_r%d_a%d" % [nm, int(round(rng * 100.0)), int(azs_i)]
			for k in n:
				var t := anim.length * lerpf(s0, s1, float(k) / maxf(1.0, float(n - 1)))
				_seek(a, "ds_" + nm, t)
				var ha := _w(a["skel"], "Hips")
				var centre := Vector3((ha.x + node_b.global_position.x) * 0.5, 1.0, (ha.z + node_b.global_position.z) * 0.5)
				var dir := (-side).rotated(Vector3.UP, az)
				cam.global_position = centre + dir * 4.2 + Vector3.UP * 0.35
				cam.look_at(centre, Vector3.UP)
				await process_frame
				await RenderingServer.frame_post_draw
				root.get_viewport().get_texture().get_image().save_png(out.path_join("%s_%d.png" % [tag, k]))
				print("DECKS2_STRIKE %s %d t=%.2f" % [tag, k, t])
	print("DECKS2_STRIKE done")
	quit(0)
