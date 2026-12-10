extends Control
## GROUND3D1 / GROUNDLADDER1 step 1 (owner Q-454 "Yes, ladder + words"; his picture docs/mockups/s611/ground_ladder.png): on the
## ground a slim strip at the bottom of the fight band shows the top man's road GUARD -> HALF GUARD -> SIDE CONTROL -> MOUNT ->
## BACK, the place the fight is in lit, on each arrow the name of the move that climbs it, the finishes as small red tags under
## their place. Read from the content (MDGround.ladder: each card's source / destination positions) - display only, no rule
## and no information the cards do not already show (the STRIKE / PASS / SUBMIT word is step 2, measured first).
##   setup(host) / show_state(snap, human)

const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const UI := preload("res://scripts/ui/UI.gd")

const BAND := Vector2(1920, 640)
const H := 66.0            # the strip's height
const BOTTOM_PAD := 8.0    # from the band's bottom edge
const BOX := Vector2(160, 36)
const GAP_W := 132.0       # an arrow and its move name between two places
const GOLD := Color(1.0, 0.82, 0.2)
const DIM := Color(0.62, 0.66, 0.74)
const RED := Color(0.93, 0.36, 0.33)
const BG := Color(0.03, 0.05, 0.09, 0.78)
const LEFT := 250.0        # the strip starts here (the LOG line sits left of it)

var road: Dictionary = {}
var lit := -1
var pos := ""
var who := ""              # "YOU ON TOP" / "HE IS ON TOP"
var _font: Font


func _init() -> void:
	name = "GroundLadder"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	position = Vector2(0, BAND.y - H - BOTTOM_PAD)
	size = Vector2(BAND.x, H)
	visible = false


func setup(host) -> void:
	_font = UI.font("semi")
	var C = host.get("C") if host is Object else null
	var cards = C.get("cards", {}) if typeof(C) == TYPE_DICTIONARY else {}
	road = MDGround.ladder(cards) if (typeof(cards) == TYPE_DICTIONARY or typeof(cards) == TYPE_ARRAY) and not cards.is_empty() else {}


func show_state(s: Dictionary, human: int) -> void:
	var g = s.get("ground")
	var on: bool = g != null and not road.is_empty()
	visible = on
	if not on:
		return
	pos = str(g.pos)
	lit = MDGround.place_of(pos)
	who = "YOU ON TOP" if int(g.top) == human else "HE IS ON TOP"
	queue_redraw()


## the places' boxes, left to right (the strip is centred on the band)
func boxes() -> Array:
	var n: int = (road.get("places", []) as Array).size()
	var w: float = n * BOX.x + (n - 1) * GAP_W
	var x0: float = LEFT + 200.0   # right of the fight log's line at the band's bottom left
	var out: Array = []
	for i in n:
		out.append(Rect2(Vector2(x0 + i * (BOX.x + GAP_W), 6.0), BOX))
	return out


func _draw() -> void:
	if road.is_empty():
		return
	var bx := boxes()
	var x_left: float = (bx[0] as Rect2).position.x - 200.0
	draw_rect(Rect2(Vector2(x_left - 14.0, 0), Vector2((bx.back() as Rect2).end.x - x_left + 28.0, H)), BG)
	draw_string(_font, Vector2(x_left, 30), who, HORIZONTAL_ALIGNMENT_LEFT, 190, 17, GOLD)
	draw_string(_font, Vector2(x_left, 52), "THE ROAD ON TOP", HORIZONTAL_ALIGNMENT_LEFT, 190, 13, DIM)
	var places: Array = road.places
	for i in places.size():
		var r: Rect2 = bx[i]
		var on := i == lit
		draw_rect(r, Color(0.16, 0.13, 0.04, 0.95) if on else Color(0.07, 0.09, 0.14, 0.9))
		draw_rect(r, GOLD if on else Color(0.3, 0.34, 0.42), false, 2.0 if on else 1.0)
		var word: String = str(places[i].word)
		if on and pos == "CLOSED_GUARD":
			word = "CLOSED GUARD"
		draw_string(_font, r.position + Vector2(0, 25), word, HORIZONTAL_ALIGNMENT_CENTER, r.size.x, 18, Color.WHITE if on else DIM)
		var tags: PackedStringArray = []
		for f in road.get("finishes", []):
			if str(f.pos) == str(places[i].pos) or (i == 0 and str(f.pos) == "CLOSED_GUARD"):
				tags.append(str(f.name).to_upper().replace(" CHOKE", "") + ("" if str(f.side) == "TOP" else " (BOTTOM)"))
		if not tags.is_empty():
			draw_string(_font, Vector2(r.position.x - 70, r.end.y + 18), "  ".join(tags), HORIZONTAL_ALIGNMENT_CENTER, r.size.x + 140, 12, RED)
	for a in road.get("arrows", []):
		var i: int = (road.places as Array).map(func(p): return p.pos).find(str(a.from))
		if i < 0 or i + 1 >= bx.size():
			continue
		var x0: float = (bx[i] as Rect2).end.x + 8.0
		var x1: float = (bx[i + 1] as Rect2).position.x - 8.0
		var y: float = (bx[i] as Rect2).get_center().y + 6.0
		var next := i == lit
		var col := GOLD if next else DIM
		draw_line(Vector2(x0, y), Vector2(x1, y), col, 2.0, true)
		draw_colored_polygon(PackedVector2Array([Vector2(x1, y), Vector2(x1 - 9, y - 5), Vector2(x1 - 9, y + 5)]), col)
		draw_string(_font, Vector2(x0, y - 8), str(a.name), HORIZONTAL_ALIGNMENT_CENTER, x1 - x0, 14, col)
