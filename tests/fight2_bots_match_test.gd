extends SceneTree
## Fight2 bots parity: the GDScript bots (scripts/rules/fight2/F2Bots.gd) pick exactly what the JS bots picked.
## Every fixture bout is replayed with one generator MDRng.make_rng(seed * 31 + 7) shared by both sides (as sim.mjs does);
## for every step the bot of that side chooses, its pick (k and u) is compared with the recorded o, then act.
## think in GDScript is slow: bouts with a thinking bot (think/amateur/contender/champion) stop after the first 60
## decisions of each bout; quick/random bouts play out. A bout stops at its first difference.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight2_bots_match_test.gd [-- --only=<text>]
const Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots = preload("res://scripts/rules/fight2/F2Bots.gd")
const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")
const DIR := "res://tests/fixtures/fight2/"
const STYLES := ["box", "kick", "wres", "bjj"]
const THINKING := ["think", "amateur", "contender", "champion"]
const MAX_PRINT := 20
var failures: int = 0
var bouts: int = 0
var picks: int = 0


func _initialize() -> void:
	print(
		"Population: 12 ordered distinct-style pairings x plain/level4 x seeds 1-4, plus 8 rule overrides, plus 8 mixed-mind bouts (112 total). Bouts with a thinking bot (think/amateur/contender/champion) stop after the first 60 decisions; quick/random bouts play out."
	)
	var fixtures: Array = []
	for a in STYLES:
		for b in STYLES:
			if a != b:
				fixtures.append(a + "_" + b + ".json")
	fixtures.append("rules.json")
	fixtures.append("minds.json")
	var only: String = ""
	for arg in OS.get_cmdline_user_args():
		if arg.begins_with("only="):
			only = arg.substr(5)
	for filename in fixtures:
		if only != "" and not filename.contains(only):
			continue
		var data: Dictionary = _load_json(DIR + filename)
		if data.is_empty():
			_fail(filename, "fixture", -1, "missing/invalid JSON")
			continue
		for bout in data.get("bouts", []):
			_replay(filename, bout)
	print("FIGHT2 BOTS: %d bouts, %d picks, %d failures" % [bouts, picks, failures])
	quit(1 if failures != 0 else 0)


## The seed bot schedule of tools/fight2/dump_fixtures.mjs (minds.json carries its own minds).
static func _bots_for(seed: int) -> Array:
	if seed <= 2:
		return ["think", "think"]
	if seed == 3:
		return ["think", "quick"]
	return ["quick", "random"]


func _replay(filename: String, fixture: Dictionary) -> void:
	bouts += 1
	var seed: int = int(fixture.get("seed", 0))
	var minds: Array = fixture.get("minds", _bots_for(seed))
	var bot_a: String = str(minds[0])
	var bot_b: String = str(minds[1])
	var capped: bool = THINKING.has(bot_a) or THINKING.has(bot_b)
	var stopped_at_cap: bool = false
	var build: String = (
		"level4" if not fixture.get("A", {}).get("perks", []).is_empty() else "plain"
	)
	var label: String = (
		"%s %s v %s %s seed %d %s v %s"
		% [
			filename,
			str(fixture.get("A", {}).get("art", "?")),
			str(fixture.get("B", {}).get("art", "?")),
			build,
			seed,
			bot_a,
			bot_b
		]
	)
	var state: Dictionary = Fight.new_fight(fixture.A, fixture.B, seed, fixture.get("rules", {}))
	if state.first != fixture.first:
		_fail(
			label, "initial", -1, "first %s != fixture %s" % [str(state.first), str(fixture.first)]
		)
		return
	var rng: Dictionary = MDRng.make_rng(seed * 31 + 7)
	var recorded_steps: Array = fixture.get("steps", [])
	for i in recorded_steps.size():
		if capped and i >= 60:
			stopped_at_cap = true
			break
		var step: Dictionary = recorded_steps[i]
		if state.phase == "over":
			_fail(label, "step", i, "engine ended before recorded decision")
			return
		var who: String = Fight.actor(state)
		if who != step.who:
			_fail(label, "step", i, "actor %s != fixture %s" % [who, str(step.who)])
			return
		var opts: Array = Fight.options(state)
		if not _same(opts, step.opts):
			_fail(
				label,
				"step",
				i,
				(
					"options differ\n  GD: %s\n  JS: %s"
					% [JSON.stringify(opts), JSON.stringify(step.opts)]
				)
			)
			return
		var bot_name: String = bot_a if who == "A" else bot_b
		var picked: Dictionary = Bots.mind(bot_name, state, rng)
		picks += 1
		var expected: Dictionary = step.o
		if not _same_pick(picked, expected):
			_fail(
				label,
				"step",
				i,
				(
					"pick differs bot %s\n  GD: %s\n  JS: %s\n  options: %s"
					% [
						bot_name,
						JSON.stringify(picked),
						JSON.stringify(expected),
						JSON.stringify(opts)
					]
				)
			)
			return
		Fight.act(state, picked)
	if stopped_at_cap:
		return
	var expected_log: Array = fixture.get("log", [])
	var common: int = mini(state.log.size(), expected_log.size())
	for line in common:
		if not _same(state.log[line], expected_log[line]):
			_fail(
				label,
				"log",
				line,
				(
					"first event mismatch\n  JS: %s\n  GD: %s"
					% [JSON.stringify(expected_log[line]), JSON.stringify(state.log[line])]
				)
			)
			return
	if state.log.size() != expected_log.size():
		var next_event = state.log[common] if common < state.log.size() else null
		_fail(
			label,
			"log",
			common,
			(
				"length %d != %d; next GD event %s"
				% [state.log.size(), expected_log.size(), JSON.stringify(next_event)]
			)
		)
		return
	if not _same(state.over, fixture.get("over")):
		_fail(
			label,
			"end",
			recorded_steps.size(),
			(
				"over differs: %s != %s"
				% [JSON.stringify(state.over), JSON.stringify(fixture.get("over"))]
			)
		)
		return
	if not _same(state.score, fixture.get("score", [])):
		_fail(
			label,
			"end",
			recorded_steps.size(),
			(
				"score differs: %s != %s"
				% [JSON.stringify(state.score), JSON.stringify(fixture.get("score", []))]
			)
		)


func _fail(label: String, stage: String, index: int, message: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL %s %s %d: %s" % [label, stage, index, message])


static func _same_pick(a: Dictionary, b: Dictionary) -> bool:
	return _same(a.get("k"), b.get("k")) and _same(a.get("u"), b.get("u"))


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
