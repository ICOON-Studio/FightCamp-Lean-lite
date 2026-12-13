extends SceneTree
## F2LAYOUT2 (S622), the VISUAL gate: the new fight's real screen (scenes/fight2/Fight2.tscn, the men in the 3D cage) at the page's own
## moments (docs/f2layout1/*_new.jpg): docs/f2layout2/moments.json holds each one's fighters, seed and picks, found by
## tools/fight2/layout_check.mjs --list (the rules are the page's, so the same picks are the same bout). x_* = the page check's other
## moments: printed, no need of a page still.
## On the never-shown desktop only, through the slot:
##   python ops/Tools/godot_slot.py run --who f2layout2 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight2_stills.gd -- docs/f2layout2 oldtitle [only=02_turn_mid,road] [boxes]
## bout=kick,box,25 instead plays that whole bout (the picks of tools/fight2_film.gd) and reads every third picture of it, the men
## punching, falling and getting up: PLAYED <pictures> read, <pictures> with a control over a man or a man off the screen.
## Writes game_<name>.png and prints for each: BOUNDS (the controls that leave 1920 x 1080, or whose words are cut), OVERLAPS (pairs of
## visible controls that lie over each other, and controls over a man: the box of every bone AS DRAWN, with the flesh round it, watched
## for two seconds) and MEN (the two boxes, px). Ends FIGHT2 STILLS bounds=<n> overlaps=<n>.
## The walker (pieces, overlaps) is static: tests/fight2_screen_test.gd runs it headless at every decision.

const SCENE := "res://scenes/fight2/Fight2.tscn"
const DIR := "user://fight2_stills/"
const MOMENTS := "res://docs/f2layout2/moments.json"
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Run := preload("res://scripts/rules/fight2/F2Run.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const SCREEN := Rect2(0, 0, 1920, 1080)
const BACK := ["Stage3D", "Host", "Fx", "Floor", "Shade", "Ring"]   # the picture itself and what darkens it: not a control over the men
const TOUCH := 2.0          # px two boxes may share
const WATCH_MS := 2000
## the flesh round a bone (m): the first word that is in the bone's name
const FLESH := [["Head", 0.11], ["Neck", 0.08], ["Hand", 0.07], ["Thumb", 0.03], ["Index", 0.03], ["Middle", 0.03], ["Ring", 0.03], ["Little", 0.03], ["Toe", 0.08],
	["Foot", 0.07], ["LowerLeg", 0.07], ["UpperLeg", 0.10], ["LowerArm", 0.06], ["UpperArm", 0.08], ["Shoulder", 0.10], ["Chest", 0.14], ["Spine", 0.13], ["Hips", 0.14]]

var out := "docs/f2layout2"
var only: PackedStringArray = []
var boxes := false
var bouts: Array = []       # bout=me,him,seed: a whole bout watched picture by picture
var bad := 0
var over := 0
var _bones := [{}, {}]      # each man's bones as last drawn (name -> world place)


func _initialize() -> void:
	_main()


func _main() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("only="):
			only = a.substr(5).split(",")
		elif a == "boxes":
			boxes = true
		elif a.begins_with("bout="):
			bouts.append(a.substr(5).split(","))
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
	for b in bouts:
		await _whole(b[0], b[1], int(b[2]))
	for m in JSON.parse_string(FileAccess.get_file_as_string(MOMENTS)):
		if _wanted(m.name) and bouts.is_empty():
			await _moment(m)
	if only.has("fighter"):
		var u := _open(21)
		await _frames(20)
		await _shot("fighter", u)
		u.queue_free()
		await _frames(3)
	if only.has("reward") or only.has("road"):
		await _run_screens()
	if only.has("title"):
		await _title()
	print("FIGHT2 STILLS bounds=%d overlaps=%d" % [bad, over])
	quit(1 if bad + over > 0 else 0)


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


func _ms(n: int) -> void:
	var t := Time.get_ticks_msec()
	while Time.get_ticks_msec() - t < n:
		await process_frame


func _moment(m: Dictionary) -> void:
	var u := _open(int(m.seed))
	u.ring.fast = true
	await _frames(3)
	u.start({"me": m.me, "him": m.him, "build": Builds.data().BUILDS[m.me].duplicate(true), "mind": "novice"})
	var t0 := Time.get_ticks_msec()
	for i in m.picks.size():
		while not u.live and u.s.over == null and Time.get_ticks_msec() - t0 < 240000:
			await process_frame
		if i == m.picks.size() - 1 and str(m.state).begins_with("bout_end"):
			u.ring.fast = false   # the last exchange plays: the man knocked out lies there
		var p: Dictionary = m.picks[i]
		u.choose({"k": p.k, "u": int(p.u)} if p.has("u") else {"k": p.k})
	while not u.live and (u.s.over == null or u.find_child("End", true, false) == null) and Time.get_ticks_msec() - t0 < 240000:
		await process_frame
	print("%s: %s v %s seed %d, %d picks, round %d n %d %s" % [m.name, m.me, m.him, int(m.seed), m.picks.size(), int(u.s.round), int(u.s.n), str(u.s.phase)])
	u.ring.fast = false
	_watch(u)
	if m.has("place"):
		u.s.ground.place = str(m.place)   # no test deck takes the back: the mount with the place changed, as the page's check does
		u.ring.place({"ground": {"top": "A", "place": str(m.place)}})
		u.draw_hud()
	if m.get("open_log", false):
		var b := u.find_child("WholeLog", true, false) as Button
		if b != null:
			b.pressed.emit()
	await _ms(4000)   # the men reach the place, the camera its shot
	if m.has("hover"):
		var hand: Array = u.s.f.A.hand
		var c: Control = u.hud.hand.cards[int(hand[int(hand.size() * float(m.hover))].u)]
		c.mouse_entered.emit()
		await _ms(400)
	await _shot(m.name, u, true)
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


## a whole bout at real speed: every third picture, every control against both men
func _whole(me: String, him: String, seed: int) -> void:
	var u := _open(seed)
	await _frames(5)
	u.set_speed(1.0)
	u.start({"me": me, "him": him, "build": Builds.data().BUILDS[me].duplicate(true), "mind": "amateur"})
	await _frames(5)
	_watch(u)
	var rng: Dictionary = MDRng.make_rng(seed * 31 + 7)
	var n := 0
	var read := 0
	var hit := 0
	var why := {}
	var tall := [INF, 0.0]
	var opened := 0
	var ended := 0
	while ended < 240:
		await process_frame
		n += 1
		ended += 1 if u.s.over != null and u.find_child("End", true, false) != null else 0
		opened = opened + 1 if u.live else 0
		if opened > 30:   # your pick, after the buttons open
			opened = 0
			u.choose(Bots.think(u.s, rng))
		if n % 3 != 0:
			continue
		read += 1
		var P := pieces(u)
		var bad_: Array = overlaps(P)
		for i in 2:
			var box: Variant = _man(u, i)
			if box == null:
				continue
			if u.ring.s.ground == null and u.live:
				tall = [minf(tall[0], box.size.y), maxf(tall[1], box.size.y)]
			if not SCREEN.encloses(box):
				bad_.append("%s off the screen" % ["your man", "his man"][i])
			for p in P:
				if _hit(p.r, box):
					bad_.append("%s over %s" % [p.n, ["your man", "his man"][i]])
		if not bad_.is_empty():
			hit += 1
			var place := str(u.ring.s.ground.place) if u.ring.s.ground != null else str(u.ring.s.range)
			for b in bad_:
				var k := "%s (%s, after '%s')" % [b, place, str(u.lines[-1].t) if not u.lines.is_empty() else ""]
				why[k] = int(why.get(k, 0)) + 1
			if hit <= 6:
				await RenderingServer.frame_post_draw
				root.get_texture().get_image().save_png(out.path_join("bad_%s_%s_%d_%d.png" % [me, him, seed, hit]))
	over += hit
	var keys: Array = why.keys()
	keys.sort_custom(func(a, b): return why[a] > why[b])
	for k in keys.slice(0, 20):
		print("  %dx %s" % [why[k], k])
	print("PLAYED %s v %s seed %d: %d pictures read, %d with a control over a man, over another control, or a man off the screen; standing men %d to %d px" % [me, him, seed, read, hit, tall[0], tall[1]])
	u.queue_free()
	await _frames(5)


func _shot(tag: String, u: Control, men := false) -> void:
	var M: Array = await _men(u) if men else []
	await RenderingServer.frame_post_draw
	var im := root.get_texture().get_image()
	if boxes:
		for r in M:
			_rim(im, r)
	im.save_png(out.path_join("game_%s.png" % tag))
	var off: Array = []
	_bounds(u, off)
	if men:
		off.append_array(cuts(u))
		for r in M:
			if not SCREEN.encloses(r):
				off.append("a man %s" % r)
		if M.is_empty():
			off.append("no men in the picture")
	bad += off.size()
	print("BOUNDS %s n=%d %s" % [tag, off.size(), str(off.slice(0, 6)) if not off.is_empty() else ""])
	if not men:
		return
	var P := pieces(u)
	var hits := overlaps(P)
	for p in P:
		for i in M.size():
			if _hit(p.r, M[i]):
				hits.append("%s over %s" % [p.n, ["your man", "his man"][i]])
	over += hits.size()
	print("OVERLAPS %s n=%d %s" % [tag, hits.size(), str(hits.slice(0, 14)) if not hits.is_empty() else ""])
	print("MEN %s %s" % [tag, " | ".join(M.map(func(r): return "%d,%d to %d,%d" % [r.position.x, r.position.y, r.end.x, r.end.y]))])


static func _rim(im: Image, r: Rect2) -> void:
	var a := Rect2i(r).intersection(Rect2i(0, 0, im.get_width(), im.get_height()))
	for e in [Rect2i(a.position, Vector2i(a.size.x, 2)), Rect2i(a.position.x, a.end.y - 2, a.size.x, 2), Rect2i(a.position, Vector2i(2, a.size.y)), Rect2i(a.end.x - 2, a.position.y, 2, a.size.y)]:
		im.fill_rect(e, Color.MAGENTA)


# ---- the two men on the screen -----------------------------------------------------------------------------------------
func _watch(u: Control) -> void:
	_bones = [{}, {}]
	if u.ring.pc == null or not u.ring.pc.ready3d():
		return
	for i in 2:
		var sk: Skeleton3D = u.ring.pc.stage.boxers[i]["skel"]
		sk.skeleton_updated.connect(_drawn.bind(i, sk))


## read when the skeleton is done with the frame: every layer that bends it has run
func _drawn(i: int, sk: Skeleton3D) -> void:
	for b in sk.get_bone_count():
		_bones[i][sk.get_bone_name(b)] = sk.global_transform * sk.get_bone_global_pose(b).origin


## both men's boxes over two seconds of waiting (they sway)
func _men(u: Control) -> Array:
	var got: Array = [null, null]
	var t := Time.get_ticks_msec()
	while Time.get_ticks_msec() - t < WATCH_MS:
		await process_frame
		for i in 2:
			var r: Variant = _man(u, i)
			if r != null:
				got[i] = r if got[i] == null else (got[i] as Rect2).merge(r)
	return got.filter(func(x): return x != null)


func _man(u: Control, i: int) -> Variant:
	var B: Dictionary = _bones[i]
	if B.is_empty():
		return null
	var pc: Control = u.ring.pc
	var cam: Camera3D = pc.stage.camera
	var pts: Array = B.keys().map(func(k): return [B[k], _flesh(str(k))])
	if B.has("Head") and B.has("Neck"):   # the crown: the head's bone is at the base of the skull
		pts.append([B.Head + (B.Head - B.Neck).normalized() * 0.14, 0.09])
	var box: Variant = null
	for p in pts:
		if float(p[1]) <= 0.0 or cam.is_position_behind(p[0]):
			continue
		var c := cam.unproject_position(p[0])
		var d: float = c.distance_to(cam.unproject_position((p[0] as Vector3) + cam.global_basis.x * float(p[1])))
		var r := Rect2(c - Vector2(d, d), Vector2(d, d) * 2.0)
		box = r if box == null else (box as Rect2).merge(r)
	return pc.get_global_transform() * (box as Rect2)


static func _flesh(bone: String) -> float:
	for f in FLESH:
		if bone.contains(f[0]):
			return float(f[1])
	return 0.0


# ---- the controls ------------------------------------------------------------------------------------------------------
## what stands on the screen on its own: a thing that draws with nothing drawn round it (a panel, a lone line of words), a group that
## says it is one thing (meta "piece"), and every button. [{n: name, r: rect, i: index, in: the pieces it is inside, up}]
static func pieces(u: Control) -> Array:
	var P: Array = []
	_walk(u, [], SCREEN.grow(4000.0), P)
	return P


static func _walk(n: Node, inside: Array, clip: Rect2, P: Array) -> void:
	if n is SubViewport or BACK.has(str(n.name)):
		return
	if n is Control:
		var c := n as Control
		if not c.visible or c.modulate.a < 0.05:
			return
		var r := c.get_global_rect().intersection(clip)
		var big := r.size.x > 1900.0 and r.size.y > 1000.0
		if not big and r.size.x > TOUCH and r.size.y > TOUCH and (c.has_meta("piece") or c is Button or (inside.is_empty() and _draws(c))):
			P.append({"n": str(c.name) if not str(c.name).begins_with("@") else "%s in %s" % [_words(c), c.get_parent().name], "r": r, "i": P.size(), "in": inside.duplicate(), "up": c.has_meta("up")})
			inside = inside + [P.size() - 1]
		if c.clip_contents or c is ScrollContainer:
			clip = r
	for ch in n.get_children():
		_walk(ch, inside, clip, P)


static func _words(c: Control) -> String:
	return "'%s'" % str(c.get("text")).left(24) if c is Label or c is RichTextLabel else c.get_class()


static func _draws(c: Control) -> bool:
	if c is Label:
		return (c as Label).text != ""
	if c is RichTextLabel:
		return (c as RichTextLabel).get_parsed_text() != ""
	if c is TextureRect:
		return (c as TextureRect).texture != null
	if c is Panel:
		var st := c.get_theme_stylebox("panel") as StyleBoxFlat
		return st == null or st.bg_color.a > 0.02 or st.border_width_left + st.border_width_top > 0
	return c.get_script() != null and c.has_method("_draw")


static func _hit(a: Rect2, b: Rect2) -> bool:
	var x := a.intersection(b)
	return x.size.x > TOUCH and x.size.y > TOUCH


## pairs that lie over each other; the card that stands up may lean over its neighbours in the hand
static func overlaps(P: Array) -> Array:
	var hits: Array = []
	for a in P:
		for b in P:
			if a.i >= b.i or a.in.has(b.i) or b.in.has(a.i) or not _hit(a.r, b.r):
				continue
			if str(a.n).begins_with("Card_") and str(b.n).begins_with("Card_") and (a.up or b.up):
				continue
			hits.append("%s x %s" % [a.n, b.n])
	return hits


## lines of words wider than their own box (a line that ends in ... on purpose says so: meta "trim")
static func cuts(n: Node) -> Array:
	var bad_: Array = []
	if n is SubViewport or BACK.has(str(n.name)) or (n is Control and not (n as Control).visible):
		return bad_
	if n is Label and not n.has_meta("trim"):
		var l := n as Label
		var f := l.get_theme_font("font")
		var px := l.get_theme_font_size("font_size")
		if l.autowrap_mode == TextServer.AUTOWRAP_OFF:
			if f.get_string_size(l.text, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x > l.size.x + 2.0:
				bad_.append("cut: '%s'" % l.text)
		elif l.max_lines_visible < 0 and l.get_line_count() * l.get_line_height() > l.size.y + 6.0:
			bad_.append("cut: '%s'" % l.text)
	for ch in n.get_children():
		bad_.append_array(cuts(ch))
	return bad_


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
