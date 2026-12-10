extends SceneTree
## CAGEWALK1 (S612): the pair on the fence, through the GAME's camera - the real fight screen (PunchersChance, 1920x1080, his
## camera B), stopped at the player's turn; the moments are played on its own 3D view (PC3D: the v2 player, PC3D.fire, the cage
## state handed to PC3D.cage as PC3D.sync does). Windowed on the never-shown desktop only, through godot_slot:
##   python ops/Tools/godot_slot.py run --who cagewalk1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --fixed-fps 60 --script res://tools/cagewalk1_stills.gd -- <out_dir> [film=0]
## Stills: red_main (the walk off, as main: a CAGE beat with the pair mid-canvas), cage_cut (the push under way), walk_half, on_fence,
## punch_on_fence (a cross landed on the man on the fence), back_middle (3 s after a Pivot Out), takedown_fence (a double leg from
## the fence, on the ground where they stood). Film: 12 s of one walk, 20 frames a second -> <out>/film/*.png (+ walk.mp4 by ffmpeg
## outside Godot). Each still's report: both men's head and feet (px) in the band, the man on the fence's hips from the wire (m).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")

var out := "docs/cagewalk1"
var film := true
var vp: SubViewport
var u = null
var pc = null
var report := {}
var punch: Dictionary = {}
const ON := 0      # the bout at this turn: YOU ARE ON THE CAGE (the HUD); he pushes
const PUSH := 1


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a) == "film=0":
			film = false
		elif not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out.path_join("film"))
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	punch = _a_punch()
	var f := FileAccess.open("user://cagewalk1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://cagewalk1_settings.json"
	u.layout_path = "user://cagewalk1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = false
	vp.add_child(u)
	await _frames(5)
	u.start(FIGHTERS[0], FIGHTERS[1], "612")
	var w0 := Time.get_ticks_msec()
	while (u.busy or u.q == null) and Time.get_ticks_msec() - w0 < 120000:
		await process_frame
	u.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	await _frames(30)
	pc = u.p3d
	if pc == null or pc.stage == null or pc.stage.v2 == null:
		print("CAGEWALK1_STILLS FAIL no 3D view")
		quit(1)
		return
	CR.rest_m = CR.rest_for("MID")
	# 1. red first: main's pair - the rules say he is on the fence, the walk is off
	Cage.off = true
	await _middle()
	pc.cage.set_on(ON)
	await _frames(180)
	await _shot("red_main")
	Cage.off = false
	pc.cage.set_on(-1)
	# 2. a Cage Cut: your step in is the push, the CAGE line walks him back
	await _middle()
	_queue([_step(PUSH, "step_in", 0.05)], 3.0)
	await _frames(12)
	pc.cage.set_on(ON)
	await _frames(30)
	await _shot("cage_cut")
	await _frames(24)
	await _shot("walk_half")
	await _frames(150)
	await _shot("on_fence")
	# 3. a cross landed on the man on the fence
	var pb: Dictionary = punch.merged({"t": pc.t + 0.3, "k": PUSH, "who": "ab"[PUSH], "result": "lands", "line": 0}, true)
	_queue([pb], 2.5)
	var ct: float = pc.fire(pb)
	while pc.t < ct + 0.04:
		await process_frame
	await _shot("punch_on_fence")
	await _frames(90)
	# 4. Pivot Out: he steps off, the pressure is 0, the pair walks back to the middle
	pc.cage.set_on(-1)
	_queue([_step(ON, "step_out", 0.05)], 4.0)
	await _frames(int(3.2 * 60))
	await _shot("back_middle")
	# 5. a takedown from the fence: walked there again, then a double leg lands where they stand
	pc.cage.set_on(ON)
	_queue([], 5.0)
	await _frames(int(3.5 * 60))
	await _shot("before_takedown")
	pc.cage.set_on(-1)   # the ground clears the pressure
	var row: Dictionary = MDGround.steps_for("double_leg", "STANDING", "OPEN_GUARD", true, false)
	pc.ground.fire({"kind": "takedown", "card": "double_leg", "from": "STANDING", "to": "OPEN_GUARD", "ids": row.ids, "k": 0, "dur": 3.0, "line": -1},
		{"ground": {"pos": "OPEN_GUARD", "top": 0}})
	await _frames(int(1.4 * 60))
	await _shot("takedown_fence_mid")
	await _frames(int(1.8 * 60))
	await _shot("takedown_fence")
	pc.ground.release()
	await _frames(60)
	if film:
		await _film()
	var fo := FileAccess.open(out.path_join("cagewalk1_report.json"), FileAccess.WRITE)
	fo.store_string(JSON.stringify(report, "  "))
	fo.close()
	print("CAGEWALK1_STILLS DONE ", report.size())
	u.queue_free()
	await _frames(10)
	quit(0)


## 12 s of one walk from the middle with a cross landed on the way: 20 frames a second
func _film() -> void:
	await _middle()
	var b2: Dictionary = punch.merged({"t": pc.t + 1.6, "k": PUSH, "who": "ab"[PUSH], "result": "lands", "line": 0}, true)
	_queue([_step(PUSH, "step_in", 0.05), b2, punch.merged({"t": pc.t + 5.0, "k": ON, "who": "ab"[ON], "result": "misses", "line": 0}, true)], 12.0)
	var n := 0
	for fr in 12 * 60:
		if fr == 12:
			pc.cage.set_on(ON)
		if fr == int(1.6 * 60) - 1:
			pc.fire(b2)
		if fr == 8 * 60:
			pc.cage.set_on(-1)
		await process_frame
		if fr % 3 == 0:
			await RenderingServer.frame_post_draw
			vp.get_texture().get_image().save_png(out.path_join("film/f_%04d.png" % n))
			n += 1
	print("FILM frames ", n)


## the pair back in the middle at the MID rest (placed: between moments, not shown)
func _middle() -> void:
	var v2 = pc.stage.v2
	pc.cage.set_on(-1)
	pc.cage.back = false
	v2.pair.walk_to(Vector3.ZERO)
	v2.pair.pin = false
	var ax := Vector3.RIGHT
	for i in 2:
		v2._home[i] = ax * (-0.5 if i == 0 else 0.5) * CR.rest_m
	_queue([], 2.0)
	await _frames(60)


func _queue(beats: Array, secs: float) -> void:
	pc.stage.v2.queue(beats.filter(func(b): return str(b.kind) in ["punch", "step"]), pc.t, pc.t + secs)
	for b in beats:
		if str(b.kind) == "step":
			pc.fire(b)


func _step(k: int, move: String, dt: float) -> Dictionary:
	return MDBeatList._beat(pc.t + dt, k, move, "step", 0, 1)


## a cross beat as the beat list makes them (from a fixture bout)
func _a_punch() -> Dictionary:
	var idx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/v19t21.json"))
	for part in idx.parts:
		var fx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/" + str(part)))
		for b in fx.bouts:
			for x in MDBeatList.build(b.log, 0, -1, ["A", "B"]).beats:
				if str(x.kind) == "punch" and str(x.move) == "cross" and str(x.result) == "lands" and not bool(x.big):
					return x
	return {"kind": "punch", "move": "cross", "result": "lands", "def": "", "big": false, "zone": "HEAD", "card": "cross"}


## the fence parts drawn solid (side id / post place) - the faded ones are left out
func _solid() -> Array:
	var outl: Array = []
	for n in pc.stage._ring_side:
		var m := n as MeshInstance3D
		if (m.material_override as StandardMaterial3D).albedo_color.a < 0.5:
			continue
		if m.has_meta("cage") and not outl.has("side %d" % int(m.get_meta("cage"))):
			outl.append("side %d" % int(m.get_meta("cage")))
		elif m.has_meta("cage_post"):
			outl.append("post " + str(Vector2(m.global_position.x, m.global_position.z).snapped(Vector2(0.01, 0.01))))
	return outl


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + ".png"))
	var men: Array = []
	var band_y: float = pc.global_position.y
	for i in 2:
		var m: Dictionary = pc.man(i)
		men.append({"head": [roundi(m.head.x), roundi(m.head.y + band_y)], "feet_y": roundi(maxf(m.fl.y, m.fr.y) + band_y),
			"in_band": m.head.y >= 0.0 and maxf(m.fl.y, m.fr.y) <= 640.0 and m.head.x >= 0.0 and m.head.x <= 1920.0})
	var hips: Vector3 = pc.ground.bone(ON, "Hips")
	var mid: Vector3 = (pc.ground.bone(0, "Hips") + hips) * 0.5
	report[name] = {"men": men, "on_fence_hips_m": snappedf(Cage.fence_room(hips), 0.01), "pair_mid_m": snappedf(Vector2(mid.x, mid.z).length(), 0.01),
		"cage_on": pc.cage.on, "walk_steps": pc.stage.v2.pair.walk_steps, "lens": str(pc.stage.camera.global_position.snapped(Vector3.ONE * 0.01)),
		"men_at": [str(pc.stage.boxers[0]["pos"].snapped(Vector3.ONE * 0.01)), str(pc.stage.boxers[1]["pos"].snapped(Vector3.ONE * 0.01))], "solid": _solid()}
	print("STILL ", name, " ", JSON.stringify(report[name]))
