extends "res://scripts/ui/mmaduel/PCStills.gd"
## HUDCLEAN1 (S610): the game's stills of the fight scene - LONG, MID, CLOSE, the ground, a Guard up (+ after: the log window, a
## card hover, the hover tint on his body) - the same moments as the page's docs/hudclean1/shots_hudclean1.py, with the men drawn
## (the ring player is given its pace after the quiet play-out). Also measures the share of the stage band (184-640) under panels
## and the men's height. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsHC1.gd -- docs/hudclean1 <before|after>

var suf := "after"
var CL = null


func _find(you: String, him: String, pred: Callable, seeds := range(300, 340)):
	for sd in seeds:
		var u = await _open("v19")
		u.start(you, him, str(sd))
		u.step_until(pred)
		if u.q != null and pred.call(u.q):
			print("  seed ", sd)
			return u
		u.queue_free()
	return null


## the men drawn: the quiet play-out ran at pace 0 (no pictures); the waiting picture at pace 1
func _men(u) -> void:
	u.art.ring.pace = 1.0
	var s: Dictionary = u.D.snap(u.st, u.human)
	if u.art.ground != null:
		u.art.ground.pace = 1.0
		u.art.ground._load()
		if s.ground != null and u.art.ground.ok:
			u.art.ground.hold(str(s.ground.pos), "blue" if int(s.ground.top) == u.human else "red")
	u.art.want = {}
	u.render(s, u.q)
	for i in 150:
		await process_frame


func _cover(u) -> Dictionary:
	var band := Rect2(0, 184, 1920, 456)
	var rects: Array = []
	for n in [u.holders.get("badge"), u.holders.get("flog"), u.get_node_or_null("LogLast"), u.get_node_or_null("GuardMeter")]:
		if n == null or not n.is_visible_in_tree():
			continue
		for c in n.get_children():
			if c is Control and c.visible and c.size.x > 4:
				rects.append(Rect2(c.global_position, c.size * c.get_global_transform().get_scale()))
	var hit := 0
	var tot := 0
	for y in range(194, 640, 20):
		for x in range(5, 1920, 20):
			tot += 1
			for r in rects:
				if (r as Rect2).has_point(Vector2(x, y)):
					hit += 1
					break
	var men: Array = []
	if CL != null and u.q != null and u.q.st.ground == null and u.q.st.kd == null:
		for b in CL.live_boxes(u.stage, u.art):
			men.append(roundi((b[3] - b[1]) * CL.SK))
	elif u.q != null and u.q.st.ground == null and u.q.st.kd == null:
		for p in [u.human, 1 - u.human]:
			men.append(roundi(u.art.man_box(u.q.st, u.human, p).size.y))
	return {"coverPct": snappedf(100.0 * hit / tot, 0.1), "men": men}


func _shot2(u, name: String) -> void:
	await _shot(u, name)
	report[name + "_godot"] = report[name].merged(_cover(u))
	print("COVER ", name, " ", JSON.stringify(report[name + "_godot"]))


func _main() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 1:
		suf = ua[1]
	if ResourceLoader.exists("res://scripts/ui/mmaduel/PCClean.gd"):
		CL = load("res://scripts/ui/mmaduel/PCClean.gd")
	for rg in ["LONG", "MID", "CLOSE"]:
		var u = await _find("fighter_pressure_boxer", "fighter_chain_wrestler", func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null and not q.st.clinch and q.st.range == rg)
		await _men(u)
		await _shot2(u, rg.to_lower() + "_" + suf)
		if rg == "MID":
			u.stage.hover = "body"
			u.stage.queue_redraw()
			await _shot2(u, "hover_body_" + suf)
			u.stage.hover = "self"
			u.stage.queue_redraw()
			await _shot2(u, "hover_self_" + suf)
			u.stage.hover = ""
		u.queue_free()
	var g = await _find("fighter_chain_wrestler", "fighter_bjj_technician", func(q):
		if q.t != "commit" or q.st.ground == null or int(q.st.ground.top) != q.pi:
			return false
		for i in q.st.f[q.pi].hand:
			if str(q.st.inst[i]) == "guard_pass":
				return true
		return false)
	await _men(g)
	await _shot2(g, "ground_" + suf)
	if CL != null:
		for c in g.holders.left.find_children("*", "Control", true, false):
			if c.has_meta("f4tip") and str(c.get_meta("f4tip")).begins_with("# GUARD PASS"):
				g.tipl.show_for(c)
				break
		await _shot2(g, "tip_guardpass_" + suf)
		g.tipl.hide_tip()
		CL.set_log(g, true)
		await _shot2(g, "log_window_" + suf)
	g.queue_free()
	var k = await _find("fighter_kickboxer", "fighter_pressure_boxer", func(q): return (q.st.f[0].get("gZ") != null or q.st.f[1].get("gZ") != null) and q.t in ["read", "react", "commit"], range(300, 360))
	if k != null:
		await _men(k)
		await _shot2(k, "guard_" + suf)
	var f := FileAccess.open(out.path_join("stills_godot_" + suf + ".json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("HC1 STILLS DONE")
	quit(0)
