extends SceneTree
## RESOLVE3 (S600): NOTHING CUT - the critic of RESOLVE2 (docs/resolve2/critic_review.md item 3: "Add a test that fails when any
## label's text overflows its box in the .exe"; seen: the beat line "...FOR 3 TO THE H", chips "STOPPE...", HISTORY one word a row).
## Plays exchanges of the real fight screen (a scripted player through the same functions the buttons call, the beats played at a
## fast pace so the resolve draws them) at 1920x1080 and at his 1680x945 window, and on every 4th frame reads every visible Label,
## RichTextLabel and Button of the beat line, the booth, the strip and the HISTORY panel (opened after the last exchange):
##   CUT   a label whose text is wider / taller than its box while it clips or trims, a text ending in "..." or the ellipsis,
##         a wrapped label that shows fewer lines than it has, a RichTextLabel whose content is bigger than its clipped box
## FIGHT4_RESOLVE_FIT PASS|FAIL sizes=2 frames=F labels=L cut=N (the first 12 cuts printed), quits 1 on a cut.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_resolve_fit_test.gd

const SCENE := "res://scenes/fight4/Fight4.tscn"
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const DATA := preload("res://scripts/rules/fight4/F4Data.gd")
const EXCH := 8
## the parts of the screen this check reads (the resolve, the booth, the strip, the history) - by script file
const OWN := ["Fight4Resolve.gd", "Fight4Booth.gd", "Fight4BoothHist.gd", "Fight4Tiles.gd", "Fight4Beats.gd"]

var cut := 0
var frames := 0
var labels := 0
var seen := {}
var census := {}
var scr


func _initialize() -> void:
	for sz in [Vector2i(1920, 1080), Vector2i(1680, 945)]:
		await _one(sz)
	var ok: bool = cut == 0 and frames > 50 and labels > 100
	print("FIT census ", census)
	print("FIGHT4_RESOLVE_FIT %s sizes=2 frames=%d labels=%d cut=%d" % ["PASS" if ok else "FAIL", frames, labels, cut])
	quit(0 if ok else 1)


func _one(sz: Vector2i) -> void:
	root.size = sz
	scr = load(SCENE).instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.03   # fast, but above 0: the resolve plays its beats (the line, the pair, the stamp)
	scr.sound.enabled = false
	scr.seed_override = 4242
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.choose_level(1)
	scr.start_bout()
	var steps := 0
	var t0 := Time.get_ticks_msec()
	while scr.state != "end" and scr.exchanges < EXCH and steps < 40000 and Time.get_ticks_msec() - t0 < 300000:
		steps += 1
		await process_frame
		if steps % 4 == 0:
			_scan(scr, "%dx%d %s" % [sz.x, sz.y, scr.state])
		match str(scr.state):
			"lead":
				var h = scr.lead_ui
				h.calc()
				for id in scr.G.f[0].list:
					if h.st.combo.size() >= 3:
						break
					var c: Dictionary = DATA.CARDS[id]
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
	var bo = _find(scr, "history")
	if bo != null:
		bo.history(true)
		for i in 6:
			await process_frame
		_scan(scr, "%dx%d history" % [sz.x, sz.y])
		bo.history(false)
	root.remove_child(scr)
	scr.queue_free()
	await process_frame


func _find(n: Node, method: String):
	if n.has_method(method) and n.get_script() != null and str(n.get_script().resource_path).ends_with("Fight4Booth.gd"):
		return n
	for c in n.get_children():
		var r = _find(c, method)
		if r != null:
			return r
	return null


## which part of the screen drew this node: the resolve, the booth / its HISTORY, a strip tile - or the file of the nearest script
func _owner_file(n: Node) -> String:
	var p: Node = n
	var f0 := ""
	while p != null:
		var nm := str(p.name)
		if nm.begins_with("Tile") and nm.substr(4).is_valid_int() or nm == "ExchangeHead":
			return "Fight4Tiles.gd"
		if p.get_script() != null:
			var f: String = str(p.get_script().resource_path).get_file()
			if f in OWN:
				return f
			if f0 == "" and f != "":
				f0 = f
		p = p.get_parent()
	return f0


func _scan(n: Node, tag: String) -> void:
	frames += 1
	for c in n.find_children("*", "Control", true, false):
		if not (c is Label or c is RichTextLabel or c is Button) or not c.is_visible_in_tree():
			continue
		var of := _owner_file(c)
		census[of] = int(census.get(of, 0)) + 1
		if OS.get_environment("FIT_ALL") == "" and not (of in OWN):
			continue
		var why := _cut_of(c)
		labels += 1
		if why != "":
			var key := "%s|%s|%s" % [tag.get_slice(" ", 0), of, why]
			if not seen.has(key):
				seen[key] = 1
				cut += 1
				if cut <= 40:
					print("CUT %s %s %s" % [tag, of, why])


## how wide the words are drawn (a Label: its text at its font; else its box)
func _need_w(c: Control) -> float:
	if c is Label and (c as Label).autowrap_mode == TextServer.AUTOWRAP_OFF:
		var w := 0.0
		for line in str(c.text).split("\n"):
			w = maxf(w, c.get_theme_font("font").get_string_size(line, HORIZONTAL_ALIGNMENT_LEFT, -1, c.get_theme_font_size("font_size")).x)
		return w + 4.0
	return c.size.x


## "" when the text fits its box, else what is cut
func _cut_of(c: Control) -> String:
	var t: String = (c as RichTextLabel).get_parsed_text() if c is RichTextLabel else str(c.text)
	t = t.strip_edges()
	if t == "" or c.size.x < 2 or c.modulate.a < 0.05:
		return ""
	if t.ends_with("...") or t.ends_with(String.chr(8230)):
		return "dots: \"%s\"" % t.left(60)
	var g := c.get_global_rect().grow(-2.0)
	var a: Node = c.get_parent()
	while a is Control:
		var box := Rect2(g.position, Vector2(minf(g.size.x, _need_w(c)), g.size.y))
		var ar := (a as Control).get_global_rect()
		if a is ScrollContainer:   # scrolled out of view is not cut: only the sides count
			ar = Rect2(ar.position.x, box.position.y, ar.size.x, box.size.y)
		if (a as Control).clip_contents and not ar.encloses(box):
			return "outside its clipping box %s %s in %s: \"%s\"" % [str(a.name), str(box), str(ar), t.left(60)]
		a = a.get_parent()
	if c is RichTextLabel:
		var r := c as RichTextLabel
		if r.fit_content and r.autowrap_mode != TextServer.AUTOWRAP_OFF:
			return ""
		if r.get_content_height() > r.size.y + 3.0 and not r.scroll_active:
			return "rich tall %d>%d: \"%s\"" % [r.get_content_height(), int(r.size.y), t.left(60)]
		if r.autowrap_mode == TextServer.AUTOWRAP_OFF and r.get_content_width() > r.size.x + 3.0:
			return "rich wide %d>%d: \"%s\"" % [r.get_content_width(), int(r.size.x), t.left(60)]
		return ""
	var f: Font = c.get_theme_font("font")
	var fs: int = c.get_theme_font_size("font_size")
	var trims: bool = (c.clip_text if "clip_text" in c else false) or int(c.text_overrun_behavior) != TextServer.OVERRUN_NO_TRIMMING
	if c is Label and (c as Label).autowrap_mode != TextServer.AUTOWRAP_OFF:
		var l := c as Label
		if l.get_visible_line_count() < l.get_line_count():
			return "lines %d<%d: \"%s\"" % [l.get_visible_line_count(), l.get_line_count(), t.left(60)]
		return ""
	if not trims:
		return ""
	var w := 0.0
	for line in t.split("\n"):
		w = maxf(w, f.get_string_size(line, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x)
	var pad := 0.0
	if c is Button:
		var sb: StyleBox = c.get_theme_stylebox("normal")
		pad = sb.get_minimum_size().x if sb != null else 0.0
	if w + pad > c.size.x + 2.0:
		return "wide %d>%d: \"%s\"" % [int(w + pad), int(c.size.x), t.left(60)]
	return ""
