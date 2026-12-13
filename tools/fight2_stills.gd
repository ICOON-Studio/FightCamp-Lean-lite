extends SceneTree
## FIGHT2PORT3B (S621), the VISUAL gate: the new fight's real screen (scenes/fight2/Fight2.tscn, the men in the 3D cage) at the moments
## the page's own stills show (docs/fight2port3/page_*.png): the same fighters, seed and picks, so each pair is the same decision.
## On the never-shown desktop only, through the slot:
##   python ops/Tools/godot_slot.py run --who fight2port3b -- python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight2_stills.gd -- docs/fight2port3 oldtitle [only=turn,ask]
## Writes game_<name>.png, prints one BOUNDS line a still (n = the controls that leave 1920 x 1080) and FIGHT2 STILLS bounds=<n>.

const SCENE := "res://scenes/fight2/Fight2.tscn"
const DIR := "user://fight2_stills/"
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Run := preload("res://scripts/rules/fight2/F2Run.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
## name, you, him, seed, your picks before the still
const BOUTS := [["turn", "wres", "bjj", 21, 5], ["tip", "wres", "bjj", 21, 5], ["ask", "wres", "bjj", 21, 14], ["ground", "wres", "bjj", 21, 24],
	["nomove", "wres", "bjj", 21, 8], ["his", "wres", "bjj", 22, 21], ["pick", "bjj", "wres", 21, 3], ["end", "wres", "bjj", 21, 99]]
const SCREEN := Rect2(0, 0, 1920, 1080)

var out := "docs/fight2port3"
var only: PackedStringArray = []
var bad := 0


func _initialize() -> void:
	_main()


func _main() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("only="):
			only = a.substr(5).split(",")
		elif a == "oldtitle":
			pass   # TitleScreen: the old fight does not open over the title
		else:
			out = a
	DirAccess.make_dir_recursive_absolute(out)
	DirAccess.make_dir_recursive_absolute(DIR)
	root.mode = Window.MODE_WINDOWED
	root.borderless = true   # a framed window is cut to the desktop's work area: 1009 px high
	root.size = Vector2i(1920, 1080)
	await process_frame
	root.size = Vector2i(1920, 1080)
	await process_frame
	print("window ", root.size)
	if DisplayServer.get_name() == "headless":
		print("needs a picture: run it on the hidden desktop")
		quit(1)
		return
	for f in ["fight2_build.json", "fight2_run.json"]:
		if FileAccess.file_exists(DIR + f):
			DirAccess.remove_absolute(DIR + f)
	if _wanted("fighter"):
		var u := _open(21)
		await _frames(20)
		await _shot("fighter", u)
		u.queue_free()
		await _frames(3)
	for b in BOUTS:
		if _wanted(b[0]):
			await _bout(b)
	if _wanted("reward") or _wanted("road"):
		await _run_screens()
	if _wanted("title"):
		await _title()
	print("FIGHT2 STILLS bounds=%d" % bad)
	quit(1 if bad > 0 else 0)


func _wanted(n: String) -> bool:
	return only.is_empty() or only.has(n)


func _open(seed: int) -> Control:
	var u: Control = load(SCENE).instantiate()
	u.seed_fix = seed
	u.save_dir = DIR
	root.add_child(u)
	return u


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _bout(b: Array) -> void:
	var u := _open(b[3])
	u.ring.fast = true
	await _frames(3)
	u.start({"me": b[1], "him": b[2], "build": Builds.data().BUILDS[b[1]].duplicate(true), "mind": "amateur"})
	var rng: Dictionary = MDRng.make_rng(int(b[3]) * 31 + 7)
	var n := 0
	var t0 := Time.get_ticks_msec()
	while true:
		while not u.live and u.s.over == null and Time.get_ticks_msec() - t0 < 240000:
			await process_frame
		if u.s.over != null or n >= int(b[4]):
			break
		u.choose(Bots.think(u.s, rng))
		n += 1
	print("%s: %d picks, round %d n %d %s" % [b[0], n, int(u.s.round), int(u.s.n), str(u.s.phase)])
	u.ring.fast = false
	var t1 := Time.get_ticks_msec()
	while Time.get_ticks_msec() - t1 < 4000:   # the men reach the place, the camera its shot
		await process_frame
	if b[0] == "tip":
		var best: Dictionary = {}
		var most := -1
		for c in u.s.f.A.hand:
			var k: int = Peek.helps(u.s, "A", c).size()
			if k > most:
				most = k
				best = c
		var card: Button = u.hud.hand.cards[int(best.u)]
		u.hud.hand._over(card, best, true)
		u.tips.show_for(card)
		await _frames(20)
	await _shot(b[0], u)
	u.queue_free()
	await _frames(5)


func _run_screens() -> void:
	var r: Dictionary = Run.new_run("box", 23)
	Run.result(r, true)
	var f := FileAccess.open(DIR + "fight2_run.json", FileAccess.WRITE)
	f.store_string(JSON.stringify(r))
	f.close()
	var u := _open(23)
	await _frames(5)
	for n in ["Run", "Take_" + str(r.owe.offer[0]), "Up_power", "Up_tech"]:
		(u.find_child(n, true, false) as Button).pressed.emit()
		await _frames(2)
	u.runs._point({"id": r.owe.offer[0]})
	await _frames(10)
	if _wanted("reward"):
		await _shot("reward", u)
	(u.find_child("GoOn", true, false) as Button).pressed.emit()
	await _frames(10)
	if _wanted("road"):
		await _shot("road", u)
	u.queue_free()
	await _frames(3)


func _title() -> void:
	var stub := GDScript.new()
	stub.source_code = "extends Control\nvar save_path := \"user://fight2_no_save.json\"\nfunc act(_a, _b):\n\tpass\n"
	stub.reload()
	var main: Control = stub.new()
	main.size = Vector2(1920, 1080)
	root.add_child(main)
	var title: Control = load("res://scripts/ui/TitleScreen.gd").new()
	main.add_child(title)
	title.build(main)
	await _frames(120)
	var item: Button = title.find_child("Fight2", true, false)
	item.mouse_entered.emit()
	await _frames(40)
	await _shot("title", title)
	main.queue_free()
	await _frames(3)


func _shot(tag: String, u: Control) -> void:
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out.path_join("game_%s.png" % tag))
	var off: Array = []
	_bounds(u, off)
	bad += off.size()
	print("BOUNDS %s n=%d %s" % [tag, off.size(), str(off.slice(0, 6)) if not off.is_empty() else ""])


## every visible control that leaves the screen; inside a clipped box or a scroll area only the box counts
func _bounds(n: Node, off: Array) -> void:
	if n is SubViewport:
		return
	if n is Control:
		var c := n as Control
		if not c.is_visible_in_tree():
			return
		var r := c.get_global_rect()
		if c.name != "Art" and r.size.x > 1.0 and r.size.y > 1.0 and not SCREEN.grow(1.0).encloses(r):
			off.append("%s %s" % [c.name, r])
		if c.clip_contents or c is ScrollContainer:
			return
	for ch in n.get_children():
		_bounds(ch, off)
