extends SceneTree
## DECKS2 (S597): two of our men (no gloves, no boots: MH bodies as the BJJ mat poses them) on a plain mat, posed by GrapplePose
## from a GrappleMap sequence (tools/grapple_still.gd's route), for the wrestling / BJJ / MMA deck pictures. Man 0 (dark skin,
## BLUE trunks) and man 1 (light skin, RED trunks); `swap` gives the film's second man the blue body. Each item is shot from
## four sides (az 0 / 90 / 180 / 270) at the item's share of the film, so the picture keeps both bodies apart.
##   python ops/Tools/godot_slot.py run --who decks2 -- python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . \
##       --windowed --resolution 1280x960 --audio-driver Dummy --script res://tools/decks2_grapple.gd -- <out_dir> \
##       "low double leg@0@0@shot" "arm bar@1@1@armbar"   (title@share 0..1@swap 0/1@name)

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Pose := preload("res://scripts/grapple/GrapplePose.gd")
const Player := preload("res://scripts/grapple/GrapplePlayer.gd")
const MH := preload("res://scripts/fight3d/MHRig.gd")
const BODIES := ["res://assets/models/metahuman/mh_boxer_02.glb", "res://assets/models/metahuman/mh_boxer_01.glb"]
const TRUNKS := [Color(0.08, 0.22, 0.78), Color(0.78, 0.08, 0.08)]

var out_dir := "E:/FightCamp/wt_tmp/DECKS2/grapple"
var cam: Camera3D


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = str(args[0])
	DirAccess.make_dir_recursive_absolute(out_dir)
	root.size = Vector2i(1280, 960)
	var world := Node3D.new()
	root.add_child(world)
	_room(world)
	var bodies: Array = []
	var poses: Array = []
	var legs: Array = []
	for i in 2:
		var body := MH.load_fighter(BODIES[i])
		world.add_child(body)
		MH.colour_trunks(body, TRUNKS[i])
		bodies.append(body)
		var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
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
			print("DECKS2_GRAPPLE missing ", p[0])
			continue
		var share := float(p[1]) if p.size() > 1 else 0.0
		var swap := p.size() > 2 and p[2] == "1"
		var nm := p[3] if p.size() > 3 else p[0].replace(" ", "_")
		var ps: Array = [poses[1], poses[0]] if swap else poses
		player.play(seq, ps, Player.pair_scale(legs), Transform3D.IDENTITY)
		var t := player.length_s() * share if DB.is_transition(seq) else 0.0
		player.seek(t)
		var js: Array = player.joints_at(t)
		for az in [0, 90, 180, 270]:
			_frame(js, float(az))
			await _shot("%s_a%d" % [nm, az])
	print("DECKS2_GRAPPLE done")
	quit(0)


func _room(world: Node3D) -> void:
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.30, 0.31, 0.33)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.9, 0.9, 0.92)
	e.ambient_light_energy = 0.6
	e.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.environment = e
	world.add_child(env)
	var sun := DirectionalLight3D.new()
	sun.rotation_degrees = Vector3(-55, 35, 0)
	sun.light_energy = 1.3
	sun.shadow_enabled = true
	world.add_child(sun)
	var mat := MeshInstance3D.new()
	var plane := PlaneMesh.new()
	plane.size = Vector2(10, 10)
	mat.mesh = plane
	var m := StandardMaterial3D.new()
	m.albedo_color = Color("#9da3a8")
	m.roughness = 0.9
	mat.material_override = m
	world.add_child(mat)
	cam = Camera3D.new()
	cam.fov = 38.0
	world.add_child(cam)
	cam.current = true


## both men whole in frame, the camera off one side of the pair at a low 3/4 height
func _frame(js: Array, az_deg: float) -> void:
	var lo := Vector3.INF
	var hi := -Vector3.INF
	for p in js:
		for v in (p as PackedVector3Array):
			lo = lo.min(v)
			hi = hi.max(v)
	var c := (lo + hi) * 0.5
	var r := maxf((hi - lo).length() * 0.5, 0.8)
	var dist := r / tan(deg_to_rad(cam.fov * 0.5)) * 1.1
	var dir := Vector3(1.0, 0.32, 0.0).normalized().rotated(Vector3.UP, deg_to_rad(az_deg))
	cam.position = c + dir * dist
	cam.look_at(c, Vector3.UP)


func _shot(name: String) -> void:
	for i in 6:
		await process_frame
	await RenderingServer.frame_post_draw
	var path := out_dir.path_join(name + ".png")
	root.get_texture().get_image().save_png(path)
	print("wrote ", path)
