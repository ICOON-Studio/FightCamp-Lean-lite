extends SceneTree
## RESOLVE1 (S597): stills of the .exe beat resolve at the game's own pace (beat 0.4 s, 1.4 s a beat): exe_mid_1..3 (two cards
## met, the stamp, the number flying, the line typed), exe_ticker3 (three lines), exe_verdict (the booth back with the headline
## + Why), exe_history (H). Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/resolve1_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://resolve1_stills"
var scr
var got := {}


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.4
	scr.sound.enabled = false
	scr.seed_override = 7
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var rs = scr.panels.booth.rs
	var mids := 0
	var last_mid := 0
	var answers := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 240000 and got.size() < 6:
		await process_frame
		var stamped := false
		for c in rs.layer.get_children():
			if c is Panel and absf(c.rotation_degrees) > 1.0 and c.scale.x < 1.05:
				stamped = true
		if stamped and mids < 3 and Time.get_ticks_msec() - last_mid > 1500:
			await create_timer(0.12).timeout
			mids += 1
			last_mid = Time.get_ticks_msec()
			await _shot("mid%d" % mids, "exe_mid_%d" % mids)
		if not got.has("t3") and rs.tick.visible and rs.tick.get_child_count() >= 3:
			await _shot("t3", "exe_ticker3")
		match scr.state:
			"lead":
				if mids >= 2 and not got.has("verdict"):
					await create_timer(0.6).timeout
					await _shot("verdict", "exe_verdict")
					scr.panels.booth.history(true)
					await _shot("hist", "exe_history")
					scr.panels.booth.history(false)
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 3:
						break
					var c: Dictionary = D.CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == ["slip", "trade", "block"][answers % 3]:
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	print("RESOLVE1_STILL done ", got.keys())
	quit(0)


func _shot(key: String, name: String) -> void:
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("RESOLVE1_STILL ", path, " ", img.get_size())
