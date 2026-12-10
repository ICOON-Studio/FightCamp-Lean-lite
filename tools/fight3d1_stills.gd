extends SceneTree
## FIGHT3D1 (S611): the game-camera stills and the film of Puncher's Chance's fight in our 3D ring, windowed at 1920x1080 on
## the never-shown desktop (never on the owner's screens), one windowed Godot at a time, through godot_slot:
##   python ops/Tools/godot_slot.py run --who fight3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight3d1_stills.gd -- <out_dir> [seed=..] [film=20]
## A bout plays itself (the human seat's own LOOKAHEAD, the screen's auto) at SPEED 1 on the real fight screen; the stills are
## taken as the moments come: standing at LONG / MID / CLOSE (the rules' range), a landed head hit, a blocked kick, a
## knockdown; then a fresh bout stops at his turn and the mouse sits on his head (the hover tint). The first <film> seconds of
## play are saved as frames (960x540 jpg) for the film. Each still's report: both men's projected head and feet (px) - in the
## frame, head to feet. Writes <out>/report.json.

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FIGHTERS := ["fighter_kickboxer", "fighter_pressure_boxer"]

var out := "docs/fight3d1"
var frames_dir := ""
var vp: SubViewport
var report := {}
var want := {"long": "", "mid": "", "close": "", "head_hit": "", "kick_blocked": "", "knockdown": ""}
var seed := "611"
var seeds: Array = []
var only := ""
var film_s := 20.0
var move := ""   # move=md_low_kick: also shoot YOUR man's first kick of that take on its contact (still "kick_move")
var res := ""
var late := 0.0  # late=0.07: the kick_move / head_hit stills this much after the contact (the hit effect open)


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("seed="):
			seed = str(a).get_slice("=", 1)
		elif str(a).begins_with("seeds="):
			seeds = Array(str(a).get_slice("=", 1).split(","))
		elif str(a).begins_with("only="):
			only = str(a).get_slice("=", 1)
		elif str(a).begins_with("move="):
			move = str(a).get_slice("=", 1)
			want["kick_move"] = ""
		elif str(a).begins_with("res="):   # res=lands: the kick_move still only on a kick with that result
			res = str(a).get_slice("=", 1)
		elif str(a).begins_with("late="):
			late = float(str(a).get_slice("=", 1))
		elif str(a).begins_with("film="):
			film_s = float(str(a).get_slice("=", 1))
		elif not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	frames_dir = OS.get_user_data_dir().path_join("fight3d1_frames")
	DirAccess.make_dir_recursive_absolute(frames_dir)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.transparent_bg = false
	root.add_child(vp)
	_main()


func _open(auto: bool):
	var f := FileAccess.open("user://fight3d1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://fight3d1_settings.json"
	u.layout_path = "user://fight3d1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = auto
	vp.add_child(u)
	await process_frame
	return u


func _main() -> void:
	if only != "":
		for k in want.keys():
			if not k in only.split(","):
				want.erase(k)
		film_s = 0.0
	if seeds.is_empty():
		seeds = [seed]
	var g0 := Time.get_ticks_msec()
	for sd in seeds:
		if Time.get_ticks_msec() - g0 > 780000 or not (want.values().has("") or want.values().has("pending")):
			break
		seed = str(sd)
		await _bout()
	if only == "" or only.contains("hover_head"):
		await _hover()
	var f := FileAccess.open(out.path_join("report%s.json" % ("" if only == "" else "_" + only.replace(",", "_"))), FileAccess.WRITE)
	f.store_string(JSON.stringify({"seeds": seeds, "shots": report, "want": want, "film_frames": film_n, "frames_dir": frames_dir}, " "))
	f.close()
	print("FIGHT3D1_STILLS DONE shots=%d want=%s frames=%s" % [report.size(), JSON.stringify(want), frames_dir])
	for c in vp.get_children():
		c.queue_free()
	for i in 10:
		await process_frame
	quit(0)


var film_n := 0


func _bout() -> void:
	var u = await _open(true)
	if u.p3d == null:
		print("FIGHT3D1_STILLS FAIL no 3D view (headless or the switch is off)")
		quit(1)
		return
	u.start(FIGHTERS[0], FIGHTERS[1], seed)
	var t0 := Time.get_ticks_msec()
	var seen := 0
	var film_on := false
	var film_t0 := 0
	var pending: Array = []   # [when on the 3D clock, name]
	while Time.get_ticks_msec() - t0 < 400000:
		await process_frame
		if u.st != null and u.st.over != null and u.q == null and not u.busy:
			break
		var p3d = u.p3d
		if p3d == null or p3d.stage == null:
			continue
		while seen < p3d.fired.size():
			var b: Dictionary = p3d.fired[seen]
			seen += 1
			if not film_on and film_n == 0 and film_s > 0.0 and str(b.kind) in ["punch", "kick", "step"]:
				film_on = true
				film_t0 = Time.get_ticks_msec()
			var ct := float(b.get("ct", p3d.t))
			var rg := str(u.st.range).to_lower() if u.st != null else ""
			if str(b.kind) in ["punch", "kick"] and want.has(rg) and want[rg] == "":
				want[rg] = "pending"
				pending.append([ct - 0.05, rg])
			if str(b.kind) == "punch" and str(b.result) == "lands" and str(b.get("zone", "HEAD")) == "HEAD" and str(b.get("card", "")) != "counter" and want.has("head_hit") and want.head_hit == "":
				want.head_hit = "pending"
				pending.append([ct + maxf(0.04, late), "head_hit"])
			if str(b.kind) == "kick" and str(b.result) == "blocked" and want.has("kick_blocked") and want.kick_blocked == "":
				want.kick_blocked = "pending"
				pending.append([ct, "kick_blocked"])
			if move != "" and str(b.kind) == "kick" and str(b.get("move", "")) == move and int(b.get("k", 0)) == 0 and (res == "" or str(b.result) == res) and want.get("kick_move", "x") == "":
				want.kick_move = "pending"
				pending.append([ct + late, "kick_move"])
			if str(b.kind) == "count" and want.has("knockdown") and want.knockdown == "":
				want.knockdown = "pending"
				pending.append([ct + 1.4, "knockdown"])
		var keep: Array = []
		for pn in pending:
			if p3d.t >= float(pn[0]):
				if u.showl.get_child_count() > 0 and str(pn[1]) == "head_hit":   # a banner of the show over the men: the next one
					want.head_hit = ""
					continue
				await _shot(u, str(pn[1]))
				want[str(pn[1])] = "done"
			else:
				keep.append(pn)
		pending = keep
		if film_on:
			if Time.get_ticks_msec() - film_t0 > film_s * 1000.0:
				film_on = false
			elif Time.get_ticks_msec() - film_t0 >= film_n * 100:
				var img: Image = vp.get_texture().get_image()
				img.resize(960, 540, Image.INTERPOLATE_BILINEAR)
				img.save_jpg(frames_dir.path_join("f_%04d.jpg" % film_n), 0.85)
				film_n += 1
		if not want.values().has("") and not want.values().has("pending") and not film_on and (film_n > 0 or film_s <= 0.0):
			break
	print("FIGHT3D1_STILLS bout seed=%s seconds=%d beats=%d film_frames=%d over=%s" % [seed, (Time.get_ticks_msec() - t0) / 1000, u.p3d.fired.size(), film_n, str(u.st.over != null)])
	u.queue_free()
	await process_frame


## the hover on his head, at his turn
func _hover() -> void:
	var h = await _open(false)
	h.start(FIGHTERS[0], FIGHTERS[1], seed)
	var w0 := Time.get_ticks_msec()
	while (h.busy or h.q == null) and Time.get_ticks_msec() - w0 < 120000:   # the opening and the first beats play out first
		await process_frame
	h.step_until(func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null)
	for i in 30:
		await process_frame
	h.p3d._project()
	var hd: Array = h.p3d.shapes.get("head", [])
	if not hd.is_empty():
		var mv := InputEventMouseMotion.new()
		mv.position = hd[0][1]
		h.p3d._gui_input(mv)
	await _shot(h, "hover_head")
	report["hover_head"]["hover"] = h.p3d.hover
	report["hover_head"]["head_target"] = h.p3d.target_at(hd[0][1]) if not hd.is_empty() else ""
	h.queue_free()
	await process_frame


func _shot(u, name: String) -> void:
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.save_png(out.path_join(name + ".png"))
	var men: Array = []
	var p3d = u.p3d
	for i in 2:
		var m: Dictionary = p3d.man(i)
		men.append({"head": [roundi(m.head.x), roundi(m.head.y)], "feet_y": roundi(maxf(m.fl.y, m.fr.y)), "ppm": snappedf(m.ppm, 0.1)})
	var inside: bool = true
	for m in men:
		if m.head[1] < 0 or m.feet_y > 640 or m.head[0] < 0 or m.head[0] > 1920:
			inside = false
	report[name] = {"men": men, "in_band": inside, "range": str(u.st.range) if u.st != null else "", "t": snappedf(p3d.t, 0.01)}
	print("STILL ", name, " ", JSON.stringify(report[name]))
