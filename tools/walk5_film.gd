extends "res://tools/walk_film.gd"
## WALK5 (S599, TASK_WALK5.md item 7): tools/walk_film.gd's films (the same fixed side and front cameras, the same plan) plus a
## seventh segment for the second dense window: "stand 2 s, step left, stop, step right" (one step each way, 0.6 s between).
## wait=<clip> films another bounce in FreeKeys.WAIT's place (the BEFORE film: main's st_wait_d), as tests/walk_stop_test.gd.
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1280x720
##       --audio-driver Dummy --fixed-fps 30 --script res://tools/walk5_film.gd -- <out_dir> set=a,b,c,d [wait=<clip>]
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const PLAN5 := [["stand_left_right", Vector2(0.0, 0.0), ["", 20], ["fp_left", 1], ["", 6], ["fp_right", 1]]]


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	out = str(args[0]) if args.size() > 0 and not str(args[0]).contains("=") else "user://walk_film"
	for d in ["side", "front"]:
		DirAccess.make_dir_recursive_absolute(out.path_join(d))
	root.size = Vector2i(W, H)
	r = Ruler.new(self)
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	for a in args:
		if str(a).begins_with("set="):
			var parts := str(a).substr(4).split(",")
			for i in mini(parts.size(), 4): s[Ruler.DIRS[i]] = parts[i]
		if str(a).begins_with("wait="):
			var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
			var lib := ap.get_animation_library("")
			var w := str(a).substr(5)
			if w != FreeKeys.WAIT and ap.has_animation(w):
				if lib.has_animation(FreeKeys.WAIT): lib.remove_animation(FreeKeys.WAIT)
				lib.add_animation(FreeKeys.WAIT, ap.get_animation(w))
	r.use_set(s)
	print("WALKFILM set ", JSON.stringify(r.boxer.moves))
	_stage()
	for i in 10:
		await process_frame
	process_frame.connect(_shoot)
	for seg in PLAN + PLAN5:
		await _segment(seg)
	process_frame.disconnect(_shoot)
	print("WALKFILM frames=%d" % n)
	quit(0)
