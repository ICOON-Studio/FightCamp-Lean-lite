extends SceneTree
## REPLAY3D1: a replay file played in the 3D ring on its own, for the acceptance stills (ReplayShots) - windowed, on the
## never-shown desktop only:
##   python ops/Tools/godot_slot.py run --who replay3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##       --windowed --resolution 1920x1080 --audio-driver Dummy --script res://scripts/fight4replay/ReplayStills.gd -- \
##       res://tests/data/silk_iron_30.fcbout.json replay_shots=<dir> replay_speed=2 replay_quit=1
## Prints REPLAY3D_STILLS saved=3 [...] and quits 0 with all three framed stills; 1 otherwise (or after MAX_S).

const Bout := preload("res://scripts/fight4replay/F4Bout.gd")
const Replay3D := preload("res://scripts/fight4replay/Replay3D.gd")
const MAX_S := 600.0


func _initialize() -> void:
	var path := "res://tests/data/silk_iron_30.fcbout.json"
	for a in OS.get_cmdline_user_args():
		if not str(a).contains("="):
			path = str(a)
	root.size = Vector2i(1920, 1080)
	var B: Dictionary = Bout.load_file(path)
	if B.is_empty():
		print("REPLAY3D_STILLS no bout in ", path)
		quit(2)
		return
	print("REPLAY3D_STILLS bout=%s names=%s" % [path, str(B.names)])
	await process_frame   # root takes children a frame after _initialize
	var v := Replay3D.open(root, B)
	create_timer(MAX_S, true, false, true).timeout.connect(func():
		print("REPLAY3D_STILLS timed out at t=%.1f saved=%s" % [float(v.t), str(v.shots.saved.keys() if v.shots else [])])
		quit(1))
