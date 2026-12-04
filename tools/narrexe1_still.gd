extends SceneTree
## NARREXE1 part B (S597): stills of the narrator booth on the .exe fight screen at 1920x1080 and in his 1920x945 window -
## (1) after a landed crit, (2) after a blocked combination, (3) the bell (the round story). Bouts as tools/fight4_still.gd.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
##       --script res://tools/narrexe1_still.gd -- E:/FightCamp/Lean/docs/narrexe1

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://narrexe1"
var scr
var got := {}


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame
	for seed in [4242, 77, 901, 3131, 55]:
		if got.size() >= 6:
			break
		await _bout(seed)
	print("NARREXE1_STILL saved=%d %s" % [got.size(), ",".join(got.keys())])
	quit(0 if got.size() >= 6 else 1)


func _bout(seed: int) -> void:
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.004
	scr.seed_override = seed
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var steps := 0
	var answers := 0
	while scr.state != "end" and steps < 4000:
		steps += 1
		await process_frame
		var b = scr.panels.booth
		if b.visible and W_bell(b) and not got.has("bell"):
			await create_timer(0.3).timeout
			await _pair("bell", "narrexe1_bell")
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
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == ("block" if answers % 2 else "slip"):
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				var d: Dictionary = b.shown
				var txt: String = (str(d.get("text", "")) + " " + str(d.get("why", ""))).to_lower()
				var chain: String = str(d.get("chain", "")).to_lower()
				if not got.has("crit") and b.visible and txt.contains("crit"):
					await create_timer(0.4).timeout
					await _pair("crit", "narrexe1_crit")
				elif not got.has("block") and b.visible and chain.count("\n") >= 1 and chain.contains("block"):
					await create_timer(0.4).timeout
					await _pair("block", "narrexe1_block")
				scr.go_on()
	scr.back()
	await process_frame


static func W_bell(b) -> bool:
	return b.shown.has("bell")


## the same moment at 1080 and in his 945 window
func _pair(key: String, name: String) -> void:
	await _shot(key, name + "_1080")
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_size(Vector2i(1920, 945))
		root.size = Vector2i(1920, 945)
		for w in 4:
			await process_frame
		await _shot(key + "945", name + "_945")
		DisplayServer.window_set_size(Vector2i(1920, 1080))
		root.size = Vector2i(1920, 1080)
		for w in 4:
			await process_frame


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("NARREXE1_STILL ", path, " ", img.get_size(), " booth tier ", scr.panels.booth.tier, " side ", scr.panels.booth.side)
