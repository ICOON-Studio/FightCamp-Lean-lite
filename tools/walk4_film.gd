extends "res://tools/walk_film.gd"
## WALK4 (S599): the films and stills walk_film.gd's plan does not hold, on its stage (the empty grey floor, the 0.5 m grid, the
## same SIDE and FRONT cameras, 1280x720 a picture), through walk_ruler.gd's SetBoxer (FREE PLAY's own _play: the take's hip
## travel carries the body, RootPath).
##   pivots - st_pivot_l_d then st_pivot_r_d, each from a settled guard, the last picture held 0.6 s; between them the cut
##            (6 black pictures). FREE PLAY has no turn slot, so the pivots are played here as takes (the turn is the take's
##            own: the hips turn inside the skeleton, the body node keeps facing +Z). Prints SEGMENT <name> <first frame>.
##   knees  - stills of the guard itself (<clip> frame 0, the body still) for each clip=a,b,...: FRONT (the film's own front
##            camera), and FOOT (from in front of the REAR foot, along its toes' line: the view in which a knee that caves
##            inside its toes shows). Writes <out>/knees/<clip>_front.png, <clip>_foot.png. Whole man in frame.
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1280x720 --audio-driver Dummy
##       --fixed-fps 30 --script res://tools/walk4_film.gd -- <out_dir> mode=pivots|knees [clips=st_wait_c,st_wait_d]

const PIVOTS := ["st_pivot_l_d", "st_pivot_r_d"]


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	out = str(args[0]) if args.size() > 0 and not str(args[0]).contains("=") else "user://walk4_film"
	var mode := "pivots"
	var clips := ["st_wait_c", "st_wait_d"]
	for a in args:
		if str(a).begins_with("mode="): mode = str(a).substr(5)
		if str(a).begins_with("clips="): clips = Array(str(a).substr(6).split(","))
	for d in ["side", "front", "knees"]:
		DirAccess.make_dir_recursive_absolute(out.path_join(d))
	root.size = Vector2i(W, H)
	r = Ruler.new(self)
	_stage()
	for i in 10:
		await process_frame
	if mode == "knees":
		await _knees(clips)
	else:
		process_frame.connect(_shoot)
		for clip in PIVOTS:
			await _pivot(clip)
		process_frame.disconnect(_shoot)
	print("WALK4FILM %s frames=%d" % [mode, n])
	quit(0)


func _pivot(clip: String) -> void:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	shooting = false
	r.boxer.held = {}
	r.place(Vector3(0.0, 0.0, 0.0))
	r.boxer.wait()
	for i in 12:
		await process_frame
	_black(6)
	shooting = true
	print("SEGMENT %s %d" % [clip, n])
	for i in 9:   # 0.3 s of the bounce first
		await process_frame
	r.boxer._play(clip, "step", "", Vector2.ZERO, 1.0, 0.0)
	var mine = r.boxer.take
	var guard := 0
	while ap.current_animation == clip and ap.current_animation_position < ap.get_animation(clip).length - 0.02 and guard < 120:
		await process_frame
		guard += 1
	ap.pause()   # hold the last picture: FREE PLAY would go back to the bounce facing +Z (no turn slot)
	r.boxer.take = {}
	for i in 18:
		await process_frame
	ap.play()


func _knees(clips: Array) -> void:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	var skel: Skeleton3D = r.skel
	r.boxer.held = {}
	r.place(Vector3.ZERO)
	for c in clips:
		r.boxer.take = {}
		ap.play(str(c))
		ap.seek(0.0, true)
		ap.pause()
		for i in 6:
			await process_frame
		var x := skel.global_transform
		var ank: Vector3 = x * skel.get_bone_global_pose(skel.find_bone("RightFoot")).origin
		var ball: Vector3 = x * skel.get_bone_global_pose(skel.find_bone("RightToes")).origin
		var fd := Vector3(ball.x - ank.x, 0.0, ball.z - ank.z).normalized()
		# FRONT: 2.8 m in front of him (closer than the film's 3.6 m), FOOT: 2.8 m out along the rear foot's toes; both at
		# hip height looking at his middle, the whole man in frame
		for v in [["front", Vector3(0.0, 0.0, 1.0)], ["foot", fd]]:
			var base := Vector3(ank.x, 0.0, ank.z) * (0.0 if v[0] == "front" else 1.0)
			var cam := _cam(base + (v[1] as Vector3) * 2.8 + Vector3(0.0, 0.85, 0.0), Vector3(base.x * 0.5, 0.8, base.z * 0.5))
			cam.fov = 44.0
			r.ring.add_child(cam)
			cam.make_current()
			for i in 3:
				await process_frame
			await RenderingServer.frame_post_draw
			root.get_texture().get_image().save_png(out.path_join("knees/%s_%s.png" % [c, v[0]]))
			cam.queue_free()
		side.make_current()
		n += 1
		print("KNEES %s rear foot dir (%.2f, %.2f) -> %s" % [c, fd.x, fd.z, out.path_join("knees")])
