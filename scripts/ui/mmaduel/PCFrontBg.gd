extends Control
## MMAPORT4 (S607): the living background behind the intro and the menus (web/menubg.mjs). MENUBG2 (S608, his "the animated
## background barely move need something more lively"): fight night, the same timeline as the page (menubg.mjs state(); change
## both together). One slow camera (push-in / pull-out and a pan, each layer its own share: the corners and the arena slide past
## each other); every 2 s one corner's painting THROWS (a lunge toward the middle, a shake, a white wash of the arena lights at
## the contact point), the corners alternate and every fifth beat both meet (the clash, the impact sound on the menu screens);
## every 8 s the pairing cross-fades to another two of the four paintings; light beams sweep the haze, camera flashes pop in the
## crowd, the red / blue corner lights breathe with the beat. The paintings go through pc_paint.gdshader (greyed, tinted, faded at
## both sides; the fade moves with the painting). blur 0..1 blurs it all (pc_blur.gdshader). No glow: light is a wash on the
## picture. Reduced motion: one still frame (t = 0).
## MENUFILM1 (S614, his "try our 3d fighters first then we see if free footqage is better"): a second mode, FILM (the default) - a
## 20 s looping film of OUR two 3D men in MMA kit in the cage (tools/menufilm1_film.gd, assets/video/menufilm1.ogv, graded dark
## and soft for the words) plays in a VideoStreamPlayer UNDER the haze, dust, grain and blur layers; the paintings, the corner
## washes, the beams, the flashes and the impact washes are off while it plays (the film has its own light). mode "painted" = the
## fight night above; reduced motion = the painted still. The page does the same (menubg.mjs film mode).

const W := 1920.0
const H := 1080.0
const CX := W / 2.0
const CY := H * 0.45
const PAINT := preload("res://assets/ui/mmaduel/pc_paint.gdshader")
const BLUR := preload("res://assets/ui/mmaduel/pc_blur.gdshader")
const GRAIN := preload("res://assets/ui/mmaduel/pc_grain.gdshader")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const ROSTER := ["boxing", "bjj", "kickboxing", "wrestling"]
const FILM := "res://assets/video/menufilm1.ogv"
# the page's BG numbers (menubg.mjs)
const BEAT := 2.0
const THROW_AT := 0.4
const PAIR := 8.0
const FADE := 0.75
const LUNGE := 115.0
const LUNGE_CLASH := 75.0
const LUNGE_SCALE := 0.07
const ZOOM := 0.045
const ZOOM_T := 12.0
const PAN_X := 22.0
const PAN_X_T := 17.0
const PAN_Y := 10.0
const PAN_Y_T := 13.0
const F_BACK := 0.45
const F_BLUE := 0.9
const F_RED := 1.1
const F_AIR := 1.3
const BEAMS := [[0.46, 0.18, 7.1, 0.0], [0.55, 0.22, 5.3, 1.7], [0.70, 0.26, 6.4, 3.1], [0.88, 0.32, 8.3, 4.4]]

var reduced := false
var running := false
var mode := "film"                   # MENUFILM1: "film" | "painted" (PCFront sets it from SETTINGS > Menu background)
var film: VideoStreamPlayer = null
var t := 0.0
var pics: Array = []                 # [slot][side] TextureRect: slot 0 this pair, slot 1 the pair fading out
var pairs: Array = []                # [[blue tex, red tex], ...]
var ease_m := Vector2.ZERO
var haze: Array = []
var dust: Array = []
var flashes: Array = []
var S := {}
var _last_clash := -1
var _white: Texture2D
var _blur: ColorRect
var _grain: ColorRect
var _blur_v := 0.0
var _back: Control
var _fx: Control


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(W, H)
	clip_contents = true
	for i in 12:
		haze.append({"x": float((i * 211) % 1920), "y": 300.0 + float((i * 397) % 700), "r": 260.0 + float((i * 73) % 220), "v": 18.0 + float(i % 5) * 9.0, "a": 0.025 + float(i % 3) * 0.012})
	for i in 150:
		dust.append({"x": 560.0 + float((i * 137) % 800), "y": float((i * 229) % 1080), "s": 0.6 + float((i * 7) % 10) / 6.0, "v": 6.0 + float(i % 7) * 3.3, "p": fmod(i * 0.37, 6.28)})
	for j in 60:
		flashes.append({"per": 1.3 + hsh(j) * 2.7, "off": hsh(j + 99) * 4.0})
	_white = _radial(Color(1, 1, 1, 1), Color(1, 1, 1, 0))
	_film_layer()
	_back = _layer(_draw_back)
	for slot in 2:
		var row: Array = []
		for side in [0, 1]:
			var r := TextureRect.new()
			r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
			r.stretch_mode = TextureRect.STRETCH_SCALE
			r.mouse_filter = Control.MOUSE_FILTER_IGNORE
			var m := ShaderMaterial.new()
			m.shader = PAINT
			m.set_shader_parameter("tint", Color("#c2554d") if side else Color("#4f7fcf"))
			m.set_shader_parameter("stops", Vector4(0.0, 0.42, 0.85, 1.0) if side else Vector4(0.0, 0.22, 0.58, 1.0))
			r.material = m
			add_child(r)
			row.append(r)
		pics.append(row)
	_fx = _layer(_draw_air)
	_grain = ColorRect.new()
	_grain.size = Vector2(W, H)
	_grain.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var gm := ShaderMaterial.new()
	gm.shader = GRAIN
	_grain.material = gm
	add_child(_grain)
	_blur = ColorRect.new()
	_blur.size = Vector2(W, H)
	_blur.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var bm := ShaderMaterial.new()
	bm.shader = BLUR
	_blur.material = bm
	_blur.visible = false
	add_child(_blur)
	_step(0.0)


## MENUFILM1: the film under every other layer (a looping Theora video; no sound track)
func _film_layer() -> void:
	var st = load(FILM) if ResourceLoader.exists(FILM) else null
	if st == null:
		return
	film = VideoStreamPlayer.new()
	film.name = "Film"
	film.stream = st
	film.loop = true
	film.expand = true
	film.volume_db = -80.0
	film.size = Vector2(W, H)
	film.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(film)


func film_on() -> bool:
	return film != null and mode == "film" and not reduced


func set_mode(m: String) -> void:
	mode = "painted" if m == "painted" else "film"
	_film_play()
	_step(t)
	queue_redraw()


## SETTINGS > Menu background picked (PCFront.set_opt): FILM / PAINTED set the mode; STILL is reduced motion (the painted still)
func pick(v: String, is_reduced: bool, run: bool) -> void:
	if v != "still":
		set_mode(v)
	reduced = is_reduced
	set_running(run)


func _film_play() -> void:
	if film == null:
		return
	var on: bool = film_on()
	film.visible = on
	if on and running:
		if not film.is_playing():
			film.play()
		film.paused = false
	elif film.is_playing():
		film.paused = true


func _layer(fn: Callable) -> Control:
	var c: Control = preload("res://scripts/ui/mmaduel/PCDraw.gd").new()
	c.size = Vector2(W, H)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.fn = fn
	add_child(c)
	return c


static func _radial(a: Color, b: Color) -> Texture2D:
	var g := Gradient.new()
	g.set_color(0, a)
	g.set_color(1, b)
	var tex := GradientTexture2D.new()
	tex.gradient = g
	tex.fill = GradientTexture2D.FILL_RADIAL
	tex.fill_from = Vector2(0.5, 0.5)
	tex.fill_to = Vector2(1.0, 0.5)
	tex.width = 128
	tex.height = 128
	return tex


static func hsh(n: float) -> float:
	var s: float = sin(n * 127.1 + 311.7) * 43758.5453
	return s - floor(s)


## the pairs the menu cycles through (menubg pairList): the chosen two first, then the rest of the roster in fixed pairs
static func pair_list(a, b, roster: Array) -> Array:
	var s: Array = []
	for x in [a, b] + roster:
		if x != null and not s.has(x):
			s.append(x)
	while s.size() < 4:
		s.append(s[s.size() % 2])
	return [[a, b], [s[2], s[3]], [s[1], s[2]], [s[3], s[0]], [s[0], s[2]], [s[1], s[3]]]


## the two paintings (blue = you, red = him); the rest of the roster follows them
func set_fighters(blue: Texture2D, red: Texture2D) -> void:
	var roster: Array = []
	for p in ROSTER:
		var tx: Texture2D = Pics.tex("res://assets/decks/" + p + ".webp")
		if tx != null:
			roster.append(tx)
	pairs = pair_list(blue, red, roster)
	_step(t)
	queue_redraw()


## blur 0 (the main menu: a touch, 1.5 px) .. 1 (settings / what's new: 14 px, darker)
func set_blur(v: float, ms: float = 900.0) -> void:
	var tw := create_tween()
	tw.tween_method(_apply_blur, _blur_v, v, ms / 1000.0)


func _apply_blur(v: float) -> void:
	_blur_v = v
	_blur.visible = v > 0.01
	var m: ShaderMaterial = _blur.material
	m.set_shader_parameter("lod", lerpf(0.6, 3.6, v))
	m.set_shader_parameter("dim", lerpf(0.95, 0.5, v))


func set_running(on: bool) -> void:
	running = on and not reduced
	set_process(running)
	_film_play()
	_step(t)
	queue_redraw()


func _process(d: float) -> void:
	t += d
	var mp: Vector2 = get_viewport().get_mouse_position() / Vector2(W, H) - Vector2(0.5, 0.5) if get_viewport() != null else Vector2.ZERO
	ease_m += (mp - ease_m) * 0.04
	_step(t)


# ---- the timeline (menubg.mjs throwShape / impact / beatKind / state)
static func throw_shape(tau: float) -> float:
	if tau <= 0.0 or tau >= 1.2:
		return 0.0
	if tau < 0.18:
		return -0.25 * sin(PI / 2.0 * tau / 0.18)
	if tau < 0.30:
		var u: float = (tau - 0.18) / 0.12
		return -0.25 + 1.25 * (1.0 - (1.0 - u) * (1.0 - u))
	if tau < 0.42:
		return 1.0
	var v: float = (tau - 0.42) / 0.78
	return 1.0 - v * v * (3.0 - 2.0 * v)


static func impact(tau: float) -> float:
	return 0.0 if tau < 0.30 or tau > 0.8 else exp(-(tau - 0.30) / 0.09)


static func beat_kind(n: int) -> int:
	return 2 if n % 5 == 4 else n % 2


static func state(tt: float) -> Dictionary:
	var n: int = int(floor(tt / BEAT))
	var tau: float = tt - n * BEAT - THROW_AT
	var kind: int = beat_kind(n)
	var I: float = impact(tau)
	var k: int = maxi(0, int(floor((tt + 0.4) / PAIR)))
	var fade: float = 1.0 if k == 0 else minf(1.0, (tt + 0.4 - k * PAIR) / FADE)
	var amp: float = (18.0 if kind == 2 else 12.0) * I
	var pan := Vector2(PAN_X * sin(TAU * tt / PAN_X_T) + amp * sin(tau * 90.0), PAN_Y * sin(TAU * tt / PAN_Y_T) + amp * 0.6 * cos(tau * 77.0))
	var hit_x: float = W * 0.6 if kind == 2 else (W * 0.56 if kind == 1 else W * 0.62)
	return {"n": n, "tau": tau, "kind": kind, "e": throw_shape(tau), "I": I, "k": k, "fade": fade, "zoom": ZOOM * (0.5 - 0.5 * cos(TAU * tt / ZOOM_T)), "pan": pan, "hit_x": hit_x}


func _cs(f: float) -> float:
	return 1.0 + float(S.zoom) * f


## the camera for a layer with share f: frame point -> screen point
func _cam(f: float, p: Vector2) -> Vector2:
	return Vector2(CX, CY) + (p - Vector2(CX, CY)) * _cs(f) + S.pan * f


func _step(tt: float) -> void:
	S = state(0.0 if reduced else tt)
	var np: int = pairs.size()
	for slot in 2:
		var pr = null
		if np > 0 and (slot == 0 or float(S.fade) < 1.0):
			pr = pairs[(int(S.k) - slot) % np]
		for side in [0, 1]:
			var r: TextureRect = pics[slot][side]
			r.texture = pr[side] if pr != null else null
			r.visible = r.texture != null and not film_on()
			if r.visible:
				r.modulate.a = float(S.fade) if slot == 0 else 1.0 - float(S.fade)
				_place(r, side)
	_clash_sound()
	_back.visible = not film_on()
	_back.queue_redraw()
	_fx.queue_redraw()


## one painting in its corner: cover-fit into its half at rest, then the drift, the throw and the camera; the fade moves with it
func _place(r: TextureRect, side: int) -> void:
	var ms: float = (0.0 if reduced else t) * 1000.0
	var half: float = W * 0.5 if side else W * 0.46
	var x0: float = W - half if side else W * 0.3
	var f: float = F_RED if side else F_BLUE
	var ts: Vector2 = r.texture.get_size()
	var k: float = maxf(half / ts.x, H / ts.y) * 1.12
	var throws: bool = int(S.kind) == 2 or int(S.kind) == side
	var e: float = float(S.e) if throws else 0.0
	var lg: float = LUNGE_CLASH if int(S.kind) == 2 else LUNGE
	var dx: float = (-1.0 if side else 1.0) * (14.0 * sin(ms / 11000.0 + side) + lg * e) + ease_m.x * (26.0 if side else 18.0)
	var dy: float = ease_m.y * 16.0 + 10.0 * cos(ms / 13000.0) - 12.0 * e
	var sc: float = (1.0 + 0.036 * sin(ms / 9000.0 + side * 2)) * (1.0 + LUNGE_SCALE * e) * _cs(f)
	var c: Vector2 = _cam(f, Vector2(x0 + half / 2.0 + dx, H / 2.0 + dy))
	var sz: Vector2 = ts * k * sc
	r.position = c - sz / 2.0
	r.size = sz
	var m: ShaderMaterial = r.material
	m.set_shader_parameter("x0", c.x - half / 2.0 * sc)
	m.set_shader_parameter("half_w", half * sc)


func _clash_sound() -> void:
	if int(S.kind) != 2 or float(S.I) <= 0.0 or _last_clash == int(S.n) or reduced or not running or film_on():
		return
	_last_clash = int(S.n)
	var p = get_parent()
	if p != null and p.has_method("_snd") and str(p.get("screen")) in ["main", "intro"]:
		p._snd("punch_power_head", 0.3)


func _draw() -> void:
	draw_rect(Rect2(0, 0, W, H), Color("#08101c"))


func _wash(c: Control, p: Vector2, r: float, col: Color, a: float) -> void:
	if a > 0.003:
		c.draw_texture_rect(_white, Rect2(p.x - r, p.y - r, r * 2.0, r * 2.0), false, Color(col.r, col.g, col.b, a))


## behind the paintings: the corner lights breathing with the beat, the thrower's corner a touch brighter
func _draw_back(c: Control) -> void:
	var tt: float = 0.0 if reduced else t
	var br: float = 0.5 + 0.5 * sin(TAU * tt / BEAT)
	var e: float = maxf(0.0, float(S.e))
	_wash(c, _cam(F_BACK, Vector2(W * 0.50, H * 0.55)), 600.0, Color("#3d7fe0"), 0.07 + 0.05 * br + (0.08 * e if int(S.kind) != 1 else 0.0))
	_wash(c, _cam(F_BACK, Vector2(W * 0.82, H * 0.55)), 760.0, Color("#d9534a"), 0.07 + 0.05 * (1.0 - br) + (0.08 * e if int(S.kind) != 0 else 0.0))


## over the paintings: the light from above, the beams, the camera flashes, the impact wash, the haze, the dust, the floor line
func _draw_air(c: Control) -> void:
	var tt: float = 0.0 if reduced else t
	if film_on():   # MENUFILM1: over the film only the haze and the dust
		_draw_haze(c, tt)
		return
	var I: float = float(S.I)
	var kp: Vector2 = _cam(F_BACK, Vector2(W / 2.0, -120.0))
	_wash(c, kp + Vector2(0, 500), 900.0, Color(1, 0.925, 0.745), 0.16 + 0.12 * I)
	for b in BEAMS:
		var a: float = b[1] * sin(TAU * tt / b[2] + b[3])
		var o: Vector2 = _cam(F_BACK, Vector2(W * b[0], -60.0))
		var en: Vector2 = o + Vector2(sin(a), cos(a)) * 1400.0
		var nv := Vector2(cos(a), -sin(a))
		var c0 := Color(1, 0.957, 0.863, 0.10)
		var c1 := Color(1, 0.957, 0.863, 0.0)
		c.draw_polygon(PackedVector2Array([o - nv * 18.0, o + nv * 18.0, en + nv * 150.0, en - nv * 150.0]), PackedColorArray([c0, c0, c1, c1]))
	if not reduced:
		for j in flashes.size():
			var fl: Dictionary = flashes[j]
			var cyc: float = floor((tt + fl.off) / fl.per)
			var u: float = tt + fl.off - cyc * fl.per
			if u > 0.09:
				continue
			var fp: Vector2 = _cam(F_BACK, Vector2(W * (0.48 + 0.50 * hsh(j * 31 + cyc)), H * (0.50 + 0.30 * hsh(j * 17 + cyc * 7))))
			var al: float = 1.0 - u / 0.09
			_wash(c, fp, 34.0, Color.WHITE, 0.28 * al)
			c.draw_rect(Rect2(fp.x - 2.5, fp.y - 2.5, 5, 5), Color(1, 1, 1, 0.9 * al))
	if I > 0.0:
		_wash(c, _cam(1.0, Vector2(float(S.hit_x), H * 0.38)), 900.0, Color.WHITE, (0.30 if int(S.kind) == 2 else 0.20) * I)
	_draw_haze(c, tt)
	c.draw_rect(Rect2(0, _cam(F_BACK, Vector2(0, H * 0.78)).y, W, 2), Color(0.91, 0.93, 0.96, 0.05))


## the haze rolling across and the dust in the light (over the painting or the film)
func _draw_haze(c: Control, tt: float) -> void:
	var zs: float = _cs(F_AIR)
	for b in haze:
		var r: float = b.r
		var hp: Vector2 = _cam(F_AIR, Vector2(fmod(b.x + tt * b.v, W + 2.0 * r) - r, b.y + sin(tt / 7.0 + r) * 30.0))
		_wash(c, hp, r * zs, Color(0.667, 0.725, 0.824), b.a)
	for d in dust:
		var y0: float = fmod(d.y - tt * d.v + H * 10.0, H)
		var x0: float = d.x + sin(tt / 2.6 + d.p) * 14.0
		var dp: Vector2 = _cam(F_AIR, Vector2(x0, y0))
		var inl: float = maxf(0.0, 1.0 - absf(x0 - W / 2.0) / 520.0) * maxf(0.0, 1.0 - y0 / 900.0)
		c.draw_rect(Rect2(dp.x, dp.y, d.s, d.s), Color(1, 0.94, 0.82, 0.08 + inl * 0.45))
