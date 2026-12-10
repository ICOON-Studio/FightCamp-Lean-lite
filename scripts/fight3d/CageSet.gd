extends Node3D
## CAGE3D1 (S611, owner on the S610 still: "it should also show arena cage"; Q-S294-457 "Yes, go on"): the MMA cage around
## the canvas, built in code (our own art: plain meshes and one generated chain-link texture, no glow, no store asset).
## An eight-sided cage whose flats stand where the ring's ropes stood (APOTHEM = RING_M / 2 = 2.75 m, so every edge rule
## of the stage - HitStep, PushOff, the referee, the count - still lands a man on the fence): 5.5 m flat to flat, 5.95 m
## post to post (an 18-19 ft cage, a regional size; the UFC's are 25 and 30 ft). The fence: 1.75 m of black-coated
## chain-link over the canvas (ufc.com/octagon: 5 ft 9 in from the canvas to the top), see-through (the texture's alpha:
## the crowd shows through), black padded posts at the eight corners, a padded top rail and a padded foot on each side.
## The canvas is an octagon with a printed centre (plain rings and a diamond, no brand).
##   build(apothem, apron)   side_nodes = every fence panel, rail, foot pad and post (RopeFade fades the ones in the lens's
##   way: a panel by its meta "cage" = side id, its ends "cage_a" / "cage_b" local to this node)
##   static corners(apothem) -> the eight post feet   static sides() -> 8

const FENCE_H := 1.75        # canvas to the top of the fence (ufc.com/octagon: 5 ft 9 in)
const POST_R := 0.085        # a padded post
const RAIL_R := 0.075        # the padded top rail
const FOOT_H := 0.22         # the padded strip along the canvas at the fence's foot
const CELL_M := 0.055        # one chain-link diamond (2 in mesh + the wire)
const CANVAS := Color(0.36, 0.38, 0.42)
const PAD := Color(0.035, 0.035, 0.04)
const WIRE := Color(0.05, 0.05, 0.055)
const LOGO := [Color(0.55, 0.07, 0.07), Color(0.86, 0.86, 0.84)]

var apothem := 2.75
var side_nodes: Array = []
var panels: Array = []        # the 8 fence panels (MeshInstance3D)
var posts: Array = []
var _wire_tex: ImageTexture = null


static func sides() -> int:
	return 8


## The eight post feet: the flats face the axes (a flat on +x, +z, -x, -z where the ring's ropes stood).
static func corners(a: float) -> Array:
	var r := a / cos(PI / 8.0)
	var out: Array = []
	for k in 8:
		var ang := PI / 8.0 + k * PI / 4.0
		out.append(Vector3(r * cos(ang), 0.0, r * sin(ang)))
	return out


func build(a: float, apron: float) -> void:
	apothem = a
	_build_floor(a, apron)
	_build_logo()
	var c := corners(a)
	for k in 8:
		var p0: Vector3 = c[k]
		var p1: Vector3 = c[(k + 1) % 8]
		_build_side(k, p0, p1)
	for k in 8:
		var p: Vector3 = c[k]
		var post := _cyl(POST_R, FENCE_H + 0.1, p + Vector3(0, (FENCE_H + 0.1) * 0.5, 0), PAD, 0.85)
		post.name = "Post%d" % k
		post.set_meta("cage_post", k)   # RopeFade: a post fades when it stands in front of the pair
		posts.append(post)
		side_nodes.append(post)


## The canvas (an octagon, its top at y = 0: the men's feet stand on it) and the platform under it.
func _build_floor(a: float, apron: float) -> void:
	var canvas := _oct(a + apron, 0.08, Vector3(0, -0.04, 0), CANVAS, 0.9)
	canvas.name = "Canvas"
	_oct(a + apron + 0.01, 1.0, Vector3(0, -0.58, 0), Color(0.06, 0.06, 0.07), 0.8)
	var floor := MeshInstance3D.new()
	floor.mesh = PlaneMesh.new()
	(floor.mesh as PlaneMesh).size = Vector2(60, 60)
	floor.position.y = -1.08
	floor.material_override = _mat(Color(0.05, 0.05, 0.06), 0.9)
	add_child(floor)


## The printed centre: a dark red ring, a light ring inside it, a red diamond - flat paint a few mm over the canvas.
func _build_logo() -> void:
	_disc(1.05, 0.002, LOGO[0])
	_disc(0.95, 0.003, CANVAS)
	_disc(0.80, 0.004, LOGO[1])
	_disc(0.70, 0.005, CANVAS)
	var d := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = Vector3(0.62, 0.002, 0.62)
	d.mesh = bm
	d.position.y = 0.006
	d.rotation.y = PI / 4.0
	d.material_override = _mat(LOGO[0], 0.9)
	add_child(d)


## One side: the chain-link panel, the padded top rail and the padded foot - one fade id for the three.
func _build_side(k: int, p0: Vector3, p1: Vector3) -> void:
	var mid := (p0 + p1) * 0.5
	var along := (p1 - p0)
	var length := along.length()
	var yaw := atan2(-along.z, along.x)   # the quad's +x runs p0 -> p1
	var q := QuadMesh.new()
	q.size = Vector2(length - POST_R, FENCE_H - RAIL_R - FOOT_H)
	var panel := MeshInstance3D.new()
	panel.mesh = q
	panel.name = "Fence%d" % k
	panel.position = mid + Vector3(0, FOOT_H + (FENCE_H - RAIL_R - FOOT_H) * 0.5, 0)
	panel.rotation.y = yaw
	panel.material_override = _wire_mat(q.size)
	panel.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	_tag(panel, k, p0, p1)
	add_child(panel)
	panels.append(panel)
	var rail := _cyl(RAIL_R, length, mid + Vector3(0, FENCE_H - RAIL_R, 0), PAD, 0.85)   # its top at FENCE_H
	rail.rotation = Vector3(0, yaw, PI * 0.5)   # the cylinder's axis laid along the side
	rail.name = "Rail%d" % k
	_tag(rail, k, p0, p1)
	var foot := MeshInstance3D.new()
	var bm := BoxMesh.new()
	bm.size = Vector3(length, FOOT_H, 0.06)
	foot.mesh = bm
	foot.position = mid + Vector3(0, FOOT_H * 0.5, 0) + Vector3(mid.x, 0, mid.z).normalized() * 0.03
	foot.rotation.y = yaw
	foot.material_override = _mat(PAD, 0.85)
	foot.name = "Foot%d" % k
	_tag(foot, k, p0, p1)
	add_child(foot)


func _tag(n: MeshInstance3D, k: int, p0: Vector3, p1: Vector3) -> void:
	n.set_meta("cage", k)
	n.set_meta("cage_a", p0)
	n.set_meta("cage_b", p1)
	side_nodes.append(n)


## The chain-link: one diamond per CELL_M, black-coated wire on clear (alpha), its own material so it can fade alone.
func _wire_mat(size: Vector2) -> StandardMaterial3D:
	if _wire_tex == null:
		_wire_tex = ImageTexture.create_from_image(wire_image())
	var m := StandardMaterial3D.new()
	m.albedo_texture = _wire_tex
	m.albedo_color = WIRE
	m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.roughness = 0.55
	m.metallic = 0.3
	m.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS_ANISOTROPIC
	m.uv1_scale = Vector3(size.x / CELL_M, size.y / CELL_M, 1.0)
	m.set_meta("see_through", true)   # RopeFade keeps it alpha-blended when it is back to full
	return m


## A 32 px tile of one chain-link diamond: two diagonal wires (white; the material tints them), clear between.
static func wire_image() -> Image:
	var n := 32
	var img := Image.create(n, n, false, Image.FORMAT_RGBA8)
	for y in n:
		for x in n:
			var s1 := (x + y) % n
			var s2 := (x - y + n) % n
			var e := mini(mini(s1, n - s1), mini(s2, n - s2))   # steps off the nearer wire
			var w := clampf(2.0 - float(e), 0.0, 1.0)
			img.set_pixel(x, y, Color(1, 1, 1, w))
	img.generate_mipmaps()
	return img


func _oct(apo: float, h: float, pos: Vector3, col: Color, rough: float) -> MeshInstance3D:
	var m := MeshInstance3D.new()
	var c := CylinderMesh.new()
	c.top_radius = apo / cos(PI / 8.0)
	c.bottom_radius = c.top_radius
	c.height = h
	c.radial_segments = 8
	c.rings = 1
	m.mesh = c
	m.position = pos
	m.rotation.y = PI / 8.0   # flats facing the axes, as the fence
	m.material_override = _mat(col, rough)
	add_child(m)
	return m


func _disc(r: float, y: float, col: Color) -> void:
	var m := MeshInstance3D.new()
	var c := CylinderMesh.new()
	c.top_radius = r
	c.bottom_radius = r
	c.height = 0.002
	c.radial_segments = 64
	c.rings = 1
	m.mesh = c
	m.position.y = y
	m.material_override = _mat(col, 0.9)
	m.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(m)


func _cyl(r: float, h: float, pos: Vector3, col: Color, rough: float) -> MeshInstance3D:
	var m := MeshInstance3D.new()
	var c := CylinderMesh.new()
	c.top_radius = r
	c.bottom_radius = r
	c.height = h
	c.radial_segments = 16
	m.mesh = c
	m.position = pos
	m.material_override = _mat(col, rough)
	add_child(m)
	return m


func _mat(col: Color, rough: float) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = rough
	return m
