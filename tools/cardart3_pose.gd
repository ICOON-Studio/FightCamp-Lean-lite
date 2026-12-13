extends SceneTree
## CARDART3 (S626): the passes our own painter needs (tools/cardart3_paint.py) - the owner turned down three cards made of raw renders. From
## tools/cardart2_pose.gd (S625), the same beat and options, and instead of cut-outs: lit_key / lit_rim / lit_fill (one lamp each, so the light is
## mixed afterwards), normal (view space), id (man A red, man B blue), metal (both men cast in one metal), each with a clear background.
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

var o := {"card": "double-leg", "me": "wres", "him": "box", "at": -10.0, "zone": "head", "range": "mid", "yaw": 0.0, "high": 1.0, "far": 3.2, "fov": 32.0, "up": 0.85, "step": 0.25, "from": 0.1, "place": "guard", "why": "shot", "rim": 14.0}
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
	vp.size = BIG if float(o.at) > -9.0 else CELL * 2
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
	var row: Dictionary = Beats.CARDS[str(o.card)]
	var strike: bool = str(row.kind) in ["punch", "kick"]
	if strike:   # a punch or a kick: `at` and `from` are seconds from the moment it is ON him (-0.06 = just before)
		st.range = str(o.range)
		ring.s.range = str(o.range)
		var zone: String = str(o.zone)
		var e := {"t": "hit", "w": "A", "card": o.card, "dmg": 5, "zone": zone, "less": 0, "crit": true, "kind": row.kind}
		ring.play.warm()
		ring.play.hit_t = -1.0
		ring.play.exchange(Beats.beat(e, [], st))
		while ring.play.hit_t < 0.0 or ring.pc.t < ring.play.hit_t + (float(o.at) if float(o.at) > -9.0 else float(o.from)):
			await process_frame
	else:
		var b: Dictionary = Beats._place("A", str(o.place), str(o.why), st)
		var snap: Dictionary = ring.snap().duplicate(true)
		snap.ground = {"top": "A", "place": str(o.place)}
		ring.s.ground = snap.ground
		ring.play.down(b, snap, func() -> void: pass)
	if float(o.at) < -9.0:
		if not strike:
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
		if not strike:
			await create_timer(float(o.at)).timeout
		ring.pc.process_mode = Node.PROCESS_MODE_DISABLED
		_aim(stage, float(o.yaw))
		_lights(stage)
		var men: Array = [stage.boxers[0]["node"], stage.boxers[1]["node"]]
		var hid: Array = []
		_hide_all(stage, men, hid)
		for l in _all(stage, "Light3D"):
			(l as Light3D).visible = false
		vp.transparent_bg = true
		var mid: Vector3 = ((_hips[0] as Vector3) + (_hips[1] as Vector3)) * 0.5
		var lamps := {}
		# each lamp alone, white: [turn round the men from the lens, height, distance, energy, angle]
		for x in [["key", -48.0, 2.5, 2.6, 16.0, 30.0], ["rim", 152.0, 2.3, 2.6, 26.0, 34.0], ["rim2", -150.0, 1.2, 2.6, 20.0, 34.0], ["fill", 30.0, 0.5, 3.0, 5.0, 40.0]]:
			var l := SpotLight3D.new()
			l.light_energy = float(x[4])
			l.spot_range = 9.0
			l.spot_angle = float(x[5])
			l.spot_angle_attenuation = 0.4
			l.shadow_enabled = true
			l.shadow_bias = 0.02
			l.light_size = 0.08
			l.visible = false
			stage.add_child(l)
			var to: Vector3 = cam.global_position - mid
			to = Vector3(to.x, 0.0, to.z).normalized()
			l.look_at_from_position(mid + to.rotated(Vector3.UP, deg_to_rad(float(x[1]))) * float(x[3]) + Vector3.UP * float(x[2]), mid + Vector3.UP * 0.2)
			lamps[x[0]] = l
		cam.environment = _env(0.0)
		for k in lamps:
			lamps[k].visible = true
			(await _grab()).save_png(out.path_join("lit_%s.png" % k))
			lamps[k].visible = false
		cam.environment = _env(1.0)
		(await _grab()).save_png(out.path_join("flat.png"))
		# the shape: view-space normals, and who is who
		_paint(men[0], _shader("ALBEDO = NORMAL * 0.5 + 0.5;"))
		_paint(men[1], _shader("ALBEDO = NORMAL * 0.5 + 0.5;"))
		cam.environment = _env(0.0)
		(await _grab()).save_png(out.path_join("normal.png"))
		_paint(men[0], _shader("ALBEDO = vec3(1.0, 0.0, 0.0);"))
		_paint(men[1], _shader("ALBEDO = vec3(0.0, 0.0, 1.0);"))
		(await _grab()).save_png(out.path_join("id.png"))
		# cast in metal: one material, our men's own skin relief kept
		for m in men:
			for mi in _all(m, "MeshInstance3D"):
				mi.material_override = null
				for s in (mi as MeshInstance3D).mesh.get_surface_count():
					var was: Material = mi.get_active_material(s)
					var q := StandardMaterial3D.new()
					q.albedo_color = Color(0.86, 0.86, 0.88)
					q.metallic = 1.0
					q.roughness = 0.34
					if was is BaseMaterial3D and (was as BaseMaterial3D).normal_enabled:
						q.normal_enabled = true
						q.normal_texture = (was as BaseMaterial3D).normal_texture
					mi.set_surface_override_material(s, q)
		cam.environment = _env(0.0, true)
		for k in ["key", "rim", "rim2"]:
			lamps[k].visible = true
			lamps[k].light_energy *= 0.6
		(await _grab()).save_png(out.path_join("metal.png"))
	print("CARDART3 DONE")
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


static func _all(n: Node, kind: String) -> Array:
	return n.find_children("*", kind, true, false)


func _shader(body: String) -> ShaderMaterial:
	var s := Shader.new()
	s.code = "shader_type spatial;\nrender_mode unshaded, cull_disabled;\nvoid fragment() { " + body + " }\n"
	var m := ShaderMaterial.new()
	m.shader = s
	return m


func _paint(man: Node, m: Material) -> void:
	for mi in _all(man, "MeshInstance3D"):
		(mi as MeshInstance3D).material_override = m


## flat light (ambient) or none; a soft-box sky for the metal to mirror
func _env(ambient: float, sky := false) -> Environment:
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0, 0, 0, 0)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color.WHITE
	e.ambient_light_energy = ambient
	e.tonemap_mode = Environment.TONE_MAPPER_LINEAR
	if sky:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.30, 0.42, 0.5, 0.62, 1.0])
		g.colors = PackedColorArray([Color(1.0, 1.0, 1.0), Color(0.9, 0.9, 0.95), Color(0.10, 0.10, 0.12), Color(0.55, 0.55, 0.6), Color(0.03, 0.03, 0.04), Color(0.2, 0.2, 0.22)])
		var gt := GradientTexture2D.new()
		gt.gradient = g
		gt.fill_from = Vector2(0.5, 0.0)
		gt.fill_to = Vector2(0.5, 1.0)
		gt.width = 64
		gt.height = 256
		var pm := PanoramaSkyMaterial.new()
		pm.panorama = gt
		var sk := Sky.new()
		sk.sky_material = pm
		e.sky = sk
		e.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	return e
