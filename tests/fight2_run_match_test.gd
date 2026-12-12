extends SceneTree
## Fight2 run parity: replay every recorded JS run call against F2Run.gd.
## Each result AND the complete run after every call must match; calls include refused moves, all four pick kinds,
## point spending, perks, retry after a loss, ready/next, and the final win. Fixtures: 4 styles x seeds 1-3.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight2_run_match_test.gd
const Run = preload("res://scripts/rules/fight2/F2Run.gd")
const Builds = preload("res://scripts/rules/fight2/F2Builds.gd")
const DIR := "res://tests/fixtures/fight2/runs.json"
const MAX_PRINT := 30
var failures: int = 0
var calls: int = 0


func _initialize() -> void:
	var fixture: Dictionary = _load_json(DIR)
	if fixture.is_empty():
		_fail("fixture", -1, "missing/invalid runs.json")
		print("FIGHT2 RUN: 0 runs, 0 calls, %d failures" % failures)
		quit(1)
		return
	var expected_tables: Dictionary = fixture.get("tables", {})
	if not _same(expected_tables, _tables()):
		_fail(
			"tables",
			-1,
			"BOUTS/PTS/PERK_AT/MAXPT/MINDECK/RANK/MIND/RANKSAYS differ from fight2_run.json"
		)
	_check_builds()
	for record in fixture.get("runs", []):
		_replay(record)
	print(
		(
			"FIGHT2 RUN: %d runs, %d calls, %d failures"
			% [fixture.get("runs", []).size(), calls, failures]
		)
	)
	quit(1 if failures != 0 else 0)


static func _tables() -> Dictionary:
	var d: Dictionary = Run.data()
	var out: Dictionary = {}
	for k in ["BOUTS", "PTS", "PERK_AT", "MAXPT", "MINDECK", "RANK", "MIND", "RANKSAYS"]:
		out[k] = d.get(k)
	return out


func _check_builds() -> void:
	var d: Dictionary = Run.data()
	var starts: Dictionary = d.get("START", {})
	var builds: Dictionary = d.get("BUILDS", {})
	var stats: Array = d.get("STATS", [])
	for art in d.get("ARTS", []):
		var deck: Array = []
		deck.append_array(starts.get(art, []))
		deck.append_array(starts.get("any", []))
		if not _same(Builds.deck_of(str(art)), deck):
			_fail(str(art), -1, "deck_of differs from START")
		var b: Dictionary = builds.get(art, {})
		var attrs: Dictionary = {}
		for stat in stats:
			attrs[stat] = 4 + int(b.get("attrs", {}).get(stat, 0))
		var expected: Dictionary = {
			"name": art,
			"art": art,
			"deck": deck + b.get("extra", []),
			"attrs": attrs,
			"perks": [b.perk]
		}
		if not _same(Builds.fighter(str(art)), expected):
			_fail(str(art), -1, "fighter differs from BUILDS and START")


func _replay(record: Dictionary) -> void:
	var run: Dictionary = {}
	var label: String = "%s seed %s" % [str(record.get("me", "?")), str(record.get("seed", "?"))]
	for i in record.get("calls", []).size():
		var call: Dictionary = record.calls[i]
		var op: String = str(call.get("op", ""))
		var args: Array = call.get("args", [])
		var got = null
		match op:
			"newRun":
				got = Run.new_run(str(args[0]), int(args[1]))
				run = got
			"foe":
				got = Run.foe(run)
			"man":
				got = Run.man(run)
			"result":
				got = Run.result(run, bool(args[0]))
			"offer":
				got = Run.offer(run)
			"take":
				got = Run.take(run, args[0])
			"spend":
				got = Run.spend(run, str(args[0]), int(args[1]))
			"perk":
				got = Run.perk(run, str(args[0]))
			"ready":
				got = Run.ready(run)
			"next":
				got = Run.next(run)
			_:
				_fail(label, i, "unknown operation %s" % op)
				return
		calls += 1
		if not _same(got, call.get("ret")):
			_fail(
				label,
				i,
				(
					"%s return differs\n  GD: %s\n  JS: %s"
					% [op, JSON.stringify(got), JSON.stringify(call.get("ret"))]
				)
			)
			return
		if not _same(run, call.get("run")):
			_fail(
				label,
				i,
				(
					"%s run differs\n  GD: %s\n  JS: %s"
					% [op, JSON.stringify(run), JSON.stringify(call.get("run"))]
				)
			)
			return


func _fail(label: String, index: int, message: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL %s call %d: %s" % [label, index, message])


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
