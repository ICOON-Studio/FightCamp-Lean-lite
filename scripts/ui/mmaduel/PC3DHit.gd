extends RefCounted
## HITFX3D1 (S612, the owner's marks on the 3D fight stills: "that looks silly" on the head hit's spark, "improve the hit
## effect" on the low kick's). The 3D fight drew the 2D pictures' impact sprite (a 90 px star, sized for the big painted men)
## over the 3D men: a small white asterisk floating on a face. The hit now happens IN the 3D scene, at the place it lands:
##   burst    thin streaks of force thrown BACK off him into the open air, from the gap between the striking glove / foot and
##            his skin (never an even star, never across his face), a dark under-edge so they read on any skin, a small solid
##            core at the contact, and on a power hit a thin shock ring that is gone at once - sized by the hit (jab / power /
##            crit), warm white, a crit yellow
##   spray    drops knocked off the man along the blow, falling under gravity: sweat on a head shot (power and up),
##            a short low puff on the body and legs
## Flat colours, no glow (owner S597). What the pictures' show did besides the sprite stays (PCHitFx): the white frame on a
## power hit, the shake, the CRIT number, the knockdown moment, the crowd.
##   fire(pc, hj)            the whole hit (PC3D.fx)             burst(pc, victim, zone, sz) -> Node3D (tests read it)

const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
## per size: the streaks' reach (m), how many, the ring's end radius (m), seconds, drops on a head shot
const SIZES := {
	"jab": {"reach": 0.30, "n": 8, "back": 2, "ring": 0.0, "s": 0.20, "drops": 6},
	"power": {"reach": 0.46, "n": 12, "back": 4, "ring": 0.26, "s": 0.30, "drops": 16},
	"crit": {"reach": 0.64, "n": 16, "back": 5, "ring": 0.38, "s": 0.38, "drops": 26},
}
## the striking parts: the burst sits on the one nearest the place hit (the glove on the face, the foot on the leg)
const WEAPONS := ["LeftHand", "RightHand", "LeftToes", "RightToes", "LeftFoot", "RightFoot", "LeftLowerLeg", "RightLowerLeg"]
const WEAPON_NEAR_M := 0.30
const WEAPON_LEG_M := 0.6
const OFF_BODY_M := 0.07
const EDGE := Color(0.05, 0.05, 0.08, 1.0)   # a dark under-edge: cream streaks on a pale face read as scratches without it
const WHITE := Color(1.0, 0.98, 0.82)
const CRIT := Color(1.0, 0.83, 0.24)
const TOWARD_LENS_M := 0.16   # the burst stands this far in front of the body, toward the lens (never inside the man)


static func fire(pc, hj: Dictionary) -> void:
	var u = pc.u
	var victim := int(hj.victim)
	var crit := bool(hj.crit)
	var d := int(hj.d)
	var sz: String = HF.size_of(d, crit)
	burst(pc, victim, str(hj.zone), sz)
	if u == null:
		return
	var pt: Vector2 = pc.contact_pt(victim, str(hj.zone))
	if sz != "jab":
		HF.frame(u, 0.62 if crit else 0.42)
	HF.shake(u, minf(14.0, 2.0 + d * 1.6 + (4.0 if crit else 0.0)))
	if crit:
		HF.crit_number(u, victim, d)
	if hj.kd:
		u.decor.kdFx = true
		HF.knockdown_moment(u, pt)
		u.arena.flash_crowd(10, 0.9)
	elif crit:
		u.arena.flash_crowd(4, 0.5)


## where the blow lands on the man, in the world: his face, his belly, the thigh nearer the other man
static func point(pc, victim: int, zone: String) -> Vector3:
	var other: Vector3 = pc._bone(1 - victim, "Hips")
	if zone == "BODY":
		return (pc._bone(victim, "Chest") as Vector3).lerp(pc._bone(victim, "Hips"), 0.45)
	if zone == "LEGS":
		var l: Vector3 = pc._bone(victim, "LeftLowerLeg")
		var r: Vector3 = pc._bone(victim, "RightLowerLeg")
		var knee: Vector3 = l if l.distance_to(other) < r.distance_to(other) else r
		return (pc._bone(victim, "Hips") as Vector3).lerp(knee, 0.6)
	return (pc._bone(victim, "Head") as Vector3) + Vector3.DOWN * 0.05   # the cheek (the head bone sits at the brow)


static func burst(pc, victim: int, zone: String, sz: String) -> Node3D:
	if pc.stage == null or not is_instance_valid(pc.stage):
		return null
	var cam: Camera3D = pc.stage.get_viewport().get_camera_3d() if pc.stage.is_inside_tree() else null
	if cam == null:
		return null
	var row: Dictionary = SIZES[sz]
	var blow: Vector3 = (pc._bone(victim, "Hips") as Vector3) - (pc._bone(1 - victim, "Hips") as Vector3)
	blow.y = 0.0
	blow = blow.normalized() if blow.length() > 0.01 else Vector3.RIGHT
	var at := point(pc, victim, zone)
	# on the striking part when it is AT the place (a kick's foot lands low on the leg, under the thigh point: a wider reach);
	# a fist that is not there at this instant (the player may slide a punch) leaves the burst on the face / the belly
	var best: float = WEAPON_LEG_M if zone == "LEGS" else WEAPON_NEAR_M
	var on := at
	for w in WEAPONS:
		var wp: Vector3 = pc._bone(1 - victim, w)
		if wp.distance_to(at) < best:
			best = wp.distance_to(at)
			on = wp.lerp(at, 0.35)
	at = on + (-blow) * OFF_BODY_M   # in the gap between the glove / foot and him, not on his skin
	var root := Node3D.new()
	root.name = "HitBurst"
	root.set_meta("size", sz)
	root.set_meta("reach", float(row.reach))
	root.set_meta("streaks", int(row.n) + int(row.back))
	pc.stage.add_child(root)
	var cb := cam.global_transform.basis.orthonormalized()
	root.global_transform = Transform3D(cb, at + cb.z * TOWARD_LENS_M)   # its own plane faces the lens (cb.z points back at it)
	var col := CRIT if sz == "crit" else WHITE
	var spd: float = HF.spd(pc.u) if pc.u != null else 1.0
	var dur: float = float(row.s) / spd
	# the blow's line as the lens sees it: the streaks are longest along it
	var a0 := atan2(blow.dot(cb.y), blow.dot(cb.x))
	var shape := _fan(int(row.n), int(row.back), float(row.reach), a0 + PI)   # thrown back off him, into the open air
	var edge := MeshInstance3D.new()
	edge.name = "Edge"
	edge.mesh = _streaks(shape, 1.35, 0.012)
	edge.material_override = _mat(EDGE, 9)
	root.add_child(edge)
	var streaks := MeshInstance3D.new()
	streaks.name = "Streaks"
	streaks.mesh = _streaks(shape, 1.0, 0.0)
	streaks.material_override = _mat(col, 10)
	root.add_child(streaks)
	streaks.scale = Vector3.ONE * 0.3
	edge.scale = streaks.scale
	edge.position = Vector3(0, 0, -0.004)   # just behind the bright fan
	var tw: Tween = root.create_tween().set_parallel(true)
	for n in [streaks, edge]:
		tw.tween_property(n, "scale", Vector3.ONE, dur * 0.3).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		tw.tween_property(n, "scale", Vector3.ONE * 1.12, dur * 0.7).set_delay(dur * 0.3)
		tw.tween_callback(n.hide).set_delay(dur)
	if float(row.ring) > 0.0:   # a power hit's shock: a thin ring that opens fast and is gone before the streaks
		var ring := MeshInstance3D.new()
		ring.name = "Ring"
		ring.mesh = _ring(float(row.ring))
		ring.material_override = _mat(col, 10)
		root.add_child(ring)
		ring.scale = Vector3.ONE * 0.3
		tw.tween_property(ring, "scale", Vector3.ONE * 1.5, dur * 0.6).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		tw.tween_callback(ring.hide).set_delay(dur * 0.6)
	var drops := int(row.drops) if zone == "HEAD" else int(row.drops) / 3
	if drops > 0:
		root.add_child(_spray(drops, blow, zone == "HEAD", spd))
	root.set_meta("drops", drops)
	tw.chain().tween_interval(0.7 / spd if drops > 0 else 0.01)
	tw.chain().tween_callback(root.queue_free)
	return root


static func _mat(col: Color, priority: int) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	# OPAQUE on purpose: the lens' depth of field and the motion blur read the depth buffer, and an alpha mesh has no depth of
	# its own - over the far crowd the burst was blurred into a blob, and alpha-hash showed as speckle (S612). Solid, it is in
	# focus where it stands; it does not fade, it is cut after a few frames, as a hit flash is.
	m.cull_mode = BaseMaterial3D.CULL_DISABLED
	m.vertex_color_use_as_albedo = true
	m.albedo_color = col
	m.render_priority = priority
	return m


## the force thrown off the contact: `n` thin tapered streaks fanned about angle `mid` (+-100 degrees, the long ones in the
## middle), `back` short ones the other way. Rows [angle, start, length, half width] in the node's own XY plane. Never an even
## star (the 2D sprite's look). Sized to read from the game camera (about 200-250 px a metre).
static func _fan(n: int, back: int, reach: float, mid: float) -> Array:
	var out: Array = []
	for i in n + back:
		var fwd := i < n
		var a := mid + deg_to_rad(randf_range(-100.0, 100.0)) if fwd else mid + PI + deg_to_rad(randf_range(-50.0, 50.0))
		var along := maxf(0.0, cos(a - mid)) if fwd else 0.0
		out.append([a, reach * randf_range(0.10, 0.22), reach * ((0.45 + 0.55 * along) if fwd else 0.25) * randf_range(0.75, 1.1),
			reach * (0.035 + 0.03 * along)])
	return out


## the fan as a mesh, with a small solid core at the contact; `fat` widens each streak and `grow` adds metres all round
## (the dark under-edge is the same fan, fatter)
static func _streaks(shape: Array, fat: float, grow: float) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var reach := 0.0
	for r in shape:
		var a := float(r[0])
		var dir := Vector3(cos(a), sin(a), 0.0)
		var side := Vector3(-sin(a), cos(a), 0.0)
		var w := float(r[3]) * fat + grow
		reach = maxf(reach, float(r[1]) + float(r[2]))
		st.set_color(Color(1, 1, 1, 1.0))
		st.add_vertex(dir * (float(r[1]) - grow) + side * w)
		st.add_vertex(dir * (float(r[1]) - grow) - side * w)
		st.add_vertex(dir * (float(r[1]) + float(r[2]) + grow * 2.0))
	var seg := 14
	var rc := reach * 0.12 + grow
	for i in seg:
		var a := TAU * float(i) / float(seg)
		var b := TAU * float(i + 1) / float(seg)
		st.set_color(Color(1, 1, 1, 1.0))
		st.add_vertex(Vector3.ZERO)
		st.add_vertex(Vector3(cos(a), sin(a), 0.0) * rc)
		st.add_vertex(Vector3(cos(b), sin(b), 0.0) * rc)
	return st.commit()


## a thin ring (an annulus) in the node's XY plane
static func _ring(radius: float) -> ArrayMesh:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	var seg := 40
	var r1 := radius
	var r0 := radius * 0.93
	for i in seg:
		var a := TAU * float(i) / float(seg)
		var b := TAU * float(i + 1) / float(seg)
		var pa := Vector3(cos(a), sin(a), 0.0)
		var pb := Vector3(cos(b), sin(b), 0.0)
		st.set_color(Color(1, 1, 1, 1.0))
		for v in [pa * r0, pa * r1, pb * r1, pa * r0, pb * r1, pb * r0]:
			st.add_vertex(v)
	return st.commit()


## drops knocked off him along the blow, falling
static func _spray(n: int, blow: Vector3, head: bool, spd: float) -> CPUParticles3D:
	var p := CPUParticles3D.new()
	p.name = "Spray"
	p.top_level = true
	p.emitting = false
	p.one_shot = true
	p.explosiveness = 1.0
	p.amount = n
	p.lifetime = 0.6 / spd
	p.speed_scale = spd
	p.local_coords = false
	p.direction = (blow + Vector3.UP * (0.45 if head else 0.1)).normalized()
	p.spread = 32.0 if head else 55.0
	p.initial_velocity_min = 1.6 if head else 0.7
	p.initial_velocity_max = 4.2 if head else 1.8
	p.gravity = Vector3(0, -9.8, 0)
	p.damping_min = 0.6
	p.damping_max = 1.4
	p.scale_amount_min = 0.5
	p.scale_amount_max = 1.3
	var sc := Curve.new()
	sc.add_point(Vector2(0.0, 1.0))
	sc.add_point(Vector2(0.7, 0.8))
	sc.add_point(Vector2(1.0, 0.0))
	p.scale_amount_curve = sc
	var m := SphereMesh.new()
	m.radius = 0.011
	m.height = 0.03
	m.radial_segments = 6
	m.rings = 3
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.albedo_color = Color(0.86, 0.93, 1.0) if head else Color(0.82, 0.80, 0.76)
	m.material = mat
	p.mesh = m
	p.ready.connect(func():
		p.global_position = (p.get_parent() as Node3D).global_position
		p.restart()
		p.emitting = true, CONNECT_ONE_SHOT)
	return p
