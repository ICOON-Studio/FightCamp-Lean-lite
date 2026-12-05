extends "res://tools/groundview1_film.gd"
## GROUNDFIX1 (S601) - the before / after film of ONE recording (ops/research/TASK_GROUNDFIX1.md): GROUNDVIEW1's own card
## film (its men, its ring, its top-down camera), the map's recording or the authored copy in its place (the lookup by id
## of tools/groundfix1_check.gd, at the original pace), and view=side: the same frames from ONE fixed side camera (the fight's
## side view at the first frame, held for the whole film). Nothing enters the game.
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1280x720 --audio-driver Dummy \
##       --script res://tools/groundfix1_film.gd -- out=<dir> name=<dir> id=989 view=top|side [authored=res://...json]

const Check := preload("res://tools/groundfix1_check.gd")

var gf_view := "top"
var gf_times := PackedFloat32Array()


func _initialize() -> void:
	var id := 989
	var authored := ""
	var name := "film"
	for a in OS.get_cmdline_user_args():
		var s := str(a)
		if s.begins_with("out="):
			out_dir = s.substr(4)
		elif s.begins_with("name="):
			name = s.substr(5)
		elif s.begins_with("id="):
			id = int(s.substr(3))
		elif s.begins_with("view="):
			gf_view = s.substr(5)
		elif s.begins_with("authored="):
			authored = s.substr(9)
		elif s == "nofilm=1":   # numbers only (GV_JSON, GROUNDVIEW1's card measure), headless
			nofilm = true
	await _setup()
	if authored != "":
		var orig: Array = (gv_db[id] as Dictionary)["frames"]
		var err: String = Check.use_authored(gv_db, id, authored)
		if err != "":
			print("GROUNDFIX1_FILM FAILED: " + err)
			quit(1)
			return
		gf_times = Check.timed(Timing.key_times(orig), Check.authored_u(authored))
	else:
		gf_times = Timing.key_times(Graph.steady((gv_db[id] as Dictionary)["frames"]))
	var row := await _chain_film([str(id)], name, true)
	print("GROUNDFIX1_FILM DONE %s %s frames=%d out_frames=%d" % [name, gf_view, int(row.get("frames", 0)), int(row.get("out_frames", -1))])
	quit(0)


## Both arms at the recording's own pace (the authored copy's inserted keyframes at the times they had).
func _plan(toks: Array, card: bool) -> Dictionary:
	var built := super._plan(toks, card)
	var plan: Array = built["plan"]
	if plan.size() >= 3 and gf_times.size() == (plan[1]["frames"] as Array).size():
		plan[1]["times"] = gf_times
		gv_player.play_frames(plan[1]["frames"], gf_times)
		gv_player.seek(gv_player.length_s())
		built["end_js"] = gv_player.joints_at(gv_player.length_s())
	return built


func _aim(js: Array, ground: bool) -> void:
	if gf_view != "side":
		super._aim(js, ground)
		return
	if not rig.has("fixed"):
		rig["lin"] = 0.0
		super._aim(js, false)
		var look: Vector3 = rig["look_s"]
		var t := gv_cam.global_transform
		rig["fixed"] = Transform3D(t.basis, look + (t.origin - look) * 1.25)   # room for the whole move from one place
	gv_cam.global_transform = rig["fixed"]
