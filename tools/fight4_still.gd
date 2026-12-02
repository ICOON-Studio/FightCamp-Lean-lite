extends SceneTree
## GODOTFIGHT1B (S596): stills of the new fight screen at 1920x1080 - (a) your lead being built with 2 cards in the slots and
## the last exchange's row filled, (b) you answering his shown punch, (c) a react window, (d) the end screen.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=180 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/fight4_still.gd -- E:/FightCamp/tmp/fight4_stills

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://fight4_stills"
var scr
var got := {}


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":   # a title bar would leave 1009 px: borderless, the full 1080
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame
	print("FIGHT4_STILL window ", DisplayServer.window_get_size())
	for seed in [4242, 77, 901, 3131, 55, 1234]:
		if got.size() >= 4:
			break
		await _bout(seed)
	print("FIGHT4_STILL saved=%d %s" % [got.size(), ",".join(got.keys())])
	quit(0 if got.size() >= 4 else 1)


func _bout(seed: int) -> void:
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.0
	scr.seed_override = seed
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var steps := 0
	var answers := 0
	while scr.state != "end" and steps < 4000:
		steps += 1
		await process_frame
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 2:
						break
					var c: Dictionary = D.CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not got.has("a") and h.st.combo.size() >= 2 and scr.EX.size() > 2:
					await _shot("a", "fight4_a_lead")
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				if not got.has("b") and answers >= 2:
					await _shot("b", "fight4_b_answer")
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:   # a slip opens the counter window when it works
					if a.t == ("slip" if answers % 2 else "block"):
						pick = a
				scr.answer_done(pick)
			"react":
				if not got.has("c"):
					await _shot("c", "fight4_c_react")
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	if scr.state == "end" and not got.has("d"):
		await _shot("d", "fight4_d_end")
	scr.back()
	await process_frame


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("FIGHT4_STILL ", path, " ", img.get_size())
