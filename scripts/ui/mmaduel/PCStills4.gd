extends SceneTree
## MMAPORT4 (S607): the stills of the page's later versions in the game, windowed at 1920x1080 on the hidden desktop (never on the
## owner's screens):  python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##   --script res://scripts/ui/mmaduel/PCStills4.gd -- docs/mmaport4 [names]
## The same moments docs/mmaport4/shots_web4.py takes on the page (the same fighters and bout numbers): the intro, the menu, the
## settings, the pause, a punch landing on the rendered men, the ground from above, the tale of the tape, a round card, a crit, a
## knockdown, the four finishes, the Gauntlet's pick and reward. Writes <n>_<what>_godot.png.

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const SHOW := preload("res://scripts/ui/mmaduel/PCShow.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const D := preload("res://scripts/ui/mmaduel/PCDecor.gd")

var out := "docs/mmaport4"
var only: Array = []
var vp: SubViewport


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 0:
		out = ua[0]
	for i in range(1, ua.size()):
		only.append(ua[i])
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func want(n: String) -> bool:
	return only.is_empty() or only.has(n)


func _open():
	for p in ["user://pc_stills4_settings.json", "user://pc_stills4_layout.json"]:
		if FileAccess.file_exists(p):
			DirAccess.remove_absolute(ProjectSettings.globalize_path(p))
	var f := FileAccess.open("user://pc_stills4_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://pc_stills4_settings.json"
	u.layout_path = "user://pc_stills4_layout.json"
	u.show_help_first = false
	u.show_front = false
	vp.add_child(u)
	await process_frame
	return u


func _wait(s: float) -> void:
	var t0: int = Time.get_ticks_msec()
	while Time.get_ticks_msec() - t0 < s * 1000.0:
		await process_frame


func _shot(name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + "_godot.png"))
	print("STILL ", name)


## the human seat's own LOOKAHEAD answers until pred holds; the screen then shows that moment
func _step(u, pred: Callable) -> void:
	u.instant = true
	u.step_until(pred)
	u.instant = false


func _main() -> void:
	var u = await _open()
	var f = u.front
	if want("intro"):
		f.open("intro")
		await _wait(2.6)
		await _shot("1_intro")
	if want("menu"):
		f.open("main")
		await _wait(1.4)
		await _shot("2_menu")
	if want("settings"):
		f.open("settings")
		await _wait(1.0)
		await _shot("3_settings")
	f.close()
	u.instant = true
	u.start("fighter_pressure_boxer", "fighter_kickboxer", "606")
	u.instant = false
	if want("tape"):
		u.render(D.snap(u.st), null)
		SHOW.opening(u)
		await _wait(2.4)
		await _shot("7_tale_of_the_tape")
		u.show_cut = true
		await _wait(1.4)
	_step(u, func(q): return q.t == "commit")
	await _wait(1.5)
	if want("pause"):
		f.open_pause()
		await _wait(0.6)
		await _shot("4_pause")
		f.close_pause()
	if want("punch"):
		var s: Dictionary = D.snap(u.st)
		var r: String = ART.run_for("blue", "cross", "landed", int(ART.T4.RANGE_D.get(s.range, 2)))
		u.art.ring.life_stop()
		var c: int = int(ART.Set.runs()[r][1])
		u.art.ring.show_frame(r, c, u.art.ring.slide_m(r, 0.5))
		HF.impact(u, s, 1, "HEAD", 3, false)
		await _wait(0.12)
		await _shot("5_punch_landing")
		await _wait(0.8)
	if want("crit"):
		var s2: Dictionary = D.snap(u.st)
		HF.impact(u, s2, 1, "HEAD", 5, true)
		await _wait(0.22)
		await _shot("9_crit")
		await _wait(1.2)
	u.queue_free()
	if want("roundcard"):   # bout 573 (BJJ v boxer) goes the distance: round 1 ends on the cards
		var rc = await _open()
		rc.instant = true
		rc.start("fighter_bjj_technician", "fighter_pressure_boxer", "573")
		rc.step_until(func(q): return rc.st.round >= 2 or rc.st.over != null)
		rc.instant = false
		SHOW.round_card(rc, D.snap(rc.st), 1)
		await _wait(2.6)
		await _shot("8_round_card")
		rc.show_cut = true
		await _wait(0.8)
		rc.queue_free()
	if want("ground"):
		var g = await _open()
		g.instant = true
		g.start("fighter_bjj_technician", "fighter_pressure_boxer", "633")
		g.step_until(func(q): return g.st.ground != null and q.t == "commit")
		g.instant = false
		g.mat.snap_to(g.st.ground != null)
		await _wait(1.0)
		await _shot("6_ground_from_above")
		g.queue_free()
	if want("knockdown"):
		var k = await _open()
		k.instant = true
		k.start("fighter_kickboxer", "fighter_bjj_technician", "100")
		k.step_until(func(q): return k.st.kd != null)
		k.instant = false
		await _wait(1.0)
		await _shot("10_knockdown")
		k.queue_free()
	for m in [["KO", "fighter_kickboxer", "fighter_pressure_boxer", "455"], ["TKO_BODY", "fighter_bjj_technician", "fighter_pressure_boxer", "303"], ["SUBMISSION", "fighter_bjj_technician", "fighter_pressure_boxer", "633"], ["DECISION", "fighter_bjj_technician", "fighter_pressure_boxer", "573"]]:
		if not want("finish"):
			break
		var e = await _open()
		e.instant = true
		e.start(m[1], m[2], m[3])
		e.step_until(func(q): return false)
		e.instant = false
		if e.end_ov != null:
			e.end_ov.queue_free()
			e.end_ov = null
		var real: String = str(e.st.over.method)
		if real != m[0]:
			e.st.over.method = m[0]
		SHOW.finish(e, e.st)
		await _wait(3.2)
		await _shot("11_finish_" + m[0].to_lower() + ("" if real == m[0] else "_on_" + real.to_lower()))
		e.show_cut = true
		await _wait(0.6)
		e.queue_free()
	if want("gauntlet"):
		var gg = await _open()
		gg.gauntlet_open("fighter_pressure_boxer")
		gg.gaunt.seed = 606
		gg.gaunt.draw()
		await _wait(0.6)
		await _shot("12_gauntlet_pick")
		gg.gaunt.act("start")
		gg.instant = true
		gg.step_until(func(q): return false)
		await _wait(0.6)
		await _shot("13_gauntlet_reward")
		gg.queue_free()
	quit(0)
