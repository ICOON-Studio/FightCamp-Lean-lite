extends Node3D
## FREEPLAY1 (S597): the empty ring of FREE PLAY - the ring, its lights and ropes (RingSet), one boxer (BoxerBuild, the
## FightStage kit), the heavy bag, the broadcast lens. It is the "stage" BoxerBuild asks for (TRUNKS / VESTS / CORNERS /
## CLOTH_ROUGHNESS / _on_finished / scene). Sandbox: it reads no rules and writes no save.
## THE METHOD (FIGHTPLAYER2_SCOPE_S510: the bought clips alone score 7.0 on our body, the ~25 correction layers drag the
## fight to 4.5): the boxer plays the takes RAW. After BoxerBuild every pose layer is switched OFF except the join smoother,
## the twist bones, the corrective joints and the floor - the same KEEP list the v2 player starts from, minus its own v2
## layers. The takes load as the census measured them (FightClips.untouched for the build only, so the shipped fight
## loads what it always loaded) and their own hip travel moves the body (RootPath). Nothing in scripts/fight3d changed.

const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const BoxerBuild := preload("res://scripts/fight3d/BoxerBuild.gd")
const RingSet := preload("res://scripts/fight3d/RingSet.gd")
const RingCamera := preload("res://scripts/fight3d/RingCamera.gd")
const FreeBag := preload("res://scripts/freeplay/FreeBag.gd")
const FreeBoxer := preload("res://scripts/freeplay/FreeBoxer.gd")

const RING_M := 5.5
const APRON_M := 0.6
const CORNERS := {"red": [Color(0.62, 0.06, 0.06), Color(0.95, 0.95, 0.92)], "blue": [Color(0.06, 0.16, 0.6), Color(0.95, 0.95, 0.92)]}
const TRUNKS := {"red": Color(0.38, 0.03, 0.03), "blue": Color(0.03, 0.10, 0.35)}
const VESTS := {"red": Color(0.78, 0.08, 0.08), "blue": Color(0.08, 0.28, 0.78)}
const CLOTH_ROUGHNESS := 0.65
const BODY := "res://assets/models/metahuman/mh_boxer_11.glb"
const KEEP := ["JoinSmoother", "MetaHumanTwist", "MetaHumanCorrectiveRBF", "FloorStand"]
const BAG_AT := Vector3.ZERO                 # the middle: the lens has room inside the ropes on every side
const START_AT := Vector3(0.0, 0.0, -1.8)   # 1.8 m from the bag: he walks in to reach it
## the lens: square to the line boxer -> bag on his right, a little behind him, a little above chest height, INSIDE the
## ropes (film 1: from outside, the faded ropes and the apron laid a white band over his legs)
const CAM_SIDE_M := 2.6
const CAM_UP_M := 1.15
const LOOK_Y := 0.85        # a little under his chest: head and boots both in (film 2 cut the boots at 1.0)
const CAM_FOV := 50.0
const CAM_IN_M := 2.55      # the lens stays this far from the middle on each axis (the ropes are at 2.75)
const ZOOM_MIN := 0.55
const ZOOM_MAX := 1.4

var boxers: Array = []          # BoxerBuild's dictionary (one); FightStage's name, the layers read it
var scene := false              # FootLock / FloorStand read it: never a director here
var bag: Node3D
var boxer: FreeBoxer
var camera: Camera3D
var zoom := 1.0
var _ring_side: Array = []
var _cam_side := Vector3.LEFT
var _cam_mid := Vector3.ZERO
var with_picture := true


## spec: {"glb", "corner", "who"} - his gym's boxer, else the default body
func setup(spec: Dictionary = {}) -> void:
	var ring := RingSet.new()
	ring.name = "RingSet"
	add_child(ring)
	ring.build(RING_M, APRON_M)
	_ring_side = ring.ring_side
	bag = FreeBag.new()
	bag.name = "HeavyBag"
	bag.position = BAG_AT
	add_child(bag)
	var s := {"glb": BODY, "corner": "red"}
	s.merge(spec, true)
	var was := FightClips.untouched
	FightClips.untouched = true   # the takes as the census measured them, and the step takes
	boxers.append(BoxerBuild.build(self, s, 0))
	FightClips.untouched = was
	_layers_off(boxers[0])
	boxer = FreeBoxer.new(self, boxers[0], bag)
	(boxers[0]["node"] as Node3D).position = START_AT
	boxer.home = START_AT
	boxer.face_bag(0.0)
	boxer.wait()
	# WALK3 (S599): the ring ticks AFTER the boxer's AnimationPlayer has advanced, so RootPath.place puts the body by the
	# pose of the frame that is drawn (it read the frame before: the planted foot slid at the hips' speed). Order only.
	process_priority = 10
	camera = RingCamera.new()
	camera.name = "FreeLens"
	add_child(camera)
	camera.current = true
	_cam_mid = _mid()
	_cam_side = _side_of()
	_lens(0.0)


## Every pose layer off but KEEP (the bought takes as bought); the footwork rig let go.
func _layers_off(bx: Dictionary) -> void:
	var skel: Skeleton3D = bx["skel"]
	for c in skel.get_children():
		if c is SkeletonModifier3D and not KEEP.has(str(c.name)):
			(c as SkeletonModifier3D).active = false
	var rig: Node = bx.get("rig")
	if rig != null:
		rig.set("want", 0.0)
		rig.set("w", 0.0)
	var gl: Node = bx.get("gloves")
	if gl != null and "face_clear" in gl:
		gl.set("face_clear", false)   # the glove stays where the take puts the hand


## Names of the pose layers still on (the test checks the list).
func layers_on() -> Array:
	var out: Array = []
	for c in (boxers[0]["skel"] as Skeleton3D).get_children():
		if c is SkeletonModifier3D and (c as SkeletonModifier3D).active:
			out.append(str(c.name))
	return out


func _on_finished(_name: StringName, _who: int) -> void:
	boxer.finished()


func _process(delta: float) -> void:
	boxer.tick(delta)
	_lens(delta)


func _mid() -> Vector3:
	var p := (boxers[0]["node"] as Node3D).global_position
	return Vector3((p.x + BAG_AT.x) * 0.5, 0.0, (p.z + BAG_AT.z) * 0.5)


## the lens's side: square to the line boxer -> bag, on his right (an orthodox boxer's chest turns that way). A body
## faces its +Z, so his right is the line turned to -X.
func _side_of() -> Vector3:
	var p := (boxers[0]["node"] as Node3D).global_position
	var line := Vector3(BAG_AT.x - p.x, 0.0, BAG_AT.z - p.z)
	if line.length() < 0.05:
		return _cam_side
	line = line.normalized()
	return Vector3(-line.z, 0.0, line.x)


## A fixed side angle that follows: the side eases round as he circles, the middle eases after him.
func _lens(delta: float) -> void:
	var k := 1.0 if delta <= 0.0 else 1.0 - exp(-delta / 0.45)
	_cam_mid = _cam_mid.lerp(_mid(), k)
	_cam_side = _cam_side.slerp(_side_of(), 1.0 if delta <= 0.0 else 1.0 - exp(-delta / 0.9)).normalized()
	var line := Vector3(_cam_side.z, 0.0, -_cam_side.x)   # toward the bag
	var pos := _cam_mid + _cam_side * CAM_SIDE_M * zoom - line * 0.5 * zoom + Vector3(0, CAM_UP_M + 0.2 * zoom, 0)
	pos.x = clampf(pos.x, -CAM_IN_M, CAM_IN_M)
	pos.z = clampf(pos.z, -CAM_IN_M, CAM_IN_M)
	var look := _cam_mid + Vector3(0, LOOK_Y, 0)
	(camera as Node).call("film", pos, look, CAM_FOV, 0.0)
	if with_picture:
		camera.call("clear_view", _ring_side, (boxers[0]["node"] as Node3D).global_position, BAG_AT, delta)


func zoom_by(steps: float) -> void:
	zoom = clampf(zoom * pow(0.9, steps), ZOOM_MIN, ZOOM_MAX)
