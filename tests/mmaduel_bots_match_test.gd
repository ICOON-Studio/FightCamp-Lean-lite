extends SceneTree
## MMAPORT2 (S606): the GDScript MMA Duel bots (scripts/rules/mmaduel/MDBot*.gd) play EXACTLY the bot-v-bot bouts the JS
## bots play. For every bout of every set (tests/fixtures/mmaduel/bots_<set>.json + its parts, made by
## proto/mmaduel/engine/dump/dump_bots.mjs) build the bout from the seed alone, seat two MDBot (seeded hashSeed(seed, 'a' | 'b')
## as v12/run.mjs does), let them answer every question, and compare every log line and the end block. The recorded JS
## decisions are only read to say WHERE a bout first went apart. Also times every LOOKAHEAD commit decision.
## Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_bots_match_test.gd [-- --max N]

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const DIR := "res://tests/fixtures/mmaduel/"
const DATA := "res://assets/data/"
const SETS := ["v12", "v13", "v13_levers", "v14", "v15"]   # MMAPORT3: v14 / v15 = rules file + the owner's rulings
const MAX_PRINT := 25

var failures := 0
var bouts := 0
var lines := 0
var commit_ms: Array = []
var max_bouts := 1 << 30


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	var mi: int = ua.find("--max")
	if mi >= 0 and mi + 1 < ua.size():
		max_bouts = int(ua[mi + 1])
	var t0: int = Time.get_ticks_msec()
	for set_name in SETS:
		var idx: Dictionary = load_json(DIR + "bots_" + set_name + ".json")
		if idx.is_empty():
			_fail("fixture bots_%s missing" % set_name)
			continue
		var tune: Dictionary = idx.tune
		if idx.get("rules_file") != null:
			tune = MDContent.load_tune(DATA + str(idx.rules_file))
			if tune.has("error"):
				_fail("%s: %s" % [set_name, tune.error])
				continue
		if idx.get("rulings") != null:   # MMAPORT3: the owner's rulings on top, as the game loads them
			tune = MDContent.apply_rulings(tune, DATA + str(idx.rulings))
		if idx.get("extra") != null:   # v13_levers: the levers the final ruleset leaves off, switched on
			for k in idx.extra:
				tune[k] = idx.extra[k]
		_tune_parity(set_name, tune, idx.rules)
		var n_set: int = 0
		for part in idx.parts:
			var fx: Dictionary = load_json(DIR + part)
			if fx.is_empty():
				_fail("fixture part %s missing" % part)
				continue
			for b in fx.bouts:
				if n_set >= max_bouts:
					break
				n_set += 1
				_bout(set_name, tune, b)
	commit_ms.sort()
	var med: float = commit_ms[commit_ms.size() / 2] if not commit_ms.is_empty() else 0.0
	var mx: float = commit_ms[-1] if not commit_ms.is_empty() else 0.0
	print("MMADUEL LOOKAHEAD COMMIT: %d decisions, median %.1f ms, max %.1f ms" % [commit_ms.size(), med, mx])
	print("MMADUEL BOTS MATCH: %d bouts, %d lines, %d failures (%d ms)" % [bouts, lines, failures, Time.get_ticks_msec() - t0])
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


func _tune_parity(set_name: String, tune: Dictionary, js: Dictionary) -> void:
	var R: Dictionary = MDContent.rules(tune)
	for key in js:
		if not R.has(key) or not same_num_tree(R[key], js[key]):
			_fail("%s: rules.%s JS %s, GDScript %s" % [set_name, key, str(js[key]), str(R.get(key))])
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


## plays one bout bot v bot from the seed; returns [bout, the first error or ""]
func play(tune: Dictionary, b: Dictionary) -> Array:
	var st: Dictionary = MDRules.new_bout(tune, b.a, b.b, b.seed)
	if st.has("error"):
		return [st, "new_bout: " + str(st.error)]
	var bots: Array = [MDBot.new(b.ka, MDRng.hash_seed([b.seed, "a"]), {}), MDBot.new(b.kb, MDRng.hash_seed([b.seed, "b"]), {})]
	var dec: Array = b.decisions
	var first_diff: String = ""
	var i: int = 0
	while true:
		var p: Dictionary = MDRules.pending(st)
		if p.what == "over":
			break
		if i > dec.size() + 50:
			return [st, "runaway: %d decisions, JS %d" % [i, dec.size()]]
		var bot = bots[p.who]
		var ans = bot.answer(st, p)
		if p.what == "commit" and bot.kind.begins_with("LOOKAHEAD"):
			commit_ms.append(bot.last_ms)
		if first_diff == "":
			if i >= dec.size():
				first_diff = "decision %d (%s by %d): the JS bout had ended" % [i, p.what, p.who]
			elif dec[i].t != p.what or dec[i].who != p.who or not same_num_tree(ans, dec[i].v):
				first_diff = "decision %d: JS %s by %d = %s, GDScript %s by %d = %s" % [i, dec[i].t, dec[i].who,
					JSON.stringify(dec[i].v), p.what, p.who, JSON.stringify(ans)]
		var err: String = ""
		match p.what:
			"commit":
				err = MDRules.commit(st, p.who, ans)
			"read":
				err = MDRules.read(st, p.who, ans)
			"react":
				err = MDRules.react(st, p.who, ans)
			"discard":
				err = MDRules.discard(st, p.who, ans)
		if err != "":
			return [st, "decision %d (%s) refused: %s%s" % [i, p.what, err, ("; first diff " + first_diff) if first_diff != "" else ""]]
		i += 1
	if first_diff == "" and i != dec.size():
		first_diff = "GDScript made %d decisions, JS %d" % [i, dec.size()]
	return [st, first_diff]


func _bout(set_name: String, tune: Dictionary, b: Dictionary) -> void:
	bouts += 1
	var tag: String = "%s %s v %s (%s v %s) seed %d" % [set_name, b.a, b.b, b.ka, b.kb, b.seed]
	lines += b.log.size()
	var r: Array = play(tune, b)
	var st: Dictionary = r[0]
	if st.has("error"):
		_fail("%s: %s" % [tag, r[1]])
		return
	var err: String = compare(st, b, tag)
	if r[1] != "":
		_fail("%s: %s%s" % [tag, r[1], ("\n  " + err) if err != "" else ""])
	elif err != "":
		_fail(err)


static func compare(st: Dictionary, b: Dictionary, tag: String) -> String:
	var mine: Array = MDRules.log(st)
	var theirs: Array = b.log
	for i in theirs.size():
		if i >= mine.size():
			return "%s line %d: JS %s, GDScript has no line" % [tag, i, JSON.stringify(theirs[i])]
		if not same_num_tree(mine[i], theirs[i]):
			return "%s line %d\n  JS: %s\n  GD: %s" % [tag, i, JSON.stringify(theirs[i]), JSON.stringify(mine[i])]
	if mine.size() != theirs.size():
		return "%s: GDScript has %d lines, JS %d" % [tag, mine.size(), theirs.size()]
	var got: Dictionary = MDRules.result(st)
	for key in b.end:
		if not same_num_tree(got.get(key), b.end[key]):
			return "%s end.%s\n  JS: %s\n  GD: %s" % [tag, key, JSON.stringify(b.end[key]), JSON.stringify(got.get(key))]
	return ""
