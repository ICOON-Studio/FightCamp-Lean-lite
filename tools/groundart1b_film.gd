extends SceneTree
## GROUNDART1B (S608): the game's way down and back up, frame by frame, beside the page's (tools/groundart1b_page.py plays the same
## states on the page). Windowed on the hidden desktop only, in real time (each
## picture's time is written to times.json, the film is the game's own timing):
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy
##     --script res://tools/groundart1b_film.gd -- <out_dir>
## Writes <out_dir>/g_%04d.jpg (960x540, every frame), the four moments at 1920x1080 (<out_dir>/m_<name>_game.png) and prints
## GROUNDART1B_FILM <frames> <marks>. The states (seat 0 the player, blue): standing at MID; he takes him down (OPEN_GUARD, blue on
## top); the pass to half guard; the stand-up (CLOSE).

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const FPS := 15.0
## [seconds held, state, [moment name, seconds after the state] ...] - the same table as tools/groundart1b_page.py
const PLAN := [
	[1.2, {"range": "MID"}, []],
	[6.4, {"ground": {"pos": "OPEN_GUARD", "top": 0}}, [["1_going_down", 3.8], ["2_hold", 6.0]]],
	[2.4, {"ground": {"pos": "HALF_GUARD", "top": 0}}, [["3_position_change", 0.4]]],
	[4.6, {"range": "CLOSE"}, [["4_standing_up", 0.6]]],
]

var out := "docs/groundart1b/raw"
var vp: SubViewport


func _initialize() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 0:
		out = ua[0]
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	var f := FileAccess.open("user://ga1b_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "sound": "off"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://ga1b_settings.json"
	u.layout_path = "user://ga1b_layout.json"
	u.show_help_first = false
	u.show_front = false
	vp.add_child(u)
	await process_frame
	u.start("fighter_bjj_technician", "fighter_chain_wrestler", "7")
	var t0: int = Time.get_ticks_msec()
	while (u.busy or u.q == null or Time.get_ticks_msec() - t0 < 9000) and Time.get_ticks_msec() - t0 < 60000:   # the opening plays out
		await process_frame
	var G = u.art.ground
	print("GROUND ok=", G.ok, " pace=", G.pace)
	var s0: Dictionary = preload("res://scripts/ui/mmaduel/PCDecor.gd").snap(u.st)
	var n := 0
	var marks: Array = []
	var times: Array = []
	for row in PLAN:
		var s: Dictionary = s0.duplicate(true)
		s.range = row[1].get("range", "MID")
		s.clinch = false
		s.kd = null
		s.ground = row[1].get("ground", null)
		u.render(s, null)
		var moments: Array = row[2].duplicate()
		var ts: int = Time.get_ticks_msec()
		while Time.get_ticks_msec() - ts < int(row[0] * 1000.0):
			await RenderingServer.frame_post_draw
			var el: float = (Time.get_ticks_msec() - ts) / 1000.0
			var img: Image = vp.get_texture().get_image()
			for m in moments.duplicate():
				if el >= float(m[1]):
					moments.erase(m)
					img.save_png(out.path_join("m_" + str(m[0]) + "_game.png"))
					marks.append([m[0], snapped(el, 0.01), G.fr[0] if not G.fr.is_empty() else "standing", G.fr[12] if not G.fr.is_empty() else 0.0])
			img.resize(960, 540, Image.INTERPOLATE_BILINEAR)
			img.save_jpg(out.path_join("g_%04d.jpg" % n), 0.85)
			times.append(Time.get_ticks_msec())
			n += 1
	var fl := FileAccess.open(out.path_join("times.json"), FileAccess.WRITE)
	fl.store_string(JSON.stringify(times))
	fl.close()
	print("GROUNDART1B_FILM ", n, " ", JSON.stringify(marks), " runs ", JSON.stringify(G.runs_played))
	quit(0)
