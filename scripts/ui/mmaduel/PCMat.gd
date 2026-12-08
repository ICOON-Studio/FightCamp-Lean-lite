extends Control
## MMAPORT4 (S607): THE GROUND seen from above (web/stage_mat.mjs, page v0.607.2, the owner's comment C587 "we already have the camera
## transition effect, why you do not use it for top-down or isometric view"): when the fight goes down the camera tilts up onto the
## mat (rotateX 78 -> 32 degrees, scale 1.08, perspective 1500 from the top middle, as the page's CSS) and the two men are drawn from
## above in the engine's position (who is on top, which of the six positions); it tilts back down when they stand. The cage's eight
## sides, the canvas, the centre ring; the men 1.45x closer (the page's zoom about 960, 250). Click zones: his head / body / legs,
## yourself, the floor. Nothing is written on or near the men.

const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const PERSP := 1500.0
const ORIGIN := Vector2(960, 441)     # transform-origin 50% 90% of the 490 px stage

var tilt := 78.0                      # degrees: 78 = away (hidden), 32 = on the mat
var zoom := 1.0
var joints: Array = []                # [seat0, seat1]: joint -> Vector2 in mat space
var order: Array = [0, 1]
var legs_over := -1
var arms_over := -1
var human := 0
var armed := false
var hover := ""
var enabled: Dictionary = {}
var on := false
var fx: Array = []


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	modulate.a = 0.0


## a mat point (the page's 1920 x 490 svg) -> the stage, through the camera: rotateX(tilt) scale(zoom) about ORIGIN, perspective from (960, 0)
func project(p: Vector2) -> Vector2:
	var a: float = deg_to_rad(tilt)
	var X: float = (p.x - ORIGIN.x) * zoom
	var Y: float = (p.y - ORIGIN.y) * zoom
	var y: float = Y * cos(a) + ORIGIN.y
	var z: float = Y * sin(a)
	var k: float = PERSP / (PERSP - z)
	return Vector2(960.0 + X * k, y * k)


static func men_pt(p: Vector2) -> Vector2:   # the men are 1.45x closer about (960, 250)
	return Vector2(960, 250) + (p - Vector2(960, 250)) * 1.45


func pm(p: Vector2) -> Vector2:
	return project(men_pt(p))


static func _place(spec: Dictionary) -> Dictionary:
	var c: float = cos(float(spec.ang))
	var s: float = sin(float(spec.ang))
	var o := Vector2(float(spec.at[0]), float(spec.at[1]))
	var out: Dictionary = {}
	for k in spec.pose:
		var x: float = float(spec.pose[k][0])
		var y: float = float(spec.pose[k][1])
		out[k] = o + Vector2(x * c - y * s, x * s + y * c)
	out.n = (out.sl + out.sr) / 2.0
	out.p = (out.hl + out.hr) / 2.0
	out.kf = out.kl
	return out


## the positions from above (stage_mat.mjs POS: FLAT / KNEEL / SIT bases with their overrides, generated in PCText4)
static func compose(s: Dictionary) -> Dictionary:
	var g: Dictionary = T4.MAT_POS.get(s.ground.pos, T4.MAT_POS.OPEN_GUARD)
	var top: int = s.ground.top
	var j: Array = [null, null]
	j[top] = _place(g.T)
	j[1 - top] = _place(g.B)
	var ord: Array = [top, 1 - top] if s.ground.pos == "BACK_CONTROL" else [1 - top, top]
	return {"joints": j, "order": ord, "arms": top if s.ground.pos == "BACK_CONTROL" else -1,
		"legs": (1 - top) if s.ground.pos in ["CLOSED_GUARD", "HALF_GUARD"] else -1}


func draw_state(s: Dictionary, hum: int) -> void:
	human = hum
	var g: bool = s.ground != null
	if g:
		var M: Dictionary = compose(s)
		joints = M.joints
		order = M.order
		arms_over = M.arms
		legs_over = M.legs
	if g != on:
		on = g
		mouse_filter = Control.MOUSE_FILTER_STOP if g else Control.MOUSE_FILTER_IGNORE
		var tw := create_tween().set_parallel(true)
		tw.tween_property(self, "tilt", 32.0 if g else 78.0, 0.7).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
		tw.tween_property(self, "zoom", 1.08 if g else 1.0, 0.7).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)
		tw.tween_property(self, "modulate:a", 1.0 if g else 0.0, 0.45)
		tw.tween_method(func(_v): queue_redraw(), 0.0, 1.0, 0.7)
	queue_redraw()


## the mat at once (tests, stills): no camera move
func snap_to(g: bool) -> void:
	on = g
	tilt = 32.0 if g else 78.0
	zoom = 1.08 if g else 1.0
	modulate.a = 1.0 if g else 0.0
	mouse_filter = Control.MOUSE_FILTER_STOP if g else Control.MOUSE_FILTER_IGNORE
	queue_redraw()


func _oct() -> PackedVector2Array:
	var pts := PackedVector2Array()
	for i in 8:
		var a: float = PI / 4.0 * i + PI / 8.0
		pts.append(Vector2(960 + cos(a) * 820, 250 + sin(a) * 232))
	return pts


func _draw() -> void:
	if modulate.a <= 0.0 and not on:
		return
	draw_rect(Rect2(0, 0, 1920, 490), Color(0.02, 0.03, 0.05, 0.55))
	var oct: PackedVector2Array = _oct()
	var pr := PackedVector2Array()
	for p in oct:
		pr.append(project(p))
	draw_colored_polygon(pr, Color("#9aa3ae"))
	var cl := pr.duplicate()
	cl.append(pr[0])
	draw_polyline(cl, Color("#1b2230"), 18.0, true)
	var inner := PackedVector2Array()
	for p in oct:
		inner.append(project(Vector2(960, 250) + (p - Vector2(960, 250)) * 0.96))
	inner.append(inner[0])
	draw_polyline(inner, Color("#5d6673"), 4.0, true)
	for p in pr:
		draw_circle(p, 13.0, Color("#1b2230"))
	var ring := PackedVector2Array()
	for i in 49:
		var a2: float = TAU * i / 48.0
		ring.append(project(Vector2(960 + 300 * cos(a2), 250 + 150 * sin(a2))))
	draw_polyline(ring, Color(0.79, 0.81, 0.84, 0.55), 4.0, true)
	if armed and hover == "floor":
		draw_colored_polygon(pr, Color(1, 1, 1, 0.05))
	if joints.is_empty():
		return
	for p in order:
		_fig(joints[p], TX.COL[0 if p == human else 1], 0)
	if legs_over >= 0:
		_fig(joints[legs_over], TX.COL[0 if legs_over == human else 1], 2)
	if arms_over >= 0:
		_fig(joints[arms_over], TX.COL[0 if arms_over == human else 1], 1)
	if armed and hover != "":
		_hover_look()
	var t: float = Time.get_ticks_msec() / 1000.0
	for e in fx:
		var q: float = clampf((t - e.t) / 0.5, 0.0, 1.0)
		var col: Color = Color("#ffe066") if e.big else Color.WHITE
		col.a = 1.0 - q
		var n: int = 7 if e.big else 5
		for i in n:
			var ang: float = TAU * i / n + 0.3
			var u := Vector2(cos(ang), sin(ang))
			draw_line(e.at + u * (34.0 if e.big else 26.0), e.at + u * (78.0 if e.big else 56.0), col, 5.0, true)


func _seg(a: Vector2, b: Vector2, w: float, col: Color) -> void:
	var pa: Vector2 = pm(a)
	var pb: Vector2 = pm(b)
	var k: float = 1.45 * zoom * 0.9   # the line width shrinks a little with the tilt (as the page's svg does)
	draw_line(pa, pb, col, w * k, true)
	draw_circle(pa, w * k / 2.0, col)
	draw_circle(pb, w * k / 2.0, col)


## a body from above (stage_mat.mjs matFigure); part 1 = the arms only, 2 = the legs only (drawn again over the other man)
func _fig(j: Dictionary, c: Dictionary, part: int) -> void:
	var main := Color(c.main)
	if part != 1:
		_seg(j.hl, j.kl, 27, main)
		_seg(j.kl, j.fl, 20, main)
		_seg(j.hr, j.kr, 27, main)
		_seg(j.kr, j.fr, 20, main)
	if part == 2:
		return
	if part == 0:
		_seg(j.hl, j.hl.lerp(j.kl, 0.38), 31, Color(c.shorts))
		_seg(j.hr, j.hr.lerp(j.kr, 0.38), 31, Color(c.shorts))
		var body := PackedVector2Array([pm(j.sl), pm(j.sr), pm(j.hr), pm(j.hl)])
		draw_colored_polygon(body, main)
		var cl := body.duplicate()
		cl.append(body[0])
		draw_polyline(cl, main, 12.0 * 1.3 * zoom, true)
	_seg(j.sl, j.el, 18, main)
	_seg(j.el, j.wl, 15, main)
	_seg(j.sr, j.er, 18, main)
	_seg(j.er, j.wr, 15, main)
	for w in [j.wl, j.wr]:
		draw_circle(pm(w), 11.0 * 1.3 * zoom, Color(c.glove))
	if part == 0:
		draw_circle(pm(j.h), 27.0 * 1.3 * zoom, main)
		draw_circle(pm(j.h), 17.0 * 1.3 * zoom, Color(c.dark))


## where a hit lands on the mat (stage px)
func contact(victim: int, zone: String) -> Vector2:
	var j: Dictionary = joints[victim]
	return pm(j.h if zone == "HEAD" else (j.kf if zone == "LEGS" else (j.n + j.p) / 2.0))


func hit(victim: int, zone: String, big: bool) -> void:
	if joints.is_empty():
		return
	fx.append({"at": contact(victim, zone), "big": big, "t": Time.get_ticks_msec() / 1000.0})
	queue_redraw()


func _process(_d: float) -> void:
	if not fx.is_empty():
		var t: float = Time.get_ticks_msec() / 1000.0
		fx = fx.filter(func(e): return t - e.t < 0.6)
		queue_redraw()


# ---- the click zones from above (stage_mat.mjs matZones)
static func _near_seg(m: Vector2, a: Vector2, b: Vector2, r: float) -> bool:
	return Geometry2D.get_closest_point_to_segment(m, a, b).distance_to(m) <= r


func target_at(m: Vector2) -> String:
	if joints.is_empty():
		return ""
	var him: Dictionary = joints[1 - human]
	var me: Dictionary = joints[human]
	var k: float = 1.45 * zoom * 0.9
	if pm(him.h).distance_to(m) <= 40 * k:
		return "head"
	if _near_seg(m, pm(him.n), pm(him.p), 48 * k):
		return "body"
	for pair in [[him.hl, him.kl], [him.kl, him.fl], [him.hr, him.kr], [him.kr, him.fr]]:
		if _near_seg(m, pm(pair[0]), pm(pair[1]), 22 * k):
			return "legs"
	if pm(me.h).distance_to(m) <= 40 * k or _near_seg(m, pm(me.n), pm(me.p), 48 * k):
		return "self"
	for pair2 in [[me.hl, me.kl], [me.kl, me.fl], [me.hr, me.kr], [me.kr, me.fr]]:
		if _near_seg(m, pm(pair2[0]), pm(pair2[1]), 22 * k):
			return "self"
	var pr := PackedVector2Array()
	for p in _oct():
		pr.append(project(p))
	return "floor" if Geometry2D.is_point_in_polygon(m, pr) else ""


func _hover_look() -> void:
	if not enabled.get(hover, false) and hover != "floor":
		return
	var j: Dictionary = joints[1 - human] if hover != "self" else joints[human]
	var col := Color(1, 1, 1, 0.14) if hover != "self" else Color(0.24, 0.5, 0.88, 0.1)
	var k: float = 1.45 * zoom * 0.9
	if hover == "head":
		draw_circle(pm(j.h), 40 * k, col)
	elif hover == "body" or hover == "self":
		draw_line(pm(j.n), pm(j.p), col, 96 * k, true)
	elif hover == "legs":
		for pair in [[j.hl, j.kl], [j.kl, j.fl], [j.hr, j.kr], [j.kr, j.fr]]:
			draw_line(pm(pair[0]), pm(pair[1]), col, 44 * k, true)
