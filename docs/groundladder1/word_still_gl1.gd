extends SceneTree
## GROUNDLADDER1: the game's real fight screen on TEST 2.1 (tellGround on), shot when his ? on the ground carries the word (PASS /
## SUBMIT / TAKEDOWN). Windowed on the never-shown desktop only, through godot_slot:
##   python ops/Tools/godot_slot.py run --who groundladder1 -- python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://docs/groundladder1/word_still_gl1.gd -- <out_dir>
const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
var out := "docs/groundladder1"
var vp: SubViewport


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	var f := FileAccess.open("user://gl1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 2, "diff": "fighter"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://gl1_settings.json"
	u.layout_path = "user://gl1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.start_rules = "v19t21"
	u.auto = true
	vp.add_child(u)
	for i in 10:
		await process_frame
	var shot := false
	for sd in ["612", "613", "614", "615", "616", "617"]:
		u.start("fighter_chain_wrestler", "fighter_bjj_technician", sd)
		var t0 := Time.get_ticks_msec()
		while Time.get_ticks_msec() - t0 < 120000 and not shot:
			await process_frame
			var st = u.st
			if st == null or st.get("ground") == null or st.get("plan") == null or u.q == null or int(st.plan.pi) == int(u.human):
				continue
			var word := false
			for s in st.plan.cards:
				var c: Dictionary = st.C[st.inst[s.iid]]
				if s.tell == "ATTACK" and not s.get("revealed", false) and ["SUB", "GROUND"].has(str(c.kind)):
					word = true
			if word:
				for i in 40:
					await process_frame
				await RenderingServer.frame_post_draw
				vp.get_texture().get_image().save_png(out.path_join("word_tg_godot.png"))
				print("STILL word_tg_godot rules ", u.rules_key, " pos ", st.ground.pos, " tellGround ", u.C.rules.get("tellGround"))
				shot = true
		if shot:
			break
	print("WORD shot ", shot)
	quit(0)
