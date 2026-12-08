extends "res://scripts/ui/mmaduel/PCStills.gd"
## REVIEWFIX1 (S608): the game's stills of the four states behind D1 (his open card in the log), D4 (a card refused in his guard + the
## position box), D5 (a fizzle line in the log), D6 (the "nothing reaches" panel read after a strip card) - the same kinds of moment as
## proto/mmaduel/web/shots_fix1.py. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://scripts/ui/mmaduel/PCStillsFix1.gd -- docs/reviewfix1 <before|after>

const MDO := preload("res://scripts/rules/mmaduel/MDOdds.gd")
var suf := "after"


func _hand_has(st: Dictionary, pi: int, f: Callable) -> bool:
	for iid in st.f[pi].hand + st.f[pi].basics:
		if f.call(MDO.card_of(st, iid)):
			return true
	return false


func _away(c: Dictionary) -> bool:
	return c.kind == "MOVE" and c.get("dir") == "AWAY"


## the first seed of this pairing where pred holds
func _find(you: String, him: String, pred: Callable):
	for sd in range(100, 140):
		var u = await _open("v14")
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
	# D1 his open card in the log
	var u = await _find("fighter_chain_wrestler", "fighter_kickboxer", func(q): return (q.t == "read" or q.t == "react") and q.k >= 1 and not q.st.plan.cards[q.k].get("revealed", false) and q.st.plan.cards[q.k].tell == "ATTACK")
	await _shot(u, "D1_log_his_card_" + suf)
	u.queue_free()
	# D4 on top in his guard, YOUR CARDS open
	u = await _find("fighter_chain_wrestler", "fighter_bjj_technician", func(q):
		var g = q.st.ground
		return q.t == "commit" and g != null and g.top == q.pi and str(g.pos).ends_with("GUARD") and _hand_has(q.st, q.pi, func(c):
			for x in c.source_positions:
				if not ["SIDE_CONTROL_TOP", "MOUNT_TOP", "BACK_CONTROL_TOP", "HALF_GUARD_TOP"].has(x):
					return false
			return true))
	u.on_act_test("hand")
	await _shot(u, "D4_guard_top_refusal_" + suf)
	u.queue_free()
	# D5 a fizzle among the last events
	u = await _find("fighter_pressure_boxer", "fighter_bjj_technician", func(q):
		var L: Array = q.st.log
		for i in range(L.size() - 1, maxi(-1, L.size() - 5), -1):
			if L[i].t == "FIZZLE":
				return true
		return false)
	await _shot(u, "D5_fizzle_line_" + suf)
	u.queue_free()
	# D6 at CLOSE, a step back on the strip, his head / body / legs until "nothing reaches"
	for sd in range(100, 140):
		u = await _open("v14")
		u.start("fighter_pressure_boxer", "fighter_kickboxer", str(sd))
		var pred := func(q): return q.t == "commit" and q.st.ground == null and q.st.kd == null and not q.st.clinch and q.st.range == "CLOSE" and _hand_has(q.st, q.pi, _away)
		u.step_until(pred)
		var got := false
		if u.q != null and pred.call(u.q):
			for t in ["head", "body", "legs"]:
				u.draft = []
				u.msg = null
				u.pick_t = ""
				for iid in u.st.f[u.q.pi].hand + u.st.f[u.q.pi].basics:
					if u.draft.is_empty() and _away(MDO.card_of(u.st, iid)):
						u.draft.append({"iid": iid, "zone": null, "target": "floor"})
				u.on_target(t)
				if u.msg != null and str(u.msg.text).to_lower().contains("nothing reaches"):
					got = true
					print("  seed ", sd, " ", t)
					break
		if got:
			break
		u.queue_free()
	await _shot(u, "D6_after_strip_" + suf)
	var f := FileAccess.open(out.path_join("stills_godot_" + suf + ".json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	quit(0)
