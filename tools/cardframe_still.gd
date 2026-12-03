extends SceneTree
## CARDFRAME1 (S596): stills of the fight cards in look B - (1) your lead with two cards in the slots (the hand, used cards),
## (2) a hover on the Jab (the card grown, its help open), (3) the punches full: the other punch cards grey with the reason,
## (4) your answer cards when he leads. Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=180 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/cardframe_still.gd -- E:/FightCamp/tmp/cardframe

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")

var out_dir := "user://cardframe"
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
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.004
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var steps := 0
	var leads := 0
	while scr.state != "end" and steps < 4000 and got.size() < 4:
		steps += 1
		await process_frame
		match scr.state:
			"lead":
				leads += 1
				var h = scr.lead_ui
				if leads >= 2 and not got.has("lead"):
					await _lead_shots(h)
				h.reset()
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 2:
						break
					if C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and h.st.cost + int(D.CARDS[id].cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				if not got.has("answer"):
					await _shot("answer", "cardframe_4_answer")
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == "block":
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	print("CARDFRAME_STILL saved=%d %s" % [got.size(), ",".join(got.keys())])
	quit(0 if got.size() >= 4 else 1)


func _lead_shots(h) -> void:
	var f: Dictionary = scr.G.f[0]
	var st0 = f.st
	f.st = 99   # every card payable, so the grey cards are grey for the limit only
	h.reset()
	scr.redraw()
	h.calc()
	var reach: Array = []
	for id in f.list:
		if C.reaches(f, D.CARDS[id], h.st.d):
			reach.append(id)
	# (1) two cards in the slots
	for id in reach.slice(0, 2):
		h.click_card(id)
	await _shot("lead", "cardframe_1_lead_hand")
	# (2) a hover on the Jab
	h.reset()
	scr.redraw()
	var jab: Control = null
	for n in scr.hand.get_children():
		if n.has_meta("card_id") and str(n.get_meta("card_id")) == "jab":
			jab = n
	if jab != null:
		Art._grow(jab, true)
		for i in 8:
			await process_frame
		scr.tip.show_for(jab)
		await _shot("hover", "cardframe_2_hover_jab")
		scr.tip.hide_tip()
	# (3) the punches full: the rest grey with the reason
	h.reset()
	scr.redraw()
	for id in reach:
		if h.st.combo.size() >= int(scr.G.T.comboMax):
			break
		h.click_card(id)
	await _shot("grey", "cardframe_3_grey")
	f.st = st0
	h.reset()
	scr.redraw()


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("CARDFRAME_STILL ", path, " ", img.get_size())
