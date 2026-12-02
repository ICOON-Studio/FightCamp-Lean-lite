extends SceneTree
## GODOTFIGHT5 (S596; GODOTFIGHT4's tool, redone): stills of fight night in CAREER mode - (p) the versus page fight night
## opens on, (q) the card fight's end panel, (r) the headline card CONTINUE lands on, (s) the result page's SUMMARY, (t) THE
## EXCHANGES tab, plus (u) THE NUMBERS, (v) PUNCH BY PUNCH and (w) the SCORECARD at 1080. BOUNDS lines for each at
## 1920x1080 and at his 1920x945 window. One bout with a knockdown: the night's dice are tried until one falls (seed_test);
## `natural` keeps the night's own dice and prints the bookkeeping (record, money, ladder, members) to compare runs.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --script res://tools/fight4_career_still.gd -- E:/FightCamp/tmp/fight4_stills6 [natural]

const TestJump := preload("res://scripts/ui/TestJump.gd")
const Fight4Screen := preload("res://scripts/ui/fight4/Fight4Screen.gd")

var out_dir := "user://fight4_stills6"
var main: Node
var got := {}
var bad := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	var natural := args.has("natural")
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	Fight4Screen.test_auto = {"beat_s": 0.0, "auto_me": true, "use_thread": false}
	main = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await process_frame
	TestJump.run(main, "fight")
	for i in 6:
		await process_frame
	if str(main.modal.get("step", "")) != "tape":
		print("CAREER_STILL FAIL fight night did not open on the versus page (modal %s)" % str(main.modal))
		quit(1)
		return
	await _both("p", "fight5_p_versus", main)
	var c: Career = main.career
	var f: Dictionary = c.fighter()
	var before := {"cash": c.cash, "members": c.members, "rec": "%d-%d" % [int(f.get("w", 0)), int(f.get("l", 0))]}
	main.act("fightstep", "start")
	var scr = main.get_node_or_null("Fight4Career")
	if scr == null:
		print("CAREER_STILL FAIL Begin fight did not open the card fight")
		quit(1)
		return
	for tries in 40:
		if tries > 0:
			scr.cm.seed_test = int(scr.cm.seed) + 101
			scr.start_bout()
		var n := 0
		while scr.state != "end" and n < 30000:
			n += 1
			if scr.state == "continue":
				scr.go_on()
			elif scr.state == "corner":
				scr.corner_done("legs")
			await process_frame
		var kds: int = int(scr.G.kds[0]) + int(scr.G.kds[1])
		print("CAREER_STILL try %d seed %d: %s by %s, card %s, knockdowns %s" % [tries, int(scr.cm.seed), str(scr.G.winner), str(scr.G.how), str(scr.G.score), str(scr.G.kds)])
		if natural or (kds > 0 and str(scr.G.how).begins_with("the judges")):
			break
	scr.ring.idle(1)
	await _both("q", "fight5_q_end_panel", scr)
	var go: Button = scr.over_layer.find_child("CareerContinue", true, false)
	if go == null:
		print("CAREER_STILL FAIL no CONTINUE on the end panel")
		quit(1)
		return
	go.pressed.emit()
	for i in 4:
		await process_frame
	await _both("r", "fight5_r_headline", main)
	var hg: Node = main.find_child("HeadlineGo", true, false)
	if hg is Button:
		(hg as Button).pressed.emit()
		for i in 4:
			await process_frame
	await _both("s", "fight5_s_result_summary", main)
	for tab in [["t", "exchanges"], ["u", "numbers"], ["v", "punches"], ["w", "scorecard"]]:
		main.modal["result_tab"] = tab[1]
		main.redraw_modal()
		for i in 4:
			await process_frame
		if tab[0] == "t":
			await _both("t", "fight5_t_exchanges", main)
		else:
			await _shot(tab[0], "fight5_%s_%s" % [tab[0], tab[1]])
			_bounds("fight5_%s_%s_1080" % [tab[0], tab[1]], main)
	var m: Dictionary = main.modal
	print("CAREER_STILL book: record %s -> %d-%d, cash %+d, members %+d, ladder points %s, outcome %s, cards %s, stopped '%s'" % [before.rec,
		int(f.get("w", 0)), int(f.get("l", 0)), c.cash - int(before.cash), c.members - int(before.members),
		str((m.get("ladder_pts", {}) as Dictionary).get("a_delta", "-")), str(m.get("outcome", "")), str(m.get("cards", [])), str(m.get("stopped", ""))])
	print("CAREER_STILL night: %s" % JSON.stringify(m.get("night", {}).get("f4_cause", "")))
	print("CAREER_STILL saved=%d bounds_bad=%d %s" % [got.size(), bad, ",".join(got.keys())])
	quit(0 if got.size() >= 8 else 1)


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
