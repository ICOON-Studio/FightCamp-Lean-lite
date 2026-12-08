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
