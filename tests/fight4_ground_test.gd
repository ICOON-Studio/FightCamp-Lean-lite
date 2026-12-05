extends SceneTree
## GROUND1 (S601): the fighters stand ON the canvas in the .exe (owner, 5 Dec: "i see fighters shadow form their feet they are still
## look like they float"). Three checks, each printing its numbers:
## 1. SHAPE - Fight4Shadows.gd's shadow shape is the one tools/pics2d_life_feet.py measures and proto/twohands/f4_shadows.js draws.
## 2. TABLE - for pictures of every size the ring draws (480, 1024, the 2048 x 1024 knockdowns, the one-man layers, the think loop),
##    each planted boot of the table really stands where the picture's alpha has its sole: the shadow touches the sole (gap <= 2 px
##    at the ring's 700 px picture) and the boot is there (an opaque pixel within 2 px of the table's canvas line at its x).
##    Red on main: the 1024 re-renders kept the old 480 renders' rows (gaps up to 103 px) and the knockdowns had no rows.
## 3. HUD - nothing of the screen lies over a boot or its shadow: every picture of the table at the ring's three slides, the
##    think-loop / guard pictures against the HUD of the thinking states (lead, answer, react), every picture against the HUD of
##    the states where a scene plays. GROUND_HUD lines print the boots' bounds and any Control over them.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_ground_test.gd
## GROUND_TEST failures=N

const SCENE := "res://scenes/fight4/Fight4.tscn"
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Shadows := preload("res://scripts/ui/fight4/Fight4Shadows.gd")
const Feet := preload("res://scripts/ui/fight4/Fight4FeetData.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
## the states where a scene plays (the exchange tiles, the duel lane, the big button): those layers are RESOLVE4's rebuild
## (Fight4Tiles / Fight4Resolve); RESOLVE4 turns this on so the same check covers them
const PLAYING_CHECKED := true
const IDLE := ["lead", "lead built", "answer", "react", "pick", "corner"]
const SAMPLE := ["blue_guard_bob", "blue_guard_bob_r2", "blue_back_off", "blue_back_off_r2", "blue_body_cross_blocked", "blue_cross_landed",
	"red_cross_landed_r1", "red_jab_missed", "blue_rear_uppercut_landed", "blue_step_in", "red_step_in", "blue_cross_ko", "red_cross_ko_r1",
	"blue_getup", "layers/blue_ans_blockhigh_blue", "layers/blue_ans_roll_blue", "layers/blue_cross_landed_r1_red",
	"life/life_bodyfeint_blue", "life/life_bodyfeint_red"]

var failures := 0
var scr
var boxes: Array = []        # [Rect2 boot + shadow (global), idle?, picture]
var seen := {}


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	_shape()
	_table()
	var packed = load(SCENE)
	if packed == null:
		_fail("no scene " + SCENE)
		_done()
		return
	scr = packed.instantiate()
	root.add_child(scr)
	await process_frame
	await _hud()
	_done()


func _num(text: String, name: String) -> float:
	var re := RegEx.create_from_string(name + "\\s*(?::=|=)\\s*([0-9.]+)")
	var m := re.search(text)
	return float(m.get_string(1)) if m != null else -1.0


func _shape() -> void:
	var py := FileAccess.get_file_as_string("res://tools/pics2d_life_feet.py")
	var js := FileAccess.get_file_as_string("res://proto/twohands/f4_shadows.js")
	var gd := {"SH_W": Shadows.SH_W, "SH_H": Shadows.SH_H, "SH_MIN": Shadows.SH_MIN, "SH_UP": Shadows.SH_UP}
	var core := {"CORE_PAD": Shadows.CORE_PAD, "CORE_H": Shadows.CORE_H, "CORE_UP": Shadows.CORE_UP, "CORE_A": Shadows.CORE_A, "CORE_SPLIT": Shadows.CORE_SPLIT}
	for k in core:
		var c := _num(js, k)
		print("GROUND_SHAPE %s gd=%s js=%s" % [k, core[k], c])
		if not is_equal_approx(c, core[k]):
			_fail("core shadow %s differs: gd %s, f4_shadows.js %s" % [k, core[k], c])
	for k in gd:
		var a := _num(py, k)
		var b := _num(js, k)
		print("GROUND_SHAPE %s gd=%s py=%s js=%s" % [k, gd[k], a, b])
		if not (is_equal_approx(a, gd[k]) and is_equal_approx(b, gd[k])):
			_fail("shadow shape %s differs: gd %s, tools/pics2d_life_feet.py %s, f4_shadows.js %s" % [k, gd[k], a, b])


## the picture's alpha at 480 units: the lowest opaque row in columns [x0, x1] (units), -1 if none
func _sole(img: Image, x0: float, x1: float) -> float:
	var k := img.get_height() / 480.0
	var best := -1
	for x in range(maxi(0, int(x0 * k)), mini(img.get_width(), int(x1 * k) + 1)):
		for y in range(img.get_height() - 1, -1, -1):
			if img.get_pixel(x, y).a > 100.0 / 255.0:
				best = maxi(best, y)
				break
	return best / k if best >= 0 else -1.0


func _table() -> void:
	var rows: Dictionary = Feet.rows(false)
	var worst := 0.0
	var worst_at := ""
	var n := 0
	for run in SAMPLE:
		if not rows.has(run):
			_fail("TABLE no rows for %s (the shadow layer draws nothing under it)" % run)
			continue
		var frames: Array = rows[run]
		var dir: String = "res://assets/fight4/men/" + (str(run).get_slice("/", 0) + "/" if str(run).contains("/") else "")
		var base: String = str(run).get_slice("/", 1) if str(run).contains("/") else str(run)
		for k in [0, frames.size() / 2, frames.size() - 1]:
			var path: String = dir + "%s_%d.webp" % [base, k]
			var img := Image.load_from_file(ProjectSettings.globalize_path(path))
			if img == null or img.is_empty():
				_fail("TABLE cannot read " + path)
				continue
			var sc := 700.0 / 480.0
			for b in str(frames[k]).split(";", false):
				var v := b.split(",")
				var x := float(v[0])
				var w := float(v[1])
				var g := float(v[2])
				if int(v[3]) > 0:
					continue   # a lifted boot keeps its shadow where it stood: no sole there to touch
				n += 1
				var sole := _sole(img, x - maxf(0.0, w * 0.5 - 1.5), x + maxf(0.0, w * 0.5 - 1.5))   # the boot's own columns (a neighbour past a jump is another run)
				var hw := w * Shadows.SH_W
				var hh := maxf(Shadows.SH_MIN, hw * Shadows.SH_H)
				var top := g - hh * Shadows.SH_UP
				var bot := top + hh
				var gap := 0.0 if sole < 0.0 else (top - sole if top > sole else (sole - bot if bot < sole else 0.0))
				var off := 999.0 if sole < 0.0 else absf(sole - g)   # the boot's lowest pixel is ON the table's canvas line (a stale row: elsewhere)
				var bad := maxf(gap, maxf(0.0, off - 2.0)) * sc
				if bad > worst:
					worst = bad
					worst_at = "%s frame %d boot x %d (gap %.1f px, the boot's sole %.1f px off the line)" % [run, k, int(x), gap * sc, off * sc]
	print("GROUND_TABLE boots=%d worst=%.1f px %s" % [n, worst, worst_at])
	if n == 0 or worst > 2.0:
		_fail("TABLE a shadow misses its boot by %.1f px (bar 2): %s" % [worst, worst_at])


## every boot (and its shadow) of every men's picture, at the ring's slides, in global px; idle = drawn while he thinks
func _boot_boxes() -> void:
	var ring = scr.ring
	var sh = ring.shadows
	var xf: Transform2D = (sh as Control).get_global_transform()
	var rows: Dictionary = Feet.rows(false)
	for run in rows:
		var idle: bool = str(run).begins_with("life/") or str(run).contains("_bob") or str(run).contains("guard")
		var wide: bool = ring.is_wide(str(run).get_slice("/", 1) if str(run).contains("/") else str(run))
		var frames: Array = rows[run]
		var d := "res://assets/fight4/men/" + (str(run).get_slice("/", 0) + "/" if str(run).contains("/") else "")
		var base: String = str(run).get_slice("/", 1) if str(run).contains("/") else str(run)
		var offs: Array = Set.runs()[run][2] if Set.runs().has(run) else []
		for k in frames.size():
			var t := 0.0 if offs.size() < 2 else (float(offs[mini(k, offs.size() - 1)]) - float(offs[0])) / maxf(0.001, float(offs[offs.size() - 1]) - float(offs[0]))
			for m in [ring.slide_m(str(run), t) if not str(run).contains("/") else 0.0]:
				var sz := Vector2(ring.MEN * (2.0 if wide else 1.0), ring.MEN)
				var pos := Vector2(960 - sz.x / 2 - m * ring.PXM, ring.MEN_TOP)
				sh.put("men", d + "%s_%d.webp" % [base, k], pos, sz)
				for r in sh.cores.get("men", []):
					boxes.append([xf * (r as Rect2), idle, "%s_%d core" % [run, k]])
				for b in sh.boots_now():
					var at: Vector2 = b.at
					var r: Rect2 = b.rect
					var box := Rect2(at.x - float(b.w) * 0.5, at.y - 40.0, float(b.w), 40.0).merge(r)
					boxes.append([xf * box, idle, "%s_%d" % [run, k]])
	sh.clear()


func _drawn(c: Control) -> bool:
	if c is Label:
		return (c as Label).text.strip_edges() != ""
	if c is RichTextLabel:
		return (c as RichTextLabel).text.strip_edges() != ""
	if c is TextureRect:
		return (c as TextureRect).texture != null
	if c is ColorRect:
		return (c as ColorRect).color.a > 0.03
	if c is Button or c is Panel or c is PanelContainer:
		return true
	return c.get_class() == "Control" and c.get_script() != null and c.has_method("_draw")


func _check(state: String) -> void:
	var ring = scr.ring
	var idle := IDLE.has(state)
	var over := {}
	var view: Node = ring
	while view.get_parent() != null and view.get_parent() != scr.stage:
		view = view.get_parent()   # the ring's clipping view on the stage (Fight4LookC.ring_view): the ring picture and the men
	var under := true              # what the tree draws before the ring view lies UNDER the men (the stage's backdrop)
	for n in scr.find_children("*", "Control", true, false):
		var c: Control = n
		if c == view:
			under = false
		if under or c == view or view.is_ancestor_of(c) or c.is_ancestor_of(view) or not c.is_visible_in_tree() or c.size == Vector2.ZERO or not _drawn(c):
			continue
		if c.modulate.a < 0.03 or c.self_modulate.a < 0.03:
			continue
		var r := c.get_global_rect().abs()
		if r.size.x < 2.0 or r.size.y < 2.0:   # an empty control (a 0-wide plate) paints nothing
			continue
		for b in boxes:
			if (idle and not b[1]):
				continue
			var q: Rect2 = b[0]
			if r.grow(-1.0).intersects(q):
				var key := "%s (%s)" % [c.name, c.get_class()]
				if not over.has(key):
					over[key] = "%s over %s at %s" % [str(r), b[2], str(q)]
				break
	for k in over:
		if idle or PLAYING_CHECKED:
			_fail("HUD %s: %s covers a boot: %s" % [state, k, over[k]])
		else:
			print("GROUND_HUD_RESOLVE4 %s: %s covers a boot: %s" % [state, k, over[k]])
	print("GROUND_HUD %s controls_over_boots=%d %s" % [state, over.size(), str(over.keys())])


func _hud() -> void:
	scr.beat_s = 0.0
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.choose_level(1)
	scr.start_bout()
	await process_frame
	_boot_boxes()
	var u := Rect2()
	var ui := Rect2()
	for b in boxes:
		u = b[0] if u.size == Vector2.ZERO else u.merge(b[0])
		if b[1]:
			ui = b[0] if ui.size == Vector2.ZERO else ui.merge(b[0])
	print("GROUND_HUD boots+shadows bounds all=%s idle=%s pictures=%d" % [str(u), str(ui), boxes.size()])
	var steps := 0
	var t_start := Time.get_ticks_msec()
	# as fight4_screen_test: frames while the bot thinks (20,000+ headless frames) do not count; a 10 min wall clock stops it
	while scr.state != "end" and steps < 4000 and seen.size() < 8 and Time.get_ticks_msec() - t_start < 600000:
		if scr.state != "think":
			steps += 1
		await process_frame
		var st: String = scr.state
		if not seen.has(st):
			seen[st] = 1
			await process_frame
			_check(st)
		match st:
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 1:
						break
					var c: Dictionary = preload("res://scripts/rules/fight4/F4Data.gd").CARDS[id]
					if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
						h.click_card(id)
						h.calc()
				if not seen.has("lead built"):
					seen["lead built"] = 1
					await process_frame   # what the player sees: the frame after the click (the hand's rebuild is laid out)
					_check("lead built")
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
	print("GROUND_HUD states=%s steps=%d" % [str(seen.keys()), steps])
	if seen.size() < 8:
		_fail("the bout showed only %d of the 8 states (no check of %s)" % [seen.size(), str(["lead", "lead built", "think", "busy", "continue", "answer", "react", "corner"].filter(func(s): return not seen.has(s)))])


func _done() -> void:
	print("GROUND_TEST failures=%d" % failures)
	if is_instance_valid(scr) and scr.state == "think":   # never quit while the bot's thread runs (a live thread at quit crashed it)
		var t := Time.get_ticks_msec()
		while scr.state == "think" and Time.get_ticks_msec() - t < 20000:
			await process_frame
	quit(1 if failures > 0 else 0)
