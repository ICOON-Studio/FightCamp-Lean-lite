extends SceneTree
## OVERHAND1 (S597): the overhand card plays its OWN pictures. Until S597 every overhand run of the fight4 screen borrowed the
## rear hook's frames (Fight4Pics "same_as"); the take is now keyed in Cascadeur from the owner's words ("leaning his body in
## and the punch coming from out and above behind him", docs/OVERHAND1_RESULT.md) and its runs rendered like every punch's.
## For every overhand punch run (both corners; landed / blocked / missed at Long, Mid and Close; the short one):
## - the .exe table plays the run's own frames (not a rear hook's), every frame is on disk, the contact is a frame;
## - both one-man layer rows exist (the trade and answer scenes are drawn from them);
## - the web table names the overhand take and the picture gate passed on the contact frame (a landed glove ON the head,
##   a blocked one on the block, a missed one clear) - the render refuses to ship a contact that fails;
## - the landed contact frame is not the rear hook's picture.
##   <godot> --headless --audio-driver Dummy --path . --script res://tests/fight4_overhand_runs_test.gd

const Pics := preload("res://scripts/ui/fight4/Fight4Pics.gd")
const LayerData := preload("res://scripts/ui/fight4/Fight4LayerData.gd")
const PicsW := preload("res://scripts/ui/fight4/Fight4PicsW.gd")
const LayerDataW := preload("res://scripts/ui/fight4/Fight4LayerDataW.gd")
const WEB := "res://proto/twohands/img/anim/frames.json"
const TAKE := "animo_Overhand"

var _fails := 0
var _checks := 0


func _ok(c: bool, what: String) -> void:
	_checks += 1
	if not c:
		_fails += 1
		print("FAIL ", what)


func _initialize() -> void:
	var names: Array = []
	for col in ["red", "blue"]:
		for res in ["landed", "blocked", "missed"]:
			for sfx in ["", "_r2", "_r1"]:
				names.append("%s_overhand_%s%s" % [col, res, sfx])
		names.append("%s_overhand_short" % col)
	var web: Variant = JSON.parse_string(FileAccess.get_file_as_string(WEB))
	_ok(web is Dictionary and (web as Dictionary).has("runs"), "the web table parses")
	var wr: Dictionary = (web as Dictionary).get("runs", {}) if web is Dictionary else {}
	for n in names:
		_ok(Pics.RUNS.has(n), "%s: in the .exe run table" % n)
		if not Pics.RUNS.has(n):
			continue
		var row: Array = Pics.RUNS[n]
		_ok(str(row[0]) == n, "%s: plays its own frames (was %s)" % [n, str(row[0])])
		var times: Array = row[2]
		_ok(int(row[1]) >= 0 and int(row[1]) < times.size(), "%s: the contact %d is one of its %d frames" % [n, int(row[1]), times.size()])
		for i in times.size():
			_ok(ResourceLoader.exists(Pics.DIR + "%s_%d.webp" % [n, i]), "%s: frame %d on disk" % [n, i])
		for side in ["blue", "red"]:
			_ok(LayerData.RUNS.has("%s_%s" % [n, side]), "%s: the %s man's layer row" % [n, side])
		var w: Dictionary = wr.get(n, {})
		_ok(not w.has("same_as"), "%s: the web row is its own (no same_as)" % n)
		_ok(str(w.get("clip", "")) == TAKE, "%s: made with %s (got %s)" % [n, TAKE, str(w.get("clip", ""))])
		# anim_web.py copies a run to the web only when its contact frame passed the picture gate (a failed run is SKIPPED and
		# keeps no row), so a row of its own made with the take is the pass; a gate_fails left in a row would be a fail.
		_ok(w.has("files") and (w.get("gate_fails", []) as Array).is_empty(), "%s: the contact frame passed the picture gate %s" % [n, str(w.get("gate_fails", "no web row"))])
		if n.contains("_landed"):
			var mine: Image = (load(Pics.DIR + "%s_%d.webp" % [n, int(row[1])]) as Texture2D).get_image()
			var rh: String = str(n).replace("_overhand_", "_rear_hook_")
			if Pics.RUNS.has(rh) and mine != null:
				var theirs: Image = (load(Pics.DIR + "%s_%d.webp" % [rh, int(Pics.RUNS[rh][1])]) as Texture2D).get_image()
				_ok(theirs == null or theirs.get_size() != mine.get_size() or theirs.get_data() != mine.get_data(), "%s: its contact is not the rear hook's picture" % n)
	# the women's set (assets/fight4/women): the same runs, their own frames and both women's layer rows
	for n in names:
		_ok(PicsW.RUNS.has(n) and str(PicsW.RUNS[n][0]) == n, "%s: the women's table plays its own frames" % n)
		if PicsW.RUNS.has(n):
			for i in (PicsW.RUNS[n][2] as Array).size():
				_ok(ResourceLoader.exists(PicsW.DIR + "%s_%d.webp" % [n, i]), "%s: women's frame %d on disk" % [n, i])
		for side in ["blue", "red"]:
			_ok(LayerDataW.RUNS.has("%s_%s" % [n, side]), "%s: the %s woman's layer row" % [n, side])
	print("FIGHT4_OVERHAND_RUNS %s runs=%d checks=%d fails=%d" % ["PASS" if _fails == 0 else "FAIL", names.size(), _checks, _fails])
	quit(0 if _fails == 0 else 1)
