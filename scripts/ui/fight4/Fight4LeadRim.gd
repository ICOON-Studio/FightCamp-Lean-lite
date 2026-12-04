extends Control
## HUDC5 (S597, critic 4 item 4; his mark 06 "can the arrows be replaced with like a punch thrown to the direction ? it looks
## cheap effects"): while a man leads, a rim in his corner colour on his BACK edge - a copy of his own picture as a flat colour
## silhouette, RIM px toward his back, drawn BEHIND both men (a child of the ring's fx_layer, under the men). Crisp, no blur,
## no glow (his 4 Dec "stop using this annoying glow"): what shows is a hard coloured edge along his back, nothing over a man.
## Only on the waiting pictures (each man his own layer, Fight4Ring.lb / lr); on a pair picture (an exchange playing) it hides.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const RIM := 6.0           # ring px toward his back
const ALPHA := 0.9

var ring: Control
var k := -1                # who leads (0 you, 1 him), -1 none (the corner, the end)
var pic: TextureRect
var shows := 0             # tests: frames the rim was drawn
static var _shader: Shader = null


func _init(r: Control) -> void:
	ring = r
	name = "LeadRim"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	pic = TextureRect.new()
	pic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	pic.stretch_mode = TextureRect.STRETCH_SCALE
	pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var m := ShaderMaterial.new()
	m.shader = _sil()
	pic.material = m
	add_child(pic)
	visible = false


static func _sil() -> Shader:
	if _shader == null:
		_shader = Shader.new()
		_shader.code = "shader_type canvas_item;\nuniform vec4 rim : source_color = vec4(1.0);\nvoid fragment() {\n\tfloat a = texture(TEXTURE, UV).a;\n\tCOLOR = vec4(rim.rgb, smoothstep(0.35, 0.65, a) * rim.a);\n}\n"
	return _shader


func lead(who: int) -> void:
	k = who
	_sync()


## the leader's own layer, or null (a pair picture, nobody leads, no picture yet)
func source() -> TextureRect:
	if k < 0 or ring == null:
		return null
	var t = ring.get("lb") if k == 0 else ring.get("lr")
	if t is TextureRect and (t as TextureRect).visible and (t as TextureRect).texture != null:
		return t
	return null


func _process(_d: float) -> void:
	_sync()


func _sync() -> void:
	var src := source()
	visible = src != null
	if src == null:
		return
	shows += 1
	pic.texture = src.texture
	pic.flip_h = src.flip_h
	pic.size = src.size
	pic.position = src.position + Vector2(-RIM if k == 0 else RIM, 0.0)
	var c: Color = Kit.ME if k == 0 else Kit.HIM
	(pic.material as ShaderMaterial).set_shader_parameter("rim", Color(c, ALPHA))
