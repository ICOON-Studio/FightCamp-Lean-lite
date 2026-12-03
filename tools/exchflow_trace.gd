extends SceneTree
## EXCHFLOW1 (S596): tests/fight4_flow_check.gd alone, both sets, the traces written for tools/exchflow_frames.py trace.
##   Godot --headless --audio-driver Dummy --path . --script res://tools/exchflow_trace.gd -- <out_dir>


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out := args[0] if not args.is_empty() else "user://"
	root.size = Vector2i(1920, 1080)
	var scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	var Flow = load("res://tests/fight4_flow_check.gd")
	for w in [false, true]:
		await Flow.run(self, scr, w, out.path_join("trace_%s.json" % ("women" if w else "men")))
	quit(0)
