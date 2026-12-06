extends RefCounted
## HUDC1 (S597, look C - the C mock's frame b "after the exchange"): while an exchange plays, and after it, the hand gives way
## to the exchange as a row of picture tiles, one a beat: who threw it and the beat number on a strip in his colour, the
## painting, what it was, the result big (LANDS -12 HEAD / BLOCKED / MISSES), the roll small, the other man's answer as one
## line. The beat playing now has the yellow NOW frame. Data: Fight4Beats.lanes (the same cells the old beat row drew).
## The big slanted line and the big yellow button beside it are Fight4Bottom's (state "continue").

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

const TILE_W := 300.0   # HUDC2 (critic 1 item 12): the row fills its band - a short exchange gets wider tiles
const GAP := 8.0
const HEAD_H := 24.0
const BAND_Y := 874.0     # RESOLVE4: the strip's band under GROUND1's FLOOR 872 (836 put tiles over the boots' core shadows, y 852-869: fight4_ground_test)
const OUT := {"LANDS": "LANDED", "CRIT": "CRIT", "BLOCKED": "BLOCKED", "SLIPPED": "SLIPPED", "ROLLED UNDER": "SLIPPED", "MISSES": "MISSED", "FALLS SHORT": "MISSED", "FEINT": "FEINT USED"}   # RESOLVE4 items 3 / 11: Fight4Verdict.VW.out's words
const PIC_H := 104.0
static var dec := {}       # RESOLVE3: the deciding punch {side, name, nth} (Fight4Resolve._end) - its tile says DECIDED IT
static var end_x := 0.0   # RESOLVE2: while the beats play, the row ends here (Fight4Resolve sets it) - the duel lane takes the middle


## HUDC3: how many tiles the layer shows now (named Tile1..TileN)
static func count(layer: Node) -> int:
	var n := 0
	for t in layer.get_children():
		if str(t.name).begins_with("Tile") and str(t.name).substr(4).is_valid_int() and not t.is_queued_for_deletion():
			n += 1
	return n


## HUDC3: where a row of n tiles ends on the stage (the big line sits 40 px after it)
static func row_end(n: int) -> float:
	var r: Rect2 = _r()
	if n <= 0:
		return r.position.x
	var w := minf(TILE_W, (r.size.x - GAP * (n - 1)) / n)
	return r.position.x + n * w + (n - 1) * GAP


static func _r() -> Rect2:
	var r: Rect2 = Kit.TILE_R
	r = Rect2(r.position.x, BAND_Y, r.size.x, r.end.y - BAND_Y)   # RESOLVE4 (GROUND1 hand-off): the band starts under the men's boots
	if end_x > r.position.x:
		r.size.x = minf(r.size.x, end_x - r.position.x)
	return r


## the tiles into parent (a full-stage layer); r = Kit.TILE_R
static func draw(parent: Control, data: Dictionary, title: String, sub: String, him: String) -> void:
	var r: Rect2 = _r()
	var cols: Array = data.get("cols", [])
	var head := "THE EXCHANGE" if title != "LAST EXCHANGE" or sub == "" else "LAST EXCHANGE"
	var htxt := (head + (" - " + sub if sub != "" else "")).to_upper()
	# HUDC3 (critic 2 item 4): the header readable - #c8cdd8, 16 px, on a dark plate (was 14 px grey on the floor gradient)
	var hw := minf(r.size.x, Kit.font_of("bold").get_string_size(htxt, HORIZONTAL_ALIGNMENT_LEFT, -1, 16).x + 24.0)
	var plate := Kit.box(parent, Rect2(r.position + Vector2(0, -2), Vector2(hw, 24)), Color(0, 0, 0, 0.72), Kit.CLEAR, 4)
	plate.name = "ExchangeHead"
	Kit.put(plate, htxt, 16, Kit.CAP, Rect2(12, 0, hw - 16, 24), HORIZONTAL_ALIGNMENT_LEFT, "bold")
	if cols.is_empty():
		return
	var n := cols.size()
	var w := minf(TILE_W, (r.size.x - GAP * (n - 1)) / n)
	var h := r.size.y - 28.0
	var seen := 0
	var real := 0   # RESOLVE3 item 7: the last beat that was played (a ghost tile's combination broke there)
	for i in n:
		var c: Dictionary = cols[i]
		var main := _main(c)
		if main.is_empty():
			continue
		var other: Dictionary = _answer(c["he" if main.side == "me" else "me"])
		# RESOLVE4 (critic item 11): no non-answer line - the other man did nothing this beat, the tile says only what happened
		var tr := Rect2(r.position.x + i * (w + GAP), r.position.y + 28.0, w, h)
		if str(main.cell.cls).contains(" gh") and real > 0:
			main.cell = main.cell.duplicate()
			main.cell.stamp = preload("res://scripts/ui/fight4/Fight4Verdict.gd").VW.out.none
			main.cell.tip = "Not thrown - the combination was broken at beat %d: %s." % [real, str(main.cell.get("sub", ""))]
		elif not str(main.cell.cls).contains(" gh"):
			real = i + 1
		_tile(parent, tr, i + 1, main.cell, main.side, other, him, c.get("pic", {}))
		if not dec.is_empty() and main.side == str(dec.side) and str(main.cell.title).trim_prefix("the same ").to_lower() == str(dec.name).to_lower():
			seen += 1
			if seen == int(dec.nth):
				_dec_tag(parent, tr)


## RESOLVE3 (critic item 9, the web's mark): the deciding punch's tile - a gold frame and DECIDED IT
static func _dec_tag(parent: Control, r: Rect2) -> void:
	var f := Kit.box(parent, r, Color(0, 0, 0, 0), Kit.GOLD, 4, 4)
	f.name = "Decided"
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	# RESOLVE4 (critic item 6): DECIDED IT as a gold ribbon across the tile's top (no extra row)
	var tw: float = r.size.x
	var tag := Kit.slab(parent, Rect2(r.position.x, r.position.y - 4.0, tw, 26), Kit.GOLD)
	tag.name = "DecidedTag"
	_whole(Kit.put(tag, str(dec.get("label", "DECIDED IT")), 18, Kit.INK, Rect2(0, 0, tw, 26), HORIZONTAL_ALIGNMENT_CENTER, "bold"))


## the beat's main cell: the man who did something (a punch, a feint, a step), else the first cell there is
static func _main(c: Dictionary) -> Dictionary:
	for side in ["me", "he"]:
		for x in c.get(side, []):
			var cls := str(x.cls)
			if not cls.contains(" df") and not cls.contains("none"):
				return {"cell": x, "side": side}
	for side in ["me", "he"]:
		var f := _first(c.get(side, []))
		if not f.is_empty():
			return {"cell": f, "side": side}
	return {}


## the other man's cell for his line: his answer, else "no defence" (a "none" cell)
static func _answer(list: Array) -> Dictionary:
	var f := _first(list)
	return f if not f.is_empty() or list.is_empty() else list[0]


## HUDC4: the other man's line when he did nothing: OUT OF REACH under a punch that fell short, STAYS PUT under a step or a
## clinch, NO ANSWER under a punch or a feint
static func no_answer(main_cell: Dictionary) -> Dictionary:
	var said := ("%s %s %s" % [str(main_cell.get("stamp", "")), str(main_cell.get("flag", "")), str(main_cell.get("title", ""))]).to_upper()
	var w := "No answer"
	if said.contains("SHORT") or said.contains("OUT OF REACH"):
		w = "Out of reach"
	elif said.contains("STEP") or said.contains("CLINCH") or said.contains("CIRCLE"):
		w = "Stays put"
	return {"cls": "none", "flag": "", "title": w, "kind": "", "stamp": "", "sub": "", "tip": "", "art": ""}


static func _first(list: Array) -> Dictionary:
	for x in list:
		if not str(x.cls).contains("none"):
			return x
	return {}


## HUDC3 (owner 3 Dec, on THE EXCHANGE: "this is not clean at all need to show action reaction from both fighters"): ONE TILE =
## ONE BEAT WITH BOTH MEN - the picture is the pair at the moment (the frame the ring plays for that beat: Fight4Beats pic_*,
## never a one-man card painting), and under it one line a man in his colour: "YOU  Left Hook" / "IRON  Block high  STOPS IT".
## A move and its answer share the tile. No arrow glyph (the old "> " came out as a broken "I," in the slanted type).
const LINE_H := 30.0
const TWO_ROWS_W := 236.0   # RESOLVE3: under this a man's line takes two rows (who + what, then the result)
const STRIP_H := 26.0
## the pair in a 480 px frame stands in x 105..445, y 78..250 (head to knee): the crop, in frame units
const CROP := Rect2(105.0 / 480.0, 78.0 / 480.0, 340.0 / 480.0, 172.0 / 480.0)
static var _swap: ShaderMaterial = null


static func _tile(parent: Control, r: Rect2, n: int, c: Dictionary, side: String, other: Dictionary, him: String, pic: Dictionary = {}) -> void:
	var cls := str(c.cls)
	var on := cls.contains(" on")
	var crit := cls.contains(" crit")
	var col: Color = Kit.ME if side == "me" else Kit.HIM
	var t := Kit.box(parent, r, Kit.SLAB, Kit.GOLD if (on or crit) else Color(1, 1, 1, 0.10), 4, 3 if (on or crit) else 1)
	t.name = "Tile%d" % n
	t.clip_contents = true
	t.mouse_filter = Control.MOUSE_FILTER_PASS
	var tip := str(c.tip)
	if not other.is_empty() and str(other.tip) != "":
		tip += "\n" + str(other.tip).replace("# ", "")
	Kit.help(t, tip, "up")
	if cls.contains(" gh"):
		t.modulate = Color(1, 1, 1, 0.55)
	var rows := 2 if r.size.x < TWO_ROWS_W else 1   # RESOLVE3 (critic item 3): a narrow tile gives each man two rows of whole words
	var ph := r.size.y - LINE_H * 2 * rows - 8.0
	var well := Kit.box(t, Rect2(3, 3, r.size.x - 6, ph - 3), Color(0.10, 0.12, 0.18, 1.0), Kit.CLEAR, 3)
	well.name = "Pic"
	well.clip_contents = true
	# HUDC4 (critic 3 item 6: "put the ring picture behind the two men (the mock's dim ring with lights, darkened 50 %) instead
	# of flat black"): the ring's own picture, its middle band (ropes, crowd, lights), at half brightness
	var ring_t := ring_texture()
	if ring_t != null:
		var bg := Kit.picture(well, Rect2(0, 0, well.size.x, well.size.y), ring_t)
		bg.name = "Ring"
		bg.modulate = Color(0.5, 0.5, 0.5, 1.0)
	var at := pair_texture(pic)
	if at != null:
		var tr := Kit.picture(well, Rect2(0, 0, well.size.x, well.size.y), at, true)   # the frames have blue on the right: flipped, as the ring
		tr.name = "Pair"
		if preload("res://scripts/ui/fight4/Fight4Set.gd").needs_swap():
			if _swap == null:
				_swap = ShaderMaterial.new()
				_swap.shader = load("res://scripts/ui/fight4/kit_swap.gdshader")
			tr.material = _swap
	var stxt := "%s - %d" % [preload("res://scripts/ui/fight4/Fight4Watch.gd").side_word(side, him), n]
	var sw := minf(r.size.x - (66.0 if on else 4.0), maxf(minf(150.0, r.size.x * 0.5), Kit.font_of("bold").get_string_size(stxt, HORIZONTAL_ALIGNMENT_LEFT, -1, maxi(16, Kit.MIN_TEXT)).x + 28.0))   # RESOLVE3: never cut
	var strip := Kit.slab(t, Rect2(-8, 0, sw, STRIP_H), Kit.PUR if cls.contains(" fe") else col)
	_whole(Kit.put(strip, stxt, 16, Color.WHITE, Rect2(14, 0, sw - 18, STRIP_H), HORIZONTAL_ALIGNMENT_LEFT, "slant"))
	if on:
		var now := Kit.slab(t, Rect2(r.size.x - 62, 3, 56, 22), Kit.GOLD)
		Kit.put(now, "NOW", 16, Kit.INK, Rect2(0, 0, 56, 22), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	var y := ph + 2.0
	_line(t, Rect2(8, y, r.size.x - 16, LINE_H * rows), side, him, c)
	if not other.is_empty():
		_line(t, Rect2(8, y + LINE_H * rows, r.size.x - 16, LINE_H * rows), "he" if side == "me" else "me", him, other)


## the ring picture cropped to the band behind the men (ropes, crowd, lights), cached
static var _ring_t: AtlasTexture = null


static func ring_texture() -> Texture2D:
	if _ring_t == null and ResourceLoader.exists("res://assets/fight4/ring_bg.webp"):
		var src: Texture2D = load("res://assets/fight4/ring_bg.webp")
		var sz := src.get_size()
		_ring_t = AtlasTexture.new()
		_ring_t.atlas = src
		_ring_t.region = Rect2(sz.x * 0.22, sz.y * 0.14, sz.x * 0.56, sz.y * 0.40)
	return _ring_t


## the beat's picture: the pair frame cropped to the two men (head to knee), or null
static func pair_texture(pic: Dictionary) -> Texture2D:
	if pic.is_empty():
		return null
	var S := preload("res://scripts/ui/fight4/Fight4Set.gd")
	var files: Array = S.frames(str(pic.run))
	if files.is_empty():
		return null
	var path: String = S.dir() + str(files[clampi(int(pic.k), 0, files.size() - 1)])
	if not ResourceLoader.exists(path):
		return null
	var src: Texture2D = load(path)
	if src == null:   # HUDC5: a frame on disk whose import is missing (OVERHAND1's pairs) - the ring picture alone, no crash
		return null
	var sz := src.get_size()
	var a := AtlasTexture.new()
	a.atlas = src
	a.region = Rect2(CROP.position * sz, CROP.size * sz)
	return a


## one man's line: WHO in his colour, what he did, the result in its tone ("LANDS -3 HEAD", "STOPS IT", "BLOCKED")
static func _line(t: Control, r: Rect2, side: String, him: String, c: Dictionary) -> void:
	var cls := str(c.cls)
	var who := str(preload("res://scripts/ui/fight4/Fight4Watch.gd").side_word(side, him)).to_upper()
	var col: Color = Kit.ME if side == "me" else Kit.HIM
	var what := str(c.title).trim_prefix("the same ")   # the tile shows the beat: "the same Block high" -> "Block high"
	if what != "" and what.substr(0, 1) != what.substr(0, 1).to_upper():
		what = what.substr(0, 1).to_upper() + what.substr(1)
	var res := str(c.stamp)
	var flag := str(c.flag)
	if res == "" and flag != "" and flag != "LEADS" and flag != "THEN":
		res = flag
	if res == ". . .":
		res = ""
	for w in OUT:   # RESOLVE4 (critic items 3, 11): one word per outcome, the stamp's ("LANDS -12 HEAD" -> "LANDED -12 HEAD")
		if res.begins_with(w + " ") or res == w:
			res = OUT[w] + res.substr(w.length())
			break
	res = res.replace("  ", " ")
	var rc := Kit.TXT
	if cls.contains("good"):   # RESOLVE4B (critic item 4): colour = whose good news - BLUE when it is good for you, RED when
		rc = Kit.ME             # it is good for him; never green anywhere on the strip or in a stamp
	elif cls.contains("bad"):
		rc = Kit.HIM
	elif cls.contains(" fe"):
		rc = Kit.PUR
	if cls.contains(" crit"):
		rc = Kit.GOLD
	# HUDC6 (critic 5 item 7: "the result word big ... no '...' - shorten the name (L HOOK)"): who + what at 18 px, the result
	# at 26 px in its colour; a long name is shortened (Left -> L, Right -> R, then its last words dropped), never cut with "..."
	# RESOLVE3 (critic item 3: "chips: 2 lines of whole words, no ellipsis"): every word whole - sizes step down, a long name drops
	# whole words; a narrow tile (r taller than one row) puts the result on its own row under who + what
	var two: bool = r.size.y > LINE_H + 1.0
	var fs := 18
	var rs := 26
	var sz := func(s: String, n: int) -> float: return Kit.font_of("bold" if n < 20 else "arcade").get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, maxi(n, Kit.MIN_TEXT)).x   # Kit.label: arcade under 20 px draws in bold
	var rw: float = r.size.x if two else r.size.x * 0.55
	while rs > 16 and res != "" and sz.call(res, rs) > rw:
		rs -= 1
	if res != "" and sz.call(res, rs) > rw and RegEx.create_from_string(" (HEAD|BODY)$").search(res) != null:
		res = res.substr(0, res.rfind(" "))   # "CRIT -26 HEAD" -> "CRIT -26" (the hover has the rest)
	while fs > 14 and sz.call(who, fs) + 6.0 > r.size.x * 0.5:
		fs -= 1
	var w1: float = sz.call(who, fs) + 6.0
	while not two and rs > 14 and res != "" and w1 + 6.0 + sz.call(res, rs) + 6.0 > r.size.x:
		rs -= 1
	if not two and res != "" and w1 + 6.0 + sz.call(res, rs) + 6.0 > r.size.x and RegEx.create_from_string(" (HEAD|BODY|LEGS)$").search(res) != null:
		res = res.substr(0, res.rfind(" "))
	var wr: float = sz.call(res, rs) + 6.0 if res != "" else 0.0
	var room: float = r.size.x - w1 - 12.0 - (wr + 8.0 if res != "" and not two else 0.0)
	what = short_name(what, room, Kit.font_of("bold" if fs < 20 else "arcade"), maxi(fs, Kit.MIN_TEXT))
	if sz.call(what, fs) > room:
		what = ""   # not one whole word fits: the hover keeps it
	var y0 := r.position.y + 4.0
	var x := r.position.x
	_whole(Kit.outline(Kit.put(t, who, fs, col.lightened(0.15), Rect2(x, y0, w1, LINE_H), HORIZONTAL_ALIGNMENT_LEFT, "arcade")))
	x += w1 + 6.0
	if what != "":
		var ww: float = sz.call(what, fs) + 6.0
		_whole(Kit.put(t, what, fs, Kit.TXT, Rect2(x, y0, ww, LINE_H), HORIZONTAL_ALIGNMENT_LEFT, "arcade"))
		x += ww + 8.0
	if res != "":
		var at := Vector2(r.position.x + 4.0, y0 + LINE_H - 4.0) if two else Vector2(x, r.position.y - 2.0)
		var rl := _whole(Kit.outline(Kit.put(t, res, rs, rc, Rect2(at, Vector2(wr, LINE_H + 4.0)), HORIZONTAL_ALIGNMENT_LEFT, "arcade")))
		rl.name = "Result"


## RESOLVE3: a label that never clips nor trims (its box is sized to its words)
static func _whole(l: Label) -> Label:
	l.clip_text = false
	l.text_overrun_behavior = TextServer.OVERRUN_NO_TRIMMING
	return l


## a move name that fits w px: "Left Body Hook" -> "L Body Hook" -> "L Body" ... never "..."
static func short_name(what: String, w: float, f: Font, fs: int) -> String:
	var s := what.replace("Left ", "L ").replace("Right ", "R ") if f.get_string_size(what, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x > w else what
	while f.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, fs).x > w and s.contains(" "):
		s = s.substr(0, s.rfind(" "))
	return s
