extends SceneTree
## WALK6 round 2 (S600): THE LOAD BEFORE THE FIRST BALL LEAVES, from the wait, in the game. The dense critics (docs/walk6/
## critic_dense_*.r2.md) saw the lead foot leave with no shift from the stand; the take alone shifts the hips 3 cm first
## (walk_stop ALONE). This plays the wait for a different time each try (its phase), presses one step to his left (lead foot
## first) or right (rear first), and prints, at the frame the first ball is 8 mm up, how far the head / chest / hips have moved
## toward the foot that stays since the key went down (cm), and the frames between. Runs: game, nojs (JoinSmoother off).
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk6_load.gd
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")

var r
var ids := {}


func _initialize() -> void:
	await process_frame
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	r.use_set(s)
	var names := {"lb": "ball_l|LeftToes", "rb": "ball_r|RightToes", "hips": "pelvis|Hips", "chest": "spine_05|UpperChest", "head": "head|Head"}
	for k in names: ids[k] = r._bone(names[k])
	for run in ["game", "nojs"]:
		for c in r.skel.get_children():
			if c is SkeletonModifier3D and str(c.name) == "JoinSmoother": (c as SkeletonModifier3D).active = run != "nojs"
		var sums := {}
		for key in ["fp_left", "fp_right"]:
			var rows: Array = []
			for ph in [0, 5, 10, 15, 20, 25]:
				rows.append(await _try(key, ph))
			print("LOAD %s %s %s" % [run, key, JSON.stringify(rows)])
	quit(0)


func _p(k: String) -> Vector3:
	return r.skel.global_transform * r.skel.get_bone_global_pose(ids[k]).origin


func _try(key: String, ph: int) -> Dictionary:
	await r._settle(self)
	r.recording = false
	r.place(Vector3.ZERO)
	r.boxer.wait()
	for i in 30 + ph: await process_frame
	var first := "l" if key == "fp_left" else "r"
	var stay := "r" if first == "l" else "l"
	var b0 := {}
	for k in ["hips", "chest", "head"]: b0[k] = _p(k)
	var low := _p(first + "b").y
	var ax := _p(stay + "b") - _p(first + "b")
	ax.y = 0.0
	ax = ax.normalized()
	r.boxer.hold(key, true)
	var out := {"ph": ph}
	for f in 40:
		await process_frame
		if f == 2: r.boxer.hold(key, false)
		if _p(first + "b").y - low > 0.008:
			out["frames"] = f + 1
			for k in ["hips", "chest", "head"]:
				out[k] = snappedf((_p(k) - b0[k]).dot(ax) * 100.0, 0.01)
			break
	for i in 30: await process_frame
	return out
