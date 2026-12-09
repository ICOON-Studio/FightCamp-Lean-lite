extends SceneTree
## KD20 (S609): the Puncher's Chance screen's stills of TEST 2.0 (v19kd = LIVE 1.9 + knockdowns worth more), windowed at 1920x1080 on
## the hidden desktop (COMEBACK2's PCStillsK2.gd on v19kd + the pick screen):
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://docs/kd20/stills_k20.gd -- docs/kd20
## pick_v19kd_godot.png: the pick screen on TEST 2.0 (the RULES row); knockdown_banner_v19kd_godot.png: you the BJJ man v the Boxer, your
## first turn after you were knocked down (the third place shut) with the count's banner up. Writes stills_k20_godot.json (BOUNDS).

const BASE := preload("res://scripts/ui/mmaduel/PCStills.gd")
const KDC := preload("res://scripts/ui/mmaduel/PCKdCost.gd")

var out := "docs/kd20"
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


func _bounds(u) -> Array:
	var bad: Array = []
	for id in u.holders:
		var h: Control = u.holders[id]
		if h.visible:
			var r := Rect2(h.position, h.size * h.scale)
			if r.end.x > 1921 or r.end.y > 1081:
				bad.append(id)
	return bad


func _main() -> void:
	var p = await _open("v19kd")
	for i in 20:
		await process_frame
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join("pick_v19kd_godot.png"))
	var b20 = p.pick_ov.find_child("rules_v19kd", true, false) if p.pick_ov != null else null
	report.pick_button = b20.text if b20 is Button else "none"
	report.rules_key = p.rules_key
	var pb: Array = []
	if p.pick_ov != null:
		for c in p.pick_ov.find_children("*", "Control", true, false):
			var gr: Rect2 = c.get_global_rect()
			if c.is_visible_in_tree() and gr.size.x > 0 and (gr.end.x > 1921 or gr.end.y > 1081):
				pb.append(str(c.name))
	report.pick_bad = pb
	p.queue_free()
	for seed in range(800, 860):
		var u = await _open("v19kd")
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
		vp.get_texture().get_image().save_png(out.path_join("knockdown_banner_v19kd_godot.png"))
		report.bad = _bounds(u)
		report.rules = u.rules_key
		u.queue_free()
		break
	var f := FileAccess.open(out.path_join("stills_k20_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", JSON.stringify(report))
	quit(0)
