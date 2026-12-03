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


func _vig(col: Color, inner: float, dur: float) -> TextureRect:
	var clear_c := Color(col.r, col.g, col.b, 0.0)
	var v := _tex_rect(_grad_tex([[0.0, clear_c], [inner, clear_c], [1.0, col]], true), Rect2(Vector2.ZERO, root.size))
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
func _look_star(m: Dictionary, col: Color) -> void:   # CRITICAL: a comic impact star, rays, sparks
	_flash(Color.WHITE, 0.0, 0.4, 0.6)
	var burst := _node(C)
	for i in 18:
		var a := float(i) / 18.0 * TAU
		var p := _poly(burst, PackedVector2Array([Vector2.ZERO, Vector2(cos(a - 0.09), sin(a - 0.09)) * 700.0, Vector2(cos(a + 0.09), sin(a + 0.09)) * 700.0]), col)
		p.color.a = 0.12 if i % 2 else 0.22   # faint: the men stay seen through the rays
	burst.scale = Vector2(0.1, 0.1)
	var tw := _tw(burst).set_parallel()
	tw.tween_property(burst, "scale", Vector2.ONE, 1.1).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.tween_property(burst, "rotation", deg_to_rad(25), 1.1)
	tw.tween_property(burst, "modulate:a", 0.0, 1.1).set_ease(Tween.EASE_IN)
	# S596 (main session): no impact star - it sat on both faces and hid the punch landing (owner: nothing on or near the
	# fighters); the word is on the lead tab. HUDC2 (critic 1 item 5: "replace the scattered orange squares with C's
	# white-blue burst at the glove contact"): a white flash with the thrower's colour rim where his glove meets the other's
	# head (behind the men, ~220 px on the stage), 0.3 s - no confetti.
	var k := int(m.get("k", -1))
	var at := C + Vector2((HEAD_DX if k == 0 else -HEAD_DX) if k >= 0 else 0.0, HEAD_Y - C.y)
	var core_t := _grad_tex([[0.0, Color(1, 1, 1, 1.0)], [0.35, Color(0.85, 0.93, 1.0, 0.95)], [0.7, Color(col, 0.55)], [1.0, Color(col, 0.0)]], true, 128, 128)
	core_t.fill_from = Vector2(0.5, 0.5)
	core_t.fill_to = Vector2(1.0, 0.5)
	var hit := _node(at)
	var glow := TextureRect.new()
	glow.texture = core_t
	glow.size = Vector2(164, 164)
	glow.position = -glow.size * 0.5
	glow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hit.add_child(glow)
	_line(hit, _ellipse(70, 62), Color(col.lightened(0.2), 0.95), 6.0, true)
	hit.scale = Vector2(0.3, 0.3)
	var th := _tw(hit)
	th.tween_property(hit, "scale", Vector2.ONE, 0.12).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	th.tween_interval(0.18)
	th.tween_property(hit, "modulate:a", 0.0, 0.35)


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
	var puff := _grad_tex([[0.0, Color(0.84, 0.86, 0.92, 0.9)], [1.0, Color(0.84, 0.86, 0.92, 0.0)]], true, 64, 64)
	puff.fill_from = Vector2(0.5, 0.5)
	puff.fill_to = Vector2(1.0, 0.5)
	for i in 12:
		var s: float = 50.0 + round(rnd(i, 1) * 60.0)
		var d := _tex_rect(puff, Rect2(Vector2(960 - s / 2, FLOOR - s / 2), Vector2(s, s)))
		d.pivot_offset = Vector2(s, s) / 2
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


func _look_pulse(m: Dictionary, col: Color) -> void:   # YOU ARE HURT: the screen beats red, a heartbeat line
	var beat := _tex_rect(_grad_tex([[0.0, Color(0.48, 0, 0, 0)], [0.28, Color(0.48, 0, 0, 0)], [1.0, Color(0.48, 0, 0, 0.94)]], true), Rect2(Vector2.ZERO, root.size))
	beat.modulate.a = 0.0
	var tw := _tw(beat)
	var last := 0.0
	for k in [[0.08, 1.0], [0.2, 0.35], [0.3, 1.0], [0.52, 0.3], [0.6, 0.95], [0.72, 0.3], [0.82, 0.9], [1.0, 0.5]]:
		tw.tween_property(beat, "modulate:a", k[1], (k[0] - last) * 1.7)
		last = k[0]
	var src := [[0, 62], [610, 62], [638, 46], [666, 62], [710, 62], [734, 96], [778, 4], [822, 108], [852, 62], [914, 62], [948, 42], [982, 62], [1042, 62], [1066, 92], [1106, 12], [1146, 104], [1174, 62], [1920, 62]]
	var full := PackedVector2Array()
	for p in src:
		full.append(Vector2(p[0], C.y + 20 + p[1]))
	var ecg := _line(root, PackedVector2Array([full[0]]), col, 7.0)
	var te := _tw(ecg)
	te.tween_interval(0.05)
	var draw := func(v: float) -> void:
		var x := v * 1920.0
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


## HUDC1 (S597, his mark ops/Feedback/2026-12-03-06 on the chevrons: "arrow colour matches fighters ? can the arrows be
## replaced with like a punch thrown to the direction ? it looks cheap effects"): the lead goes to a man = a punch thrown
## from his side toward the other man, in his corner's colour, BEHIND the men (S596). No arrows.
## HUDC2 (S597, critic 1 on mark 06: "the ring with long rays landing in EMPTY AIR behind him ... the rays reach the crowd"):
## the fist (a ~90 px glow, white core) rises from behind the leader's head and travels in the gap ABOVE the two heads, a
## short tapered trail behind it (never past THRUST_TRAIL), and lands ON the other man's head edge: a small shock ring and
## 7 short speed lines there - no long rays. Still behind the men (the S596 rule wins over the critic's "draw it in front"):
## the path is chosen so the fist never crosses a man.
const HEAD_Y := 188.0          # the heads on the ring picture (ring px), at the guard
const HEAD_DX := 78.0          # each head from the middle
const HEAD_TOP := 150.0        # the top of a head
const THRUST_TRAIL := 200.0    # ring px (x1.35 on the stage: under 300)
const THRUST_FIST := 66.0      # ring px (~90 on the stage)


static func thrust_path(dir: float, t: float) -> Vector2:   # the fist's flight: over the leader's head, down onto the other's
	var s := Vector2(C.x - 190.0 * dir, HEAD_TOP - 18.0)
	var q := Vector2(C.x - 10.0 * dir, HEAD_TOP - 78.0)
	var p := thrust_hit(dir)
	return s.lerp(q, t).lerp(q.lerp(p, t), t)


static func thrust_hit(dir: float) -> Vector2:              # where it lands: the top edge of the other man's head, his near side
	return Vector2(C.x + (HEAD_DX - 22.0) * dir, HEAD_TOP + 4.0)


func _look_thrust(m: Dictionary, col: Color) -> void:
	var dir := float(m.dir)
	var n := _node(Vector2.ZERO)
	var trail := Line2D.new()   # tapered: thin and clear at the tail, full at the fist
	trail.width = 34.0
	var wc := Curve.new()
	wc.add_point(Vector2(0.0, 0.08))
	wc.add_point(Vector2(1.0, 1.0))
	trail.width_curve = wc
	var gr := Gradient.new()
	gr.offsets = PackedFloat32Array([0.0, 0.6, 1.0])
	gr.colors = PackedColorArray([Color(col, 0.0), Color(col, 0.55), Color(col.lightened(0.5), 0.9)])
	trail.gradient = gr
	trail.joint_mode = Line2D.LINE_JOINT_ROUND
	n.add_child(trail)
	var glow_t := _grad_tex([[0.0, Color(1, 1, 1, 1.0)], [0.28, Color(col.lightened(0.55), 0.9)], [0.65, Color(col, 0.45)], [1.0, Color(col, 0.0)]], true, 128, 128)
	glow_t.fill_from = Vector2(0.5, 0.5)
	glow_t.fill_to = Vector2(1.0, 0.5)
	var fist := TextureRect.new()
	fist.texture = glow_t
	fist.size = Vector2(THRUST_FIST, THRUST_FIST) * 1.3   # the glow's soft rim; the bright fist ~THRUST_FIST
	fist.pivot_offset = fist.size * 0.5
	fist.mouse_filter = Control.MOUSE_FILTER_IGNORE
	n.add_child(fist)
	var fly := func(t: float) -> void:
		var tip := thrust_path(dir, t)
		var pts := PackedVector2Array()
		var steps := 14
		var len_left := THRUST_TRAIL
		var prev := tip
		pts.append(tip)
		for i in range(1, steps + 1):   # back along the path, at most THRUST_TRAIL long
			var u := t - float(i) / steps * t
			var q := thrust_path(dir, maxf(0.0, u))
			var seg := prev.distance_to(q)
			if seg >= len_left:
				pts.append(prev + (q - prev).normalized() * len_left)
				break
			len_left -= seg
			pts.append(q)
			prev = q
		pts.reverse()
		trail.points = pts
		fist.position = tip - fist.size * 0.5
	fly.call(0.0)
	var tw := _tw(n)
	tw.tween_method(fly, 0.0, 1.0, 0.26).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_IN)
	tw.tween_interval(0.2)
	tw.tween_property(n, "modulate:a", 0.0, 0.4)
	# the landing ON his head edge: a small shock ring and short speed lines, nothing that reaches the crowd
	var hit := _node(thrust_hit(dir))
	var ring := _line(hit, _ellipse(34, 28), Color(col.lightened(0.35), 0.95), 7.0, true)
	for i in 7:
		var ang := -PI * 0.5 + (float(i) - 3.0) * 0.5 + 0.25 * dir   # a fan around the top, leaning on with the punch
		var d := Vector2(cos(ang), sin(ang))
		_line(hit, PackedVector2Array([d * 40.0, d * 80.0]), Color(col.lightened(0.6), 0.9), 4.0)
	hit.modulate.a = 0.0
	hit.scale = Vector2(0.4, 0.4)
	var th := _tw(hit)
	th.tween_interval(0.25)
	th.tween_property(hit, "modulate:a", 1.0, 0.03)
	th.parallel().tween_property(hit, "scale", Vector2.ONE, 0.3).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	th.parallel().tween_property(ring, "width", 2.0, 0.5)
	th.tween_property(hit, "modulate:a", 0.0, 0.35)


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


func _look_ghost(m: Dictionary, col: Color) -> void:   # FEINT: the punch that was never thrown - a dashed fist
	for g in [[-260.0, 1.0, 0.0], [-520.0, 0.75, 0.12], [0.0, 0.75, 0.12]]:
		var f := _node(C + Vector2(g[0], 0))
		for part in [[Vector2(-100, -70), Vector2(100, -70), Vector2(100, 50), Vector2(-100, 50)], [Vector2(-60, 50), Vector2(60, 50), Vector2(60, 100), Vector2(-60, 100)]]:
			var pts := PackedVector2Array(part)
			for k in 4:   # dashes along each side
				var a: Vector2 = pts[k]
				var b: Vector2 = pts[(k + 1) % 4]
				for s in 6:
					_line(f, PackedVector2Array([a.lerp(b, s / 6.0), a.lerp(b, (s + 0.6) / 6.0)]), col, 6.0)
		f.scale = Vector2(0.7, 0.7) * float(g[1])
		f.modulate.a = 0.0
		var tw := _tw(f).set_parallel()
		tw.tween_property(f, "position:x", C.x + g[0] + 370.0, 1.0).set_delay(g[2]).set_ease(Tween.EASE_OUT)
		tw.tween_property(f, "scale", Vector2(1.25, 1.25) * float(g[1]), 1.0).set_delay(g[2])
		tw.tween_property(f, "modulate:a", 0.95, 0.25).set_delay(g[2])
		tw.chain().tween_property(f, "modulate:a", 0.0, 0.75)
