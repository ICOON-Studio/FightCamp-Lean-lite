extends SceneTree
## MENUFILM1 (S614): the game's SETTINGS page with the Menu background row (FILM / PAINTED / STILL), and the main menu in each
## mode - stills from the 1920x1080 off-screen view, plus every settings control's bottom edge (all inside 1080?). Hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=240 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy \
##     --script res://tools/menufilm1_settings_still.gd -- <out_dir>
const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"

var u = null
var vp: SubViewport
var out := "user://menufilm1_settings"


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	out = ua[0] if ua.size() > 0 else out
	DirAccess.make_dir_recursive_absolute(out)
	var f := FileAccess.open("user://menufilm1_set_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off", "intro": "off"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://menufilm1_set_settings.json"
	u.layout_path = "user://menufilm1_set_layout.json"
	u.show_help_first = false
	u.show_front = true
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	vp.add_child(u)
	_run()


func _run() -> void:
	await _frames(40)
	var fr = u.front
	fr.open("main")
	await _frames(90)
	await _shot("main_film")
	fr.go("settings")
	await _frames(60)
	await _shot("settings")
	var worst := 0.0
	var seen := []
	for n in fr.body.find_children("*", "Control", true, false):
		var c := n as Control
		if c.is_visible_in_tree() and c.size.y > 0.0:
			worst = maxf(worst, c.get_global_rect().end.y)
		if str(c.name).begins_with("set_menubg"):
			seen.append(str(c.name))
	print("MENUFILM1_SETTINGS bottom ", worst, " menubg ", seen, " film_on ", fr.bg.film_on())
	fr.set_opt("menubg", "painted")
	fr.go("back")
	await _frames(90)
	await _shot("main_painted")
	print("MENUFILM1_SETTINGS painted film_on ", fr.bg.film_on(), " menubg ", u.setting("menubg", ""))
	fr.go("settings")
	await _frames(20)
	fr.set_opt("menubg", "still")
	fr.go("back")
	await _frames(90)
	await _shot("main_still")
	print("MENUFILM1_SETTINGS still film_on ", fr.bg.film_on(), " motion ", u.setting("motion", ""), " reduced ", fr.bg.reduced)
	fr.go("settings")
	await _frames(20)
	fr.set_opt("menubg", "film")
	print("MENUFILM1_SETTINGS film again film_on ", fr.bg.film_on(), " motion ", u.setting("motion", ""), " playing ", fr.bg.film.is_playing() and not fr.bg.film.paused)
	quit(0)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	vp.get_texture().get_image().save_png(out.path_join(name + ".png"))
