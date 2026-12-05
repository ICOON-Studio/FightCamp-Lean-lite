extends RefCounted
## CARDFACE4 / 5 (S597): what sits ON a painted card besides its words - the same pieces as proto/twohands/cardface.js.
## CARDFACE5 (his marks of 4 Dec: "why you dont make our holo smaller ?", "stop using this annoying glow remove it from everywhere
## and use better effect", "use different colours for damage and stamina"; then the CARDFACE4C critic's list):
## - MARKS: per painting (0..1 of the 384 x 576 picture) where the punch lands and the two painted fighters head to knee (the
##   seat must never sit on them; tests/fight4_cardface_test.gd checks both homes against these numbers)
## - the crop: cover, centred across, 35% down (CSS object-fit cover / object-position 50% 35%: the web card and this one match)
## - strike(): THE IMPACT MARK - 4 short sharp white strike lines on the spot the punch lands, a dark edge under them; no blur,
##   no glow, no blend (the CARDFACE4 flare is gone)
## - seat(): our holo (Fight4CardFace, 32 x 46) in a plain dark seat bottom-right, under the painted men's knees; added to the card
##   button itself, so a dimmed (used / off) card never dims it. Speed = three short notches on its top rim (notches()).
## - stat(): a labelled number - "DMG 7", "x 12", "CRIT 27%" - the label in small caps, the number in its colour
## - short_line(): the card's one line, 18 characters at most (the hover keeps the sentence)
## - legend(): one line over the hand for the first LEGEND_FIGHTS fights
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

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
const SEAT := Vector2(34, 50)          # the holo's seat (the figure 32 x 46 inside); the same rect as cardface.js SEAT.seat at 150 x 236
const SEAT_INSET := Vector2(6, 18)     # from the card's right and bottom edges (the one short line runs under it)
const SEAT_INSET_NOLINE := Vector2(6, 8)
const SEAT_BG := Palette.F4_CARDSEAT_SEAT_BG
const CREAM := Palette.F4_CARDSEAT_CREAM
const DMG := Palette.F4_CARDSEAT_DMG          # damage RED
const STAM := Palette.F4_CARDSEAT_STAM         # stamina GREEN (the cost coin)
const STAM_INK := Palette.F4_CARDSEAT_STAM_INK
const CRIT := Palette.F4_CARDSEAT_CRIT         # crit GOLD
const LABEL := Palette.F4_CARDSEAT_LABEL
const LINE_MAX := 18
const LEGEND_FIGHTS := 3
const LEGEND_FILE := "user://cardface_legend.cfg"
## the strike lines: [angle in degrees, from r, to r] round the landing spot (cardface.js STRIKE)
const STRIKE := [[-150.0, 7.0, 17.0], [-95.0, 8.0, 19.0], [-35.0, 7.0, 17.0], [25.0, 8.0, 16.0]]
## THE SHORT LINE (critic 2: "one line, at most 18 characters, written for the space") - the same table as cardface.js SHORT
const SHORT := [["^COMBO \\+(\\d+) behind the .*", "combo crit +$1"], ["^\\+ next punch crit \\+(\\d+)", "next +$1 crit"],
	["^\\+ head crit \\+(\\d+) after", "+ head crit +$1"], ["^\\+ head punches crit \\+(\\d+)", "+ head crit +$1"],
	["^\\+ cannot be slipped", "+ can't be slipped"], ["^- miss it and he leads", "- miss: he leads"], ["^does not reach from \\w+", "too far from here"],
	["^costs (\\d+): not enough stamina", "needs $1 stamina"], ["^no stamina or no guard", "no stamina / guard"], ["^\\+ works on his .*", "+ beats his punch"],
	["^- his .* cannot be slipped", "- can't slip it"], ["^the ropes are behind you", "ropes behind you"], ["^\\+ his .* falls short", "+ he falls short"],
	["^- his .* still reaches", "- still reaches"], ["^\\+ land yours: he stops", "+ land: he stops"], ["^nothing of yours reaches", "nothing reaches"],
	["^too far: Close or Mid only", "Close or Mid only"], ["^- the referee takes a POINT", "- loses a POINT"], ["^- the referee warns you", "- ref warns you"],
	["^\\+ his combination ends, you lead", "+ you lead"], ["^costs nothing", "free"], ["^the exchange ends here", "ends the exchange"],
	["^- each block wears your guard \\((\\d+)\\)", "- wears guard ($1)"], ["^- if it fails you have no defence", "- fail: no defence"],
	["^\\+ land it and he stops", "+ land: he stops"], ["^\\+ no defence for him", "+ he can't defend"], ["^shows the first punch", "shows 1st punch"],
	["^with (\\d+) punches at most", "$1 punches at most"], ["^your guard is broken", "guard broken"], ["^costs (\\d+)$", "$1 stamina"],
	["^COMBO: crit \\+(\\d+)", "combo crit +$1"], ["^click: put it in as the FAKE", "click: the FAKE"], ["^click a punch to fake it", "click a punch"],
	["^then click the punch to fake", "then pick a punch"], ["^on slot (\\d+) - click to take it off", "on slot $1"], ["^in slot (\\d+) - click to take it out", "in slot $1"],
	["^Guard up: lead hand only.*", "lead hand only"], ["^IN (\\d+)%: jams any kick.*", "IN $1%: jams the kick"]]

static var _counted := false
static var _short_re: Array = []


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


## the seat's rect in a card of size sz (line: the card has its one short line under the seat)
static func seat_rect(sz: Vector2, line: bool = true) -> Rect2:
	return Rect2(sz - (SEAT_INSET if line else SEAT_INSET_NOLINE) - SEAT, SEAT)


## THE IMPACT MARK: 4 short white strike lines on the spot the punch lands (a punch only; a defence draws nothing). win: the
## painting's box. null when the painting has no spot.
static func strike(win: Control, id: String) -> Control:
	var m: Dictionary = MARKS.get(paint_key(id), {})
	if m.is_empty() or m.hit == null or not Face.D.CARDS.has(id):
		return null
	var c := crop(win.size)
	var at := Vector2(c[0] + float(m.hit[0]) * PW * c[2], c[1] + float(m.hit[1]) * PH * c[2])
	var t := Control.new()
	t.name = "Strike"
	t.size = Vector2(40, 40)
	t.position = at - t.size / 2.0
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	t.set_meta("cf_strike", at)
	t.draw.connect(func() -> void:
		for pass_ in [[Palette.F4_RGBA_0_0_0_67, 4.4], [Palette.F4_WHITE, 2.4]]:
			for s in STRIKE:
				var d := Vector2.from_angle(deg_to_rad(float(s[0])))
				t.draw_line(Vector2(20, 20) + d * float(s[1]), Vector2(20, 20) + d * float(s[2]), pass_[0], pass_[1], true))
	win.add_child(t)
	return t


## the soft dark corner under HIT / STOPS (top right of the painting) - a shadow, never a glow
static var _fade_tex: GradientTexture2D = null
static func corner_fade(win: Control) -> void:
	if _fade_tex == null:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.4, 1.0])
		g.colors = PackedColorArray([Palette.F4_RGBA_0_0_0_88, Palette.F4_RGBA_0_0_0_66, Palette.F4_RGBA_0_0_0_0])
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
	t.size = Vector2(minf(104.0, win.size.x * 0.68), 78)
	t.position = Vector2(win.size.x - t.size.x, 0)
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	win.add_child(t)


## the seat with the card's holo, on the card button b (never inside the dimmed body); speed notches on its rim for a punch.
## false when the id has no figure.
static func seat(b: Control, id: String, sz: Vector2, line: bool = true) -> bool:
	var r: Array = Face.make(id)
	if r[0] == null:
		return false
	var rect := seat_rect(sz, line)
	var m := Kit.box(b, rect, SEAT_BG, Color(Face.HOLO, 0.33), 7, 1)
	m.mouse_filter = Control.MOUSE_FILTER_PASS
	m.name = "Seat"
	var fig: Control = r[0]
	fig.position = Vector2((rect.size.x - fig.size.x) / 2.0, rect.size.y - fig.size.y - 2.0)
	m.add_child(fig)
	m.set_meta("cf_seat", id)
	m.set_meta("cf_mark", fig.get_meta("cf_mark"))
	if int(r[1]) > 0:
		var n := notches(int(r[1]), b)
		n.position = Vector2(3, -4)
		m.add_child(n)
	Kit.help(m, "# The target\n%s" % _tip_of(id, str(fig.get_meta("cf_zone"))), "up", b)
	return true


## CARDFACE6B (his OK on Q-S294-395): THE SMALL FACE's seat (Fight4CardArt.compact, 150 x 106) - the same holo at 0.66 (22 x 33)
## on the right edge under HIT, the landing place red; no speed notches at that size (f4_hand.js #cards.mini .cfseat, zoom .66)
const SMALL_SEAT := Vector2(22, 33)
const SMALL_INSET := Vector2(5, 4)


static func small_seat(b: Control, id: String, sz: Vector2) -> Control:
	var r: Array = Face.make(id, Vector2(21, 30))
	if r[0] == null:
		return null
	var rect := Rect2(sz - SMALL_INSET - SMALL_SEAT, SMALL_SEAT)
	var m := Kit.box(b, rect, SEAT_BG, Color(Face.HOLO, 0.33), 5, 1)
	m.mouse_filter = Control.MOUSE_FILTER_PASS
	m.name = "SmallSeat"
	var fig: Control = r[0]
	fig.position = Vector2((rect.size.x - fig.size.x) / 2.0, rect.size.y - fig.size.y - 1.0)
	m.add_child(fig)
	m.set_meta("cf_seat", id)
	m.set_meta("cf_mark", fig.get_meta("cf_mark"))
	Kit.help(m, "# The target\n%s" % _tip_of(id, str(fig.get_meta("cf_zone"))), "up", b)
	return m


static func _tip_of(id: String, zone: String) -> String:
	var t := {"face": "the head, straight down the middle", "chin": "the chin, from below", "templeL": "the side of the head, from his right",
		"templeR": "the side of the head, from his left", "topR": "the top of the head, over his guard", "gut": "the body",
		"ribsL": "the ribs, from his right", "ribsR": "the ribs, from his left", "legs": "the legs"}
	if t.has(zone) and Face.D.CARDS.has(id):
		return "LANDS ON|" + str(t[zone]) + "|red"
	var d := {"guard": "the head and the body front", "blockhigh": "a wall in front of the head", "blocklow": "a wall in front of the belly",
		"slip": "the head moves off the line", "roll": "the head dips under a hook", "clinch": "ties him up", "takeit": "nothing",
		"feint": "he looks at the punch you fake", "in": "a step closer", "stepin": "a step closer", "back": "a step away", "circle": "off the ropes"}
	return "COVERS|" + str(d.get(id, ""))


## speed: three short slanted notches, n lit cream, the rest dim; 27 x 5 px (on the seat's top rim)
static func notches(n: int, anchor: Control = null) -> Control:
	var c := Control.new()
	c.name = "Speed"
	c.custom_minimum_size = Vector2(28, 6)
	c.size = Vector2(28, 6)
	c.mouse_filter = Control.MOUSE_FILTER_PASS
	c.set_meta("cf_speed", n)
	c.draw.connect(func() -> void:
		for i in 3:
			var x := 1.0 + i * 9.0
			var pts := PackedVector2Array([Vector2(x + 3, 0), Vector2(x + 10, 0), Vector2(x + 7, 5), Vector2(x, 5)])
			c.draw_colored_polygon(pts, Color(CREAM, 1.0 if i < n else 0.22))
			c.draw_polyline(pts + PackedVector2Array([pts[0]]), Palette.F4_RGBA_0_0_0_65, 1.0, true))
	Kit.help(c, "# Speed\nSPEED|%s (%d of 3 notches)\nFASTER|goes first when two punches meet" % [Face.SPEED_T[4 - n] if n > 0 else "", n], "up", anchor)
	return c


## the old name (CARDFACE4)
static func streaks(n: int, anchor: Control = null) -> Control:
	return notches(n, anchor)


## a small-caps label (under Kit's 14 px floor on purpose: a tag, not a sentence - like the holo's HEAD / BODY tags)
static func tag(parent: Control, text: String, pos: Vector2, px: int, col: Color) -> Label:
	var l := Label.new()
	l.text = text
	l.add_theme_font_override("font", Kit.font_of("bold"))
	l.add_theme_font_size_override("font_size", px)
	l.add_theme_color_override("font_color", col)
	l.add_theme_constant_override("outline_size", 3)
	l.add_theme_color_override("font_outline_color", Palette.F4_RGBA_0_0_0_85)
	l.position = pos
	l.size = Vector2(l.get_minimum_size().x, px + 4)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l


## one labelled stat: "DMG 7" - its label small caps, its number in the display face. Returns its width.
static func stat(parent: Control, pos: Vector2, label: String, v: String, col: Color, word: String, anchor: Control = null, px: int = 20) -> float:
	var t := tag(parent, label, pos + Vector2(0, px - 13), 11, LABEL if label != "x" else Palette.F4_FF9D93)
	# CARDFACE6B: the label measured by its own font (a label not yet in the tree reports the default 16 px font - DMG read 39 px
	# wide for 21, so every .exe card had a wide gap the web does not have, and the small face's CRIT ran under its holo)
	var tw := Kit.font_of("bold").get_string_size(label, HORIZONTAL_ALIGNMENT_LEFT, -1, 11).x + 4.0
	var w := num_w(v, px)
	var l := Kit.outline(Kit.put(parent, v, px, col, Rect2(pos + Vector2(tw, -2), Vector2(w, px + 6)), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	l.add_theme_font_override("font", num_font())
	l.add_theme_font_size_override("font_size", px)
	l.clip_text = false
	l.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	l.mouse_filter = Control.MOUSE_FILTER_PASS
	Kit.help(l, "# %s\n%s|%s" % [word.capitalize(), word, v], "up", anchor)
	l.set_meta("cf_stat", label)
	return tw + w


## the width a stat takes (label + number)
static func stat_w(label: String, v: String, px: int = 20) -> float:
	return Kit.font_of("bold").get_string_size(label, HORIZONTAL_ALIGNMENT_LEFT, -1, 11).x + 6.0 + num_w(v, px)


## the stat numbers' type: the condensed display face upright (the slanted one blurs under 20 px)
static var _num: FontVariation = null
static func num_font() -> Font:
	if _num == null:
		_num = FontVariation.new()
		_num.base_font = load(Kit.DISPLAY_FONT)
		_num.variation_embolden = 0.1
	return _num


## a stat number's width as its own label draws it (outline included)
static func num_w(v: String, px: int) -> float:
	return num_font().get_string_size(v, HORIZONTAL_ALIGNMENT_LEFT, -1, px).x + 3.0


## the card's one line as it stands on the card: 18 characters at most (the table, then a cut at a word)
static func short_line(s: String) -> String:
	if _short_re.is_empty():
		for p in SHORT:
			_short_re.append([RegEx.create_from_string(str(p[0])), str(p[1])])
	var t := s.strip_edges()
	for p in _short_re:
		var re: RegEx = p[0]
		if re.search(t) != null:
			t = re.sub(t, str(p[1]))
			break
	var m := 2 * LINE_MAX   # KICKUI1 bug 6: two rows of 18 - a sentence is never chopped at one row ("IN 67%: jams any")
	if t.length() <= m:
		return t
	var cut := t.substr(0, m + 1)
	var j := cut.rfind(" ")
	return (cut.substr(0, j) if j > 8 else t.substr(0, m)).strip_edges()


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


## the one-line legend: notches = speed, red = where it lands / damage, green = stamina
static func legend(parent: Control, pos: Vector2) -> Control:
	var p := Kit.box(parent, Rect2(pos, Vector2(420, 24)), Palette.F4_RGBA_4_6_9_85, Palette.F4_RGBA_100_100_100_20, 5, 1)
	p.name = "CardLegend"
	var x := 8.0
	var s := notches(3)
	s.position = Vector2(x, 9)
	p.add_child(s)
	x += 34
	for it in [["speed", null], ["where it lands", Face.HIT], ["damage", DMG], ["stamina", STAM]]:
		if it[1] != null:
			var dot := Kit.box(p, Rect2(x, 6, 12, 12), it[1], Kit.CLEAR, 6 if str(it[0]) != "damage" else 2)
			dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
			x += 16
		var w := Kit.put(p, str(it[0]), 15, Kit.TXT, Rect2(x, 1, 140, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
		x += w.get_minimum_size().x + 14
	p.size.x = x
	return p
