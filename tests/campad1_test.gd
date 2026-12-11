extends SceneTree
## CAMPAD1 (S609, owner: "in the practice room when i press w it goes left and to move forward i need to press d").
## PRACTICE2b (S615) settles it the way the owner asked for: THE KEYS FOLLOW THE PICTURE. On the shoulder lens (A - behind
## him, locked on the opponent) forward closes, back opens and left / right circle; on the SIDE-ON lens (B) the keys are
## read from the CAMERA, exactly what CAMPAD1's probe was asking for: W walks him away from the camera, S towards it, and
## the key pointing at the opponent's side of the screen closes the gap (FreePlay.steps_for, the room's own reading on B).
## This probe holds each move key through what the room REALLY reads on camera B (the picture) and through the RAW opponent
## reading, with the camera square to the pair and then turned a quarter round, and reads the boxer's travel IN THE PICTURE
## (x = to the right of the screen, y = away from the camera).
## The room's reading must follow the key in the picture at both lens turns; the RAW reading must go wrong at least once with
## the lens turned - that is the bug CAMPAD1 was about (W walking him sideways), shown rather than claimed.
## Prints CAMPAD1 failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/campad1_test.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
## W away from the camera, S towards it, A to the left of the picture, D to its right.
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
	# this probe is about the SIDE-ON lens: it is the one that turns round the pair, and CAMPAD1's bug lives there (camera A
	# never turns and its keys are the opponent's, by the rule).
	fp.ring.lens.mode = "B"
	var raw_bad := 0
	for turn in [0.0, PI * 0.5]:
		fp.ring.lens.turn = turn
		await _frames(45)          # the side-on lens eases round: let it arrive before anything is measured
		for key in ["W", "D", "S", "A"]:
			var got := await _walk(key, true)
			if got.dot(KEYS[key][1]) < 0.7:
				_fail("%s went %s of the picture (the room's own reading on camera B)" % [key, _s(got)])
			var raw := await _walk(key, false)
			if raw.dot(KEYS[key][1]) < 0.7:
				raw_bad += 1
			print("KEY %s camera %3d deg: the room %s  the RAW opponent reading %s" % [key, roundi(rad_to_deg(turn)), _s(got), _s(raw)])
	print("the RAW opponent reading goes wrong in %d of 8 cases (the CAMPAD1 bug)" % raw_bad)
	if raw_bad == 0:
		_fail("the raw reading never went wrong here - the probe does not see the bug")
	print("CAMPAD1 failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## Holds one key for ~1.3 s and returns the boxer's travel in the PICTURE (x = to the right of the screen, y = away from
## the camera), unit length. `room_way` = what the room reads on camera B (the picture, FreePlay.steps_for); else the raw
## opponent reading (what the room read before PRACTICE2b).
func _walk(key: String, room_way: bool) -> Vector2:
	var ring = fp.ring
	var b = ring.boxer
	var node: Node3D = ring.boxers[0]["node"]
	var raw := {}
	for a in K.STEP_KEYS:
		raw[a] = a == KEYS[key][0]
	var steps: Dictionary = fp.steps_for(raw) if room_way else raw
	var basis: Basis = (ring.camera as Camera3D).global_transform.basis
	var p0 := node.global_position
	for a in K.STEP_KEYS:
		b.hold(a, bool(steps[a]))
	await _frames(40)
	for a in K.STEP_KEYS:
		b.hold(a, false)
	await _frames(20)
	var d := node.global_position - p0
	var right := Vector3(basis.x.x, 0.0, basis.x.z).normalized()
	var away := Vector3(-basis.z.x, 0.0, -basis.z.z).normalized()
	var v := Vector2(d.dot(right), d.dot(away))
	# walk back to where he was so the next key starts from the same place
	node.global_position = p0
	await _frames(5)
	return v.normalized() if v.length() > 0.02 else Vector2.ZERO


func _s(v: Vector2) -> String:
	return "(%+.2f, %+.2f)" % [v.x, v.y]
