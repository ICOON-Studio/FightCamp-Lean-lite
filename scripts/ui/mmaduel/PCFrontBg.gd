extends Control
## MMAPORT4 (S607): the living background behind the intro and the menus (web/menubg.mjs). The two fighters' paintings face off from
## their corners (blue left, red right) through pc_paint.gdshader (greyed, tinted to the corner, faded at both sides), drifting slowly
## and leaning with the mouse; arena haze rolls across; dust hangs in the light from above; film grain and a vignette on top
## (pc_grain.gdshader). blur 0..1 blurs it all (the settings / what's new screens) through pc_blur.gdshader. No glow: light is a soft
## wash. Reduced motion: one still frame.

const W := 1920.0
const H := 1080.0
const PAINT := preload("res://assets/ui/mmaduel/pc_paint.gdshader")
const BLUR := preload("res://assets/ui/mmaduel/pc_blur.gdshader")
const GRAIN := preload("res://assets/ui/mmaduel/pc_grain.gdshader")

var reduced := false
var running := false
var t := 0.0
var pics: Array = [null, null]       # TextureRect per corner
var ease_m := Vector2.ZERO
var haze: Array = []
var dust: Array = []
var _haze_tex: Texture2D
var _cone_tex: Texture2D
var _blur: ColorRect
var _grain: ColorRect
var _blur_v := 0.0
var _fx: Control


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(W, H)
	clip_contents = true
	for i in 12:
		haze.append({"x": float((i * 211) % 1920), "y": 300.0 + float((i * 397) % 700), "r": 260.0 + float((i * 73) % 220), "v": 6.0 + float(i % 5) * 3.0, "a": 0.025 + float(i % 3) * 0.012})
	for i in 150:
		dust.append({"x": 560.0 + float((i * 137) % 800), "y": float((i * 229) % 1080), "s": 0.6 + float((i * 7) % 10) / 6.0, "v": 4.0 + float(i % 7) * 2.2, "p": fmod(i * 0.37, 6.28)})
	_haze_tex = _radial(Color(0.667, 0.725, 0.824, 1), Color(0.667, 0.725, 0.824, 0))
	_cone_tex = _radial(Color(1, 0.925, 0.745, 0.16), Color(1, 0.925, 0.745, 0))
	for side in [0, 1]:
		var r := TextureRect.new()
		r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		r.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		r.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var m := ShaderMaterial.new()
		m.shader = PAINT
		m.set_shader_parameter("tint", Color("#c2554d") if side else Color("#4f7fcf"))
		m.set_shader_parameter("x0", W * 0.5 if side else W * 0.3)
		m.set_shader_parameter("half_w", W * 0.5 if side else W * 0.46)
		m.set_shader_parameter("stops", Vector4(0.0, 0.42, 0.85, 1.0) if side else Vector4(0.0, 0.22, 0.58, 1.0))
		r.material = m
		add_child(r)
		pics[side] = r
	_fx = preload("res://scripts/ui/mmaduel/PCDraw.gd").new()
	_fx.size = Vector2(W, H)
	_fx.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_fx.fn = _draw_air
	add_child(_fx)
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
	_place(0.0)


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


## the two paintings (blue = you, red = him)
func set_fighters(blue: Texture2D, red: Texture2D) -> void:
	pics[0].texture = blue
	pics[1].texture = red
	_place(t)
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
	queue_redraw()


func _process(d: float) -> void:
	t += d
	var mp: Vector2 = get_viewport().get_mouse_position() / Vector2(W, H) - Vector2(0.5, 0.5) if get_viewport() != null else Vector2.ZERO
	ease_m += (mp - ease_m) * 0.04
	_place(t)
	_fx.queue_redraw()


## one painting in its corner: cover-fit into its half, drifted (menubg fighter())
func _place(tt: float) -> void:
	var ms: float = tt * 1000.0
	for side in [0, 1]:
		var r: TextureRect = pics[side]
		if r == null or r.texture == null:
			continue
		var half: float = W * 0.5 if side else W * 0.46
		var x0: float = W - half if side else W * 0.3
		var ts: Vector2 = r.texture.get_size()
		var k: float = maxf(half / ts.x, H / ts.y) * (1.12 + 0.04 * sin(ms / 9000.0 + side * 2))
		var w: float = ts.x * k
		var h: float = ts.y * k
		var px: float = (-1.0 if side else 1.0) * 14.0 * sin(ms / 11000.0 + side) + ease_m.x * (26.0 if side else 18.0)
		var py: float = ease_m.y * 16.0 + 10.0 * cos(ms / 13000.0)
		r.position = Vector2(x0 + (half - w) / 2.0 + px, (H - h) / 2.0 + py)
		r.size = Vector2(w, h)


func _draw() -> void:
	draw_rect(Rect2(0, 0, W, H), Color("#08101c"))


## over the paintings: the light from above, the haze rolling across, the dust in the light, the ring's floor line far away
func _draw_air(c: Control) -> void:
	var ms: float = t * 1000.0
	var tt: float = 0.0 if reduced else t
	c.draw_texture_rect(_cone_tex, Rect2(W / 2 - 900, -120 - 900 + 500, 1800, 1800), false)
	for b in haze:
		var r: float = b.r
		var x: float = fmod(b.x + tt * b.v, W + 2 * r) - r
		var y: float = b.y + sin(ms / 7000.0 + r) * 30.0
		c.draw_texture_rect(_haze_tex, Rect2(x - r, y - r, r * 2, r * 2), false, Color(1, 1, 1, b.a))
	for d in dust:
		var y2: float = fmod(d.y - tt * d.v + H * 10.0, H)
		var x2: float = d.x + sin(ms / 2600.0 + d.p) * 14.0
		var inl: float = maxf(0.0, 1.0 - absf(x2 - W / 2) / 520.0) * maxf(0.0, 1.0 - y2 / 900.0)
		c.draw_rect(Rect2(x2, y2, d.s, d.s), Color(1, 0.94, 0.82, 0.08 + inl * 0.45))
	c.draw_rect(Rect2(0, H * 0.78, W, 2), Color(0.91, 0.93, 0.96, 0.05))
