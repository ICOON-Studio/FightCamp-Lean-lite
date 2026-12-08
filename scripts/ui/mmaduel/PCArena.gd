extends Control
## MMAPORT4 (S607): the arena around the ring (web/arena.mjs, MMAART2), drawn by us, under the men and over the ring picture: the
## lighting truss (assets/ui/mmaduel/arena/truss.svg), three rows of crowd silhouettes in the dark behind the ropes that sway slowly
## (~15 fps, dimmer behind the men), the ropes and posts cut from our ring painting laid back over them (ropes.webp), the cage-side
## banners at the sides only, and camera flashes in the crowd on the big moments - never in the men's band (x 700-1260). Hidden on
## the mat. No glow: flat shapes.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const DIR := "res://assets/ui/mmaduel/arena/"
const BGK := 1920.0 / 1344.0
const BGY := -135.0
const MEN := [700.0, 1260.0]

var people: Array = []
var flashes: Array = []
var t := 0.0
var _acc := 0.0
var crowd: Control


func build() -> void:
	name = "Arena"
	size = Vector2(1920, 640)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip_contents = true
	var seed := 7
	var rnd := func() -> float:
		seed = (seed * 16807) % 2147483647
		return float(seed) / 2147483647.0
	for row in [[230.0, 0.8, Color("#121a2b"), 46], [300.0, 0.95, Color("#0e1524"), 40], [372.0, 1.1, Color("#0a0f1b"), 34]]:
		for i in int(row[3]):
			people.append({"x": (i + rnd.call() * 0.6) * (1920.0 / row[3]), "y": row[0] + rnd.call() * 8.0, "s": row[1] * (0.85 + rnd.call() * 0.3),
				"col": row[2], "ph": rnd.call() * 6.28, "sp": 0.6 + rnd.call() * 0.9, "w": 0.8 + rnd.call() * 0.4})
	crowd = preload("res://scripts/ui/mmaduel/PCDraw.gd").new()
	crowd.position = Vector2(0, 140)
	crowd.size = Vector2(1920, 400)
	crowd.mouse_filter = Control.MOUSE_FILTER_IGNORE
	crowd.fn = _draw_crowd
	add_child(crowd)
	var ropes := _pic("ropes.webp", Rect2(0, 100.0 * BGK + BGY, 1920, 380.0 * BGK))
	ropes.name = "Ropes"
	var bl := _pic("banner.svg", Rect2(250, 498, 380, 36))
	bl.modulate.a = 0.92
	var br := _pic("banner.svg", Rect2(1920 - 300 - 380, 498, 380, 36))
	br.flip_h = true
	br.modulate.a = 0.92
	for side in [[314.0, 0], [1920.0 - 300.0 - 300.0 + 14.0, 0]]:
		var l := K.lab(self, "PUNCHER'S CHANCE", Vector2(side[0], 500), Vector2(300, 30), "b", 23, Color("#c9a92c"), 0)
		l.modulate.a = 0.8
	var tr := _pic("truss.svg", Rect2(0, 146, 1920, 72))
	tr.modulate.a = 0.95


func _pic(f: String, r: Rect2) -> TextureRect:
	var p := TextureRect.new()
	p.texture = load(DIR + f)
	p.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	p.stretch_mode = TextureRect.STRETCH_SCALE
	p.position = r.position
	p.size = r.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(p)
	return p


func _process(d: float) -> void:
	t += d
	_acc += d
	var now: float = Time.get_ticks_msec() / 1000.0
	flashes = flashes.filter(func(f): return now - f.t0 < 0.26)
	if _acc >= 0.066 or not flashes.is_empty():
		_acc = 0.0
		crowd.queue_redraw()


func _draw_crowd(c: Control) -> void:
	for p in people:
		var a: float = 0.3 if p.x > MEN[0] + 60 and p.x < MEN[1] - 60 else 0.62
		var bob: float = sin(t * p.sp + p.ph) * 1.6 * p.s
		var s: float = p.s
		var w: float = 24.0 * s * p.w
		var h: float = 36.0 * s
		var col: Color = p.col
		col.a = a
		var y: float = p.y + bob
		c.draw_set_transform(Vector2(p.x, y - h - 12 * s), 0.0, Vector2(10 * s, 12 * s))
		c.draw_circle(Vector2.ZERO, 1.0, col)
		c.draw_set_transform(Vector2.ZERO, 0.0, Vector2.ONE)
		var pts := PackedVector2Array([Vector2(p.x - w, y + 40)])
		for i in 9:
			var q: float = i / 8.0
			pts.append(Vector2(p.x - w + q * w, y - h * sin(q * PI / 2.0)))
		for i in range(1, 9):
			var q2: float = i / 8.0
			pts.append(Vector2(p.x + q2 * w, y - h * cos(q2 * PI / 2.0)))
		pts.append(Vector2(p.x + w, y + 40))
		c.draw_colored_polygon(pts, col)
	var now: float = Time.get_ticks_msec() / 1000.0
	for f in flashes:
		var k: float = (now - f.t0) / 0.26
		var r: float = f.r * (1.0 if k < 0.25 else 1.0 - (k - 0.25))
		var al: float = 1.0 if k < 0.25 else 1.0 - k
		var star := PackedVector2Array()
		for i in 8:
			var ang: float = i * PI / 4.0
			var rr: float = r * 0.14 if i % 2 else r
			star.append(Vector2(f.x, f.y) + Vector2(cos(ang), sin(ang)) * rr)
		c.draw_colored_polygon(star, Color(1, 1, 1, maxf(0.0, al)))


## camera flashes in the crowd: n of them over s seconds, outside the men's band
func flash_crowd(n: int = 6, s: float = 0.7) -> void:
	if not is_inside_tree():
		return
	for i in n:
		get_tree().create_timer(randf() * s).timeout.connect(func():
			var x: float = randf() * 1920.0
			if x > MEN[0] and x < MEN[1]:
				x = MEN[0] - randf() * 500.0 if x < 980.0 else MEN[1] + randf() * 500.0
			flashes.append({"x": x, "y": 120.0 + randf() * 230.0, "r": 14.0 + randf() * 16.0, "t0": Time.get_ticks_msec() / 1000.0}))
