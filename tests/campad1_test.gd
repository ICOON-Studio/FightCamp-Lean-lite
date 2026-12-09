extends SceneTree
## CAMPAD1 (S609, owner: "in the practice room when i press w it goes left and to move forward i need to press d"): in the
## practice room the move keys follow the SCREEN - W walks the boxer away from the camera, S toward it, A to the screen's
## left, D to its right - from the opening camera and from the camera turned a quarter round (right mouse drag).
## Each key is held through FreePlay.steps_for (what the real keys use) and the boxer's travel is read in the camera's own
## frame. The OLD mapping (the raw keys straight to the steps: W = toward the man) is measured beside it and must fail
## at least once - that is the bug, shown.
## Prints CAMPAD1 failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/campad1_test.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const KEYS := {"W": ["fp_forward", Vector2(0, 1)], "S": ["fp_back", Vector2(0, -1)], "A": ["fp_left", Vector2(-1, 0)],
	"D": ["fp_right", Vector2(1, 0)]}

var failures := 0
var fp: Control


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root, {"room": "practice"})
	fp.scripted = true
	await _frames(20)
	var old_bad := 0
	for turn in [0.0, PI * 0.5]:
		fp.ring.lens.turn = turn
		await _frames(10)
		for key in ["W", "D", "S", "A"]:
			var got := await _walk(key, true)
			if got.dot(KEYS[key][1]) < 0.7:
				_fail("%s at camera turn %d deg went %s on screen" % [key, roundi(rad_to_deg(turn)), str(got)])
			var old := await _walk(key, false)
			if old.dot(KEYS[key][1]) < 0.7:
				old_bad += 1
			print("KEY %s turn %3d: new %s  old %s" % [key, roundi(rad_to_deg(turn)), _s(got), _s(old)])
	print("OLD mapping wrong in %d of 8 cases (the bug)" % old_bad)
	if old_bad == 0:
		_fail("the old mapping never went wrong here - the probe does not see the bug")
	print("CAMPAD1 failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## Holds one key for ~1.3 s and returns the boxer's travel in the camera's frame (x = screen right, y = away), unit length.
func _walk(key: String, camera_way: bool) -> Vector2:
	var ring = fp.ring
	var b = ring.boxer
	var node: Node3D = ring.boxers[0]["node"]
	var cam: Basis = ring.camera.global_transform.basis
	var raw := {}
	for a in K.STEP_KEYS:
		raw[a] = a == KEYS[key][0]
	var steps: Dictionary = fp.steps_for(raw) if camera_way else raw
	var p0 := node.global_position
	for a in K.STEP_KEYS:
		b.hold(a, bool(steps[a]))
	await _frames(40)
	for a in K.STEP_KEYS:
		b.hold(a, false)
	await _frames(20)
	var d := node.global_position - p0
	var right := Vector3(cam.x.x, 0, cam.x.z).normalized()
	var away := Vector3(-cam.z.x, 0, -cam.z.z).normalized()
	var v := Vector2(d.dot(right), d.dot(away))
	# walk back to where he was so the next key starts from the same place
	node.global_position = p0
	await _frames(5)
	return v.normalized() if v.length() > 0.02 else Vector2.ZERO


func _s(v: Vector2) -> String:
	return "(%+.2f, %+.2f)" % [v.x, v.y]
