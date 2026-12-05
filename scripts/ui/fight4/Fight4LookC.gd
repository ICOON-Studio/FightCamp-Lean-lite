extends RefCounted
## HUDC1 (S597, his pick Q-S294-373 "C bold arcade"): the ring of look C - the ring picture fills the whole 1920x1080 stage and
## the men are drawn Kit.RING_SCALE x (about half the screen high), as the web page (proto/twohands/fight4.html v0.597) and the
## C mock frames (ops/previews/s596_hudfx/mock/C_arcade_*.png). Fight4Ring is unchanged: it is built at RING_H in its own
## 1920-wide coordinates and scaled as one piece inside a clipping view, so every picture, layer, slide and effect lands as
## before (effects stay BEHIND the men - S596). A dark gradient rises behind the hand so the cards read over the canvas.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

## the ring's own height: the stage's 1080 (+ the lift) in the ring's unscaled pixels
const RING_H := (1080.0 - Kit.RING_Y) / Kit.RING_SCALE


## after Fight4Ring.build: its own ring picture (its first child) is hidden - the stage-size one in the view shows instead
static func own_bg(ring: Control) -> void:
	if ring.get_child_count() and ring.get_child(0) is Control:
		(ring.get_child(0) as Control).visible = false


## the clipping view and its scaler on the stage; the ring goes into the returned scaler
static func ring_view(stage: Control) -> Control:
	var view := Control.new()
	view.name = "RingView"
	view.clip_contents = true
	view.size = Vector2(1920, 1080)
	view.mouse_filter = Control.MOUSE_FILTER_IGNORE
	stage.add_child(view)
	# the ring picture itself is NOT scaled with the men: it covers the stage as the mock and the web page draw it (corner
	# posts in view); own_bg() hides the ring's own copy once it is built
	var bg := TextureRect.new()
	bg.name = "RingBg"
	bg.texture = load("res://assets/fight4/ring_bg.webp")
	bg.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bg.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	bg.size = Vector2(1920, 1080)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	view.add_child(bg)
	var sc := Control.new()
	sc.name = "RingScale"
	sc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	sc.size = Vector2(1920, RING_H)
	sc.scale = Vector2(Kit.RING_SCALE, Kit.RING_SCALE)
	sc.position = Vector2(960.0 - 960.0 * Kit.RING_SCALE, Kit.RING_Y)
	view.add_child(sc)
	var g := Gradient.new()   # the foot of the screen darkens under the hand (look C)
	g.offsets = PackedFloat32Array([0.0, 0.45, 1.0])
	g.colors = PackedColorArray([Palette.F4_RGBA_2_3_5_0, Palette.F4_RGBA_2_3_5_72, Palette.F4_RGBA_2_3_5_94])
	var t := GradientTexture2D.new()
	t.gradient = g
	t.width = 4
	t.height = 128
	t.fill_from = Vector2(0.5, 0.0)
	t.fill_to = Vector2(0.5, 1.0)
	var foot := TextureRect.new()
	foot.name = "Foot"
	foot.texture = t
	foot.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	foot.stretch_mode = TextureRect.STRETCH_SCALE
	foot.position = Vector2(0, preload("res://scripts/ui/fight4/Fight4Shadows.gd").FLOOR)   # GROUND1: below the boots (was 760: over them)
	foot.size = Vector2(1920, 1080.0 - foot.position.y)
	foot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	stage.add_child(foot)
	var top := TextureRect.new()   # and a little at the top, under the plates
	var g2 := Gradient.new()
	g2.offsets = PackedFloat32Array([0.0, 1.0])
	g2.colors = PackedColorArray([Palette.F4_RGBA_2_3_5_55, Palette.F4_RGBA_2_3_5_0])
	var t2 := GradientTexture2D.new()
	t2.gradient = g2
	t2.width = 4
	t2.height = 64
	t2.fill_from = Vector2(0.5, 0.0)
	t2.fill_to = Vector2(0.5, 1.0)
	top.name = "Head"
	top.texture = t2
	top.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	top.stretch_mode = TextureRect.STRETCH_SCALE
	top.size = Vector2(1920, 200)
	top.mouse_filter = Control.MOUSE_FILTER_IGNORE
	stage.add_child(top)
	return sc
