extends SceneTree
## ANIM30A (S608): bakes an ADDITIVE upper-body layer from a whole-body Punch PRO take (L_tired, L_hurt). Nothing is
## re-bent: each upper-body bone's key is the take's own rotation as a delta from the same performer's fresh guard
## (Punch PRO Idle, its first frame), stored the way Godot 4's mixer adds a clip (AnimationNodeAdd2 / Add3: the key is
## rest * delta, the mixer multiplies the base pose by rest^-1 * key). Legs, hips and the floor travel stay out: the layer
## plays over whatever stance the boxer stands in.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/anim30a_layer.gd -- \
##       src=<res> ref=<res> out=<res>
## delta(t) = ref(0)^-1 * src(t) in the bone's local space; key(t) = rest * delta(t).

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const LOWER := ["Hips", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot",
	"LeftToes", "RightToes", "LeftToesEnd", "RightToesEnd", "LeftToeBase", "RightToeBase", "Root"]


func _initialize() -> void:
	var src := ""
	var ref := ""
	var out := ""
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		var v := s.substr(s.find("=") + 1)
		if s.begins_with("src="):
			src = v
		elif s.begins_with("ref="):
			ref = v
		elif s.begins_with("out="):
			out = v
	var st: Node3D = Stage.new()
	root.add_child(st)
	await process_frame
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_10.glb", "corner": "red"},
		{"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "corner": "blue"})
	await process_frame
	st.set_process(false)
	var skel: Skeleton3D = st.boxers[0]["skel"]
	var a_src := load(src) as Animation
	var a_ref := load(ref) as Animation
	var ref0 := {}
	for t in a_ref.get_track_count():
		if a_ref.track_get_type(t) == Animation.TYPE_ROTATION_3D:
			ref0[str(a_ref.track_get_path(t))] = a_ref.rotation_track_interpolate(t, 0.0)
	var o := Animation.new()
	o.length = a_src.length
	o.loop_mode = Animation.LOOP_LINEAR
	var kept := 0
	var biggest := 0.0
	for t in a_src.get_track_count():
		if a_src.track_get_type(t) != Animation.TYPE_ROTATION_3D:
			continue
		var bone := str(a_src.track_get_path(t))
		if bone in LOWER or not ref0.has(bone):
			continue
		var b := skel.find_bone(bone)
		if b < 0:
			continue
		var rest: Quaternion = skel.get_bone_rest(b).basis.get_rotation_quaternion()
		var r0inv: Quaternion = (ref0[bone] as Quaternion).inverse()
		var nt := o.add_track(Animation.TYPE_ROTATION_3D)
		o.track_set_path(nt, NodePath(bone))
		for k in a_src.track_get_key_count(t):
			var q: Quaternion = a_src.track_get_key_value(t, k)
			var d := (r0inv * q).normalized()
			var ang := rad_to_deg(d.get_angle())
			biggest = maxf(biggest, minf(ang, 360.0 - ang))
			o.rotation_track_insert_key(nt, a_src.track_get_key_time(t, k), (rest * d).normalized())
		kept += 1
	var err := ResourceSaver.save(o, out)
	print("LAYER %s -> %s tracks=%d len=%.2f s biggest_delta=%.1f deg err=%d" % [src.get_file(), out, kept, o.length, biggest, err])
	quit(0 if err == OK else 1)
