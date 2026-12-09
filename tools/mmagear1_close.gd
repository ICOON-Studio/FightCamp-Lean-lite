extends SceneTree
## MMAGEAR1 (S608): the close still of our MMA glove for the owner's eye. One of our men (mh_boxer_02 by default) wears
## the MMA kit's gloves (MmaGloves + HandCurl, as BoxerBuild puts them on); four views of one hand per row - the back
## of the hand, the knuckles from the front, the thumb side, the palm - row 1 the LEFT hand as a fist, row 2 the RIGHT
## hand open (swap=1: the other way round). The real look (not the page's toon), so the shape reads. 1920x1080.
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --script res://tools/mmagear1_close.gd -- <out.png> [body=02] [swap=1] [colour=red|blue|#rrggbb]
## Stage 2 (owner S608 Q-441 "different colour gloves for each fighter"): colour= picks the glove colour (red / blue = the
## corner's, FightStage.CORNERS, as FightKit.glove_colour gives it by default); none = the old black.

const MH := preload("res://scripts/fight3d/MHRig.gd")
const MmaGloves := preload("res://scripts/fight3d/MmaGloves.gd")
const HandCurl := preload("res://scripts/fight3d/HandCurl.gd")
const TILE := Vector2i(480, 540)
const VIEWS := ["back of the hand", "knuckles (front)", "thumb side", "palm"]
const DIST := 0.34

var hc: Node
var tiles: Array = []   # [SubViewport, Camera3D, side, view]


func _arg(key: String, def: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(key + "="):
			return str(a).substr(key.length() + 1)
	return def


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out := str(args[0]) if not args.is_empty() else "user://mmagear1_close.png"
	var swap := _arg("swap", "0") == "1"
	var world := World3D.new()
	var env := Environment.new()
	env.background_mode = Environment.BG_COLOR
	env.background_color = Color(0.62, 0.64, 0.68)
	env.ambient_light_source = Environment.AMBIENT_SOURCE_COLOR
	env.ambient_light_color = Color(0.85, 0.85, 0.9)
	env.ambient_light_energy = 0.55
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	world.environment = env
	var holder := SubViewport.new()
	holder.world_3d = world
	holder.size = Vector2i(8, 8)
	holder.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(holder)
	var body := MH.load_fighter("res://assets/models/metahuman/mh_boxer_%s.glb" % _arg("body", "02"))
	holder.add_child(body)
	var skel := body.find_children("*", "Skeleton3D", true, false)[0] as Skeleton3D
	var gl: Node = MmaGloves.new()
	gl.name = "Gloves"
	body.add_child(gl)
	var cname := _arg("colour", "")
	var gcol := Color(0.03, 0.03, 0.035)
	if cname == "red" or cname == "blue":
		gcol = (preload("res://scripts/fight3d/FightStage.gd").CORNERS[cname] as Array)[0]
	elif Color.html_is_valid(cname):
		gcol = Color.html(cname)
	print("MMAGEAR1_CLOSE gloves=", gl.mount(body, gcol))
	hc = HandCurl.attach(skel)
	for f in 6:
		await process_frame
	var rows := [["l", 1.0], ["r", 0.15]] if not swap else [["l", 0.15], ["r", 1.0]]
	var img := Image.create(TILE.x * 4, TILE.y * 2, false, Image.FORMAT_RGB8)
	for r in 2:
		var side: String = rows[r][0]
		# HandCurl curls both hands alike; the row's hand is the one shown.
		hc.curl = float(rows[r][1])
		for f in 4:
			await process_frame
		var fr: Transform3D = skel.global_transform * MmaGloves.palm_frame(skel, side, false)
		var back: Vector3 = fr.basis.z * (1.0 if side == "l" else -1.0)
		var centre: Vector3 = fr.origin + fr.basis.y * 0.045 * (1.0 if float(rows[r][1]) < 0.5 else 0.6)
		var thumb: Vector3 = fr.basis.x
		var dirs := [back, fr.basis.y, thumb, -back]
		var ups := [fr.basis.y, back, fr.basis.y, fr.basis.y]
		for v in 4:
			var sv := SubViewport.new()
			sv.world_3d = world
			sv.size = TILE
			sv.msaa_3d = Viewport.MSAA_4X
			sv.render_target_update_mode = SubViewport.UPDATE_ALWAYS
			root.add_child(sv)
			var cam := Camera3D.new()
			cam.fov = 40.0
			cam.near = DIST - 0.13   # whatever of the body is between the lens and the hand is not drawn
			cam.far = 5.0
			sv.add_child(cam)
			var eye: Vector3 = centre + (dirs[v] as Vector3).normalized() * DIST
			cam.look_at_from_position(eye, centre, (ups[v] as Vector3).normalized())
			var key := DirectionalLight3D.new()
			key.light_energy = 1.1
			sv.add_child(key)
			key.look_at_from_position(eye + (ups[v] as Vector3) * 0.3, centre, Vector3.UP if absf((ups[v] as Vector3).normalized().dot(Vector3.UP)) < 0.95 else Vector3.RIGHT)
			var lab := Label.new()
			lab.text = "%s hand, %s - %s" % ["LEFT" if side == "l" else "RIGHT", "fist" if float(rows[r][1]) > 0.5 else "open hand", VIEWS[v]]
			lab.position = Vector2(12, 8)
			lab.add_theme_font_size_override("font_size", 20)
			lab.add_theme_color_override("font_color", Color(0.05, 0.05, 0.08))
			sv.add_child(lab)
			for f in 3:
				await process_frame
			await RenderingServer.frame_post_draw
			var got := sv.get_texture().get_image()
			got.convert(Image.FORMAT_RGB8)
			img.blit_rect(got, Rect2i(Vector2i.ZERO, TILE), Vector2i(TILE.x * v, TILE.y * r))
			key.queue_free()
			sv.queue_free()
	DirAccess.make_dir_recursive_absolute(out.get_base_dir())
	img.save_png(out)
	print("MMAGEAR1_CLOSE wrote ", out)
	quit(0)
