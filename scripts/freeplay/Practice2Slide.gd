extends SceneTree
## PRACTICE2 (S615) probe: WHERE A SLIDING STEP COMES FROM. Holds one key set in the practice room and in free play (the
## bag room, one boxer, no dummy) and prints RINGMOVE1's slide for every step take (a ball is planted when it has been
## within 1 cm of the lowest point it reaches in that step for 3 frames running; the step's slide is the floor travel of its
## worse ball while planted). The two rooms share one FreeBoxer, so a take that drags in both is the take's own data (and
## the gear it was played at); a take that only drags in the practice room is this worktree's step or pair code.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://scripts/freeplay/Practice2Slide.gd

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const K := preload("res://scripts/freeplay/FreeKeys.gd")
const PLANT_M := 0.01

const RUNS := [["fp_forward"], ["fp_left"], ["fp_quick", "fp_forward"], ["fp_quick", "fp_left"], ["fp_quick", "fp_right"]]


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	print("QUICK speed in this build: FreeBoxer.QUICK_SPEED = ", FreeBoxerConst())
	for room in ["practice", "free"]:
		await _room(room)
	quit()


func FreeBoxerConst() -> String:
	return str(load("res://scripts/freeplay/FreeBoxer.gd").get_script_constant_map().get("QUICK_SPEED", "?"))


func _room(room: String) -> void:
	if is_instance_valid(_fp):
		_fp.queue_free()
		await _frames(2)
	_fp = FreePlay.open(root, {"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "room": room})
	await _frames(25)
	var b = _fp.ring.boxer
	var mem := {}
	for run in RUNS:
		_stand()
		var rec: Array = []
		for k in run:
			Input.action_press(str(k))
		for i in 80:
			await process_frame
			rec.append({"kind": str(b.take.get("kind", "")), "take": b.take, "clip": str(b.take.get("clip", "")), "b": _balls(mem)})
		for k in run:
			Input.action_release(str(k))
		for i in 20:
			await process_frame
		var det: Array = []
		var i2 := 0
		while i2 < rec.size():
			if str(rec[i2]["kind"]) != "step":
				i2 += 1
				continue
			var j := i2
			while j < rec.size() and is_same(rec[j]["take"], rec[i2]["take"]):
				j += 1
			det.append("%s %.0fmm" % [str(rec[i2]["clip"]), _slide(rec.slice(i2, j)) * 1000.0])
			i2 = j
		print("SLIDE %-9s %-24s %s" % [room, ("+".join(run) if not run.is_empty() else "punch step in"), str(det)])


var _fp: Control


func _stand() -> void:
	var ring = _fp.ring
	var node: Node3D = ring.boxers[0]["node"]
	node.position = ring.mark.global_position + Vector3(0.0, 0.0, -1.30) if ring.get("mark") != null else node.position
	for b in [ring.boxer]:
		b.held = {}
		b.buffered = ""
		b._settle()
		b.wait()
	await _frames(20)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _balls(mem: Dictionary) -> Array:
	if not mem.has("ids"):
		var skel: Skeleton3D = _fp.ring.boxers[0]["skel"]
		var ids: Array = []
		for n in ["ball_l|LeftToes|LeftToeBase", "ball_r|RightToes|RightToeBase"]:
			var id := -1
			for s in n.split("|"):
				if skel.find_bone(s) >= 0:
					id = skel.find_bone(s)
					break
			ids.append(id)
		mem["ids"] = ids
	var skel2: Skeleton3D = _fp.ring.boxers[0]["skel"]
	var out: Array = []
	for i in mem["ids"]:
		out.append(skel2.global_transform * skel2.get_bone_global_pose(int(i)).origin)
	return out


## The worst planted-ball floor travel of one step's frames.
func _slide(r: Array) -> float:
	var worst := 0.0
	for k in 2:
		var low := INF
		for f in r:
			low = minf(low, (f["b"][k] as Vector3).y)
		var m := 0.0
		for f in range(3, r.size()):
			var down := true
			for q in [f - 3, f - 2, f - 1, f]:
				down = down and (r[q]["b"][k] as Vector3).y - low < PLANT_M
			if down:
				var d: Vector3 = r[f]["b"][k] - r[f - 1]["b"][k]
				m += Vector2(d.x, d.z).length()
		worst = maxf(worst, m)
	return worst
