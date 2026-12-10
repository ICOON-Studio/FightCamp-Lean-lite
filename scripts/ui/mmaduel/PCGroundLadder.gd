extends Control
## GROUND3D1 / GROUNDLADDER1 (owner Q-454 "Yes, ladder + words"; his picture docs/mockups/s611/ground_ladder.png): on the ground a
## slim strip at the bottom of the fight band, right of the LOG line and under the men, shows the top man's road GUARD -> HALF
## GUARD -> SIDE CONTROL -> MOUNT -> BACK: the place the fight is in lit, on each arrow the move that climbs it, the finishes as
## small red words under their place, and the bottom man's ways out of the place he is in. Read from the content
## (MDGround.ladder: each card's source / destination positions; ways_out: the escapes and stand-ups that start there) - display
## only, no rule. GROUNDLADDER1: no plate under the strip (only the five small boxes cover the stage; GROUND3D1's 1556 x 66
## plate was 8% of it), each word on its own small dark chip (S613; outlined before), the ways out added - the web page's proto/mmaduel/web/groundladder.mjs / .css draws
## the same (at the top of its stage: its men stand lower; in the 3D band the men fill the top, so here it stays at the bottom).
##   setup(host) / show_state(snap, human)

const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const UI := preload("res://scripts/ui/UI.gd")
const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")

const BAND := Vector2(1920, 640)
const TOP := 562.0         # the strip's top in the band (under the men; the band is 640 high)
const LEFT := 690.0        # right of the LOG line (PCClean: 24 + 660)
const H := 76.0            # the strip's height (boxes 28, the finishes and the ways out under them)
const WHO_W := 150.0
const BOX := Vector2(122, 28)
const GAP_W := 108.0       # an arrow and its move name between two places
const GOLD := Color(1.0, 0.82, 0.2)
const DIM := Color(0.6, 0.65, 0.72)
const TXT := Color(0.79, 0.83, 0.89)
const RED := Color(1.0, 0.55, 0.52)
const BLUE := Color(0.66, 0.78, 1.0)
const PLATE := Color(0.03, 0.035, 0.055, 0.86)   # behind every word (S613: outlined 12-13 px words were lost on the mat)

var road: Dictionary = {}
var cards: Array = []
var lit := -1
var pos := ""
var top := true            # the human is on top
var who := ""              # "YOU ON TOP" / "HE IS ON TOP"
var _font: Font


func _init() -> void:
	name = "GroundLadder"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	position = Vector2(LEFT, TOP)
	size = Vector2(minf(WHO_W + 5 * BOX.x + 4 * GAP_W + 40.0, BAND.x - LEFT - 8.0), H)
	visible = false


func setup(host) -> void:
	_font = UI.font("semi")
	var C = host.get("C") if host is Object else null
	var cs = C.get("cards", {}) if typeof(C) == TYPE_DICTIONARY else {}
	cards = cs.values() if typeof(cs) == TYPE_DICTIONARY else (cs if typeof(cs) == TYPE_ARRAY else [])
	road = MDGround.ladder(cs) if not cards.is_empty() else {}
	# hover a place: its words (PCText.POS_TIP, the page's words.mjs) in our own hover panel
	var bx := boxes()
	for i in bx.size():
		var hit := Control.new()
		hit.name = "Place%d" % i
		hit.position = (bx[i] as Rect2).position
		hit.size = (bx[i] as Rect2).size
		hit.mouse_filter = Control.MOUSE_FILTER_PASS
		add_child(hit)
		K.tip(hit, place_tip.bind(i), "down")


## a place's hover: its name and its words (the lit closed guard says closed guard)
func place_tip(i: int) -> String:
	var key: String = str(road.places[i].pos) if i != lit or pos == "" else pos
	return K.tip_text({"title": str(TX.POS.get(key, key)).to_upper(), "rows": [], "foot": str(TX.POS_TIP.get(key, ""))})


func show_state(s: Dictionary, human: int) -> void:
	var g = s.get("ground")
	var on: bool = g != null and not road.is_empty()
	visible = on
	if not on:
		return
	pos = str(g.pos)
	lit = MDGround.place_of(pos)
	top = int(g.top) == human
	who = "YOU ON TOP" if top else "HE IS ON TOP"
	queue_redraw()


## the bottom man's ways out of a place: the escapes and stand-ups that start there and where each goes (one per name)
static func ways_out(list: Array, at: String) -> Array:
	var out: Array = []
	var seen := {}
	for c in list:
		var k := str(c.get("kind", ""))
		if (k != "ESCAPE" and k != "STANDUP") or not (c.get("source_positions", []) as Array).has(at + "_BOTTOM"):
			continue
		var d = c.get("destination_position_on_success")
		var to = d.get(at + "_BOTTOM") if typeof(d) == TYPE_DICTIONARY else d
		if to == null or str(to) == "no_change" or str(to) == "":
			continue
		var nm := str(c.get("name", c.get("id", ""))).trim_suffix(" (basic)")
		if seen.has(nm):
			continue
		seen[nm] = true
		var b := str(to).trim_suffix("_TOP").trim_suffix("_BOTTOM")
		out.append({"card": str(c.get("id", "")), "name": nm, "to": "FEET" if str(to) == "STANDING" else str(MDGround.ROAD_WORDS.get(b, b))})
	return out


## the places' boxes, left to right (local to the strip)
func boxes() -> Array:
	var n: int = (road.get("places", []) as Array).size()
	var out: Array = []
	for i in n:
		out.append(Rect2(Vector2(WHO_W + i * (BOX.x + GAP_W), 0.0), BOX))
	return out


## a word on its own small dark chip (no plate under the strip: only the words and the boxes cover the stage)
func _txt(p: Vector2, s: String, align: int, w: float, fs: int, col: Color) -> void:
	var tw: float = _font.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x
	var x: float = p.x if align == HORIZONTAL_ALIGNMENT_LEFT else p.x + (w - tw) / 2.0
	draw_rect(Rect2(x - 5.0, p.y - fs + 1.0, tw + 10.0, fs + 6.0), PLATE)
	draw_string(_font, Vector2(x, p.y), s, HORIZONTAL_ALIGNMENT_LEFT, -1, fs, col)


func _draw() -> void:
	if road.is_empty():
		return
	var bx := boxes()
	_txt(Vector2(6, 21), who, HORIZONTAL_ALIGNMENT_LEFT, WHO_W, 20, GOLD)
	var places: Array = road.places
	for i in places.size():
		var r: Rect2 = bx[i]
		var on := i == lit
		draw_rect(r, Color(0.16, 0.13, 0.03, 0.94) if on else PLATE)
		draw_rect(r, GOLD if on else Color(0.3, 0.34, 0.41), false, 2.0 if on else 1.0)
		var word: String = str(places[i].word)
		if on and pos == "CLOSED_GUARD":
			word = "CLOSED GUARD"
		draw_string(_font, r.position + Vector2(0, 20), word, HORIZONTAL_ALIGNMENT_CENTER, r.size.x, 16, Color.WHITE if on else DIM)
		var tags: PackedStringArray = []
		for f in road.get("finishes", []):
			if str(f.pos) == str(places[i].pos) or (i == 0 and str(f.pos) == "CLOSED_GUARD"):
				tags.append(str(f.name).to_upper().replace(" CHOKE", "") + ("" if str(f.side) == "TOP" else " (BOTTOM)"))
		if not tags.is_empty():
			var tl: String = " · ".join(tags)
			var tw: float = _font.get_string_size(tl, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x + 10.0
			_txt(Vector2(clampf(r.get_center().x - tw / 2.0, 6.0, size.x - tw), r.end.y + 19), tl, HORIZONTAL_ALIGNMENT_LEFT, tw, 15, RED)
		if on:
			var outs := ways_out(cards, pos)
			if not outs.is_empty():
				var ws: PackedStringArray = []
				for o in outs:
					ws.append(str(o.name) + " -> " + str(o.to))
				var line: String = ("HIS" if top else "YOUR") + " WAY OUT: " + " · ".join(ws)
				var w: float = _font.get_string_size(line, HORIZONTAL_ALIGNMENT_LEFT, -1, 15).x + 10.0
				var x: float = clampf(r.get_center().x - w / 2.0, 6.0, size.x - w)   # never cut at the strip's ends
				_txt(Vector2(x, r.end.y + 41), line, HORIZONTAL_ALIGNMENT_LEFT, w, 15, BLUE)
	for a in road.get("arrows", []):
		var i: int = (road.places as Array).map(func(p): return p.pos).find(str(a.from))
		if i < 0 or i + 1 >= bx.size():
			continue
		var x0: float = (bx[i] as Rect2).end.x + 8.0
		var x1: float = (bx[i + 1] as Rect2).position.x - 8.0
		var y: float = 21.0
		var col := GOLD if i == lit else Color(0.12, 0.14, 0.19)   # dark: the mat under it is light
		draw_line(Vector2(x0, y), Vector2(x1, y), col, 3.0, true)
		draw_colored_polygon(PackedVector2Array([Vector2(x1, y), Vector2(x1 - 9, y - 5), Vector2(x1 - 9, y + 5)]), col)
		_txt(Vector2(x0 - 10, y - 9), str(a.name), HORIZONTAL_ALIGNMENT_CENTER, x1 - x0 + 20, 13, GOLD if i == lit else TXT)
