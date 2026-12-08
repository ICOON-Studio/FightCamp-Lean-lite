extends "res://scripts/ui/mmaduel/PCStills.gd"
## FIVEFIX1 (S608): the game's stills of the critics' five fixes - the same moments as docs/fivefix1/shots_web.py: a turn with
## the hand on screen and the range sentence, the first bout's coach (the Learner), the end card of a loss (the why line, the judges'
## rounds) and with its FIGHT LOG open, the Gauntlet's loss card. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsFF1.gd -- docs/fivefix1

const MDR := preload("res://scripts/rules/mmaduel/MDRules.gd")


func _main() -> void:
	# a standing turn, one card on the strip
	var u = await _open("v16")
	u.start("fighter_pressure_boxer", "fighter_kickboxer", "6100")
	u.step_until(func(q): return q.t == "commit" and q.pi == 0 and q.st.actNo >= 3 and q.st.ground == null)
	u.on_act_test("add:0")
	await _shot(u, "turn")
	u.queue_free()
	# the first bout: the Learner and the coach on turn 1
	u = await _open("v16")
	u.diff_override = "learner"
	u.coach_force = true
	u.start("fighter_chain_wrestler", "fighter_pressure_boxer", "6200")
	u.step_until(func(q): return q.t == "commit" and q.pi == 0)
	print("  coach bot ", u.bot.kind, " coach ", u.coach)
	await _shot(u, "coach")
	u.queue_free()
	# the end card of a loss, then its FIGHT LOG
	for sd in range(6300, 6340):
		u = await _open("v16")
		u.start("fighter_bjj_technician", "fighter_pressure_boxer", str(sd))
		u.step_until(func(_q): return false)
		if u.st.over != null and int(u.st.over.winner) == 1:
			break
		u.queue_free()
	await _shot(u, "end")
	u.on_act_test("endlog")
	await _shot(u, "end_log")
	u.queue_free()
	# the Gauntlet's loss card
	for sd in range(700, 740):
		u = await _open("v14")
		u.gauntlet_open("fighter_kickboxer")
		var g = u.gaunt
		g.seed = sd
		g.act("start")
		var n := 0
		while u.st.over == null and u.q != null and n < 3000:
			u.answer(u.ghost.answer(u.st, MDR.pending(u.st)))
			n += 1
		if g.last != null and not g.last.won:
			print("  gauntlet seed ", sd, " why: ", g.last.get("why", ""))
			break
		u.queue_free()
	await _shot(u, "gauntlet_loss")
	u.queue_free()
	var f := FileAccess.open(out.path_join("stills_ff1_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
