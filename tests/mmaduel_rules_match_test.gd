extends SceneTree
## MMAPORT1 (S606): the GDScript MMA Duel v1.2 rules (scripts/rules/mmaduel) play EXACTLY the bouts the JS engine
## plays. For every bout of every fixture set (tests/fixtures/mmaduel/<set>.json + its parts, made by
## proto/mmaduel/engine/dump/dump_fixtures.mjs) build the bout with the set's TUNE, answer every recorded question in
## order (commit / read / react / discard; each commit also checks legal_plans' count and hash against the JS
## enumeratePlans), and compare every log line field for field and the end block. Also TUNE parity: the JS rules of
## the set equal MDContent.rules(tune) key for key.
## Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_rules_match_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const SETS := ["v12", "all3_spec", "v13", "v14", "v15", "v15kd", "v18", "v19", "v19kd", "v19t21"]   # MMAPORT3: v14 / v15 = rules file + the owner's rulings; COMEBACK2: v15kd = TEST 1.5kd; DEADTURN2: v18 = TEST 1.8 (the off-range price)
const DATA := "res://assets/data/"
const MAX_PRINT := 25

var failures := 0
var bouts := 0
var lines := 0
var plan_checks := 0


func _initialize() -> void:
	var t0: int = Time.get_ticks_msec()
	for set_name in SETS:
		var idx: Dictionary = load_json(DIR + set_name + ".json")
		if idx.is_empty():
			_fail("fixture %s missing" % set_name)
			continue
		var tune: Dictionary = idx.tune
		if idx.get("rules_file") != null:   # MMAPORT2: v13 plays from the game-data ruleset file, not the index's copy
			tune = MDContent.load_tune(DATA + str(idx.rules_file))
			if tune.has("error"):
				_fail("%s: %s" % [set_name, tune.error])
				continue
		if idx.get("rulings") != null:   # MMAPORT3: the owner's rulings on top, as the game loads them
			tune = MDContent.apply_rulings(tune, DATA + str(idx.rulings))
			if tune.has("error"):
				_fail("%s: %s" % [set_name, tune.error])
				continue
		if idx.get("test_set") != null:   # COMEBACK2: the TEST set's knockdown keys on top, as the game loads them; TEST21: a list of files, in order
			for ts in (idx.test_set if typeof(idx.test_set) == TYPE_ARRAY else [idx.test_set]):
				tune = MDContent.apply_test_set(tune, DATA + str(ts))
				if tune.has("error"):
					_fail("%s: %s" % [set_name, tune.error])
				continue
		_tune_parity(set_name, tune, idx.rules)
		for part in idx.parts:
			var fx: Dictionary = load_json(DIR + part)
			if fx.is_empty():
				_fail("fixture part %s missing" % part)
				continue
			for b in fx.bouts:
				_bout(set_name, tune, b)
	print("MMADUEL MATCH: %d bouts, %d lines, %d failures (%d plan lists checked, %d ms)" % [bouts, lines, failures, plan_checks, Time.get_ticks_msec() - t0])
	quit(1 if failures > 0 else 0)


static func load_json(path: String) -> Dictionary:
	var txt: String = FileAccess.get_file_as_string(path)
	if txt.is_empty():
		return {}
	var v = JSON.parse_string(txt)
	return MDContent.norm(v) if typeof(v) == TYPE_DICTIONARY else {}


func _fail(msg: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL ", msg)


## the JS rules of the set (content.rules) v MDContent.rules(tune): every JS key equal; a GDScript-only key must be an
## arm flag that is off (false / 0), e.g. stakesSpecOnly on the v12 set.
func _tune_parity(set_name: String, tune: Dictionary, js: Dictionary) -> void:
	var R: Dictionary = MDContent.rules(tune)
	for key in js:
		if not R.has(key):
			_fail("%s: rules.%s is in the JS but not in MDContent" % [set_name, key])
		elif not same_num_tree(R[key], js[key]):
			_fail("%s: rules.%s JS %s, GDScript %s" % [set_name, key, str(js[key]), str(R[key])])
	for key in R:
		if not js.has(key) and R[key]:
			_fail("%s: rules.%s = %s in MDContent, missing in the JS" % [set_name, key, str(R[key])])


static func same_num_tree(a, b) -> bool:
	if typeof(a) == TYPE_ARRAY or typeof(b) == TYPE_ARRAY:
		if typeof(a) != TYPE_ARRAY or typeof(b) != TYPE_ARRAY or a.size() != b.size():
			return false
		for i in a.size():
			if not same_num_tree(a[i], b[i]):
				return false
		return true
	if typeof(a) == TYPE_DICTIONARY or typeof(b) == TYPE_DICTIONARY:
		if typeof(a) != TYPE_DICTIONARY or typeof(b) != TYPE_DICTIONARY or a.size() != b.size():
			return false
		for k in a:
			if not b.has(k) or not same_num_tree(a[k], b[k]):
				return false
		return true
	if (typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT) and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT):
		return float(a) == float(b)
	return typeof(a) == typeof(b) and a == b


## planKey of dump_fixtures.mjs: "iid:zone iid:zone|..." (the pass [] is the first, empty, entry)
static func plan_key(plans: Array) -> String:
	var outer: PackedStringArray = []
	for p in plans:
		var inner: PackedStringArray = []
		for x in p:
			inner.append(str(x.iid) + ":" + (str(x.zone) if x.zone != null else ""))
		outer.append(" ".join(inner))
	return "|".join(outer)


## replays one recorded bout; returns [bout state, the first replay error or ""]
func replay(tune: Dictionary, b: Dictionary, tag: String) -> Array:
	var st: Dictionary = MDRules.new_bout(tune, b.a, b.b, b.seed)
	if st.has("error"):
		return [st, "new_bout: " + str(st.error)]
	var dec: Array = b.decisions
	for i in dec.size():
		var d: Dictionary = dec[i]
		var p: Dictionary = MDRules.pending(st)
		if p.what != d.t or p.who != d.who:
			return [st, "decision %d is %s by %d but the bout waits for %s by %d" % [i, d.t, d.who, p.what, p.who]]
		var err: String = ""
		match d.t:
			"commit":
				var plans: Array = MDRules.legal_plans(st, d.who)
				plan_checks += 1
				var h: int = MDRng.hash_seed([plan_key(plans)])
				if plans.size() != d.np or h != d.ph:
					_fail("%s decision %d: legal_plans %d (hash %d), JS %d (hash %d)" % [tag, i, plans.size(), h, d.np, d.ph])
				err = MDRules.commit(st, d.who, d.v)
			"read":
				err = MDRules.read(st, d.who, d.v)
			"react":
				err = MDRules.react(st, d.who, d.v)
			"discard":
				err = MDRules.discard(st, d.who, d.v)
		if err != "":
			return [st, "decision %d (%s): %s" % [i, d.t, err]]
	if MDRules.pending(st).what != "over":
		return [st, "decisions ran out, the bout waits for %s" % MDRules.pending(st).what]
	return [st, ""]


func _bout(set_name: String, tune: Dictionary, b: Dictionary) -> void:
	bouts += 1
	var tag: String = "%s %s v %s (%s v %s) seed %d" % [set_name, b.a, b.b, b.ka, b.kb, b.seed]
	lines += b.log.size()
	var r: Array = replay(tune, b, tag)
	var st: Dictionary = r[0]
	if r[1] != "":
		_fail("%s: %s" % [tag, r[1]])
	if st.has("error"):
		return
	var err: String = compare(st, b, tag)
	if err != "":
		_fail(err)


## the first difference between the GDScript bout and the recorded JS bout ('' = none)
static func compare(st: Dictionary, b: Dictionary, tag: String) -> String:
	var mine: Array = MDRules.log(st)
	var theirs: Array = b.log
	for i in theirs.size():
		if i >= mine.size():
			return "%s line %d: JS %s, GDScript has no line" % [tag, i, JSON.stringify(theirs[i])]
		if not same_num_tree(mine[i], theirs[i]):
			return "%s line %d\n  JS: %s\n  GD: %s" % [tag, i, JSON.stringify(theirs[i]), JSON.stringify(mine[i])]
	if mine.size() != theirs.size():
		return "%s: GDScript has %d lines, JS %d (next GD %s)" % [tag, mine.size(), theirs.size(), JSON.stringify(mine[theirs.size()])]
	var got: Dictionary = MDRules.result(st)
	for key in b.end:
		if not same_num_tree(got.get(key), b.end[key]):
			return "%s end.%s\n  JS: %s\n  GD: %s" % [tag, key, JSON.stringify(b.end[key]), JSON.stringify(got.get(key))]
	return ""
