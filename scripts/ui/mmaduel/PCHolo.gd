extends TextureRect
## MMAPORT4 (S607): OUR holo on the Puncher's Chance screen (web/holo.mjs, MMAART1: the old page's holoFig, the bought ecorche muscle
## figure - never a figure drawn from circles or tubes; no glow). Head, body and legs lit amber at the status mark and red at a quarter
## left (hurt_col), a white flash on the part a fresh hit took; the round card lights by the damage taken (amber 1-3, red 4+); a card
## face lights the zone a strike hits red, the zone an answer covers blue. assets/ui/body/holo_m.png + its part mask, pc_holo.gdshader.

const SH := preload("res://assets/ui/mmaduel/pc_holo.gdshader")
const AMBER := Color("#f0a73a")
const RED := Color("#ff4a3d")
const BLUE := Color("#5b93f0")
const PARTS := {"head": "col_head", "body": "col_body", "legs": "col_legs"}

var _flash_t := 0.0


func _init() -> void:
	texture = load("res://assets/ui/body/holo_m.png")
	expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var m := ShaderMaterial.new()
	m.shader = SH
	m.set_shader_parameter("part_mask", load("res://assets/ui/body/holo_m_mask.png"))
	material = m


## the colour of a part by what is left: red at a quarter left, amber at the status mark, else none (holo.mjs hurtCol)
static func hurt_col(v: float, mx: float, mark: float) -> String:
	if v <= maxf(1.0, floorf(mx / 4.0)):
		return "red"
	return "amber" if v <= mark else ""


## lit: {head|body|legs: "amber" | "red" | "blue" | ""}
func set_lit(lit: Dictionary) -> void:
	var m: ShaderMaterial = material
	for p in PARTS:
		var k: String = str(lit.get(p, ""))
		var c: Color = AMBER if k == "amber" else (RED if k == "red" else (BLUE if k == "blue" else Color(0, 0, 0, 0)))
		m.set_shader_parameter(PARTS[p], c)


## a white flash on the part a fresh hit took (0.35 s)
func flash(part: String) -> void:
	var m: ShaderMaterial = material
	m.set_shader_parameter("white_part", {"head": 0, "body": 1, "legs": 3}.get(part, -1))
	var tw := create_tween()
	tw.tween_interval(0.35)
	tw.tween_callback(func(): m.set_shader_parameter("white_part", -1))
