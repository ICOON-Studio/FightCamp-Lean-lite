extends SceneTree
## MMAPORT3 (S607): the Puncher's Chance screen's stills, windowed at 1920x1080 on the hidden desktop (never on the owner's screens):
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStills.gd -- docs/mmaport3
## Each state is the same moment of the same bout as docs/mmaport3/shots_web.py takes on the page (the same seeds, the human seat's own
## LOOKAHEAD answering until the moment, as the page's MMA.stepUntil). Writes <n>_<what>_godot.png and stills_godot.json (the edge check:
## any piece past the 1080 bottom / 1920 right, any panel over the men).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const LY := preload("res://scripts/ui/mmaduel/PCLayout.gd")
const MEN := Rect2(640, 236, 640, 364)

var out := "docs/mmaport3"
var report := {}
var vp: SubViewport   # the screen renders here at exactly 1920x1080, whatever the window the hidden desktop gives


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


func _open(rules: String, hints: bool = false):
	for p in ["user://pc_stills_settings.json", "user://pc_stills_layout.json"]:
		if FileAccess.file_exists(p):
			DirAccess.remove_absolute(ProjectSettings.globalize_path(p))
	var f := FileAccess.open("user://pc_stills_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": hints, "howto_seen": true}))
	f.close()
	var u = load(SCENE).instantiate()
	u.instant = true
	u.settings_path = "user://pc_stills_settings.json"
	u.layout_path = "user://pc_stills_layout.json"
	u.start_rules = rules
	u.show_help_first = false
	vp.add_child(u)
	await process_frame
	return u


func _shot(u, name: String) -> void:
	for i in 6:
		await process_frame
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.save_png(out.path_join(name + "_godot.png"))
	report[name] = _check(u)
	print("STILL ", name, " ", JSON.stringify(report[name]))


## any piece cut by the frame, any panel over the men (the page's shots.py check)
func _check(u) -> Dictionary:
	var bad: Array = []
	var over: Array = []
	for id in u.holders:
		var h: Control = u.holders[id]
		if not h.visible:
			continue
		var r := Rect2(h.position, h.size * h.scale)
		if r.end.x > 1921 or r.end.y > 1081 or r.position.x < -1 or r.position.y < -1:
			bad.append(id)
		if id != "badge" and id != "flog" and r.intersects(MEN):
			over.append(id)
	return {"bad": bad, "over": over}


func _first_target(u) -> String:
	for t in ["head", "body", "legs", "floor", "self"]:
		if not OP.for_target(OP.plan_options(u.st, u.q.pi, []), t).is_empty():
			return t
	return "self"


func _main() -> void:
	# 1 the pick screen
	var u = await _open("v14")
	u.pick_sel = {"you": "fighter_pressure_boxer", "him": "fighter_bjj_technician", "seed": "606"}
	u.show_pick()
	await _shot(u, "1_pick")
	# 2 your turn: the target list (HINT off)
	u.start("fighter_pressure_boxer", "fighter_bjj_technician", "606")
	u.step_until(func(q): return q.t == "commit")
	await _shot(u, "2_your_turn")
	# 3 PICK A CARD
	var tg: String = _first_target(u)
	u.on_target(tg)
	await _shot(u, "3_pick_a_card")
	# 4 a card placed + HINT on
	u.on_act_test("cancelpick")
	u.on_act_test("hint")
	u.on_target(tg)
	await _shot(u, "4_card_placed_hint_on")
	u.on_act_test("hint")
	u.queue_free()
	# 5 his turn, the ? strip (the first card of his turn, nothing read yet)
	u = await _open("v14")
	u.start("fighter_pressure_boxer", "fighter_bjj_technician", "606")
	u.step_until(func(q):
		if q.t != "read" or q.k != 0 or q.st.plan.cards.size() < 2 or q.st.f[q.pi].reads <= 0:
			return false
		var atk := false
		for c in q.st.plan.cards:
			if c.get("revealed", false):
				return false
			if c.tell == "ATTACK":
				atk = true
		return atk)
	await _shot(u, "5_his_turn_q_strip")
	# 6 after a Read: his card uncovered, your answers with their numbers
	var q = u.q
	var slot := -1
	for j in q.st.plan.cards.size():
		var s: Dictionary = q.st.plan.cards[j]
		if slot < 0 and s.tell == "ATTACK" and not s.get("revealed", false):
			slot = s.start
	u.on_act_test("read:" + str(slot))
	await _shot(u, "6_after_read_answers")
	# 9 HOW TO PLAY (over this moment)
	u.show_help(true)
	await _shot(u, "9_how_to_play")
	u.show_help(false)
	# 8 EDIT HUD: the fight log moved, your panel scaled
	u.edit_hud(true)
	var e = u.edit
	e.sel = "flog"
	e.drag = {"id": "flog", "h": "", "start": Vector2.ZERO, "o": e._piece("flog").duplicate()}
	e._move(Vector2(-200, 40), false)
	e.drag = null
	for i in 3:
		e.scale_by("pYou", 1.05)
	e.sel = "pYou"
	e.redraw()
	await _shot(u, "8_edit_hud")
	u.edit_hud(false)
	# 10 the end screen
	u.layout = LY.empty()
	u.relayout()
	u.step_until(func(_q): return false)
	await _shot(u, "10_end")
	u.queue_free()
	# 7 TEST 1.5: his attack, the Guard offered beside the other answers
	u = await _open("v15")
	u.start("fighter_kickboxer", "fighter_pressure_boxer", "77")
	u.step_until(func(q2): return q2.t == "read" and q2.st.plan.cards[q2.k].tell == "ATTACK" and q2.st.f[q2.pi].token > 0)
	await _shot(u, "7_guard_test15")
	var f := FileAccess.open(out.path_join("stills_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
