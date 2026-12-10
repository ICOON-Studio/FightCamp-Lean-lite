extends SceneTree
## CAGE3D1 (S611): the cage's own stills and the feet-to-floor ruler, windowed 1920x1080 on the never-shown desktop:
##   python ops/Tools/godot_slot.py run --who cage3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/cage3d1_stills.gd -- <out_dir> [seconds=40]
## 1. The real fight screen (PunchersChance, auto) plays <seconds> of a bout: every 0.25 s each man's two feet are read AS
##    DRAWN - the lowest point of the skinned foot and boot vertices (CPU skinning of the meshes' own bone weights), metres
##    over the canvas (y = 0). Frames where a man is down, on the ground or in a fall are not counted (a body on the canvas).
## 2. A fresh bout stopped at his turn, the pair walked over to the fence (one man's back on it): fence.png, through his
##    camera B. 3. The boxing ring (FightStage's default arena) with the same two men, camera B: ring3.png.
## Writes <out>/cage3d1_report.json; prints FEET lines.

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]
const Stage := preload("res://scripts/fight3d/FightStage.gd")
const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const PC3DCam := preload("res://scripts/ui/mmaduel/PC3DCam.gd")

var out := "docs/cage3d1"
var seconds := 40.0
var vp: SubViewport
var report := {"feet": {}, "shots": {}}
var _feet_cache := {}


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("seconds="):
			seconds = float(str(a).get_slice("=", 1))
		elif not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _open(auto: bool):
	var f := FileAccess.open("user://cage3d1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://cage3d1_settings.json"
	u.layout_path = "user://cage3d1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = auto
	vp.add_child(u)
	await process_frame
	return u


func _main() -> void:
	await _feet_run()
	await _fence()
	await _ring()
	var f := FileAccess.open(out.path_join("cage3d1_report.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("CAGE3D1_STILLS DONE ", JSON.stringify(report.shots))
	for c in vp.get_children():
		c.queue_free()
	for i in 10:
		await process_frame
	quit(0)


## 1. the feet as drawn over <seconds> of a played bout
func _feet_run() -> void:
	var u = await _open(true)
	if u.p3d == null:
		print("CAGE3D1_STILLS FAIL no 3D view")
		quit(1)
		return
	u.start(FIGHTERS[0], FIGHTERS[1], "611")
	var t0 := Time.get_ticks_msec()
	var next := 0
	var rows: Array = [[], []]   # per man: the lower foot's lowest point, m
	var feet_all: Array = [[], []]
	while Time.get_ticks_msec() - t0 < seconds * 1000.0:
		await process_frame
		var p3d = u.p3d
		if p3d == null or p3d.stage == null or p3d.stage.boxers.size() < 2:
			continue
		if Time.get_ticks_msec() - t0 < next:
			continue
		next += 250
		if u.st == null or u.st.ground != null or u.st.kd != null:
			continue
		for i in 2:
			var bx: Dictionary = p3d.stage.boxers[i]
			var clip := str((bx["ap"] as AnimationPlayer).current_animation)
			if clip.contains("fall") or clip.contains("knockout") or clip.contains("countdown"):
				continue
			var lo: Array = _soles(bx)
			if lo.is_empty():
				continue
			rows[i].append(minf(lo[0], lo[1]))
			feet_all[i].append(lo)
	for i in 2:
		var r: Array = rows[i]
		r.sort()
		var n := r.size()
		var on := r.filter(func(v): return v >= -0.005 and v <= 0.03).size()
		var row := {"frames": n, "min_cm": snappedf(r[0] * 100.0, 0.1) if n else 0.0, "median_cm": snappedf(r[n / 2] * 100.0, 0.1) if n else 0.0,
			"max_cm": snappedf(r[-1] * 100.0, 0.1) if n else 0.0, "share_0_3cm": snappedf(float(on) / maxf(1.0, n), 0.01)}
		report.feet["man%d" % i] = row
		print("FEET man%d %s" % [i, JSON.stringify(row)])
	await _shot("feet_run_end", u)
	u.queue_free()
	await process_frame


## The two feet's lowest drawn points over the canvas (m): [left, right]; [] when the meshes carry no skin.
func _soles(bx: Dictionary) -> Array:
	var skel: Skeleton3D = bx["skel"]
	var key := skel.get_instance_id()
	if not _feet_cache.has(key):
		_feet_cache[key] = _foot_verts(bx["node"], skel)
	var lo := [INF, INF]
	for row in _feet_cache[key]:
		var mi: MeshInstance3D = row[0]
		var skin: Skin = mi.skin
		var mats := {}
		for v in row[1]:   # [pos, side, [[bind, w], ...]]
			var p := Vector3.ZERO
			for bw in v[2]:
				var bi: int = bw[0]
				if not mats.has(bi):
					var bone := skin.get_bind_bone(bi)
					if bone < 0:
						bone = skel.find_bone(skin.get_bind_name(bi))
					mats[bi] = skel.global_transform * skel.get_bone_global_pose(bone) * skin.get_bind_pose(bi)
				p += (mats[bi] as Transform3D) * (v[0] as Vector3) * float(bw[1])
			lo[v[1]] = minf(lo[v[1]], p.y)
	if lo[0] == INF or lo[1] == INF:
		return []
	return lo


## Every skinned vertex whose heaviest bone is a foot, toe or ball bone: [mesh, [[pos, 0 left / 1 right, [[bind, w]..]]..]].
func _foot_verts(node: Node, skel: Skeleton3D) -> Array:
	var out_rows: Array = []
	for mi in node.find_children("*", "MeshInstance3D", true, false):
		var m := mi as MeshInstance3D
		if m.skin == null or m.mesh == null or not m.visible:
			continue
		var verts: Array = []
		for s in m.mesh.get_surface_count():
			var arr := m.mesh.surface_get_arrays(s)
			var pos: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
			if arr[Mesh.ARRAY_BONES] == null or arr[Mesh.ARRAY_WEIGHTS] == null:
				continue
			var bones: PackedInt32Array = arr[Mesh.ARRAY_BONES]
			var wts: PackedFloat32Array = arr[Mesh.ARRAY_WEIGHTS]
			var per := bones.size() / maxi(1, pos.size())
			for k in pos.size():
				var best := -1
				var bw := 0.0
				var binds: Array = []
				for j in per:
					var w := wts[k * per + j]
					if w <= 0.0:
						continue
					binds.append([bones[k * per + j], w])
					if w > bw:
						bw = w
						best = bones[k * per + j]
				if best < 0:
					continue
				var bone := m.skin.get_bind_bone(best)
				var nm := skel.get_bone_name(bone) if bone >= 0 else str(m.skin.get_bind_name(best))
				var l := nm.to_lower()
				if not (l.contains("foot") or l.contains("toe") or l.contains("ball")):
					continue
				var side := 0 if (l.begins_with("left") or l.ends_with("_l")) else 1
				verts.append([pos[k], side, binds])
		if not verts.is_empty():
			out_rows.append([m, verts])
	return out_rows


## 2. the pair walked to the fence at his turn
func _fence() -> void:
	var u = await _open(false)
	u.start(FIGHTERS[0], FIGHTERS[1], "611")
	var w0 := Time.get_ticks_msec()
	while (u.busy or u.q == null) and Time.get_ticks_msec() - w0 < 120000:
		await process_frame
	u.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	for i in 20:
		await process_frame
	var st = u.p3d.stage
	var a: Vector3 = st.boxers[0]["pos"]
	var b: Vector3 = st.boxers[1]["pos"]
	var ax := (b - a).normalized()
	# him (b) backed onto the fence on his side of the pair's line: his hips 0.37 m in from the flat (his back on the wire)
	var by := ax * (2.75 - 0.37 - b.dot(ax))
	by.y = 0.0
	if st.v2 != null:
		for i in 2:
			st.v2._home[i] = (st.v2._home[i] as Vector3) + by
	for i in 2:
		st.boxers[i]["pos"] = (st.boxers[i]["pos"] as Vector3) + by
		(st.boxers[i]["node"] as Node3D).position += by
	for i in 45:
		await process_frame
	await _shot("fence", u)
	u.queue_free()
	await process_frame


## 3. the boxing ring (the default arena) with the same two men, through camera B
func _ring() -> void:
	var holder := Node3D.new()
	vp.add_child(holder)
	var st = Stage.new()
	holder.add_child(st)
	st.setup({"glb": PC3D.BODIES[0], "corner": "blue"}, {"glb": PC3D.BODIES[1], "corner": "red"})
	for i in 40:
		await process_frame
		PC3DCam.place(st, 0, 1.0 / 60.0)
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.save_png(out.path_join("ring3.png"))
	report.shots["ring3"] = {"feet_cm": _soles(st.boxers[0]).map(func(v): return snappedf(v * 100.0, 0.1)) + _soles(st.boxers[1]).map(func(v): return snappedf(v * 100.0, 0.1))}
	print("STILL ring3 ", JSON.stringify(report.shots["ring3"]))
	holder.queue_free()
	await process_frame


func _shot(name: String, u) -> void:
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.save_png(out.path_join(name + ".png"))
	var st = u.p3d.stage
	var feet: Array = []
	for i in 2:
		feet.append(_soles(st.boxers[i]).map(func(v): return snappedf(v * 100.0, 0.1)))
	report.shots[name] = {"feet_cm": feet, "pos": [str(st.boxers[0]["pos"]), str(st.boxers[1]["pos"])]}
	print("STILL ", name, " ", JSON.stringify(report.shots[name]))
