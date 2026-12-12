extends SceneTree
## FIGHT2PORT3A: what the fight screen SAYS, worked out by the GDScript port exactly as the page works it out.
## Every fixture bout of tests/fixtures/fight2/view_*.json is rebuilt and replayed with F2Fight.act. At every recorded
## view step (every 4th main decision of a man) each card of his hand is compared, card for card and field for field, with
## what the page said: peek (what it would do now), trap (the warning that it would leave him nothing), helps (what it
## would do for the other cards), costWhy (why it costs what it costs), dmgWhy (why its damage is not the printed one)
## and the name it goes by where the men are. When the bout is over, every log line is written from both seats with
## F2Words.words and compared, and F2Words.tally is compared with the fixture's. Numbers are compared by value (JSON
## gives GDScript floats), texts exactly, null with null. A bout stops at its first difference.
## The last block is a unit check of F2Text: says() at the three places, range_says(), name(), label(), hint(), and that
## F2Fight.clone (which Peek.dry changes) really is a deep copy.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight2_view_match_test.gd [-- --only=<text>]
const Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const Text = preload("res://scripts/rules/fight2/F2Text.gd")
const Peek = preload("res://scripts/rules/fight2/F2Peek.gd")
const Why = preload("res://scripts/rules/fight2/F2Why.gd")
const Words = preload("res://scripts/rules/fight2/F2Words.gd")
const DIR := "res://tests/fixtures/fight2/"
const FIELDS := ["peek", "trap", "helps", "costWhy", "dmgWhy", "name"]
const MAX_PRINT := 20
var failures: int = 0
var bouts: int = 0
var states: int = 0
var cards: int = 0
var lines: int = 0


func _initialize() -> void:
	var only: String = ""
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("only="):
			only = arg.substr(5)
	var files: Array = []
	for filename in DirAccess.get_files_at(DIR):
		if filename.begins_with("view_") and filename.ends_with(".json"):
			if only == "" or filename.contains(only):
				files.append(filename)
	files.sort()
	var loaded: Array = []
	var planned: int = 0
	for filename in files:
		var data: Dictionary = _load_json(DIR + filename)
		if data.is_empty():
			_fail(filename, "fixture", -1, "missing/invalid JSON")
			continue
		loaded.append({"file": filename, "data": data})
		for bout in data.get("bouts", []):
			planned += bout.get("views", []).size() + bout.get("viewsB", []).size()
	print(
		(
			"Population: %d view bouts, %d recorded states: the four styles each against two others (box v wres, box v kick, kick v bjj, kick v wres, wres v bjj, wres v box, bjj v box, bjj v kick), plain decks, contender v champion on seeds 301-308 and amateur v novice on seeds 309-316; every card of a recorded hand (peek, trap, helps, costWhy, dmgWhy, name) and every log line from both seats, plus a unit block over the card words."
			% [_bout_count(loaded), planned]
		)
	)
	for entry in loaded:
		for bout in entry.data.get("bouts", []):
			_replay(str(entry.file), bout)
	_unit()
	print(
		(
			"FIGHT2 VIEW: %d bouts, %d states, %d card views, %d log lines, %d failures"
			% [bouts, states, cards, lines, failures]
		)
	)
	quit(1 if failures != 0 else 0)


static func _bout_count(loaded: Array) -> int:
	var n: int = 0
	for entry in loaded:
		n += entry.data.get("bouts", []).size()
	return n


## One bout: rebuild it, and before each recorded pick take the recorded view (if this step has one).
func _replay(filename: String, fixture: Dictionary) -> void:
	bouts += 1
	var seed: int = int(fixture.get("seed", 0))
	var minds: Array = fixture.get("minds", ["?", "?"])
	var label: String = (
		"%s %s v %s seed %d %s v %s"
		% [
			filename,
			str(fixture.A.get("art", "?")),
			str(fixture.B.get("art", "?")),
			seed,
			str(minds[0]),
			str(minds[1])
		]
	)
	var by_step: Dictionary = {}
	for seat_views in [["A", fixture.get("views", [])], ["B", fixture.get("viewsB", [])]]:
		for view in seat_views[1]:
			by_step[int(view.get("step", -1))] = [str(seat_views[0]), view]
	var state: Dictionary = Fight.new_fight(fixture.A, fixture.B, seed, fixture.get("rules", {}))
	if state.first != fixture.first:
		_fail(
			label, "initial", -1, "first %s != fixture %s" % [str(state.first), str(fixture.first)]
		)
		return
	var steps: Array = fixture.get("steps", [])
	for i in steps.size():
		if state.phase == "over":
			_fail(label, "step", i, "engine ended before the recorded decision")
			return
		if by_step.has(i):
			if not _view(label, i, str(by_step[i][0]), state, by_step[i][1]):
				return
		Fight.act(state, steps[i].o)
	if state.phase != "over":
		_fail(label, "end", steps.size(), "engine did not end (%s)" % str(state.phase))
		return
	_lines(label, fixture, state)
	_tally(label, fixture, state)


## The hand of one man at one recorded state, card for card.
func _view(label: String, step: int, seat: String, state: Dictionary, view: Dictionary) -> bool:
	states += 1
	var hand: Array = state.f[seat].hand
	var recorded: Array = view.get("cards", [])
	var at: String = Fight.where(state, seat)
	if hand.size() != recorded.size():
		_fail(
			label,
			"view",
			step,
			"%s holds %d cards, the page shows %d" % [seat, hand.size(), recorded.size()]
		)
		return false
	for k in recorded.size():
		var want: Dictionary = recorded[k]
		var card: Dictionary = hand[k]
		cards += 1
		if int(card.u) != int(want.u) or str(card.id) != str(want.id):
			_fail(
				label,
				"view",
				step,
				(
					"card %d of %s: GD u %d %s != page u %d %s"
					% [k, seat, int(card.u), str(card.id), int(want.u), str(want.id)]
				)
			)
			return false
		var got: Dictionary = {
			"peek": Peek.peek(state, seat, card),
			"trap": Peek.trap(state, seat, card),
			"helps": Peek.helps(state, seat, card),
			"costWhy": Why.cost_why(state, seat, card),
			"dmgWhy": Why.dmg_why(state, seat, card),
			"name": Text.name(card.id, at),
		}
		got.helps = _keys_as_text(got.helps)
		for field in FIELDS:
			if not _same(got[field], want.get(field)):
				_fail(
					label,
					"view",
					step,
					(
						"%s card %s (u %d) %s:\n    GD: %s\n    JS: %s"
						% [
							seat,
							str(card.id),
							int(card.u),
							field,
							JSON.stringify(got[field]),
							JSON.stringify(want.get(field))
						]
					)
				)
				return false
	return true


## Every log line of the finished bout, from A's seat and from B's seat.
func _lines(label: String, fixture: Dictionary, state: Dictionary) -> bool:
	var recorded: Array = fixture.get("lines", [])
	var names: Dictionary = fixture.get("names", {})
	if state.log.size() != recorded.size():
		_fail(
			label,
			"lines",
			state.log.size(),
			"the log has %d lines, the page said %d" % [state.log.size(), recorded.size()]
		)
		return false
	for i in recorded.size():
		lines += 1
		var got: Array = [
			Words.words(state.log[i], "A", names), Words.words(state.log[i], "B", names)
		]
		if not _same(got, recorded[i]):
			_fail(
				label,
				"lines",
				i,
				(
					"log line %d:\n    GD: %s\n    JS: %s\n    event: %s"
					% [
						i,
						JSON.stringify(got),
						JSON.stringify(recorded[i]),
						JSON.stringify(state.log[i])
					]
				)
			)
			return false
	return true


## The end screen's numbers: damage done, the tightest Lock, and the best turn.
func _tally(label: String, fixture: Dictionary, state: Dictionary) -> void:
	var page: Dictionary = fixture.get("tally", {})
	for seat in ["A", "B"]:
		var got: Dictionary = Words.tally(state, seat)
		if _same(got, page.get(seat)):
			continue
		_fail(
			label,
			"tally",
			-1,
			(
				"%s:\n    GD: %s\n    JS: %s"
				% [seat, JSON.stringify(got), JSON.stringify(page.get(seat))]
			)
		)
		return


## F2Text on its own: the words every card and every tooltip is built from.
func _unit() -> void:
	var cross: Dictionary = Text.card("cross")  # under text, top name, feet name
	_check(
		Text.says(cross, "feet") == "3 to the head. Costs 1 less straight after a Jab.",
		"says cross feet"
	)
	_check(Text.says(cross, "top") == "3 to the head.", "says cross top")
	_check(
		(
			Text.says(cross, "under")
			== "Elbow from your back: 1 to the head. Your next Get Up this turn costs 1 less."
		),
		"says cross under"
	)
	var jab: Dictionary = Text.card("jab")  # no under text: underneath he reads the ground words
	_check(
		Text.says(jab, "under") == "1 to the head, draw a card.",
		"says jab under reads the ground words"
	)
	var superman: Dictionary = Text.card("superman-punch")  # its ground text is "-"
	_check(Text.says(superman, "top") == "-", "says superman top is -")
	_check(
		(
			Text.says(superman, "feet")
			== "A leap from long or mid range: 4 to the head. From long range you land at mid. After a kick that landed it costs 1."
		),
		"says superman feet"
	)
	_check(Text.range_says("clinch") == "Only while you hold him in the clinch.", "range clinch")
	_check(Text.range_says("feet") == "Only standing up.", "range feet")
	_check(
		(
			Text.range_says("mid, close")
			== "Only from mid or close range. Step in or back to change it."
		),
		"range mid, close"
	)
	_check(Text.name("cross") == "Cross", "name cross")
	_check(Text.name("cross", "feet") == "Cross", "name cross feet has no other name")
	_check(Text.name("cross", "top") == "Straight Down", "name cross top")
	_check(Text.name("cross", "under") == "Elbow from Below", "name cross under")
	_check(Text.name("jab", "top") == "Short Punch", "name jab top")
	_check(Text.name("slip", "top") == "Frame", "name slip top")
	_check(Text.name("") == null, "name of an empty id is null")
	_check(Text.name(null) == null, "name of null is null")
	_check(
		Text.label("Attack") == "Aimed at him. He may play an Answer to stop it.", "label Attack"
	)
	_check(Text.label("no answer") == "He cannot stop this one.", "label no answer")
	_check(Text.label("nonsense") == null, "label of an unknown key is null")
	_check(
		(
			Text.label_his("Answer")
			== "He plays it in YOUR turn, to stop your attack. It stays in his hand."
		),
		"label_his Answer"
	)
	_check(Text.hint("shot") == "He SHOOTS for a takedown", "hint shot")
	_check(Text.hint("shrimp") == "He SLIDES OUT from under you", "hint shrimp")
	_check(Text.perks().size() == 14, "14 perks")
	_check(Text.attrs().size() == 5, "5 attributes")
	# F2Fight.clone is a deep copy, and Peek.dry changes the copy only
	var state: Dictionary = Fight.new_fight(
		{"name": "A", "art": "box", "deck": ["jab", "cross"]},
		{"name": "B", "art": "box", "deck": ["jab", "cross"]},
		1
	)
	var crit: int = int(state.R["crit"])
	var hp: int = int(state.f.A.hp)
	var copy: Dictionary = Peek.dry(state)
	copy.R["crit"] = 12345
	copy.f.A.hp = 1
	_check(int(state.R["crit"]) == crit and int(state.f.A.hp) == hp, "dry() changes the copy only")


func _check(ok: bool, what: String) -> void:
	if not ok:
		_fail("unit", "F2Text/F2Peek", -1, what)


func _fail(label: String, stage: String, index: int, message: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL %s %s %d: %s" % [label, stage, index, message])


## a card number u as the text the JSON fixture carries ("9"), so helps() keys compare by value
static func _keys_as_text(d: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	for key in d:
		out[str(key)] = d[key]
	return out


static func _load_json(path: String) -> Dictionary:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null:
		return {}
	var value = JSON.parse_string(file.get_as_text())
	return _normalize(value) if typeof(value) == TYPE_DICTIONARY else {}


static func _normalize(value):
	if typeof(value) == TYPE_DICTIONARY:
		var normalized: Dictionary = {}
		for key in value:
			normalized[key] = _normalize(value[key])
		return normalized
	if typeof(value) == TYPE_ARRAY:
		var normalized_array: Array = []
		for item in value:
			normalized_array.append(_normalize(item))
		return normalized_array
	if typeof(value) == TYPE_FLOAT and value == floor(value):
		return int(value)
	return value


static func _same(a, b) -> bool:
	if typeof(a) != typeof(b):
		if (
			(typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT)
			and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT)
		):
			return float(a) == float(b)
		return false
	if typeof(a) == TYPE_DICTIONARY:
		if a.size() != b.size():
			return false
		for key in a:
			if not b.has(key) or not _same(a[key], b[key]):
				return false
		return true
	if typeof(a) == TYPE_ARRAY:
		if a.size() != b.size():
			return false
		for i in a.size():
			if not _same(a[i], b[i]):
				return false
		return true
	if typeof(a) == TYPE_FLOAT or typeof(a) == TYPE_INT:
		return float(a) == float(b)
	return a == b
