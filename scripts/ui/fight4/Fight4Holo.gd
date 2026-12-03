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
const FIG_W := 124.0                     # the holo's column on the ring side of the plate
const FIG_Y := 2.0
const FIG_H := 208.0                     # the whole figure; the column shows it head to mid-thigh ...
const CLIP_H := 130.0                    # ... above the chips row (Fight4Hud: y 136), so no chip covers it
const ROW_W := 236.0                     # a number row: the word, the number
const ROW_Y := {"HEAD": 64.0, "BODY": 98.0}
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
	clip.position = Vector2(8.0 if right else PLATE.size.x - 8.0 - FIG_W, 0.0)
	clip.size = Vector2(FIG_W, CLIP_H)
	add_child(clip)
	fig = BodyFigure.new()
	fig.name = "Figure"
	fig.no_plate = true   # the plate behind is the dark side panel already
	fig.blink = true      # a struck part blinks (the live side holo, S405)
	fig.position = Vector2(0.0, FIG_Y)
	fig.custom_minimum_size = Vector2(FIG_W, FIG_H)
	fig.size = Vector2(FIG_W, FIG_H)
	clip.add_child(fig)
	fig.mouse_filter = Control.MOUSE_FILTER_IGNORE   # its own tooltips are built-in ones: the zones below carry the help
	for part in ["HEAD", "BODY"]:
		var row := Control.new()
		row.name = part.capitalize()
		row.size = Vector2(ROW_W, 28)
		row.position = Vector2(clip.position.x + FIG_W + 10.0 if right else clip.position.x - 10.0 - ROW_W, ROW_Y[part])
		row.mouse_filter = Control.MOUSE_FILTER_STOP
		row.set_meta("part", part)
		add_child(row)
		var word := Kit.put(row, part, 14, Kit.DIM, Rect2(0, 0, 56, 28), HORIZONTAL_ALIGNMENT_LEFT)
		var num := Kit.put(row, "", 22, Kit.TXT, Rect2(56, 0, ROW_W - 56, 28), HORIZONTAL_ALIGNMENT_LEFT if right else HORIZONTAL_ALIGNMENT_RIGHT)
		num.clip_text = false
		num.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
		var zone := Control.new()   # the part itself on the holo: the same help as its number
		zone.name = part.capitalize() + "Zone"
		zone.mouse_filter = Control.MOUSE_FILTER_STOP
		zone.set_meta("part", part)
		add_child(zone)
		rows[part] = {"row": row, "word": word, "num": num, "zone": zone, "v": -1.0, "m": 0.0, "hurt": false}


## the holo for this bout's boxers: the women's figure in a women's bout (Fight4Set.women), the men's otherwise
func _figure() -> void:
	var want := "f" if Set.women else "m"
	if want == sex:
		return
	sex = want
	holo_path = BodyHolo.holo_for("", sex)
	fig.set_portrait(BodyHolo.portrait("", sex))
	for part in rows:
		rows[part].v = -1.0   # a new figure: no pulse for the first numbers
	_zones()


## the hover zones over the head and the torso, from the figure's own anchors
func _zones() -> void:
	var hc: Vector2 = fig.centre_of("head")
	var hs := Vector2(FIG_W * 0.3, FIG_H * 0.14)
	(rows.HEAD.zone as Control).position = _origin() + hc - hs * 0.5
	(rows.HEAD.zone as Control).size = hs
	var bc := _body_at() - _origin()
	var bs := Vector2(FIG_W * 0.34, FIG_H * 0.24)
	(rows.BODY.zone as Control).position = _origin() + bc - Vector2(bs.x * 0.5, bs.y * 0.35)
	(rows.BODY.zone as Control).size = bs
	queue_redraw()


## the figure's top left in this plate's coordinates
func _origin() -> Vector2:
	return clip.position + fig.position


func _body_at() -> Vector2:
	return _origin() + (fig.centre_of("left_ribs") + fig.centre_of("right_ribs")) * 0.5


func _head_at() -> Vector2:
	return _origin() + fig.centre_of("head")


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
	queue_redraw()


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


## the thin lines from each number to its part (in the plate, never in the ring)
func _draw() -> void:
	if fig == null or rows.is_empty() or sex == "":
		return
	for part in ["HEAD", "BODY"]:
		var r: Dictionary = rows[part]
		var row: Control = r.row
		var from := Vector2(row.position.x - 4.0 if right else row.position.x + row.size.x + 4.0, row.position.y + row.size.y * 0.5)
		var to := _head_at() if part == "HEAD" else _body_at()
		var elbow := Vector2(lerpf(from.x, to.x, 0.45), from.y)
		var col: Color = Kit.RED if bool(r.hurt) else Kit.DIM
		col.a = 0.85
		draw_polyline(PackedVector2Array([from, elbow, to]), col, LINE_W, true)
