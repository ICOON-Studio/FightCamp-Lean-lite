extends SceneTree
## PRACTICE2 (S615, Part 2) probe: what a circle actually does - the gap, the bearing and each step's travel (radial and
## lateral) while a side key is held, measured, not guessed.
##   python ops/Tools/godot_slot.py run --who ziva -- <godot.exe> --headless --audio-driver Dummy --fixed-fps 30 --path .
##       --script res://scripts/freeplay/Practice2Circle.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")

const GAP := 0.70
const SECS := 2.0

var fp: Control


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	fp = FreePlay.open(root, {"room": "practice"})
	await _frames(20)
	fp.scripted = false
	for quick in [false, true]:
		for key in ["fp_left", "fp_right"]:
			await _run(key, quick)

	quit(0)


## quick: the loose gear (SHIFT) - the reference game's two gears.
func _run(key: String, quick: bool) -> void:
	var ring = fp.ring
	var d = ring.dummy
	d.boxer.held = {}
	d.boxer.buffered = ""
	d.boxer._settle()
	(ring.boxers[1]["node"] as Node3D).position = ring.PRACTICE_AT[1]
	d.boxer.wait()
	d.target.follow()
	ring.boxer.held = {}
	ring.boxer.buffered = ""
	ring.boxer._settle()
	(ring.boxers[0]["node"] as Node3D).position = Vector3(0.0, 0.0, ring.PRACTICE_AT[1].z - GAP)
	ring.player_mark.follow()
	ring.boxer.face_bag(0.0)
	d.boxer.face_bag(0.0)
	ring.boxer.wait()
	await _frames(4)
	var b = ring.boxer
	var last_take = null
	var p0 := _pos()
	var prev := p0
	var n := 0
	var b0 := _bearing()
	Input.action_press(key)
	if quick:
		Input.action_press("fp_quick")
	var t := 0.0
	var rs := 0.0
	var ls := 0.0
	var ro := 0.0
	var lo := 0.0
	while t < SECS:
		await process_frame
		var p := _pos()
		var to := _to_mark()
		var radial := to.normalized()
		var step := p - prev
		var r := step.dot(radial)
		var l := step.dot(Vector3(radial.z, 0.0, -radial.x))
		var tk = b.take
		if not is_same(tk, last_take):
			print("  step take ", str(tk.get("clip","")), " for=", str(tk.get("for","")))
			last_take = tk
		if str(b.take.get("kind", "")) == "step":
			rs += r
			ls += l
		else:
			ro += r
			lo += l
		prev = p
		t += 1.0 / 30.0
	print("CIRCLE %s %s fixes=%d WHERE: in a step %+.3f radial %+.3f lateral | between steps %+.3f radial %+.3f lateral" % [key, "quick" if quick else "plain", b.circle_fixes, rs, ls, ro, lo])
	Input.action_release(key)
	if quick:
		Input.action_release("fp_quick")
	await _frames(10)
	print("CIRCLE %s %s RESULT: gap %.3f -> %.3f, bearing turned %.1f deg, circle_fixes=%d" % [key, "quick" if quick else "plain", GAP, _gap(),
		rad_to_deg(absf(angle_difference(b0, _bearing()))), b.circle_fixes])


func _pos() -> Vector3:
	return (fp.ring.boxers[0]["node"] as Node3D).global_position


func _to_mark() -> Vector3:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return Vector3(c.position.x - a.position.x, 0.0, c.position.z - a.position.z)


func _gap() -> float:
	return _to_mark().length()


func _bearing() -> float:
	var a: Node3D = fp.ring.boxers[0]["node"]
	var c: Node3D = fp.ring.boxers[1]["node"]
	return atan2(a.position.x - c.position.x, a.position.z - c.position.z)
