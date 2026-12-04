extends SceneTree
## KICKFIGHT2 (S597): the .exe kickboxing stills - TITLE > DECKS > KICKBOXING > PLAY (as tools/kickfight1_still.gd), the lead with
## a Low Kick in the slot (its card line previews his legs), then the answer to his HIDDEN kick (the face-down KICK - LOW / HIGH
## card, the Step in card) and the LEGS badge on both plates, at 1920 x 1080 and in his 1920 x 945 window.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://docs/kickfight2/kickfight2_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const AK := preload("res://scripts/ui/fight4/Fight4AnswerKick.gd")

var out_dir := "user://kickfight2"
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
		print("KICKFIGHT2_STILL no fight screen")
		quit(1)
		return
	scr.beat_s = 0.004
	scr.sound.enabled = false
	scr.seed_override = 4243
	scr.choose_level(1)
	scr.start_bout()
	var k := 0
	var leads := 0
	var shot_ans := {}
	while k < 6000 and (shot_ans.size() < 2 or leads < 6) and not scr.G.get("over", false):
		k += 1
		await process_frame
		if scr.state == "answer":
			if AK.hidden(scr.G) and not shot_ans.has(AK.high(scr.G)):
				shot_ans[AK.high(scr.G)] = true
				await _both(scr, "exe_kb2_answer_" + ("high" if AK.high(scr.G) else "low"))
			scr.answer_done(C.answers(scr.G)[0])
		elif scr.state == "react":
			scr.react_done(scr.G.win.opts[0])
		elif scr.state == "corner":
			scr.corner_done("legs")
		elif scr.state == "continue":
			scr.go_on()
		elif scr.state == "lead":
			leads += 1
			var h = scr.lead_ui
			h.calc()
			if scr.G.f[0].list.has("lowk") and C.reaches(scr.G.f[0], D.CARDS.lowk, h.st.d) and int(D.CARDS.lowk.cost) <= scr.G.f[0].st:
				h.click_card("lowk")
				h.calc()
				if leads == 1 or leads == 6:
					await _both(scr, "exe_kb2_lead_lowk_%d" % leads)
			h.throw()
	print("KICKFIGHT2_STILL saved=%d leads=%d answers=%s legs=%s lowN=%s" % [n, leads, shot_ans.keys(), [scr.G.f[0].get("legs"), scr.G.f[1].get("legs")], [scr.G.f[0].get("lowN"), scr.G.f[1].get("lowN")]])
	quit(0 if n >= 4 else 1)


func _both(scr: Node, name: String) -> void:
	scr.show.set_pace(1.0)
	for i in 20:
		await process_frame
	await _shot(name + "_1920")
	_size(Vector2i(1920, 945))
	for i in 20:
		await process_frame
	await _shot(name + "_945")
	_size(Vector2i(1920, 1080))
	for i in 10:
		await process_frame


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
	print("KICKFIGHT2_STILL ", path, " ", img.get_size())
