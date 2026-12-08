extends SceneTree
## ANSWER3 (S608): the Puncher's Chance screen's stills of his turn with the second answer, windowed at 1920x1080 on the hidden desktop:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsA3.gd -- docs/answer3
## The same moments of the same bouts as docs/answer3/shots_a3.py on the page: TEST 1.5, you the Kickboxer v the Boxer, the human seat's
## own LOOKAHEAD answering until (a) your answer is used and a Read is in hand but none spent - the counter at 1; (b) a Read spent after
## the first answer - ANSWERS 2, the READ: +1 ANSWER tag, the answer row open. Writes <what>_godot.png and stills_a3_godot.json.

const BASE := preload("res://scripts/ui/mmaduel/PCStills.gd")
const SEEDS := ["608", "609", "610", "611", "612", "613", "614", "615", "616", "617"]

var out := "docs/answer3"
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


static func _atk(q) -> bool:
	return q != null and (q.t == "read" or q.t == "react") and q.st.plan.cards[q.k].tell == "ATTACK" and int(q.st.f[q.pi].get("a2n", 0)) >= 1 and q.st.f[q.pi].token > 0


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


func _shot(u, name: String) -> void:
	for i in 6:
		await process_frame
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + "_godot.png"))
	var bad: Array = []
	for id in u.holders:
		var h: Control = u.holders[id]
		if h.visible:
			var r := Rect2(h.position, h.size * h.scale)
			if r.end.x > 1921 or r.end.y > 1081:
				bad.append(id)
	report[name] = {"bad": bad}
	print("STILL ", name, " ", JSON.stringify(report[name]))


func _main() -> void:
	var preds := {
		"his_turn_before_read": func(q): return _atk(q) and q.t == "read" and not q.st.f[q.pi].get("a2read", false) and q.st.f[q.pi].reads > 0,
		"his_turn_second_answer": func(q): return _atk(q) and bool(q.st.f[q.pi].get("a2read", false)),
	}
	for name in preds:
		var pred: Callable = preds[name]
		for seed in SEEDS:
			var u = await _open("v15")
			u.start("fighter_kickboxer", "fighter_pressure_boxer", seed)
			u.step_until(pred)
			if u.q != null and pred.call(u.q):
				print("FOUND ", name, " seed ", seed)
				await _shot(u, name)
				report[name + "_seed"] = seed
				u.queue_free()
				break
			u.queue_free()
	var f := FileAccess.open(out.path_join("stills_a3_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
