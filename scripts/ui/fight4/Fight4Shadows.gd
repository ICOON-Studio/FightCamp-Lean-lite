extends Control
## THINKLIFE2 (S596): a soft shadow under each boot, on the canvas, for every picture the ring draws (the pair runs, the
## one-man layers, the think loop). The S596 video critic on the waiting men: "feet bolted ... no contact shadows". Before
## this the men had no shadow at all: no oval under the hips in Fight4Ring, in ring_bg.webp or in the pictures' alpha.
## Where each boot meets the canvas comes from the pictures (tools/pics2d_life_feet.py -> Fight4FeetData.gd); a boot that
## rises (a heel lift on the toes, a foot in the air in a step) keeps its shadow where it stood and the shadow shrinks and
## fades. The layer sits under the men (Fight4Ring.build), above the ring and the effects; it never covers a fighter.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Feet := preload("res://scripts/ui/fight4/Fight4FeetData.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

const PIC := 480.0          # the pictures' own size (the table's units)
const ALPHA := 0.62   # 0.42 was lost on the light canvas (first film)
const LIFT_PX := 28.0       # px (picture units) at which a lifted boot's shadow is smallest
const RE := "^(.+)_(\\d+)\\.webp$"

var slots := {}             # "men" | "lb" | "lr" -> [[centre, half width, height, alpha], ...]
var drawn := 0              # tests: boots drawn
var _tex: Texture2D
var _re := RegEx.create_from_string(RE)


func _ready() -> void:
	position = Vector2.ZERO
	var p := get_parent() as Control
	size = p.size if p != null else Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var g := Gradient.new()
	g.set_color(0, Palette.F4_RGBA_100_100_100_100)
	g.set_color(1, Palette.F4_RGBA_100_100_100_0)
	g.add_point(0.55, Palette.F4_RGBA_100_100_100_75)
	var gt := GradientTexture2D.new()
	gt.gradient = g
	gt.fill = GradientTexture2D.FILL_RADIAL
	gt.fill_from = Vector2(0.5, 0.5)
	gt.fill_to = Vector2(1.0, 0.5)
	gt.width = 64
	gt.height = 64
	_tex = gt


## the boots of picture `path` (res://.../fight4/<men|women>/[layers/|life/]<run>_<k>.webp) drawn at pos, size (flipped,
## as Fight4Ring draws every picture). The other slots that cannot show at the same time are cleared.
func put(slot: String, path: String, pos: Vector2, sz: Vector2) -> void:
	if slot == "men":
		slots.erase("lb")
		slots.erase("lr")
	else:
		slots.erase("men")
	slots[slot] = _boots(path, pos, sz)
	queue_redraw()


func clear() -> void:
	slots.clear()
	queue_redraw()


func _boots(path: String, pos: Vector2, sz: Vector2) -> Array:
	var at := path.find("/fight4/")
	if at < 0:
		return []
	var rel := path.substr(at + 8)
	var women := rel.begins_with("women/")
	rel = rel.substr(rel.find("/") + 1)
	var m := _re.search(rel)
	if m == null:
		return []
	var runs: Dictionary = Feet.rows(women)
	var run := m.get_string(1)
	var k := int(m.get_string(2))
	if not runs.has(run) or k >= (runs[run] as Array).size():
		return []
	var s := sz.y / PIC
	var out: Array = []
	for b in str(runs[run][k]).split(";", false):
		var v := b.split(",")
		if v.size() < 4:
			continue
		var lift := clampf(float(v[3]) / LIFT_PX, 0.0, 1.0)
		var hw := float(v[1]) * s * 0.9 * (1.0 - 0.35 * lift)
		var c := Vector2(pos.x + sz.x - float(v[0]) * s, pos.y + float(v[2]) * s)   # flipped: the pictures have blue on the right
		out.append([c, hw, maxf(8.0, hw * 0.42), ALPHA * (1.0 - 0.55 * lift)])
	return out


func _draw() -> void:
	for slot in slots:
		for b in slots[slot]:
			var c: Vector2 = b[0]
			var hw: float = b[1]
			var hh: float = b[2]
			draw_texture_rect(_tex, Rect2(c.x - hw, c.y - hh * 0.3, hw * 2.0, hh), false, Color(Palette.F4_RGBA_0_0_0, float(b[3])))
			drawn += 1
