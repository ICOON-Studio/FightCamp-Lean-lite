extends SceneTree
## Fight2 parity corpus: 96 bouts = 12 ordered distinct-style pairings x plain/level4 builds x seeds 1-4;
## seeds 1-2 think/think, seed 3 think/quick, seed 4 quick/random; plus 8 rules-override bouts.
const Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const DIR := "res://tests/fixtures/fight2/"
const STYLES := ["box", "kick", "wres", "bjj"]
const MAX_PRINT := 20
var failures: int = 0
var bouts: int = 0
var steps: int = 0
var lines: int = 0

func _initialize() -> void:
	print("Population: 12 ordered distinct-style pairings x plain/level4 x seeds 1-4, plus 8 rule overrides (104 total).")
	var fixtures: Array = []
	for a in STYLES:
		for b in STYLES:
			if a != b: fixtures.append(a + "_" + b + ".json")
	fixtures.append("rules.json")
	var only: String = ""
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("only="): only = arg.substr(5)
	for filename in fixtures:
		if only != "" and not filename.contains(only): continue
		var data: Dictionary = _load_json(DIR + filename)
		if data.is_empty():
			_fail(filename, "fixture", -1, "missing/invalid JSON")
			continue
		for bout in data.get("bouts", []):
			_replay(filename, bout)
	print("FIGHT2 MATCH: %d bouts, %d steps, %d lines, %d failures" % [bouts, steps, lines, failures])
	quit(1 if failures != 0 else 0)

func _replay(filename: String, fixture: Dictionary) -> void:
	bouts += 1
	steps += fixture.get("steps", []).size()
	lines += fixture.get("log", []).size()
	var build: String = "level4" if not fixture.get("A", {}).get("perks", []).is_empty() else "plain"
	var label: String = "%s %s v %s %s seed %d" % [filename, fixture.get("A", {}).get("art", "?"), fixture.get("B", {}).get("art", "?"), build, int(fixture.get("seed", 0))]
	var state: Dictionary = Fight.new_fight(fixture.A, fixture.B, int(fixture.seed), fixture.get("rules", {}))
	if state.first != fixture.first:
		_fail(label, "initial", -1, "first %s != fixture %s" % [str(state.first), str(fixture.first)])
		return
	var recorded_steps: Array = fixture.get("steps", [])
	for i in recorded_steps.size():
		var step: Dictionary = recorded_steps[i]
		var opts: Array = Fight.options(state)
		if state.phase == "over":
			_fail(label, "step", i, "engine ended before recorded decision")
			return
		var who: String = Fight.actor(state)
		if who != step.who:
			_fail(label, "step", i, "actor %s != fixture %s\n  GD log tail: %s\n  JS log tail: %s" % [who, str(step.who), _tail(state.log, state.log.size()), _tail(fixture.get("log", []), state.log.size())])
			return
		if not _same(opts, step.opts):
			_fail(label, "step", i, "options differ\n  GD: %s\n  JS: %s\n  GD log tail: %s\n  JS log tail: %s" % [JSON.stringify(opts), JSON.stringify(step.opts), _tail(state.log, state.log.size()), _tail(fixture.get("log", []), state.log.size())])
			return
		Fight.act(state, step.o)
		if state.log.size() != int(step.n):
			_fail(label, "step", i, "log size %d != fixture %d after %s\n  GD log tail: %s\n  JS log tail: %s" % [state.log.size(), int(step.n), JSON.stringify(step.o), _tail(state.log, state.log.size()), _tail(fixture.get("log", []), int(step.n))])
			return
	var expected_log: Array = fixture.get("log", [])
	var common: int = mini(state.log.size(), expected_log.size())
	for line in common:
		if not _same(state.log[line], expected_log[line]):
			_fail(label, "log", line, "first event mismatch\n  JS: %s\n  GD: %s" % [JSON.stringify(expected_log[line]), JSON.stringify(state.log[line])])
			return
	if state.log.size() != expected_log.size():
		var next_event = state.log[common] if common < state.log.size() else null
		_fail(label, "log", common, "length %d != %d; next GD event %s" % [state.log.size(), expected_log.size(), JSON.stringify(next_event)])
		return
	if not _same(state.over, fixture.get("over")):
		_fail(label, "end", recorded_steps.size(), "over differs: %s != %s" % [JSON.stringify(state.over), JSON.stringify(fixture.get("over"))])
		return
	if not _same(state.score, fixture.get("score", [])):
		_fail(label, "end", recorded_steps.size(), "score differs: %s != %s" % [JSON.stringify(state.score), JSON.stringify(fixture.get("score", []))])

func _fail(label: String, stage: String, index: int, message: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL %s %s %d: %s" % [label, stage, index, message])

static func _tail(log: Array, upto: int) -> String:
	var out: Array = []
	for i in range(maxi(0, upto - 5), mini(upto, log.size())):
		out.append(JSON.stringify(log[i]))
	return "\n    " + "\n    ".join(out)

static func _load_json(path: String) -> Dictionary:
	var file := FileAccess.open(path, FileAccess.READ)
	if file == null: return {}
	var value = JSON.parse_string(file.get_as_text())
	return _normalize(value) if typeof(value) == TYPE_DICTIONARY else {}

static func _normalize(value):
	if typeof(value) == TYPE_DICTIONARY:
		var normalized: Dictionary = {}
		for key in value: normalized[key] = _normalize(value[key])
		return normalized
	if typeof(value) == TYPE_ARRAY:
		var normalized_array: Array = []
		for item in value: normalized_array.append(_normalize(item))
		return normalized_array
	if typeof(value) == TYPE_FLOAT and value == floor(value): return int(value)
	return value

static func _same(a, b) -> bool:
	if typeof(a) != typeof(b):
		if (typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT) and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT):
			return float(a) == float(b)
		return false
	if typeof(a) == TYPE_DICTIONARY:
		if a.size() != b.size(): return false
		for key in a:
			if not b.has(key) or not _same(a[key], b[key]): return false
		return true
	if typeof(a) == TYPE_ARRAY:
		if a.size() != b.size(): return false
		for i in a.size():
			if not _same(a[i], b[i]): return false
		return true
	if typeof(a) == TYPE_FLOAT or typeof(a) == TYPE_INT: return float(a) == float(b)
	return a == b
