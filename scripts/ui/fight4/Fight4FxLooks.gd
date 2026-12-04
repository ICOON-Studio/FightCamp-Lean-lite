extends RefCounted
## GODOTFIGHT2 (S596): the drawing half of Fight4Fx.gd - small helpers (gradients, polygons, lines, flashes, vignettes) and
## one function per look of proto/twohands/fx.js (LOOK). Every tween goes through _tw so freeze() can stop it for a still.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const C := Vector2(960, 280)        # the middle of the fight on the ring picture
const FLOOR := 488.0
const INK := Color("#0a0d17")
const SHIELD := [Vector2(16, 2), Vector2(4, 7), Vector2(4, 15), Vector2(6, 21), Vector2(10, 26), Vector2(16, 30), Vector2(22, 26), Vector2(26, 21), Vector2(28, 15), Vector2(28, 7)]

var root: Control
var tws: Array = []


# ---- helpers ----
func _tw(n: Node) -> Tween:
	var tw := n.create_tween()
	tws.append(tw)
	return tw


func _grad_tex(stops: Array, radial: bool, w: int = 256, h: int = 256) -> GradientTexture2D:
	var g := Gradient.new()
	g.offsets = PackedFloat32Array(stops.map(func(s): return float(s[0])))
	g.colors = PackedColorArray(stops.map(func(s): return s[1]))
	var t := GradientTexture2D.new()
	t.gradient = g
	t.width = w
	t.height = h
	if radial:
		t.fill = GradientTexture2D.FILL_RADIAL
		t.fill_from = Vector2(0.5, 0.45)
		t.fill_to = Vector2(1.05, 0.45)
	else:
		t.fill_from = Vector2(0, 0.5)
		t.fill_to = Vector2(1, 0.5)
	return t


func _tex_rect(t: Texture2D, r: Rect2, parent: Node = null) -> TextureRect:
	var x := TextureRect.new()
	x.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	x.stretch_mode = TextureRect.STRETCH_SCALE
	x.texture = t
	x.position = r.position
	x.size = r.size
	x.mouse_filter = Control.MOUSE_FILTER_IGNORE
	(parent if parent else root).add_child(x)
	return x


## HUDC4 (critic 3 item 4: "keep the tint at the screen edges only (a vignette 120 px deep, the ring centre clear)"): every
## moment's tint is a band EDGE px deep along the stage's edges, never a wash over the ring; inner is kept for the callers
const EDGE := 120.0


## a Control laid over the ring in STAGE pixels (the ring is scaled RING_SCALE inside Fight4LookC's view)
func _stage() -> Control:
	var c := Control.new()
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.size = Vector2(1920, 1080)
	c.position = to_ring(Vector2.ZERO)
	c.scale = Vector2.ONE / Kit.RING_SCALE
	root.add_child(c)
	return c


## stage px -> the ring's own px (Fight4LookC.ring_view: scale RING_SCALE about x 960, lifted RING_Y)
static func to_ring(p: Vector2) -> Vector2:
	return (p - Vector2(960.0 - 960.0 * Kit.RING_SCALE, Kit.RING_Y)) / Kit.RING_SCALE


## the four edge bands (stage px), clear toward the middle; returns their holder (fade it as one)
func _edges(col: Color, depth: float = EDGE) -> Control:
	var st := _stage()
	var clear_c := Color(col.r, col.g, col.b, 0.0)
	var top := Kit.RING_Y   # the ring starts under the plates' strip
	for e in [[Rect2(0, top, 1920, depth), Vector2(0.5, 0.0), Vector2(0.5, 1.0)], [Rect2(0, 1080 - depth, 1920, depth), Vector2(0.5, 1.0), Vector2(0.5, 0.0)],
			[Rect2(0, top, depth, 1080 - top), Vector2(0.0, 0.5), Vector2(1.0, 0.5)], [Rect2(1920 - depth, top, depth, 1080 - top), Vector2(1.0, 0.5), Vector2(0.0, 0.5)]]:
		var t := _grad_tex([[0.0, col], [1.0, clear_c]], false, 64, 64)
		t.fill_from = e[1]
		t.fill_to = e[2]
		_tex_rect(t, e[0], st)
	return st


func _vig(col: Color, inner: float, dur: float) -> Control:
	var v := _edges(col)
	v.modulate.a = 0.0
	var tw := _tw(v)
	tw.tween_property(v, "modulate:a", 1.0, dur * 0.2)
	tw.tween_property(v, "modulate:a", 0.55, dur * 0.8)
	return v


func _flash(col: Color, delay: float, dur: float, peak: float = 0.85) -> void:
	var f := ColorRect.new()
	f.color = col
	f.size = root.size
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	f.modulate.a = 0.0
	root.add_child(f)
	var tw := _tw(f)
	tw.tween_interval(delay)
	tw.tween_property(f, "modulate:a", peak, 0.01)
	tw.tween_property(f, "modulate:a", 0.0, dur).set_ease(Tween.EASE_OUT)


func _node(at: Vector2) -> Node2D:
	var n := Node2D.new()
	n.position = at
	root.add_child(n)
	return n


func _poly(parent: Node, pts: PackedVector2Array, col: Color) -> Polygon2D:
	var p := Polygon2D.new()
	p.polygon = pts
	p.color = col
	parent.add_child(p)
	return p


func _line(parent: Node, pts: PackedVector2Array, col: Color, w: float, closed: bool = false) -> Line2D:
	var l := Line2D.new()
	l.points = pts
	l.default_color = col
	l.width = w
	l.closed = closed
	l.joint_mode = Line2D.LINE_JOINT_ROUND
	l.begin_cap_mode = Line2D.LINE_CAP_ROUND
	l.end_cap_mode = Line2D.LINE_CAP_ROUND
	parent.add_child(l)
	return l


static func _ellipse(rx: float, ry: float, n: int = 48, a0: float = 0.0, a1: float = TAU) -> PackedVector2Array:
	var out := PackedVector2Array()
	for i in n + 1:
		var a := a0 + (a1 - a0) * i / n
		out.append(Vector2(cos(a) * rx, sin(a) * ry))
	return out


static func rnd(i: int, k: int) -> float:   # the same picture every time (stills, tests)
	var x := sin(i * 127.1 + k * 311.7) * 43758.5453
	return x - floor(x)



# ---- the looks (fx.js LOOK) ----
func _look_star(m: Dictionary, col: Color) -> void:   # CRITICAL: a white flash and crisp strike lines behind the struck head
	_flash(Color.WHITE, 0.0, 0.4, 0.6)
	# HUDC3 / S596 (owner S562 "nothing near the fighters"): no rays over the men, no impact star on the faces. HUDC5 (his 4 Dec
	# "stop using this annoying glow remove it from everywhere and use better effect"): the soft radial burst is gone - the crit is
	# 6 short hard strike lines in white over a dark under-stroke where his glove meets the other's head, behind the men (the fx
	# layer is under them), in 0.08 s, held 0.15 s, gone in 0.2 s; the ring shakes (M.crit.shake).
	var k := int(m.get("k", -1))
	var at := C + Vector2((HEAD_DX if k == 0 else -HEAD_DX) if k >= 0 else 0.0, HEAD_Y - C.y)
	var hit := _node(at)
	for i in 6:
		var a := (0.0 if k == 0 else (PI if k == 1 else -PI * 0.5)) + (i - 2.5) * 0.42   # fanned away from the thrower
		var d := Vector2(cos(a), sin(a))
		var p := PackedVector2Array([d * 46.0, d * 92.0])
		_line(hit, p, Color(0.04, 0.05, 0.09, 0.9), 11.0)
		_line(hit, p, Color.WHITE, 5.0)
	hit.scale = Vector2(0.5, 0.5)
	var th := _tw(hit)
	th.tween_property(hit, "scale", Vector2.ONE, 0.08).set_ease(Tween.EASE_OUT)
	th.tween_interval(0.15)
	th.tween_property(hit, "modulate:a", 0.0, 0.2)


func _look_drop(m: Dictionary, col: Color) -> void:   # DOWN: the floor answers - a shock ring, dust, the quake
	_flash(col, 0.37, 0.45, 0.45)
	var wave := _line(_node(Vector2(960, FLOOR)), _ellipse(35, 8), col, 7.0, true)
	wave.modulate.a = 0.0
	var tw := _tw(wave)
	tw.tween_interval(0.37)
	tw.tween_property(wave, "modulate:a", 1.0, 0.08)
	var grow := func(v: float) -> void:
		wave.points = _ellipse(35.0 + v * 1000.0, 8.0 + v * 56.0)
		wave.modulate.a = 1.0 - v
	tw.tween_method(grow, 0.0, 1.0, 0.85).set_ease(Tween.EASE_OUT)
	for i in 12:   # HUDC5 (no glow, his 4 Dec): the dust is hard-edged grey puffs, not soft radial blurs
		var s: float = 50.0 + round(rnd(i, 1) * 60.0)
		var d := _node(Vector2(960, FLOOR))
		_poly(d, _ellipse(s * 0.5, s * 0.32, 20), Color(0.84, 0.86, 0.92, 0.8))
		d.scale = Vector2(0.3, 0.3)
		d.modulate.a = 0.0
		var dl := 0.37 + rnd(i, 3) * 0.12
		var td := _tw(d).set_parallel()
		td.tween_property(d, "modulate:a", 0.6, 0.15).set_delay(dl)
		td.tween_property(d, "position", d.position + Vector2((i - 5.5) * 105.0, -30.0 - rnd(i, 2) * 70.0), 1.0).set_delay(dl).set_ease(Tween.EASE_OUT)
		td.tween_property(d, "scale", Vector2(1.9, 1.9), 1.0).set_delay(dl)
		td.chain().tween_property(d, "modulate:a", 0.0, 0.5)


func _look_whoosh(m: Dictionary, col: Color) -> void:   # HE MISSED: the punch goes past - wind, no hit
	var g := _grad_tex([[0.0, Color(col.r, col.g, col.b, 0.0)], [0.7, col], [1.0, Color.WHITE]], false, 128, 4)
	for i in 16:
		var w: float = 200.0 + round(rnd(i, 2) * 480.0)
		var h: float = 3.0 + round(rnd(i, 3) * 7.0)
		var s := _tex_rect(g, Rect2(Vector2(-700, 140 + round(rnd(i, 1) * 290.0)), Vector2(w, h)))
		s.modulate.a = 0.0
		var dl := rnd(i, 5) * 0.55
		var dur := 0.45 + rnd(i, 4) * 0.4
		var tw := _tw(s).set_parallel()
		tw.tween_property(s, "position:x", 2200.0, dur).set_delay(dl).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
		tw.tween_property(s, "modulate:a", 0.9, dur * 0.15).set_delay(dl)
		tw.chain().tween_property(s, "modulate:a", 0.0, 0.01)


func _look_shatter(m: Dictionary, col: Color) -> void:   # GUARD BROKEN: his shield flies apart
	var sh := PackedVector2Array()
	for p in SHIELD:
		sh.append((p - Vector2(16, 16)) * 7.8)
	var cuts := [[[Vector2(0.5, 0.45), Vector2(0, 0), Vector2(0.56, 0)], -200, -160, -45], [[Vector2(0.5, 0.45), Vector2(0.56, 0), Vector2(1, 0), Vector2(1, 0.4)], 220, -140, 38],
		[[Vector2(0.5, 0.45), Vector2(1, 0.4), Vector2(1, 1), Vector2(0.58, 1)], 240, 150, 62], [[Vector2(0.5, 0.45), Vector2(0.58, 1), Vector2(0.2, 1), Vector2(0, 0.68)], -70, 240, -28],
		[[Vector2(0.5, 0.45), Vector2(0, 0.68), Vector2(0, 0)], -270, 40, -72]]
	for c in cuts:
		var wedge := PackedVector2Array()
		for p in c[0]:
			wedge.append((p - Vector2(0.5, 0.5)) * 250.0)
		var parts := Geometry2D.intersect_polygons(sh, wedge)
		var n := _node(C)
		for part in parts:
			_poly(n, part, col)
			_line(n, part, Color.WHITE, 2.0, true)
		n.scale = Vector2(0.4, 0.4)
		var tw := _tw(n)
		tw.tween_property(n, "scale", Vector2.ONE, 0.11)
		tw.tween_interval(0.12)
		tw.tween_property(n, "position", C + Vector2(c[1], c[2]), 0.92).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		tw.parallel().tween_property(n, "rotation", deg_to_rad(c[3]), 0.92)
		tw.parallel().tween_property(n, "scale", Vector2(0.75, 0.75), 0.92)
		tw.parallel().tween_property(n, "modulate:a", 0.0, 0.92)
	var crack := _node(C)
	for path in [[Vector2(50, 50), Vector2(38, 30), Vector2(33, 12)], [Vector2(50, 50), Vector2(68, 26), Vector2(82, 20)], [Vector2(50, 50), Vector2(80, 53)],
			[Vector2(50, 50), Vector2(62, 78), Vector2(74, 74)], [Vector2(50, 50), Vector2(40, 86)], [Vector2(50, 50), Vector2(22, 60), Vector2(18, 74)], [Vector2(38, 30), Vector2(26, 34)]]:
		var pts := PackedVector2Array()
		for p in path:
			pts.append(Vector2((p.x - 50) * 24.0, (p.y - 50) * 13.0))
		_line(crack, pts, Color(1, 1, 1, 0.75), 4.0)
	crack.modulate.a = 0.0
	var tc := _tw(crack)
	tc.tween_interval(0.12)
	tc.tween_property(crack, "modulate:a", 1.0, 0.3)
	tc.tween_property(crack, "modulate:a", 0.7, 0.9)
	_flash(Color.WHITE, 0.16, 0.3)


## HUDC4 (critic 3 item 4): the red beats in the EDGE band only (the ring centre clear); the heartbeat line runs only along the
## hurt man's own top plate (Fight4Fx._heartbeat), never across the ring
func _look_pulse(m: Dictionary, col: Color) -> void:   # YOU ARE HURT: the screen's edges beat red, a heartbeat on his plate
	var beat := _edges(Color(0.62, 0.0, 0.0, 0.94))
	beat.modulate.a = 0.0
	var tw := _tw(beat)
	var last := 0.0
	for k in [[0.08, 1.0], [0.2, 0.35], [0.3, 1.0], [0.52, 0.3], [0.6, 0.95], [0.72, 0.3], [0.82, 0.9], [1.0, 0.5]]:
		tw.tween_property(beat, "modulate:a", k[1], (k[0] - last) * 1.7)
		last = k[0]
	if has_method("_heartbeat"):
		call("_heartbeat", int(m.get("k", 0)), col)


## the heartbeat's shape: x 0..1, y around 0 (- up), the old ring line's beats
const ECG := [[0.0, 0], [0.32, 0], [0.33, -16], [0.35, 0], [0.37, 0], [0.38, 34], [0.405, -58], [0.43, 46], [0.445, 0], [0.48, 0], [0.49, -20], [0.51, 0],
	[0.54, 0], [0.555, 30], [0.575, -50], [0.6, 42], [0.615, 0], [1.0, 0]]


## the line drawn in from the left, 1 s (into parent, in its px)
func _ecg(parent: Node, from: Vector2, w: float, amp: float, col: Color, width: float) -> void:
	var full := PackedVector2Array()
	for p in ECG:
		full.append(from + Vector2(float(p[0]) * w, float(p[1]) * amp))
	var ecg := _line(parent, PackedVector2Array([full[0]]), col, width)
	var te := _tw(ecg)
	te.tween_interval(0.05)
	var draw := func(v: float) -> void:
		var x := from.x + v * w
		var pts := PackedVector2Array()
		for i in full.size():
			if full[i].x <= x:
				pts.append(full[i])
			else:
				var a: Vector2 = full[i - 1]
				pts.append(a.lerp(full[i], (x - a.x) / maxf(1.0, full[i].x - a.x)))
				break
		ecg.points = pts
	te.tween_method(draw, 0.0, 1.0, 1.0)


func _look_lock(m: Dictionary, col: Color) -> void:   # HE IS OPEN: a sight closes on him
	var ret := _node(C)
	var spin := Node2D.new()
	ret.add_child(spin)
	for i in 12:   # the dashed outer ring
		var a0 := float(i) / 12.0 * TAU
		_line(spin, _ellipse(144, 144, 8, a0, a0 + TAU / 12.0 * 0.68), col, 10.0)
	_line(ret, _ellipse(104, 104, 64), Color(col.r, col.g, col.b, 0.8), 6.0, true)
	for t in [[Vector2(-160, 0), Vector2(-100, 0)], [Vector2(100, 0), Vector2(160, 0)], [Vector2(0, -160), Vector2(0, -100)], [Vector2(0, 100), Vector2(0, 160)]]:
		_line(ret, PackedVector2Array(t), Color.WHITE, 10.0)
	ret.scale = Vector2(3.6, 3.6)
	ret.rotation = deg_to_rad(-70)
	ret.modulate.a = 0.0
	var tw := _tw(ret).set_parallel()
	tw.tween_property(ret, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
	tw.tween_property(ret, "rotation", 0.0, 0.5).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
	tw.tween_property(ret, "modulate:a", 1.0, 0.3)
	_tw(spin).tween_property(spin, "rotation", TAU, 7.0)
	for q in [Vector2(-1, -1), Vector2(1, -1), Vector2(-1, 1), Vector2(1, 1)]:   # the four corners frame the fight
		var b := _node(C + Vector2(q.x * 420, q.y * 104))
		_line(b, PackedVector2Array([Vector2(0, -q.y * 32), Vector2.ZERO, Vector2(-q.x * 32, 0)]), col, 7.0)
		b.position += Vector2(q.x * 420, q.y * 150)
		b.modulate.a = 0.0
		var tb := _tw(b).set_parallel()
		tb.tween_property(b, "position", C + Vector2(q.x * 420, q.y * 104), 0.5).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
		tb.tween_property(b, "modulate:a", 1.0, 0.5)


## HUDC1-3 (his mark ops/Feedback/2026-12-03-06 on the chevrons: "can the arrows be replaced with like a punch thrown to the
## direction ? it looks cheap effects"). HUDC4 put a low smear on the canvas; critic 4 (docs/hudc4/exe_critic4_review.md item 4):
## "it reads as a floor reflection or a skid mark ... replace the floor streak with the leader's glove thrust". HUDC5: THE LEAD IS
## A PUNCH THROWN - a hard-edged motion trail in the leader's colour at SHOULDER height, from behind his back through his lead
## glove toward the other man, 0.3 s, gone in 0.1 s; drawn BEHIND both men (the fx layer is under them), so it shows behind his
## back and in the gap between the men. Then his rim (Fight4LeadRim) stays while he leads. No blur, no glow (his 4 Dec), no
## icon, nothing over a man. The web page (proto/twohands/fx.js, look 'chev') uses the same stage numbers: LEAD_Y 425, the head
## from x 960 -/+ 440 to 960 +/- 40, a tail up to 360 px, 20 px thick with a 6 px white core and two 3 px speed lines 17 px
## above and below, 0.3 s ease-out, fade 0.1 s.
const HEAD_Y := 188.0          # the heads on the ring picture (ring px), at the guard (the crit strike lines)
const HEAD_DX := 78.0          # each head from the middle
const LEAD_Y := 425.0          # stage px: the men's shoulders (the gloves at guard stand at ~380-450)
const LEAD_FROM := 440.0       # stage px from the middle on the leader's side: behind his back
const LEAD_TO := 40.0          # stage px past the middle: into the gap, at the other man
const LEAD_TAIL := 360.0       # the longest tail, stage px
const LEAD_H := 20.0
const LEAD_S := 0.3
const LEAD_OUT := 0.1
const LEAD_LINE := 17.0        # the speed lines, above and below the trail


## the head of the trail at t (0..1), stage px
static func lead_head(dir: float, t: float) -> Vector2:
	return Vector2(960.0 + lerpf(-LEAD_FROM, LEAD_TO, t) * dir, LEAD_Y)


## a comet: full colour at the nose, nothing at the tail (vertex colours, hard edges), h thick at the head
static func _comet(head: Vector2, tail: float, h: float, dir: float, col: Color) -> Array:
	var tl := head - Vector2(tail * dir, 0.0)
	var nose := head + Vector2(h * 0.6 * dir, 0.0)
	var pts := PackedVector2Array([tl, head + Vector2(0, -h * 0.5), nose, head + Vector2(0, h * 0.5)])
	var cols := PackedColorArray([Color(col, 0.0), col, col, col])
	return [pts, cols]


func _look_thrust(m: Dictionary, col: Color) -> void:
	var dir := float(m.dir)
	var st := _stage()
	st.name = "LeadThrust"
	var layers: Array = []   # [polygon, thickness, colour, y offset, tail share, lag px]: the trail, its white core, two speed lines
	for spec in [[LEAD_H, col, 0.0, 1.0, 0.0], [LEAD_H * 0.3, Color(1, 1, 1, 0.95), 0.0, 0.7, 4.0], [3.0, col.lightened(0.35), -LEAD_LINE, 0.55, 46.0], [3.0, col.lightened(0.35), LEAD_LINE, 0.55, 46.0]]:
		var p := Polygon2D.new()
		st.add_child(p)
		layers.append([p] + spec)
	var go := func(t: float) -> void:
		var head := lead_head(dir, t)
		var tail := LEAD_TAIL * clampf(t * 2.0, 0.2, 1.0)
		for l in layers:
			var c: Array = _comet(head + Vector2(-float(l[5]) * dir, float(l[3])), tail * float(l[4]), float(l[1]), dir, l[2])
			(l[0] as Polygon2D).polygon = c[0]
			(l[0] as Polygon2D).vertex_colors = c[1]
	go.call(0.0)
	var tw := _tw(st)
	tw.tween_method(go, 0.0, 1.0, LEAD_S).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.tween_property(st, "modulate:a", 0.0, LEAD_OUT)


func _look_card(m: Dictionary, col: Color) -> void:   # the referee: his card comes up, tape closes the fight
	for t in [[132.0, -1.0], [396.0, 1.0]]:
		var tape := Control.new()
		tape.clip_contents = true
		tape.position = Vector2(1920 * t[1], t[0])
		tape.size = Vector2(1920, 24)
		tape.mouse_filter = Control.MOUSE_FILTER_IGNORE
		root.add_child(tape)
		var bg := ColorRect.new()
		bg.color = INK
		bg.size = tape.size
		tape.add_child(bg)
		for k in 42:
			_poly(tape, PackedVector2Array([Vector2(k * 48, 24), Vector2(k * 48 + 24, 24), Vector2(k * 48 + 48, 0), Vector2(k * 48 + 24, 0)]), col)
		_tw(tape).tween_property(tape, "position:x", 0.0, 0.35).set_trans(Tween.TRANS_EXPO).set_ease(Tween.EASE_OUT)
	var card := Panel.new()
	card.add_theme_stylebox_override("panel", Kit.style(col, INK, 12, 5))
	card.size = Vector2(104, 144)
	card.pivot_offset = card.size / 2
	card.position = C + Vector2(-470 - 52, 4 - 72)
	card.mouse_filter = Control.MOUSE_FILTER_IGNORE
	root.add_child(card)
	if str(m.mark) != "":
		Kit.put(card, str(m.mark), 70, INK, Rect2(0, 0, 104, 144), HORIZONTAL_ALIGNMENT_CENTER)
	card.scale = Vector2(0.0, 1.0)
	card.rotation = deg_to_rad(-30)
	card.position.y += 170
	var tw := _tw(card).set_parallel()
	tw.tween_property(card, "scale", Vector2.ONE, 0.5).set_delay(0.15).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_property(card, "rotation", deg_to_rad(-12), 0.5).set_delay(0.15).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_property(card, "position:y", card.position.y - 170, 0.5).set_delay(0.15).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	if m.has("minus"):
		var mi := Kit.put(root, "-1", 150, col, Rect2(C + Vector2(470 - 110, -110), Vector2(220, 200)), HORIZONTAL_ALIGNMENT_CENTER)
		mi.add_theme_constant_override("outline_size", 16)
		mi.add_theme_color_override("font_outline_color", INK)
		mi.modulate.a = 0.0
		mi.position.y -= 240
		var tm := _tw(mi)
		tm.tween_interval(0.3)
		tm.tween_property(mi, "position:y", mi.position.y + 240, 0.39).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		tm.parallel().tween_property(mi, "modulate:a", 1.0, 0.39)
		tm.tween_interval(0.6)
		tm.tween_property(mi, "modulate:a", 0.0, 0.3)


## HUDC4 (critic 3 item 1: "Delete the purple dashed boxes round the men ... they look like a debug overlay"): the feint draws
## NOTHING on the ring - only its edge tint (M.feint.vig). What it did is read on the beat's tile (the purple strip, "FEINT" /
## "NO BITE") and the FEINT READY / USED chip under the plates.
func _look_ghost(m: Dictionary, col: Color) -> void:
	pass
