extends SceneTree
## GROUND3D1 (S611): the duel's ground in 3D. Every ground event of the 64 v19t21 fixture bouts (a takedown / guard pull, a
## move on the ground, a stand-up, the referee's stand-up) maps to a GrappleMap sequence our men play (every id a real
## GrappleMap transition, its keyframes loadable - GROUNDFIX's cleaned copy where one was filed) or to a LISTED gap (shown by
## the position held); no beat says "2D mat" any more; each duel position has a GrappleMap position held. The ladder's places
## and moves come from the content (MDGround.ladder): the road guard -> half -> side -> mount -> back, the card that climbs each
## step, the finishes with their place and side.
## Godot --headless --audio-driver Dummy --path . --script res://tests/md_ground3d_test.gd

const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const CONTENT := "res://assets/data/mmaduel_content_v19.json"

var fails := 0
var db: Array = []


func _fail(m: String) -> void:
	fails += 1
	if fails <= 25:
		print("FAIL ", m)


func _json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return v if typeof(v) == TYPE_DICTIONARY else {}


func _initialize() -> void:
	db = DB.load_db()
	if db.size() < 2000:
		_fail("GrappleMap not loaded (%d sequences)" % db.size())
	_positions()
	_bouts()
	_ladder()
	print("MD GROUND3D: %d failures" % fails)
	quit(1 if fails > 0 else 0)


func _positions() -> void:
	for p in MDGround.POS:
		var id := int(MDGround.POS[p].id)
		var f: Array = MDGround.frames_of(db, id)
		if id >= 601 or f.size() != 1:
			_fail("%s: GrappleMap %d is not a position (%d keyframes)" % [p, id, f.size()])
	for c in MDGround.MOVES:
		for from in MDGround.MOVES[c]:
			for id in MDGround.MOVES[c][from]:
				var f2: Array = MDGround.frames_of(db, int(id))
				if int(id) < 601 or f2.size() < 2 or ((f2[0] as Array)[0] as PackedVector3Array).size() != DB.JOINTS.size():
					_fail("%s from %s: GrappleMap %d is not a transition with keyframes" % [c, from, int(id)])


func _bouts() -> void:
	var idx: Dictionary = _json(DIR + "v19t21.json")
	var bouts := 0
	var ground := 0
	var played := 0
	var held := 0
	var by: Dictionary = {}
	for part in idx.get("parts", []):
		for b in _json(DIR + str(part)).get("bouts", []):
			bouts += 1
			var B: Dictionary = MDBeatList.build(b.log, 0, -1, ["A", "B"])
			for x in B.beats:
				if str(x.get("gap", "")).contains("2D mat"):
					_fail("seed %s line %d: still the 2D mat (%s)" % [str(b.seed), int(x.line), str(x.gap)])
				if not (str(x.kind) in ["takedown", "ground", "standup"]):
					continue
				ground += 1
				var ids: Array = x.get("ids", [])
				var key := "%s %s>%s" % [str(x.get("card", "")), str(x.get("from", "")), str(x.get("to", ""))]
				if ids.is_empty():
					held += 1
					if str(x.get("gap", "")) == "" and not _quiet(str(x.get("card", ""))):
						_fail("seed %s line %d: %s moves nobody and lists no gap" % [str(b.seed), int(x.line), key])
				else:
					played += 1
					for id in ids:
						if MDGround.frames_of(db, int(id)).size() < 2:
							_fail("%s: sequence %d has no keyframes" % [key, int(id)])
				if MDGround.POS.has(str(x.get("to", ""))) == false and str(x.kind) != "standup" and str(x.kind) != "takedown":
					_fail("%s: a ground beat ends on no ground position" % key)
				by[key] = int(by.get(key, 0)) + 1
	var keys: Array = by.keys()
	keys.sort_custom(func(a, c): return int(by[a]) > int(by[c]))
	print("MD GROUND3D %d bouts, %d ground beats: %d play a GrappleMap sequence, %d hold the position (listed / a breath)" % [bouts, ground, played, held])
	print("MD GROUND3D top: ", ", ".join(keys.slice(0, 14).map(func(k): return "%s %d" % [k, int(by[k])])))
	if bouts < 64 or ground < 100 or played < 100:
		_fail("too few ground beats (%d bouts, %d ground, %d played)" % [bouts, ground, played])


## a card that moves nobody on purpose (a breath, reading him, a setup): the position held is the honest picture
func _quiet(card: String) -> bool:
	var row: Dictionary = MDBeatList.card_row(card)
	return str(row.kind) in ["breath", "setup", "feint", "answer"] or card in ["study_him", "focus", "breathe_basic", "recover_breath", "second_wind", "pressure_burst", "chain_drive"]


func _ladder() -> void:
	var cards: Array = _json(CONTENT).get("cards", [])
	var L: Dictionary = MDGround.ladder(cards)
	var places: Array = (L.get("places", []) as Array).map(func(p): return str(p.pos))
	if places != ["OPEN_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]:
		_fail("ladder places %s" % str(places))
	var want := {"OPEN_GUARD": "guard_pass", "HALF_GUARD": "half_guard_pass", "SIDE_CONTROL": "side_control_advance", "MOUNT": "take_the_back"}
	for a in L.get("arrows", []):
		if str(want.get(str(a.from), "")) != str(a.card):
			_fail("ladder arrow from %s is %s, the content says %s" % [a.from, a.card, want.get(str(a.from), "?")])
		want.erase(str(a.from))
	if not want.is_empty():
		_fail("ladder arrows missing from %s" % str(want.keys()))
	var fins: Array = (L.get("finishes", []) as Array).map(func(f): return "%s@%s_%s" % [f.card, f.pos, f.side])
	for w in ["armbar@MOUNT_TOP", "armbar@CLOSED_GUARD_BOTTOM", "triangle_choke@CLOSED_GUARD_BOTTOM", "rear_naked_choke@BACK_CONTROL_TOP"]:
		if not fins.has(w):
			_fail("ladder finish %s missing (%s)" % [w, str(fins)])
	for p in ["OPEN_GUARD", "CLOSED_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]:
		if MDGround.place_of(p) < 0:
			_fail("no ladder place for %s" % p)
	print("MD GROUND3D ladder: %s | %s | finishes %s" % [" > ".join(places), ", ".join((L.arrows as Array).map(func(a): return str(a.name))), ", ".join(fins)])
