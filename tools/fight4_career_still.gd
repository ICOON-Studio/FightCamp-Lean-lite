extends SceneTree
## GODOTFIGHT4 (S596): stills of fight night in CAREER mode - (n) her booked bout in the card fight at her first lead (her
## name and numbers v the booked opponent), (n2) the end panel with CONTINUE, (o) the page he lands on after CONTINUE (the
## headline card), (o2) the result page behind it. BOUNDS lines for each at 1920x1080 and at his 1920x945 window.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --script res://tools/fight4_career_still.gd -- E:/FightCamp/tmp/fight4_stills5

const TestJump := preload("res://scripts/ui/TestJump.gd")
const Fight4Screen := preload("res://scripts/ui/fight4/Fight4Screen.gd")

var out_dir := "user://fight4_stills5"
var main: Node
var got := {}
var bad := 0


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
	Fight4Screen.test_auto = {"beat_s": 0.004, "use_thread": false}
	main = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await process_frame
	TestJump.run(main, "fight")
	var scr = main.get_node_or_null("Fight4Career")
	if scr == null:
		print("CAREER_STILL FAIL no card fight at fight night (modal %s)" % str(main.modal.get("type", "")))
		quit(1)
		return
	var n := 0
	while scr.state != "lead" and n < 3000:
		n += 1
		await process_frame
	if scr.state == "lead":   # her first lead: two cards in the slots, like a player building one
		var h = scr.lead_ui
		h.calc()
		for id in scr.G.f[0].list:
			if h.st.combo.size() >= 2:
				break
			var c: Dictionary = preload("res://scripts/rules/fight4/F4Data.gd").CARDS[id]
			if preload("res://scripts/rules/fight4/F4Core.gd").reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
				h.click_card(id)
				h.calc()
		await _both("n", "fight4_n_career_lead", scr)
		print("CAREER_STILL her %s %s v his %s %s, %d rounds, bot level %d" % [scr.G.f[0].n, JSON.stringify(scr.G.f[0].a), scr.G.f[1].n,
			JSON.stringify(scr.G.f[1].a), int(scr.G.T.rounds), int(scr.pick_level)])
		h.reset()
		scr.auto_me = true
		scr.lead_done(scr.bot.lead(scr.G, scr.rnd))
	scr.auto_me = true
	scr.beat_s = 0.0
	scr.show.set_pace(0.0)
	n = 0
	while scr.state != "end" and n < 30000:
		n += 1
		if scr.state == "continue":
			scr.go_on()
		elif scr.state == "corner":   # the corner was asked for before the bot took her corner
			scr.corner_done("legs")
		await process_frame
	scr.ring.idle(1)
	await _both("n2", "fight4_n2_career_end", scr)
	var go: Button = scr.over_layer.find_child("CareerContinue", true, false)
	if go == null:
		print("CAREER_STILL FAIL no CONTINUE on the end panel")
		quit(1)
		return
	go.pressed.emit()
	for i in 4:
		await process_frame
	await _both("o", "fight4_o_lands_headline", main)
	var hg: Node = main.find_child("HeadlineGo", true, false)
	if hg is Button:
		(hg as Button).pressed.emit()
		for i in 4:
			await process_frame
	await _both("o2", "fight4_o2_result_page", main)
	print("CAREER_STILL saved=%d bounds_bad=%d %s modal_step=%s outcome=%s cards=%s" % [got.size(), bad, ",".join(got.keys()),
		str(main.modal.get("step", "")), str(main.modal.get("outcome", "")), str(main.modal.get("cards", []))])
	quit(0 if got.size() >= 4 else 1)


## the still at 1920x1080, BOUNDS there, then BOUNDS at his 1920x945 window (and a still of it)
func _both(key: String, name: String, under: Node) -> void:
	await _shot(key, name)
	_bounds(name + "_1080", under)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_size(Vector2i(1920, 945))   # the game stretches (canvas_items / expand): the view widens
	else:
		root.size = Vector2i(1920, 945)
	for i in 3:
		await process_frame
	_bounds(name + "_945", under)
	await _shot(key + "_945", name + "_945")
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	else:
		root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame


func _shot(key: String, name: String) -> void:
	if DisplayServer.get_name() == "headless":   # a headless run checks BOUNDS only (his 945 window through the stretch)
		got[key] = ""
		return
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("CAREER_STILL ", path, " ", img.get_size())


func _bounds(tag: String, under: Node) -> void:
	var frame := Rect2(Vector2.ZERO, root.get_visible_rect().size)
	var n := 0
	for c in under.find_children("*", "Control", true, false):
		var ctl: Control = c
		if not ctl.is_visible_in_tree() or ctl.size == Vector2.ZERO or ctl.get_global_rect().size.x <= 0.0:
			continue
		if ctl is ScrollContainer or ctl.get_parent() is ScrollContainer:
			continue
		var clip := false
		var p := ctl.get_parent()
		while p is Control:
			if (p as Control).clip_contents or p is ScrollContainer:
				clip = true
				break
			p = p.get_parent()
		if clip:
			continue
		if not frame.grow(0.5).encloses(ctl.get_global_rect()):
			n += 1
			if n <= 6:
				print("BOUNDS %s %s %s" % [tag, ctl.get_path(), ctl.get_global_rect()])
	bad += n
	print("BOUNDS %s frame=%s outside=%d" % [tag, frame.size, n])
