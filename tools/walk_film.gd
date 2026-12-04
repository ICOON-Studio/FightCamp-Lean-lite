extends SceneTree
## WALK2 phase 1 (S598): the walking FILMS - one set of step takes on our boxer as FREE PLAY plays them (tools/walk_ruler.gd's
## SetBoxer: FreeBoxer's own chaining), on an empty floor with a 0.5 m grid, no ring, no bag, no opponent, no HUD. Two FIXED
## cameras at a man's height, the whole man head to feet: SIDE (from his right, square to his facing) in the window, FRONT
## (facing him) in a SubViewport; each picture of both is saved (1280x720 jpg), tools stitch them at 30 a second.
## Plan: in x4, out x4, left x4, right x4, in 2 - stop - out 2, a slow circle (side steps around a point 1.2 m ahead).
## Each reset between segments is cut out, 6 black pictures mark the cut. Prints SEGMENT <name> <first frame>, WALKFILM frames=N.
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1280x720
##       --audio-driver Dummy --fixed-fps 30 --script res://tools/walk_film.gd -- <out_dir> set=st_in_s,st_out_s,st_l_s,st_r_s

const Ruler := preload("res://tools/walk_ruler.gd")
const W := 1280
const H := 720
const CAM_D := 3.6
const CAM_Y := 1.1
const LOOK_Y := 0.85
const FOV := 40.0
## [name, start (x, z), [key, steps]...]; a step count 0 = wait that many tenths of a second
const PLAN := [
	["in", Vector2(0.0, -0.45), ["fp_forward", 4]],
	["out", Vector2(0.0, 0.45), ["fp_back", 4]],
	["left", Vector2(-0.4, 0.0), ["fp_left", 4]],
	["right", Vector2(0.4, 0.0), ["fp_right", 4]],
	["in_stop_out", Vector2(0.0, -0.2), ["fp_forward", 2], ["", 6], ["fp_back", 2]],
	["circle", Vector2(0.0, -0.6), ["fp_left", 12]],
]

var r
var out := ""
var n := 0
var side: Camera3D
var front: Camera3D
var sub: SubViewport
var shooting := false


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	out = str(args[0]) if args.size() > 0 and not str(args[0]).contains("=") else "user://walk_film"
	for d in ["side", "front"]:
		DirAccess.make_dir_recursive_absolute(out.path_join(d))
	root.size = Vector2i(W, H)
	r = Ruler.new(self)
	var want := ""
	for a in args:
		if str(a).begins_with("set="):
			want = str(a).substr(4)
	if want != "":
		var parts := want.split(",")
		var s := {}
		for i in mini(parts.size(), 4):
			s[Ruler.DIRS[i]] = parts[i]
		r.use_set(s)
	print("WALKFILM set ", JSON.stringify(r.boxer.moves))
	_stage()
	for i in 10:
		await process_frame
	process_frame.connect(_shoot)
	for seg in PLAN:
		await _segment(seg)
	process_frame.disconnect(_shoot)
	print("WALKFILM frames=%d" % n)
	quit(0)


## The ring's meshes and the bag hidden (its lights and sky kept), a grey floor with a 0.5 m grid, the two cameras.
func _stage() -> void:
	for m in r.ring.find_children("*", "GeometryInstance3D", true, false):
		if not (r.node as Node).is_ancestor_of(m):
			(m as Node3D).visible = false
	r.ring.bag.visible = false
	var floor_mat := StandardMaterial3D.new()
	floor_mat.albedo_color = Color(0.62, 0.62, 0.6)
	var plane := MeshInstance3D.new()
	plane.mesh = PlaneMesh.new()
	(plane.mesh as PlaneMesh).size = Vector2(9, 9)
	plane.material_override = floor_mat
	r.ring.add_child(plane)
	var line_mat := StandardMaterial3D.new()
	line_mat.albedo_color = Color(0.12, 0.12, 0.14)
	for i in range(-8, 9):
		for along_x in [true, false]:
			var l := MeshInstance3D.new()
			var b := BoxMesh.new()
			b.size = Vector3(9.0, 0.002, 0.012 if i != 0 else 0.03) if along_x else Vector3(0.012 if i != 0 else 0.03, 0.002, 9.0)
			l.mesh = b
			l.material_override = line_mat
			l.position = Vector3(0.0, 0.002, i * 0.5) if along_x else Vector3(i * 0.5, 0.002, 0.0)
			r.ring.add_child(l)
	side = _cam(Vector3(-CAM_D, CAM_Y, 0.15), Vector3(0.0, LOOK_Y, 0.15))
	r.ring.add_child(side)
	side.make_current()
	sub = SubViewport.new()
	sub.size = Vector2i(W, H)
	sub.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(sub)
	front = _cam(Vector3(0.0, CAM_Y, CAM_D + 0.15), Vector3(0.0, LOOK_Y, 0.15))
	sub.add_child(front)
	front.make_current()


func _cam(at: Vector3, look: Vector3) -> Camera3D:
	var c := Camera3D.new()
	c.fov = FOV
	c.position = at
	c.look_at_from_position(at, look, Vector3.UP)
	return c


func _segment(seg: Array) -> void:
	var start: Vector2 = seg[1]
	var bag := Ruler.FAR
	if str(seg[0]) == "circle":
		bag = Vector3(start.x, 0.0, start.y + 1.2)
	shooting = false   # the reset is not filmed: a black gap marks the cut (the critic is told)
	r.boxer.held = {}
	r.place(Vector3(start.x, 0.0, start.y), bag)
	r.boxer.wait()
	for i in 12:
		await process_frame
	_black(6)
	shooting = true
	print("SEGMENT %s %d" % [seg[0], n])
	for part in seg.slice(2):
		if str(part[0]) == "":
			for i in int(part[1]) * 3:
				await process_frame
			continue
		await _steps(str(part[0]), int(part[1]))
	for i in 24:
		await process_frame


func _steps(key: String, count: int) -> void:
	r.boxer.hold(key, true)
	var started := 0
	var mine = r.boxer.take
	var guard := 0
	while started < count and guard < 900:
		await process_frame
		guard += 1
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	r.boxer.hold(key, false)
	while str(r.boxer.take.get("kind", "")) == "step" and guard < 1200:
		await process_frame
		guard += 1


func _black(k: int) -> void:
	var img := Image.create(W, H, false, Image.FORMAT_RGB8)
	for i in k:
		for d in ["side", "front"]:
			img.save_jpg(out.path_join("%s/f_%04d.jpg" % [d, n]), 0.9)
		n += 1


func _shoot() -> void:
	if not shooting:
		return
	await RenderingServer.frame_post_draw
	var a := root.get_texture().get_image()
	var b := sub.get_texture().get_image()
	if a == null or b == null:
		return
	if a.get_width() != W:
		a.resize(W, H, Image.INTERPOLATE_BILINEAR)
	a.save_jpg(out.path_join("side/f_%04d.jpg" % n), 0.9)
	b.save_jpg(out.path_join("front/f_%04d.jpg" % n), 0.9)
	n += 1
