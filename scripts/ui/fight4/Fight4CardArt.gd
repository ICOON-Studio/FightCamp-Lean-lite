extends RefCounted
## CARDFRAME1 (S596, the owner's pick on the board, Q-S294-371 "B: full art"): the fight cards in look B. The painting is the
## whole card (assets/fight4/cards_b, our rig repainted - CARDART3 / CARDART4), a thin frame in the card's family colour
## (punch red-orange, trick purple, defence blue, move green), the stamina gem top-left, HIT (or the card's big number)
## top-right, the name with DAMAGE and CRIT on a dark strip at the bottom, one short line under; the rest on hover (Fight4Tip,
## the facts COST / SPEED / TARGET added under its title). Hovered, the card grows from its bottom edge, inside the stage.
## Fight4Kit.card() / slot() call this. Mock-up: ops/previews/s596_cardart3/look_B.png (make_pages.py card_B / CSS_B).
## Metas the test reads: card_id, used, fam, painted (the texture path, "" when none), grey, corners [cost, hit, damage, crit].
## CARDFACE2/3 (S597, his marks 2026-12-03-10 + evening note): the "SPEED n - HEAD" kind line is replaced by a SMALL INK FIGURE (Fight4CardFace) over
## the name - a punch lights where it hits in its power colour, a defence what it covers - and the names and numbers are in the
## game display type (Kit "display", Bebas Neue). Meta: face (the figure's card id, "" when none).
## CARDFACE4 (S597, the critic's list + his note "card frame needs optimizing"): ONE thin frame (2 px, the power colour on a punch,
## the family colour else) with the painting edge to edge (cover, the web crop); the cost coin inside the top-left corner; HIT /
## STOPS a big plain number on a soft corner fade; the hit glows IN the painting; the target figure sits in a gold medallion at
## the right edge in the name band's shade (Fight4CardSeat); speed = cream streaks over the name; the stats three icons + numbers.
## CARDFACE5 (S597, his marks of 4 Dec + the CARDFACE4C critic): our holo small in a plain seat (no medallion), white strike
## lines where the punch lands (no glow anywhere), the cost coin GREEN (stamina), damage RED / crit GOLD with their labels
## (DMG 7  x 12 / CRIT 27%), the name whole on one or two lines (never "..."), one short line (18 characters, the hover keeps the
## sentence), IN SLOT n a blue coin beside the cost coin with the card dimmed 30% (nothing across the painting), the choice
## buttons full-width halves on their own row, and compact() - the two-row face of a big hand (Fight4HandLay).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Face := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const Seat := preload("res://scripts/ui/fight4/Fight4CardSeat.gd")
const UI_ := preload("res://scripts/ui/UI.gd")

const DIR := "res://assets/fight4/cards_b/"
const FAM_COL := {"punch": Color("#e2562b"), "trick": Color("#8d55dc"), "defence": Color("#2f86e8"), "move": Color("#36b46a")}
const MOVES := ["in", "back", "circle", "stepin"]
const CARD_BG := Color("#11141c")
const STRIP := Color("#0b0e16")
const BADGE_BG := Color(0.05, 0.067, 0.106, 0.93)
const HOVER_SCALE := 1.12
## CARDFACE4: the painting is cropped like the web card (cover, centred across, 35% down: Fight4CardSeat.crop), so the flare and
## the medallion land on the same spots in both homes (the old per-painting FOCUS zoom put the fighters' legs under the seat).

static var _grey_mat: ShaderMaterial = null
static var _strip_tex: GradientTexture2D = null


## the painting's file name for a card or art id ("" = none): Fight4Kit.ART, and the Feint's own painting
static func key(id: String) -> String:
	if id == "feint":
		return "feint"
	return str(Kit.ART.get(id, ""))


static func tex(id: String) -> Texture2D:
	var k := key(id)
	if k == "" or not ResourceLoader.exists(DIR + k + ".webp"):
		return null
	return load(DIR + k + ".webp")


## punch / trick / defence / move, from the card itself (o.fam wins)
static func fam(o: Dictionary) -> String:
	if o.has("fam"):
		return str(o.fam)
	var id := str(o.get("id", ""))
	var art := str(o.get("art", ""))
	if id == "feint" or art == "feint":
		return "trick"
	if MOVES.has(art) or MOVES.has(id):
		return "move"
	if D.CARDS.has(id) or D.CARDS.has(art):
		return "punch"
	return "defence"


static func grey_mat() -> ShaderMaterial:
	if _grey_mat == null:
		var sh := Shader.new()
		sh.code = "shader_type canvas_item;\nvoid fragment() {\n\tvec4 c = texture(TEXTURE, UV);\n\tfloat l = dot(c.rgb, vec3(0.299, 0.587, 0.114));\n\tCOLOR = vec4(vec3(l) * 0.95, c.a) * COLOR;\n}\n"
		_grey_mat = ShaderMaterial.new()
		_grey_mat.shader = sh
	return _grey_mat


static func strip_tex() -> GradientTexture2D:
	if _strip_tex == null:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.3, 1.0])
		g.colors = PackedColorArray([Color(STRIP, 0.0), Color(STRIP, 0.9), STRIP])
		_strip_tex = GradientTexture2D.new()
		_strip_tex.gradient = g
		_strip_tex.fill_from = Vector2(0, 0)
		_strip_tex.fill_to = Vector2(0, 1)
		_strip_tex.width = 4
		_strip_tex.height = 64
	return _strip_tex


## a rounded window that cuts its children to its own shape (the painting never pokes out of the frame's corners)
static func mask(parent: Control, rect: Rect2, radius: int) -> Panel:
	var m := Kit.box(parent, rect, Color.WHITE, Kit.CLEAR, radius)
	m.clip_children = CanvasItem.CLIP_CHILDREN_ONLY
	m.clip_contents = true
	return m


## the painting over the whole box, its focus point kept in view, never squashed. The crop is an AtlasTexture region, so the
## picture node is exactly the box (nothing reaches past the card, the bounds check stays honest).
static func paint(parent: Control, size: Vector2, t: Texture2D, id: String, grey: bool) -> TextureRect:
	var ts: Vector2 = t.get_size()
	var c := Seat.crop(size)
	var s: float = float(c[2]) * ts.x / Seat.PW   # the crop in this texture's own pixels (the webp may be any size)
	var reg := size / s
	var at := AtlasTexture.new()
	at.atlas = t
	at.region = Rect2(Vector2(-float(c[0]), -float(c[1])) / s, reg)
	var tr := TextureRect.new()
	tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	tr.stretch_mode = TextureRect.STRETCH_SCALE
	tr.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	tr.texture = at
	tr.position = Vector2.ZERO
	tr.size = size
	tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if grey:
		tr.material = grey_mat()
	parent.add_child(tr)
	return tr


static func strip(parent: Control, rect: Rect2) -> void:
	var s := TextureRect.new()
	s.texture = strip_tex()
	s.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	s.stretch_mode = TextureRect.STRETCH_SCALE
	s.position = rect.position
	s.size = rect.size
	s.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(s)


## a word over a number (HIT 90%, DAMAGE 3): in a dark badge with the family rim (top right) or bare on the strip
static func value(parent: Control, rect: Rect2, word: String, v: String, col: Color, rim: Color, badge: bool, align: int) -> void:
	if badge:
		Kit.box(parent, rect, BADGE_BG, rim, 7, 2)
	var inset := 5.0 if badge else 0.0
	var r := Rect2(rect.position + Vector2(inset, 1), Vector2(rect.size.x - 2 * inset, 18))
	Kit.outline(Kit.put(parent, word, 14, Kit.DIM if badge else Color("#c9d2e6"), r, align, "semi"))
	Kit.outline(Kit.put(parent, v, 25, col, Rect2(rect.position + Vector2(inset, 15), Vector2(rect.size.x - 2 * inset, 30)), align, "display"))


static func _w(t: String, size: int) -> float:
	return preload("res://scripts/ui/UI.gd").font("bold").get_string_size(Kit.say(t), HORIZONTAL_ALIGNMENT_LEFT, -1, size).x


## the hover help with the card's facts under its title: COST, SPEED, TARGET (every number with its word)
static func tip_of(o: Dictionary) -> Variant:
	var spec: Variant = o.get("tip", "")
	var id := str(o.get("id", ""))
	if not (spec is String) or str(spec) == "" or not D.CARDS.has(id):
		return spec
	var c: Dictionary = D.CARDS[id]
	var facts := "COST|%s stamina|gold\nSPEED|%s (%d of 3 streaks)\nTARGET|%s" % [D.num(o.get("cost", c.cost)), Face.SPEED_T[int(c.w)], Kit.speed(c), str(c.zone)]
	var t := str(spec)
	if t.begins_with("# "):
		var j := t.find("\n")
		return (t + "\n" + facts) if j < 0 else (t.substr(0, j + 1) + facts + "\n" + t.substr(j + 1))
	return facts + "\n" + t


## hovered: the card grows from its bottom edge (pivot kept so it stays inside the stage) and comes to the front
static func _grow(b: Control, on: bool) -> void:
	if not is_instance_valid(b) or not b.is_inside_tree():
		return
	if on:
		var w := b.size.x
		var vw: float = b.get_viewport_rect().size.x
		var gx: float = b.get_global_rect().position.x
		var px := w / 2.0
		var k := HOVER_SCALE - 1.0
		px = minf(px, (gx - 2.0) / k) if gx - px * k < 2.0 else px
		px = maxf(px, w - (vw - 2.0 - gx - w) / k) if gx + w + (w - px) * k > vw - 2.0 else px
		b.pivot_offset = Vector2(clampf(px, 0.0, w), b.size.y)
	b.z_index = 10 if on else 0
	var tw := b.create_tween()
	tw.tween_property(b, "scale", Vector2.ONE * (HOVER_SCALE if on else 1.0), 0.08)


## A PICTURE CARD. o: {id, art, name, kind, cost, rows: [[word, value, colour]] (HIT, DAMAGE, CRIT, CRIT DMG), big, big_col,
## big_word, small, subs: [[label, on, tip, Callable]], line, line_col, tip, off, pick, used, used_n, used_col, cb, fam, num}
## CARDFACE5 layout (at 150 x 236; every other size keeps the edges): the green cost coin and the blue slot coin inside the
## top-left, HIT top right on its corner fade, then from the bottom: the one short line over the full width, the holo seat
## right (34 x 50) above it, left of the seat the labelled stats in two rows (DMG 7  x 12 / CRIT 27%); the name above them over
## the full width (two lines when it needs them). A card with choice buttons: the buttons as two full-width halves over the
## line, no seat (the buttons name what each covers).
static func card(o: Dictionary, sz: Vector2) -> Button:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	b.custom_minimum_size = sz
	var pick: bool = o.get("pick", false)
	var off: bool = o.get("off", false)
	var used := str(o.get("used", "")) != ""
	var fm := fam(o)
	var art := str(o.get("art", o.get("id", "")))
	var fc: Color = FAM_COL[fm]
	if D.CARDS.has(art):   # a punch: the frame is its power colour (one scale from the printed damage)
		fc = Face.power_of(art)[2]
	var edge: Color = Kit.GOLD if pick and not used else fc
	b.set_meta("card_id", str(o.get("id", "")))
	b.set_meta("used", used)
	b.set_meta("fam", fm)
	b.set_meta("grey", off)
	b.set_meta("frame", edge)
	b.add_theme_stylebox_override("normal", Kit.style(CARD_BG, edge, 10, 2))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_stylebox_override("hover", Kit.style(CARD_BG, Kit.GOLD if pick and not used else fc.lightened(0.35), 10, 2))
	b.add_theme_stylebox_override("pressed", Kit.style(CARD_BG, Kit.GOLD, 10, 2))
	b.add_theme_stylebox_override("disabled", Kit.style(CARD_BG, fc.darkened(0.45), 10, 2))
	Kit.help(b, tip_of(o), "up")
	b.disabled = off
	if o.has("cb") and not off:
		b.pressed.connect(o.cb)
		b.pressed.connect(Kit.click)
		b.pressed.connect(jolt.bind(b))
	b.mouse_entered.connect(_grow.bind(b, true))
	b.mouse_exited.connect(_grow.bind(b, false))
	var w := sz.x
	var h := sz.y
	var subs: Array = o.get("subs", [])
	var rows: Array = o.get("rows", [])
	var body := Control.new()   # everything but the seat and the coins, dimmed when the card is off or in a slot
	body.mouse_filter = Control.MOUSE_FILTER_IGNORE
	body.size = sz
	body.name = "Body"
	b.add_child(body)
	# the painting edge to edge inside the thin frame
	var win := mask(body, Rect2(2, 2, w - 4, h - 4), 8)
	win.name = "Painting"
	var t: Texture2D = tex(art)
	b.set_meta("painted", t.resource_path if t else "")
	var small := subs.size() > 0
	var has_face := Face.make(art)[0] != null and not small
	if t:
		paint(win, win.size, t, art, off)
		if Face.D.CARDS.has(art):
			var sk := Seat.strike(win, art)
			if sk and off:
				sk.modulate.a = 0.4
		Seat.corner_fade(win)
	else:
		Kit.box(win, Rect2(Vector2.ZERO, win.size), Color("#2e2147"), Kit.CLEAR, 0)
		Kit.put(win, str(o.get("glyph", "")), 40, Kit.PUR, Rect2(10, 50, w * 0.6, 56))
	var sh := h * 0.48 if not small else h * 0.62
	strip(win, Rect2(0, win.size.y - sh, win.size.x, sh))
	# top left: the stamina it costs (a GREEN coin), the slot it sits in beside it (a blue coin) - on b, never dimmed
	var cost_s := ""
	if o.get("cost", null) != null:
		cost_s = D.num(o.cost) if (o.cost is int or o.cost is float) else str(o.cost)
		Kit.token(b, Vector2(21, 21), 15, cost_s, Seat.STAM, Seat.STAM_INK)
	if used:
		Kit.token(b, Vector2(54, 21), 14, str(o.get("used_n", "")), o.get("used_col", Kit.ME), Kit.TXT)
		b.set_meta("slot_coin", str(o.get("used_n", "")))
	elif str(o.get("num", "")) != "":
		Kit.token(b, Vector2(54, 21), 14, str(o.num), o.get("num_col", Kit.BLUE), Kit.TXT)
	# top right: HIT (a punch) or the card's big number with its word - on the corner fade, a hard dark edge (no glow)
	var tr_word := ""
	var tr_val := ""
	var tr_col: Color = Kit.TXT
	if rows.size():
		tr_word = str(rows[0][0])
		tr_val = str(rows[0][1])
		tr_col = rows[0][2]
	elif o.has("big"):
		tr_val = str(o.big)
		tr_col = o.get("big_col", Kit.TXT)
		tr_word = str(o.get("big_word", ""))
		if tr_word == "":
			tr_word = "CHANCE" if tr_val.ends_with("%") else str(o.get("kind", "")).get_slice(" ", 0)
	if tr_val != "":
		var bw := minf(w * 0.6, 96.0)
		Kit.outline(Kit.put(body, tr_word, 12, Kit.TXT, Rect2(w - bw - 9, 6, bw, 14), HORIZONTAL_ALIGNMENT_RIGHT, "semi"))
		Kit.outline(Kit.put(body, tr_val, 32, tr_col, Rect2(w - bw - 9, 17, bw, 36), HORIZONTAL_ALIGNMENT_RIGHT, "display"))
	# the bottom, from the foot up: the line, the seat (on b: a dimmed card never dims it), the stats, the name
	var ln := short_of(o)
	var has_line := ln != ""
	if has_face:
		Seat.seat(b, art, sz, has_line)
	b.set_meta("face", art if has_face else "")
	var foot := h - (20.0 if has_line else 6.0)       # the top of the line row
	var lw := w - Seat.SEAT.x - Seat.SEAT_INSET.x - 12.0 if has_face else w - 16.0
	var top := foot
	var dmg := ""
	var crit := ""
	if small:
		# HUDC5 (critic 4 item 3: "Block hi" cut by "Block low"): each choice its own row, 30 px, the card's width less 12, stacked
		var bh := 30.0
		var sx := 6.0
		var sw := w - 12.0
		var sy := foot - (bh + 4.0) * subs.size() + 2.0
		for s in subs:
			# the words in a wrapping label (a Button never shrinks under its text, and a half is ~65 px at 150 wide)
			var sb := Kit.button("", 14, Color("#3a3320") if s[1] else Color("#232b3f"), Kit.TXT, s[3])
			Kit.help(sb, s[2], "up", b)   # its help opens above its card, never over the next card
			sb.custom_minimum_size = Vector2(0, bh)
			sb.position = Vector2(sx, sy)
			sb.size = Vector2(sw, bh)
			sb.disabled = off
			sb.set_meta("choice", true)
			sb.set_meta("choice_text", str(s[0]))
			b.add_child(sb)
			var sl := Kit.wrap_text(sb, str(s[0]), 13, Kit.TXT, Rect2(2, 0, sw - 4, bh), "bold")
			sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
			sl.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
			sl.add_theme_constant_override("line_spacing", -3)
			sl.mouse_filter = Control.MOUSE_FILTER_IGNORE
			sy += bh + 4.0
		top = foot - (bh + 4.0) * subs.size() - 2.0
		if str(o.get("small", "")) != "":
			var sl := Kit.wrap_text(body, str(o.small), 14, Color("#c9d2e6"), Rect2(9, top - 36, w - 16, 36))
			sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
			sl.vertical_alignment = VERTICAL_ALIGNMENT_BOTTOM
			top -= 38
	elif rows.size() >= 3:
		# DMG 7  x 12 on the first row, CRIT 27% on the second: labelled, damage red, crit gold
		var px := 20
		var d_s := str(rows[1][1])
		var c_s := str(rows[2][1])
		var x_s := str(rows[3][1]) if rows.size() > 3 else ""
		while px > 15 and Seat.stat_w("DMG", d_s, px) + (Seat.stat_w("x", x_s, px) + 7.0 if x_s != "" else 0.0) > lw:
			px -= 1
		var y1 := foot - 2 * (px + 4)
		var x := 9.0
		x += Seat.stat(body, Vector2(x, y1), "DMG", d_s, Seat.DMG, "damage", b, px) + 7.0
		if x_s != "":
			Seat.stat(body, Vector2(x, y1), "x", x_s, Seat.DMG, "crit damage", b, px)
		Seat.stat(body, Vector2(9, y1 + px + 4), "CRIT", c_s, Seat.CRIT, "crit chance", b, px)
		dmg = d_s
		crit = c_s
		top = y1 - 2
	elif str(o.get("small", "")) != "":
		var sl := Kit.wrap_text(body, str(o.small), 14, Color("#c9d2e6"), Rect2(9, foot - 40, lw, 38))
		sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
		sl.vertical_alignment = VERTICAL_ALIGNMENT_BOTTOM
		top = foot - 42
	# the name: whole, one line or two (never "..."), bottom-aligned just above what is under it
	var nm := Kit.outline(Kit.put(body, str(o.get("name", "")), 26, Kit.TXT, Rect2(8, top - 56, w - 14, 56), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	nm.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	nm.clip_text = false
	nm.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	nm.vertical_alignment = VERTICAL_ALIGNMENT_BOTTOM
	nm.add_theme_constant_override("line_spacing", -6)
	nm.name = "Name"
	b.set_meta("corners", [cost_s, tr_val if rows.size() else "", dmg, crit])
	if off:
		body.modulate = Color(0.7, 0.7, 0.74, 0.92)
	if used:   # 7: in the combination already - the blue slot coin says where, the card dimmed 30%, nothing across the painting
		body.modulate = Color(0.7, 0.7, 0.72, 1.0)
	if has_line:
		var lc: Color = o.get("line_col", Kit.GRN) if str(o.get("line", "")) != "" else o.get("kind_col", Kit.DIM)
		# its own label: Kit.put's 14 px floor + outline asks 23 px, and the line's row is 19 (it must end on the card's edge)
		var ll := Seat.tag(b, ln, Vector2(9, h - 20), 13, lc)
		ll.add_theme_font_override("font", Kit.font_of("semi"))
		if ln.length() > Seat.LINE_MAX:   # KICKUI1 bug 6: a longer line takes a second row, never cut
			ll.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		ll.size = Vector2(w - 14, 0)
		ll.size.y = ll.get_combined_minimum_size().y
		ll.position.y = h - 1.0 - ll.size.y   # its box (outline included) ends on the card's edge; the words sit centred in it
		ll.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
		ll.name = "Line"
	return b


## the card's one line (the short form; the hover keeps the sentence); a card with no line and no figure says its kind
static func short_of(o: Dictionary) -> String:
	var ln := str(o.get("line", ""))
	if ln == "" and Face.make(str(o.get("art", o.get("id", ""))))[0] == null:
		ln = str(o.get("kind", ""))
	return Seat.short_line(ln)


## ON PLAY (no glow, "a crisp impact"): the card flashes white for 2 frames and shakes 4 px
static func jolt(b: Control) -> void:
	if not is_instance_valid(b) or not b.is_inside_tree():
		return
	var fl := ColorRect.new()
	fl.color = Color(1, 1, 1, 0.8)
	fl.size = b.size
	fl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	b.add_child(fl)
	var x0 := b.position.x
	var tw := b.create_tween()
	for dx in [4.0, -4.0, 3.0, -2.0, 0.0]:
		tw.tween_property(b, "position:x", x0 + dx, 0.033)
	var tf := fl.create_tween()
	tf.tween_interval(0.033)
	tf.tween_property(fl, "color:a", 0.4, 0.0)
	tf.tween_interval(0.033)
	tf.tween_callback(fl.queue_free)


## THE COMPACT FACE of a big hand (Fight4HandLay, his note: "two rows a column: name, HIT, DAMAGE, CRIT"): 150 x 106, the
## painting behind, the green cost coin, the name whole, HIT big top right, DMG / CRIT labelled; the line and the speed go to the
## hover panel (the card's tip has them). CARDFACE6B: our holo stays, small (Seat.small_seat, 22 x 33 on the right edge).
static func compact(o: Dictionary, sz: Vector2) -> Button:
	var o2 := {"id": o.get("id", ""), "art": o.get("art", ""), "fam": fam(o), "cost": o.get("cost", null), "tip": o.get("tip", ""),
		"off": o.get("off", false), "pick": o.get("pick", false), "name": "", "rows": [], "used": o.get("used", ""),
		"used_n": o.get("used_n", ""), "used_col": o.get("used_col", Kit.ME)}
	if o.has("cb"):
		o2.cb = o.cb
	var b := card(o2, sz)
	for n in ["Seat", "Line"]:
		var c := b.get_node_or_null(n)
		if c:
			c.queue_free()
	var body: Control = b.get_node("Body")
	var w := sz.x
	var h := sz.y
	var rows: Array = o.get("rows", [])
	if rows.size():
		Kit.outline(Kit.put(body, str(rows[0][1]), 28, rows[0][2], Rect2(w - 90, 4, 82, 30), HORIZONTAL_ALIGNMENT_RIGHT, "display"))
	elif o.has("big"):
		Kit.outline(Kit.put(body, str(o.big), 28, o.get("big_col", Kit.TXT), Rect2(w - 90, 4, 82, 30), HORIZONTAL_ALIGNMENT_RIGHT, "display"))
	var px := 21
	var f: Font = Kit.font_of("display")
	while px > 15 and f.get_string_size(str(o.get("name", "")), HORIZONTAL_ALIGNMENT_LEFT, -1, px).x > w - 14.0:
		px -= 1
	var nm := Kit.outline(Kit.put(body, str(o.get("name", "")), px, Kit.TXT, Rect2(8, h - 52, w - 12, 26), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	nm.clip_text = false
	nm.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	nm.name = "Name"
	if rows.size() >= 3:
		var x := 9.0
		x += Seat.stat(body, Vector2(x, h - 26), "DMG", str(rows[1][1]), Seat.DMG, "damage", b, 18) + 8.0
		Seat.stat(body, Vector2(x, h - 26), "CRIT", str(rows[2][1]), Seat.CRIT, "crit chance", b, 18)
	Seat.small_seat(b, str(o.get("id", "")), sz)
	b.set_meta("compact", true)
	return b


## A SMALL CARD (a slot of your combination, his shown punches) - CARDFACE4 (his note, e: "the slot card is the hand card,
## smaller"): the same face as the hand card - the thin frame (in the slot's state colour: yours, combo gold, feint purple, red =
## does not reach), the painting cropped the same way with its hit marked, the number coin inside the corner, the name and its
## line on the shade; nothing stacked on the art. CARDFACE5: the hit is the white strike lines (no glow).
static func slot(o: Dictionary, sz: Vector2) -> Control:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	var col: Color = o.get("col", Kit.BLUE)
	for s in ["normal", "hover", "pressed", "disabled"]:
		b.add_theme_stylebox_override(s, Kit.style(CARD_BG, col.lightened(0.3) if s == "hover" else col, 8, 2))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	Kit.help(b, o.get("tip", ""), "up")
	if o.has("cb"):
		b.pressed.connect(o.cb)
		b.pressed.connect(Kit.click)
	var art := str(o.get("art", ""))
	var t: Texture2D = tex(art)
	b.set_meta("painted", t.resource_path if t else "")
	b.set_meta("slot_art", art)
	var win := mask(b, Rect2(2, 2, sz.x - 4, sz.y - 4), 6)
	if t:
		paint(win, win.size, t, art, false)
		Seat.strike(win, art)
		strip(win, Rect2(0, win.size.y - 72, win.size.x, 72))
	else:
		Kit.box(win, Rect2(Vector2.ZERO, win.size), Color("#262f46"), Kit.CLEAR, 0)
		Kit.put(win, "?", 30, Color("#55607a"), Rect2(0, 6, win.size.x, 48), HORIZONTAL_ALIGNMENT_CENTER)
	if str(o.get("n", "")) != "":
		Kit.token(b, Vector2(15, 15), 10, str(o.n), Kit.GOLD)
	Kit.outline(Kit.put(b, str(o.get("name", "")), 20, Kit.TXT, Rect2(6, sz.y - 70, sz.x - 10, 24), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	var sub := str(o.get("sub", ""))
	var sl := Kit.wrap_text(b, sub, 14, o.get("sub_col", Color("#c9d2e6")), Rect2(6, sz.y - 47, sz.x - 10, 44), "semi")
	Kit.outline(sl)
	return b
