extends Control
## The target figure of a card. HOLOFIX1 (S597, owner 4 Dec: "i saw some pictures with our holo few sessions earlier and now it
## dissapeared form everywhere and you use your stupid tube like holo can you fix the holo everywhere"): the figure is OUR HOLO -
## the bought ecorche muscle picture (assets/ui/body/holo_m.png / holo_f.png), cropped head to the thighs (CROP), 32 x 46 at hand
## size in a plain dark seat (Fight4CardSeat.seat) - never a figure drawn from circles and lines. A punch lights the part it hits RED
## through the part mask (holo_part.gdshader: chin, a temple, the top of the head, the gut, a side of the ribs, the legs) and its
## mark says HOW in red: a hook an arc from its side, the overhand an arc over the top, the uppercut a rising stroke under the chin,
## a body hook an arc at the ribs; straights none. A defence lights what it covers BLUE on a dimmed figure
## (CARDFACE6B: COVERS, the shader's cover) and draws its shape in blue (Block a bar in
## front of the head, Block low a bar at the belly, Guard a shield, Slip a side arrow, Roll a U under the head, Clinch two arms
## round the body); Take it a dimmed figure. Steps light the legs green (a faint copy where he was); the feint the head and body
## purple. No glow: the marks are hard lines with a dark edge under them. Same numbers as proto/twohands/cardface.js (MK, in the
## card crop's units VIEW 80 x 115). Metas: cf_id, cf_zone, cf_col, cf_mark, cf_holo (the picture's path).

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Palette := preload("res://scripts/ui/Palette.gd")
const PART_SHADER := preload("res://scripts/ui/fight4/holo_part.gdshader")

const HOLO := Color("#6fd3ff")
const HIT := Color("#ff3b30")
const DEF := Color("#4da3ff")
const MOVE := Color("#5fe08e")
const TRICK := Color("#b48cff")
const NONE := Color("#9aa6bd")
## CARDFACE6B (his OK on the sheet, Q-S294-395 "Holo on every card: red where it lands, blue where it covers"): a defence lights
## the part it COVERS in COVER blue on a dimmed figure (the shader's `cover`). The same table as cardface.js COVERS (the test compares).
const COVER := Palette.F4_COVER_BLUE
const COVERS := {"blockhigh": ["head"], "blocklow": ["body"], "guard": ["head", "body"], "slip": ["head"], "roll": ["head"], "clinch": ["arms"]}
const EDGE := Color(0, 0, 0, 0.69)
## POWER by the card's printed damage (2-3 / 4-7 / 9): the card's FRAME colour; the lit target is always HIT red
const POWER := [[3, "LIGHT", Color("#ffe36e")], [7, "MEDIUM", Color("#ff9a2e")], [99, "HEAVY", Color("#ff3b30")]]
## a punch's speed by its weight: light = 3 notches (fast), medium 2, heavy 1; the word only in the hover help
const SPEED_N := [0, 3, 2, 1]
const SPEED_T := ["", "fast", "medium", "slow"]
const PIC := "res://assets/ui/body/holo_%s"
const CROP := Rect2(0.1, 0.0, 0.8, 0.66)       # of the picture (f4_holo.js CROPS.card)
const VIEW := Vector2(80, 115)                  # the marks' units (f4_holo.js VIEW.card)
## the shader's part codes (holo_part.gdshader)
const PART := {"head": 0, "face": 0, "body": 1, "torso": 1, "arms": 2, "legs": 3, "chin": 4, "templeL": 5, "templeR": 6, "topR": 7,
	"gut": 8, "ribsL": 9, "ribsR": 10}
## the marks (cardface.js MK): ["arc", from, control, to, arrow at, angle] | ["line", from, to, arrow at, angle] | ["rect", pos, size]
## | ["poly", points (closed, filled 0.18)] | ["u", ...] (two quadratics + an arrow) | ["arms", two double arcs]
const MK := {"templeL": ["arc", Vector2(24, 40), Vector2(22, 6), Vector2(31, 9), Vector2(33, 10), 20.0],
	"templeR": ["arc", Vector2(56, 40), Vector2(58, 6), Vector2(49, 9), Vector2(47, 10), 160.0],
	"topR": ["arc", Vector2(57, 24), Vector2(56, -2), Vector2(45, 1.5), Vector2(43, 2), 165.0],
	"chin": ["line", Vector2(40, 38), Vector2(40, 27), Vector2(40, 24), -90.0],
	"ribsL": ["arc", Vector2(20, 72), Vector2(17, 50), Vector2(26, 51), Vector2(28, 51.5), 10.0],
	"ribsR": ["arc", Vector2(60, 72), Vector2(63, 50), Vector2(54, 51), Vector2(52, 51.5), 170.0],
	"bar_high": ["rect", Vector2(28, 12), Vector2(24, 6)],
	"bar_low": ["rect", Vector2(26, 60), Vector2(28, 6)],
	"side_arrow": ["line", Vector2(54, 12), Vector2(30, 12), Vector2(27, 12), 180.0]}
const SHIELD := [Vector2(40, 0), Vector2(54, 4), Vector2(53, 34), Vector2(51.5, 44), Vector2(47, 53), Vector2(40, 60), Vector2(33, 53),
	Vector2(28.5, 44), Vector2(27, 34), Vector2(26, 4)]

static var _anchors := {}

var id := ""
var sex := "m"
var lit: Array = []          # [[part, colour, white]] - at most two
var mark := ""               # cf_mark: a punch zone, bar_high, bar_low, shield, side_arrow, u_arc, arms, dashed, legs, none
var draw_mark := ""          # the MK / shape actually drawn ("" = none)
var mark_col := DEF
var ghost := {}              # {"scale": s} | {"dx": x}: a faint copy where he was (steps)
var fig_scale := 1.0
var fig_dx := 0.0
var dim := false
var cover := false           # a defence: the picture dimmed, the covered part lit firm blue
var zone := ""


static func power_of(card_id: String) -> Array:
	var dmg := int(D.CARDS[card_id].dmg)
	for p in POWER:
		if dmg <= int(p[0]):
			return p
	return POWER[2]


## where a punch lands on a man FACING you (his right side is on your left): a lead hook his right temple, a rear hook his
## left, the overhand over the top, the uppercut the chin, body hooks the ribs, body straights the gut, a low kick the legs
static func zone_of(card_id: String) -> String:
	if not D.CARDS.has(card_id):
		return ""
	var c: Dictionary = D.CARDS[card_id]
	if str(c.zone) == "legs":
		return "legs"
	if str(c.zone) == "body":
		if str(c.line) == "hook":
			return "ribsL" if str(c.get("hand", "lead")) == "lead" else "ribsR"
		return "gut"
	if str(c.line) == "up":
		return "chin"
	if str(c.line) == "hook":
		if card_id == "over":
			return "topR"
		return "templeL" if str(c.get("hand", "lead")) == "lead" else "templeR"
	return "face"


## the baked head anchor [cx, cy, rx, ry] of a sex's picture (holo_<sex>.json) - the shader's head zones
static func head_of(s: String) -> Array:
	if not _anchors.has(s):
		var j = JSON.parse_string(FileAccess.get_file_as_string((PIC % s) + ".json"))
		_anchors[s] = (j as Dictionary).get("head", [0.5, 0.0664, 0.0716, 0.0616]) if j is Dictionary else [0.5, 0.0664, 0.0716, 0.0616]
	return _anchors[s]


## the figure for a card or picture id. Returns [Control, speed notches (0 = not a punch), frame colour, power 1-3 (0 = not a
## punch)]; [null, 0, c, 0] for no figure. who_sex: "f" for a woman's fight (holo_f), else the man's holo.
static func make(card_id: String, px: Vector2 = Vector2(32, 46), who_sex: String = "m") -> Array:
	var f = load("res://scripts/ui/fight4/Fight4CardFace.gd").new()
	f.id = card_id
	f.sex = "f" if who_sex.begins_with("f") else "m"
	f.custom_minimum_size = px
	f.size = px
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var spd := 0
	var pw := 0
	var wc := DEF
	var a := card_id
	if a == "stepin":
		a = "in"
	if D.CARDS.has(a):
		var p := power_of(a)
		f.zone = zone_of(a)
		f.lit = [["head" if f.zone == "face" else f.zone, HIT, false]]
		f.mark = f.zone
		f.draw_mark = f.zone if MK.has(f.zone) else ""
		f.mark_col = HIT
		spd = SPEED_N[int(D.CARDS[a].w)]
		wc = p[2]
		pw = POWER.find(p) + 1
	else:
		if COVERS.has(a):
			f.cover = true
			for p in COVERS[a]:
				f.lit.append([p, COVER, false])
		match a:
			"guard": f.mark = "shield"
			"blockhigh": f.mark = "bar_high"
			"blocklow": f.mark = "bar_low"
			"slip": f.mark = "side_arrow"
			"roll": f.mark = "u_arc"
			"clinch": f.mark = "arms"
			"takeit": f.dim = true; wc = NONE; f.mark = "none"
			"feint": f.lit = [["head", TRICK, false], ["body", TRICK, false]]; wc = TRICK; f.mark = "dashed"
			"in": f.lit = [["legs", MOVE, false]]; f.fig_scale = 1.04; f.ghost = {"scale": 0.84}; wc = MOVE; f.mark = "legs"
			"back": f.lit = [["legs", MOVE, false]]; f.fig_scale = 0.84; f.ghost = {"scale": 1.04}; wc = MOVE; f.mark = "legs"
			"circle": f.lit = [["legs", MOVE, false]]; f.fig_dx = 5.0; f.ghost = {"dx": -7.0}; wc = MOVE; f.mark = "legs"
			_: return [null, 0, wc, 0]
		if f.mark in ["shield", "bar_high", "bar_low", "side_arrow", "u_arc", "arms"]:
			f.draw_mark = f.mark
	f.set_meta("cf_id", card_id)
	f.set_meta("cf_zone", f.zone if f.zone != "" else (str(f.lit[0][0]) if f.lit.size() else ""))
	f.set_meta("cf_col", wc)
	f.set_meta("cf_mark", f.mark)
	f.set_meta("cf_holo", (PIC % f.sex) + ".png")
	f.set_meta("cf_cover", f.cover)
	f._build()
	return [f, spd, wc, pw]


## the picture (and a faint copy for a step), lit through the part shader; the marks over it
func _build() -> void:
	var tex := load((PIC % sex) + ".png") as Texture2D
	var at := AtlasTexture.new()
	at.atlas = tex
	at.region = Rect2(CROP.position * tex.get_size(), CROP.size * tex.get_size())
	var box := _pic_rect(at.region.size)
	if ghost.size():
		_pic("Ghost", at, box, float(ghost.get("scale", 1.0)), float(ghost.get("dx", 0.0)), Color(1, 1, 1, 0.28), false)
	_pic("Pic", at, box, fig_scale, fig_dx, Color(1, 1, 1, 0.5 if dim else 1.0), true)
	var m := Control.new()
	m.name = "Marks"
	m.position = box.position
	m.size = box.size
	m.mouse_filter = Control.MOUSE_FILTER_IGNORE
	m.draw.connect(_draw_marks.bind(m))
	add_child(m)


## the crop fitted to the figure's box, its height filling it, centred
func _pic_rect(src: Vector2) -> Rect2:
	var w := size.y * src.x / src.y
	return Rect2(Vector2((size.x - w) / 2.0, 0), Vector2(w, size.y))


func _pic(nm: String, at: AtlasTexture, box: Rect2, s: float, dx: float, mod: Color, lit_it: bool) -> void:
	var t := TextureRect.new()
	t.name = nm
	t.texture = at
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_SCALE
	t.position = box.position + Vector2(dx, 0)
	t.size = box.size
	t.pivot_offset = Vector2(box.size.x / 2.0, box.size.y)   # about his feet (the crop's foot)
	t.scale = Vector2(s, s)
	t.modulate = mod
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if lit_it:
		var mat := ShaderMaterial.new()
		mat.shader = PART_SHADER
		mat.set_shader_parameter("part_mask", load((PIC % sex) + "_mask.png"))
		var h: Array = head_of(sex)
		mat.set_shader_parameter("head_a", Vector4(h[0], h[1], h[2], h[3]))
		mat.set_shader_parameter("cover", cover)
		for i in 2:
			var key := "a" if i == 0 else "b"
			var on := i < lit.size()
			mat.set_shader_parameter("part_" + key, int(PART.get(str(lit[i][0]), -1)) if on else -1)
			if on:
				mat.set_shader_parameter("col_" + key, lit[i][1])
				mat.set_shader_parameter("white_" + key, bool(lit[i][2]))
		t.material = mat
	add_child(t)


## mark units (VIEW) to the Marks control's pixels
func _u(c: Control, v: Vector2) -> Vector2:
	return v * c.size / VIEW


static func _quad(a: Vector2, c: Vector2, b: Vector2, n: int = 10) -> Array:
	var out := []
	for i in n + 1:
		var t := float(i) / n
		out.append(a.lerp(c, t).lerp(c.lerp(b, t), t))
	return out


func _line(c: Control, pts: Array, w: float) -> void:
	var pp := PackedVector2Array()
	for v in pts:
		pp.append(_u(c, v))
	var k := c.size.x / VIEW.x
	c.draw_polyline(pp, EDGE, maxf(1.5, 6.5 * k), true)
	c.draw_polyline(pp, mark_col, maxf(1.0, w * k), true)


func _arrow(c: Control, at: Vector2, deg: float) -> void:
	var r := deg_to_rad(deg)
	var pp := PackedVector2Array()
	for v in [Vector2(0, -4.5), Vector2(6.5, 0), Vector2(0, 4.5)]:
		pp.append(_u(c, at + v.rotated(r)))
	c.draw_colored_polygon(pp, mark_col)


## the marks: short hard lines over the picture, a dark edge under each (no glow)
func _draw_marks(c: Control) -> void:
	if draw_mark == "":
		return
	if MK.has(draw_mark):
		var m: Array = MK[draw_mark]
		match str(m[0]):
			"arc":
				_line(c, _quad(m[1], m[2], m[3]), 4.0)
				_arrow(c, m[4], m[5])
			"line":
				_line(c, [m[1], m[2]], 4.0)
				_arrow(c, m[3], m[4])
			"rect":
				var r := Rect2(_u(c, m[1]), _u(c, m[2]))
				c.draw_rect(r.grow(1.0), EDGE)
				c.draw_rect(r, mark_col)
		return
	match draw_mark:
		"shield":
			var pp := PackedVector2Array()
			for v in SHIELD:
				pp.append(_u(c, v))
			c.draw_colored_polygon(pp, Color(DEF, 0.18))
			_line(c, SHIELD + [SHIELD[0]], 3.0)
		"u_arc":
			_line(c, _quad(Vector2(30, 2), Vector2(30, 30), Vector2(40, 30)) + _quad(Vector2(40, 30), Vector2(50, 30), Vector2(50, 2)), 4.0)
			_arrow(c, Vector2(50, 1), -90.0)
		"arms":
			for arc in [[Vector2(12, 52), Vector2(14, 80), Vector2(40, 78), Vector2(66, 80), Vector2(68, 52)], [Vector2(16, 40), Vector2(20, 64), Vector2(40, 62), Vector2(60, 64), Vector2(64, 40)]]:
				_line(c, _quad(arc[0], arc[1], arc[2]) + _quad(arc[2], arc[3], arc[4]), 4.0)
