extends SceneTree
## DECKS1 (S597): stills of the DECKS screen on the never-shown desktop - the screen, the fan hovered, BROWSE (boxing, MMA).
##   python tools/hidden_desktop.py run --timeout=180 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
##       --script res://tools/decks_still.gd -- <out_dir>

const Screen := preload("res://scripts/ui/decks/DecksScreen.gd")
var out_dir := "user://decks_still"


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = str(args[0])
	DirAccess.make_dir_recursive_absolute(out_dir)
	root.size = Vector2i(1920, 1080)
	var scr := Screen.new()
	root.add_child(scr)
	await create_timer(1.0).timeout
	await _shot("exe_decks.png")
	scr.open_browse("boxing")
	await create_timer(0.6).timeout
	await _shot("exe_browse_boxing.png")
	scr.close_browse()
	scr.open_browse("mma")
	await create_timer(0.6).timeout
	await _shot("exe_browse_mma.png")
	quit(0)


func _shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out_dir.path_join(name))
	print("STILL ", name)
