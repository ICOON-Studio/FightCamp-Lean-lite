extends SceneTree
## FIGHT3D2 (S611, TASK_FIGHT3D2 items 1 + 4, the VISUAL gate): Puncher's Chance's 3D fight on the real fight screen, windowed
## at 1920x1080 on the never-shown desktop (never on the owner's screens), one windowed Godot at a time, through godot_slot:
##   python ops/Tools/godot_slot.py run --who fight3d2 -- python tools/hidden_desktop.py run --timeout=1500 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight3d2_cams.gd -- <out_dir> [seeds=611,612]
## A bout plays itself at SPEED 1. The moments, each frozen (the screen's own pause) and shot:
##   long / mid / close   the pair SETTLED at the rules' range between exchanges (the rest PC3D now stands them at)
##   kick_lands           a landed kick on its contact          knockdown   the fall, live (no replay), 1.4 s after the count
## Each moment is shot by the game's broadcast camera (<name>.png, the whole screen) and by three mock-up cameras for his pick
## (scope phase 5, the S600 bar: low, close, 3/4, the men 55-80 % of the band's height): cam_<a|b|c>_<name>.png (the 3D band)
## and one sheet cams_sheet.png (rows = cameras, columns = moments). report.json: each shot's men (head, feet px, the share of
## the band they fill) and the hips apart (m).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const BAND_H := 640.0
## the three mock-ups: off side-on (deg, + = behind YOUR man), lens height (m), the men's share of the band, vertical fov (deg)
const CAMS := {
	"a": {"name": "A  low 3/4", "yaw": 35.0, "h": 1.15, "fill": 0.78, "fov": 36.0, "look_y": 1.0},
	"b": {"name": "B  low side-on, close", "yaw": 12.0, "h": 0.95, "fill": 0.80, "fov": 30.0, "look_y": 1.0},
	"c": {"name": "C  over your shoulder", "yaw": 45.0, "h": 1.45, "fill": 0.70, "fov": 42.0, "look_y": 1.0}}
const MOMENTS := ["long", "mid", "close", "kick_lands", "knockdown"]

var out := "docs/fight3d2"
var vp: SubViewport
var report := {}
var want := {}
var seeds: Array = ["611", "612", "613", "614", "615"]
var _hidden: Array = []   # corner posts out of one mock-up's picture
var band_shots := {}   # "<cam>_<moment>" -> Image (the band, for the sheet)


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("seeds="):
			seeds = Array(str(a).get_slice("=", 1).split(","))
		elif not str(a).contains("="):
			out = str(a)
	for m in MOMENTS:
		want[m] = ""
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _open():
	var f := FileAccess.open("user://fight3d2_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://fight3d2_settings.json"
	u.layout_path = "user://fight3d2_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = true
	vp.add_child(u)
	await process_frame
	return u


func _main() -> void:
	var g0 := Time.get_ticks_msec()
	for sd in seeds:
		if Time.get_ticks_msec() - g0 > 1200000 or not want.values().has(""):
			break
		await _bout(str(sd))
	_sheet()
	var f := FileAccess.open(out.path_join("report.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify({"seeds": seeds, "shots": report, "want": want, "cams": CAMS, "rest_m": CR.RANGE_REST_M}, " "))
	f.close()
	print("FIGHT3D2_CAMS DONE shots=%d want=%s" % [report.size(), JSON.stringify(want)])
	for c in vp.get_children():
		c.queue_free()
	for i in 10:
		await process_frame
	quit(0)


func _bout(sd: String) -> void:
	var u = await _open()
	if u.p3d == null:
		print("FIGHT3D2_CAMS FAIL no 3D view")
		quit(1)
		return
	u.start(FIGHTERS[0], FIGHTERS[1], sd)
	var t0 := Time.get_ticks_msec()
	var seen := 0
	var pending: Array = []
	var still_since := -1.0
	var last_gap := 0.0
	while Time.get_ticks_msec() - t0 < 420000:
		await process_frame
		if u.st != null and u.st.over != null and u.q == null and not u.busy:
			break
		var p3d = u.p3d
		if p3d == null or p3d.stage == null or p3d.stage.v2 == null:
			continue
		while seen < p3d.fired.size():
			var b: Dictionary = p3d.fired[seen]
			seen += 1
			var ct := float(b.get("ct", p3d.t))
			if str(b.kind) == "kick" and str(b.result) == "lands" and want.kick_lands == "":
				want.kick_lands = "pending"
				pending.append([ct, "kick_lands"])
			if str(b.kind) == "count" and want.knockdown == "":
				want.knockdown = "pending"
				pending.append([ct + 1.4, "knockdown"])
		var keep: Array = []
		for pn in pending:
			if p3d.t >= float(pn[0]):
				await _moment(u, str(pn[1]))
				want[str(pn[1])] = "done"
			else:
				keep.append(pn)
		pending = keep
		# the rest at the rules' range: standing, the pair's distance at that range's rest and still for 0.5 s
		var s = u.st
		if s == null or s.ground != null or s.kd != null or s.clinch:
			still_since = -1.0
			continue
		var rg := str(s.range).to_lower()
		var g: float = float(p3d.stage.v2.pair.gap())
		var at_rest := absf(g - CR.rest_for(str(s.range))) < 0.06 and absf(g - last_gap) < 0.004
		last_gap = g
		if not at_rest:
			still_since = -1.0
		elif still_since < 0.0:
			still_since = p3d.t
		elif p3d.t - still_since > 0.5 and want.get(rg, "x") == "":
			await _moment(u, rg)
			want[rg] = "done"
	print("FIGHT3D2_CAMS bout seed=%s seconds=%d want=%s" % [sd, (Time.get_ticks_msec() - t0) / 1000, JSON.stringify(want)])
	u.queue_free()
	await process_frame


## one moment: frozen (the screen's pause), the game's own camera, then the three mock-ups, then on again
func _moment(u, name: String) -> void:
	var p3d = u.p3d
	u.paused = true
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + ".png"))
	report[name] = {"game": _men(p3d, p3d.stage.camera), "range": str(u.st.range), "hips_apart": snappedf(_hips(p3d), 0.01), "t": snappedf(p3d.t, 0.01)}
	var game_cam: Camera3D = p3d.stage.camera
	for key in CAMS:
		_mock(p3d, CAMS[key])
		for i in 3:
			await process_frame
		await RenderingServer.frame_post_draw
		var img: Image = p3d._vp.get_texture().get_image()
		img.save_png(out.path_join("cam_%s_%s.png" % [key, name]))
		band_shots["%s_%s" % [key, name]] = img
		report[name]["cam_" + key] = _men(p3d, game_cam)
	for node in _hidden:
		node.visible = true
	_hidden.clear()
	p3d.stage.broadcast(true)
	print("MOMENT ", name, " ", JSON.stringify(report[name]))
	u.paused = false


## a mock-up lens: the pair's middle, off side-on by yaw (toward your man's back), its height, sized so the men fill the band.
## It is the game's own lens (RingCamera.film: its blur, its exposure), the ropes and posts in its way faded as the game fades them.
func _mock(p3d, c: Dictionary) -> void:
	var st: Node3D = p3d.stage
	var me: int = int(p3d.u.human)
	var a: Vector3 = (st.boxers[me]["node"] as Node3D).global_position
	var b: Vector3 = (st.boxers[1 - me]["node"] as Node3D).global_position
	var mid := (a + b) * 0.5
	var ax := Vector3(b.x - a.x, 0.0, b.z - a.z).normalized()
	var side := Vector3.UP.cross(ax)
	var game: Vector3 = (st.camera as Camera3D).global_position - mid
	if side.dot(Vector3(game.x, 0.0, game.z)) < 0.0:
		side = -side   # the game's side of the pair (the HUD's you-left / him-right stays)
	var yaw := deg_to_rad(float(c.yaw))
	var dir := (side * cos(yaw) - ax * sin(yaw)).normalized()
	var d := 1.9 / (2.0 * float(c.fill) * tan(deg_to_rad(float(c.fov)) * 0.5))
	var pos := Vector3(mid.x, float(c.h), mid.z) + dir * d
	st.camera.film(pos, Vector3(mid.x, float(c.look_y), mid.z), float(c.fov), 0.0)
	RopeFade.clear(pos, st._ring_side, a, b, 0.0)
	for n in st._ring_side:   # a corner post nearer the lens than the men, inside the view's width: out of this picture only
		var node := n as Node3D
		if node.has_meta("rope"):
			continue
		var to_post := Vector2(node.global_position.x - pos.x, node.global_position.z - pos.z)
		var to_mid := Vector2(mid.x - pos.x, mid.z - pos.z)
		var hide := to_post.length() < to_mid.length() and absf(to_post.angle_to(to_mid)) < deg_to_rad(float(c.fov) * 1.6)
		node.visible = not hide
		if hide:
			_hidden.append(node)


func _men(p3d, cam: Camera3D) -> Dictionary:
	var out_m: Array = []
	var top := 99999.0
	var bottom := -99999.0
	for i in 2:
		var head: Vector3 = p3d._bone(i, "Head")
		var crown := cam.unproject_position(head + Vector3.UP * 0.12)
		var feet := maxf(cam.unproject_position(p3d._bone(i, "LeftFoot")).y, cam.unproject_position(p3d._bone(i, "RightFoot")).y) + 6.0
		top = minf(top, crown.y)
		bottom = maxf(bottom, feet)
		out_m.append({"head": [roundi(crown.x), roundi(crown.y)], "feet_y": roundi(feet), "fill": snappedf((feet - crown.y) / BAND_H, 0.01)})
	return {"men": out_m, "in_band": top >= 0.0 and bottom <= BAND_H}


func _hips(p3d) -> float:
	var a: Vector3 = p3d._bone(0, "Hips")
	var b: Vector3 = p3d._bone(1, "Hips")
	return Vector2(a.x - b.x, a.z - b.z).length()


## one sheet: rows = the three mock-ups, columns = the moments (each the band at a quarter: 480 x 160)
func _sheet() -> void:
	var cols: Array = MOMENTS.filter(func(m): return want.get(m, "") == "done")
	if cols.is_empty():
		return
	var w := 480
	var h := 160
	var sheet := Image.create(w * cols.size(), (h + 4) * CAMS.size(), false, Image.FORMAT_RGB8)
	sheet.fill(Color(0.08, 0.08, 0.09))
	var r := 0
	for key in CAMS:
		for ci in cols.size():
			var img: Image = band_shots.get("%s_%s" % [key, cols[ci]])
			if img == null:
				continue
			var small: Image = img.duplicate()
			small.convert(Image.FORMAT_RGB8)
			small.resize(w, h, Image.INTERPOLATE_BILINEAR)
			sheet.blit_rect(small, Rect2i(0, 0, w, h), Vector2i(ci * w, r * (h + 4)))
		r += 1
	sheet.save_png(out.path_join("cams_sheet.png"))
