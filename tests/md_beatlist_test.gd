extends SceneTree
## FIGHT3D1 (S611): the MMA duel's settled log -> the 3D beats (scripts/fight3d/md/MDBeatList.gd). Every log event of the 64
## v19t21 fixture bouts (TEST 2.1's rules, tests/fixtures/mmaduel) maps to a beat or a listed gap; every card of the content
## has a take or a listed gap; the beats are in time order, one count per knockdown, one bell per round end, one end per
## bout, every standing strike one beat, and the same log gives the same beats.
## Godot --headless --audio-driver Dummy --path . --script res://tests/md_beatlist_test.gd

const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const CONTENT := "res://assets/data/mmaduel_content_v19.json"

var fails := 0
var bouts := 0
var lines := 0
var beats := 0
var gaps := {}
var kinds := {}


func _initialize() -> void:
	var idx: Dictionary = _json(DIR + "v19t21.json")
	if idx.is_empty():
		_fail("fixture v19t21 missing")
	for part in idx.get("parts", []):
		var fx: Dictionary = _json(DIR + str(part))
		for b in fx.get("bouts", []):
			_bout(b)
	_cards()
	var top: Array = gaps.keys()
	top.sort_custom(func(a, b): return int(gaps[a]) > int(gaps[b]))
	var said: PackedStringArray = []
	for k in top.slice(0, 12):
		said.append("%s %d" % [k, int(gaps[k])])
	print("MD BEATS kinds ", JSON.stringify(kinds))
	print("MD BEATS gaps ", ", ".join(said))
	print("MD BEATLIST: %d bouts, %d lines, %d beats, %d failures" % [bouts, lines, beats, fails])
	if bouts < 64 or beats == 0:
		_fail("no bouts or no beats built (%d bouts, %d beats)" % [bouts, beats])
		print("MD BEATLIST: %d failures" % fails)
	quit(1 if fails > 0 else 0)


func _json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return v if typeof(v) == TYPE_DICTIONARY else {}


func _fail(m: String) -> void:
	fails += 1
	if fails <= 25:
		print("FAIL ", m)


func _bout(b: Dictionary) -> void:
	bouts += 1
	var L: Array = b.log
	lines += L.size()
	var tag := "%s v %s seed %s" % [b.a, b.b, str(b.seed)]
	var B: Dictionary = MDBeatList.build(L, 0, -1, ["A", "B"])
	var again: Dictionary = MDBeatList.build(L, 0, -1, ["A", "B"])
	var d: Dictionary = MDBeatList.diff(B.beats, again.beats)
	if int(d.n) != 0:
		_fail("%s: not exact - %s" % [tag, d.first])
	if not (B.unknown as Array).is_empty():
		_fail("%s: events with no beat and no listed gap: %s" % [tag, str(B.unknown)])
	beats += B.beats.size()
	for k in B.gaps:
		gaps[k] = int(gaps.get(k, 0)) + int(B.gaps[k])
	# every line has its time; times never go back; beats in order
	var last := -1.0
	for i in L.size():
		if not B.at.has(i):
			_fail("%s line %d (%s) has no time" % [tag, i, L[i].t])
			return
		if float(B.at[i]) < last - 0.0001:
			_fail("%s line %d goes back in time" % [tag, i])
		last = float(B.at[i])
	var lb := -1.0
	var n := {"count": 0, "bell": 0, "end": 0, "strike": 0}
	for x in B.beats:
		kinds[x.kind] = int(kinds.get(x.kind, 0)) + 1
		if float(x.t) < lb - 0.0001 and x.kind != "count" and x.card != "counter":
			_fail("%s beat out of order: %s" % [tag, JSON.stringify(x)])
		lb = maxf(lb, float(x.t))
		if not (str(x.kind) in ["punch", "kick", "step", "clinch", "count", "breath", "rise", "bell", "end", "ground", "takedown", "standup", "feint", "setup", "cage"]):
			_fail("%s unknown beat kind %s" % [tag, x.kind])
		if x.kind == "count": n.count += 1
		if x.kind == "bell": n.bell += 1
		if x.kind == "end": n.end += 1
		if x.kind in ["punch", "kick"] and str(x.get("card", "")) != "counter":
			n.strike += 1
			if not (str(x.result) in ["lands", "blocked", "misses"]):
				_fail("%s strike result %s" % [tag, x.result])
			if x.kind == "punch" and not (str(x.move) in ["jab", "cross", "lead_hook", "rear_hook", "body_hook", "rear_uppercut", "lead_uppercut"]):
				_fail("%s punch move %s is not a fight3d move" % [tag, x.move])
			if x.kind == "kick" and not str(x.move).begins_with("md_"):
				_fail("%s kick move %s is not an MD take" % [tag, x.move])
	# what the log says, counted on its own
	var want := {"count": 0, "bell": 0, "end": 0, "strike": 0}
	var pos := "STANDING"
	for e in L:
		match str(e.t):
			"KNOCKDOWN": want.count += 1
			"ROUND_END": want.bell += 1
			"OVER": want.end += 1
			"SLOT":
				pos = str(e.get("at", pos))
				var row: Dictionary = MDBeatList.card_row(str(e.card))
				if (pos == "STANDING" or pos == "CLINCH") and str(row.kind) in ["punch", "kick"]:   # GROUND3D1: the clinch stands
					want.strike += 1
	for k in want:
		if int(want[k]) != int(n[k]):
			_fail("%s: %s beats %d, the log says %d" % [tag, k, int(n[k]), int(want[k])])
	# a slice (one turn at a time, as the screen plays it) gives the same strikes as the whole
	var cuts: Array = [0]
	for i in L.size():
		if str(L[i].t) == "COMMIT" and i > 0:
			cuts.append(i)
	cuts.append(L.size())
	var t := 0.0
	var p := "STANDING"
	var sliced := 0
	for c in range(cuts.size() - 1):
		var S: Dictionary = MDBeatList.build(L, int(cuts[c]), int(cuts[c + 1]), ["A", "B"], t, p)
		t = float(S.seconds)
		p = str(S.pos)
		for x in S.beats:
			if x.kind in ["punch", "kick"] and str(x.get("card", "")) != "counter":
				sliced += 1
	if sliced != int(n.strike):
		_fail("%s: turn by turn %d strikes, whole %d" % [tag, sliced, int(n.strike)])


## every card of the content: a take, a stand-in or a listed gap
func _cards() -> void:
	var c: Dictionary = _json(CONTENT)
	var no_take := 0
	for card in c.get("cards", []):
		var row: Dictionary = MDBeatList.card_row(str(card.id), str(card.get("family", "")), str(card.get("kind", "")))
		if not row.has("kind"):
			_fail("card %s has no row" % card.id)
		if str(row.get("move", "")) == "" and str(row.get("gap", "")) == "" and not (str(row.kind) in ["setup", "answer"]):
			_fail("card %s has no take and no listed gap" % card.id)
		if str(row.get("gap", "")) != "":
			no_take += 1
	print("MD CARDS %d cards, %d with a stand-in or no take (listed)" % [(c.get("cards", []) as Array).size(), no_take])
