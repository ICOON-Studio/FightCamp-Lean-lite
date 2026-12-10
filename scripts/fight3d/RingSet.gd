extends Node3D
## The fight-night set around the 3D ring (split from FightStage.gd in S301 to keep it under 500 lines): the ring with its
## posts and ropes, the lights, and the seated crowd. `ring_side` = the posts and ropes FightStage makes see-through when they stand
## between the camera and the boxers.

const RingRopes := preload("res://scripts/fight3d/RingRopes.gd")
const CageSet := preload("res://scripts/fight3d/CageSet.gd")
const CrowdFlashes := preload("res://scripts/fight3d/CrowdFlashes.gd")

var RING_M := 5.5
var APRON_M := 0.6
var ring_side: Array = []
var ropes: Node3D = null    # RingRopes (S311); null in the cage
var cage: Node3D = null     # CageSet (CAGE3D1): the MMA fight's cage instead of the ring
## CAGE3D1 (owner on the S610 still: "the ropes on the ring are way to high,use 3 ropes not 4"): three ropes, the top one at
## a man's chest (was 0.45 / 0.85 / 1.25 on 1.45 m posts). A 3-rope pro ring's ropes stood about 2, 3 and 4 ft up.
const ROPE_H := [0.40, 0.78, 1.16]
const POST_H := 1.30
var flashes: Node3D = null  # CrowdFlashes (S447): camera flashes on the crowd's seats
## S536 GLOVEFACE1 (owner C456 on the body stills: "this black fighters do not look good on dark background it is so dark i
## cant tell the difference in the pictures"). Measured on the broadcast camera (tools/gloveface_probe.gd LUMA, the same
## pixels with the boxers drawn and hidden): a dark-skinned boxer's upper body stood 17-23 luma points over the crowd
## behind, a light one 42-44. The ring's own light lifts them, never the skin: a truss on each side of the ring throws a
## cool light across it at head height - from the camera's side it fills the bodies' shaded fronts, from the far side it
## rims their outlines - and it dies before the far seats (RIM_RANGE). `-- oldlights` = the control arm.
const RIM_AT := Vector2(6.4, 4.3)   # out from the ring's middle, up
const RIM_RANGE := 10.5
const RIM_ENERGY := 2.4
const RIM_COLOUR := Color(0.78, 0.87, 1.0)
static var old_lights: bool = OS.get_cmdline_user_args().has("oldlights")


## `arena` "ring" (boxing: posts and 3 ropes) or "cage" (MMA: CageSet, its flats where the ropes stood).
func build(ring_m: float, apron_m: float, arena: String = "ring") -> void:
	RING_M = ring_m
	APRON_M = apron_m
	if arena == "cage":
		cage = CageSet.new()
		cage.name = "Cage"
		add_child(cage)
		cage.build(RING_M * 0.5, APRON_M)
		ring_side = cage.side_nodes
	else:
		_build_ring()
	_build_lights(arena == "cage")


func _build_ring() -> void:
	var half := RING_M * 0.5
	# S317 look pass: a saturated canvas blue under the rig (was a dull 0.22/0.31/0.46 that read grey on camera).
	_box(Vector3(RING_M + APRON_M * 2.0, 0.08, RING_M + APRON_M * 2.0), Vector3(0, -0.04, 0), Color(0.09, 0.28, 0.6), 0.85)
	_box(Vector3(RING_M + APRON_M * 2.0 + 0.02, 1.0, RING_M + APRON_M * 2.0 + 0.02), Vector3(0, -0.58, 0), Color(0.08, 0.08, 0.1), 0.8)
	var floor := MeshInstance3D.new()
	floor.mesh = PlaneMesh.new()
	(floor.mesh as PlaneMesh).size = Vector2(60, 60)
	floor.position.y = -1.08
	floor.material_override = _mat(Color(0.05, 0.05, 0.06), 0.9)
	add_child(floor)
	var posts := [Vector3(-half, 0, -half), Vector3(half, 0, -half), Vector3(half, 0, half), Vector3(-half, 0, half)]
	var post_cols := [Color(0.6, 0.06, 0.06), Color(0.9, 0.9, 0.9), Color(0.06, 0.16, 0.6), Color(0.9, 0.9, 0.9)]
	for i in 4:
		ring_side.append(_cyl(0.05, POST_H, posts[i] + Vector3(0, POST_H * 0.5, 0), post_cols[i]))
	# S311: the ropes are springy chains that bow where a body leans on them (RingRopes); each piece fades on its own.
	ropes = RingRopes.new()
	ropes.name = "Ropes"
	add_child(ropes)
	ropes.build(half, ROPE_H, _rope_mat)
	ring_side.append_array(ropes.segments)


## A rope piece's own material (the middle rope red): its own, so the camera can fade one piece.
func _rope_mat(h: float) -> StandardMaterial3D:
	return _mat(Color(0.85, 0.08, 0.08) if is_equal_approx(h, ROPE_H[1]) else Color(0.92, 0.92, 0.92), 0.5)


## Fight-night lighting: the ring bright under an overhead rig, the hall dark around it, the crowd just readable.
## S317 look pass (operator, on a reference boxing game: "look how much better their game looks"): the reference's light
## is a hard bright top rig with soft bounce on the skin, contact shadow where bodies meet, glow on the lights and a soft
## dark background. Here: AgX tonemapping, screen-space bounce light (SSIL) beside the AO, soft spot shadows from every
## bank, a darker hall (less ambient, thicker haze) so the ring pops, a stronger glow.
func _build_lights(no_glow: bool = false) -> void:
	var env := WorldEnvironment.new()
	var e := Environment.new()
	e.background_mode = Environment.BG_COLOR
	e.background_color = Color(0.008, 0.008, 0.012)
	e.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	e.ambient_light_color = Color(0.5, 0.5, 0.56)
	e.ambient_light_energy = 0.32   # S501 C420 "darker than it should": was 0.2
	e.tonemap_mode = Environment.TONE_MAPPER_AGX
	e.tonemap_exposure = 1.4   # S501 C420: was 1.15
	e.ssao_enabled = true
	e.ssao_intensity = 1.6
	e.ssao_radius = 0.8
	e.ssil_enabled = true
	e.ssil_intensity = 1.2
	e.ssil_radius = 2.0
	e.glow_enabled = not no_glow   # CAGE3D1: no glow in the cage (owner: no glow)
	e.glow_intensity = 0.55
	e.glow_bloom = 0.04
	e.glow_hdr_threshold = 1.0
	e.adjustment_enabled = true
	e.adjustment_saturation = 1.12
	e.adjustment_contrast = 1.06
	e.fog_enabled = true
	e.fog_light_color = Color(0.07, 0.07, 0.09)
	e.fog_density = 0.02
	env.environment = e
	add_child(env)
	var key := DirectionalLight3D.new()
	key.rotation_degrees = Vector3(-70, -30, 0)
	key.light_energy = 0.55
	key.shadow_enabled = true
	add_child(key)
	# The rig: four banks over the ring's corners, aimed at the centre, plus one straight down.
	var half := RING_M * 0.5
	for c in [Vector3(-half, 0, -half), Vector3(half, 0, -half), Vector3(half, 0, half), Vector3(-half, 0, half), Vector3.ZERO]:
		var spot := SpotLight3D.new()
		var top := Vector3(c.x * 0.8, 6.5, c.z * 0.8)
		add_child(spot)
		spot.look_at_from_position(top, Vector3(0, 0.8, 0) if c != Vector3.ZERO else Vector3(0, 0, 0.01), Vector3.UP)
		spot.spot_range = 12.0
		spot.spot_angle = 34.0
		spot.light_energy = 3.0 if c != Vector3.ZERO else 3.6
		spot.light_color = Color(1.0, 0.97, 0.92)
		spot.light_specular = 0.7
		# S317: every bank casts a soft shadow (was the centre one only): bodies sit on the mat and shade each other.
		spot.shadow_enabled = true
		spot.light_size = 0.35
		spot.shadow_blur = 1.5
	if not old_lights:
		for side in 4:
			var rim := SpotLight3D.new()
			rim.name = "Rim%d" % side
			add_child(rim)
			rim.look_at_from_position(Basis(Vector3.UP, side * PI * 0.5) * Vector3(0.0, RIM_AT.y, RIM_AT.x), Vector3(0, 1.25, 0), Vector3.UP)
			rim.spot_range = RIM_RANGE
			rim.spot_angle = 24.0
			rim.spot_attenuation = 0.6
			rim.light_energy = RIM_ENERGY
			rim.light_color = RIM_COLOUR
			rim.light_specular = 0.5
	# The hall: a dim warm wash over the crowd.
	for x in [-7.0, 7.0]:
		for z in [-7.0, 7.0]:
			var o := OmniLight3D.new()
			o.position = Vector3(x, 4.0, z)
			o.omni_range = 9.0
			o.light_energy = 0.18
			o.light_color = Color(1.0, 0.85, 0.7)
			add_child(o)
	_build_crowd()


## The crowd: tiered rows of seated figures on all four sides, in the dark beyond the ring (one MultiMesh, no animation).
func _build_crowd() -> void:
	var mm := MultiMesh.new()
	mm.transform_format = MultiMesh.TRANSFORM_3D
	mm.use_colors = true
	var body := CapsuleMesh.new()
	body.radius = 0.2
	body.height = 0.78
	mm.mesh = body
	var rng := RandomNumberGenerator.new()
	rng.seed = 77
	var spots: Array = []
	for side in 4:
		for row in 9:
			var dist := 5.6 + row * 0.85
			var y := -0.55 + row * 0.42
			var n := int(dist * 2.0 / 0.58)
			for k in n:
				if rng.randf() < 0.12:
					continue   # empty seats
				var along := -dist + (k + 0.5) * (dist * 2.0 / n) + rng.randf_range(-0.06, 0.06)
				var p := Vector3(along, y + rng.randf_range(0.0, 0.08), dist)
				spots.append(Basis(Vector3.UP, side * PI * 0.5) * p)
	mm.instance_count = spots.size()
	var shirts := [Color(0.12, 0.12, 0.14), Color(0.2, 0.2, 0.24), Color(0.35, 0.08, 0.08), Color(0.08, 0.14, 0.3),
		Color(0.5, 0.48, 0.44), Color(0.15, 0.25, 0.18), Color(0.6, 0.6, 0.62)]
	for i in spots.size():
		var p: Vector3 = spots[i]
		var t := Transform3D(Basis.from_scale(Vector3(1.0, rng.randf_range(0.9, 1.1), 1.0)), p + Vector3(0, 0.39, 0))
		mm.set_instance_transform(i, t)
		mm.set_instance_color(i, shirts[rng.randi() % shirts.size()].darkened(rng.randf_range(0.7, 0.85)))
	var mi := MultiMeshInstance3D.new()
	mi.multimesh = mm
	var mat := StandardMaterial3D.new()
	mat.vertex_color_use_as_albedo = true
	mat.roughness = 0.9
	mi.material_override = mat
	add_child(mi)
	# Heads, a skin-tone sphere above each body.
	var heads := MultiMesh.new()
	heads.transform_format = MultiMesh.TRANSFORM_3D
	heads.use_colors = true
	var hm := SphereMesh.new()
	hm.radius = 0.11
	hm.height = 0.24
	heads.mesh = hm
	heads.instance_count = spots.size()
	var skins := [Color(0.85, 0.66, 0.52), Color(0.55, 0.38, 0.26), Color(0.32, 0.21, 0.14), Color(0.72, 0.55, 0.4)]
	for i in spots.size():
		heads.set_instance_transform(i, Transform3D(Basis(), (spots[i] as Vector3) + Vector3(0, 0.9, 0)))
		heads.set_instance_color(i, skins[rng.randi() % skins.size()].darkened(0.62))
	var hi := MultiMeshInstance3D.new()
	hi.multimesh = heads
	hi.material_override = mat
	add_child(hi)
	# S447 camera flashes on these seats; the first three rows (the press, ringside phones) fire most.
	var heads_at: Array = []
	var near_at: Array = []
	for p in spots:
		var h: Vector3 = (p as Vector3) + Vector3(0, 0.95, 0)
		heads_at.append(h)
		if maxf(absf(h.x), absf(h.z)) <= 5.6 + 2.0 * 0.85 + 0.01:
			near_at.append(h)
	flashes = CrowdFlashes.new()
	flashes.name = "CrowdFlashes"
	add_child(flashes)
	flashes.setup(heads_at, near_at)
	# S497: keep every flash clear of the two boxers (a press camera, not a hit spark).
	flashes.keep_off = _boxer_screen_boxes
	# Tiers under the crowd.
	for side in 4:
		for row in 9:
			var dist := 5.6 + row * 0.85
			var tier := MeshInstance3D.new()
			var bm := BoxMesh.new()
			bm.size = Vector3(dist * 2.0 + 0.85, 0.42, 0.85)
			tier.mesh = bm
			tier.material_override = _mat(Color(0.07, 0.07, 0.08), 0.9)
			tier.position = Basis(Vector3.UP, side * PI * 0.5) * Vector3(0, -0.55 + row * 0.42 - 0.21, dist)
			tier.rotation.y = side * PI * 0.5
			add_child(tier)


func _box(size: Vector3, pos: Vector3, col: Color, rough: float) -> void:
	var m := MeshInstance3D.new()
	m.mesh = BoxMesh.new()
	(m.mesh as BoxMesh).size = size
	m.position = pos
	m.material_override = _mat(col, rough)
	add_child(m)


func _cyl(r: float, h: float, pos: Vector3, col: Color) -> MeshInstance3D:
	var m := MeshInstance3D.new()
	var c := CylinderMesh.new()
	c.top_radius = r
	c.bottom_radius = r
	c.height = h
	m.mesh = c
	m.position = pos
	m.material_override = _mat(col, 0.6)
	add_child(m)
	return m


func _mat(col: Color, rough: float) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = rough
	return m


## S497: the two boxers' screen boxes (Head, Hips, both Hands, both Feet) for CrowdFlashes.keep_off.
func _boxer_screen_boxes() -> Array:
	var s = get_parent()
	if s == null or not ("boxers" in s) or not is_inside_tree():
		return []
	var c = get_viewport().get_camera_3d()
	if c == null:
		return []
	var r: Array = []
	for b in s.boxers:
		var k: Skeleton3D = b["skel"]
		var p: Array = []
		for n in ["Head", "Hips", "LeftHand", "RightHand", "LeftFoot", "RightFoot"]:
			var i = k.find_bone(n)
			if i >= 0:
				p.append(c.unproject_position(k.global_transform * k.get_bone_global_pose(i).origin))
		if p.size() > 0:
			var lo = p[0]
			var hi = p[0]
			for v in p:
				lo = lo.min(v)
				hi = hi.max(v)
			r.append(Rect2(lo, hi - lo))
	return r
