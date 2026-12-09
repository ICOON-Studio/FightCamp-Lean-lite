extends SceneTree
## THINKLIFE1 (S596): a film of the fight screen WAITING for the player's pick - the think loop (Fight4Life) - then his first
## lead, so the beat is seen starting from where the men stand, and the loop again after it. ~20 s at a fixed 24 fps.
## Run ONLY on the never-shown desktop, with Godot's movie writer:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
##       --write-movie <out.avi> --fixed-fps 24 --script res://tools/pics2d_life_film.gd -- <still_dir> m|w [blue_id] [red_id] [mma]
## m = the men's house bout, w = the same screen with the women's set. Stills: <still_dir>/<set>_think_<n>.png and _beat.png.

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const S := preload("res://scripts/ui/fight4/Fight4Set.gd")

const WAIT_S := 15.0
const AFTER_S := 8.0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out: String = args[0] if args.size() > 0 else "user://thinklife"
	var set_k: String = args[1] if args.size() > 1 else "m"
	DirAccess.make_dir_recursive_absolute(out)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	S.force_women = set_k == "w"
	var scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.4
	scr.seed_override = 77
	scr.choose_man(0, args[2] if args.size() > 2 else "silk")
	scr.choose_man(1, args[3] if args.size() > 3 else "iron")
	scr.start_bout()
	S.mma = args.has("mma")   # MMAGEAR1D: the MMA kit's pictures (Fight4Set.pic / life_pic), as the Puncher's Chance screen sets it
	var fr := 0
	var shots := 0
	while fr < int(24 * WAIT_S):   # the wait: nobody clicks
		await process_frame
		fr += 1
		if fr % (24 * 4) == 48:
			await _shot(out, "%s_think_%d" % [set_k, shots])
			shots += 1
	print("THINKLIFE_FILM %s state=%s life_on=%s frames=%d rows=%s" % [set_k, scr.state, scr.ring.life_on, scr.ring.life_frames, ",".join(PackedStringArray(scr.ring.life_rows.keys()))])
	var thrown := false
	var after := 0
	while after < int(24 * AFTER_S):
		await process_frame
		after += 1
		if not thrown and scr.state == "lead":
			var h = scr.lead_ui
			h.calc()
			for id in scr.G.f[0].list:
				if h.st.combo.size() >= 1:
					break
				var c: Dictionary = D.CARDS[id]
				if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
					h.click_card(id)
					h.calc()
			if not h.st.legal:
				h.reset()
				scr.redraw()
			h.throw()
			thrown = true
			for k in 2:
				await process_frame
			await _shot(out, set_k + "_beat")
		elif scr.state == "answer":
			scr.answer_done(C.answers(scr.G)[0])
		elif scr.state == "react":
			scr.react_done(scr.G.win.opts[0])
	print("THINKLIFE_FILM %s done thrown=%s lands=%d stops=%d" % [set_k, thrown, scr.ring.life_lands, scr.ring.life_stops])
	S.force_women = false
	quit(0)


func _shot(out: String, name: String) -> void:
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out.path_join(name + ".png"))
