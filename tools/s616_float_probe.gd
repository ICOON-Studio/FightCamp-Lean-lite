extends SceneTree
## S616 probe (his C608 on takedown_fence.png: "they are flying ?"): a double leg played on the real fight screen's 3D view, and
## every 0.2 s each man's lowest drawn bone, hips and spine height above the stage floor. Headless is enough (skeletons pose):
##   python ops/Tools/godot_slot.py run --who s616 -- <godot.exe> --headless --path . --audio-driver Dummy --fixed-fps 60 \
##     --script res://tools/s616_float_probe.gd

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const CARDS := [["double_leg", "STANDING", "OPEN_GUARD"], ["single_leg", "STANDING", "HALF_GUARD"]]

var vp: SubViewport
var u = null
var pc = null


func _initialize() -> void:
	vp = SubViewport.new()
	vp.size = Vector2i(640, 360)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _main() -> void:
	var f := FileAccess.open("user://s616_probe_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://s616_probe_settings.json"
	u.layout_path = "user://s616_probe_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = false
	vp.add_child(u)
	await _frames(5)
	u.start("fighter_kickboxer", "fighter_pressure_boxer", "612")
	var w0 := Time.get_ticks_msec()
	while (u.busy or u.q == null) and Time.get_ticks_msec() - w0 < 120000:
		await process_frame
	u.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	await _frames(30)
	pc = u.p3d
	if pc == null or pc.stage == null:
		print("FLOATPROBE FAIL no 3D view")
		quit(1)
		return
	var floor_y: float = (pc.stage.boxers[0]["node"] as Node3D).global_position.y
	print("FLOATPROBE floor_y=%.3f" % floor_y)
	for c in CARDS:
		var row: Dictionary = MDGround.steps_for(c[0], c[1], c[2], true, false)
		pc.ground.fire({"kind": "takedown", "card": c[0], "from": c[1], "to": c[2], "ids": row.get("ids", []), "k": 0, "dur": 3.0, "line": -1},
			{"ground": {"pos": c[2], "top": 0}})
		for s in 20:
			await _frames(12)
			var line := "FLOATPROBE %s t=%.1f" % [c[0], (s + 1) * 0.2]
			for i in 2:
				var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
				var lo := INF
				var lo_n := ""
				for b in sk.get_bone_count():
					var y: float = (sk.global_transform * sk.get_bone_global_pose(b).origin).y - floor_y
					if y < lo:
						lo = y
						lo_n = sk.get_bone_name(b)
				line += " | man%d low=%.2f(%s) hips=%.2f spine=%.2f head=%.2f" % [i, lo, lo_n,
					pc.ground.bone(i, "Hips").y - floor_y, _y(sk, "Spine1", floor_y), pc.ground.bone(i, "Head").y - floor_y]
			print(line)
		pc.ground.release()
		await _frames(90)
	print("FLOATPROBE DONE")
	quit(0)


func _y(sk: Skeleton3D, n: String, floor_y: float) -> float:
	var id := sk.find_bone(n)
	if id < 0:
		id = sk.find_bone("spine_02")
	if id < 0:
		return -9.0
	return (sk.global_transform * sk.get_bone_global_pose(id).origin).y - floor_y
