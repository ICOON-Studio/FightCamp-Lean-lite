extends SceneTree
## CARDFACE2 / 3 / 4 (S597): the card face. Figures: every punch lights the part it hits (head straights the face, hooks a temple,
## the overhand the top, the uppercut the chin, body straights the gut, body hooks the ribs) in its power colour (one scale from the
## printed damage) with its mark (CARDFACE4: an arc from the hook's side, an up arrow, an arc over the top) and its speed as 1-3
## streaks; every defence has its OWN shape (no two share one), steps and the feint have theirs, no streaks.
## CARDFACE4 item 8 (the .exe home; the web home: ops/previews/s597_cardface4/cf_play.py): every real card built by
## Fight4CardArt.card() at the game's sizes puts its medallion clear of both painted fighters (Fight4CardSeat.MARKS, mapped through
## the card's own crop), its lit mark is the move's, the flare sits on the painting's hit spot, a used / off card keeps the medallion
## at full colour, and the numbers in Fight4CardSeat.MARKS / the seat rect equal proto/twohands/cardface.js (both homes match).
## CARDFACE5 (S597): the seat is our holo (Seat, no medallion) under the painted men; a punch's hit is white strike lines (cf_strike) on
## the painting's spot - no flare, no additive blend anywhere on a card (no glow); a card with choice buttons has no seat and its
## buttons are two halves that never overlap; a card in a slot shows the blue slot coin (no band across the art); every line is 18
## characters at most; the hand (Fight4HandLay) of boxing (11), kickboxing (14) and a 34-card MMA dummy never draws a card under
## 150 px wide nor past the hand's edge, each card in its zone column, the out-of-range cards in one chip.
## Prints CARDFACE figures=N failures=0, CARDFACE4_SEAT cards=N failures=0 and CARDFACE5_HAND hands=N failures=0.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_cardface_test.gd

const F := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const Seat := preload("res://scripts/ui/fight4/Fight4CardSeat.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4HandLay.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

const ZONES := {"jab": "face", "stiff": "face", "cross": "face", "bjab": "gut", "bcross": "gut", "hook": "templeL", "check": "templeL",
	"rhook": "templeR", "over": "topR", "upper": "chin", "bhook": "ribsL",
	"lowk": "legs", "bodyk": "gut", "headk": "face", "teep": "gut", "knee": "gut"}   # KICKFIGHT1's kicks (F4Data.KICKS)
const MARK := {"guard": "shield", "blockhigh": "bar_high", "blocklow": "bar_low", "slip": "side_arrow", "roll": "u_arc", "clinch": "arms",
	"takeit": "none", "feint": "dashed", "in": "legs", "stepin": "legs", "back": "legs", "circle": "legs"}
const SPEED := {1: 3, 2: 2, 3: 1}   # weight -> streaks: light fast 3, medium 2, heavy 1
const SIZES := [Vector2(150, 236), Vector2(150, 250), Vector2(176, 250), Vector2(132, 250)]

var failures := 0
var seat_fail := 0
var hand_fail := 0
var cover_fail := 0


func _fail(m: String, seat: bool = false, hand: bool = false) -> void:
	if hand:
		hand_fail += 1
	elif seat:
		seat_fail += 1
	else:
		failures += 1
	print("FAIL ", m)


func _figures() -> int:
	var n := 0
	for id in D.CARDS:
		if not ZONES.has(id):
			_fail("no expected zone for punch " + str(id))
			continue
		var r: Array = F.make(id)
		if r[0] == null:
			_fail("no figure for " + str(id))
			continue
		if str(r[0].get_meta("cf_zone")) != ZONES[id] or str(r[0].get_meta("cf_mark")) != ZONES[id]:
			_fail("%s lights %s mark %s, expected %s" % [id, r[0].get_meta("cf_zone"), r[0].get_meta("cf_mark"), ZONES[id]])
		var dmg := int(D.CARDS[id].dmg)
		var want: Color = F.POWER[0][2] if dmg <= 3 else (F.POWER[1][2] if dmg <= 7 else F.POWER[2][2])
		if r[2] != want:
			_fail("%s power colour %s, expected %s (damage %d)" % [id, r[2], want, dmg])
		if not (r[1] is int) or int(r[1]) != SPEED[int(D.CARDS[id].w)]:
			_fail("%s speed %s, expected %d streaks" % [id, r[1], SPEED[int(D.CARDS[id].w)]])
		root.add_child(r[0])
		_our_holo(r[0], id)
		n += 1
	var seen := {}
	for id in MARK:
		var r: Array = F.make(id)
		if r[0] == null or int(r[1]) != 0:
			_fail("%s: figure %s streaks %s" % [id, r[0], r[1]])
			continue
		if str(r[0].get_meta("cf_mark")) != MARK[id]:
			_fail("%s: mark %s expected %s" % [id, r[0].get_meta("cf_mark"), MARK[id]])
		if MARK[id] != "legs" and seen.has(MARK[id]):
			_fail("%s shares its shape with %s" % [id, seen[MARK[id]]])
		seen[MARK[id]] = id
		root.add_child(r[0])
		_our_holo(r[0], id)
		n += 1
	for n_ in [1, 2, 3]:
		root.add_child(Seat.streaks(n_))
	if F.make("nothing")[0] != null:
		_fail("an unknown id got a figure")
	return n


## HOLOFIX1: the figure is OUR holo picture (holo_m / holo_f, lit through the part shader), never a drawn tube figure
func _our_holo(f: Control, id: String) -> void:
	var pic := f.get_node_or_null("Pic") as TextureRect
	var path := str(f.get_meta("cf_holo", ""))
	if pic == null or not (pic.texture is AtlasTexture) or (pic.texture as AtlasTexture).atlas.resource_path != path or not path.contains("assets/ui/body/holo_"):
		_fail("%s: the figure is not our holo picture (%s)" % [id, path])
	elif not (pic.material is ShaderMaterial) or (pic.material as ShaderMaterial).shader.resource_path != "res://scripts/ui/fight4/holo_part.gdshader":
		_fail("%s: the holo is not lit through the part shader" % id)
	if f.has_method("_body") or f.has_method("_part"):
		_fail("%s: the old drawn figure code is still there" % id)
	var fw: Array = F.make(id, Vector2(32, 46), "f")
	if fw[0] == null or not str(fw[0].get_meta("cf_holo")).ends_with("holo_f.png"):
		_fail("%s: a woman's card does not get holo_f" % id)
	elif fw[0] != null:
		fw[0].free()


func _card_of(id: String, extra: Dictionary) -> Dictionary:
	var o := {"id": id, "art": id, "name": id.to_upper(), "cost": 1, "line": "+ next punch crit +5"}
	if D.CARDS.has(id):
		o.rows = [["HIT", "84%", Color.WHITE], ["DAMAGE", str(D.CARDS[id].dmg), Color("#ffb08a")], ["CRIT", "15%", Color("#ffc83a")], ["CRIT DMG", "12", Color("#ffb08a")]]
	else:
		o.big = "62%"
		o.small = "each one stopped"
	o.merge(extra, true)
	return o


func _find(n: Node, meta: String) -> Node:
	if n.has_meta(meta):
		return n
	for c in n.get_children():
		var f := _find(c, meta)
		if f:
			return f
	return null


func _seat() -> int:
	var n := 0
	var ids: Array = D.CARDS.keys() + ["guard", "blockhigh", "blocklow", "slip", "roll", "clinch", "takeit", "feint", "in", "back", "circle"]
	for sz in SIZES:
		for id in ids:
			for extra in [{}, {"off": true}, {"used": "IN SLOT 1", "used_n": 1}, {"line": ""}, {"subs": [["Block high", true, "", func() -> void: pass], ["Block low", false, "", func() -> void: pass]]}]:
				var b: Button = Art.card(_card_of(str(id), extra), sz)
				root.add_child(b)
				n += 1
				var tag := "%s %dx%d %s" % [id, sz.x, sz.y, extra.keys()]
				var seat: Control = b.get_node_or_null("Seat")
				var win: Control = _painting(b)
				if win == null:
					_fail(tag + ": no painting", true)
					b.queue_free()
					continue
				_no_glow(b, tag)
				if extra.has("subs"):
					if seat != null:
						_fail(tag + ": a card with choice buttons has a seat", true)
					var bs: Array = b.get_children().filter(func(c): return c.has_meta("choice"))
					if bs.size() != 2 or Rect2(bs[0].position, bs[0].size).intersects(Rect2(bs[1].position, bs[1].size)) or bs[1].position.x + bs[1].size.x > sz.x - 2:
						_fail(tag + ": the two choices are not two halves side by side", true)
					b.queue_free()
					continue
				if seat == null:
					_fail(tag + ": no seat", true)
					b.queue_free()
					continue
				if seat.get_parent() != b or b.modulate != Color.WHITE or seat.modulate != Color.WHITE:
					_fail(tag + ": the seat is dimmed or not on the card itself", true)
				if seat.size != Seat.SEAT:
					_fail("%s: seat %s, expected %s" % [tag, seat.size, Seat.SEAT], true)
				var key := Seat.paint_key(str(id))
				if not Seat.MARKS.has(key):   # HOLOFIX1: a kick painting (KICKFIGHT1) has no measured men yet - its seat is checked above
					if sz == SIZES[0] and extra.is_empty():
						print("CARDFACE4_SEAT no MARKS for %s (painting %s): the seat-off-the-men check skipped" % [id, key])
					b.queue_free()
					continue
				var mk: Dictionary = Seat.MARKS[key]
				var r := Rect2(seat.position - win.position, seat.size)
				var pr: Array = Seat.to_paint(r, win.size)
				for man in mk.men:
					if Seat.overlaps(pr, man):
						_fail("%s: seat %s over a painted fighter %s" % [tag, pr, man], true)
				var want := str(ZONES.get(id, MARK.get(id, "")))
				if str(seat.get_meta("cf_mark")) != want:
					_fail("%s: seat mark %s expected %s" % [tag, seat.get_meta("cf_mark"), want], true)
				if extra.has("used") and str(b.get_meta("slot_coin", "")) != "1":
					_fail(tag + ": in a slot but no blue slot coin", true)
				var sk := _find(win, "cf_strike")
				if mk.hit != null and D.CARDS.has(id):
					if sk == null:
						_fail(tag + ": no strike lines on the hit", true)
					else:
						var c := Seat.crop(win.size)
						var at: Vector2 = sk.get_meta("cf_strike")
						var p := Vector2((at.x - c[0]) / c[2] / Seat.PW, (at.y - c[1]) / c[2] / Seat.PH)
						if absf(p.x - float(mk.hit[0])) > 0.01 or absf(p.y - float(mk.hit[1])) > 0.01:
							_fail("%s: strike at %s, painting hit %s" % [tag, p, mk.hit], true)
				elif sk != null:
					_fail(tag + ": strike lines on a card that is not a punch", true)
				var ln: Node = b.get_node_or_null("Line")
				if ln and (ln as Label).text.length() > Seat.LINE_MAX:
					_fail("%s: line over %d characters: %s" % [tag, Seat.LINE_MAX, (ln as Label).text], true)
				b.queue_free()
	return n


## no glow: no additive blend, no flare left anywhere on a card
func _no_glow(n: Node, tag: String) -> void:
	if n is CanvasItem and (n as CanvasItem).material is CanvasItemMaterial and ((n as CanvasItem).material as CanvasItemMaterial).blend_mode == CanvasItemMaterial.BLEND_MODE_ADD:
		_fail(tag + ": additive (glowing) node " + str(n.name), true)
	if n.has_meta("cf_flare"):
		_fail(tag + ": a flare is still drawn", true)
	for c in n.get_children():
		_no_glow(c, tag)


## the hand for big decks: boxing (11 punches + feint + guard), kickboxing (14), a 34-card MMA dummy; at every range
func _hand() -> int:
	var n := 0
	var mma: Array = []
	for i in 34:
		mma.append({"id": "m%d" % i, "art": "", "name": ["Knee to the Head", "Punch from Below", "Takedown", "Arm Lock", "Rear Choke", "Left Body Hook"][i % 6], "cost": 2,
			"zone": ["head", "body", "legs", "clinch", "ground"][i % 5], "far": i % 7 == 0, "needs": "Close",
			"rows": [["HIT", "64%", Color.WHITE], ["DAMAGE", "6", Color.RED], ["CRIT", "12%", Color.GOLD], ["CRIT DMG", "10", Color.RED]], "line": "+ head crit +10", "tip": "x"})
	var box: Array = []
	for id in D.CARDS:
		box.append(_card_of(str(id), {"zone": Lay.zone_key(D.CARDS[id]), "far": D.CARDS[id].reach.size() == 1, "needs": "Close"}))
	var kb: Array = box.duplicate() + [_card_of("jab", {"id": "lowk", "zone": "legs"}), _card_of("bjab", {"id": "teep", "zone": "body"}), _card_of("cross", {"id": "headk", "zone": "head"})]
	for hand in [["boxing", box], ["kickboxing", kb], ["mma", mma]]:
		var list: Array = hand[1].duplicate()
		list.append(_card_of("feint", {"id": "feint"}))
		list.append(_card_of("guard", {"id": "guard"}))
		for z in ["", "head"]:
			Lay.lit = z
			var h := Control.new()
			h.size = Kit.HAND_R.size
			root.add_child(h)
			Lay.lay(h, list)
			n += 1
			var tag := "%s lit=%s mode=%s" % [hand[0], z, h.get_meta("hand_mode", "?")]
			var cols := {}
			for c in h.get_children():
				if c.has_meta("zone_col"):
					cols[c.get_meta("zone_col")] = c.get_meta("zone_n")
				if not (c is Button):
					continue
				if c.size.x < 150.0:
					_fail("%s: %s is %d px wide (under 150)" % [tag, c.name, c.size.x], false, true)
				if c.position.x < -0.5 or c.position.y + c.size.y > h.size.y + 0.5:
					_fail("%s: %s outside the hand %s" % [tag, c.name, Rect2(c.position, c.size)], false, true)
				if c.position.x + c.size.x > h.size.x + 0.5:
					_fail("%s: %s past the hand's right edge (%d > %d)" % [tag, c.name, c.position.x + c.size.x, h.size.x], false, true)
				var nm: Node = c.get_node_or_null("Body/Name")
				if nm and (nm as Label).text_overrun_behavior != TextServer.OVERRUN_NO_TRIMMING:
					_fail("%s: %s name can be trimmed" % [tag, c.name], false, true)
			var chip := h.get_node_or_null("OutOfRange")
			print("CARDFACE5_HAND %s columns=%s out_of_range=%s" % [tag, cols, chip.get_meta("far_n") if chip else 0])
			h.queue_free()
	Lay.lit = ""
	return n


## CARDFACE6B (his OK on Q-S294-395 "Holo on every card: red where it lands, blue where it covers"): every defence lights the part
## it covers in COVER blue on a dimmed figure (the shader's cover on), the table equals cardface.js COVERS; punches, steps and the
## feint never use the cover look; a small face (Fight4CardArt.compact, 150 x 106) keeps our holo in a 22 x 33 seat on its right
## edge under HIT, the landing place red, clear of the name and the numbers.
const COVER_WANT := {"blockhigh": ["head"], "blocklow": ["body"], "guard": ["head", "body"], "slip": ["head"], "roll": ["head"], "clinch": ["arms"]}


func _cfail(m: String) -> void:
	cover_fail += 1
	print("FAIL ", m)


func _cover() -> int:
	var n := 0
	for id in COVER_WANT:
		var r: Array = F.make(id)
		var f: Control = r[0]
		n += 1
		if f == null:
			_cfail(id + ": no figure")
			continue
		var parts: Array = []
		for l in f.lit:
			parts.append(str(l[0]))
			if l[1] != F.COVER or bool(l[2]):
				_cfail("%s: %s lit %s white=%s, expected the cover blue" % [id, l[0], l[1], l[2]])
		if parts != COVER_WANT[id]:
			_cfail("%s covers %s, expected %s" % [id, parts, COVER_WANT[id]])
		var pic := f.get_node_or_null("Pic") as TextureRect
		if not bool(f.get_meta("cf_cover", false)) or pic == null or not bool((pic.material as ShaderMaterial).get_shader_parameter("cover")):
			_cfail(id + ": the figure is not in the cover look (dimmed, covered part lit)")
		f.free()
	for id in ["jab", "hook", "bhook", "feint", "in", "back", "circle", "takeit"]:
		var r: Array = F.make(id)
		if r[0] != null and bool(r[0].get_meta("cf_cover", false)):
			_cfail(id + ": not a defence but drawn in the cover look")
		if r[0] != null:
			r[0].free()
	if F.COVER != Color("#2f7bff"):
		_cfail("COVER is %s, cardface.js COVER is #2f7bff" % F.COVER)
	var js := FileAccess.get_file_as_string("res://proto/twohands/cardface.js")
	var m := RegEx.create_from_string("export const COVERS = (\\{[^\\n]*\\});").search(js)
	if m == null:
		_cfail("cardface.js has no COVERS table")
	else:
		var jt: Variant = JSON.parse_string(m.get_string(1).replace("'", "\"").replace("{ ", "{\"").replace(": [", "\": [").replace("], ", "], \""))
		if not (jt is Dictionary) or str(jt) != str(F.COVERS) or str(F.COVERS) != str(COVER_WANT):
			_cfail("COVERS differ between the homes: js %s gd %s" % [m.get_string(1), F.COVERS])
	if not js.contains("export const COVER = '#2f7bff'"):
		_cfail("cardface.js COVER is not #2f7bff")
	var ids: Array = D.CARDS.keys()
	for id in ids:
		var b: Button = Art.compact(_card_of(str(id), {}), Vector2(150, 106))
		root.add_child(b)
		n += 1
		var s: Control = b.get_node_or_null("SmallSeat")
		if s == null:
			_cfail(str(id) + ": the small face has no holo seat")
			b.queue_free()
			continue
		var r := Rect2(s.position, s.size)
		if s.size != Seat.SMALL_SEAT or r.end.x > 150.0 - 2.0 or r.end.y > 106.0 - 2.0 or r.position.y < 40.0:
			_cfail("%s: small seat %s not on the right edge under HIT" % [id, r])
		if str(s.get_meta("cf_mark")) != ZONES[id]:
			_cfail("%s: small seat lights %s, expected %s" % [id, s.get_meta("cf_mark"), ZONES[id]])
		if s.get_node_or_null("Speed") != null:
			_cfail(str(id) + ": speed notches on the small seat")
		for c in b.get_node("Body").get_children():
			if c is Label and Rect2(c.position, c.get_minimum_size()).intersects(r.grow(-1.0)):
				_cfail("%s: the small seat covers the words '%s'" % [id, (c as Label).text])
		b.queue_free()
	return n


func _painting(b: Node) -> Control:
	for c in b.get_children():
		for g in c.get_children():
			if g.name == "Painting":
				return g
	return null


## both homes: the JS MARKS and seat rect equal the GDScript ones
func _homes() -> void:
	var js := FileAccess.get_file_as_string("res://proto/twohands/cardface.js")
	if js == "":
		_fail("cannot read proto/twohands/cardface.js", true)
		return
	var re := RegEx.create_from_string("\\n\\s*(\\w+): \\{ hit: (null|\\[[^\\]]*\\]), men: \\[(\\[[^\\]]*\\]), (\\[[^\\]]*\\])\\] \\}")
	var got := 0
	for m in re.search_all(js):
		got += 1
		var key := m.get_string(1)
		if not Seat.MARKS.has(key):
			_fail("cardface.js MARKS has %s, Fight4CardSeat does not" % key, true)
			continue
		var g: Dictionary = Seat.MARKS[key]
		var hit: Variant = JSON.parse_string(m.get_string(2))
		if str(hit) != str(g.hit) or str(JSON.parse_string(m.get_string(3))) != str(g.men[0]) or str(JSON.parse_string(m.get_string(4))) != str(g.men[1]):
			_fail("MARKS %s differ between the homes: js %s %s %s, gd %s %s" % [key, m.get_string(2), m.get_string(3), m.get_string(4), g.hit, g.men], true)
	if got != Seat.MARKS.size():
		_fail("cardface.js MARKS has %d paintings, Fight4CardSeat %d" % [got, Seat.MARKS.size()], true)
	var mr := Seat.seat_rect(Vector2(150, 236))
	if not js.contains("seat: [%d, %d, %d, %d]" % [mr.position.x, mr.position.y, mr.size.x, mr.size.y]):
		_fail("the seat rect %s is not cardface.js SEAT.seat" % mr, true)


func _initialize() -> void:
	var n := _figures()
	_homes()
	var c := _seat()
	var hn := _hand()
	var cn := _cover()
	await process_frame
	await process_frame
	print("CARDFACE figures=%d failures=%d" % [n, failures])
	print("CARDFACE4_SEAT cards=%d failures=%d" % [c, seat_fail])
	print("CARDFACE5_HAND hands=%d failures=%d" % [hn, hand_fail])
	print("CARDFACE6_COVER checks=%d failures=%d" % [cn, cover_fail])
	quit(1 if failures + seat_fail + hand_fail + cover_fail else 0)
