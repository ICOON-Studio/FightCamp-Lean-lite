extends Node3D
## FREEPLAY1: the heavy bag. It hangs from a chain off a beam above the ring and swings as a pendulum (two angles, small
## damping); a punch pushes it (hit(dir, power)) and it rocks back on its own. Pure scene code, no rules.
##   hit(from_world, power)  push it away from a point (the glove), power 0..1
##   axis_at(y) -> Vector3   where its centre line is at height y now (the boxer's glove is measured against it)

const TOP_Y := 2.7          # the hook on the beam
const CHAIN_M := 0.4
const BAG_LEN_M := 1.55      # leather from 0.75 m to 2.3 m: a body shot (glove ~0.9 m) and a head shot (~1.25 m) both on it
const RADIUS_M := 0.19
const G := 9.81
const DAMP := 0.55          # per second
const PUSH_RPS := 1.1       # angular speed a full-power punch gives
const MAX_RAD := 0.6

var ang := Vector2.ZERO     # tilt about x (z swing) and about z (x swing), radians
var vel := Vector2.ZERO
var hits := 0
var _pivot: Node3D
var _len := CHAIN_M + BAG_LEN_M * 0.5   # the pendulum's length (to the bag's middle)


func _ready() -> void:
	_pivot = Node3D.new()
	_pivot.name = "Pivot"
	_pivot.position = Vector3(0, TOP_Y, 0)
	add_child(_pivot)
	var leather := StandardMaterial3D.new()
	leather.albedo_color = Color(0.48, 0.07, 0.06)
	leather.roughness = 0.55
	var band := StandardMaterial3D.new()
	band.albedo_color = Color(0.08, 0.08, 0.09)
	band.roughness = 0.7
	var steel := StandardMaterial3D.new()
	steel.albedo_color = Color(0.55, 0.56, 0.58)
	steel.metallic = 0.8
	steel.roughness = 0.35
	var chain := MeshInstance3D.new()
	var cm := CylinderMesh.new()
	cm.top_radius = 0.012
	cm.bottom_radius = 0.012
	cm.height = CHAIN_M
	chain.mesh = cm
	chain.material_override = steel
	chain.position = Vector3(0, -CHAIN_M * 0.5, 0)
	_pivot.add_child(chain)
	var bag := MeshInstance3D.new()
	bag.name = "Bag"
	var bm := CapsuleMesh.new()
	bm.radius = RADIUS_M
	bm.height = BAG_LEN_M
	bag.mesh = bm
	bag.material_override = leather
	bag.position = Vector3(0, -CHAIN_M - BAG_LEN_M * 0.5, 0)
	_pivot.add_child(bag)
	for y in [0.18, -0.18]:
		var ring := MeshInstance3D.new()
		var rm := CylinderMesh.new()
		rm.top_radius = RADIUS_M + 0.004
		rm.bottom_radius = RADIUS_M + 0.004
		rm.height = 0.06
		ring.mesh = rm
		ring.material_override = band
		ring.position = bag.position + Vector3(0, y * BAG_LEN_M, 0)
		_pivot.add_child(ring)
	var beam := MeshInstance3D.new()
	var beam_m := BoxMesh.new()
	beam_m.size = Vector3(1.6, 0.12, 0.12)
	beam.mesh = beam_m
	beam.material_override = band
	beam.position = Vector3(0, TOP_Y + 0.06, 0)
	add_child(beam)


func _physics_process(delta: float) -> void:
	step(delta)


## One step of the swing (the test calls it with its own delta).
func step(delta: float) -> void:
	var acc := Vector2(-G / _len * sin(ang.x), -G / _len * sin(ang.y)) - vel * DAMP
	vel += acc * delta
	ang += vel * delta
	ang = ang.clamp(Vector2(-MAX_RAD, -MAX_RAD), Vector2(MAX_RAD, MAX_RAD))
	if _pivot != null:
		_pivot.rotation = Vector3(ang.x, 0.0, ang.y)


## A punch from a glove at world point p: the bag swings away from it.
func hit(p: Vector3, power: float) -> void:
	hits += 1
	var c := axis_at(p.y)
	var away := Vector3(c.x - p.x, 0.0, c.z - p.z)
	if away.length() < 0.001:
		away = Vector3(0, 0, 1)
	away = global_transform.basis.inverse() * away.normalized()
	# rotating the pivot about +x by +a swings the bottom toward -z; about +z by +b toward +x
	vel += Vector2(-away.z, away.x) * PUSH_RPS * clampf(power, 0.1, 1.0)


## The bag's centre line at height y, world space (the swing included).
func axis_at(y: float) -> Vector3:
	var top := global_position + Vector3(0, TOP_Y, 0)
	var down := Basis.from_euler(Vector3(ang.x, 0.0, ang.y)) * Vector3.DOWN
	var t := clampf((top.y - y) / maxf(absf(down.y), 0.2), 0.0, CHAIN_M + BAG_LEN_M)
	return top + down * t


## The bag's lowest and highest point of leather a glove can meet (world y, hanging still; the round ends a little in).
func span() -> Vector2:
	var top := global_position.y + TOP_Y
	return Vector2(top - CHAIN_M - BAG_LEN_M + 0.05, top - CHAIN_M - 0.05)
