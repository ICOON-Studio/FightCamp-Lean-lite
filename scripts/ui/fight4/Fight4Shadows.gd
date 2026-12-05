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

const PIC := 480.0          # the table's units: every picture is read at 480 high (GROUND1: the 1024 re-renders too)
const ALPHA := 0.62   # 0.42 was lost on the light canvas (first film)
const LIFT_PX := 28.0       # px (picture units) at which a lifted boot's shadow is smallest
## GROUND1 (S601, owner: "i see fighters shadow form their feet they are still look like they float"): the measured gap
## between a sole and its shadow was up to 103 px, the centre 44 px off - the table had kept the rows of the old 480 renders
## after the runs were re-rendered at 1024 (regenerated, all in 480 units). The shape is now a tight contact shadow, the same
## numbers as tools/pics2d_life_feet.py shadow() and the web page's proto/twohands/f4_shadows.js (tests/fight4_ground_test.gd
## holds them equal): half width SH_W x the boot, height SH_H x the half width, SH_UP of it above the sole line (under the boot).
const SH_W := 0.62
const SH_H := 0.32
const SH_MIN := 3.0
const SH_UP := 0.5
## GROUND1 item 4 (owner S562: "do not put text or anything near the fighters"): NOTHING OVER THE BOOTS. The lowest sole or shadow
## any picture puts on the 1920 x 1080 stage is y 870 (tests/fight4_ground_test.gd prints the bounds); the HUD starts at FLOOR.
## The hand moves, never the men: ground_hud() draws the hand area 0.817 x from FLOOR (its column tags on the line, the cards
## ending at 1078) and puts its caption and card legend in the empty right corner above it (x 1300-1894) - as the web page.
const FLOOR := 872.0
const HAND_SCALE := 0.817     # (1078 - FLOOR) / the hand's 252 px from its column tags (26) to its cards' foot (278)
## GROUND1 item 3: each man's own soft core shadow under his planted boots (kept after the trial on two stills: the boot shadows
## alone still read as floating in guard) - the numbers of proto/twohands/f4_shadows.js coresOf()
const CORE_PAD := 14.0
const CORE_H := 0.16
const CORE_UP := 0.7
const CORE_A := 0.28
const CORE_SPLIT := 90.0
const CORNER := Rect2(1300, 788, 594, 80)   # right of the think loop's boots (x 531-1285): the hand's words show only then
const RE := "^(.+)_(\\d+)\\.webp$"

var slots := {}             # "men" | "lb" | "lr" -> [[centre, half width, height, alpha, boot width, lift], ...]
var cores := {}             # GROUND1: the same slots -> [Rect2 of each man's core shadow, ...] (drawn first, under the boots')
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
		cores.erase("lb")
		cores.erase("lr")
	else:
		slots.erase("men")
		cores.erase("men")
	slots[slot] = _boots(path, pos, sz)
	cores[slot] = _cores(path, pos, sz, slot != "men")
	queue_redraw()


func clear() -> void:
	slots.clear()
	cores.clear()
	queue_redraw()


## the table row of picture path: [[x, w, g, l], ...] in table units, or [] (the run's frame strings, Fight4FeetData)
func _row(path: String) -> Array:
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
	var out: Array = []
	for b in str(runs[run][k]).split(";", false):
		var v := b.split(",")
		if v.size() >= 4:
			out.append([float(v[0]), float(v[1]), float(v[2]), float(v[3])])
	return out


## each man's core shadow (f4_shadows.js coresOf): his planted boots, split at the widest gap in a two-man picture
func _cores(path: String, pos: Vector2, sz: Vector2, one: bool) -> Array:
	var p: Array = _row(path).filter(func(b): return b[3] <= 0.0)
	if p.size() < 2:
		return []
	p.sort_custom(func(a, b): return a[0] < b[0])
	var cut := -1
	var gmax := 0.0
	for i in range(1, p.size()):
		if p[i][0] - p[i - 1][0] > gmax:
			gmax = p[i][0] - p[i - 1][0]
			cut = i
	var men: Array = [p] if one or (gmax < CORE_SPLIT and p.size() < 3) else [p.slice(0, cut), p.slice(cut)]
	var s := sz.y / PIC
	var out: Array = []
	for m in men:
		var x0 := INF
		var x1 := -INF
		var g := 0.0
		for b in m:
			x0 = minf(x0, b[0] - b[1] * 0.5)
			x1 = maxf(x1, b[0] + b[1] * 0.5)
			g = maxf(g, b[2])
		x0 -= CORE_PAD
		x1 += CORE_PAD
		var hh := (x1 - x0) * 0.5 * CORE_H
		# flipped as the pictures are drawn (blue on the right in the picture)
		out.append(Rect2(pos.x + sz.x - x1 * s, pos.y + (g - hh * CORE_UP) * s, (x1 - x0) * s, hh * s))
	return out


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
		var hw := float(v[1]) * s * SH_W * (1.0 - 0.35 * lift)
		var c := Vector2(pos.x + sz.x - float(v[0]) * s, pos.y + float(v[2]) * s)   # flipped: the pictures have blue on the right
		out.append([c, hw, maxf(SH_MIN * s, hw * SH_H), ALPHA * (1.0 - 0.55 * lift), float(v[1]) * s, lift])
	return out


func _draw() -> void:
	for slot in cores:
		for r in cores[slot]:
			draw_texture_rect(_tex, r, false, Color(Palette.F4_RGBA_0_0_0, CORE_A))
	for slot in slots:
		for b in slots[slot]:
			var c: Vector2 = b[0]
			var hw: float = b[1]
			var hh: float = b[2]
			draw_texture_rect(_tex, rect_of(b), false, Color(Palette.F4_RGBA_0_0_0, float(b[3])))
			drawn += 1


## GROUND1: the hand area (Fight4Screen.hand, Kit.HAND_R) below the boots; its top row (the caption, the legend, an answer's
## words: anything above its column tags) is laid right-aligned in CORNER each time the hand is rebuilt
static func ground_hud(hand: Control) -> void:
	hand.scale = Vector2(HAND_SCALE, HAND_SCALE)
	hand.position.y = FLOOR - 26.0 * HAND_SCALE
	hand.child_entered_tree.connect(func(_c: Node) -> void: _corner.call_deferred(hand))


static func _corner(hand: Control) -> void:
	if not is_instance_valid(hand):
		return
	var s := hand.scale.x
	var y := CORNER.position.y
	var top: Array = []
	for c in hand.get_children():
		# the exchange's panel (Fight4Bottom._big_area, "Big") is placed 40 px after the tiles, which are NOT in the hand: keep its
		# left edge where it stood on the screen (only its size follows the hand), else it slides onto the last tile
		if c is Control and c.name == "Big" and not c.has_meta("grounded"):
			(c as Control).position.x /= s
			c.set_meta("grounded", 1)
			continue
		if c is Control and (c as Control).visible and (c as Control).position.y < 20.0 and not c.has_meta("grounded"):
			top.append(c)
	for c in top:
		if c is Label and (c as Label).size.x * s > CORNER.size.x:   # an answer's question: wrapped to the corner's width
			(c as Label).autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
			(c as Label).horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
			(c as Label).size = Vector2(CORNER.size.x / s, 0.0)
			(c as Label).reset_size()
			(c as Label).size.x = CORNER.size.x / s
		var w: float = (c as Control).size.x * s
		(c as Control).position = Vector2(CORNER.end.x - w - hand.position.x, y - hand.position.y) / s
		c.set_meta("grounded", 1)
		y += (c as Control).size.y * s + 4.0


## GROUND1: the shadow of one boot (an entry of slots[...]) in ring px
static func rect_of(b: Array) -> Rect2:
	var c: Vector2 = b[0]
	return Rect2(c.x - float(b[1]), c.y - float(b[2]) * SH_UP, float(b[1]) * 2.0, float(b[2]))


## GROUND1 (tests): every boot drawn now - [boot centre and sole (ring px), boot width, lift, its shadow's rect]
func boots_now() -> Array:
	var out: Array = []
	for slot in slots:
		for b in slots[slot]:
			out.append({"at": b[0], "w": b[4], "lift": b[5], "rect": rect_of(b), "slot": slot})
	return out
