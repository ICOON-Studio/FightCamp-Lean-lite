extends SceneTree
## RESOLVE4 (S601, from docs/resolve3/resolve3_still.gd): stills of the .exe beat resolve at the game's own pace (beat 0.4 s, 1.75 s a beat), from tools/resolve2_still.gd:
## one still per stamp kind (exe_LANDED, exe_BLOCKED, exe_FEINT, exe_DOWN ...), exe_strike (the thrower's card striking the answer),
## exe_verdict (the booth back with the headline + Why), exe_history (H). Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://docs/resolve4/resolve4_still.gd -- <out_dir> [height]

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://resolve4_stills"
var hgt := 1080
var scr
var got := {}


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	if args.size() > 1:
		hgt = int(args[1])
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(1920, hgt))
	root.size = Vector2i(1920, hgt)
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
	var answers := 0
	var t0 := Time.get_ticks_msec()
	var was := false
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 240000 and got.size() < 12:
		await process_frame
		if was and not rs.playing and got.has("LANDED") and not got.has("verdict"):
			await create_timer(0.5).timeout
			await _shot("verdict", "exe_verdict")
			scr.panels.booth.history(true)
			await create_timer(0.3).timeout
			await _shot("hist", "exe_history")
			scr.panels.booth.history(false)
		was = rs.playing
		for c in rs.layer.get_children():
			if not got.has("strike") and c is Control and (c as Control).scale.x > 1.025 and str(c.get_class()) != "Label" and (c as Control).size.x > 150.0:
				await _shot("strike", "exe_strike")
		var word := ""
		for c in rs.layer.get_children():
			if c is Panel and absf(c.rotation_degrees) > 1.0 and c.scale.x < 1.05 and c.get_child_count() > 0 and c.get_child(0) is Label:
				word = str((c.get_child(0) as Label).text)
		if word != "" and not got.has(word):
			await create_timer(0.1).timeout
			mids += 1
			await _shot(word, "exe_" + word.replace(" ", "_").replace("!", ""))
			_bounds(rs, word)
		match scr.state:
			"lead":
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
	print("RESOLVE3_STILL done ", got.keys())
	quit(0)


## BOUNDS (the S544 check, on the beat): every visible piece of the meeting must end inside 1920 x 1080 and stay off the men's box
var bounds_n := 0
var men_n := 0


func _bounds(rs, word: String) -> void:
	var men := Rect2(680, 290, 580, 560)
	for n in [rs.layer, rs.dec_box, rs.tick]:
		for c in n.get_children():
			if not (c is Control) or not c.visible:
				continue
			var r: Rect2 = (c as CanvasItem).get_global_transform_with_canvas() * Rect2(Vector2.ZERO, (c as Control).size)   # screen pixels
			var vs: Vector2 = (c as Control).get_viewport_rect().size
			if r.end.y > vs.y + 0.5 or r.end.x > vs.x + 0.5 or r.position.x < -0.5:
				bounds_n += 1
				print("BOUNDS %s %s %s" % [word, c.name, str(r)])
			if n == rs.layer and r.intersects((rs as CanvasItem).get_global_transform_with_canvas() * men):
				men_n += 1
				print("ON_MEN %s %s %s" % [word, c.name, str(r)])
	print("RESOLVE3_BOUNDS %s bounds=%d on_men=%d" % [word, bounds_n, men_n])


func _shot(key: String, name: String) -> void:
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("RESOLVE3_STILL ", path, " ", img.get_size())
