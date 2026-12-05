extends RefCounted
## FIGHTNET2 (S597): the watch bar of Fight4Watch (split out to keep that file under 500 lines) - what is watched, both
## fighter sheets, PAUSE / NEXT EXCHANGE / BACK - in the blue ring corner; and the three stills of user arg shots=<dir>.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const STYLE_N := {"out": "out-fighter", "press": "pressure fighter", "counter": "counter-puncher"}
const BAR_R := Rect2(24, 244, 400, 292)   # in the blue ring corner, clear of the men, the plates and the tiles


static func build(wm) -> void:
	var scr = wm.scr
	var bar: Panel = Kit.box(scr.stage, BAR_R, Palette.F4_RGBA_2_3_5_90, Kit.GOLD, 10, 2)
	bar.name = "WatchBar"
	bar.mouse_filter = Control.MOUSE_FILTER_STOP
	wm.bar = bar
	var status := Kit.put(bar, "", 18, Kit.GOLD, Rect2(14, 8, 372, 28), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	status.clip_text = true
	status.name = "WatchStatus"
	wm.status = status
	var pause_b := _btn(bar, "PAUSE", Rect2(14, 232, 108, 46), wm.toggle_pause, "Stop after this exchange (PLAY goes on).")
	pause_b.name = "Pause"
	wm.pause_b = pause_b
	var nx := _btn(bar, "NEXT EXCHANGE", Rect2(130, 232, 170, 46), wm.next_exchange, "Play one more exchange, then wait.")
	nx.name = "NextExchange"
	var bk := _btn(bar, "BACK", Rect2(308, 232, 78, 46), scr.leave, "Back to the title.")
	bk.name = "WatchBack"


static func _btn(bar: Control, t: String, r: Rect2, cb: Callable, tip: String) -> Button:
	var b := Kit.button(t, 16, Palette.F4_232B3F, Kit.TXT, cb, tip)
	b.position = r.position
	b.size = r.size
	bar.add_child(b)
	return b


static func fill(wm) -> void:
	var bar: Control = wm.bar
	for c in bar.get_children():
		if c.name.begins_with("Sheet"):
			c.queue_free()
	var sh: Array = wm.B.sheets
	for k in [0, 1]:
		var s: Dictionary = sh[k]
		var a: Dictionary = s.get("a", {})
		var y: float = 40.0 + k * 94.0
		var nm := Kit.put(bar, "%s - %s%s" % [str(s.name).to_upper(), STYLE_N.get(str(s.style), str(s.style)), ", long arms" if int(s.get("reach", 0)) else ""],
			18, Kit.ME if k == 0 else Kit.HIM, Rect2(14, y, 372, 26))
		nm.name = "Sheet%dName" % k
		var nums := "POW %d  SPD %d  TIM %d  DEF %d\nCHIN %d  BODY %d  CARDIO %d  -  corner %s" % [int(a.get("power", 0)), int(a.get("speed", 0)),
			int(a.get("timing", 0)), int(a.get("defence", 0)), int(a.get("chin", 0)), int(a.get("body", 0)), int(a.get("cardio", 0)), _corner_word(s.get("corner", "ask"))]
		var l := Kit.put(bar, nums, 15, Kit.TXT, Rect2(14, y + 26, 372, 60))
		l.name = "Sheet%dNums" % k


static func _corner_word(c) -> String:
	if typeof(c) == TYPE_ARRAY:
		return " then ".join(PackedStringArray(c))
	return "asks" if str(c) == "ask" else str(c)


## user arg shots=<dir>: a still after the second exchange, one in round 2, one at the end; then the game quits
static func shot(wm, kind: String) -> void:
	var scr = wm.scr
	if wm.shots == "":
		return
	var want: bool = (kind == "exchange" and (wm.shot_n == 0 and wm.beats > 20 or wm.shot_n == 1 and int(scr.G.round) >= 2)) or kind == "end"
	if not want:
		return
	await scr.get_tree().create_timer(0.8).timeout
	await RenderingServer.frame_post_draw
	DirAccess.make_dir_recursive_absolute(wm.shots)
	var img: Image = scr.get_viewport().get_texture().get_image()
	img.save_png(wm.shots.path_join("fightnet2_%d_%s.png" % [wm.shot_n + 1, kind]))
	print("FIGHTNET2_SHOT %d %s round=%d beats=%d mode=%s" % [wm.shot_n + 1, kind, int(scr.G.round), wm.beats, wm.mode])
	wm.shot_n += 1
	if kind == "end":
		scr.get_tree().quit(0)
