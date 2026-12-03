extends SceneTree
## HOLOHUD2 (S596): + (c) a body hurt, (d) the busiest chips on both plates. HOLOHUD1 (S596): stills of the holo fighter on the fight screen's side plates - (a) a men's house bout at the first lead,
## (b) right after a big head shot (the head red, its number down, the part flashing), (c) a women's career bout (Lucy, the
## test club's fight night) at the lead, (d) that bout's result page (WHAT IT COST). Prints HOLOSTILL lines (the figure each
## side shows, the result page's figure) and BOUNDS for the plates. Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --script res://tools/holohud_still.gd -- <out_dir>

const SCENE := "res://scenes/fight4/Fight4.tscn"
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const TestJump := preload("res://scripts/ui/TestJump.gd")
const Fight4Screen := preload("res://scripts/ui/fight4/Fight4Screen.gd")
const BodyFigure := preload("res://scripts/ui/BodyFigure.gd")

var out_dir := "user://holohud"
var saved := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	await _house()
	await _career()
	print("HOLOSTILL saved=%d" % saved)
	quit(0 if saved >= 7 else 1)


func _house() -> void:
	var scr = load(SCENE).instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.12
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.choose_level(1)
	scr.start_bout()
	await _until(scr, func(): return scr.state == "lead")
	await _shot("holohud_a_lead")
	_say("house", scr)
	await _hurt(scr, 0, "holohud_b_head_shot")
	await _hurt(scr, 1, "holohud_c_body_hurt")
	# HOLOHUD2: the busiest chip set on both plates (HEAD HURT, BODY HURT, TIRED, FEINT READY, HOLDS, DOWN)
	for tries in 3:
		if scr.state == "end":
			scr.seed_override = 4242
			scr.fight_again()
			scr.choose_man(0, "silk")
			scr.choose_man(1, "iron")
			scr.choose_level(1)
			scr.start_bout()
			for i in 3:
				await process_frame
		await _until(scr, func(): return scr.state == "lead" or scr.state == "end")
		if scr.state == "lead":
			break
	var G: Dictionary = scr.G.duplicate(true)
	G.T.feint = true
	if not G.T.get("holdWarn", 0):
		G.T.holdWarn = 3
	var V: Dictionary = scr.V.duplicate(true)
	V.r = 1
	V.kds = [2, 2]
	var busy := {"G": G, "V": V, "HS": {"feint": {}, "hold": {0: {1: 2}, 1: {1: 2}}}, "S": [[1, 1, 0, 0], [1, 1, 0, 0]]}
	busy.HS.hold = {}
	for k in [0, 1]:
		scr.hud._plate(k, busy)
	await create_timer(0.3).timeout
	await _shot("holohud_d_busiest")
	busy.HS.hold = {0: {1: 2}, 1: {1: 2}}   # + HOLDS: eight chips, three rows at the text side -> the plate's full width
	for k in [0, 1]:
		scr.hud._plate(k, busy)
	await create_timer(0.3).timeout
	await _shot("holohud_d2_busiest_holds")
	scr.queue_free()
	await process_frame


## play on until a shot takes side's HEAD (part 0) or BODY (part 1) to or under the hurt line, then the still while the
## number runs down and the part flashes; a bout that ends first is played again on the next seed (at most 8)
func _hurt(scr, part: int, still: String) -> void:
	# play on until a head shot takes a head to or under the hurt line, then the still while the number runs down and the
	# head flashes; a bout that ends first is played again on the next seed (at most 8)
	var hurt_side := -1
	for tries in 8:
		if tries > 0 or part == 1:
			scr.seed_override = 4242 + 97 * tries + 1000 * part
			scr.fight_again()
			scr.choose_man(0, "silk")
			scr.choose_man(1, "iron")
			scr.choose_level(1)
			scr.start_bout()
		var n := 0
		while scr.state != "end" and n < 20000 and hurt_side < 0:
			n += 1
			await process_frame
			for k in [0, 1]:
				var s: Array = scr.S[k] if scr.S.size() > k else []
				var mx: float = float(scr.G.f[k].headMax if part == 0 else scr.G.f[k].bodyMax)
				var head_ok: bool = part == 0 or (s.size() and float(s[0]) > float(scr.G.f[k].headMax) * float(scr.G.T.hurt))
				if s.size() and float(s[part]) <= mx * float(scr.G.T.hurt) and head_ok:
					hurt_side = k
			if hurt_side < 0:
				_step(scr)
		if hurt_side >= 0:
			print("HOLOSTILL %s hurt on seed %d" % ["head" if part == 0 else "body", int(scr.seed_override)])
			break
	await create_timer(0.08).timeout
	await _shot(still)
	print("HOLOSTILL %s side %d: %s, pulses %d/%d" % [still, hurt_side, str(scr.S[maxi(0, hurt_side)]),
		int(scr.hud.holos[0].pulses), int(scr.hud.holos[1].pulses)])


func _career() -> void:
	Fight4Screen.test_auto = {"beat_s": 0.12, "auto_me": false, "use_thread": false}
	var main: Node = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await process_frame
	TestJump.run(main, "fight")
	for i in 6:
		await process_frame
	var f: Dictionary = main.career.fighter()
	print("HOLOSTILL career boxer %s sex %s" % [str(f.get("name", "")), str(f.get("sex", ""))])
	main.act("fightstep", "start")
	var scr = main.get_node_or_null("Fight4Career")
	if scr == null:
		print("HOLOSTILL FAIL no card fight")
		return
	await _until(scr, func(): return scr.state == "lead" and scr.exchanges >= 3, true)
	await create_timer(0.5).timeout
	await _shot("holohud_e_women_career")
	_say("career", scr)
	scr.auto_me = true
	await _until(scr, func(): return scr.state == "end", true)
	var go: Button = scr.over_layer.find_child("CareerContinue", true, false)
	if go != null:
		go.pressed.emit()
	for i in 4:
		await process_frame
	var hg: Node = main.find_child("HeadlineGo", true, false)
	if hg is Button:
		(hg as Button).pressed.emit()
	for i in 6:
		await process_frame
	var figs: Array = []
	for n in main.find_children("*", "Control", true, false):
		if n.get_script() == BodyFigure and n.get("_tex") != null:
			figs.append("%s=%s" % [n.get_path().get_name(n.get_path().get_name_count() - 1), str((n.get("_tex") as Texture2D).resource_path).get_file()])
	print("HOLOSTILL result figures: %s" % ", ".join(figs))
	await _shot("holohud_f_result_cost")
	Fight4Screen.test_auto = {}


func _say(tag: String, scr) -> void:
	for k in [0, 1]:
		var h = scr.hud.holos[k]
		print("HOLOSTILL %s side %d figure %s head '%s' body '%s' rect %s" % [tag, k, str(h.holo_path).get_file(), h.rows.HEAD.num.text,
			h.rows.BODY.num.text, h.get_global_rect()])


## wait until ok() (stepping the scripted player when play is true)
func _until(scr, ok: Callable, play: bool = true) -> void:
	var n := 0
	while not ok.call() and n < 30000 and is_instance_valid(scr):
		n += 1
		await process_frame
		if play and not ok.call():
			_step(scr)


## the scripted player of tests/fight4_screen_test.gd: two playable punch cards or a breath, the first open answer, ...
func _step(scr) -> void:
	match str(scr.state):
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
			var A: Array = C.answers(scr.G)
			var pick: Dictionary = A[0]
			for a in A:
				if a.t != "none":
					pick = a
					break
			scr.answer_done(pick)
		"react":
			scr.react_done(scr.G.win.opts[0])
		"corner":
			scr.corner_done("legs")
		"continue":
			scr.go_on()


func _shot(name: String) -> void:
	if DisplayServer.get_name() == "headless":
		return
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	saved += 1
	print("HOLOSTILL ", path, " ", img.get_size())
