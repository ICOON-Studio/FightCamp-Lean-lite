extends Control
## Puncher's Chance screen (MMAPORT3, S607): web/stage.mjs as a Control that draws - the cage and two clean silhouettes in the
## position the engine says (standing at its range, clinch, knockdown, the six ground positions with who is on top). Click zones:
## his head / body / legs, yourself, the floor. Nothing is written on or near the men (the position words live in the badge).
## Why not a Fight4 ring view: the Fight4 rings show boxers standing (and the 3D ring a boxing bout); none draws the clinch, the six
## ground positions or the MMA knockdown the page shows, so the page's own drawing is ported.

const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1: the zones follow the men in the picture shown
const FLOOR := 440.0
const CX := 960.0

signal pick(target: String)

var armed := false
var enabled: Dictionary = {}      # targets with options (hover look only, as the page's .on)
var joints: Array = []            # [seat0, seat1]: joint name -> Vector2
var order: Array = [0, 1]
var human := 0
var key := ""
var hover := ""
var fx: Array = []                # strike lines: {at, big, t}
var shake := {}                   # seat -> start time
var fade_t := -10.0
## MMAPORT4: the rendered men stand in (PCArt): no cage drawing, no stick men; the zones sit on the rendered men (stage.mjs artZones,
## clips.mjs FIG). On the ground the mat from above (PCMat) draws and answers the clicks; this node still takes the mouse.
var art_on := false
var fig: Array = []               # [blue box, red box] of FIG for the state shown ([] = the stick men's zones)
var mat = null
var ground_on := false
## GROUNDART1B: our rendered men on the ground (PCArt.ground, PCGround): the click zones from the hold's own joints (stage.mjs
## drawGroundZones, stage_mat.mjs matZones); the mat from above only when the ground pictures fail
var gart = null
var gz := false
var art_node = null               # HUDCLEAN1: the ring player (its picture now -> the zones)


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_STOP
	clip_contents = true


static func _local(pose: Dictionary, ox: float, dir: float) -> Dictionary:
	var out: Dictionary = {}
	for k in pose:
		out[k] = Vector2(ox + dir * float(pose[k][0]), FLOOR + float(pose[k][1]))
	return out


static func _abs(pose: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	for k in pose:
		out[k] = Vector2(float(pose[k][0]), float(pose[k][1]))
	return out


## where each man stands: {joints: [j0, j1], ground, kd}
static func compose(s: Dictionary) -> Dictionary:
	if s.ground != null:
		var g: Dictionary = TX.GROUND.get(s.ground.pos, TX.GROUND.OPEN_GUARD)
		var top: int = s.ground.top
		var j: Array = [null, null]
		j[top] = _abs(g.T)
		j[1 - top] = _abs(g.B)
		return {"joints": j, "ground": true}
	if s.kd != null:
		var down: int = s.kd.down
		var j2: Array = [null, null]
		var dx: float = 860.0 if down == 0 else 1060.0
		var sx: float = 1140.0 if down == 0 else 780.0
		j2[down] = _local(TX.DOWN, dx, 1.0 if down == 0 else -1.0)
		j2[1 - down] = _local(TX.STAND, sx, -1.0 if down == 0 else 1.0)
		return {"joints": j2, "kd": true}
	if s.clinch:
		return {"joints": [_local(TX.CLINCH, CX - 76, 1), _local(TX.CLINCH, CX + 76, -1)]}
	var gap: float = {"LONG": 440.0, "MID": 310.0, "CLOSE": 220.0}.get(s.range, 310.0)
	return {"joints": [_local(TX.STAND, CX - gap / 2.0, 1), _local(TX.STAND, CX + gap / 2.0, -1)]}


func draw_state(s: Dictionary, hum: int) -> void:
	human = hum
	ground_on = s.ground != null
	if mat != null:
		mat.draw_state(s, hum)
	var z: Dictionary = gart.zones_for(str(s.ground.pos), "blue" if int(s.ground.top) == hum else "red") if ground_on and gart != null and gart.ok else {}
	gz = not z.is_empty()
	if mat != null:
		mat.visible = gart == null or not gart.ok   # the mat from above is only the fallback: it never shows (nor tilts away) beside our men
	if gz:
		var kz: String = "gart" + str(s.ground)
		if kz != key:
			key = kz
			joints = [null, null]
			joints[hum] = z.blue
			joints[1 - hum] = z.red
			queue_redraw()
		return
	var fk: String = "" if not art_on or s.ground != null or s.kd != null else ("clinch" if s.clinch else str(T4.RANGE_D.get(s.range, 2)))
	fig = [] if fk == "" else [T4.FIG[fk].blue, T4.FIG[fk].red]
	var C: Dictionary = compose(s)
	var k: String = str(C.joints)
	if k == key:
		return
	key = k
	joints = C.joints
	order = [0, 1]
	if C.get("ground", false):
		order = [1 if s.ground.top == 0 else 0, s.ground.top]
		if s.ground.pos == "BACK_CONTROL":
			order.reverse()
	fade_t = _now()
	queue_redraw()


func arm(on: bool) -> void:
	armed = on
	if not on:
		hover = ""
	queue_redraw()


func enable(targets: Dictionary) -> void:
	enabled = targets
	queue_redraw()


## short strike lines where a hit lands + a small shake of the man hit. No glow.
func hit(victim: int, zone: String, big: bool = false) -> void:
	if ground_on and mat != null and not gz:
		mat.hit(victim, zone, big)
		return
	if joints.is_empty() or (art_on and not gz):   # the rendered clip shows the hit (MMAART1)
		return
	var j: Dictionary = joints[victim]
	var at: Vector2 = j.h if zone == "HEAD" else (j.kf if zone == "LEGS" else (j.n + j.p) / 2.0)
	fx.append({"at": at, "big": big, "t": _now()})
	if not gz:
		shake[victim] = _now()
	queue_redraw()


static func _now() -> float:
	return Time.get_ticks_msec() / 1000.0


func _process(_d: float) -> void:
	var t: float = _now()
	var live: bool = t - fade_t < 0.3
	for e in fx:
		if t - e.t < 0.5:
			live = true
	for s in shake:
		if t - shake[s] < 0.26:
			live = true
	fx = fx.filter(func(e): return t - e.t < 0.6)
	if armed and hover != "" and art_on:   # HUDCLEAN1: the tint follows the man while the waiting take moves him
		live = true
	if live or not fx.is_empty():
		queue_redraw()


# ---- drawing
func _draw() -> void:
	if ground_on and not gz:
		return
	if gz:
		if armed:
			_hover_look()
		_strikes(_now())
		return
	if not art_on:
		_cage()
	if joints.is_empty():
		return
	if art_on:
		if armed:
			_hover_look()
		return
	var t: float = _now()
	var a: float = 1.0   # the page fades the men in over 0.28 s; here they are drawn whole (a translucent body shows its joints)
	for p in order:
		var off := Vector2.ZERO
		if shake.has(p) and t - shake[p] < 0.26:
			var q: float = (t - shake[p]) / 0.26
			off = Vector2(6, -2) if q < 0.25 else (Vector2(-5, 2) if q < 0.5 else (Vector2(3, 0) if q < 0.75 else Vector2.ZERO))
		_figure(joints[p], TX.COL[0 if p == human else 1], off, a)
	if armed:
		_hover_look()
	_strikes(t)


func _strikes(t: float) -> void:
	for e in fx:
		var q2: float = clampf((t - e.t) / 0.5, 0.0, 1.0)
		var n: int = 7 if e.big else 5
		var col: Color = Color("#ffe066") if e.big else Color.WHITE
		col.a = 1.0 - q2
		for i in n:
			var ang: float = TAU * i / n + 0.3
			var r0: float = 34.0 if e.big else 26.0
			var r1: float = 78.0 if e.big else 56.0
			draw_line(e.at + Vector2(cos(ang), sin(ang)) * r0, e.at + Vector2(cos(ang), sin(ang)) * r1, col, 7.0 if e.big else 5.0, true)


func _cage() -> void:
	var mesh := Color("#9aa7b8")
	mesh.a = 0.22
	var r := Rect2(0, 40, 1920, 330)
	var step: float = 22.0 * sqrt(2.0)
	var c0: float = -r.size.y
	while c0 < r.size.x + r.size.y:
		draw_line(Vector2(r.position.x + c0, r.position.y), Vector2(r.position.x + c0 + r.size.y, r.end.y), mesh, 1.2)
		draw_line(Vector2(r.position.x + c0 + r.size.y, r.position.y), Vector2(r.position.x + c0, r.end.y), mesh, 1.2)
		c0 += step
	for x in [170, 610, 1310, 1750]:
		draw_rect(Rect2(x - 9, 30, 18, 352), Color("#1b2230"))
	draw_rect(Rect2(0, 28, 1920, 14), Color("#1b2230"))
	var top := Color("#5d6673")
	var bot := Color("#aab2bd")
	draw_polygon(PackedVector2Array([Vector2(-40, 490), Vector2(120, 372), Vector2(1800, 372), Vector2(1960, 490)]),
		PackedColorArray([bot, top, top, bot]))
	var ring := Color("#c9ced6")
	ring.a = 0.5
	var pts := PackedVector2Array()
	for i in 73:
		var ang: float = TAU * i / 72.0
		pts.append(Vector2(CX + 380 * cos(ang), 438 + 34 * sin(ang)))
	draw_polyline(pts, ring, 3.0, true)
	if armed and hover == "floor":
		draw_rect(Rect2(0, 372, 1920, 118), Color(1, 1, 1, 0.05))


func _seg(a: Vector2, b: Vector2, w: float, col: Color) -> void:
	draw_line(a, b, col, w, true)
	draw_circle(a, w / 2.0, col)
	draw_circle(b, w / 2.0, col)


func _figure(j0: Dictionary, c: Dictionary, off: Vector2, alpha: float) -> void:
	var j: Dictionary = {}
	for k in j0:
		j[k] = j0[k] + off
	var main := Color(c.main)
	var dark := Color(c.dark)
	var shorts := Color(c.shorts)
	var glove := Color(c.glove)
	for col in [main, dark, shorts, glove]:
		col.a = alpha
	main.a = alpha
	dark.a = alpha
	shorts.a = alpha
	glove.a = alpha
	var d: Vector2 = j.p - j.n
	var L: float = maxf(d.length(), 1.0)
	var u: Vector2 = d / L
	var v := Vector2(-u.y, u.x)
	# far arm and far leg, darker
	_seg(j.n, j.eb, 17, dark)
	_seg(j.eb, j.hb, 14, dark)
	draw_circle(j.hb, 10, glove)
	_seg(j.p, j.kb, 25, dark)
	_seg(j.kb, j.fb, 18, dark)
	_seg(j.p.lerp(j.kb, 0.02), j.p.lerp(j.kb, 0.42), 29, shorts)
	# torso
	var sh: Vector2 = j.n + u * 6.0
	var w0: Vector2 = j.n.lerp(j.p, 0.78)
	_poly([sh + v * 24, j.p + v * 18, j.p - v * 18, sh - v * 24], main)
	var pu: Vector2 = j.p + u * 10.0
	_poly([w0 + v * 19.5, pu + v * 19, pu - v * 19, w0 - v * 19.5], shorts)
	_seg(j.p, j.kf, 25, main)
	_seg(j.kf, j.ff, 18, main)
	_seg(j.p.lerp(j.kf, 0.02), j.p.lerp(j.kf, 0.42), 29, shorts)
	_seg(j.n, j.n.lerp(j.h, 0.55), 17, main)
	draw_circle(j.h, 23, main)
	_seg(j.n, j.ef, 17, main)
	_seg(j.ef, j.hf, 14, main)
	draw_circle(j.hf, 10, glove)


func _poly(pts: Array, col: Color) -> void:
	var pv := PackedVector2Array(pts)
	draw_colored_polygon(pv, col)
	for i in pv.size():
		_seg(pv[i], pv[(i + 1) % pv.size()], 7, col)


# ---- the click zones (the page's SVG zones: him - legs under body under head; you - the whole man; the floor)
## stage.mjs artZones: on a rendered man's box (picture units -> stage px through the page's ring box)
static func _art_box(b: Array, ya: float, yb: float, pad: float) -> Array:
	return ["r", Rect2(ART.RX - b[2] * ART.PX + pad, ART.TOP - 150.0 + ya * ART.PX, (b[2] - b[0]) * ART.PX - 2 * pad, (yb - ya) * ART.PX)]


static func _art_head(b: Array) -> Array:
	var h: float = b[3] - b[1]
	return ["c", Vector2(ART.RX - b[4] * ART.PX, ART.TOP - 150.0 + (b[1] + 0.1 * h) * ART.PX), 0.1 * h * ART.PX + 6.0]


## stage_mat.mjs matZones: his head, body, legs on a man seen from above (or the whole man for 'self')
static func _gz_shapes(j: Dictionary) -> Dictionary:
	return {"head": [["c", j.h, 40.0]], "body": [["l", j.n, j.p, 96.0]],
		"legs": [["l", j.hl, j.kl, 44.0], ["l", j.kl, j.fl, 38.0], ["l", j.hr, j.kr, 44.0], ["l", j.kr, j.fr, 38.0]]}


func _him_shapes(j: Dictionary) -> Dictionary:
	if gz:
		return _gz_shapes(j)
	if not fig.is_empty():
		var lv: Array = CLEAN.live_boxes(self, art_node)
		if not lv.is_empty():
			return CLEAN.him_shapes(lv[1])
		var b: Array = fig[1]
		var h: float = b[3] - b[1]
		return {"head": [_art_head(b)], "body": [_art_box(b, b[1] + 0.2 * h, b[1] + 0.52 * h, 8)], "legs": [_art_box(b, b[1] + 0.52 * h, b[3], 0)]}
	var a: Vector2 = j.n + (j.p - j.n) * 0.12
	return {"head": [["c", j.h, 38.0]], "body": [["l", a, j.p, 76.0]],
		"legs": [["l", j.p, j.kf, 46.0], ["l", j.kf, j.ff, 40.0], ["l", j.p, j.kb, 46.0], ["l", j.kb, j.fb, 40.0]]}


func _self_shapes(j: Dictionary) -> Array:
	if gz:
		var g: Dictionary = _gz_shapes(j)
		return g.legs + g.body + g.head
	if not fig.is_empty():
		var lv: Array = CLEAN.live_boxes(self, art_node)
		if not lv.is_empty():
			return CLEAN.self_shapes(lv[0])
		var b: Array = fig[0]
		return [_art_box(b, b[1] + 0.2 * (b[3] - b[1]), b[3], 0), _art_head(b)]
	return [["l", j.n, j.p, 76.0], ["l", j.p, j.kf, 46.0], ["l", j.kf, j.ff, 40.0], ["l", j.p, j.kb, 46.0], ["l", j.kb, j.fb, 40.0], ["c", j.h, 38.0]]


static func _in(sh: Array, m: Vector2) -> bool:
	if sh[0] == "r":
		return (sh[1] as Rect2).has_point(m)
	if sh[0] == "c":
		return m.distance_to(sh[1]) <= sh[2]
	var a: Vector2 = sh[1]
	var b: Vector2 = sh[2]
	var ab: Vector2 = b - a
	var t: float = clampf((m - a).dot(ab) / maxf(ab.length_squared(), 0.001), 0.0, 1.0)
	return m.distance_to(a + ab * t) <= sh[3] / 2.0


## the target under the mouse ("" = none), in the page's layering: his head, body, legs, then you, then the floor
func target_at(m: Vector2) -> String:
	if ground_on and mat != null and not gz:
		return mat.target_at(m)
	if joints.is_empty():
		return ""
	var hs: Dictionary = _him_shapes(joints[1 - human])
	for t in ["head", "body", "legs"]:
		for sh in hs[t]:
			if _in(sh, m):
				return t
	for sh in _self_shapes(joints[human]):
		if _in(sh, m):
			return "self"
	if Rect2(0, 372, 1920, 118).has_point(m):
		return "floor"
	return ""


func _hover_look() -> void:
	if hover == "" or hover == "floor":
		return
	# HUDCLEAN1 (owner on a white box and circle between the men: "wtf is this"): a soft tint ON the man, no white box
	if hover == "self":
		for sh in _self_shapes(joints[human]):
			_shape(sh, Color(0.24, 0.5, 0.88, 0.12), Color(0.55, 0.72, 1.0, 0.5))
		return
	if not enabled.has(hover):
		return
	for sh in _him_shapes(joints[1 - human])[hover]:
		_shape(sh, Color(1.0, 0.82, 0.0, 0.14), Color(1.0, 0.82, 0.0, 0.55))


func _shape(sh: Array, col: Color, edge: Color = Color(1, 1, 1, 0)) -> void:
	if sh[0] == "r":
		draw_rect(sh[1], col)
		if edge.a > 0.0:
			draw_rect(sh[1], edge, false, 2.0)
		return
	if sh[0] == "c":
		draw_circle(sh[1], sh[2], col)
		if edge.a > 0.0:
			draw_arc(sh[1], sh[2], 0, TAU, 40, edge, 2.0, true)
	else:
		draw_line(sh[1], sh[2], col, sh[3], true)


func _gui_input(e: InputEvent) -> void:
	if e is InputEventMouseMotion:
		var h: String = target_at(e.position) if armed else ""
		if h != hover:
			hover = h
			if mat != null:
				mat.hover = h
				mat.armed = armed
				mat.enabled = enabled
				mat.queue_redraw()
			mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND if h != "" and (h == "self" or enabled.has(h)) else Control.CURSOR_ARROW
			queue_redraw()
	elif e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and armed:
		var t: String = target_at(e.position)
		if t != "":
			accept_event()
			pick.emit(t)
