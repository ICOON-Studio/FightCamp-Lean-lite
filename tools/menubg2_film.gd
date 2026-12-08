extends SceneTree
## MENUBG2 (S608): a 10 s film of the game's main menu (the living background behind it), the 1920x1080 off-screen view's own
## frames at a fixed 30 fps (PCFilm4's way). Hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080 --fixed-fps 30
##     --audio-driver Dummy --script res://tools/menubg2_film.gd -- <frames_dir> [motion=full|reduced]
##   then: ffmpeg -framerate 30 -i <dir>/%04d.jpg ...
const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"

var u = null
var t := 0.0
var outdir := ""
var vp: SubViewport
var fno := 0
var opened := false


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	outdir = ua[0] if ua.size() > 0 else "user://menubg2_frames"
	var motion: String = ua[1] if ua.size() > 1 else "full"
	DirAccess.make_dir_recursive_absolute(outdir)
	var f := FileAccess.open("user://menubg2_film_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off", "intro": "off", "motion": motion}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://menubg2_film_settings.json"
	u.layout_path = "user://menubg2_film_layout.json"
	u.show_help_first = false
	u.show_front = true
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	vp.add_child(u)


func _process(delta: float) -> bool:
	t += delta
	if not opened and t > 0.3 and u.front != null:
		opened = true
		if u.front.screen != "main":
			u.front.open("main")
	if t > 1.2:
		vp.get_texture().get_image().save_jpg(outdir.path_join("%04d.jpg" % fno), 0.9)
		fno += 1
	return fno >= 300
