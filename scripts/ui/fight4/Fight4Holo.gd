extends Control
## HOLOHUD1 (S596, owner board Q-S294-367 "Needs changes": "remove the bars and put the holo gfighter and link the numbers to
## head and body"): each side plate of the fight screen shows the boxer's muscle holo (BodyHolo: holo_f in a women's bout,
## holo_m in a men's - never the other) on the ring side of the plate, where the HEAD / BODY bars were. "HEAD 71 / 122" and
## "BODY 65 / 67" stand beside it, each with a thin line to its part. The head and the torso glow by what is left, the
## BodyFigure way (calm when full, warm then red as it drops, the HURT band exactly where the HEAD HURT / BODY HURT chips
## start); a hit tweens the number down and flashes the part. Hover a number or its part: the help the bar had.
## Persistent across refreshes (Fight4Hud rebuilds its plates every line; this keeps the last numbers so it can tween).
##   build(k)   show_numbers(k, head, head_max, body, body_max, hurt, head_tip, body_tip)
## HUDC1 (S597, look C + his marks ops/Feedback/2026-12-03-01/-02: "move the pointer and line next to the body not inside", "same
## here not in his face"): no pointer lines any more. The holo stands in the plate's OUTER corner, as in the C mock, and each
## number sits ON its part as a badge - the head's a round badge where the head is, the body's a pill on the torso - its rim
## in the part's state (calm cyan, worn amber, red and filled under the rules' hurt line). Nothing points into the figure.
## HUDC2 (S597, fresh critic 1 on marks 01 / 02: "the BODY number is now a ring badge sitting ON the chest", "the HEAD ring
## badge covers the holo figure's whole face"): the two badges stand BESIDE the figure, on the plate's side of it, the head's
## level with the head and the body's level with the chest. Nothing is drawn over the figure but the hurt part's glow.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const BodyFigure := preload("res://scripts/ui/BodyFigure.gd")
const BodyHolo := preload("res://scripts/ui/BodyHolo.gd")
const BM := preload("res://scripts/rules/BodyMap.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

const PLATE := Kit.PLATE_L               # his plate (the opponent's mirrored)
const FIG_W := 100.0                     # the holo's column at the plate's outer edge
const COL_X := 10.0                      # its margin from the outer edge
const FIG_Y := 6.0
const FIG_H := 173.0                     # the whole figure; the column shows it head to the knees
const CLIP_H := 140.0
const HEAD_D := 60.0                     # the head badge (round), beside the head
const BODY_SZ := Vector2(60, 60)         # the body badge (round), beside the chest
const TAG_PX := 11                       # HUDC4: the HEAD / BODY tag over each badge
const BADGE_GAP := 4.0                   # between the figure's column and the badges
const CALM := Palette.F4_HOLO_CALM
const BADGE := Palette.F4_HOLO_BADGE
## HOLOHUD2 (the hurt head read "only a speck of red on the face"): the hurt part is lit WHOLE - the head box takes skull,
## face and neck, each rib box half the torso (ribs and belly) - in the shader's SPOTS (x, y, rx, ry of the portrait; the
## shader grows each by BodyFigure.SPOT_GROW, so these are given before it). Full colour inside 0.35 of a box, none at its rim.
const LIT := {"head": [0.5, 0.08, 0.118, 0.127], "left_ribs": [0.555, 0.33, 0.145, 0.235], "right_ribs": [0.445, 0.33, 0.145, 0.235]}
const TWEEN_S := 0.35
const PULSE := 1.3

var k := 0
var right := false
var fig: Control = null
var clip: Control = null      # the column the figure is cut to
var sex := ""                 # "f" / "m": the holo on show
var holo_path := ""           # tests: which figure is drawn
var rows := {}                # "HEAD" / "BODY" -> {row (the badge), word (its "/ max"), num, zone, v, m}
var updates := 0              # tests: numbers shown
var parts := {}               # "HEAD" / "BODY" -> the part's box in this plate (the baked anchors: head; both rib sides)
var lines := {}               # "HEAD" / "BODY" -> where its number sits (tests: on its part)
var pulses := 0               # tests: a part that took damage pulsed


func build(side: int) -> void:
	k = side
	right = side == 1
	name = "Holo%d" % side
	position = Vector2(1920.0 - PLATE.position.x - PLATE.size.x if right else PLATE.position.x, PLATE.position.y)
	size = PLATE.size
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip = Control.new()
	clip.name = "Column"
	clip.clip_contents = true
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip.position = Vector2(PLATE.size.x - COL_X - FIG_W - PLATE.size.y * Kit.SKEW * 0.5 if right else COL_X + PLATE.size.y * Kit.SKEW * 0.5, FIG_Y)
	clip.size = Vector2(FIG_W, CLIP_H)
	add_child(clip)
	fig = HoloFig.new()
	fig.name = "Figure"
	fig.no_plate = true   # the plate behind is the dark slab already
	fig.blink = true      # a struck part blinks (the live side holo, S405)
	fig.position = Vector2.ZERO
	fig.custom_minimum_size = Vector2(FIG_W, FIG_H)
	fig.size = Vector2(FIG_W, FIG_H)
	clip.add_child(fig)
	fig.mouse_filter = Control.MOUSE_FILTER_IGNORE   # its own tooltips are built-in ones: the zones below carry the help
	# HOLOFIX1 (S597, owner: "fix the holo everywhere"): OUR holo figure is drawn again - HUDC6's flat two-zone body was a brief
	# error (his muscle holo is his ruling since S353)
	for part in ["HEAD", "BODY"]:
		_make_row(part, Vector2(HEAD_D, HEAD_D) if part == "HEAD" else BODY_SZ)


## one badge and its hover zone (HEAD / BODY at build; LEGS in a kickboxing bout, KICKFIGHT2)
func _make_row(part: String, sz: Vector2) -> void:
	var zone := Control.new()   # the part itself on the holo: the same help as its number
	zone.name = part.capitalize() + "Zone"
	zone.mouse_filter = Control.MOUSE_FILTER_STOP
	zone.set_meta("part", part)
	add_child(zone)
	var row := Panel.new()   # the badge ON the part
	row.name = part.capitalize()
	row.size = sz
	row.pivot_offset = Vector2(sz.x * 0.5, 0.0) if part == "HEAD" else sz * 0.5   # the head badge sits at the frame's top edge: it swells downward (IRON1: the swell poked 0.9 px over the top)
	row.mouse_filter = Control.MOUSE_FILTER_STOP
	row.set_meta("part", part)
	add_child(row)
	var num := Kit.put(row, "", 22, Kit.TXT, Rect2(-4, 3, sz.x + 8, sz.y * 0.58), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	num.clip_text = false
	num.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	var word := Kit.put(row, "", 14, Kit.CAP, Rect2(0, sz.y * 0.55, sz.x, sz.y * 0.4), HORIZONTAL_ALIGNMENT_CENTER)   # HUDC3 item 6: badges 60 px (from 54), three digits clear of the rim
	# HUDC4 (critic 3 item 8: "a tiny HEAD over the top ring and BODY over the bottom ring (10-11 px, grey)"; the rings touch, so BODY sits under its
	# ring, over the plate's stripe): under Kit's
	# 14 px floor on purpose - a tag, not a sentence
	var tag := Label.new()
	tag.name = "Tag"
	tag.text = part
	tag.add_theme_font_override("font", Kit.font_of("bold"))
	tag.add_theme_font_size_override("font_size", TAG_PX)
	tag.add_theme_color_override("font_color", Kit.DIM)
	tag.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	tag.position = Vector2(0, -TAG_PX - 2.0) if part == "HEAD" else Vector2(0, sz.y)   # BODY under its ring: the two rings touch
	tag.size = Vector2(sz.x, TAG_PX + 2.0)
	tag.mouse_filter = Control.MOUSE_FILTER_IGNORE
	row.add_child(tag)
	rows[part] = {"row": row, "word": word, "num": num, "zone": zone, "v": -1.0, "m": 0.0, "hurt": false}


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
## to the belly. Hover zones = these boxes; each number's badge sits on its box's centre (tests: numbers_on_part).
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
		var row: Control = rows[part].row
		# HUDC2: beside the figure on the plate's side (his marks 01 / 02), level with its part, inside the slab
		var bx := clip.position.x - BADGE_GAP - row.size.x if right else clip.position.x + FIG_W + BADGE_GAP
		var cy := clampf((parts[part] as Rect2).get_center().y, 6.0 + row.size.y * 0.5, PLATE.size.y - 6.0 - row.size.y * 0.5)
		row.position = Vector2(bx, cy - row.size.y * 0.5)
		lines[part] = row.position + row.size * 0.5
	# the two badges never overlap: the body's goes under the head's when the parts sit close
	var hr: Control = rows.HEAD.row
	var br: Control = rows.BODY.row
	if br.position.y < hr.position.y + hr.size.y + 4.0:
		br.position.y = minf(hr.position.y + hr.size.y + 4.0, PLATE.size.y - 4.0 - br.size.y)
		lines.BODY = br.position + br.size * 0.5
	if kb3:
		_kb3_layout()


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


## KICKFIGHT2 (S597, critics A 5 / B 1 of KICKFIGHT1: "a LEGS ring on both HUDs"): in a kickboxing bout a third badge, LEGS, under
## BODY - the three at KB_D each (the plate is 150 high), the part's name inside the badge in place of "/ max" (the max is on the
## hover), HURT or 1 MORE when one more low kick hurts them. Our holo's own legs mask carries what is gone (set_track "legs");
## nothing is redrawn. A boxing bout never calls it: the two 60 px badges stay as they were.
const KB_D := 44.0
var kb3 := false


func show_legs(v, m, hurt_now: bool, more: bool, tip: String) -> void:
	if not kb3:
		kb3 = true
		_make_row("LEGS", Vector2(KB_D, KB_D))
		for part in ["HEAD", "BODY", "LEGS"]:
			var row: Control = rows[part].row
			row.size = Vector2(KB_D, KB_D)
			row.pivot_offset = row.size * 0.5
			(rows[part].num as Label).add_theme_font_size_override("font_size", 17)
			(rows[part].num as Label).size = Vector2(KB_D + 8, KB_D * 0.56)
			(rows[part].word as Label).position = Vector2(0, KB_D * 0.56)
			(rows[part].word as Label).size = Vector2(KB_D, KB_D * 0.4)
			(rows[part].word as Label).add_theme_font_size_override("font_size", 10)
			row.get_node("Tag").visible = false
		_kb3_layout()
	_part("LEGS", float(v), float(m), 0.5, tip, v)
	var r: Dictionary = rows.LEGS
	r.hurt = hurt_now
	(r.row as Panel).add_theme_stylebox_override("panel", Kit.style(Palette.F4_D8323F if hurt_now else (Palette.F4_5A3A10 if more else BADGE), Palette.F4_WHITE, 3, 2))
	for part in ["HEAD", "BODY", "LEGS"]:
		(rows[part].word as Label).text = part
	(r.word as Label).text = "HURT" if hurt_now else ("1 MORE" if more else "LEGS")
	(r.word as Label).add_theme_color_override("font_color", Palette.F4_WHITE if hurt_now or more else Kit.DIM)
	fig.set_track({"core": float(fig.get("_track").get("core", 0.0)) if fig.get("_track") is Dictionary else 0.0, "legs": 100.0 if hurt_now else 100.0 * (1.0 - clampf(maxf(0.0, float(v)) / maxf(1.0, float(m)), 0.0, 1.0))})


func _kb3_layout() -> void:
	var bx := clip.position.x - BADGE_GAP - KB_D if right else clip.position.x + FIG_W + BADGE_GAP
	var y := 4.0
	for part in ["HEAD", "BODY", "LEGS"]:
		var row: Control = rows[part].row
		row.position = Vector2(bx, y)
		lines[part] = row.position + row.size * 0.5
		y += KB_D + 4.0
	var lz: Control = rows.LEGS.zone
	lz.position = Vector2(clip.position.x, clip.position.y + CLIP_H * 0.62)
	lz.size = Vector2(FIG_W, CLIP_H * 0.38)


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
	var worn := v < m * 0.6
	var row: Panel = r.row
	var st := Kit.style(Palette.F4_D8323F if low else (Palette.F4_5A3A10 if worn else BADGE), Palette.F4_WHITE, 3, 2)   # HUDC6 item 10: flat white-edged boxes, not rings
	row.add_theme_stylebox_override("panel", st)
	(r.word as Label).text = part if kb3 else "/ " + D.num(m)
	(r.word as Label).add_theme_color_override("font_color", Palette.F4_WHITE if low else Kit.DIM)
	var final := words(raw, m)
	num.set_meta("target", final)
	r.hurt = low
	if not r.has("tip") or str(r.tip) != tip:
		r.tip = tip
		Kit.help(r.row, tip, "down", self)
		Kit.help(r.zone, tip, "down", self)
	r.m = m
	r.v = v
	var shown := D.num(maxf(0, raw) if typeof(raw) == TYPE_FLOAT else maxi(0, int(raw)))
	if was < 0.0 or v >= was or not is_inside_tree():
		num.text = shown
		return
	# damage: the number runs down, the part flashes, the badge swells once
	pulses += 1
	for p in (["head"] if part == "HEAD" else ([] if part == "LEGS" else ["left_ribs", "right_ribs"])):
		fig.hit(p, "")
	var tw := num.create_tween()
	tw.tween_method(func(x: float): num.text = D.num(int(round(maxf(0.0, x)))), was, maxf(0.0, v), TWEEN_S)
	tw.tween_callback(func(): num.text = shown)
	var sw := row.create_tween()
	sw.tween_property(row, "scale", Vector2(PULSE, PULSE), 0.1)
	sw.tween_property(row, "scale", Vector2.ONE, 0.25)


## where a number sits in this plate: its badge's centre, BESIDE its part (tests: numbers_beside). No line is drawn
## (his marks: a line ended inside the torso and in the face); the three points are kept for the old callers.
func line_of(part: String) -> PackedVector2Array:
	var c: Vector2 = lines.get(part, (rows[part].row as Control).position + (rows[part].row as Control).size * 0.5)
	return PackedVector2Array([c, c, c])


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

