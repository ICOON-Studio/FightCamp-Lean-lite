extends Control
## HOLOHUD1 (S596, owner board Q-S294-367 "Needs changes": "remove the bars and put the holo gfighter and link the numbers to
## head and body"): each side plate of the fight screen shows the boxer's muscle holo (BodyHolo: holo_f in a women's bout,
## holo_m in a men's - never the other) on the ring side of the plate, where the HEAD / BODY bars were. "HEAD 71 / 122" and
## "BODY 65 / 67" stand beside it, each with a thin line to its part. The head and the torso glow by what is left, the
## BodyFigure way (calm when full, warm then red as it drops, the HURT band exactly where the HEAD HURT / BODY HURT chips
## start); a hit tweens the number down and flashes the part. Hover a number or its part: the help the bar had.
## Persistent across refreshes (Fight4Hud rebuilds its plates every line; this keeps the last numbers so it can tween).
##   build(k)   show_numbers(k, head, head_max, body, body_max, hurt, head_tip, body_tip)

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const BodyFigure := preload("res://scripts/ui/BodyFigure.gd")
const BodyHolo := preload("res://scripts/ui/BodyHolo.gd")
const BM := preload("res://scripts/rules/BodyMap.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

const PLATE := Rect2(0, 436, 560, 184)   # the side plate (Fight4Hud._plate), x 1360 for his side
## HOLOHUD2 (S596, the main session on HOLOHUD1's still: "the figure is small"): the column runs the plate's whole height on
## its ring side (the chips keep to the text side, Fight4Hud), so the figure is shown ~1.4x bigger, head to mid-thigh.
const FIG_W := 150.0                     # the holo's column (the figure fits it by its width: arms out)
const COL_X := 8.0                       # its margin from the plate's ring-side edge
const FIG_Y := 4.0
const FIG_H := 262.0                     # the whole figure; the column shows it head to mid-thigh
const CLIP_H := 176.0                    # the column: plate top + 4 to plate bottom - 4
const ROW_W := 236.0                     # a number row: the word, the number
const ROW_H := 26.0
const ROW_Y := {"HEAD": 52.0, "BODY": 78.0}   # under the name, above the chips (Fight4Hud.CHIP_BOTTOM)
## HOLOHUD2 (the hurt head read "only a speck of red on the face"): the hurt part is lit WHOLE - the head box takes skull,
## face and neck, each rib box half the torso (ribs and belly) - in the shader's SPOTS (x, y, rx, ry of the portrait; the
## shader grows each by BodyFigure.SPOT_GROW, so these are given before it). Full colour inside 0.35 of a box, none at its rim.
const LIT := {"head": [0.5, 0.08, 0.118, 0.127], "left_ribs": [0.555, 0.33, 0.145, 0.235], "right_ribs": [0.445, 0.33, 0.145, 0.235]}
const DOT_R := 3.0                       # the dot a line ends on, on its part
const TWEEN_S := 0.35
const PULSE := 1.3
const LINE_W := 1.5

var k := 0
var right := false
var fig: Control = null
var clip: Control = null      # the column the figure is cut to
var sex := ""                 # "f" / "m": the holo on show
var holo_path := ""           # tests: which figure is drawn
var rows := {}                # "HEAD" / "BODY" -> {row, word, num, zone, v, m}
var updates := 0              # tests: numbers shown
var parts := {}               # "HEAD" / "BODY" -> the part's box in this plate (the baked anchors: head; both rib sides)
var lines := {}               # "HEAD" / "BODY" -> [from, to] as drawn (tests)
var ink: Control = null       # the lines, drawn OVER the figure (HOLOHUD1 drew them under it: they vanished in the body)
var pulses := 0               # tests: a part that took damage pulsed


func build(side: int) -> void:
	k = side
	right = side == 1
	name = "Holo%d" % side
	position = Vector2(1360.0 if right else 0.0, PLATE.position.y)
	size = PLATE.size
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip = Control.new()
	clip.name = "Column"
	clip.clip_contents = true
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip.position = Vector2(COL_X if right else PLATE.size.x - COL_X - FIG_W, FIG_Y)
	clip.size = Vector2(FIG_W, CLIP_H)
	add_child(clip)
	fig = HoloFig.new()
	fig.name = "Figure"
	fig.no_plate = true   # the plate behind is the dark side panel already
	fig.blink = true      # a struck part blinks (the live side holo, S405)
	fig.position = Vector2.ZERO
	fig.custom_minimum_size = Vector2(FIG_W, FIG_H)
	fig.size = Vector2(FIG_W, FIG_H)
	clip.add_child(fig)
	fig.mouse_filter = Control.MOUSE_FILTER_IGNORE   # its own tooltips are built-in ones: the zones below carry the help
	for part in ["HEAD", "BODY"]:
		var row := Control.new()
		row.name = part.capitalize()
		row.size = Vector2(ROW_W, ROW_H)
		row.position = Vector2(clip.position.x + FIG_W + 10.0 if right else clip.position.x - 10.0 - ROW_W, ROW_Y[part])
		row.mouse_filter = Control.MOUSE_FILTER_STOP
		row.set_meta("part", part)
		add_child(row)
		var word := Kit.put(row, part, 14, Kit.DIM, Rect2(0, 0, 56, ROW_H), HORIZONTAL_ALIGNMENT_LEFT)
		var num := Kit.put(row, "", 22, Kit.TXT, Rect2(56, 0, ROW_W - 56, ROW_H), HORIZONTAL_ALIGNMENT_LEFT if right else HORIZONTAL_ALIGNMENT_RIGHT)
		num.clip_text = false
		num.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
		var zone := Control.new()   # the part itself on the holo: the same help as its number
		zone.name = part.capitalize() + "Zone"
		zone.mouse_filter = Control.MOUSE_FILTER_STOP
		zone.set_meta("part", part)
		add_child(zone)
		rows[part] = {"row": row, "word": word, "num": num, "zone": zone, "v": -1.0, "m": 0.0, "hurt": false}
	ink = Control.new()
	ink.name = "Lines"
	ink.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ink.size = PLATE.size
	add_child(ink)   # after the column: over the figure
	ink.draw.connect(_draw_lines)


## the holo for this bout's boxers: the women's figure in a women's bout (Fight4Set.women), the men's otherwise
func _figure() -> void:
	var want := "f" if Set.women else "m"
	if want == sex:
		return
	sex = want
	holo_path = BodyHolo.holo_for("", sex)
	var p: Dictionary = BodyHolo.portrait("", sex)
	var a: Dictionary = (p.get("anchors", {}) as Dictionary).duplicate(true)
	var baked := a.duplicate(true)
	for place in LIT:   # the lit boxes (the shader's spots) - the baked ones stay for the part boxes below
		a[place] = LIT[place]
	p.anchors = a
	fig.set_portrait(p)
	_part_boxes(baked)
	for part in rows:
		rows[part].v = -1.0   # a new figure: no pulse for the first numbers


## the part boxes in this plate (from the baked anchors on the drawn portrait): the head; the torso = both rib sides, down
## to the belly. Hover zones = these boxes; each line ends at its box's centre (tests: lines_on_part).
func _part_boxes(baked: Dictionary) -> void:
	var tex: Texture2D = fig.get("_tex")
	var ts := Vector2(tex.get_size()) if tex != null else Vector2(FIG_W, FIG_H)
	var sc := minf(FIG_W / ts.x, FIG_H / ts.y)
	var pr := Rect2(_origin() + (Vector2(FIG_W, FIG_H) - ts * sc) * 0.5, ts * sc)
	var box := func(place: String, grow: Vector2) -> Rect2:
		var q: Array = baked.get(place, [0.5, 0.1, 0.05, 0.05])
		var c := pr.position + Vector2(float(q[0]), float(q[1])) * pr.size
		var r := Vector2(float(q[2]), float(q[3])) * pr.size * grow
		return Rect2(c - r, r * 2.0)
	parts.HEAD = box.call("head", Vector2.ONE)
	var l: Rect2 = box.call("left_ribs", Vector2(1.0, 1.6))
	parts.BODY = l.merge(box.call("right_ribs", Vector2(1.0, 1.6)))
	for part in parts:
		(rows[part].zone as Control).position = (parts[part] as Rect2).position
		(rows[part].zone as Control).size = (parts[part] as Rect2).size
	ink.queue_redraw()


## the figure's top left in this plate's coordinates
func _origin() -> Vector2:
	return clip.position + fig.position


func _body_at() -> Vector2:
	return (parts.BODY as Rect2).get_center() if parts.has("BODY") else _origin()


func _head_at() -> Vector2:
	return (parts.HEAD as Rect2).get_center() if parts.has("HEAD") else _origin()


## the numbers as shown (Fight4Hud: the bars as they were at the line being shown). A part that dropped tweens and flashes.
func show_numbers(head, head_max, body, body_max, hurt: float, head_tip: String, body_tip: String) -> void:
	_figure()
	updates += 1
	_part("HEAD", float(head), float(head_max), hurt, head_tip, head)
	_part("BODY", float(body), float(body_max), hurt, body_tip, body)
	var hv := glow(float(head), float(head_max), hurt)
	var bv := glow(float(body), float(body_max), hurt)
	fig.set_values({"head": hv, "left_eye": hv, "right_eye": hv, "nose": hv, "left_ribs": bv, "right_ribs": bv})
	fig.set_track({"core": 100.0 * (1.0 - clampf(maxf(0.0, float(body)) / maxf(1.0, float(body_max)), 0.0, 1.0))})
	ink.queue_redraw()


## what is left -> the BodyFigure 0..100 place value: the HURT band (BodyMap.HURT) starts where the rules' hurt line is
static func glow(v: float, m: float, hurt: float) -> float:
	var p := clampf(maxf(0.0, v) / maxf(1.0, m), 0.0, 1.0)
	if p >= hurt:
		return BM.HURT + 0.5 + (100.0 - BM.HURT - 0.5) * (p - hurt) / maxf(0.001, 1.0 - hurt)
	return BM.HURT * p / maxf(0.001, hurt)


static func words(v, m) -> String:
	return "%s / %s" % [D.num(maxf(0, v) if typeof(v) == TYPE_FLOAT else maxi(0, v)), D.num(m)]


func _part(part: String, v: float, m: float, hurt: float, tip: String, raw) -> void:
	var r: Dictionary = rows[part]
	var num: Label = r.num
	var was: float = r.v
	var low := v <= m * hurt
	num.add_theme_color_override("font_color", Kit.RED if low else Kit.TXT)
	(r.word as Label).add_theme_color_override("font_color", Kit.RED if low else Kit.DIM)
	var final := words(raw, m)
	num.set_meta("target", final)
	r.hurt = low
	if not r.has("tip") or str(r.tip) != tip:
		r.tip = tip
		Kit.help(r.row, tip, "up", self)
		Kit.help(r.zone, tip, "up", self)
	r.m = m
	r.v = v
	if was < 0.0 or v >= was or not is_inside_tree():
		num.text = final
		return
	# damage: the number runs down, the part flashes, the number swells once
	pulses += 1
	for p in (["head"] if part == "HEAD" else ["left_ribs", "right_ribs"]):
		fig.hit(p, "")
	var tw := num.create_tween()
	tw.tween_method(func(x: float): num.text = "%s / %s" % [D.num(int(round(maxf(0.0, x)))), D.num(m)], was, maxf(0.0, v), TWEEN_S)
	tw.tween_callback(func(): num.text = str(num.get_meta("target", final)))
	num.pivot_offset = Vector2(num.size.x if not right else 0.0, num.size.y * 0.5)
	var sw := num.create_tween()
	sw.tween_property(num, "scale", Vector2(PULSE, PULSE), 0.1)
	sw.tween_property(num, "scale", Vector2.ONE, 0.25)


## the thin lines from each number to its part (in the plate, never in the ring), OVER the figure, each ending on a dot on
## its part: the head's centre, the torso's (ribs / belly)
func _draw_lines() -> void:
	if fig == null or rows.is_empty() or sex == "" or parts.is_empty():
		return
	for part in ["HEAD", "BODY"]:
		var r: Dictionary = rows[part]
		var pts := line_of(part)
		var to: Vector2 = pts[2]
		var col: Color = Kit.RED if bool(r.hurt) else Kit.TXT
		var under := Color(Kit.BG, 0.8)
		ink.draw_polyline(pts, under, LINE_W + 2.0, true)   # a dark edge so the line reads over the lit figure
		ink.draw_polyline(pts, col, LINE_W, true)
		ink.draw_circle(to, DOT_R + 1.0, under)
		ink.draw_circle(to, DOT_R, col)


## a number's line in this plate: its row's inner edge, an elbow level with the row, the part's centre (tests read it)
func line_of(part: String) -> PackedVector2Array:
	var row: Control = rows[part].row
	var from := Vector2(row.position.x - 4.0 if right else row.position.x + row.size.x + 4.0, row.position.y + row.size.y * 0.5)
	var to := _head_at() if part == "HEAD" else _body_at()
	var box: Rect2 = parts.get(part, Rect2(to, Vector2.ZERO))
	var edge := box.position.x + box.size.x if right else box.position.x
	var pts := PackedVector2Array([from, Vector2(lerpf(from.x, edge, 0.5), from.y), to])
	lines[part] = pts
	return pts


## HOLOHUD2: the side holo's figure - a part under the rules' hurt line is lit whole by its band (amber hurt, red worse),
## not a faint spot; a hit still flashes it. Fine = the holo's own blue.
class HoloFig extends "res://scripts/ui/BodyFigure.gd":
	const K := preload("res://scripts/ui/fight4/Fight4Kit.gd")
	const LIT_A := 0.92

	func spot_colour(group: Array) -> Color:
		var worst := 100.0
		var fl := 0.0
		for p in group:
			worst = minf(worst, float(_values.get(p, 100.0)))
			fl = maxf(fl, _flash_now(str(p)))
		var b: String = BM.band(worst)
		var hit := Color(K.RED, LIT_A)
		if b == "fine":
			return Color(hit, LIT_A * 0.8 * fl)
		var col := Color(K.ORG if b == "hurt" else K.RED, LIT_A)
		return col.lerp(Color(K.TXT, LIT_A), 0.5 * fl)
