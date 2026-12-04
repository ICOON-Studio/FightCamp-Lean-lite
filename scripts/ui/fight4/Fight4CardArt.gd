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


## A PICTURE CARD in look B. o: {id, art, name, kind, cost, rows: [[word, value, colour]] (HIT, DAMAGE, CRIT, CRIT DMG), big,
## big_col, big_word, small, subs: [[label, on, tip, Callable]], line, line_col, tip, off, pick, used, used_n, used_col, cb, fam, num}
## CARDFACE4 layout (at 150 x 236; every other size keeps the edges): the cost coin and the click-order coin inside the top-left,
## HIT top right on its corner fade, then from the bottom: the medallion right (44 x 60), left of it the stats row and the line
## (two lines at most); the name over the full width above them; the speed streaks over the name.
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
	b.mouse_entered.connect(_grow.bind(b, true))
	b.mouse_exited.connect(_grow.bind(b, false))
	var w := sz.x
	var h := sz.y
	var subs: Array = o.get("subs", [])
	var rows: Array = o.get("rows", [])
	var body := Control.new()   # everything but the medallion and the reason line, greyed when the card is off
	body.mouse_filter = Control.MOUSE_FILTER_IGNORE
	body.size = sz
	b.add_child(body)
	# the painting edge to edge inside the thin frame
	var win := mask(body, Rect2(2, 2, w - 4, h - 4), 8)
	win.name = "Painting"
	var t: Texture2D = tex(art)
	b.set_meta("painted", t.resource_path if t else "")
	var has_face := Face.make(art)[0] != null
	if t:
		paint(win, win.size, t, art, off or used)
		if has_face:
			var fl := Seat.flare(win, art, fc if D.CARDS.has(art) else Face.DEF)
			if fl and (off or used):
				fl.modulate.a = 0.45
		Seat.corner_fade(win)
	else:
		Kit.box(win, Rect2(Vector2.ZERO, win.size), Color("#2e2147"), Kit.CLEAR, 0)
		Kit.put(win, str(o.get("glyph", "")), 40, Kit.PUR, Rect2(10, 50, w * 0.6, 56))
	var sh := h * 0.46 if not subs.size() else h * 0.6
	strip(win, Rect2(0, win.size.y - sh, win.size.x, sh))
	# top left: the stamina it costs (a coin inside the corner), the click order beside it
	var cost_s := ""
	if o.get("cost", null) != null:
		cost_s = D.num(o.cost) if (o.cost is int or o.cost is float) else str(o.cost)
		Kit.token(body, Vector2(21, 21), 15, cost_s, Kit.GOLD)
	if str(o.get("num", "")) != "":
		Kit.token(body, Vector2(50, 21), 12, str(o.num), o.get("num_col", Kit.BLUE), Kit.TXT)
	# top right: HIT (a punch) or the card's big number with its word - bare, on the corner fade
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
	# the bottom: the medallion (on b: a dimmed card never dims it), the stats and the line left of it, the name above
	var small := subs.size() > 0
	if has_face:
		Seat.medallion(b, art, sz, small)
	b.set_meta("face", art if has_face else "")
	var lw := w - (Seat.MED_SMALL.x if small else Seat.MED.x) - Seat.MED_INSET.x - 12.0 if has_face else w - 16.0
	var ln := str(o.get("line", ""))
	if ln == "" and not has_face:
		ln = str(o.get("kind", ""))
	var name_y := h - 92.0
	var dmg := ""
	var crit := ""
	if small:
		name_y = h - 132.0
		Kit.put(body, str(o.get("small", "")), 14, Color("#c9d2e6"), Rect2(9, h - 104, w - 16, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		var sx := 8.0
		var sw := (lw - 4 * (subs.size() - 1)) / subs.size()
		for s in subs:
			var sb := Kit.button(str(s[0]), 14, Color("#3a3320") if s[1] else Color("#232b3f"), Kit.TXT, s[3])
			Kit.help(sb, s[2], "up", b)   # its help opens above its card, never over the next card
			sb.position = Vector2(sx, h - 78)
			sb.size = Vector2(sw, 30)
			sb.clip_text = true
			sb.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
			sb.disabled = off
			b.add_child(sb)
			sx += sw + 4
	elif rows.size() >= 3:
		var x := 9.0
		var kinds := ["d", "c", "x"]
		var vals: Array = []
		for i in range(1, mini(rows.size(), 4)):
			vals.append(str(rows[i][1]))
		var px := Seat.stat_px(vals, lw - 2.0)
		for i in range(1, mini(rows.size(), 4)):
			x += Seat.stat(body, Vector2(x, h - 64), kinds[i - 1], str(rows[i][1]), rows[i][2], str(rows[i][0]), b, px) + 5.0
		dmg = str(rows[1][1])
		crit = str(rows[2][1])
	elif str(o.get("small", "")) != "":
		var sl := Kit.wrap_text(body, str(o.small), 13, Color("#c9d2e6"), Rect2(9, h - 66, lw, 34))
		sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_LEFT
	if ln == "" and rows.size() < 3 and not small:
		name_y += 4.0
	Kit.outline(Kit.put(body, str(o.get("name", "")), 26, Kit.TXT, Rect2(8, name_y, w - 14, 30), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	if has_face and D.CARDS.has(art):
		var spd := Seat.streaks(Face.SPEED_N[int(D.CARDS[art].w)], b)
		spd.position = Vector2(8, name_y - 7)
		body.add_child(spd)
	b.set_meta("corners", [cost_s, tr_val if rows.size() else "", dmg, crit])
	if off:
		body.modulate = Color(0.7, 0.7, 0.74, 0.92)
	if used:   # TIPS1: in the combination already - dimmed, a band across the picture, the slot's number
		body.modulate = Color(0.55, 0.57, 0.62, 0.9)
		var band := Kit.box(b, Rect2(2, 74, w - 4, 36), o.get("used_col", Kit.ME), Kit.CLEAR, 0)
		Kit.token(band, Vector2(22, 18), 13, str(o.get("used_n", "")), Kit.GOLD)
		Kit.put(band, str(o.used), 18, Kit.INK, Rect2(42, 0, w - 54, 36), HORIZONTAL_ALIGNMENT_LEFT)
	if ln != "":
		var lc: Color = o.get("line_col", Kit.GRN) if str(o.get("line", "")) != "" else o.get("kind_col", Kit.DIM)
		# his note d: ONE short line, 14 px, cut with "..." (the card's hover has it whole) - two lines never fit under the stats
		var ll := Kit.put(b, ln, 14, lc, Rect2(11, h - (36.0 if not small else 40.0), lw, 24), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		ll.clip_text = true
		ll.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
		ll.vertical_alignment = VERTICAL_ALIGNMENT_TOP
		Kit.outline(ll)
	return b


## A SMALL CARD (a slot of your combination, his shown punches) - CARDFACE4 (his note, e: "the slot card is the hand card,
## smaller"): the same face as the hand card - the thin frame (in the slot's state colour: yours, combo gold, feint purple, red =
## does not reach), the painting cropped the same way with its hit glowing, the number coin inside the corner, the name and its
## line on the shade; nothing stacked on the art.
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
		Seat.flare(win, art, Face.power_of(art)[2] if D.CARDS.has(art) else Face.DEF)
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
