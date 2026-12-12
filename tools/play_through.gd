extends SceneTree
## S617 (the owner: "you need to play it through yourself to find these mistakes"): a whole bout on the REAL fight screen at real speed -
## the 3D, the panels, the log - the player's seat answered a moment after each question is on screen. A picture every EVERY seconds and
## one at each question, each stamped with the time and the rules' last line, plus a text of every card: what the rules say came of it,
## what the 3D played, when. Read the sheets (tools/play_sheets.py) turn by turn before a build goes to him.
##   python ops/Tools/godot_slot.py run --who s617 -- python tools/hidden_desktop.py run --timeout=1500 <godot.exe> --path . --windowed
##     --resolution 1920x1080 --audio-driver Dummy --script res://tools/play_through.gd -- <out_dir> [you=boxer him=bjj seed=5 rules=v19 turns=8 every=0.5]

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const WHO := {"boxer": "fighter_pressure_boxer", "kick": "fighter_kickboxer", "wrestler": "fighter_chain_wrestler", "bjj": "fighter_bjj_technician"}

var out := "docs/playthrough"
var o := {"you": "kick", "him": "boxer", "seed": "5", "rules": "v19", "turns": "8", "every": "0.5"}
var vp: SubViewport
var u = null
var n := 0
var t0 := 0
var last := 0.0
var note: Array = []
var fired_seen := 0


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).contains("="):
			o[str(a).get_slice("=", 0)] = str(a).get_slice("=", 1)
		else:
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 1080)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _now() -> float:
	return (Time.get_ticks_msec() - t0) / 1000.0


func _main() -> void:
	var f := FileAccess.open("user://play_through.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 1, "diff": "fighter"}))
	f.close()
	u = load(SCENE).instantiate()
	u.settings_path = "user://play_through.json"
	u.layout_path = "user://play_through_layout.json"
	u.start_rules = str(o.rules)
	u.show_front = false
	u.show_help_first = false
	vp.add_child(u)
	for i in 10:
		await process_frame
	t0 = Time.get_ticks_msec()
	u.start(WHO[o.you], WHO[o.him], str(o.seed))
	var turns := 0
	var asked := ""
	while u.st.over == null or u.busy:
		await process_frame
		_watch()
		if _now() - last >= float(o.every) and u.busy:
			last = _now()
			await _shot("")
		if u.busy or u.q == null:
			if u.q == null and not u.busy:
				break
			continue
		var key := "%s %d %d %d" % [u.q.t, u.st.actNo, int(u.q.k), u.st.log.size()]
		if key == asked:
			continue
		asked = key
		await _wait(0.35)
		await _shot("ASKED " + str(u.q.t))
		if u.q.t == "commit":
			turns += 1
			if turns > int(o.turns):
				break
		var v = u.ghost.answer(u.st, MDRules.pending(u.st))
		note.append("%6.1f  YOU ANSWER %s: %s" % [_now(), u.q.t, _say(v)])
		u.answer(v)
	await _wait(1.0)
	await _shot("END")
	var fo := FileAccess.open(out.path_join("play.txt"), FileAccess.WRITE)
	fo.store_string("\n".join(note))
	fo.close()
	print("PLAYTHROUGH DONE %d pictures, %d notes, %.0f s" % [n, note.size(), _now()])
	quit(0)


func _flush() -> void:
	var fo := FileAccess.open(out.path_join("play.txt"), FileAccess.WRITE)
	fo.store_string("\n".join(note))
	fo.close()


func _say(v) -> String:
	if v == null:
		return "nothing"
	if v is Array:
		return ", ".join(v.map(func(x): return str(u.st.inst[int(x.iid)]) + (":" + str(x.zone) if x.get("zone") != null else "")))
	return str(u.st.inst[int(v)]) if str(v).is_valid_int() else str(v)


## every line the screen passes and every beat the 3D plays, on the clock
var _line := -1
func _watch() -> void:
	while _line < u.shown - 1 and _line < u.st.log.size() - 1:
		_line += 1
		var e: Dictionary = u.st.log[_line]
		if str(e.t) in ["COMMIT", "SLOT", "REACT", "DMG", "MISS", "CONTROL_OK", "FAILED", "FIZZLE", "KNOCKDOWN", "ROUND_END", "OVER", "CAGE", "BAITED", "REF_STANDUP"]:
			note.append("%6.1f  rules: %s %s" % [_now(), "YOU" if int(e.get("p", -1)) == u.human else "HIM", JSON.stringify(e)])
	if u.p3d != null:
		while fired_seen < u.p3d.fired.size():
			var b: Dictionary = u.p3d.fired[fired_seen]
			fired_seen += 1
			note.append("%6.1f      3D: %s %s %s %s -> %s %s" % [_now(), "YOU" if int(b.k) == u.human else "HIM", b.kind, str(b.get("card", "")), str(b.get("move", "")), b.result, str(b.get("def", ""))])


func _wait(s: float) -> void:
	var a := Time.get_ticks_msec()
	while Time.get_ticks_msec() - a < s * 1000.0:
		await process_frame
		_watch()


func _shot(tag: String) -> void:
	_flush()
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.resize(960, 540, Image.INTERPOLATE_BILINEAR)
	img.save_jpg(out.path_join("f%04d.jpg" % n), 0.82)
	note.append("%6.1f  [f%04d] %s" % [_now(), n, tag])
	n += 1
