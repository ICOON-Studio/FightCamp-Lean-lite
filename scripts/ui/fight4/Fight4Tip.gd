extends Control
## TIPS1 (S596, the owner playing the .exe: "your tooltips are crap they hinder things and visually shit"): THE fight screen's
## hover panel - our own node, never Godot's built-in tooltip. One per screen (Fight4Screen.build adds it on top of the stage).
## Opaque, Kit colours / sizes / radius only (HUDFX2 restyles it in Fight4Kit), at most Kit.TIP_W wide; shows after
## Kit.TIP_DELAY s of hover, hides at once on exit; the panel takes no mouse, so it never flickers.
## WHERE: never over what he is choosing - "up" (cards, slots): above the control, or above its anchor (a card's sub-button
## opens above its card; a plate's chip opens above its plate); "down" (the score bug, the range, the beat row); "side".
## Always clamped inside the stage and the window he sees (1920x1080, his 1920x945).
## WHAT (a text, or a Callable that returns one, read at hover; Kit.say runs over it):
##   "# Title"               the title line
##   "LABEL|value[|tone]"    a total: label left, value right, big (tone: grn red gold org pur dim txt)
##   "  label|+6"            a part of the total above it, small and indented: + green, - red
##   anything else           a short line in small print ("- " in front is dropped)
## A row too long for one line puts its value on the line under its label.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const META := "f4tip"
const TONES := {"grn": Kit.GRN, "red": Kit.RED, "gold": Kit.GOLD, "org": Kit.ORG, "pur": Kit.PUR, "dim": Kit.DIM, "txt": Kit.TXT}

static var cur = null   # the live screen's tip layer

var panel: PanelContainer
var box: VBoxContainer
var timer: Timer
var wait: Control = null
var on: Control = null
var shown := 0          # how many times a panel opened (the test reads it)
var _opened_at := Vector2(-1, -1)   # HUDC3: the mouse when the panel opened (a test's show_for never moves it)


## the help of a control: its spec, read the way the panel reads it ("" = none)
static func text_of(c: Control) -> String:
	if not c.has_meta(META):
		return ""
	var spec: Variant = c.get_meta(META)
	return Kit.say(str(spec.call()) if spec is Callable else str(spec))


## give a control its help (tooltip_text stays empty). side: up | down | side. anchor: place it against this control's rect.
static func attach(c: Control, spec: Variant, side: String = "up", anchor: Control = null) -> void:
	c.tooltip_text = ""
	if spec == null or (spec is String and str(spec) == ""):
		if c.has_meta(META):
			c.remove_meta(META)
		return
	c.set_meta(META, spec)
	c.set_meta(META + "_side", side)
	if anchor != null:
		c.set_meta(META + "_anchor", anchor)
	if c.mouse_filter == Control.MOUSE_FILTER_IGNORE:
		c.mouse_filter = Control.MOUSE_FILTER_PASS
	if not c.has_meta(META + "_wired"):
		c.set_meta(META + "_wired", true)
		c.mouse_entered.connect(func():
			if is_instance_valid(cur):
				cur.enter(c))
		c.mouse_exited.connect(func():
			if is_instance_valid(cur):
				cur.leave(c))
		c.tree_exiting.connect(func():
			if is_instance_valid(cur):
				cur.leave(c))


func build() -> void:
	name = "Fight4Tip"
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel = PanelContainer.new()
	var st := Kit.style(Kit.PAN, Kit.EDGE, Kit.TIP_R, 2)
	st.shadow_color = Kit.TIP_SHADOW
	st.shadow_size = 10
	st.shadow_offset = Vector2(0, 4)
	st.content_margin_left = Kit.TIP_PAD.x
	st.content_margin_right = Kit.TIP_PAD.x
	st.content_margin_top = Kit.TIP_PAD.y
	st.content_margin_bottom = Kit.TIP_PAD.y
	panel.add_theme_stylebox_override("panel", st)
	panel.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.visible = false
	add_child(panel)
	box = VBoxContainer.new()
	box.add_theme_constant_override("separation", 3)
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.add_child(box)
	timer = Timer.new()
	timer.one_shot = true
	timer.timeout.connect(_due)
	add_child(timer)
	cur = self


## HUDC3 (owner 3 Dec: a tile's panel "stays open over it"): a panel whose control is gone, hidden, or no longer under a mouse
## that has moved since it opened closes on the next frame - a redraw that hides or frees the control sends no mouse_exited.
func _process(_d: float) -> void:
	if not panel.visible:
		return
	if not is_instance_valid(on) or not on.is_visible_in_tree():
		hide_tip()
		return
	var m := get_global_mouse_position()
	if m != _opened_at and not on.get_global_rect().grow(2.0).has_point(m):
		hide_tip()


func _exit_tree() -> void:
	if cur == self:
		cur = null


func enter(c: Control) -> void:
	if panel.visible and on != c:   # moving from one card to the next: the next one at once, no blink
		show_for(c)
		return
	wait = c
	timer.start(Kit.TIP_DELAY)


func leave(c: Control) -> void:
	if wait == c:
		timer.stop()
		wait = null
	if on == c:
		hide_tip()


func hide_tip() -> void:
	panel.visible = false
	on = null


func _due() -> void:
	if is_instance_valid(wait) and wait.is_inside_tree() and wait.is_visible_in_tree():
		show_for(wait)
	wait = null


## open the panel for c now (the timer calls it; the test calls it straight)
func show_for(c: Control) -> void:
	var text := text_of(c)
	if text == "":
		hide_tip()
		return
	_fill(text)
	panel.reset_size()
	var sz := panel.get_combined_minimum_size()
	panel.size = sz
	var a: Control = c
	if c.has_meta(META + "_anchor") and is_instance_valid(c.get_meta(META + "_anchor")):
		a = c.get_meta(META + "_anchor")
	var r := c.get_global_rect()
	var ar := a.get_global_rect()
	panel.global_position = place(r, ar, sz, frame(), str(c.get_meta(META + "_side", "up")), keep_out())
	panel.visible = true
	on = c
	shown += 1
	_opened_at = get_global_mouse_position()


## what the panel may cover: the stage (the 1920x1080 picture) inside the window he sees
func frame() -> Rect2:
	var vis := get_viewport().get_visible_rect()
	var p := get_parent() as Control
	var st := p.get_global_rect() if p != null else vis
	var f := st.intersection(vis)
	return f if f.has_area() else vis


## the ring's middle in screen coords (Kit.TIP_KEEP_OUT on the stage): the men stand there
func keep_out() -> Rect2:
	var p := get_parent() as Control
	var o := p.global_position if p != null else Vector2.ZERO
	return Rect2(o + Kit.TIP_KEEP_OUT.position, Kit.TIP_KEEP_OUT.size)


## where the panel goes. r: the hovered control, a: its anchor (r itself when it has none), sz: the panel, fr: the frame,
## keep: a rect it never covers (the men) - it slides sideways out of it, to the nearer side that fits
static func place(r: Rect2, a: Rect2, sz: Vector2, fr: Rect2, side: String, keep: Rect2 = Rect2()) -> Vector2:
	var g: float = Kit.TIP_GAP
	var p := Vector2(r.get_center().x - sz.x / 2.0, a.position.y - g - sz.y)
	match side:
		"down":
			p = Vector2(r.position.x, a.end.y + g)
			if p.y + sz.y > fr.end.y:
				p.y = a.position.y - g - sz.y
		"side":
			p = Vector2(a.end.x + g, r.position.y)
			if p.x + sz.x > fr.end.x:
				p.x = a.position.x - g - sz.x
		_:
			if p.y < fr.position.y:
				p.y = a.end.y + g
	p.x = clampf(p.x, fr.position.x + 4.0, fr.end.x - sz.x - 4.0)
	p.y = clampf(p.y, fr.position.y + 4.0, fr.end.y - sz.y - 4.0)
	if keep.has_area() and Rect2(p, sz).intersects(keep):
		var xl := keep.position.x - sz.x
		var xr := keep.end.x
		var cx := r.get_center().x
		var left_ok := xl >= fr.position.x + 4.0
		var right_ok := xr + sz.x <= fr.end.x - 4.0
		if left_ok and (not right_ok or absf(xl + sz.x / 2.0 - cx) <= absf(xr + sz.x / 2.0 - cx)):
			p.x = xl
		elif right_ok:
			p.x = xr
	return p


# ---- drawing the rows ----
func _fill(text: String) -> void:
	for ch in box.get_children():
		box.remove_child(ch)
		ch.queue_free()
	var iw: float = Kit.TIP_W - 2.0 * Kit.TIP_PAD.x
	var first := true
	for raw in text.split("\n"):
		if raw.strip_edges() == "":
			continue
		if raw.begins_with("# "):
			box.add_child(_wrap(raw.substr(2).strip_edges(), Kit.TIP_TITLE, Kit.TXT, "bold", iw))
			var ln := ColorRect.new()
			ln.color = Kit.LINE
			ln.custom_minimum_size = Vector2(iw, 2)
			ln.mouse_filter = Control.MOUSE_FILTER_IGNORE
			box.add_child(ln)
		elif raw.contains("|"):
			var part := raw.begins_with("  ")
			var bits := raw.strip_edges().split("|")
			var tone: Color = Kit.TXT
			var v: String = bits[1].strip_edges() if bits.size() > 1 else ""
			if bits.size() > 2 and TONES.has(bits[2].strip_edges()):
				tone = TONES[bits[2].strip_edges()]
			elif part:
				tone = Kit.GRN if v.begins_with("+") else (Kit.RED if v.begins_with("-") else Kit.TXT)
			_row(bits[0].strip_edges(), v, tone, part, iw, first)
		else:
			box.add_child(_wrap(raw.strip_edges().trim_prefix("- "), Kit.TIP_TXT, Kit.DIM, "semi", iw))
		first = false


func _row(label: String, value: String, tone: Color, part: bool, iw: float, first: bool) -> void:
	var ind: float = 16.0 if part else 0.0
	var ls: int = Kit.TIP_TXT
	var vs: int = Kit.TIP_TXT if part else Kit.TIP_BIG
	var lk: String = "semi" if part else "bold"
	var lt: String = label if part else label.to_upper()
	var lw := _w(lt, ls, lk)
	var vw := _w(value, vs, "bold")
	if not part and not first:
		var sp := Control.new()
		sp.custom_minimum_size = Vector2(iw, 2)
		sp.mouse_filter = Control.MOUSE_FILTER_IGNORE
		box.add_child(sp)
	if ind + lw + 12.0 + vw <= iw:
		var h := HBoxContainer.new()
		h.mouse_filter = Control.MOUSE_FILTER_IGNORE
		h.custom_minimum_size = Vector2(iw, 0)
		var pad := Control.new()
		pad.custom_minimum_size = Vector2(ind, 0)
		pad.mouse_filter = Control.MOUSE_FILTER_IGNORE
		h.add_child(pad)
		var l := Kit.label(lt, ls, Kit.DIM, lk)
		l.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		h.add_child(l)
		var r := Kit.label(value, vs, tone, "bold")
		r.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
		r.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		h.add_child(r)
		box.add_child(h)
		return
	# too long for one line: the label, then its value under it
	var m := MarginContainer.new()
	m.mouse_filter = Control.MOUSE_FILTER_IGNORE
	m.add_theme_constant_override("margin_left", int(ind))
	m.add_child(_wrap(lt, ls, Kit.DIM, lk, iw - ind))
	box.add_child(m)
	var m2 := MarginContainer.new()
	m2.mouse_filter = Control.MOUSE_FILTER_IGNORE
	m2.add_theme_constant_override("margin_left", int(ind + 10.0))
	m2.add_child(_wrap(value, vs if vw < iw else Kit.TIP_TXT, tone, "bold", iw - ind - 10.0))
	box.add_child(m2)


func _w(t: String, s: int, kind: String) -> float:
	return UI.font(kind).get_string_size(Kit.say(t), HORIZONTAL_ALIGNMENT_LEFT, -1, s).x


## words that wrap at width w; the height is measured, so the panel knows its size the frame it opens
func _wrap(t: String, s: int, col: Color, kind: String, w: float) -> Label:
	var l := Kit.label(t, s, col, kind)
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	var f: Font = UI.font(kind)
	var tw := f.get_multiline_string_size(l.text, HORIZONTAL_ALIGNMENT_LEFT, w, s).y
	var lines := maxi(1, int(round(tw / f.get_height(s))))
	l.custom_minimum_size = Vector2(w, lines * (f.get_height(s) + 3.0))
	return l
