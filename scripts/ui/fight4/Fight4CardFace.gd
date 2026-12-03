extends Control
## CARDFACE2 (S597, his board marks 2026-12-03-10: "REPLACE THIS WITH A SMALL HUMAN POSE HOLO AND HIGHLIGHT THE ARE THAT IT
## HITS and power maybe with colour"; Guard: "same here consistent show which part of body it defends"), REDRAWN by CARDFACE3 (his
## evening note: "the holo is terrible looking compared to the background art , one says fast which is speed the other says mid
## wihch range"): the small figure of a card is drawn like the card itself - a solid dark INK silhouette with a thin GOLD rim like
## the card border, no cyan, no word. A punch lights the part it hits in its POWER colour (light / medium / heavy from the printed
## damage); a defence lights what it covers in blue; a step the legs in green; the feint the part he looks at, dashed. A punch's
## speed is 1-3 gold chevrons (chevrons(), drawn by Fight4CardArt). Same shapes as proto/twohands/cardface.js (viewBox 40 x 64).
## Metas: cf_id, cf_zone, cf_col.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

const INK := Color("#15110b")
const RIM := Color("#ffc83a")
const DEF := Color("#4da3ff")
const MOVE := Color("#5fe08e")
const TRICK := Color("#b48cff")
const NONE := Color("#9aa6bd")
## POWER by the card's printed damage (2-3 / 4-7 / 9), the same scale on every card
const POWER := [[3, "LIGHT", Color("#ffe36e")], [7, "MEDIUM", Color("#ff9a2e")], [99, "HEAVY", Color("#ff3b30")]]
## a punch's speed by its weight: light = 3 chevrons (fast), medium 2, heavy 1; the word only in the hover help
const SPEED_N := [0, 3, 2, 1]
const SPEED_T := ["", "fast", "medium", "slow"]
const TORSO := [Vector2(11, 21), Vector2(15.5, 19.6), Vector2(20, 19.2), Vector2(24.5, 19.6), Vector2(29, 21), Vector2(27, 40), Vector2(20, 41.4), Vector2(13, 40)]
const LEG_L := [Vector2(14.6, 40.5), Vector2(19, 41.6), Vector2(16.6, 52), Vector2(15.4, 62), Vector2(11.6, 62), Vector2(12.4, 52)]
const LEG_R := [Vector2(25.4, 40.5), Vector2(21, 41.6), Vector2(23.4, 52), Vector2(24.6, 62), Vector2(28.4, 62), Vector2(27.6, 52)]
const RIBS_L := [Vector2(11.4, 24), Vector2(15.6, 24.5), Vector2(15.4, 38.5), Vector2(13.1, 39.6)]
const RIBS_R := [Vector2(28.6, 24), Vector2(24.4, 24.5), Vector2(24.6, 38.5), Vector2(26.9, 39.6)]
## the arms by pose: shoulder, elbow, glove (left side; the right is mirrored at x = 40 - x)
const ARMS := {"guard": [Vector2(11, 22), Vector2(7.8, 31), Vector2(15.2, 16.4)], "high": [Vector2(11, 22), Vector2(8.2, 28), Vector2(16.2, 8.6)],
	"low": [Vector2(11, 22), Vector2(9, 30), Vector2(15.6, 30.4)], "hold": [Vector2(11, 22), Vector2(4.6, 26), Vector2(8, 18.2)]}

var id := ""
var lit: Array = []          # [[part, colour, dashed]]
var pose := "guard"
var head_off := Vector2.ZERO
var ghost := {}              # {"head_only": true} or {"scale": s, "dx": x}
var fig_scale := 1.0
var fig_dx := 0.0
var dim := false
var zone := ""


static func power_of(card_id: String) -> Array:
	var dmg := int(D.CARDS[card_id].dmg)
	for p in POWER:
		if dmg <= int(p[0]):
			return p
	return POWER[2]


## where a punch lands on a man FACING you (his right side is on your left): a lead hook his right temple, a rear hook his
## left, the overhand over the top of his left side, the uppercut the chin, body hooks the ribs, body straights the gut
static func zone_of(card_id: String) -> String:
	if not D.CARDS.has(card_id):
		return ""
	var c: Dictionary = D.CARDS[card_id]
	if str(c.zone) == "body":
		if str(c.line) == "hook":
			return "ribsL" if str(c.hand) == "lead" else "ribsR"
		return "gut"
	if str(c.line) == "up":
		return "chin"
	if str(c.line) == "hook":
		if card_id == "over":
			return "topR"
		return "templeL" if str(c.hand) == "lead" else "templeR"
	return "face"


## the figure for a card or picture id. Returns [Control, speed chevrons (0 = not a punch), colour]; [null, 0, c] for no figure
static func make(card_id: String, px: Vector2 = Vector2(34, 50)) -> Array:
	var f = load("res://scripts/ui/fight4/Fight4CardFace.gd").new()
	f.id = card_id
	f.custom_minimum_size = px
	f.size = px
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var spd := 0
	var wc := DEF
	var a := card_id
	if a == "stepin":
		a = "in"
	if D.CARDS.has(a):
		var p := power_of(a)
		f.zone = zone_of(a)
		f.lit = [[f.zone, p[2], false]]
		spd = SPEED_N[int(D.CARDS[a].w)]
		wc = p[2]
	else:
		match a:
			"guard": f.lit = [["head", DEF, false], ["torso", DEF, false]]
			"blockhigh": f.lit = [["head", DEF, false]]; f.pose = "high"
			"blocklow": f.lit = [["torso", DEF, false]]; f.pose = "low"
			"slip": f.head_off = Vector2(-6, 2.4); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}
			"roll": f.head_off = Vector2(-3.4, 7.6); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}
			"clinch": f.lit = [["torso", DEF, false]]; f.pose = "hold"
			"takeit": f.dim = true; wc = NONE
			"feint": f.lit = [["head", TRICK, true], ["torso", TRICK, true]]; wc = TRICK
			"in": f.lit = [["legs", MOVE, false]]; f.fig_scale = 1.06; f.ghost = {"scale": 0.84}; wc = MOVE
			"back": f.lit = [["legs", MOVE, false]]; f.fig_scale = 0.84; f.ghost = {"scale": 1.06}; wc = MOVE
			"circle": f.lit = [["legs", MOVE, false]]; f.fig_dx = 4.0; f.ghost = {"dx": -6.0}; wc = MOVE
			_: return [null, 0, wc]
	f.set_meta("cf_id", card_id)
	f.set_meta("cf_zone", f.zone if f.zone != "" else (str(f.lit[0][0]) if f.lit.size() else ""))
	f.set_meta("cf_col", wc)
	return [f, spd, wc]


## the speed of a punch: three gold chevrons, n of them lit, the rest dark; a Control of 26 x 12 px (its help says the word)
static func chevrons(n: int) -> Control:
	var c := Control.new()
	c.custom_minimum_size = Vector2(26, 12)
	c.size = Vector2(26, 12)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.set_meta("cf_speed", n)
	c.draw.connect(func() -> void:
		for i in 3:
			var x := 1.0 + i * 8.5
			var pts := PackedVector2Array([Vector2(x, 0), Vector2(x + 3.2, 0), Vector2(x + 7.2, 6), Vector2(x + 3.2, 12), Vector2(x, 12), Vector2(x + 4, 6)])
			c.draw_colored_polygon(pts, RIM if i < n else Color("#3a2f1a")))
	return c


func _ready() -> void:
	queue_redraw()


## figure units (40 x 64, x from -2) to the control's pixels, with the figure's own scale about its feet
func _p(v: Vector2, s: float = 1.0, dx: float = 0.0) -> Vector2:
	var k := minf(size.x / 44.0, size.y / 64.0)
	var o := Vector2((size.x - 44.0 * k) / 2.0 + 2.0 * k, (size.y - 64.0 * k) / 2.0)
	var w := Vector2(20 + (v.x - 20) * s + dx, 62 + (v.y - 62) * s)
	return o + w * k


func _poly(pts: Array, s: float, dx: float) -> PackedVector2Array:
	var out := PackedVector2Array()
	for v in pts:
		out.append(_p(v, s, dx))
	return out


func _circle_pts(c: Vector2, r: float, a0: float = 0.0, a1: float = TAU, n: int = 24) -> Array:
	var out := []
	for i in n + 1:
		var a := a0 + (a1 - a0) * i / n
		out.append(c + Vector2(cos(a), sin(a)) * r)
	return out


func _part(part: String) -> Array:
	var hc := Vector2(20, 9.5) + head_off
	match part:
		"head", "face": return _circle_pts(hc, 6.8)
		"chin": return [Vector2(14.6, 12.6), Vector2(17, 15.6), Vector2(20, 16.6), Vector2(23, 15.6), Vector2(25.4, 12.6), Vector2(20, 14.6)]
		"templeL": return _circle_pts(Vector2(20, 9.5), 6.8, PI * 0.5, PI * 1.5, 12) + [Vector2(17, 9.5)]
		"templeR": return _circle_pts(Vector2(20, 9.5), 6.8, -PI * 0.5, PI * 0.5, 12) + [Vector2(23, 9.5)]
		"topR": return _circle_pts(Vector2(20, 9.5), 6.8, -PI * 0.85, PI * 0.5, 14) + [Vector2(21, 7)]
		"torso": return TORSO
		"gut": return _circle_pts(Vector2(20, 31.5), 5.5)
		"ribsL": return RIBS_L
		"ribsR": return RIBS_R
		"legs": return LEG_L
	return []


func _outline(pts: PackedVector2Array, col: Color, w: float, dashed: bool) -> void:
	var closed := pts.duplicate()
	closed.append(pts[0])
	if dashed:
		for i in closed.size() - 1:
			draw_dashed_line(closed[i], closed[i + 1], col, w, 3.0)
	else:
		draw_polyline(closed, col, w, true)


## one body: the rim pass (gold, a little wider) under the ink pass, so the gold shows as a thin edge all round. A ghost (where the
## head / the man was) is a dashed gold outline only.
func _body(s: float, dx: float, a: float, dashed: bool, head_only: bool = false) -> void:
	var k := minf(size.x / 44.0, size.y / 64.0)
	var rim := Color(RIM, a * (0.55 if dashed else 1.0))
	var ink := Color(INK, a)
	var hp := _poly(_circle_pts(Vector2(20, 9.5) + (Vector2.ZERO if head_only else head_off), 6.8), s, dx)
	if dashed:
		_outline(hp, rim, 0.9 * k, true)
		if head_only:
			return
		for part in [TORSO, LEG_L, LEG_R]:
			_outline(_poly(part, s, dx), rim, 0.9 * k, true)
		return
	var parts: Array = [hp]
	for part in [TORSO, LEG_L, LEG_R]:
		parts.append(_poly(part, s, dx))
	var arm: Array = ARMS[pose]
	var arms: Array = []
	for side in [1.0, -1.0]:
		var pts: Array = []
		for v in arm:
			pts.append(Vector2(20 + (v.x - 20) * side, v.y))
		arms.append(pts)
	for pp in parts:   # the gold rim
		_outline(pp, rim, 1.7 * k, false)
	for pts in arms:
		draw_polyline(_poly(pts, s, dx), rim, 4.6 * k, true)
		draw_circle(_p(pts[2], s, dx), (2.7 + 0.85) * k * s, rim)
	for pp in parts:   # the ink
		draw_colored_polygon(pp, ink)
	for pts in arms:
		draw_polyline(_poly(pts, s, dx), ink, 2.8 * k, true)
		draw_circle(_p(pts[2], s, dx), 2.7 * k * s, ink)


func _draw() -> void:
	var k := minf(size.x / 44.0, size.y / 64.0)
	if ghost.size():
		_body(float(ghost.get("scale", 1.0)), float(ghost.get("dx", 0.0)), 0.55, true, bool(ghost.get("head_only", false)))
	var a := 0.5 if dim else 1.0
	_body(fig_scale, fig_dx, a, false)
	for l in lit:
		var parts := [l[0]] if l[0] != "legs" else ["legs", "legsR"]
		for part in parts:
			var pts: Array = LEG_R if part == "legsR" else _part(part)
			if pts.is_empty():
				continue
			var pp := _poly(pts, fig_scale, fig_dx)
			var c: Color = l[1]
			_outline(pp, Color(c, 0.35), 2.6 * k, bool(l[2]))   # the glow
			if not l[2]:
				draw_colored_polygon(pp, Color(c, 0.95))
			else:
				draw_colored_polygon(pp, Color(c, 0.22))
			_outline(pp, c, 1.1 * k, bool(l[2]))
