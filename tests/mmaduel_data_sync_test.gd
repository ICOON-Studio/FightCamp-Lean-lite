extends SceneTree
## MMAPORT3 (S607): the game data copies of Puncher's Chance are the files the rules rounds and the web page use - a later rules round
## cannot leave the game behind. Each assets/data copy must equal its proto/ source byte for byte (CRLF read as LF).
## Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_data_sync_test.gd

const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const PAIRS := [
	["res://assets/data/mmaduel_rules_v14.json", "res://proto/mmaduel/engine/rules_v14.json"],
	["res://assets/data/mmaduel_content_v14.json", "res://proto/mmaduel/engine/content_v14.json"],
	["res://assets/data/mmaduel_rules_v15.json", "res://proto/mmaduel/engine/rules_v15.json"],
	["res://assets/data/mmaduel_content_v15.json", "res://proto/mmaduel/engine/content_v15.json"],
	["res://assets/data/mmaduel_rules_v16.json", "res://proto/mmaduel/engine/rules_v16.json"],   # TOURNEY1: TEST 1.6
	["res://assets/data/mmaduel_content_v16.json", "res://proto/mmaduel/engine/content_v16.json"],
	["res://assets/data/mmaduel_rules_v17.json", "res://proto/mmaduel/engine/rules_v17.json"],   # FIVEFIX1: TEST 1.7
	["res://assets/data/mmaduel_content_v17.json", "res://proto/mmaduel/engine/content_v17.json"],
	["res://assets/data/mmaduel_rules_v18.json", "res://proto/mmaduel/engine/rules_v18.json"],   # DEADTURN2: TEST 1.8
	["res://assets/data/mmaduel_content_v18.json", "res://proto/mmaduel/engine/content_v18.json"],
	["res://assets/data/mmaduel_rules_v19.json", "res://proto/mmaduel/engine/rules_v19.json"],   # CAGE1: TEST 1.9
	["res://assets/data/mmaduel_content_v19.json", "res://proto/mmaduel/engine/content_v19.json"],
	["res://assets/data/mmaduel_rulings.json", "res://proto/mmaduel/engine/rulings.json"],
	["res://assets/data/mmaduel_kd_test.json", "res://proto/mmaduel/engine/kd_test.json"],   # COMEBACK2: TEST 1.5kd
	["res://assets/data/mmaduel_test21.json", "res://proto/mmaduel/engine/test21.json"],   # TEST21: TEST 2.1
	["res://assets/data/fight_hud_layout.json", "res://proto/mmaduel/web/hud_layout.json"],
	["res://assets/data/mmaduel_run_rules.json", "res://proto/mmaduel/engine/run/run_rules.json"],   # MMAPORT4: the Gauntlet
]
## MMAPORT4: the page's own art the game shows (status icons, the show's sprites, the arena, our card paintings, the ring picture),
## each folder of copies equal file for file to its proto source
const DIRS := [
	["res://assets/ui/mmaduel/status/", "res://proto/mmaduel/web/img/status/", ".svg"],
	["res://assets/ui/mmaduel/fx/", "res://proto/mmaduel/web/img/fx/", ".svg"],
	["res://assets/ui/mmaduel/arena/", "res://proto/mmaduel/web/img/arena/", ".svg"],
	["res://assets/ui/mmaduel/cards/", "res://proto/twohands/img/cards_b/", ".webp"],
]
const FILES := [
	["res://assets/ui/mmaduel/arena/ropes.webp", "res://proto/mmaduel/web/img/arena/ropes.webp"],
	["res://assets/ui/mmaduel/arena/ring_bg_c.webp", "res://proto/twohands/img/ring_bg_c.webp"],
]


func _initialize() -> void:
	var bad := 0
	for p in PAIRS:
		var a: String = _read(p[0])
		var b: String = _read(p[1])
		if a == "" or b == "":
			print("FAIL missing ", p[0] if a == "" else p[1])
			bad += 1
		elif a != b:
			print("FAIL %s differs from %s" % p)
			bad += 1
		else:
			print("PASS ", p[0].get_file(), " == ", p[1].get_file())
	var n: int = PAIRS.size()
	var pairs: Array = FILES.duplicate()
	for d in DIRS:
		for fname in DirAccess.get_files_at(d[0]):
			if fname.ends_with(d[2]):
				pairs.append([d[0] + fname, d[1] + fname])
	for p in pairs:
		n += 1
		var a2: PackedByteArray = _bytes(p[0])
		var b2: PackedByteArray = _bytes(p[1])
		if a2.is_empty() or b2.is_empty() or a2 != b2:
			print("FAIL %s differs from %s" % p)
			bad += 1
	# TOURNEY1B: the game plays the rulings as the page (loader.mjs applyRulings): the second answer on every set, the Boxer fix BX2
	# (answer2Feed) on v14 / v15 and off on TEST 1.6 (rules_v16 rulingsSkip)
	for want in [["v14", 1], ["v15", 1], ["v16", 0], ["v17", 0], ["v18", 0], ["v19", 0]]:
		n += 1
		var T: Dictionary = MDContent.load_ruleset(want[0])
		if int(T.get("answersPerTurn", 0)) != 2 or int(T.get("answer2Read", 0)) != 1 or int(T.get("answer2Feed", 0)) != want[1]:
			print("FAIL rulings on %s: answersPerTurn %s answer2Read %s answer2Feed %s (want %d)" % [want[0], T.get("answersPerTurn"), T.get("answer2Read"), T.get("answer2Feed"), want[1]])
			bad += 1
	# DEADTURN2: TEST 1.8 carries the off-range price into the game (MDOdds.stretched reads rules.rangeCost)
	n += 1
	var T18: Dictionary = MDContent.load_ruleset("v18")
	var rc = T18.get("rangeCost")
	if typeof(rc) != TYPE_DICTIONARY or int(rc.get("sta", 0)) < 1 or int(rc.get("hit", 0)) < 1 or MDContent.load_ruleset("v16").has("rangeCost"):
		print("FAIL rangeCost: v18 %s, v16 must have none" % [rc])
		bad += 1
	# CAGE1: TEST 1.9 carries the cage bite into the game (MDCage reads rules.cageBite); no other set has it
	n += 1
	var cb = MDContent.load_ruleset("v19").get("cageBite")
	if typeof(cb) != TYPE_DICTIONARY or int(cb.get("land", 0)) < 1 or int(cb.get("cramp", 0)) < 1 or MDContent.load_ruleset("v18").has("cageBite") or MDContent.load_ruleset("v16").has("cageBite"):
		print("FAIL cageBite: v19 %s, v16 / v18 must have none" % [cb])
		bad += 1
	# KD20: TEST 2.0 (v19kd) = LIVE 1.9 (its cage bite, its rulings) + the knockdown keys of mmaduel_kd_test.json; LIVE 1.9 has none of them
	n += 1
	var T20: Dictionary = MDContent.load_ruleset("v19kd")
	var T19: Dictionary = MDContent.load_ruleset("v19")
	var kdj: Dictionary = MDContent._raw(MDContent.KD_TEST_FILE)
	var kd_ok: bool = not T20.has("error") and typeof(T20.get("cageBite")) == TYPE_DICTIONARY and int(T20.get("answersPerTurn", 0)) == 2
	for k in kdj.get("rules", {}):
		kd_ok = kd_ok and T20.get(k) == kdj.rules[k] and not T19.has(k)
	for k in T19:
		kd_ok = kd_ok and str(T20.get(k)) == str(T19[k])
	if not kd_ok or kdj.get("rules", {}).is_empty():
		print("FAIL v19kd: not v19 + the kd keys (%s)" % [T20.get("error", "")])
		bad += 1
	# TEST21: TEST 2.1 (v19t21) = TEST 2.0 + the keys of mmaduel_test21.json; its content has the Breathe basic, TEST 2.0's has not
	n += 1
	var T21: Dictionary = MDContent.load_ruleset("v19t21")
	var t21j: Dictionary = MDContent._raw(MDContent.T21_FILE)
	var t21_ok: bool = not T21.has("error") and not t21j.get("rules", {}).is_empty()
	for k in t21j.get("rules", {}):
		t21_ok = t21_ok and T21.get(k) == t21j.rules[k] and not T20.has(k)
	for k in T20:
		t21_ok = t21_ok and str(T21.get(k)) == str(T20[k])
	var c21: Dictionary = MDContent.load_content(T21, str(T21._content), str(T21._decks)) if t21_ok else {}
	var c20: Dictionary = MDContent.load_content(T20, str(T20._content), str(T20._decks))
	var breathe_ok: bool = int(t21j.get("rules", {}).get("breathe", 0)) == 0 or (c21.get("basics", []).has("breathe_basic") and not c20.get("basics", []).has("breathe_basic"))
	if not t21_ok or not breathe_ok:
		print("FAIL v19t21: not TEST 2.0 + the test21 keys, or the Breathe basic is wrong (%s)" % [T21.get("error", "")])
		bad += 1
	print("MMADUEL DATA SYNC: %d files, %d different" % [n, bad])
	quit(1 if bad > 0 else 0)


static func _bytes(path: String) -> PackedByteArray:
	var f := FileAccess.open(ProjectSettings.globalize_path(path), FileAccess.READ)
	if f == null:
		return PackedByteArray()
	var b: PackedByteArray = f.get_buffer(f.get_length())
	return b if not path.ends_with(".svg") else b.get_string_from_utf8().replace("\r\n", "\n").to_utf8_buffer()


static func _read(path: String) -> String:
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		var g := FileAccess.open(ProjectSettings.globalize_path(path), FileAccess.READ)
		if g == null:
			return ""
		return g.get_as_text().replace("\r\n", "\n")
	return f.get_as_text().replace("\r\n", "\n")
