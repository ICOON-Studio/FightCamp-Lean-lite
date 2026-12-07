extends SceneTree
## MMAPORT3 (S607): the game data copies of Puncher's Chance are the files the rules rounds and the web page use - a later rules round
## cannot leave the game behind. Each assets/data copy must equal its proto/ source byte for byte (CRLF read as LF).
## Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_data_sync_test.gd

const PAIRS := [
	["res://assets/data/mmaduel_rules_v14.json", "res://proto/mmaduel/engine/rules_v14.json"],
	["res://assets/data/mmaduel_content_v14.json", "res://proto/mmaduel/engine/content_v14.json"],
	["res://assets/data/mmaduel_rules_v15.json", "res://proto/mmaduel/engine/rules_v15.json"],
	["res://assets/data/mmaduel_content_v15.json", "res://proto/mmaduel/engine/content_v15.json"],
	["res://assets/data/mmaduel_rulings.json", "res://proto/mmaduel/engine/rulings.json"],
	["res://assets/data/fight_hud_layout.json", "res://proto/mmaduel/web/hud_layout.json"],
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
	print("MMADUEL DATA SYNC: %d files, %d different" % [PAIRS.size(), bad])
	quit(1 if bad > 0 else 0)


static func _read(path: String) -> String:
	var f := FileAccess.open(path, FileAccess.READ)
	if f == null:
		var g := FileAccess.open(ProjectSettings.globalize_path(path), FileAccess.READ)
		if g == null:
			return ""
		return g.get_as_text().replace("\r\n", "\n")
	return f.get_as_text().replace("\r\n", "\n")
