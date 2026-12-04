extends RefCounted
## CARDFACE4 (S597; the CARDFACE3 critic's list to 10/10 + his note "card frame needs optimizing"): what sits ON a painted card
## besides its words - the same pieces as proto/twohands/cardface.js:
## - MARKS: per painting (0..1 of the 384 x 576 picture) where the punch lands (the flare) and the two painted fighters head to
##   knee (the medallion must never sit on them; tests/fight4_cardface_test.gd checks both homes against these numbers)
## - the crop: cover, centred across, 35% down (CSS object-fit cover / object-position 50% 35%: the web card and this one match)
## - flare(): a soft additive glow in the power colour on the spot the punch lands, inside the painting
## - medallion(): the target figure's seat - the cost coin's gold as a rim, dark warm inside - at the card's right edge in the
##   name band's shade; it is added to the card button itself, so a dimmed (used / off) card never dims it
## - streaks(): speed as 3 cream motion streaks, n lit (gold stays for cost only)
## - stat(): a small icon (damage fist, crit star, crit-damage burst) + its number; the word on hover
## - legend(): one line over the hand for the first LEGEND_FIGHTS fights (then the hover of a streak or the medallion says it)

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Face := preload("res://scripts/ui/fight4/Fight4CardFace.gd")

const MARKS := {
	"jab": {"hit": [0.37, 0.25], "men": [[0.05, 0.17, 0.48, 0.66], [0.52, 0.17, 0.93, 0.66]]},
	"stiff": {"hit": [0.36, 0.23], "men": [[0.10, 0.22, 0.45, 0.66], [0.45, 0.18, 0.88, 0.66]]},
	"cross": {"hit": [0.30, 0.23], "men": [[0.05, 0.22, 0.40, 0.66], [0.40, 0.20, 0.95, 0.66]]},
	"hook": {"hit": [0.33, 0.14], "men": [[0.08, 0.12, 0.42, 0.66], [0.38, 0.10, 0.90, 0.66]]},
	"check": {"hit": [0.33, 0.16], "men": [[0.08, 0.15, 0.40, 0.66], [0.35, 0.15, 0.85, 0.69]]},
	"rhook": {"hit": [0.32, 0.33], "men": [[0.05, 0.30, 0.45, 0.69], [0.35, 0.10, 0.92, 0.69]]},
	"upper": {"hit": [0.35, 0.14], "men": [[0.08, 0.10, 0.45, 0.66], [0.40, 0.10, 0.95, 0.68]]},
	"over": {"hit": [0.32, 0.21], "men": [[0.05, 0.20, 0.45, 0.69], [0.25, 0.10, 0.90, 0.69]]},
	"bjab": {"hit": [0.31, 0.42], "men": [[0.12, 0.18, 0.45, 0.66], [0.45, 0.20, 0.90, 0.66]]},
	"bhook": {"hit": [0.29, 0.39], "men": [[0.10, 0.15, 0.45, 0.66], [0.40, 0.25, 0.92, 0.66]]},
	"guard": {"hit": [0.62, 0.22], "men": [[0.08, 0.18, 0.45, 0.66], [0.50, 0.17, 0.88, 0.66]]},
	"feint": {"hit": null, "men": [[0.08, 0.25, 0.40, 0.66], [0.40, 0.18, 0.90, 0.66]]},
	"stepin": {"hit": null, "men": [[0.10, 0.17, 0.40, 0.66], [0.45, 0.15, 0.85, 0.66]]},
	"back": {"hit": null, "men": [[0.08, 0.25, 0.40, 0.66], [0.55, 0.20, 0.95, 0.66]]},
	"circle": {"hit": null, "men": [[0.08, 0.25, 0.35, 0.66], [0.55, 0.22, 0.85, 0.66]]},
	"blockhigh": {"hit": [0.63, 0.24], "men": [[0.08, 0.20, 0.50, 0.66], [0.50, 0.18, 0.95, 0.66]]},
	"blocklow": {"hit": [0.66, 0.33], "men": [[0.18, 0.25, 0.50, 0.66], [0.55, 0.18, 0.90, 0.66]]},
	"slip": {"hit": [0.62, 0.27], "men": [[0.05, 0.18, 0.48, 0.66], [0.48, 0.20, 0.90, 0.66]]},
	"roll": {"hit": [0.60, 0.36], "men": [[0.05, 0.20, 0.50, 0.66], [0.45, 0.22, 0.85, 0.66]]},
	"clinch": {"hit": null, "men": [[0.15, 0.08, 0.70, 0.69], [0.40, 0.08, 0.92, 0.69]]},
	"takeit": {"hit": null, "men": [[0.08, 0.20, 0.50, 0.66], [0.50, 0.18, 0.95, 0.66]]}}
const PW := 384.0
const PH := 576.0
const MED := Vector2(44, 60)          # the medallion (the figure 36 x 54 inside); MED_SMALL on a card with answer buttons
const MED_SMALL := Vector2(38, 52)
const MED_INSET := Vector2(4, 6)      # from the card's right and bottom edges
const CREAM := Color("#fff2d6")
const COIN := Color("#f2b81f")
const COIN_HI := Color("#fff3b0")
const WARM := Color("#24180b")
const LEGEND_FIGHTS := 3
const LEGEND_FILE := "user://cardface_legend.cfg"

static var _flare_tex: GradientTexture2D = null
static var _fade_tex: GradientTexture2D = null
static var _counted := false


## the painting's file name for a card id (Kit.ART, and the Feint's own painting)
static func paint_key(id: String) -> String:
	return "feint" if id == "feint" else str(Kit.ART.get(id, ""))


## cover crop of the painting in a box of size sz: [offset x, offset y, scale]
static func crop(sz: Vector2) -> Array:
	var s := maxf(sz.x / PW, sz.y / PH)
	return [(sz.x - PW * s) * 0.5, (sz.y - PH * s) * 0.35, s]


## a rect in the painting box -> 0..1 of the painting [x0, y0, x1, y1]
static func to_paint(r: Rect2, sz: Vector2) -> Array:
	var c := crop(sz)
	return [(r.position.x - c[0]) / c[2] / PW, (r.position.y - c[1]) / c[2] / PH, (r.end.x - c[0]) / c[2] / PW, (r.end.y - c[1]) / c[2] / PH]


static func overlaps(a: Array, b: Array) -> bool:
	return a[0] < b[2] and b[0] < a[2] and a[1] < b[3] and b[1] < a[3]


## the medallion's rect in a card of size sz
static func med_rect(sz: Vector2, small: bool = false) -> Rect2:
	var m := MED_SMALL if small else MED
	return Rect2(sz - MED_INSET - m, m)


## the flare: one soft additive glow in the power colour on the spot the punch lands (a defence: where the cover meets his punch,
## in defence blue). win: the painting's box. null when the painting has no spot.
static func flare(win: Control, id: String, col: Color) -> TextureRect:
	var m: Dictionary = MARKS.get(paint_key(id), {})
	if m.is_empty() or m.hit == null:
		return null
	if _flare_tex == null:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.2, 0.5, 1.0])
		g.colors = PackedColorArray([Color(1, 1, 1, 1), Color(1, 1, 1, 0.8), Color(1, 1, 1, 0.3), Color(1, 1, 1, 0)])
		_flare_tex = GradientTexture2D.new()
		_flare_tex.gradient = g
		_flare_tex.fill = GradientTexture2D.FILL_RADIAL
		_flare_tex.fill_from = Vector2(0.5, 0.5)
		_flare_tex.fill_to = Vector2(1.0, 0.5)
		_flare_tex.width = 64
		_flare_tex.height = 64
	var c := crop(win.size)
	var at := Vector2(c[0] + float(m.hit[0]) * PW * c[2], c[1] + float(m.hit[1]) * PH * c[2])
	var t := TextureRect.new()
	t.texture = _flare_tex
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.size = Vector2(54, 54)
	t.position = at - t.size / 2.0
	t.modulate = col.lerp(Color.WHITE, 0.15)
	var mat := CanvasItemMaterial.new()
	mat.blend_mode = CanvasItemMaterial.BLEND_MODE_ADD
	t.material = mat
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	t.set_meta("cf_flare", at)
	win.add_child(t)
	return t


## the soft dark corner under HIT / STOPS (top right of the painting)
static func corner_fade(win: Control) -> void:
	if _fade_tex == null:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.4, 1.0])
		g.colors = PackedColorArray([Color(0, 0, 0, 0.85), Color(0, 0, 0, 0.6), Color(0, 0, 0, 0)])
		_fade_tex = GradientTexture2D.new()
		_fade_tex.gradient = g
		_fade_tex.fill = GradientTexture2D.FILL_RADIAL
		_fade_tex.fill_from = Vector2(1, 0)
		_fade_tex.fill_to = Vector2(0.25, 0.75)
		_fade_tex.width = 64
		_fade_tex.height = 48
	var t := TextureRect.new()
	t.texture = _fade_tex
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.size = Vector2(minf(100.0, win.size.x * 0.66), 74)
	t.position = Vector2(win.size.x - t.size.x, 0)
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	win.add_child(t)


## the medallion with the card's figure, on the card button b (never inside the dimmed body). false when the id has no figure.
static func medallion(b: Control, id: String, sz: Vector2, small: bool = false) -> bool:
	var r: Array = Face.make(id, Vector2(31, 46) if small else Vector2(36, 54))
	if r[0] == null:
		return false
	var rect := med_rect(sz, small)
	var rad := int(rect.size.x / 2.0)
	var m := Kit.box(b, rect, WARM, COIN, rad, 3)
	var st: StyleBoxFlat = m.get_theme_stylebox("panel")
	st.shadow_color = Color(0, 0, 0, 0.8)
	st.shadow_size = 4
	st.shadow_offset = Vector2(0, 2)
	st.anti_aliasing = true
	var hi := Kit.box(m, Rect2(Vector2(2.5, 2.5), rect.size - Vector2(5, 5)), Color(0, 0, 0, 0), Color(COIN_HI, 0.55), rad - 2, 1)
	hi.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var fig: Control = r[0]
	fig.position = (rect.size - fig.size) / 2.0 + Vector2(0, 1)
	m.add_child(fig)
	m.mouse_filter = Control.MOUSE_FILTER_PASS
	m.set_meta("cf_med", id)
	m.set_meta("cf_mark", fig.get_meta("cf_mark"))
	m.name = "Medallion"
	var ft := str(fig.get_meta("cf_zone"))
	Kit.help(m, "# The target\n%s" % _tip_of(id, str(ft)), "up", b)
	return true


static func _tip_of(id: String, zone: String) -> String:
	var t := {"face": "the head, straight down the middle", "chin": "the chin, from below", "templeL": "the side of the head, from his right",
		"templeR": "the side of the head, from his left", "topR": "the top of the head, over his guard", "gut": "the body",
		"ribsL": "the ribs, from his right", "ribsR": "the ribs, from his left"}
	if t.has(zone) and Face.D.CARDS.has(id):
		return "LANDS ON|" + str(t[zone]) + "\nCOLOUR|its power: yellow light, orange medium, red heavy"
	var d := {"guard": "the head and the body front", "blockhigh": "a wall in front of the head", "blocklow": "a wall in front of the belly",
		"slip": "the head moves off the line", "roll": "the head dips under a hook", "clinch": "ties him up", "takeit": "nothing",
		"feint": "he looks at your first punch", "in": "a step closer", "stepin": "a step closer", "back": "a step away", "circle": "off the ropes"}
	return "COVERS|" + str(d.get(id, ""))


## speed: 3 cream streaks, n lit (the rest at 20%); 48 x 6 px
static func streaks(n: int, anchor: Control = null) -> Control:
	var c := Control.new()
	c.custom_minimum_size = Vector2(52, 7)
	c.size = Vector2(52, 7)
	c.mouse_filter = Control.MOUSE_FILTER_PASS
	c.set_meta("cf_speed", n)
	c.draw.connect(func() -> void:
		for i in 3:
			var x := 2.0 + i * 17.0
			var pts := PackedVector2Array([Vector2(x + 2.5, 1), Vector2(x + 16.5, 1), Vector2(x + 14, 5), Vector2(x, 5)])
			if i < n:
				c.draw_colored_polygon(PackedVector2Array([pts[0] - Vector2(0, 1), pts[1] - Vector2(0, 1), pts[2] + Vector2(0, 1), pts[3] + Vector2(0, 1)]), Color(CREAM, 0.3))
			c.draw_colored_polygon(pts, Color(CREAM, 1.0 if i < n else 0.2)))
	Kit.help(c, "# Speed\nSPEED|%s (%d of 3 streaks)\nFASTER|goes first when two punches meet" % [Face.SPEED_T[4 - n] if n > 0 else "", n], "up", anchor)   # above its card
	return c


## a small icon: "d" damage (a fist), "c" crit chance (a star), "x" crit damage (a burst)
static func icon(kind: String, col: Color, px: float = 12.0) -> Control:
	var c := Control.new()
	c.custom_minimum_size = Vector2(px, px)
	c.size = Vector2(px, px)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.draw.connect(func() -> void:
		var k := px / 20.0
		var pts := PackedVector2Array()
		match kind:
			"c", "x":
				var n := 5 if kind == "c" else 8
				for i in n * 2:
					var a := -PI / 2.0 + PI * i / n
					var r := 9.2 if i % 2 == 0 else (3.9 if kind == "c" else 4.6)
					pts.append((Vector2(10, 10.4) + Vector2(cos(a), sin(a)) * r) * k)
			_:
				for v in [Vector2(3, 7), Vector2(5, 3.4), Vector2(13, 3), Vector2(15, 5), Vector2(17, 6.4), Vector2(17, 12), Vector2(14, 17), Vector2(7, 17), Vector2(3, 13)]:
					pts.append(v * k)
		c.draw_colored_polygon(pts, col)
		c.draw_polyline(pts + PackedVector2Array([pts[0]]), Color(0, 0, 0, 0.6), 1.0, true))
	return c


## one stat: icon + number (display type), its word on hover. Returns its width.
static func stat(parent: Control, pos: Vector2, kind: String, v: String, col: Color, word: String, anchor: Control = null, px: int = 21) -> float:
	var ip := roundf(px * 0.57)
	var ic := icon(kind, col.lightened(0.1) if kind != "c" else Kit.GOLD, ip)
	ic.position = pos + Vector2(0, 6 + (21 - px) * 0.5)
	parent.add_child(ic)
	var w := num_w(v, px)
	var l := Kit.outline(Kit.put(parent, v, px, col, Rect2(pos + Vector2(ip + 1, -2 + (21 - px) * 0.5), Vector2(w, 26)), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	l.add_theme_font_override("font", num_font())
	l.add_theme_font_size_override("font_size", px)
	l.clip_text = false   # measured by its own label: never trimmed to "22..."
	l.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	l.mouse_filter = Control.MOUSE_FILTER_PASS
	Kit.help(l, "# %s\n%s|%s" % [word.capitalize(), word, v], "up", anchor)   # above its card, never over the next card
	l.set_meta("cf_stat", kind)
	return ip + 1.0 + w


## the biggest font (21 down to 14) at which the stats fit in room px (a 5 px gap between them) - never under the medallion
static func stat_px(vals: Array, room: float) -> int:
	for px in range(21, 15, -1):
		var tot := 5.0 * (vals.size() - 1)
		for v in vals:
			tot += roundf(px * 0.57) + 1.0 + num_w(str(v), px)
		if tot <= room:
			return px
	return 16


## the stat numbers' type: the condensed display face UPRIGHT (the slanted one blurs under 20 px and the game swaps it for
## a wide bold, which pushed the third number under the medallion)
static var _num: FontVariation = null
static func num_font() -> Font:
	if _num == null:
		_num = FontVariation.new()
		_num.base_font = load(Kit.DISPLAY_FONT)
		_num.variation_embolden = 0.1
	return _num


## a stat number's width as its own label draws it (outline included)
static func num_w(v: String, px: int) -> float:
	return num_font().get_string_size(v, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x + 3.0   # + the 3 px outline (a Label off the tree ignores its size override)


## true while the legend shows (the first LEGEND_FIGHTS fights this player opened; counted once per game run)
static func legend_on() -> bool:
	var cf := ConfigFile.new()
	cf.load(LEGEND_FILE)
	var n := int(cf.get_value("cards", "fights", 0))
	if not _counted:
		_counted = true
		cf.set_value("cards", "fights", n + 1)
		cf.save(LEGEND_FILE)
	return n < LEGEND_FIGHTS


## the one-line legend: streaks = speed, glow = where it lands, blue = what it covers, the medallion = the target
static func legend(parent: Control, pos: Vector2) -> Control:
	var p := Kit.box(parent, Rect2(pos, Vector2(470, 24)), Color(0.04, 0.055, 0.086, 0.85), Color(Kit.GOLD, 0.35), 5, 1)
	p.name = "CardLegend"
	var x := 8.0
	var s := streaks(3)
	s.position = Vector2(x, 9)
	s.scale = Vector2(0.7, 0.9)
	p.add_child(s)
	x += 40
	for it in [["speed", null], ["where it lands", Color("#ff9a2e")], ["what it covers", Face.DEF], ["the target", COIN]]:
		if it[1] != null:
			var dot := Kit.box(p, Rect2(x, 6, 12, 12), it[1], Kit.CLEAR, 6 if str(it[0]) != "what it covers" else 2)
			dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
			x += 16
		var w := Kit.put(p, str(it[0]), 15, Kit.TXT, Rect2(x, 1, 140, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		x += w.get_minimum_size().x + 14
	p.size.x = x
	return p
