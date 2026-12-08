extends SceneTree
## COMEBACK2 (S608): the Puncher's Chance screen's still of TEST 1.5kd (knockdowns worth more), windowed at 1920x1080 on the hidden desktop:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsK2.gd -- docs/comeback2
## The same moment as docs/comeback2/shots_k2.py on the page: TEST 1.5kd, you the BJJ man v the Boxer, the human seat's own LOOKAHEAD
## answering until your first turn after you were knocked down: the third place shut, the count's banner up (the KD_COST line,
## replayed with the screen's own fx_ribbon and PCKdCost words). Writes knockdown_banner_godot.png and stills_k2_godot.json.

const BASE := preload("res://scripts/ui/mmaduel/PCStills.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")

var out := "docs/comeback2"
var report := {}
var vp: SubViewport


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 0:
		out = ua[0]
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	vp.transparent_bg = false
	root.add_child(vp)
	_main()


func _open(rules: String):
	var f := FileAccess.open("user://pc_stills_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true}))
	f.close()
	if FileAccess.file_exists("user://pc_stills_layout.json"):
		DirAccess.remove_absolute(ProjectSettings.globalize_path("user://pc_stills_layout.json"))
	var u = load(BASE.SCENE).instantiate()
	u.instant = true
	u.settings_path = "user://pc_stills_settings.json"
	u.layout_path = "user://pc_stills_layout.json"
	u.start_rules = rules
	u.show_help_first = false
	vp.add_child(u)
	await process_frame
	return u


static func _down(q) -> bool:
	return q != null and q.t == "commit" and q.st.f[q.pi].has("kd2") and int(q.st.f[q.pi].kd2.cap) > 0


func _main() -> void:
	for seed in range(800, 860):
		var u = await _open("v15kd")
		u.start("fighter_bjj_technician", "fighter_pressure_boxer", str(seed))
		u.step_until(func(q): return _down(q))
		if not _down(u.q):
			u.queue_free()
			continue
		print("FOUND seed ", seed)
		report.seed = seed
		var ev = null
		for e in u.st.log:
			if e.t == "KD_COST":
				ev = e
		report.kd_cost = ev
		var kc: Dictionary = KDC.cost_line(ev, u.human)
		report.banner = kc
		u.fx_ribbon(kc.title, "drop", 1 if ev.p == u.human else 0, kc.line, 600000)
		for i in 20:
			await process_frame
		await RenderingServer.frame_post_draw
		vp.get_texture().get_image().save_png(out.path_join("knockdown_banner_godot.png"))
		var bad: Array = []
		for id in u.holders:
			var h: Control = u.holders[id]
			if h.visible:
				var r := Rect2(h.position, h.size * h.scale)
				if r.end.x > 1921 or r.end.y > 1081:
					bad.append(id)
		report.bad = bad
		u.queue_free()
		break
	var f := FileAccess.open(out.path_join("stills_k2_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", JSON.stringify(report))
	quit(0)
