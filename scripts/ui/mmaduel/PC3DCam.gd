extends RefCounted
## S611 the 3D fight's camera, his pick (Q-S294-458 "B low side-on, close", after FIGHT3D2's three mock-ups,
## docs/fight3d2/cams_sheet.png): a low lens near side-on, the men big in the fight band. The same placement as
## tools/fight3d2_cams.gd `_mock` row B, run every frame and eased: the pair's middle, 12 deg off side-on toward your man's
## back, 0.95 m up, a 30 deg lens sized so the men fill 80% of the band; the ropes and near posts in its way fade as the game
## fades them. It gives way to the stage's film shots (the close-up on a big shot, the count) while `camera.close` is on.
##   PC3DCam.place(stage, human, delta)

const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")

const YAW_DEG := 12.0
const LENS_H := 0.95
const FILL := 0.70        # S611: 0.80 left no room for the round box over their heads
const FOV := 30.0
const LOOK_Y := 1.2       # S611: aim a little higher so the heads sit under the round box at the top centre (1.0 put a face behind it)
const PAIR_M := 1.9        # the height the band must hold: a man, head to feet, with room
const EASE_S := 0.35       # the lens follows the pair over this (no snaps; a calm broadcast drift)


static func place(stage: Node, human: int, delta: float) -> void:
	var cam = stage.camera
	if cam == null or bool(cam.get("close")) or stage.boxers.size() < 2:
		return
	var a: Vector3 = (stage.boxers[human]["node"] as Node3D).global_position
	var b: Vector3 = (stage.boxers[1 - human]["node"] as Node3D).global_position
	var mid := (a + b) * 0.5
	var flat := Vector3(b.x - a.x, 0.0, b.z - a.z)
	if flat.length() < 0.05:
		return
	var ax := flat.normalized()
	var side := Vector3.UP.cross(ax)
	var was: Vector3 = (cam as Node3D).global_position
	if side.dot(Vector3(was.x - mid.x, 0.0, was.z - mid.z)) < 0.0:
		side = -side   # stay on the side the lens is on: the HUD's you-left / him-right holds, no flip across the line
	var yaw := deg_to_rad(YAW_DEG)
	var dir := (side * cos(yaw) - ax * sin(yaw)).normalized()
	var d := PAIR_M / (2.0 * FILL * tan(deg_to_rad(FOV) * 0.5))
	var want := Vector3(mid.x, LENS_H, mid.z) + dir * d
	var look := Vector3(mid.x, LOOK_Y, mid.z)
	var k := 1.0 if delta <= 0.0 or not cam.has_meta("pc3d_cam") else 1.0 - exp(-delta / EASE_S)
	var pos: Vector3 = (cam.get_meta("pc3d_cam", want) as Vector3).lerp(want, k)
	var lk: Vector3 = (cam.get_meta("pc3d_look", look) as Vector3).lerp(look, k)
	cam.set_meta("pc3d_cam", pos)
	cam.set_meta("pc3d_look", lk)
	cam.fov = FOV
	cam.call("_place_lens", pos, lk)   # the game's own lens (its blur, its exposure)
	RopeFade.clear(pos, stage._ring_side, a, b, delta)
