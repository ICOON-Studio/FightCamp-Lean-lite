extends SceneTree
## CARDFACE2 / 3 / 4 (S597): the card face. Figures: every punch lights the part it hits (head straights the face, hooks a temple,
## the overhand the top, the uppercut the chin, body straights the gut, body hooks the ribs) in its power colour (one scale from the
## printed damage) with its mark (CARDFACE4: an arc from the hook's side, an up arrow, an arc over the top) and its speed as 1-3
## streaks; every defence has its OWN shape (no two share one), steps and the feint have theirs, no streaks.
## CARDFACE4 item 8 (the .exe home; the web home: ops/previews/s597_cardface4/cf_play.py): every real card built by
## Fight4CardArt.card() at the game's sizes puts its medallion clear of both painted fighters (Fight4CardSeat.MARKS, mapped through
## the card's own crop), its lit mark is the move's, the flare sits on the painting's hit spot, a used / off card keeps the medallion
## at full colour, and the numbers in Fight4CardSeat.MARKS / the seat rect equal proto/twohands/cardface.js (both homes match).
## Prints CARDFACE figures=N failures=0 and CARDFACE4_SEAT cards=N failures=0.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_cardface_test.gd

const F := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const Seat := preload("res://scripts/ui/fight4/Fight4CardSeat.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const ZONES := {"jab": "face", "stiff": "face", "cross": "face", "bjab": "gut", "bcross": "gut", "hook": "templeL", "check": "templeL",
	"rhook": "templeR", "over": "topR", "upper": "chin", "bhook": "ribsL"}
const MARK := {"guard": "shield", "blockhigh": "bar_high", "blocklow": "bar_low", "slip": "side_arrow", "roll": "u_arc", "clinch": "arms",
	"takeit": "none", "feint": "dashed", "in": "legs", "stepin": "legs", "back": "legs", "circle": "legs"}
const SPEED := {1: 3, 2: 2, 3: 1}   # weight -> streaks: light fast 3, medium 2, heavy 1
const SIZES := [Vector2(150, 236), Vector2(150, 250), Vector2(176, 250), Vector2(132, 250)]

var failures := 0
var seat_fail := 0


func _fail(m: String, seat: bool = false) -> void:
	if seat:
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
		n += 1
	for n_ in [1, 2, 3]:
		root.add_child(Seat.streaks(n_))
	if F.make("nothing")[0] != null:
		_fail("an unknown id got a figure")
	return n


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
			for extra in [{}, {"off": true}, {"used": "IN SLOT 1", "used_n": 1}, {"subs": [["Jab 84%", true, "", func() -> void: pass]]}]:
				var b: Button = Art.card(_card_of(str(id), extra), sz)
				root.add_child(b)
				n += 1
				var tag := "%s %dx%d %s" % [id, sz.x, sz.y, extra.keys()]
				var med: Control = b.get_node_or_null("Medallion")
				var win: Control = _painting(b)
				if med == null or win == null:
					_fail(tag + ": no medallion / painting", true)
					b.queue_free()
					continue
				if med.get_parent() != b or b.modulate != Color.WHITE or med.modulate != Color.WHITE:
					_fail(tag + ": the medallion is dimmed or not on the card itself", true)
				var key := Seat.paint_key(str(id))
				var mk: Dictionary = Seat.MARKS[key]
				var r := Rect2(med.position - win.position, med.size)
				var pr: Array = Seat.to_paint(r, win.size)
				for man in mk.men:
					if Seat.overlaps(pr, man):
						_fail("%s: medallion %s over a painted fighter %s" % [tag, pr, man], true)
				var want := str(ZONES.get(id, MARK.get(id, "")))
				if str(med.get_meta("cf_mark")) != want:
					_fail("%s: medallion mark %s expected %s" % [tag, med.get_meta("cf_mark"), want], true)
				var fl := _find(win, "cf_flare")
				if mk.hit != null:
					if fl == null:
						_fail(tag + ": no flare", true)
					else:
						var c := Seat.crop(win.size)
						var at: Vector2 = fl.get_meta("cf_flare")
						var p := Vector2((at.x - c[0]) / c[2] / Seat.PW, (at.y - c[1]) / c[2] / Seat.PH)
						if absf(p.x - float(mk.hit[0])) > 0.01 or absf(p.y - float(mk.hit[1])) > 0.01:
							_fail("%s: flare at %s, painting hit %s" % [tag, p, mk.hit], true)
						if not Rect2(Vector2.ZERO, win.size).has_point(at):
							_fail("%s: flare outside the painting %s" % [tag, at], true)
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
	var mr := Seat.med_rect(Vector2(150, 236))
	if not js.contains("med: [%d, %d, %d, %d]" % [mr.position.x, mr.position.y, mr.size.x, mr.size.y]):
		_fail("the seat rect %s is not cardface.js SEAT.med" % mr, true)


func _initialize() -> void:
	var n := _figures()
	_homes()
	var c := _seat()
	await process_frame
	await process_frame
	print("CARDFACE figures=%d failures=%d" % [n, failures])
	print("CARDFACE4_SEAT cards=%d failures=%d" % [c, seat_fail])
	quit(1 if failures + seat_fail else 0)
