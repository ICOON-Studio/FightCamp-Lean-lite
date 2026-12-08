extends "res://scripts/ui/mmaduel/PCStills.gd"
## RULEFIX1 (S609): the game's stills of the states behind A (his breath at a hidden ?, then after it shows), C (answer cards you hold
## greyed under NOT NOW with the reason), D (a card lost to a knockdown in the log), F (Study Him with Reads full: "no effect") and
## B (Basic Cover picked against his hidden full-threat submission: it does nothing, the log says why) - the same kinds of moment as
## proto/mmaduel/web/shots_rulefix1.py. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsRF1.gd -- docs/rulefix1

const MDO := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const MDS := preload("res://scripts/rules/mmaduel/MDState.gd")


func _find(you: String, him: String, pred: Callable, seeds: Array = range(100, 160)):
	for sd in seeds:
		var u = await _open("v16")
		u.start(you, him, str(sd))
		u.step_until(pred)
		if u.q != null and pred.call(u.q):
			print("  seed ", you, " ", him, " ", sd)
			return u
		u.queue_free()
	print("  NOT FOUND ", you, " ", him)
	return null


func _last_slot(L: Array, f: Callable) -> bool:
	for i in range(L.size() - 1, maxi(-1, L.size() - 8), -1):
		if f.call(i):
			return true
	return false


func _main() -> void:
	# A his turn, an ATTACK ? not Read: his breath shows the breath before that card; then TAKE IT and it shows
	var u = await _find("fighter_chain_wrestler", "fighter_pressure_boxer", func(q):
		var s = q.st.plan.cards[q.k] if (q.t == "read" or q.t == "react") else null
		return s != null and s.resolved and not s.get("revealed", false) and s.tell == "ATTACK" and int(s.get("paid", 0)) > 0)
	if u != null:
		var s: Dictionary = u.st.plan.cards[u.q.k]
		print("  A engine breath ", u.st.f[1].sta, " paid ", s.paid, " card ", u.st.inst[s.iid])
		await _shot(u, "A_breath_hidden")
		u.on_act_test("take")
		await _shot(u, "A_breath_shown")
		u.queue_free()
	# C an answer card you hold that cannot answer here - NOT NOW with the reason
	u = await _find("fighter_kickboxer", "fighter_chain_wrestler", func(q):
		if not (q.t == "read" or q.t == "react") or q.st.plan.cards[q.k].tell != "ATTACK" or q.st.f[q.pi].token <= 0:
			return false
		for iid in q.st.f[q.pi].hand:
			var c: Dictionary = MDO.card_of(q.st, iid)
			if c.kind == "REACTION" and not c.source_positions.has(MDS.pos_of(q.st, q.pi)):
				return true
		return false)
	if u != null:
		await _shot(u, "C_answers_not_now")
		u.queue_free()
	# D a card lost to a knockdown
	u = await _find("fighter_pressure_boxer", "fighter_kickboxer", func(q):
		var L: Array = q.st.log
		return _last_slot(L, func(i): return L[i].t == "FIZZLE" and str(L[i].at).contains("DOWN")), range(100, 220))
	if u != null:
		await _shot(u, "D_knockdown_fizzle")
		u.queue_free()
	# F Study Him with Reads full
	u = null
	for sd in range(100, 220):
		var v = await _open("v16")
		v.start("fighter_chain_wrestler", "fighter_kickboxer", str(sd))
		v.step_until(func(q):
			var L: Array = q.st.log
			var S: Array = v.snaps
			for i in range(L.size() - 1, maxi(0, L.size() - 9), -1):
				if L[i].t == "SLOT" and L[i].card == "study_him" and i < S.size():
					var j: int = i + 1
					while j < L.size() and not ["SLOT", "END", "FIZZLE"].has(L[j].t):
						j += 1
					return j < L.size() and j - 1 < S.size() and int(S[j - 1].f[L[i].p].reads) == int(S[i].f[L[i].p].reads)
			return false)
		if v.q != null:
			print("  seed F ", sd)
			u = v
			break
		v.queue_free()
	if u != null:
		await _shot(u, "F_study_no_effect")
		u.queue_free()
	# B Basic Cover against his hidden submission with his threat full
	u = await _find("fighter_chain_wrestler", "fighter_bjj_technician", func(q):
		var s = q.st.plan.cards[q.k] if (q.t == "read" or q.t == "react") else null
		var R: Dictionary = q.st.rules
		return s != null and s.resolved and not s.get("revealed", false) and MDO.card_of(q.st, s.iid).kind == "SUB" and q.st.f[q.pi].token > 0 \
			and int(q.st.f[1 - q.pi].get("sigV", 0)) >= int(R.thrMax) and R.get("thrNoCover", 0), range(100, 400))
	if u != null:
		await _shot(u, "B_cover_offered")
		for iid in u.st.f[u.q.pi].basics:
			if u.st.inst[iid] == "basic_cover":
				u.on_act_test("ans:" + str(iid))
				break
		await _shot(u, "B_cover_did_nothing")
		u.queue_free()
	var f := FileAccess.open(out.path_join("stills_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	quit(0)
