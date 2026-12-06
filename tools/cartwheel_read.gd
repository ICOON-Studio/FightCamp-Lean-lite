extends SceneTree
## OVERHAND5 (S603): read a BAKED take on our own body, no fight tool in between - the right glove and the head over the
## hips per frame, the same numbers cartwheel_bake.gd `probe` prints for the source. Tells whether the retarget keeps the
## lifted motion or the render's layers change it.
##   <godot> --headless --audio-driver Dummy --path . --script res://tools/cartwheel_read.gd -- res=<abs .res> [glb=mh_boxer_10]
## Prints CW_READ <i> t=<s> rglove_up=<m> head_up=<m> elbow_up=<m> rglove_fwd=<m> and CW_READ DONE frames=<n>.

const MH := preload("res://scripts/fight3d/MHRig.gd")


func _initialize() -> void:
	var a := {}
	for s in OS.get_cmdline_user_args():
		if str(s).contains("="):
			a[str(s).get_slice("=", 0)] = str(s).substr(str(s).find("=") + 1)
	var body: Node3D = MH.load_fighter("res://assets/models/metahuman/%s.glb" % str(a.get("glb", "mh_boxer_10")))
	root.add_child(body)
	var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
	var anim := load(str(a["res"])) as Animation
	var tracks := []
	for t in anim.get_track_count():
		var p := anim.track_get_path(t)
		var bn := str(p.get_subname(0)) if p.get_subname_count() > 0 else str(p)
		var b := skel.find_bone(bn)
		if b >= 0:
			tracks.append([t, b, anim.track_get_type(t)])
	var ids := {}
	for n in ["Hips", "Head", "RightHand", "RightLowerArm", "RightUpperArm"]:
		ids[n] = skel.find_bone(n)
	var fwd := Vector3.ZERO
	var n := 0
	var t := 0.0
	while t <= anim.length + 0.0001:
		skel.reset_bone_poses()
		for tr in tracks:
			match int(tr[2]):
				Animation.TYPE_ROTATION_3D:
					skel.set_bone_pose_rotation(tr[1], anim.rotation_track_interpolate(tr[0], t))
				Animation.TYPE_POSITION_3D:
					if int(tr[1]) != int(ids["Hips"]) or OS.get_cmdline_user_args().has("hips"):
						skel.set_bone_pose_position(tr[1], anim.position_track_interpolate(tr[0], t) + (skel.get_bone_rest(tr[1]).origin if int(tr[1]) == int(ids["Hips"]) else Vector3.ZERO))
		var gl := []
		gl.resize(skel.get_bone_count())
		for i in skel.get_bone_count():   # parents come first in a MetaHuman skeleton
			var par := skel.get_bone_parent(i)
			gl[i] = (gl[par] as Transform3D) * skel.get_bone_pose(i) if par >= 0 else skel.get_bone_pose(i)
		var g := func(nm: String) -> Vector3: return (gl[int(ids[nm])] as Transform3D).origin
		var hp: Vector3 = g.call("Hips")
		var rh: Vector3 = g.call("RightHand")
		if n == 0:
			fwd = Vector3(0, 0, 1)
		print("CW_READ %d t=%.3f rglove_up=%.2f head_up=%.2f elbow_up=%.2f shoulder_up=%.2f rglove=(%.2f,%.2f,%.2f)" % [n, t,
			rh.y - hp.y, (g.call("Head") as Vector3).y - hp.y, (g.call("RightLowerArm") as Vector3).y - hp.y,
			(g.call("RightUpperArm") as Vector3).y - hp.y, rh.x - hp.x, rh.y - hp.y, rh.z - hp.z])
		if OS.get_cmdline_user_args().has("full"):   # S603 ACTORCORE1: world points per frame for the waiting-men measures (tools/actorcore_measure.py)
			var pts := []
			for nm in ["Hips", "Head", "LeftFoot", "RightFoot", "LeftHand", "RightHand", "UpperChest"]:
				var bi := skel.find_bone(nm)
				var v: Vector3 = (gl[bi] as Transform3D).origin
				pts.append("%s=%.4f,%.4f,%.4f" % [nm, v.x, v.y, v.z])
			print("CW_P %d %.4f %s" % [n, t, " ".join(pts)])
		n += 1
		t += 1.0 / 30.0
	print("CW_READ DONE frames=%d tracks=%d" % [n, tracks.size()])
	quit(0)
