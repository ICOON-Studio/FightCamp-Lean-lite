extends Control
## CARDFACE2 / 3 / 4 / 5 (S597): the target figure of a card. CARDFACE5 (his marks of 4 Dec: "why you dont make our holo smaller ?",
## "stop using this annoying glow remove it from everywhere"): the figure is OUR HOLO - the fight screen's holo drawing
## (proto/twohands/fight4_hud.js holo(): the head circle r 27 at 60,34, the body trapezoid, the arms; cyan outline, dark inside) -
## small (32 x 46 at hand size) in a plain dark seat (Fight4CardSeat.seat). A punch lights the part it hits RED (damage is red)
## and its mark says HOW in red: a hook an arc from its side, the overhand an arc over the top, the uppercut a rising stroke
## under the chin, a body hook an arc at the ribs; straights none. One shape per defence (blue): Block a bar in front of the
## head, Block low a bar at the belly, Guard a shield, Slip a ghost head + side arrow, Roll a U under the head, Clinch two arms
## round the body, Take it an empty figure. Steps light the legs green; the feint a dashed purple outline. No glow: every stroke
## is drawn once, sharp. Same numbers as proto/twohands/cardface.js (viewBox -2 -4 124 180). Metas: cf_id, cf_zone, cf_col, cf_mark.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

const HOLO := Color("#6fd3ff")
const HOLO_FILL := Color(0.02, 0.027, 0.047, 0.72)
const HIT := Color("#ff3b30")
const DEF := Color("#4da3ff")
const MOVE := Color("#5fe08e")
const TRICK := Color("#b48cff")
const NONE := Color("#9aa6bd")
## POWER by the card's printed damage (2-3 / 4-7 / 9): the card's FRAME colour; the lit target is always HIT red
const POWER := [[3, "LIGHT", Color("#ffe36e")], [7, "MEDIUM", Color("#ff9a2e")], [99, "HEAVY", Color("#ff3b30")]]
## a punch's speed by its weight: light = 3 notches (fast), medium 2, heavy 1; the word only in the hover help
const SPEED_N := [0, 3, 2, 1]
const SPEED_T := ["", "fast", "medium", "slow"]
const VB := Rect2(-2, -4, 124, 180)
const HEAD_C := Vector2(60, 34)
const HEAD_R := 27.0
const TORSO := [Vector2(24, 72), Vector2(42, 67), Vector2(60, 66), Vector2(78, 67), Vector2(96, 72), Vector2(90, 150), Vector2(75, 153.5), Vector2(60, 154), Vector2(45, 153.5), Vector2(30, 150)]
const LEG_L := [Vector2(36, 152), Vector2(46, 154), Vector2(42, 174), Vector2(32, 174)]
const LEG_R := [Vector2(84, 152), Vector2(74, 154), Vector2(78, 174), Vector2(88, 174)]
const RIBS_L := [Vector2(25, 76), Vector2(43, 72), Vector2(41, 148), Vector2(31, 150)]
const RIBS_R := [Vector2(95, 76), Vector2(77, 72), Vector2(79, 148), Vector2(89, 150)]
const ARM_L := [Vector2(24, 74), Vector2(10, 118), Vector2(16, 140)]
const ARM_R := [Vector2(96, 74), Vector2(110, 118), Vector2(104, 140)]
## the marks of each punch zone: [from, control, to (quadratic), arrow head at, its angle in degrees]
const ARC := {"templeL": [Vector2(4, 64), Vector2(6, 8), Vector2(30, 16), Vector2(31, 16.5), 18.0],
	"templeR": [Vector2(116, 64), Vector2(114, 8), Vector2(90, 16), Vector2(89, 16.5), 162.0],
	"topR": [Vector2(112, 52), Vector2(102, -8), Vector2(66, 2), Vector2(64, 2.5), 165.0],
	"chin": [Vector2(60, 104), Vector2(60, 87), Vector2(60, 70), Vector2(60, 66), -90.0],
	"ribsL": [Vector2(6, 150), Vector2(4, 100), Vector2(22, 104), Vector2(24, 104.5), 12.0],
	"ribsR": [Vector2(114, 150), Vector2(116, 100), Vector2(98, 104), Vector2(96, 104.5), 168.0]}
const SHIELD := [Vector2(60, 0), Vector2(96, 12), Vector2(93, 76), Vector2(88, 100), Vector2(76, 116), Vector2(60, 126), Vector2(44, 116), Vector2(32, 100), Vector2(27, 76), Vector2(24, 12)]

var id := ""
var lit: Array = []          # [[part, colour, dashed]]
var mark := ""               # the shape that says how: an arc / stroke (punch), bar_high, bar_low, shield, side_arrow, u_arc, arms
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


## the figure for a card or picture id. Returns [Control, speed notches (0 = not a punch), frame colour, power 1-3 (0 = not a
## punch)]; [null, 0, c, 0] for no figure
static func make(card_id: String, px: Vector2 = Vector2(32, 46)) -> Array:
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
		f.lit = [[f.zone, HIT, false]]
		f.mark = f.zone
		f.mark_col = HIT
		spd = SPEED_N[int(D.CARDS[a].w)]
		wc = p[2]
		pw = POWER.find(p) + 1
	else:
		match a:
			"guard": f.mark = "shield"
			"blockhigh": f.lit = [["head", DEF, false]]; f.mark = "bar_high"
			"blocklow": f.lit = [["torso", DEF, false]]; f.mark = "bar_low"
			"slip": f.head_off = Vector2(-26, 6); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}; f.mark = "side_arrow"
			"roll": f.head_off = Vector2(0, 18); f.lit = [["head", DEF, false]]; f.ghost = {"head_only": true}; f.mark = "u_arc"
			"clinch": f.mark = "arms"
			"takeit": f.dim = true; wc = NONE; f.mark = "none"
			"feint": f.lit = [["head", TRICK, true], ["torso", TRICK, true]]; wc = TRICK; f.mark = "dashed"
			"in": f.lit = [["legs", MOVE, false]]; f.fig_scale = 1.04; f.ghost = {"scale": 0.84}; wc = MOVE; f.mark = "legs"
			"back": f.lit = [["legs", MOVE, false]]; f.fig_scale = 0.84; f.ghost = {"scale": 1.04}; wc = MOVE; f.mark = "legs"
			"circle": f.lit = [["legs", MOVE, false]]; f.fig_dx = 12.0; f.ghost = {"dx": -18.0}; wc = MOVE; f.mark = "legs"
			_: return [null, 0, wc, 0]
	f.set_meta("cf_id", card_id)
	f.set_meta("cf_zone", f.zone if f.zone != "" else (str(f.lit[0][0]) if f.lit.size() else ""))
	f.set_meta("cf_col", wc)
	f.set_meta("cf_mark", f.mark)
	f.set_meta("cf_holo", true)
	return [f, spd, wc, pw]


func _ready() -> void:
	queue_redraw()


func _k() -> float:
	return minf(size.x / VB.size.x, size.y / VB.size.y)


## holo units (viewBox -2 -4 124 180) to the control's pixels, with the figure's own scale about its feet (60, 174)
func _p(v: Vector2, s: float = 1.0, dx: float = 0.0) -> Vector2:
	var k := _k()
	var o := Vector2((size.x - VB.size.x * k) / 2.0, (size.y - VB.size.y * k) / 2.0)
	return o + (Vector2(60 + (v.x - 60) * s + dx, 174 + (v.y - 174) * s) - VB.position) * k


func _poly(pts: Array, s: float = 1.0, dx: float = 0.0) -> PackedVector2Array:
	var out := PackedVector2Array()
	for v in pts:
		out.append(_p(v, s, dx))
	return out


static func _circle_pts(c: Vector2, r: float, a0: float = 0.0, a1: float = TAU, n: int = 28) -> Array:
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
		"chin": return _circle_pts(HEAD_C, HEAD_R, asin(12.0 / HEAD_R), PI - asin(12.0 / HEAD_R), 14)
		"templeL": return _circle_pts(HEAD_C, HEAD_R, PI * 0.5, PI * 1.5, 14)
		"templeR": return _circle_pts(HEAD_C, HEAD_R, -PI * 0.5, PI * 0.5, 14)
		"topR": return _circle_pts(HEAD_C, HEAD_R, PI + asin(12.0 / HEAD_R), TAU - asin(12.0 / HEAD_R), 14)
		"torso": return TORSO
		"gut":
			var e := []
			for i in 25:
				var a := TAU * i / 24.0
				e.append(Vector2(60, 112) + Vector2(cos(a) * 17.0, sin(a) * 19.0))
			return e
		"ribsL": return RIBS_L
		"ribsR": return RIBS_R
		"legs": return LEG_L
	return []


func _w(units: float) -> float:
	return maxf(1.0, units * _k())


func _outline(pts: PackedVector2Array, col: Color, w: float, dashed: bool) -> void:
	var closed := pts.duplicate()
	closed.append(pts[0])
	if dashed:
		for i in closed.size() - 1:
			draw_dashed_line(closed[i], closed[i + 1], col, w, 2.5)
	else:
		draw_polyline(closed, col, w, true)


func _arrow(at: Vector2, deg: float, col: Color) -> void:
	var r := deg_to_rad(deg)
	var pts := PackedVector2Array()
	for v in [Vector2(0, -7), Vector2(10, 0), Vector2(0, 7)]:
		pts.append(_p(at + v.rotated(r)))
	draw_colored_polygon(pts, col)


## the holo: dark inside, a cyan outline, arms hanging at the sides. A ghost (where the head / the man was) is a dashed outline.
func _body(s: float, dx: float, a: float, dashed: bool, head_only: bool = false) -> void:
	var line := Color(HOLO, a * (0.55 if dashed else 1.0))
	var hp := _poly(_circle_pts(HEAD_C + (Vector2.ZERO if head_only or dashed else head_off), HEAD_R), s, dx)
	if dashed:
		_outline(hp, line, _w(2.4), true)
		if not head_only:
			for part in [TORSO, LEG_L, LEG_R]:
				_outline(_poly(part, s, dx), line, _w(2.4), true)
		return
	for pp in [hp, _poly(TORSO, s, dx), _poly(LEG_L, s, dx), _poly(LEG_R, s, dx)]:
		draw_colored_polygon(pp, Color(HOLO_FILL, HOLO_FILL.a * a))
		_outline(pp, line, _w(3.6), false)
	for arm in [ARM_L, ARM_R]:
		draw_polyline(_poly(arm, s, dx), Color(HOLO, 0.6 * a), _w(3.6), true)


func _mark() -> void:
	var c := mark_col
	if ARC.has(mark):
		var m: Array = ARC[mark]
		draw_polyline(_poly(_quad(m[0], m[1], m[2])), c, _w(6.0), true)
		_arrow(m[3], m[4], c)
		return
	match mark:
		"bar_high", "bar_low":
			var y := 40.0 if mark == "bar_high" else 104.0
			draw_rect(Rect2(_p(Vector2(22, y)), Vector2(76, 13) * _k()), DEF)
		"shield":
			var sp := _poly(SHIELD)
			draw_colored_polygon(sp, Color(DEF, 0.18))
			_outline(sp, DEF, _w(4.0), false)
		"side_arrow":
			draw_line(_p(Vector2(100, 40)), _p(Vector2(44, 40)), DEF, _w(6.0), true)
			_arrow(Vector2(40, 40), 180.0, DEF)
		"u_arc":
			draw_polyline(_poly(_quad(Vector2(24, 12), Vector2(24, 80), Vector2(60, 80)) + _quad(Vector2(60, 80), Vector2(96, 80), Vector2(96, 12))), DEF, _w(6.0), true)
			_arrow(Vector2(96, 8), -90.0, DEF)
		"arms":
			for arc in [[Vector2(6, 82), Vector2(10, 128), Vector2(60, 124), Vector2(110, 128), Vector2(114, 82)], [Vector2(12, 66), Vector2(20, 100), Vector2(60, 96), Vector2(100, 100), Vector2(108, 66)]]:
				draw_polyline(_poly(_quad(arc[0], arc[1], arc[2]) + _quad(arc[2], arc[3], arc[4])), DEF, _w(7.0), true)


func _draw() -> void:
	if ghost.size():
		_body(float(ghost.get("scale", 1.0)), float(ghost.get("dx", 0.0)), 1.0, true, bool(ghost.get("head_only", false)))
	_body(fig_scale, fig_dx, 0.5 if dim else 1.0, false)
	for l in lit:
		var parts := [l[0]] if l[0] != "legs" else ["legs", "legsR"]
		for part in parts:
			var pts: Array = LEG_R if part == "legsR" else _part(part)
			if pts.is_empty():
				continue
			if str(part) == "head" and head_off != Vector2.ZERO:
				pts = _circle_pts(HEAD_C + head_off, HEAD_R)
			var pp := _poly(pts, fig_scale, fig_dx)
			var c: Color = l[1]
			draw_colored_polygon(pp, Color(c, 0.2 if l[2] else 0.92))
			_outline(pp, c, _w(3.0 if l[2] else 1.5), bool(l[2]))
	_mark()
