extends SceneTree
## CARDART2 (S625): a card's picture from our own two men, the move as the game plays it (F2Play), no generator and no repaint.
##   python ops/Tools/godot_slot.py run --who cardart2 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . --windowed
##     --resolution 1920x1080 --audio-driver Dummy --script res://tools/cardart2_pose.gd -- <out dir> card=double-leg
## find: 8 moments x 6 sides in one sheet (default).   shot: at=<seconds> yaw=<deg> high=<m> far=<m> fov=<deg> up=<m, the point looked at>
## -> <out>/full.png (cage and all), men.png, a.png, b.png (cut out, clear behind), bg.png (the cage without them), 1400 x 1800

const SCENE := "res://scenes/fight2/Fight2.tscn"
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Beats := preload("res://scripts/fight3d/md/F2Beats.gd")
const CELL := Vector2i(300, 386)
const BIG := Vector2i(1400, 1800)

var o := {"card": "double-leg", "me": "wres", "him": "box", "at": -1.0, "yaw": 0.0, "high": 1.0, "far": 3.2, "fov": 32.0, "up": 0.85, "step": 0.25, "from": 0.1, "place": "guard", "why": "shot", "rim": 14.0}
var yaws := [-60.0, -30.0, 0.0, 30.0, 60.0, 180.0]   # yaws=-20,10,40 on the command line
var out := "docs/cardart2"
var vp: SubViewport
var cam: Camera3D
var _side := Vector3.ZERO
var _hips := [Vector3.ZERO, Vector3.ZERO]   # each man's hips as drawn (the ground player writes them after the take)


func _initialize() -> void:
	_main()


func _main() -> void:
	for a in OS.get_cmdline_user_args():
		var kv := str(a).split("=")
		if kv[0] == "yaws":
			yaws = Array(kv[1].split(",")).map(func(x): return float(x))
		elif kv.size() == 2:
			o[kv[0]] = float(kv[1]) if kv[1].is_valid_float() else kv[1]
		else:
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	root.size = Vector2i(1920, 1080)
	var u = load(SCENE).instantiate()
	u.seed_fix = 5
	u.save_dir = "user://cardart2/"
	DirAccess.make_dir_recursive_absolute("user://cardart2/")
	root.add_child(u)
	for i in 5:
		await process_frame
	u.start({"me": o.me, "him": o.him, "build": Builds.data().BUILDS[o.me].duplicate(true), "mind": "amateur"})
	while not u.live:
		await process_frame
	var ring = u.ring
	var stage: Node3D = ring.pc.stage
	for i in 2:
		var sk: Skeleton3D = stage.boxers[i]["skel"]
		sk.skeleton_updated.connect(func() -> void: _hips[i] = (sk.global_transform * sk.get_bone_global_pose(sk.find_bone("Hips"))).origin)
	vp = SubViewport.new()
	vp.size = BIG if float(o.at) >= 0.0 else CELL * 2
	vp.msaa_3d = Viewport.MSAA_8X
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.world_3d = stage.get_world_3d()
	root.add_child(vp)
	cam = Camera3D.new()
	cam.fov = float(o.fov)
	vp.add_child(cam)
	cam.make_current()
	await create_timer(1.5).timeout
	var st := {"range": "mid", "ground": null, "clinch": null, "card": o.card, "by": "A", "grip": ""}
	var b: Dictionary = Beats._place("A", str(o.place), str(o.why), st)
	print("CARDART2 beat ", b)
	var snap: Dictionary = ring.snap().duplicate(true)
	snap.ground = {"top": "A", "place": str(o.place)}
	ring.s.ground = snap.ground
	ring.play.down(b, snap, func() -> void: pass)
	if float(o.at) < 0.0:
		await create_timer(float(o.from)).timeout
		var sheet := Image.create(CELL.x * yaws.size(), CELL.y * 8, false, Image.FORMAT_RGB8)
		for k in 8:
			ring.pc.process_mode = Node.PROCESS_MODE_DISABLED
			for j in yaws.size():
				_aim(stage, float(yaws[j]))
				var im := await _grab()
				im.convert(Image.FORMAT_RGB8)
				im.resize(CELL.x, CELL.y, Image.INTERPOLATE_LANCZOS)
				sheet.blit_rect(im, Rect2i(Vector2i.ZERO, CELL), Vector2i(CELL.x * j, CELL.y * k))
			ring.pc.process_mode = Node.PROCESS_MODE_INHERIT
			await create_timer(float(o.step)).timeout
		sheet.save_png(out.path_join("find_%s.png" % o.card))
	else:
		await create_timer(float(o.at)).timeout
		ring.pc.process_mode = Node.PROCESS_MODE_DISABLED
		_aim(stage, float(o.yaw))
		_lights(stage)
		(await _grab()).save_png(out.path_join("full.png"))
		var men: Array = [stage.boxers[0]["node"], stage.boxers[1]["node"]]
		for n in men:
			n.visible = false
		(await _grab()).save_png(out.path_join("bg.png"))
		var hid: Array = []
		_hide_all(stage, men, hid)
		var clear := Environment.new()
		clear.background_mode = Environment.BG_COLOR
		clear.background_color = Color(0, 0, 0, 0)
		clear.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
		clear.ambient_light_color = Color(0.75, 0.8, 0.9)
		clear.ambient_light_energy = 0.35
		clear.tonemap_mode = Environment.TONE_MAPPER_ACES
		cam.environment = clear
		vp.transparent_bg = true
		for shot in [["men", [true, true]], ["a", [true, false]], ["b", [false, true]]]:
			for i in 2:
				men[i].visible = shot[1][i]
			(await _grab()).save_png(out.path_join("%s.png" % shot[0]))
	print("CARDART2 DONE")
	quit(0)


## a photographer's two lamps behind the men, so their outline stands off the dark (rim=0: the fight's own light only)
func _lights(stage: Node3D) -> void:
	if float(o.rim) <= 0.0:
		return
	var mid: Vector3 = ((_hips[0] as Vector3) + (_hips[1] as Vector3)) * 0.5
	var to: Vector3 = cam.global_position - mid
	to = Vector3(to.x, 0.0, to.z).normalized()
	for x in [[-135.0, Color(0.55, 0.75, 1.0), 1.0], [140.0, Color(1.0, 0.86, 0.7), 1.2], [35.0, Color(1.0, 0.96, 0.9), 0.35]]:
		var l := SpotLight3D.new()
		l.light_color = x[1]
		l.light_energy = float(o.rim) * float(x[2])
		l.spot_range = 8.0
		l.spot_angle = 38.0
		l.shadow_enabled = true
		stage.add_child(l)
		l.look_at_from_position(mid + to.rotated(Vector3.UP, deg_to_rad(float(x[0]))) * 2.6 + Vector3.UP * 2.0, mid + Vector3.UP * 0.3)


## every picture of the stage but the two men off; the lights stay on
func _hide_all(n: Node, men: Array, hid: Array) -> void:
	for c in n.get_children():
		if c in men:
			continue
		if c is VisualInstance3D and not c is Light3D:
			(c as VisualInstance3D).layers = 0
			hid.append(c)
		_hide_all(c, men, hid)


## the lens on a ring round the middle of the two men; yaw 0 = the fight's own side
func _aim(stage: Node3D, yaw: float) -> void:
	var mid: Vector3 = ((_hips[0] as Vector3) + (_hips[1] as Vector3)) * 0.5
	if _side == Vector3.ZERO:
		_side = stage.camera.global_position - mid
	var d: Vector3 = _side
	d = Vector3(d.x, 0.0, d.z).normalized().rotated(Vector3.UP, deg_to_rad(yaw))
	cam.look_at_from_position(Vector3(mid.x, float(o.high), mid.z) + d * float(o.far), Vector3(mid.x, float(o.up), mid.z))


func _grab() -> Image:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	return vp.get_texture().get_image()
