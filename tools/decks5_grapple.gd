extends SceneTree
## DECKS5 (S597): the grapple cards' poses on OUR rig, framed as a CARD (portrait 768 x 1152): two MH bodies posed by GrapplePose
## from a GrappleMap position (decks2_grapple.gd's route), each body in a flat cloth colour (man 0 BLUE, man 1 WHITE - a gi blockout
## the painter's filter accepts; heads keep their skin), a plain mat, one camera per azimuth at the item's own height.
##   python ops/Tools/godot_slot.py run --who DECKS5 -- python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . \
##       --windowed --resolution 768x1152 --audio-driver Dummy --script res://tools/decks5_grapple.gd -- <out_dir> \
##       "locked triangle@0@0@tri@0,45,90@0.45@0.8"   (title@share@swap@name@azimuths@camera height 0..1@distance x)

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Pose := preload("res://scripts/grapple/GrapplePose.gd")
const Player := preload("res://scripts/grapple/GrapplePlayer.gd")
const MH := preload("res://scripts/fight3d/MHRig.gd")
const BODIES := ["res://assets/models/metahuman/mh_boxer_02.glb", "res://assets/models/metahuman/mh_boxer_01.glb"]
const CLOTH := [Color(0.10, 0.22, 0.70), Color(0.92, 0.92, 0.90)]
const BELT := [Color(0.05, 0.05, 0.06), Color(0.45, 0.18, 0.62)]

var out_dir := "E:/FightCamp/wt_tmp/DECKS5/rig"
var cam: Camera3D
var sub: SubViewport


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = str(args[0])
	DirAccess.make_dir_recursive_absolute(out_dir)
	sub = SubViewport.new()   # the card's own frame, whatever size the hidden desktop gives the window
	sub.size = Vector2i(1536, 2304)   # 2x: the flattened blockout keeps each limb apart
	sub.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	sub.msaa_3d = Viewport.MSAA_4X
	root.add_child(sub)
	var world := Node3D.new()
	sub.add_child(world)
	_room(world)
	var poses: Array = []
	var legs: Array = []
	for i in 2:
		var body := MH.load_fighter(BODIES[i])
		world.add_child(body)
		_dress(body, CLOTH[i])
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
		if OS.get_environment("DECKS5_BELT") == "1":   # (the painter turned the prop into a third arm; the sketch route needs no belt)
			_belt(skel, BELT[i])
		poses.append(Pose.attach(skel))
		var sw := skel.global_transform
		legs.append((sw * skel.get_bone_global_rest(skel.find_bone("LeftUpperLeg")).origin).distance_to(
			sw * skel.get_bone_global_rest(skel.find_bone("LeftFoot")).origin))
	var player := Player.new()
	world.add_child(player)
	player.set_process(false)
	var db: Array = DB.load_db()
	for item in args.slice(1):
		var p := str(item).split("@")
		var seq: Dictionary = DB.find(db, p[0])
		if seq.is_empty():
			print("DECKS5_GRAPPLE missing ", p[0])
			continue
		var share := float(p[1]) if p.size() > 1 else 0.0
		var swap := p.size() > 2 and p[2] == "1"
		var nm := p[3] if p.size() > 3 else p[0].replace(" ", "_")
		var azs: Array = (p[4] if p.size() > 4 else "0,90,180,270").split(",")
		var elev := float(p[5]) if p.size() > 5 else 0.35
		var tight := float(p[6]) if p.size() > 6 else 1.02
		var ps: Array = [poses[1], poses[0]] if swap else poses
		player.play(seq, ps, Player.pair_scale(legs), Transform3D.IDENTITY)
		var t := player.length_s() * share if DB.is_transition(seq) else 0.0
		player.seek(t)
		var js: Array = player.joints_at(t)
		_frame(js, float(azs[0]), elev, tight)   # warm-up: the pose and camera land before the first saved shot
		for i in 12:
			await process_frame
		for az in azs:
			_frame(js, float(az), elev, tight)
			await _shot("%s_a%s" % [nm, az])
	print("DECKS5_GRAPPLE done")
	quit(0)


## every surface a flat cloth colour except the head, eyes, teeth and hair (the painter needs faces; a skin body on a mat is refused)
func _dress(body: Node, col: Color) -> void:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = 0.85
	var nz := FastNoiseLite.new()   # woven cloth folds: the blockout reads as a gi, not skin
	nz.frequency = 0.02
	nz.fractal_octaves = 3
	var nt := NoiseTexture2D.new()
	nt.noise = nz
	nt.width = 512
	nt.height = 512
	nt.as_normal_map = true
	nt.bump_strength = 6.0
	m.normal_enabled = true
	m.normal_texture = nt
	m.normal_scale = 1.4
	m.uv1_triplanar = true
	m.uv1_scale = Vector3(3, 3, 3)
	for mi in body.find_children("*", "MeshInstance3D", true, false):
		var n := str(mi.name).to_lower()
		print("MESH ", mi.name)
		if n.contains("head") or n.contains("face") or n.contains("eye") or n.contains("teeth") or n.contains("hair") or n.contains("brow") or n.contains("lash"):
			continue
		(mi as MeshInstance3D).material_override = m


## a gi belt: a flat ring on the hips bone, with two hanging tails
func _belt(skel: Skeleton3D, col: Color) -> void:
	var names: Array = []
	for b in skel.get_bone_count():
		var n := skel.get_bone_name(b)
		if n.to_lower().contains("hip") or n.to_lower().contains("spine") or n.to_lower().contains("pelvis"):
			names.append(n)
	print("BONES ", names)
	var bone := "Hips" if skel.find_bone("Hips") >= 0 else str(names[0]) if names.size() else ""
	if bone == "":
		return
	var att := BoneAttachment3D.new()
	att.bone_name = bone
	skel.add_child(att)
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = 0.7
	var ring := MeshInstance3D.new()
	var tor := TorusMesh.new()
	tor.inner_radius = 0.125
	tor.outer_radius = 0.158
	ring.mesh = tor
	var up := skel.get_bone_rest(skel.find_bone("Spine")).origin.normalized()   # the ring lies round the body: its axis = hips -> spine
	ring.transform = Transform3D(Basis(Quaternion(Vector3.UP, up)) * Basis.from_scale(Vector3(1.0, 0.6, 0.78)), up * 0.06)
	ring.material_override = m
	att.add_child(ring)
	for side in [-1.0, 1.0]:
		var tail := MeshInstance3D.new()
		var bx := BoxMesh.new()
		bx.size = Vector3(0.045, 0.012, 0.2)
		tail.mesh = bx
		tail.transform = Transform3D(Basis(Quaternion(Vector3.UP, up)) * Basis.from_euler(Vector3(deg_to_rad(-60), deg_to_rad(12 * side), 0)), up * 0.02 + Basis(Quaternion(Vector3.UP, up)) * Vector3(0.04 * side, 0, 0.2))
		tail.material_override = m
		att.add_child(tail)


func _room(world: Node3D) -> void:
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.22, 0.23, 0.25)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.9, 0.9, 0.92)
	e.ambient_light_energy = 0.55
	e.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.environment = e
	world.add_child(env)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-55, 35, 0)
	sun.light_energy = 1.4
	sun.shadow_enabled = true
	world.add_child(sun)
	var mat := MeshInstance3D.new()
	var plane := PlaneMesh.new()
	plane.size = Vector2(12, 12)
	mat.mesh = plane
	var m := StandardMaterial3D.new()
	m.albedo_color = Color("#3d434c")   # dark mat: the white gi's outline reads against it
	m.roughness = 0.9
	mat.material_override = m
	world.add_child(mat)
	cam = Camera3D.new()
	cam.fov = 34.0
	world.add_child(cam)
	cam.current = true


## both men whole in a portrait frame: distance from the pair's size, the camera at azimuth az and height elev (0 = level, 1 = above)
func _frame(js: Array, az_deg: float, elev: float, tight: float = 1.02) -> void:
	var lo := Vector3.INF
	var hi := -Vector3.INF
	for p in js:
		for v in (p as PackedVector3Array):
			lo = lo.min(v)
			hi = hi.max(v)
	var c := (lo + hi) * 0.5
	var r := maxf((hi - lo).length() * 0.5, 0.7)
	var hfov := rad_to_deg(2.0 * atan(tan(deg_to_rad(cam.fov * 0.5)) * 1536.0 / 2304.0))
	var dist := r / tan(deg_to_rad(hfov * 0.5)) * tight
	var dir := Vector3(1.0, elev, 0.0).normalized().rotated(Vector3.UP, deg_to_rad(az_deg))
	cam.position = c + dir * dist
	cam.look_at(c, Vector3.UP)


func _shot(name: String) -> void:
	for i in 12:   # (the first shot of a run came out before the pose and camera were applied)
		await process_frame
	await RenderingServer.frame_post_draw
	var path := out_dir.path_join(name + ".png")
	sub.get_texture().get_image().save_png(path)
	print("wrote ", path)
