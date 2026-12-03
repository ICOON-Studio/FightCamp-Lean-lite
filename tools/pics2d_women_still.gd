extends SceneTree
## WOMENART1 (S596): stills of a CAREER fight night between two women in the card fight, drawn with the women's set and his
## boxer in her booked red corner: (p_w) the versus page, (n_w) her lead being built, (e_w) a knockdown with the count,
## (i_w) a trade at its contact, (h_w) a slip at its contact, (q_w) the end panel. Prints the set and the colours used.
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --script res://tools/pics2d_women_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Fight4Screen := preload("res://scripts/ui/fight4/Fight4Screen.gd")
const TestJump := preload("res://scripts/ui/TestJump.gd")

var out_dir := "user://women_stills"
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
	Fight4Screen.test_auto = {"beat_s": 0.004, "auto_me": false, "use_thread": false}
	var main: Node = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await process_frame
	TestJump.run(main, "fight")
	for i in 6:
		await process_frame
	var f: Dictionary = main.career.fighter()
	print("WOMEN_STILL boxer %s sex %s v %s" % [str(f.get("name", "")), str(f.get("sex", "")), str((f.get("bout", {}) as Dictionary).get("opp", {}).get("name", ""))])
	await _shot("p", "women_p_versus")
	main.act("fightstep", "start")
	var scr = main.get_node_or_null("Fight4Career")
	if scr == null:
		print("WOMEN_STILL FAIL the card fight did not open")
		quit(1)
		return
	for i in 4:
		await process_frame
	print("WOMEN_STILL set women=%s red_me=%s me=%s him=%s" % [Set.women, Set.red_me, Kit.ME.to_html(false), Kit.HIM.to_html(false)])
	var steps := 0
	var answers := 0
	while scr.state != "end" and steps < 30000:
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
				if not got.has("n") and h.st.combo.size() >= 2 and scr.EX.size() > 2:
					scr.ring.idle(C.dist(scr.G))
					await _shot("n", "women_n_lead")
					await _extras(scr)
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:
					if a.t == ("slip" if answers % 2 else "block"):
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	if scr.state == "end":
		scr.ring.idle(1)
		await _shot("q", "women_q_end_panel")
	print("WOMEN_STILL saved=%d %s missing_runs=%d dirs=%s" % [got.size(), ",".join(got.keys()), scr.ring.missing, JSON.stringify(scr.ring.dirs)])
	quit(0 if got.size() >= 5 else 1)


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("WOMEN_STILL ", path, " ", img.get_size())


## the knockdown, a trade and a slip drawn on the same screen, then back to the bout
func _extras(scr) -> void:
	var ring = scr.ring
	var ko := Ring.run_for("blue", "cross", "ko", 2)
	var n: int = Set.frames(ko).size()
	if n > 0:
		ring.show_frame(ko, n - 1, Ring.slide_m(ko, 1.0))
		ring.show_count_still(6)
		await _shot("e", "women_e_knockdown_count")
		ring.count_lbl.visible = false
	var A := {"side": "blue", "run": Ring.run_for("blue", "jab", "landed", 2), "react": Ring.run_for("red", "cross", "landed", 2)}
	var B := {"side": "red", "run": Ring.run_for("red", "cross", "landed", 2), "react": Ring.run_for("blue", "jab", "landed", 2)}
	var T: Dictionary = Lay.trade_plan([A, B], 2, {})
	if not T.has("miss"):
		var best = T.steps[0]
		for s in T.steps:
			if s.has("t") and absf(float(s.t)) < absf(float(best.get("t", 9.0))):
				best = s
		ring.draw_step(best)
		await _shot("i", "women_i_trade_contact")
	else:
		print("WOMEN_STILL trade plan missing ", T.miss)
	var P: Dictionary = Lay.answer_plan({"side": "red", "run": Ring.run_for("red", "jab", "landed", 2)}, {"side": "blue", "ans": "slip"}, 2, {})
	if not P.has("miss"):
		for s in P.steps:
			if s.has("contact"):
				ring.draw_step(s)
		await _shot("h", "women_h_slip_contact")
	ring.idle(C.dist(scr.G))
