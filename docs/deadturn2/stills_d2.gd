extends "res://scripts/ui/mmaduel/PCStills.gd"
## DEADTURN2 (S609): the game's still of TEST 1.8 - the same moment as docs/deadturn2/shots_web.py: a standing turn of yours where a
## strike in your hand is one range out of its reach (MDOdds.stretched) and its row says OFF RANGE. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=400 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://docs/deadturn2/stills_d2.gd -- docs/deadturn2

const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")


static func _stretch_turn(q) -> bool:
	if q.t != "commit" or q.pi != 0 or q.st.ground != null or int(q.st.actNo) < 2:
		return false
	for iid in q.st.f[0].hand:
		var c: Dictionary = O.card_of(q.st, iid)
		if O.stretched(q.st, 0, c) and O.legal_now(q.st, 0, c):
			return true
	return false


func _main() -> void:
	var u = null
	for sd in range(9100, 9140):
		u = await _open("v18")
		u.start("fighter_pressure_boxer", "fighter_kickboxer", str(sd))
		u.step_until(func(q): return _stretch_turn(q))
		if u.q != null and _stretch_turn(u.q):
			print("  seed ", sd, " range ", u.q.st.range, " rangeCost ", u.q.st.rules.get("rangeCost"))
			break
		u.queue_free()
	await _shot(u, "turn_v18")
	u.queue_free()
	var f := FileAccess.open(out.path_join("stills_d2_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
