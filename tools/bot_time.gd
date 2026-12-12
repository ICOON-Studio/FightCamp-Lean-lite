extends SceneTree
## S617: how long the computer opponent thinks: every answer of whole bouts timed (the owner's .exe froze for minutes on the ground).
##   <godot> --headless --path . --script res://tools/bot_time.gd -- [bouts=2]
const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
func _initialize() -> void:
	var tune = MDContent.load_ruleset("v19")
	for pr in [["fighter_chain_wrestler", "fighter_bjj_technician", 8], ["fighter_kickboxer", "fighter_pressure_boxer", 5]]:
		var st: Dictionary = MDRules.new_bout(tune, pr[0], pr[1], pr[2])
		var bots := [MDBot.new("LOOKAHEAD", MDRng.hash_seed([pr[2], "a"]), {}), MDBot.new("LOOKAHEAD", MDRng.hash_seed([pr[2], "b"]), {})]
		var all: Array = []
		while true:
			var q: Dictionary = MDRules.pending(st)
			if q.what == "over" or all.size() > 60:
				break
			var t0 := Time.get_ticks_msec()
			var v = bots[q.who].answer(st, q)
			var ms := Time.get_ticks_msec() - t0
			all.append(ms)
			if ms > 400 or q.what == "commit":
				print("BOT %d ms %s act %d at %s" % [ms, q.what, st.actNo, str(st.ground.pos) if st.ground != null else ("CLINCH" if st.clinch else st.range)])
			match str(q.what):
				"commit": MDRules.commit(st, q.who, v if v != null else [])
				"read": MDRules.read(st, q.who, v)
				"react": MDRules.react(st, q.who, v)
				"discard": MDRules.discard(st, q.who, v)
		all.sort()
		print("BOT SUM %s v %s: %d answers, median %d ms, worst %d ms" % [pr[0], pr[1], all.size(), all[all.size() / 2], all[-1]])
	quit(0)
