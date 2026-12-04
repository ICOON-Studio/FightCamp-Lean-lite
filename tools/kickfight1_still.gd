extends SceneTree
## KICKFIGHT1 (S597): the .exe kickboxing fight stills - TITLE > DECKS > KICKBOXING > PLAY, the lead with a kick card in the
## slot at 1920 x 1080 and in his 1920 x 945 window, then a landed Body Kick shown in the ring by the screen's stand-in (3 frames).
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/kickfight1_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const KB := preload("res://scripts/rules/fight4/F4Kick.gd")

var out_dir := "user://kickfight1"
var n := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	_size(Vector2i(1920, 1080))
	for i in 3:
		await process_frame
	var decks: Node = load("res://scripts/ui/decks/DecksScreen.gd").new()
	root.add_child(decks)
	await process_frame
	decks.play_deck("kickboxing")
	await process_frame
	var scr: Node = null
	for ch in root.get_children():
		if ch.get("lead_ui") != null:
			scr = ch
	if scr == null:
		print("KICKFIGHT1_STILL no fight screen")
		quit(1)
		return
	scr.beat_s = 0.004
	scr.sound.enabled = false
	scr.seed_override = 4243
	scr.choose_level(1)
	scr.start_bout()
	var k := 0
	while scr.state != "lead" and k < 3000:
		k += 1
		await process_frame
		if scr.state == "answer":
			scr.answer_done(C.answers(scr.G)[0])
		elif scr.state == "react":
			scr.react_done(scr.G.win.opts[0])
		elif scr.state == "continue":
			scr.go_on()
	if scr.state != "lead":
		print("KICKFIGHT1_STILL no lead")
		quit(1)
		return
	var h = scr.lead_ui
	h.calc()
	var picked := ""
	for id in ["headk", "bodyk", "lowk", "teep", "knee"]:
		if scr.G.f[0].list.has(id) and C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and int(D.CARDS[id].cost) <= scr.G.f[0].st:
			h.click_card(id)
			h.calc()
			picked = id
			break
	print("KICKFIGHT1_STILL picked ", picked, " hand ", scr.G.f[0].list)
	scr.show.set_pace(1.0)
	for i in 30:
		await process_frame
	await _shot("exe_kb_lead_1920")
	_size(Vector2i(1920, 945))
	for i in 20:
		await process_frame
	await _shot("exe_kb_lead_945")
	_size(Vector2i(1920, 1080))
	for i in 10:
		await process_frame
	# a landed Body Kick shown in the ring: the screen's own stand-in (Fight4Show._stand_in) on this live screen, 3 frames
	scr.show._stand_in({"id": "bodyk", "res": "hit", "k": 0, "dmg": 7, "p": 1}, "hit")
	for f in 3:
		for i in 8:
			await process_frame
		await _shot("exe_kb_kick_ring_%d" % f)
	print("KICKFIGHT1_STILL saved=%d standins=%d" % [n, int(scr.show.stats.get("standins", 0))])
	quit(0 if n >= 4 else 1)


func _size(sz: Vector2i) -> void:
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(sz)
	root.size = sz


func _shot(name: String) -> void:
	for i in 4:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	n += 1
	print("KICKFIGHT1_STILL ", path, " ", img.get_size())
