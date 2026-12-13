extends SceneTree
## PRACTICE3 (S626), owner: "he walks a small step every time, like a robot". The practice room's walk as it is PLAYED (keys held, layers on): how fast he goes, how long from the
## key to the first movement and from its release to standing, how much a planted ball slides, the biggest jump any of
## hips / head / gloves / balls makes in one frame beside its neighbours, and how a circle keeps its gap.
##   python ops/Tools/godot_slot.py run --who claude -- <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/practice3_walk_test.gd [-- old]
## RED on the old single steps (-- old: 0.46 m/s in, 0.65 m/s quick) and on a walk whose parts do not meet (jumps of 43-83 mm).

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const RUNS := [["in", ["fp_forward"], 1.6, 2.6], ["out", ["fp_back"], 1.6, 0.9], ["left", ["fp_left"], 3.0, 1.3], ["right", ["fp_right"], 3.0, 1.3],
	["in+left", ["fp_forward", "fp_left"], 1.2, 2.4], ["out+right", ["fp_back", "fp_right"], 1.2, 1.0], ["quick in", ["fp_quick", "fp_forward"], 1.0, 2.6],
	["quick left", ["fp_quick", "fp_left"], 2.0, 1.4], ["tap in", ["fp_forward"], 0.08, 2.0]]
const FAST_M_S := {"in": 0.75, "out": 0.70, "left": 0.65, "right": 0.65, "quick in": 0.95, "quick left": 0.95}   # the old steps: 0.46 in, 0.65 quick
const START_S := 0.20      # from the key to the first 2 cm
const STAND_S := 0.80      # from its release to the guard (a tap: the one step it is)
const SLIDE_MM_S := 40.0   # a ball on the floor, landings and turning included
const JERK_MM := 22.0      # the most the hips / head / gloves change their travel by in one frame (a join that jumps: 43-83)
var fp: Control
var bad := 0


func _initialize() -> void:
	root.size = Vector2i(640, 360)
	fp = FreePlay.open(root, {"room": "practice"})
	for i in 25:
		await process_frame
	fp.scripted = false
	var b = fp.ring.boxer
	if OS.get_cmdline_user_args().has("old"):
		b.walks = false
	fp.ring.dummy.set_switch("jabs", false)
	fp.ring.dummy.set_switch("moves", false)
	if str(fp.ring.lens.mode) != "A":
		fp.ring.lens.mode = "A"
	print("LENS ", fp.ring.lens.mode)
	print("WALK walks=%s scale=%.3f" % [b.walks, b.scale_k])
	for r in RUNS:
		await _run(r)
	print("PRACTICE3 failures=%d" % bad)
	print("PASS practice3_walk" if bad == 0 else "FAIL practice3_walk")
	quit(1 if bad > 0 else 0)


func _run(r: Array) -> void:
	var ring = fp.ring
	var b = ring.boxer
	b.held = {}
	b.buffered = ""
	b._settle()
	var node: Node3D = ring.boxers[0]["node"]
	var foe: Node3D = ring.boxers[1]["node"]
	foe.position = Vector3(0.0, foe.position.y, 1.2)
	ring.dummy.target.follow()
	node.position = Vector3(0.0, node.position.y, 1.2 - float(r[3]))
	ring.player_mark.follow()
	b.face_bag(0.0)
	b.wait()
	ring.dummy.boxer.held = {}
	for i in 20:
		await process_frame
	var p0 := node.position
	var g0 := _gap(node, foe)
	for k in r[1]:
		Input.action_press(str(k))
	var rec: Array = []
	var moved := -1.0
	var stood := -1.0
	var n := int(float(r[2]) * 60.0)
	for i in n + 70:
		if i == n:
			for k in r[1]:
				Input.action_release(str(k))
		await process_frame
		var f := _read(node)
		f["gap"] = _gap(node, foe)
		rec.append(f)
		if moved < 0.0 and Vector2(node.position.x - p0.x, node.position.z - p0.z).length() > 0.02:
			moved = i / 60.0
		if i > n and stood < 0.0 and str(b.take.get("kind", "")) == "wait":
			stood = (i - n) / 60.0
	var way := 0.0
	for i in range(1, mini(n, rec.size())):
		way += Vector2(rec[i]["node"].x - rec[i - 1]["node"].x, rec[i]["node"].z - rec[i - 1]["node"].z).length()
	var slide := [0.0, 0.0]
	var down := [0, 0]
	var jump := {}
	for i in range(1, rec.size()):
		for k in 2:
			var a: Vector3 = rec[i - 1]["b"][k]
			var c: Vector3 = rec[i]["b"][k]
			if a.y < 0.020 and c.y < 0.020:
				slide[k] += Vector2(c.x - a.x, c.z - a.z).length()
				down[k] += 1
		if i > 1:
			for k in ["hip", "head", "lh", "rh", "b0", "b1"]:
				var acc: float = (rec[i][k] - 2.0 * rec[i - 1][k] + rec[i - 2][k]).length()
				if acc > float((jump.get(k, [0.0, 0]) as Array)[0]):
					jump[k] = [acc, i]
	var js := ""
	for k in jump:
		js += " %s %.0f@%.2f" % [k, jump[k][0] * 1000.0, jump[k][1] / 60.0]
	var gaps: Array = rec.map(func(x): return x["gap"])
	print("WALK %-10s way %.2f m in %.2f s = %.2f m/s | starts %.2f s, stands %.2f s after | gap %.2f -> %.2f (min %.2f max %.2f) | slide L %.0f R %.0f mm (%.0f / %.0f mm a s down) | jerk mm:%s" % [
		r[0], way, r[2], way / float(r[2]), moved, stood, g0, gaps[-1], gaps.min(), gaps.max(), slide[0] * 1000.0, slide[1] * 1000.0,
		slide[0] * 60000.0 / maxf(1, down[0]), slide[1] * 60000.0 / maxf(1, down[1]), js])

	var speed := way / float(r[2])
	_bar(speed >= float(FAST_M_S.get(r[0], 0.0)), "%s goes %.2f m/s (bar %.2f)" % [r[0], speed, float(FAST_M_S.get(r[0], 0.0))])
	_bar(str(r[0]).begins_with("tap") or moved >= 0.0 and moved <= START_S, "%s starts after %.2f s" % [r[0], moved])
	_bar(stood >= 0.0 and stood <= STAND_S, "%s stands %.2f s after the key" % [r[0], stood])
	for k in 2:
		_bar(slide[k] * 60000.0 / maxf(1, down[k]) <= SLIDE_MM_S, "%s: a planted foot slides %.0f mm a second" % [r[0], slide[k] * 60000.0 / maxf(1, down[k])])
	for k in ["hip", "head", "lh", "rh"]:
		_bar(float(jump[k][0]) * 1000.0 <= JERK_MM, "%s: %s jumps %.0f mm in a frame at %.2f s" % [r[0], k, jump[k][0] * 1000.0, jump[k][1] / 60.0])


func _bar(ok: bool, what: String) -> void:
	if not ok:
		bad += 1
		print("FAIL ", what)


func _gap(a: Node3D, c: Node3D) -> float:
	return Vector2(a.position.x - c.position.x, a.position.z - c.position.z).length()


func _read(node: Node3D) -> Dictionary:
	var skel: Skeleton3D = fp.ring.boxers[0]["skel"]
	var at := func(names: String) -> Vector3:
		for s in names.split("|"):
			if skel.find_bone(s) >= 0:
				return skel.global_transform * skel.get_bone_global_pose(skel.find_bone(s)).origin
		return Vector3.ZERO
	var l: Vector3 = at.call("LeftToes")
	var r: Vector3 = at.call("RightToes")
	return {"node": node.position, "b": [l, r], "b0": l, "b1": r, "hip": at.call("Hips"), "head": at.call("Head"), "lh": at.call("LeftHand"), "rh": at.call("RightHand")}
