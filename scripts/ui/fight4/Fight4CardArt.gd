extends RefCounted
## CARDFRAME1 (S596, the owner's pick on the board, Q-S294-371 "B: full art"): the fight cards in look B. The painting is the
## whole card (assets/fight4/cards_b, our rig repainted - CARDART3 / CARDART4), a thin frame in the card's family colour
## (punch red-orange, trick purple, defence blue, move green), the stamina gem top-left, HIT (or the card's big number)
## top-right, the name with DAMAGE and CRIT on a dark strip at the bottom, one short line under; the rest on hover (Fight4Tip,
## the facts COST / SPEED / TARGET added under its title). Hovered, the card grows from its bottom edge, inside the stage.
## Fight4Kit.card() / slot() call this. Mock-up: ops/previews/s596_cardart3/look_B.png (make_pages.py card_B / CSS_B).
## Metas the test reads: card_id, used, fam, painted (the texture path, "" when none), grey, corners [cost, hit, damage, crit].
## CARDFACE2 (S597, his marks 2026-12-03-10): the "SPEED n - HEAD" kind line is replaced by a SMALL HOLO BODY (Fight4CardFace) over
## the name - a punch lights where it hits in its power colour, a defence what it covers - and the names and numbers are in the
## game display type (Kit "display", Bebas Neue). Meta: face (the figure's card id, "" when none).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Face := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const UI_ := preload("res://scripts/ui/UI.gd")

const DIR := "res://assets/fight4/cards_b/"
const FAM_COL := {"punch": Color("#e2562b"), "trick": Color("#8d55dc"), "defence": Color("#2f86e8"), "move": Color("#36b46a")}
const MOVES := ["in", "back", "circle", "stepin"]
const CARD_BG := Color("#11141c")
const STRIP := Color("#0b0e16")
const BADGE_BG := Color(0.05, 0.067, 0.106, 0.93)
const HOVER_SCALE := 1.12
## where each painting sits in its card: [x, y] of the action in the painting (0..1: the gloves on the face, the feet of a step)
## and the zoom over "cover". That point is put at AIM in the card (between the corners and the name strip), the crop clamped to
## the painting so no edge shows.
const FOCUS := {"jab": [0.42, 0.25, 1.3], "stiff": [0.42, 0.25, 1.3], "cross": [0.4, 0.24, 1.3], "hook": [0.42, 0.24, 1.3],
	"check": [0.45, 0.25, 1.3], "rhook": [0.45, 0.25, 1.3], "upper": [0.42, 0.22, 1.3], "over": [0.4, 0.24, 1.3],
	"bjab": [0.45, 0.33, 1.3], "bhook": [0.45, 0.33, 1.3], "guard": [0.5, 0.27, 1.3], "feint": [0.5, 0.27, 1.3],
	"stepin": [0.5, 0.45, 1.1], "back": [0.5, 0.42, 1.1], "circle": [0.5, 0.5, 1.1], "blockhigh": [0.45, 0.25, 1.3],
	"blocklow": [0.5, 0.32, 1.3], "slip": [0.48, 0.27, 1.3], "roll": [0.5, 0.27, 1.3], "clinch": [0.5, 0.27, 1.25],
	"takeit": [0.55, 0.26, 1.3]}
const AIM := Vector2(0.5, 0.4)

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
	var f: Array = FOCUS.get(key(id), [0.5, 0.27, 1.3])
	var ts: Vector2 = t.get_size()
	var s: float = maxf(size.x / ts.x, size.y / ts.y) * float(f[2])
	var reg := Vector2(minf(ts.x, size.x / s), minf(ts.y, size.y / s))
	var at := AtlasTexture.new()
	at.atlas = t
	var o := Vector2(float(f[0]) * ts.x - AIM.x * reg.x, float(f[1]) * ts.y - AIM.y * reg.y)
	at.region = Rect2(Vector2(clampf(o.x, 0.0, ts.x - reg.x), clampf(o.y, 0.0, ts.y - reg.y)), reg)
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
	var facts := "COST|%s stamina|gold\nSPEED|%d - %s\nTARGET|%s" % [D.num(o.get("cost", c.cost)), Kit.speed(c), str(Kit.WEIGHT[int(c.w)]).to_lower(), str(c.zone)]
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


## CARDFACE2: the small holo body and its word (FAST / MID / SLOW in the power colour; GUARD, HIGH, LOW ... in blue) on a dark
## holo plate, centred at top y. false when the card has no figure (corner cards, a picture id the face does not know).
static func face_row(parent: Control, id: String, w: float, y: float) -> bool:
	var r: Array = Face.make(id, Vector2(38, 55))
	if r[0] == null:
		return false
	var word := str(r[1])
	var ww: float = UI_.font("semi").get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x + 2.0
	var pw := 38.0 + 6.0 + ww + 18.0
	var plate := Kit.box(parent, Rect2((w - pw) / 2.0, y, pw, 58), Color(0.012, 0.063, 0.102, 0.82), Color(0.37, 0.85, 1.0, 0.3), 7, 1)
	plate.set_meta("cf_plate", id)
	r[0].position = Vector2(7, 1.5)
	plate.add_child(r[0])
	Kit.outline(Kit.put(plate, word, 15, r[2], Rect2(51, 0, ww + 4.0, 58), HORIZONTAL_ALIGNMENT_LEFT, "semi"))
	return true


## A PICTURE CARD in look B. o: {id, art, name, kind, cost, rows: [[word, value, colour]] (HIT, DAMAGE, CRIT, ...), big, big_col,
## big_word, small, subs: [[label, on, tip, Callable]], line, line_col, tip, off, pick, used, used_n, used_col, cb, fam}
static func card(o: Dictionary, sz: Vector2) -> Button:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	b.custom_minimum_size = sz
	var pick: bool = o.get("pick", false)
	var off: bool = o.get("off", false)
	var used := str(o.get("used", "")) != ""
	var fm := fam(o)
	var fc: Color = FAM_COL[fm]
	var edge: Color = Kit.GOLD if pick and not used else fc
	b.set_meta("card_id", str(o.get("id", "")))
	b.set_meta("used", used)
	b.set_meta("fam", fm)
	b.set_meta("grey", off)
	b.add_theme_stylebox_override("normal", Kit.style(CARD_BG, edge, 12, 3))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_theme_stylebox_override("hover", Kit.style(CARD_BG, Kit.GOLD if pick and not used else fc.lightened(0.35), 12, 3))
	b.add_theme_stylebox_override("pressed", Kit.style(CARD_BG, Kit.GOLD, 12, 3))
	b.add_theme_stylebox_override("disabled", Kit.style(CARD_BG, fc.darkened(0.55), 12, 3))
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
	var body := Control.new()   # everything but the reason line, greyed when the card is off
	body.mouse_filter = Control.MOUSE_FILTER_IGNORE
	body.size = sz
	b.add_child(body)
	# the painting fills the card inside the frame
	var win := mask(body, Rect2(3, 3, w - 6, h - 6), 9)
	var art := str(o.get("art", o.get("id", "")))
	var t: Texture2D = tex(art)
	b.set_meta("painted", t.resource_path if t else "")
	if t:
		paint(win, win.size, t, art, off or used)
	else:
		Kit.box(win, Rect2(Vector2.ZERO, win.size), Color("#2e2147"), Kit.CLEAR, 0)
		Kit.put(win, str(o.get("glyph", "")), 40, Kit.PUR, Rect2(10, 50, w * 0.6, 56))
	var sh := 206.0 if subs.size() else 184.0   # CARDFACE2: the dark strip reaches up behind the holo body
	strip(win, Rect2(0, win.size.y - sh, win.size.x, sh))
	# top left: the stamina it costs
	var cost_s := ""
	if o.get("cost", null) != null:
		cost_s = D.num(o.cost) if (o.cost is int or o.cost is float) else str(o.cost)
		Kit.token(body, Vector2(25, 25), 19, cost_s, Kit.GOLD)
		var pl := Kit.box(body, Rect2(5, 47, 66, 19), Color(0, 0, 0, 0.72), Kit.CLEAR, 4)
		Kit.put(pl, "STAMINA", 14, Kit.GOLD, Rect2(0, -2, 66, 22), HORIZONTAL_ALIGNMENT_CENTER)
	if str(o.get("num", "")) != "":
		Kit.token(body, Vector2(25, 90), 15, str(o.num), o.get("num_col", Kit.GOLD))
	# top right: HIT (a punch) or the card's big number with its word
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
		var bw := clampf(maxf(_w(tr_val, 20), _w(tr_word, 14)) + 14.0, 56.0, w * 0.62)
		value(body, Rect2(w - bw - 5, 5, bw, 46), tr_word, tr_val, tr_col, fc, true, HORIZONTAL_ALIGNMENT_CENTER)
	# the strip: the name, DAMAGE (left) and CRIT (right), one short line
	var dmg := ""
	var crit := ""
	var has_face := face_row(body, str(o.get("art", o.get("id", ""))), w, h - (184.0 if subs.size() else 162.0))
	b.set_meta("face", str(o.get("art", o.get("id", ""))) if has_face else "")
	if subs.size():
		Kit.outline(Kit.put(body, str(o.get("name", "")), 26, Kit.TXT, Rect2(8, h - 130, w - 16, 30), HORIZONTAL_ALIGNMENT_CENTER, "display"))
		Kit.put(body, str(o.get("small", "")), 14, Color("#c9d2e6"), Rect2(8, h - 103, w - 16, 22), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	else:
		Kit.outline(Kit.put(body, str(o.get("name", "")), 26, Kit.TXT, Rect2(8, h - 106, w - 16, 30), HORIZONTAL_ALIGNMENT_CENTER, "display"))
		if rows.size() >= 3:
			dmg = str(rows[1][1])
			crit = str(rows[2][1])
			var cw := (w - 18) / 2.0
			value(body, Rect2(9, h - 76, cw, 46), str(rows[1][0]), dmg, rows[1][2], fc, false, HORIZONTAL_ALIGNMENT_LEFT)
			value(body, Rect2(9 + cw, h - 76, cw, 46), str(rows[2][0]), crit, rows[2][2], fc, false, HORIZONTAL_ALIGNMENT_RIGHT)
		elif str(o.get("small", "")) != "":
			var sl := Kit.wrap_text(body, str(o.small), 14, Color("#c9d2e6"), Rect2(8, h - 76, w - 16, 44))
			sl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	b.set_meta("corners", [cost_s, tr_val if rows.size() else "", dmg, crit])
	if subs.size():
		var sx := 8.0
		var sw := (w - 16 - 4 * (subs.size() - 1)) / subs.size()
		for s in subs:
			var sb := Kit.button(str(s[0]), 14, Color("#3a3320") if s[1] else Color("#232b3f"), Kit.TXT, s[3])
			Kit.help(sb, s[2], "up", b)   # its help opens above its card, never over the next card
			sb.position = Vector2(sx, h - 70)
			sb.size = Vector2(sw, 30)
			sb.clip_text = true
			sb.text_overrun_behavior = TextServer.OVERRUN_TRIM_ELLIPSIS
			sb.disabled = off
			b.add_child(sb)
			sx += sw + 4
	if off:
		body.modulate = Color(0.7, 0.7, 0.74, 0.92)
	if used:   # TIPS1: in the combination already - dimmed, a band across the picture, the slot's number
		body.modulate = Color(0.55, 0.57, 0.62, 0.9)
		var band := Kit.box(b, Rect2(3, 74, w - 6, 36), o.get("used_col", Kit.ME), Kit.CLEAR, 0)
		Kit.token(band, Vector2(22, 18), 13, str(o.get("used_n", "")), Kit.GOLD)
		Kit.put(band, str(o.used), 18, Kit.INK, Rect2(42, 0, w - 54, 36), HORIZONTAL_ALIGNMENT_LEFT)
	var ln := str(o.get("line", ""))
	if ln == "" and not has_face:   # no line of its own: its kind (SAFE, RISKY - TAKES THE LEAD); the holo body says it when shown
		ln = str(o.get("kind", ""))
	if ln != "":
		var lc: Color = o.get("line_col", Kit.GRN) if str(o.get("line", "")) != "" else o.get("kind_col", Kit.DIM)
		Kit.outline(Kit.put(b, ln, 14, lc, Rect2(8, h - 27, w - 16, 23), HORIZONTAL_ALIGNMENT_CENTER, "semi"))
	return b


## A SMALL CARD in look B (a slot of your combination, his shown punches): the painting, the frame in the slot's colour (it says
## the slot's state: yours, combo gold, feint purple, red = does not reach), its number, the name and its line on a dark strip.
static func slot(o: Dictionary, sz: Vector2) -> Control:
	var b := Button.new()
	b.focus_mode = Control.FOCUS_NONE
	b.size = sz
	var col: Color = o.get("col", Kit.BLUE)
	for s in ["normal", "hover", "pressed", "disabled"]:
		b.add_theme_stylebox_override(s, Kit.style(CARD_BG, col.lightened(0.3) if s == "hover" else col, 10, 3))
	b.add_theme_stylebox_override("focus", StyleBoxEmpty.new())
	Kit.help(b, o.get("tip", ""), "up")
	if o.has("cb"):
		b.pressed.connect(o.cb)
		b.pressed.connect(Kit.click)
	var art := str(o.get("art", ""))
	var t: Texture2D = tex(art)
	b.set_meta("painted", t.resource_path if t else "")
	b.set_meta("slot_art", art)
	var win := mask(b, Rect2(3, 3, sz.x - 6, sz.y - 6), 7)
	if t:
		paint(win, win.size, t, art, false)
		strip(win, Rect2(0, win.size.y - 92, win.size.x, 92))
	else:
		Kit.box(win, Rect2(Vector2.ZERO, win.size), Color("#262f46"), Kit.CLEAR, 0)
		Kit.put(win, "?", 30, Color("#55607a"), Rect2(0, 6, win.size.x, 48), HORIZONTAL_ALIGNMENT_CENTER)
	if str(o.get("n", "")) != "":
		Kit.token(b, Vector2(19, 19), 12, str(o.n), Kit.GOLD)
	Kit.outline(Kit.put(b, str(o.get("name", "")), 20, Kit.TXT, Rect2(7, sz.y - 76, sz.x - 12, 24), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	var sub := str(o.get("sub", ""))
	var sl := Kit.wrap_text(b, sub, 14, o.get("sub_col", Color("#c9d2e6")), Rect2(7, sz.y - 53, sz.x - 12, 50), "semi")
	Kit.outline(sl)
	return b
