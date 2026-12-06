extends SceneTree
## RESOLVE4B (S601) stills of the .exe at the game's own pace, on the never-shown desktop: a landed beat with the damage chip on the
## hit man's head/body ring, a blocked beat, the VERDICT, the BELL (the boxes showing the judges' card and the "THE CARD" caption),
## the round-so-far count during a round, and HISTORY (no beat line twice). Prints the boxes' own numbers as evidence, and the
## BOUNDS / ON_MEN check of every piece the resolve draws.
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://docs/resolve4b/resolve4b_still.gd -- <out_dir> [height]

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var out_dir := "user://resolve4b_stills"
var hgt := 1080
var wid := 1920
var scr
var got := {}
var bounds_n := 0
var men_n := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	if args.size() > 1:
		hgt = int(args[1])
	if args.size() > 2:
		wid = int(args[2])
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		# the game starts MAXIMISED (project.godot window/size/mode = 2): the hidden desktop's work area is 1920x1030, so a
		# capture taken that way is not the size asked for. Back to a windowed window of exactly the size the stills are named.
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(wid, hgt))
		DisplayServer.window_set_position(Vector2i(0, 0))
	root.size = Vector2i(wid, hgt)
	for i in 4:
		await process_frame
	print("RESOLVE4B_STILLS window %s viewport %s" % [str(DisplayServer.window_get_size()), str(root.get_visible_rect().size)])
	scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.2
	scr.sound.enabled = false
	scr.seed_override = 7
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	var rs = scr.panels.booth.rs
	var answers := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and Time.get_ticks_msec() - t0 < 260000 and got.size() < 8:
		await process_frame
		_bounds(rs)
		_bell()
		_chip(rs)
		var word := ""
		for c in rs.layer.get_children():
			if c is Panel and absf(c.rotation_degrees) > 1.0 and c.scale.x < 1.05 and c.get_child_count() > 0 and c.get_child(0) is Label:
				word = str((c.get_child(0) as Label).text)
		if word in ["LANDED", "CRIT"] and not got.has("landed"):
			await create_timer(0.05).timeout
			await _shot("landed", "landed")
		if word == "BLOCKED" and not got.has("blocked"):
			await create_timer(0.05).timeout
			await _shot("blocked", "blocked")
		if got.has("landed") and not got.has("count"):
			_count_shot()
		if not got.has("verdict") and got.has("landed") and not rs.playing and scr.state == "continue":
			await create_timer(0.5).timeout
			await _shot("verdict", "verdict")
			scr.panels.booth.history(true)
			await create_timer(0.3).timeout
			await _shot("hist", "history")
			scr.panels.booth.history(false)
		match scr.state:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 3:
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
	print("RESOLVE4B_STILLS done %dx%d %s bounds=%d on_men=%d" % [wid, hgt, str(got.keys()), bounds_n, men_n])
	quit(0)


## the round-so-far count while a round is fought: one still, once a punch has scored (never the opening 0 : 0)
func _count_shot() -> void:
	if got.has("count") or got.has("bell") or scr.hud.round_num[0] == null:
		return
	if int(scr.hud.round_num[0].text) + int(scr.hud.round_num[1].text) <= 0:
		return
	await _shot("count", "count")
	print("RESOLVE4B_BOX count %s : %s  caption '%s'" % [str(scr.hud.round_num[0].text), str(scr.hud.round_num[1].text), str(scr.hud.round_cap.text)])


## the bell: the boxes hold the judges' card and the caption says which number it is
func _bell() -> void:
	if got.has("bell") or not got.has("count"):
		return
	if scr.seen <= 0 or not (scr.G.log[scr.seen - 1] as Dictionary).has("round"):
		return
	await _shot("bell", "bell")
	print("RESOLVE4B_BOX bell %s : %s  caption '%s'  score %s" % [str(scr.hud.round_num[0].text), str(scr.hud.round_num[1].text), str(scr.hud.round_cap.text), str(scr.V.score)])


## the damage chip: a landed number sitting on the hit man's head or body ring (item 5)
func _chip(rs) -> void:
	if got.has("chip"):
		return
	for c in rs.top.get_children():
		if str(c.name) == "DmgChip":
			await _shot("chip", "chip")
			return


func _shot(key: String, name: String) -> void:
	if got.has(key):
		return
	got[key] = "pending"   # marked before the wait: a caller is not entered twice while it saves
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join("exe%d_%s.jpg" % [hgt, name])
	img.save_jpg(path, 0.92)   # the stills that ship are jpg (as docs/resolve4's): light, and full size
	got[key] = path
	print("RESOLVE4B_STILL ", path, " ", img.get_size())


## every piece of the meeting inside the frame and off the men (the S544 check, on the resolve's own boxes)
func _bounds(rs) -> void:
	var men := Rect2(680, 290, 580, 560)
	for n in [rs.layer, rs.dec_box, rs.tick, rs.top]:
		for c in n.get_children():
			if not (c is Control) or not (c as Control).visible:
				continue
			var r: Rect2 = (c as CanvasItem).get_global_transform_with_canvas() * Rect2(Vector2.ZERO, (c as Control).size)
			var vs: Vector2 = (c as Control).get_viewport_rect().size
			if r.end.x > vs.x + 0.5 or r.position.x < -0.5 or r.position.y < -0.5:   # a card entering from below the frame is by design
				bounds_n += 1
				print("BOUNDS %s %s %s" % [str(c.name), str(r), str(n.name)])
			if n == rs.layer and r.intersects((rs as CanvasItem).get_global_transform_with_canvas() * men):
				men_n += 1
				print("ON_MEN %s %s" % [str(c.name), str(r)])
