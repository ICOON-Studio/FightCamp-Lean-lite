extends SceneTree
## FEETFIX1 (S610): the .exe's fight screen WAITING in the MMA kit at Long then Mid, 10 s each, nobody clicking - for the before /
## after film of the feet (tools/pics2d_life_film.gd's set-up; it waits at Fight4's opening range, so here the ring is told the
## range as the screen tells it after an exchange: Fight4Ring.idle(d)). Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
##       --write-movie <out.avi> --fixed-fps 24 --script res://tools/feetfix1_exe_film.gd -- <still_dir>
## Stills: <still_dir>/exe_<long|mid>_<n>.png every 2.5 s.
const S := preload("res://scripts/ui/fight4/Fight4Set.gd")
const EACH_S := 10.0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out: String = args[0] if args.size() > 0 else "user://feetfix1"
	DirAccess.make_dir_recursive_absolute(out)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	var scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.4
	scr.seed_override = 77
	scr.choose_man(0, "silk")
	scr.choose_man(1, "iron")
	scr.start_bout()
	S.mma = true
	for rng in [["long", 3], ["mid", 2]]:
		scr.ring.idle(int(rng[1]))
		var fr := 0
		var shots := 0
		while fr < int(24 * EACH_S):
			await process_frame
			fr += 1
			if fr % 60 == 30:
				await RenderingServer.frame_post_draw
				root.get_texture().get_image().save_png(out.path_join("exe_%s_%d.png" % [rng[0], shots]))
				shots += 1
		print("FEETFIX1_EXE_FILM %s life_on=%s rows=%s" % [rng[0], scr.ring.life_on, ",".join(PackedStringArray(scr.ring.life_rows.keys()))])
	quit(0)
