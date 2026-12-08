extends SceneTree
## ANIM30A (S608): one fixed SIDE-camera film per piece and one still from the fight's own BROADCAST camera, both men head
## to feet. The clips play PURE (every pose layer off but the skin's twist: clip_orbit.strip_modifiers; FightClips.as_bought:
## the hips travel as bought). Each picture is the clips at exactly t (seek + pause) - nothing depends on render speed.
## Code here only CHOOSES, PLACES and JOINS (a hard cut at a segment start); no bone is re-bent. Two placements:
##   layer  - an additive layer (tools/anim30a_layer.gd) shown as Godot's mixer adds it: base * rest^-1 * key, upper body
##   lock   - for an in-place walk cycle: the body node is moved so the planted (lowest) foot stays where it landed
##   python ops/Tools/godot_slot.py run --who anim30a -- python tools/hidden_desktop.py run --timeout=1800 <godot.exe> \
##       --path . --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/anim30a_film.gd -- \
##       spec=<json> out=<dir>
## spec: [{"name", "len_s", "gap", "span", "still_t", "a": [[t0, res, {opts}], ...], "b": [...] | null}]
##   a = the man the piece is about (red, left), b = the partner (blue) or null (hidden). A segment plays from t0 until the
##   next one; opts: "loop": true (wrap), "layer": <res> (added on top), "lock": true, "from": s (clip time at t0),
##   "shift": [x, z] (the body placed this far from its mark for the segment: a step's own travel carried into the next).
## Out: <out>/<name>/f00000.jpg ... (30 a second, 1280x720) and <out>/<name>_game.jpg (1280x720). One FILM line each.

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const Orbit := preload("res://tools/clip_orbit.gd")
const FPS := 30
const SIZE := Vector2i(1280, 720)
const FOV := 30.0
const LOWER := ["Hips", "LeftUpperLeg", "RightUpperLeg", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot"]

var st: Node3D
var vp: SubViewport
var cam: Camera3D
var hidden: Array = []
var studio: Array = []
var loaded := {}   # res path -> clip name, per boxer index


func _initialize() -> void:
	var spec_path := ""
	var out := "user://anim30a_film"
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		var v := s.substr(s.find("=") + 1)
		if s.begins_with("spec="):
			spec_path = v
		elif s.begins_with("out="):
			out = v
	var spec: Array = JSON.parse_string(FileAccess.get_file_as_string(spec_path))
	FightClips.as_bought = true
	st = Stage.new()
	root.add_child(st)
	await process_frame
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_10.glb", "corner": "red"},
		{"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "corner": "blue"})
	await process_frame
	st.set_process(false)
	(st.camera as Camera3D).set_process(false)
	for i in 2:
		Orbit.strip_modifiers(st.boxers[i]["skel"])
		loaded[i] = {}
	for n in st.get_children():
		if n is Node3D and n != st.boxers[0]["node"] and n != st.boxers[1]["node"] and n != st.camera:
			hidden.append(n)
	_studio()
	vp = SubViewport.new()
	vp.size = SIZE
	vp.world_3d = root.world_3d
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.msaa_3d = Viewport.MSAA_4X
	root.add_child(vp)
	cam = Camera3D.new()
	cam.fov = FOV
	vp.add_child(cam)
	cam.current = true
	for shot in spec:
		await _shot(shot as Dictionary, out)
	print("FILM DONE")
	quit(0)


func _clip(i: int, res: String) -> String:
	if not (loaded[i] as Dictionary).has(res):
		var bx: Dictionary = st.boxers[i]
		Orbit._add_res(bx["ap"], bx["skel"], res)
		loaded[i][res] = res.get_file().get_basename()
	return str(loaded[i][res])


## The segment of a timeline at time t: [clip, clip time, opts].
func _at(i: int, segs: Array, t: float) -> Array:
	var k := 0
	for j in segs.size():
		if float(segs[j][0]) <= t + 1e-6:
			k = j
	var seg: Array = segs[k]
	var opts: Dictionary = seg[2] if seg.size() > 2 else {}
	var name := _clip(i, str(seg[1]))
	var anim: Animation = (st.boxers[i]["ap"] as AnimationPlayer).get_animation(name)
	var ct := float(opts.get("from", 0.0)) + t - float(seg[0])
	ct = fposmod(ct, anim.length) if bool(opts.get("loop", false)) else clampf(ct, 0.0, anim.length)
	return [name, ct, opts]


func _pose(i: int, segs: Array, t: float) -> Dictionary:
	var a := _at(i, segs, t)
	var bx: Dictionary = st.boxers[i]
	Stage.IdleMatch.freeze(bx, str(a[0]), float(a[1]))
	var opts: Dictionary = a[2]
	if opts.has("layer"):
		_add_layer(bx, str(opts["layer"]), t - _seg_start(segs, t))
	return opts


func _seg_start(segs: Array, t: float) -> float:
	var s := 0.0
	for seg in segs:
		if float(seg[0]) <= t + 1e-6:
			s = float(seg[0])
	return s


## Godot 4's additive rule by hand: pose = base * rest^-1 * key (upper body only; the layer holds no leg track).
func _add_layer(bx: Dictionary, res: String, t: float) -> void:
	var skel: Skeleton3D = bx["skel"]
	var la := load(res) as Animation
	var lt := fposmod(t, la.length)
	for k in la.get_track_count():
		var bone := str(la.track_get_path(k))
		var b := skel.find_bone(bone)
		if b < 0 or bone in LOWER:
			continue
		var rest: Quaternion = skel.get_bone_rest(b).basis.get_rotation_quaternion()
		var key := la.rotation_track_interpolate(k, lt)
		skel.set_bone_pose_rotation(b, (skel.get_bone_pose_rotation(b) * (rest.inverse() * key)).normalized())


func _hips(i: int) -> Vector3:
	var skel: Skeleton3D = st.boxers[i]["skel"]
	return skel.global_transform * skel.get_bone_global_pose(skel.find_bone("Hips")).origin


func _feet(i: int) -> Array:
	var skel: Skeleton3D = st.boxers[i]["skel"]
	return ["LeftFoot", "RightFoot"].map(func(f): return skel.global_transform * skel.get_bone_global_pose(skel.find_bone(f)).origin)


func _shot(shot: Dictionary, out: String) -> void:
	var name := str(shot["name"])
	var a: Array = shot["a"]
	var b: Variant = shot.get("b")
	var gap := float(shot.get("gap", 1.6))
	var n0: Node3D = st.boxers[0]["node"]
	var n1: Node3D = st.boxers[1]["node"]
	n1.visible = b != null
	# Place the pair: pelvis to pelvis = gap along the ring's z line, on each one's first frame.
	n0.global_position = Vector3(n0.global_position.x, 0.0, -gap * 0.5)
	n1.global_position = Vector3(n1.global_position.x, 0.0, gap * 0.5)
	_pose(0, a, 0.0)
	var h0 := _hips(0)
	n0.global_position += Vector3(0, 0, -gap * 0.5 - h0.z)
	if b != null:
		_pose(1, b, 0.0)
		var h1 := _hips(1)
		n1.global_position += Vector3(0, 0, gap * 0.5 - h1.z)
	var base0 := n0.global_position
	# The man the piece is about stands on the LEFT (the camera on the -x side looks along +x: +z is to the right).
	var mid := Vector3(0.0, 0.0, float(shot.get("mid_z", 0.0)) + (0.0 if b != null else -gap * 0.5))
	var span := float(shot.get("span", 2.4))
	var dist := span / (2.0 * tan(deg_to_rad(FOV) * 0.5))
	cam.look_at_from_position(Vector3(mid.x - dist, 1.05, mid.z), Vector3(mid.x, 0.95, mid.z), Vector3.UP)
	var dir := out.path_join(name)
	DirAccess.make_dir_recursive_absolute(dir)
	var frames := int(round(float(shot["len_s"]) * FPS)) + 1
	var planted := -1
	var plant_at := Vector3.ZERO
	for f in frames:
		var t := f / float(FPS)
		var opts := _pose(0, a, t)
		if opts.has("shift") and not bool(opts.get("lock", false)):
			var sh: Array = opts["shift"]
			n0.global_position = base0 + Vector3(float(sh[0]), 0.0, float(sh[1]))
		elif not bool(opts.get("lock", false)):
			n0.global_position = base0
		if b != null:
			_pose(1, b, t)
		if bool(opts.get("lock", false)):
			var feet := _feet(0)
			var low := 0 if (feet[0] as Vector3).y <= (feet[1] as Vector3).y else 1
			if low == planted:
				var d: Vector3 = plant_at - (feet[low] as Vector3)
				n0.global_position += Vector3(d.x, 0.0, d.z)
			planted = low
			plant_at = _feet(0)[low]
		await RenderingServer.frame_post_draw
		vp.get_texture().get_image().save_jpg(dir.path_join("f%05d.jpg" % f), 0.9)
	# The broadcast still: the ring back, the fight's own camera placed by the stage for this pair.
	var still_t := float(shot.get("still_t", float(shot["len_s"]) * 0.5))
	n0.global_position = base0
	_pose(0, a, still_t)
	if b != null:
		_pose(1, b, still_t)
	_show_ring(true)
	st.boxers[0]["pos"] = Vector3(_hips(0).x, 0, _hips(0).z)
	st.boxers[1]["pos"] = Vector3(_hips(1).x, 0, _hips(1).z) if b != null else (st.boxers[0]["pos"] as Vector3) + Vector3(0, 0, gap)
	st.broadcast(true)
	var keep := cam.global_transform
	cam.global_transform = (st.camera as Camera3D).global_transform
	cam.fov = (st.camera as Camera3D).fov
	await RenderingServer.frame_post_draw
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_jpg(out.path_join(name + "_game.jpg"), 0.9)
	cam.global_transform = keep
	cam.fov = FOV
	_show_ring(false)
	n0.global_position = base0
	print("FILM %s %d frames gap=%.2f span=%.1f still_t=%.2f" % [name, frames, gap, span, still_t])


func _show_ring(on: bool) -> void:
	for n in hidden:
		(n as Node3D).visible = on
	for n in studio:
		(n as Node3D).visible = not on


## clip_orbit's studio: grey grid floor (a sliding foot shows on it), plain backdrop, three lights.
func _studio() -> void:
	var floor := MeshInstance3D.new()
	var plane := PlaneMesh.new()
	plane.size = Vector2(40, 40)
	floor.mesh = plane
	var mat := ShaderMaterial.new()
	var sh := Shader.new()
	sh.code = Orbit.GRID_SHADER
	mat.shader = sh
	floor.material_override = mat
	floor.position.y = 0.002
	root.add_child(floor)
	studio.append(floor)
	for l in [[Vector3(-50, 35, 0), 1.3], [Vector3(-25, -140, 0), 0.55], [Vector3(-15, 160, 0), 0.7]]:
		var d := DirectionalLight3D.new()
		d.rotation_degrees = l[0]
		d.light_energy = l[1]
		d.shadow_enabled = l[1] > 1.0
		root.add_child(d)
		studio.append(d)
	_show_ring(false)
