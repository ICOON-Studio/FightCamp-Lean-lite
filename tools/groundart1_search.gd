extends "res://tools/groundart1_check.gd"
## GROUNDART1 (S608) - the search behind the ground map: measures candidate holds and runs (GROUNDFIX7's measure + the mat,
## tools/groundart1_check.gd _measure) from a list, one GA_JSON row each; tools/groundart1_runs.gd keeps what passes.
##   godot --headless --path . --audio-driver Dummy --script res://tools/groundart1_search.gd -- list=<json> out=<rows.jsonl>
##   list = {"<name>": ["N<id>", "M<id>[r]", ...], ...}   (a list of one "N<id>" = that position held)


func _initialize() -> void:
	nofilm = true
	var path := ""
	var outp := ""
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("list="):
			path = str(a).substr(5)
		elif str(a).begins_with("out="):
			outp = str(a).substr(4)
	await _setup()
	var db: Array = Runs.load_db()
	var items: Dictionary = JSON.parse_string(FileAccess.get_file_as_string(path))
	for name in items:
		var segs: Array = items[name]
		var b: Dictionary
		if segs.size() == 1:
			b = Runs.held(db, int(str(segs[0]).substr(1)))
		else:
			b = Runs.build_segs(db, segs)
		var row := await _measure(str(name), b)
		if outp != "":
			var fh := FileAccess.open(outp, FileAccess.READ_WRITE if FileAccess.file_exists(outp) else FileAccess.WRITE)
			fh.seek_end()
			fh.store_line(JSON.stringify(row))
			fh.close()
	print("GROUNDART1_SEARCH DONE %d" % items.size())
	quit(0)
