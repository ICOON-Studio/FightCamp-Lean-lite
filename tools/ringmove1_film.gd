extends "res://tools/walk7_film.gd"
## RINGMOVE1 (S601, ops/research/TASK_RINGMOVE1.md item 5): THE FILM of two men moving between exchanges by a standing order.
## One tool: it extends tools/walk7_film.gd (WALK7's film tool) and keeps its rule - the men are placed ONCE, before the first
## picture, and never moved by the tool on a filmed frame (no cuts inside a take). The men and their orders are
## tools/ringmove1_script.gd's Duo and Orders (FREE PLAY's mover on both, the game's st_*_g takes); nothing here moves a bone.
## Three lenses on the same 40 s, every frame, no cuts:
##   side      the fight's broadcast main shot (RingCamera SHOTS "main": 3.1 m from the pair's middle, lens 1.85 m up,
##             side-on to their line; middle eased 0.45 s, side eased 0.9 s), the ropes between lens and men faded (RopeFade)
##   shoulder  over A's right shoulder at B (1.3 m behind A, 0.45 m right, 1.7 m up), eased 0.3 s
##   top       GROUNDVIEW1's top view: TOP_OFF_M off the vertical, both men whole with a margin, their line across the picture
## Each picture 1280x720 jpg: <out>/<order>/<cam>/f_%04d.jpg; the track (every drawn frame, both men) <out>/<order>_track.json.
##   python ops/Tools/godot_slot.py run --who ringmove1 -- python tools/hidden_desktop.py run --timeout=1800 <godot.exe> --path .
##     --windowed --resolution 1280x720 --audio-driver Dummy --fixed-fps 30 --script res://tools/ringmove1_film.gd --
##     out=<dir> order=press secs=40 [cams=side,shoulder,top]
const RM := preload("res://tools/ringmove1_script.gd")
const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const SIDE_DIST_M := 3.1
const SIDE_H := 1.85
const SIDE_FOV := 46.0
const LOOK_H := 0.88
const SHOULDER_FOV := 50.0
const TOP_FOV := 40.0
const TOP_OFF_M := 0.5
const TOP_MARGIN_M := 1.1

var duo
var orders
var order := "press"
var cams: Array = ["side", "shoulder", "top"]
var lens := {}      # cam -> Camera3D
var views := {}     # cam -> Viewport whose picture is saved
var mid := Vector3.ZERO
var side_dir := Vector3.LEFT
var top_h := 4.0
var sh_pos := Vector3.ZERO
var first := true


func _initialize() -> void:
	var secs := 40.0
	out = "user://ringmove1"
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("out="): out = s.substr(4)
		elif s.begins_with("order="): order = s.substr(6)
		elif s.begins_with("secs="): secs = float(s.substr(5))
		elif s.begins_with("cams="): cams = Array(s.substr(5).split(","))
	root.size = Vector2i(W, H)
	duo = RM.Duo.new()
	duo.with_picture = true
	root.add_child(duo)
	await process_frame
	duo.setup()
	for i in cams.size():
		var c := Camera3D.new()
		c.near = 0.05
		if i == 0:
			duo.add_child(c)
			c.make_current()
			views[cams[i]] = root
		else:
			var sv := SubViewport.new()
			sv.size = Vector2i(W, H)
			sv.msaa_3d = Viewport.MSAA_4X
			sv.render_target_update_mode = SubViewport.UPDATE_ALWAYS
			root.add_child(sv)
			sv.add_child(c)
			c.make_current()
			views[cams[i]] = sv
		lens[cams[i]] = c
		DirAccess.make_dir_recursive_absolute(out.path_join(order).path_join(cams[i]))
	duo.process_priority = 10
	for i in 15:
		await process_frame
	orders = RM.Orders.new(duo, order)
	duo.orders = orders
	duo.recording = true
	_aim(0.0)
	var frames := int(round(secs * 30.0))
	shooting = true
	process_frame.connect(_shoot)
	while n < frames:
		await process_frame
		_aim(1.0 / 30.0)
	process_frame.disconnect(_shoot)
	shooting = false
	duo.recording = false
	RM.save_track(duo, orders, out.path_join("%s_track.json" % order))
	print("RINGMOVE1_FILM order=%s pictures=%d cams=%s" % [order, n, ",".join(cams)])
	quit(0)


func _pair() -> Array:
	var a: Vector3 = duo.node(0).global_position
	var b: Vector3 = duo.node(1).global_position
	return [Vector3(a.x, 0.0, a.z), Vector3(b.x, 0.0, b.z)]


## every lens, after the men have moved this frame (called after the process frame, before its picture is drawn)
func _aim(delta: float) -> void:
	var p := _pair()
	var m: Vector3 = (p[0] + p[1]) * 0.5
	var line: Vector3 = p[1] - p[0]
	var across := Vector3(-line.z, 0.0, line.x).normalized() if line.length() > 0.05 else side_dir
	if across.dot(side_dir) < 0.0:
		across = -across   # stay on the side the lens is on: never jump across the pair
	var k_mid := 1.0 if first else 1.0 - exp(-delta / 0.45)
	var k_side := 1.0 if first else 1.0 - exp(-delta / 0.9)
	mid = mid.lerp(m, k_mid)
	side_dir = side_dir.slerp(across, k_side).normalized()
	if lens.has("side"):
		var c: Camera3D = lens["side"]
		var at := mid + side_dir * SIDE_DIST_M + Vector3(0.0, SIDE_H, 0.0)
		c.fov = SIDE_FOV
		c.look_at_from_position(at, mid + Vector3(0.0, LOOK_H, 0.0), Vector3.UP)
		RopeFade.clear(at, duo._ring_side, p[0], p[1], delta)
	if lens.has("shoulder"):
		var c2: Camera3D = lens["shoulder"]
		var fwd: Vector3 = (p[1] - p[0]).normalized() if line.length() > 0.05 else Vector3.BACK
		var right := Vector3(-fwd.z, 0.0, fwd.x)
		var want: Vector3 = p[0] - fwd * 1.3 + right * 0.45 + Vector3(0.0, 1.7, 0.0)
		sh_pos = want if first else sh_pos.lerp(want, 1.0 - exp(-delta / 0.3))
		c2.fov = SHOULDER_FOV
		c2.look_at_from_position(sh_pos, p[1] + Vector3(0.0, 1.0, 0.0), Vector3.UP)
	if lens.has("top"):
		var c3: Camera3D = lens["top"]
		var span := maxf(line.length(), 1.0) + TOP_MARGIN_M * 2.0
		var vfov := deg_to_rad(TOP_FOV)
		var hfov := 2.0 * atan(tan(vfov * 0.5) * float(W) / float(H))
		var want_h := maxf(span * 0.5 / tan(hfov * 0.5), (1.2 + TOP_MARGIN_M) / tan(vfov * 0.5))
		top_h = want_h if first else lerpf(top_h, want_h, 1.0 - exp(-delta / 0.8))
		# the pair's line across the picture: the picture's up is the side the broadcast lens stands on, turned away
		var at3 := mid + Vector3(0.0, top_h, 0.0) + side_dir * TOP_OFF_M
		c3.fov = TOP_FOV
		c3.look_at_from_position(at3, mid + Vector3(0.0, 0.3, 0.0), -side_dir)
	first = false


func _shoot() -> void:
	if not shooting:
		return
	await RenderingServer.frame_post_draw
	for cname in cams:
		var v: Viewport = views[cname]
		var img := v.get_texture().get_image()
		if img == null:
			continue
		if img.get_width() != W:
			img.resize(W, H, Image.INTERPOLATE_BILINEAR)
		img.save_jpg(out.path_join(order).path_join(cname).path_join("f_%04d.jpg" % n), 0.88)
	n += 1
