extends SceneTree
## TIPS1 (S596): stills of the fight screen's hover help (Fight4Tip) - (a) the Cross card's hover in the hand (his picture's
## moment), (b) the Jab in slot 1 and the same Jab in the hand reading USED, (c) an answer card's hover (Slip / Roll, once a
## paragraph), (d) his STAMINA chip's hover on his plate, (e) the Feint's hover, (f) the punches full (slots and grey cards).
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=180 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/tips1_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://tips1_stills"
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
	var answers := 0
	while scr.state != "end" and steps < 6000 and got.size() < 6:
		steps += 1
		await process_frame
		match scr.state:
			"lead":
				leads += 1
				var h = scr.lead_ui
				h.reset()
				scr.redraw()
				h.calc()
				if leads >= 2 and not got.has("a"):
					await _hover_card("cross", "a", "tips1_a_card_cross")
				if leads >= 2 and not got.has("b"):
					var first := _first_reaching(h)
					if first != "":
						h.click_card(first)
						await _shot("b", "tips1_b_used_slot1")
						h.reset()
						scr.redraw()
				if leads >= 2 and not got.has("e"):
					var two := 0
					for id in scr.G.f[0].list:
						if two < 2 and C.reaches(scr.G.f[0], D.CARDS[id], h.st.d) and h.st.cost + int(D.CARDS[id].cost) <= scr.G.f[0].st:
							h.click_card(id)
							h.calc()
							two += 1
					await _hover_card("feint", "e", "tips1_e_feint")
					h.reset()
					scr.redraw()
				if leads >= 2 and not got.has("f"):
					var st0 = scr.G.f[0].st
					scr.G.f[0].st = 99
					for id in scr.G.f[0].list:
						if h.st.combo.size() < int(scr.G.T.comboMax) and C.reaches(scr.G.f[0], D.CARDS[id], h.st.d):
							h.click_card(id)
							h.calc()
					await _shot("f", "tips1_f_punches_full")
					scr.G.f[0].st = st0
					h.reset()
					scr.redraw()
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
				if answers >= 2 and not got.has("c"):
					var sl: Control = null
					for n in scr.hand.get_children():
						if preload("res://scripts/ui/fight4/Fight4Tip.gd").text_of(n).begins_with("# Slip"):
							sl = n
					if sl != null:
						await _hover(sl, "c", "tips1_c_answer_slip")
				if answers >= 2 and not got.has("d"):
					var ch: Control = null
					for n in scr.hud.plates[1].find_children("*", "Control", true, false):
						if str(n.get_meta("chip", "")) == "STAMINA":
							ch = n
					if ch != null:
						await _hover(ch, "d", "tips1_d_his_stamina_chip")
				var A: Array = C.answers(scr.G)
				scr.answer_done(A[1] if A.size() > 1 else A[0])
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
	print("TIPS1_STILL saved=%d %s" % [got.size(), ",".join(got.keys())])
	quit(0 if got.size() >= 6 else 1)


func _first_reaching(h) -> String:
	for id in scr.G.f[0].list:
		if C.reaches(scr.G.f[0], D.CARDS[id], h.st.d):
			return id
	return ""


func _hover_card(id: String, key: String, name: String) -> void:
	for n in scr.hand.get_children():
		if n.has_meta("card_id") and str(n.get_meta("card_id")) == id:
			await _hover(n, key, name)
			return
	print("TIPS1_STILL no card ", id)


func _hover(c: Control, key: String, name: String) -> void:
	await process_frame
	scr.tip.show_for(c)
	await _shot(key, name)
	scr.tip.hide_tip()


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("TIPS1_STILL ", path, " ", img.get_size())
