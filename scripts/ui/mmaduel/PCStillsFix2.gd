extends "res://scripts/ui/mmaduel/PCStills.gd"
## REVIEWFIX2 (S610): the game's stills of the REVIEW609 defects that show on screen - the reach line (D1), the knockout log line
## (D3), the ground's turn line (D4), SETTINGS at 1080 (D7), Cage Cut's reward text (D9) - the same moments as the page's
## docs/reviewfix2/shots_reviewfix2.py. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsFix2.gd -- docs/reviewfix2 <before|after>

const MDO := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const MDR := preload("res://scripts/rules/mmaduel/MDRules.gd")
var suf := "after"


func _find(you: String, him: String, pred: Callable, seeds := range(200, 240)):
	for sd in seeds:
		var u = await _open("v19")
		u.start(you, him, str(sd))
		u.step_until(pred)
		if u.q != null and pred.call(u.q):
			print("  seed ", sd)
			return u
		u.queue_free()
	return null


func _main() -> void:
	var ua: PackedStringArray = OS.get_cmdline_user_args()
	if ua.size() > 1:
		suf = ua[1]
	# D1 standing at MID with a strike in hand that works only one range out (OFF RANGE)
	var u = await _find("fighter_pressure_boxer", "fighter_kickboxer", func(q):
		if q.t != "commit" or q.st.ground != null or q.st.kd != null or q.st.clinch or q.st.range != "MID":
			return false
		for o in OP.plan_options(q.st, q.pi, []):
			if o.card.kind == "STRIKE" and MDO.stretched(q.st, q.pi, o.card):
				return true
		return false)
	await _shot(u, "D1_reach_line_" + suf)
	u.queue_free()
	# D4 your turn on top on the ground
	u = await _find("fighter_chain_wrestler", "fighter_bjj_technician", func(q): return q.t == "commit" and q.st.ground != null and q.st.ground.top == q.pi)
	await _shot(u, "D4_ground_header_" + suf)
	u.queue_free()
	# D3 a bout that ends on a knockout: the last log lines
	for sd in range(200, 260):
		u = await _open("v19")
		u.start("fighter_pressure_boxer", "fighter_kickboxer", str(sd))
		var n := 0
		while u.q != null and n < 3000:
			u.answer(u.ghost.answer(u.st, MDR.pending(u.st)))
			n += 1
		var m: String = str(u.st.over.get("method", "")) if u.st.over != null else ""
		if (m.begins_with("KO") or m.begins_with("TKO")) and u.st.log.any(func(e): return e.t == "KNOCKDOWN"):
			print("  seed ", sd)
			break
		u.queue_free()
	if u.end_ov != null:
		u.end_ov.visible = false
	await _shot(u, "D3_knockout_log_" + suf)
	# D7 SETTINGS
	u.front.open("settings")
	await _shot(u, "D7_settings_1080_" + suf)
	u.front.close()
	# D9 the Gauntlet's reward with Cage Cut in the offer
	u.gauntlet_open("fighter_kickboxer")
	u.gaunt.act("start")
	var k := 0
	while u.st.over == null and u.q != null and k < 3000:
		u.answer(u.ghost.answer(u.st, MDR.pending(u.st)))
		k += 1
	if u.gaunt.scene == "reward":
		u.gaunt.offer.cards[0] = "cage_cut"
		u.gaunt.draw()
	await _shot(u, "D9_reward_text_" + suf)
	u.queue_free()
	var f := FileAccess.open(out.path_join("stills_godot_" + suf + ".json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	quit(0)
