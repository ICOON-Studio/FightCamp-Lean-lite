extends SceneTree
## MMAPORT4 (S608): the films of the VISUAL gate - the intro (ropes, the title punched in, the face-off) and the bout's first
## exchanges played in real time (the human seat answered by its own LOOKAHEAD), so the men can be checked for sliding and for
## anything drawn on or near them. Godot's movie writer, on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 --fixed-fps 30
##     --script res://scripts/ui/mmaduel/PCFilm4.gd -- intro|bout <frames_dir>     (then: ffmpeg -framerate 30 -i <dir>/%04d.jpg ...)
## The frames are the 1920x1080 off-screen view's own (Godot's --write-movie took the hidden desktop's window, cut and offset).
const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"

var u = null
var mode := "intro"
var t := 0.0
var outdir := ""
var vp: SubViewport
var fno := 0


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 0:
		mode = ua[0]
	if ua.size() > 1:
		outdir = ua[1]
		DirAccess.make_dir_recursive_absolute(outdir)
	for p in ["user://pc_film4_settings.json", "user://pc_film4_layout.json"]:
		if FileAccess.file_exists(p):
			DirAccess.remove_absolute(ProjectSettings.globalize_path(p))
	var f := FileAccess.open("user://pc_film4_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://pc_film4_settings.json"
	u.layout_path = "user://pc_film4_layout.json"
	u.show_help_first = false
	u.show_front = mode == "intro"
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	vp.add_child(u)


var started := false


func _process(delta: float) -> bool:
	t += delta
	if outdir != "" and t > 0.05:
		vp.get_texture().get_image().save_jpg(outdir.path_join("%04d.jpg" % fno), 0.9)
		fno += 1
	if mode == "bout" and not started and t > 0.2:   # after the screen's own _ready (it opens the pick screen)
		started = true
		u.start("fighter_pressure_boxer", "fighter_kickboxer", "456")
		return false
	if mode == "bout" and not started:
		return false
	if mode == "bout" and u.q != null and not u.busy and u.st.over == null:
		u.answer(u.ghost.answer(u.st, preload("res://scripts/rules/mmaduel/MDRules.gd").pending(u.st)))
	return t > (6.0 if mode == "intro" else 16.0)
