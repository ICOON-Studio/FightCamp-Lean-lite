extends SceneTree
## GODOTFIGHT1B (S596): stills of the new fight screen at 1920x1080 - (a) your lead being built with 2 cards in the slots and
## the last exchange's row filled, (b) you answering his shown punch, (c) a react window, (d) the end screen.
## GODOTFIGHT2 (S596): (e) a knockdown with the count, (f) every moment's effect at its peak (f_<kind>), (g) the corner
## between rounds, (h) a slip scene at its contact, (i) a trade scene at its contact, (j) a run mid-punch; then film/ - the
## first exchanges of a bout played at the game's pace: the "film" argument with Godot's --write-movie <avi> --fixed-fps 24.
## GODOTFIGHT3 (S596): (k) his lead mid-bout and (l) your lead mid-bout, both panels (RINGSIDE, his picks) full; (m) the
## same screen in his 1920x945 window. HUDC1 (S597, look C): (n) after an exchange - the tiles, the big line and the big
## button (the C mock's frame b), (o) an exchange playing (the NOW tile), (p) the CRIT! slab (frame c).
## Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=180 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://tools/fight4_still.gd -- E:/FightCamp/tmp/fight4_stills

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")

var out_dir := "user://fight4_stills"
var args_clip := false   # HUDC5: "clip" after the out dir - the lead clips too
var bounds_bad := 0
var scr
var got := {}


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":   # a title bar would leave 1009 px: borderless, the full 1080
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame
	print("FIGHT4_STILL window ", DisplayServer.window_get_size())
	args_clip = args.has("clip")
	if args.size() > 1 and args[1] == "film":   # run with --write-movie <file.avi> --fixed-fps 24: the exchange film only
		await _film(false)
		quit(0)
		return
	for seed in [4242, 77, 901, 3131, 55, 1234]:
		if got.has("a") and got.has("b") and got.has("c") and got.has("d") and got.has("g") and got.has("k") and got.has("l") and got.has("t_block") and got.has("t_crit") and got.has("t_walk") and got.has("q"):
			break
		await _bout(seed)
	await _extras()
	print("FIGHT4_STILL saved=%d %s" % [got.size(), ",".join(got.keys())])
	print("FIGHT4_STILL bounds_bad=%d" % bounds_bad)
	quit(0 if got.size() >= 8 else 1)


func _bout(seed: int) -> void:
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.004   # the ring still draws every frame (pace 0.01), nothing waits long
	scr.seed_override = seed
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var steps := 0
	var answers := 0
	while scr.state != "end" and steps < 4000:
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
				if not got.has("a") and h.st.combo.size() >= 2 and scr.EX.size() > 2:
					await _shot("a", "fight4_a_lead")
				if args_clip and not got.has("clip_me"):
					await _clip("leadme", "clip_me")
				if not got.has("l") and h.st.combo.size() >= 2 and scr.exchanges >= 14:
					await _shot("l", "fight4_l_panels_lead")
					if DisplayServer.get_name() != "headless":
						DisplayServer.window_set_size(Vector2i(1920, 945))
						root.size = Vector2i(1920, 945)
						for w in 4:
							await process_frame
						await _shot("m", "fight4_m_window945")
						DisplayServer.window_set_size(Vector2i(1920, 1080))
						root.size = Vector2i(1920, 1080)
						for w in 4:
							await process_frame
				if not h.st.legal:
					h.reset()
					scr.redraw()
				h.throw()
			"answer":
				answers += 1
				if not got.has("b") and answers >= 2:
					await _shot("b", "fight4_b_answer")
				if not got.has("f_leadhe"):   # HUDC5 (critic 4 item 1): his lead shot where he leads - the defence hand under it
					await _lead_moment("leadhe", "f_leadhe", 0.15)
				if args_clip and not got.has("clip_he"):
					await _clip("leadhe", "clip_he")
				if not got.has("k") and scr.exchanges >= 10:
					await _shot("k", "fight4_k_panels_answer")
				var A: Array = C.answers(scr.G)
				var pick: Dictionary = A[0]
				for a in A:   # a slip opens the counter window when it works
					if a.t == ("back" if answers % 3 == 0 else "slip" if answers % 2 else "block"):   # HUDC3: a step back too (the walk-through tile)
						pick = a
				scr.answer_done(pick)
			"react":
				if not got.has("c"):
					await _shot("c", "fight4_c_react")
				scr.react_done(scr.G.win.opts[0])
			"corner":
				if not got.has("g"):
					await create_timer(0.6).timeout
					await _shot("g", "fight4_g_corner")
				scr.corner_done("legs")
			"busy":   # HUDC1: an exchange playing - the picture tiles with the NOW tile
				if not got.has("q") and int(scr.hud.slams) > 0:   # HUDC3 (critic 2 item 2): a crit in a real exchange - the bottom is the tiles
					await _shot("q", "fight4_q_crit_exchange")
				if not got.has("o") and scr.EX.size() >= 3 and scr.ex_on != null:
					await _shot("o", "fight4_o_busy_tiles")
			"continue":
				if not got.has("n") and scr.EX.size() >= 3:   # HUDC1: after the exchange - the C mock's frame b
					await _shot("n", "fight4_n_after")
				for kind in _tile_kinds():   # HUDC3: the three exchanges the owner named - a blocked punch, a landed crit, a step + walk-through
					if not got.has("t_" + kind):
						await _shot("t_" + kind, "fight4_t_" + kind)
				scr.go_on()
	if scr.state == "end" and not got.has("d"):
		await _shot("d", "fight4_d_end")
	scr.back()
	await process_frame


## HUDC3: which of the named exchanges the tiles on screen show ("block", "crit", "walk")
func _tile_kinds() -> Array:
	var out: Array = []
	for c in scr.hud.lane_data.get("cols", []):
		var cells: Array = (c.me as Array) + (c.he as Array)
		var txt := ""
		var mv := 0
		for x in cells:
			txt += str(x.cls) + " " + str(x.stamp) + " | "
			if str(x.cls).contains(" mv"):
				mv += 1
		if txt.contains("STOPS IT") and not out.has("block"):
			out.append("block")
		if txt.contains(" crit") and not out.has("crit"):
			out.append("crit")
		if mv >= 2 and not out.has("walk"):
			out.append("walk")
	return out


func _shot(key: String, name: String) -> void:
	for i in 3:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	got[key] = path
	print("FIGHT4_STILL ", path, " ", img.get_size())
	_bounds(name)


## HUDC5 (TASK_HUDC5 item 10): every visible Control of the screen inside the window (what is SEEN of it: cut by any clipping
## parent) - one BOUNDS line each that is not, as tools/jump_snapshot.gd prints
func _bounds(name: String) -> void:
	if scr == null or not is_instance_valid(scr):
		return
	var frame := Rect2(Vector2.ZERO, root.get_visible_rect().size)
	for n in scr.find_children("*", "Control", true, false):
		var c: Control = n
		if not c.is_visible_in_tree() or c.size == Vector2.ZERO:
			continue
		var r := c.get_global_rect()
		var p := c.get_parent()
		while p != null and p != scr.get_parent():
			if p is Control and (p as Control).clip_contents:
				r = r.intersection((p as Control).get_global_rect())
			p = p.get_parent()
		if r.has_area() and not frame.grow(0.5).encloses(r):
			bounds_bad += 1
			print("BOUNDS %s %s ends at x %.0f y %.0f" % [name, c.get_path(), r.end.x, r.end.y])


## HUDC5: a lead moment in the state it belongs to, frozen at t, the HUD redrawn after
func _lead_moment(kind: String, key: String, t: float) -> void:
	var pace: float = scr.show.fx.pace
	scr.show.fx.pace = 1.0   # the bout runs fast (beat_s 0.004): the moment is drawn at the game's pace
	scr.show.fx.moment(kind, {"keep": true})
	scr.show.fx.freeze(t)
	await _shot(key, "fight4_" + key)
	scr.show.fx.clear()
	scr.show.fx.pace = pace
	scr.hud.refresh(scr)


## HUDC5: the lead as a short film - the moment replayed and frozen every 50 ms from 0 to 0.45 s (frames to clip_*/), then 3
## frames of the rim alone
func _clip(kind: String, key: String) -> void:
	var dir := out_dir.path_join(key)
	DirAccess.make_dir_recursive_absolute(dir)
	var i := 0
	var pace: float = scr.show.fx.pace
	scr.show.fx.pace = 1.0
	for t in [0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.6, 0.8]:
		scr.show.fx.moment(kind, {"keep": t < 0.42})
		scr.show.fx.freeze(t)
		for w in 2:
			await process_frame
		await RenderingServer.frame_post_draw
		root.get_texture().get_image().save_png(dir.path_join("f_%02d.png" % i))
		i += 1
		scr.show.fx.clear()
	scr.show.fx.pace = pace
	scr.hud.refresh(scr)
	got[key] = dir
	print("FIGHT4_STILL clip ", dir, " frames=", i)


## a screen at its first lead with the ring drawing at the game's pace, for the set-up stills
func _ready_screen(seed: int) -> void:
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.004   # the ring still draws every frame (pace 0.01), nothing waits long
	scr.seed_override = seed
	scr.start_bout()
	var n := 0
	while scr.state != "lead" and n < 2000:
		n += 1
		await process_frame
		if scr.state == "answer":
			scr.answer_done(C.answers(scr.G)[0])
		elif scr.state == "continue":
			scr.go_on()
	scr.show.set_pace(1.0)


func _extras() -> void:
	await _ready_screen(4242)
	var ring = scr.ring
	var fx = scr.show.fx
	# (e) the knockdown: the man down (the fall's last frame) and the count
	var ko := Ring.run_for("blue", "cross", "ko", 2)
	var n: int = (Pics_frames(ko)).size()
	ring.show_frame(ko, n - 1, Ring.slide_m(ko, 1.0))
	ring.show_count_still(6)
	await _shot("e", "fight4_e_knockdown_count")
	ring.count_lbl.visible = false
	# HUDC1: the CRIT! slab (the C mock's frame c) over a cross landing, both edges
	ring.idle(2)
	fx.moment("crit", {"keep": true, "slab": "CROSS  -15 HEAD", "k": 0})
	await create_timer(0.3).timeout
	fx.freeze(0.3)
	await _shot("p", "fight4_p_crit_slab")
	fx.clear()
	# (f) every moment at its peak, over the guard at Mid
	# HUDC5: leadme at the trail's middle (0.15 s of 0.3); leadhe is shot in his lead (the bout above); after each moment the
	# HUD is redrawn from the state, so a moment's ribbon word never stays on the next still (critic 4: f_feint said HIS LEAD)
	var peak := {"crit": 0.15, "kd": 0.55, "missed": 0.45, "broken": 0.45, "hurt": 0.35, "open": 0.6, "leadme": 0.15, "warn": 0.7, "point": 0.75, "feint": 0.4}
	for kind in peak:
		ring.idle(2)
		fx.moment(kind, {"keep": true})
		fx.freeze(peak[kind])
		await _shot("f_" + kind, "fight4_f_" + kind)
		fx.clear()
		scr.hud.refresh(scr)
		scr.redraw()
	# (h) a slip of his jab at Mid, at the contact (the answer scene)
	var P: Dictionary = Lay.answer_plan({"side": "red", "run": Ring.run_for("red", "jab", "landed", 2)}, {"side": "blue", "ans": "slip"}, 2, {})
	if not P.has("miss"):
		for s in P.steps:
			if s.has("contact"):
				ring.draw_step(s)
		await _shot("h", "fight4_h_slip_contact")
	# (i) a trade at Mid: your jab and his cross both land, at the contact
	var A := {"side": "blue", "run": Ring.run_for("blue", "jab", "landed", 2), "react": Ring.run_for("red", "cross", "landed", 2)}
	var B := {"side": "red", "run": Ring.run_for("red", "cross", "landed", 2), "react": Ring.run_for("blue", "jab", "landed", 2)}
	var T: Dictionary = Lay.trade_plan([A, B], 2, {})
	if not T.has("miss"):
		var best = T.steps[0]
		for s in T.steps:
			if s.has("t") and absf(float(s.t)) < absf(float(best.get("t", 9.0))):
				best = s
		ring.draw_step(best)
		await _shot("i", "fight4_i_trade_contact")
	else:
		print("FIGHT4_STILL trade plan missing ", T.miss)
	# (j) a run mid-punch: your cross landing at Mid
	var cr := Ring.run_for("blue", "cross", "landed", 2)
	ring.show_frame(cr, int(preload("res://scripts/ui/fight4/Fight4Pics.gd").RUNS[cr][1]), Ring.slide_m(cr, 0.5))
	await _shot("j", "fight4_j_cross_landing")
	scr.back()
	await process_frame


static func Pics_frames(run: String) -> Array:
	return preload("res://scripts/ui/fight4/Fight4Pics.gd").frames(run)


## the first exchanges of a bout at the game's pace (the movie writer records every frame; pngs = also every 4th frame to film/)
func _film(pngs: bool) -> void:
	var dir := out_dir.path_join("film")
	if pngs:
		DirAccess.make_dir_recursive_absolute(dir)
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.4
	scr.seed_override = 77
	scr.use_thread = true
	scr.start_bout()
	var k := 0
	var fr := 0
	var t0 := Time.get_ticks_msec()
	var answers := 0
	while fr < 24 * 18 and scr.state != "end":   # 18 s of the game at a fixed 24 frames a second
		await process_frame
		fr += 1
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
					if a.t == ["slip", "trade", "block"][answers % 3]:
						pick = a
				scr.answer_done(pick)
			"react":
				scr.react_done(scr.G.win.opts[0])
			"corner":
				scr.corner_done("legs")
			"continue":
				scr.go_on()
		if pngs and fr % 4 == 0:
			var img := root.get_texture().get_image()
			img.resize(960, 540, Image.INTERPOLATE_BILINEAR)
			img.save_png(dir.path_join("f_%04d.png" % k))
			k += 1
	print("FIGHT4_STILL film frames=%d in %d ms" % [k, Time.get_ticks_msec() - t0])
	scr.back()
	await process_frame
