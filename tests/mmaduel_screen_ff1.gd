extends RefCounted
## Part of tests/mmaduel_screen_test.gd (kept apart for the 500-line rule): it runs these with its own ok() and _open().
## FIVEFIX1 (S608, the critics' five fixes; each red on main): F1 a turn by the hand panel - one click a card (add:<i>), the hand
## stays on screen, no "drop one" and no stop on his turns without an attack, a standing turn in 4 clicks or fewer, SPEED saved;
## F2 the end card's why line (= PCFive.why_of) and FIGHT LOG, the judges' rounds sum to the bout's cards, damage by round to the
## log; F3 a fresh save starts on the Learner (GREEDY) with the coach, Fighter after a bout, DIFFICULTY in Settings, SHOW ME AGAIN
## in HOW TO PLAY, the pick screen says who reads; F5 the range sentence on top of the left panel on every turn.

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const F5_PATH := "res://scripts/ui/mmaduel/PCFive.gd"


static func _texts(n: Node, out: Array) -> Array:
	if n is RichTextLabel:
		out.append((n as RichTextLabel).get_parsed_text())
	elif n is Label:
		out.append((n as Label).text)
	for c in n.get_children():
		_texts(c, out)
	return out


func run(t) -> void:
	if not ResourceLoader.exists(F5_PATH):
		t.ok(false, "FIVEFIX1: no PCFive.gd")
		return
	var F5 = load(F5_PATH)
	var n := {"turns": 0, "standing": 0, "clicks": 0, "clicks_st": 0, "drops": 0, "his_empty": 0, "sent": 0}
	var F: Array = ["fighter_pressure_boxer", "fighter_chain_wrestler", "fighter_kickboxer", "fighter_bjj_technician"]
	for b in 2:
		var u = t._open("v16" if b == 0 else "v19")   # OLD 1.6, then LIVE 1.9 (S609: the strikers kit cards of 1.7 are inside 1.9)
		await t.process_frame
		u.start(F[b * 2], F[(b * 2 + 1) % 4], str(5600 + b))
		if b == 1:
			t.ok(u.rules_version == "1.9" and u.C.rules.kit.get("fighter_kickboxer", []).has("short_knee") and u.st.f[0].basics.any(func(i): return str(u.st.inst[i]) == "short_knee"), "F4 LIVE 1.9: the Kickboxer holds the Short Knee")
		for i in 900:
			var q = u.q
			if q == null:
				break
			var st: Dictionary = u.st
			t.ok(q.t != "discard", "F1 the screen stopped on \"drop one\"")
			if q.t == "read":
				var any_atk := false
				for j in range(q.k, st.plan.cards.size()):
					any_atk = any_atk or st.plan.cards[j].tell == "ATTACK"
				t.ok(any_atk, "F1 his turn with no attack left stopped for an answer")
			if q.t == "commit" or q.t == "read" or q.t == "react":
				var want: String = F5.range_sentence(st, q.pi)
				var tx: Array = _texts(u.holders.left, [])
				t.ok(not tx.is_empty() and str(tx[0]).ends_with(want), "F5 the range sentence is not on top of the left panel: " + (str(tx[0]) if not tx.is_empty() else "-"))
				n.sent += 1
			if q.t == "commit":
				var plan = u.ghost.answer(st, MDRules.pending(st))
				var clicks: int = 0
				for x in plan:
					var opts: Array = OP.plan_options(st, q.pi, u.draft)
					var j: int = -1
					for oi in opts.size():
						if j < 0 and opts[oi].id == O.card_of(st, x.iid).id and opts[oi].zone == x.zone:
							j = oi
					t.ok(j >= 0, "F1 " + str(O.card_of(st, x.iid).id) + " is not a row of the hand")
					if j < 0:
						break
					var before: int = u.draft.size()
					u.on_act_test("add:" + str(j))
					clicks += 1
					t.ok(u.draft.size() == before + 1 and u.focus == -1, "F1 a hand click did not add the card and keep the hand on screen")
				var standing: bool = st.ground == null and st.kd == null
				u.on_act_test("go")
				clicks += 1
				n.turns += 1
				n.clicks += clicks
				if standing:
					n.standing += 1
					n.clicks_st += clicks
				continue
			u.answer(u.ghost.answer(st, MDRules.pending(st)))
		n.drops += u.drops.size()
		# F2: the end card
		var st2: Dictionary = u.st
		t.ok(st2.over != null and u.end_ov != null, "F2 the bout did not end on the end card")
		if u.end_ov != null:
			var why = F5.why_of(st2, u.human)
			var wn = u.end_ov.find_child("Why", true, false)
			t.ok(wn != null and wn.get_parsed_text() == str(why.text) and str(why.text).length() > 10, "F2 the end card's why line: " + (wn.get_parsed_text() if wn != null else "none"))
			t.ok(u.end_ov.find_child("EndLog", true, false) != null, "F2 no FIGHT LOG button on the end card")
			if st2.over.get("cards") != null:
				var JR: Dictionary = F5.judge_rounds(st2)
				for jn in JR:
					var s0: int = 0
					var s1: int = 0
					for r in JR[jn]:
						s0 += r[0]
						s1 += r[1]
					t.ok(s0 == st2.over.cards[jn][0] and s1 == st2.over.cards[jn][1], "F2 judge " + str(jn) + " rounds do not sum to the card")
			var dl := [0, 0]
			for e in st2.log:
				if e.t == "DMG":
					dl[e.p] += e.d
			var DR: Array = F5.dmg_by_round(st2)
			var d0: int = 0
			var d1: int = 0
			for r2 in DR:
				d0 += r2[0]
				d1 += r2[1]
			t.ok(d0 == dl[0] and d1 == dl[1], "F2 damage by round v the log")
			u.on_act_test("endlog")
			t.ok(u.end_log and u.end_ov != null and u.end_ov.find_child("Why", true, false) != null, "F2 FIGHT LOG does not open on the end card")
		u.queue_free()
	var avg: float = float(n.clicks_st) / maxf(1.0, n.standing)
	t.ok(avg <= 4.0, "F1 a standing turn takes %.2f clicks (4 or fewer)" % avg)
	print("FIVEFIX1 GAME: turns %d, clicks a turn %.2f, standing %.2f, drops played by themselves %d, range sentences %d" % [n.turns, float(n.clicks) / maxf(1.0, n.turns), avg, n.drops, n.sent])
	# F3: a fresh save, the Learner, the coach, DIFFICULTY, SHOW ME AGAIN, who reads; F1 SPEED saved
	var p: String = ProjectSettings.globalize_path("user://pc_ff1_settings.json")
	if FileAccess.file_exists("user://pc_ff1_settings.json"):
		DirAccess.remove_absolute(p)
	var u3 = t._open("v16")
	u3.settings_path = "user://pc_ff1_settings.json"
	await t.process_frame
	t.ok(F5.difficulty(u3) == "learner" and F5.coach_on(u3), "F3 a fresh save is not the Learner with the coach")
	u3.diff_override = "learner"
	u3.coach_force = true
	u3.start("fighter_chain_wrestler", "fighter_pressure_boxer", "5700")
	t.ok(u3.bot.kind == "GREEDY" and u3.coach == 0, "F3 the Learner bout: bot " + str(u3.bot.kind) + ", coach " + str(u3.coach))
	u3.on_act_test("speed")
	t.ok(int(u3.setting("speed", 0)) == u3.speed and u3.speed == 2, "F1 SPEED is not saved")
	u3.speed = 1
	u3.save_settings()
	F5.note_bout(u3)
	t.ok(F5.difficulty(u3) == "fighter" and not F5.coach_on(u3), "F3 after one bout the default is not Fighter / the coach stays on")
	u3.save_settings({"diff": "learner"})
	t.ok(F5.difficulty(u3) == "learner", "F3 the Settings choice is ignored")
	u3.save_settings({"diff": ""})
	u3.show_help(true)
	t.ok(u3.help_ov != null and u3.help_ov.find_child("CoachAgain", true, false) != null, "F3 HOW TO PLAY has no SHOW ME AGAIN")
	u3.on_act_test("coachagain")
	t.ok(F5.coach_on(u3) and u3.coach == 0, "F3 SHOW ME AGAIN does not bring the coach back")
	u3.show_pick()
	var who = u3.pick_ov.find_child("Who", true, false) if u3.pick_ov != null else null
	t.ok(who != null and who.get_parsed_text().contains("THE COMPUTER"), "F3 the pick screen does not say who reads")
	var src: String = FileAccess.get_file_as_string("res://scripts/ui/mmaduel/PCFrontParts.gd")
	t.ok(src.contains("\"seg\", \"diff\", [[\"learner\", \"LEARNER\"], [\"fighter\", \"FIGHTER\"]]"), "F3 no DIFFICULTY in Settings")
	var gsrc: String = FileAccess.get_file_as_string("res://scripts/ui/mmaduel/PCGauntlet.gd")
	t.ok(gsrc.contains("F5.why_of(st, 0)") and gsrc.contains("why.fam"), "F2 the Gauntlet's loss card does not use the why line / its answer")
	u3.queue_free()
