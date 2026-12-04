extends Control
## CARDFACE2 / 3 / 4 (S597): the target figure of a card, drawn in its medallion (Fight4CardSeat). CARDFACE4 (the CARDFACE3
## critic's list, items 3 and 4): 2x (36 x 54 at hand size), FRONT-ON with zones - head, body, the two sides - arms hanging at the
## sides. A punch lights the part it hits in its POWER colour (light / medium / heavy from the printed damage) and its mark says
## HOW: a hook an arc from its side, the overhand an arc over the top, the uppercut an up arrow, a body hook an arc at the ribs,
## straights the centre. One shape per defence: Block a bar in front of the head, Block low a bar at the belly, Guard a shield,
## Slip a ghost head + side arrow, Roll a U under the head, Clinch two arms round the body, Take it an empty figure. Steps light the
## legs green; the feint is a dashed purple outline. Same shapes as proto/twohands/cardface.js (viewBox 40 x 64 from y -1).
## Metas: cf_id, cf_zone, cf_col, cf_mark.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

const INK := Color("#2a2117")
const RIM := Color("#ffc83a")
const DEF := Color("#4da3ff")
const MOVE := Color("#5fe08e")
const TRICK := Color("#b48cff")
const NONE := Color("#9aa6bd")
## POWER by the card's printed damage (2-3 / 4-7 / 9), the same scale on every card
const POWER := [[3, "LIGHT", Color("#ffe36e")], [7, "MEDIUM", Color("#ff9a2e")], [99, "HEAVY", Color("#ff3b30")]]
## a punch's speed by its weight: light = 3 streaks (fast), medium 2, heavy 1; the word only in the hover help
const SPEED_N := [0, 3, 2, 1]
const SPEED_T := ["", "fast", "medium", "slow"]
const TORSO := [Vector2(12, 18.6), Vector2(16, 17.8), Vector2(20, 17.6), Vector2(24, 17.8), Vector2(28, 18.6), Vector2(27, 39), Vector2(20, 40.2), Vector2(13, 39)]
const LEG_L := [Vector2(13.4, 39.4), Vector2(19.4, 40.2), Vector2(17, 51), Vector2(16.2, 62), Vector2(12.2, 62), Vector2(12.6, 51)]
const LEG_R := [Vector2(26.6, 39.4), Vector2(20.6, 40.2), Vector2(23, 51), Vector2(23.8, 62), Vector2(27.8, 62), Vector2(27.4, 51)]
const RIBS_L := [Vector2(12.1, 21), Vector2(16, 21.4), Vector2(15.6, 37.4), Vector2(13.1, 38.4)]
const RIBS_R := [Vector2(27.9, 21), Vector2(24, 21.4), Vector2(24.4, 37.4), Vector2(26.9, 38.4)]
const ARM_L := [Vector2(11.4, 19.6), Vector2(8.6, 29), Vector2(8.4, 37.6)]
const ARM_R := [Vector2(28.6, 19.6), Vector2(31.4, 29), Vector2(31.6, 37.6)]
const HEAD_C := Vector2(20, 9)
const HEAD_R := 6.6
## the marks of each punch zone: [from, control, to (quadratic), arrow head at, its angle in degrees]
const ARC := {"templeL": [Vector2(1.4, 15), Vector2(3, 3.6), Vector2(10.6, 6), Vector2(11.4, 6.4), 22.0],
	"templeR": [Vector2(38.6, 15), Vector2(37, 3.6), Vector2(29.4, 6), Vector2(28.6, 6.4), 158.0],
	"topR": [Vector2(33, 12), Vector2(30, -3), Vector2(18, 1.6), Vector2(17.2, 2), 160.0],
	"chin": [Vector2(20, 28), Vector2(20, 24), Vector2(20, 19.6), Vector2(20, 18.6), -90.0],
	"ribsL": [Vector2(2.6, 37), Vector2(2.4, 26), Vector2(9.8, 26.6), Vector2(10.6, 26.8), 10.0],
	"ribsR": [Vector2(37.4, 37), Vector2(37.6, 26), Vector2(30.2, 26.6), Vector2(29.4, 26.8), 170.0]}
const SHIELD := [Vector2(20, 0.4), Vector2(31, 4), Vector2(30, 24), Vector2(28.2, 31), Vector2(24.6, 36.4), Vector2(20, 40), Vector2(15.4, 36.4), Vector2(11.8, 31), Vector2(10, 24), Vector2(9, 4)]

var id := ""
var lit: Array = []          # [[part, colour, dashed]]
var mark := ""               # the shape that says how: an arc / arrow (punch), bar_high, bar_low, shield, side_arrow, u_arc, arms
var mark_col := DEF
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
## left, the overhand over the top, the uppercut the chin, body hooks the ribs, body straights the gut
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


## the figure for a card or picture id. Returns [Control, speed streaks (0 = not a punch), colour, power 1-3 (0 = not a punch)];
## [null, 0, c, 0] for no figure
static func make(card_id: String, px: Vector2 = Vector2(36, 54)) -> Array:
	var f = load("res://scripts/ui/fight4/Fight4CardFace.gd").new()
	f.id = card_id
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
		f.lit = [[f.zone, p[2], false]]
		f.mark = f.zone
		f.mark_col = p[2]
		spd = SPEED_N[int(D.CARDS[a].w)]
		wc = p[2]
		pw = POWER.find(p) + 1
	else:
		match a:
			"guard": f.mark = "shield"
			"blockhigh": f.lit = [["head", DEF, false]]; f.mark = "bar_high"
			"blocklow": f.lit = [["torso", DEF, false]]; f.mark = "bar_low"
			"slip": f.head_off = Vector2(-8, 2); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}; f.mark = "side_arrow"
			"roll": f.head_off = Vector2(0, 5.6); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}; f.mark = "u_arc"
			"clinch": f.mark = "arms"
			"takeit": f.dim = true; wc = NONE; f.mark = "none"
			"feint": f.lit = [["head", TRICK, true], ["torso", TRICK, true]]; wc = TRICK; f.mark = "dashed"
			"in": f.lit = [["legs", MOVE, false]]; f.fig_scale = 1.04; f.ghost = {"scale": 0.84}; wc = MOVE; f.mark = "legs"
			"back": f.lit = [["legs", MOVE, false]]; f.fig_scale = 0.84; f.ghost = {"scale": 1.04}; wc = MOVE; f.mark = "legs"
			"circle": f.lit = [["legs", MOVE, false]]; f.fig_dx = 4.0; f.ghost = {"dx": -6.0}; wc = MOVE; f.mark = "legs"
			_: return [null, 0, wc, 0]
	f.set_meta("cf_id", card_id)
	f.set_meta("cf_zone", f.zone if f.zone != "" else (str(f.lit[0][0]) if f.lit.size() else ""))
	f.set_meta("cf_col", wc)
	f.set_meta("cf_mark", f.mark)
	return [f, spd, wc, pw]


func _ready() -> void:
	queue_redraw()


func _k() -> float:
	return minf(size.x / 40.0, size.y / 64.0)


## figure units (40 x 64 from y -1) to the control's pixels, with the figure's own scale about its feet
func _p(v: Vector2, s: float = 1.0, dx: float = 0.0) -> Vector2:
	var k := _k()
	var o := Vector2((size.x - 40.0 * k) / 2.0, (size.y - 64.0 * k) / 2.0 + k)
	return o + Vector2(20 + (v.x - 20) * s + dx, 62 + (v.y - 62) * s) * k


func _poly(pts: Array, s: float = 1.0, dx: float = 0.0) -> PackedVector2Array:
	var out := PackedVector2Array()
	for v in pts:
		out.append(_p(v, s, dx))
	return out


static func _circle_pts(c: Vector2, r: float, a0: float = 0.0, a1: float = TAU, n: int = 24) -> Array:
	var out := []
	for i in n + 1:
		var a := a0 + (a1 - a0) * i / n
		out.append(c + Vector2(cos(a), sin(a)) * r)
	return out


static func _quad(a: Vector2, c: Vector2, b: Vector2, n: int = 12) -> Array:
	var out := []
	for i in n + 1:
		var t := float(i) / n
		out.append(a.lerp(c, t).lerp(c.lerp(b, t), t))
	return out


func _part(part: String) -> Array:
	var hc := HEAD_C + head_off
	match part:
		"head", "face": return _circle_pts(hc, HEAD_R)
		"chin": return [Vector2(14.4, 11.4), Vector2(17, 14.4), Vector2(20, 15.4), Vector2(23, 14.4), Vector2(25.6, 11.4), Vector2(20, 13.4)]
		"templeL": return _circle_pts(HEAD_C, HEAD_R, PI * 0.5, PI * 1.5, 12) + [Vector2(16.4, 9)]
		"templeR": return _circle_pts(HEAD_C, HEAD_R, -PI * 0.5, PI * 0.5, 12) + [Vector2(23.6, 9)]
		"topR": return _circle_pts(HEAD_C, HEAD_R, PI * 1.08, PI * 1.92, 12) + [Vector2(20, 5.4)]
		"torso": return TORSO
		"gut": return _circle_pts(Vector2(20, 30), 5.2)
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


func _arrow(at: Vector2, deg: float, col: Color) -> void:
	var r := deg_to_rad(deg)
	var pts := PackedVector2Array()
	for v in [Vector2(0, -2.4), Vector2(3.4, 0), Vector2(0, 2.4)]:
		pts.append(_p(at + v.rotated(r)))
	draw_colored_polygon(pts, col)


## one body: ink with a thin gold rim, arms hanging at the sides. A ghost (where the head / the man was) is a dashed gold outline.
func _body(s: float, dx: float, a: float, dashed: bool, head_only: bool = false) -> void:
	var k := _k()
	var rim := Color(RIM, a * (0.6 if dashed else 1.0))
	var ink := Color(INK, a)
	var hp := _poly(_circle_pts(HEAD_C + (Vector2.ZERO if head_only or dashed else head_off), HEAD_R), s, dx)
	if dashed:
		_outline(hp, rim, 0.9 * k, true)
		if not head_only:
			for part in [TORSO, LEG_L, LEG_R]:
				_outline(_poly(part, s, dx), rim, 0.9 * k, true)
		return
	for arm in [ARM_L, ARM_R]:
		draw_polyline(_poly(arm, s, dx), rim, 3.4 * k, true)
	for pp in [hp, _poly(TORSO, s, dx), _poly(LEG_L, s, dx), _poly(LEG_R, s, dx)]:
		draw_colored_polygon(pp, ink)
		_outline(pp, rim, 1.0 * k, false)
	for arm in [ARM_L, ARM_R]:
		draw_polyline(_poly(arm, s, dx), ink, 1.8 * k, true)


func _mark() -> void:
	var k := _k()
	var c := mark_col
	if ARC.has(mark):
		var m: Array = ARC[mark]
		var line := _poly(_quad(m[0], m[1], m[2]))
		draw_polyline(line, Color(c, 0.35), 3.4 * k, true)
		draw_polyline(line, c, 1.6 * k, true)
		_arrow(m[3], m[4], c)
		return
	match mark:
		"bar_high", "bar_low":
			var y := 9.4 if mark == "bar_high" else 27.6
			var r := Rect2(_p(Vector2(10, y)), Vector2(20, 4.4) * k)
			draw_rect(r.grow(0.8 * k), Color(DEF, 0.35))
			draw_rect(r, DEF)
		"shield":
			var sp := _poly(SHIELD)
			draw_colored_polygon(sp, Color(DEF, 0.2))
			_outline(sp, Color(DEF, 0.35), 3.0 * k, false)
			_outline(sp, DEF, 1.5 * k, false)
		"side_arrow":
			draw_line(_p(Vector2(30, 9)), _p(Vector2(18, 9)), DEF, 1.6 * k, true)
			_arrow(Vector2(17, 9), 180.0, DEF)
		"u_arc":
			var u := _poly(_quad(Vector2(8, 4), Vector2(8, 22), Vector2(20, 22)) + _quad(Vector2(20, 22), Vector2(32, 22), Vector2(32, 4)))
			draw_polyline(u, Color(DEF, 0.35), 3.4 * k, true)
			draw_polyline(u, DEF, 1.6 * k, true)
			_arrow(Vector2(32, 3.4), -90.0, DEF)
		"arms":
			for arc in [[Vector2(3, 22), Vector2(4, 34), Vector2(20, 33), Vector2(36, 34), Vector2(37, 22)], [Vector2(5, 18), Vector2(8, 27), Vector2(20, 26), Vector2(32, 27), Vector2(35, 18)]]:
				var pts := _poly(_quad(arc[0], arc[1], arc[2]) + _quad(arc[2], arc[3], arc[4]))
				draw_polyline(pts, Color(DEF, 0.35), 4.2 * k, true)
				draw_polyline(pts, DEF, 2.6 * k, true)


func _draw() -> void:
	var k := _k()
	if ghost.size():
		_body(float(ghost.get("scale", 1.0)), float(ghost.get("dx", 0.0)), 0.6, true, bool(ghost.get("head_only", false)))
	_body(fig_scale, fig_dx, 0.55 if dim else 1.0, false)
	for l in lit:
		var parts := [l[0]] if l[0] != "legs" else ["legs", "legsR"]
		for part in parts:
			var pts: Array = LEG_R if part == "legsR" else _part(part)
			if pts.is_empty():
				continue
			var pp := _poly(pts, fig_scale, fig_dx)
			var c: Color = l[1]
			_outline(pp, Color(c, 0.35), 2.6 * k, bool(l[2]))   # the glow
			draw_colored_polygon(pp, Color(c, 0.22 if l[2] else 0.95))
			_outline(pp, c, 1.1 * k, bool(l[2]))
	_mark()
