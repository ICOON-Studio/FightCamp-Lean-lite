extends RefCounted
## Part of tests/mmaduel_screen_test.gd (kept apart for the 500-line rule): it runs these with its own ok() and _open().
## Godot --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/mmaduel_screen_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
## REVIEWFIX1 (S608, REVIEW608): D1 his open card is never named in the log; D2 no empty answer word; D3 one outcome a card; D5 a line
## with why for every fizzle; D4 no "from on top" on top / "on the feet only" in the clinch; D6 a refusal read after the strip says so;
## D7 Space on an empty strip does nothing; D9 the game opens on Puncher's Chance (never for a headless run or a test jump).
func run(t) -> void:
	var LG = load("res://scripts/ui/mmaduel/PCLog.gd")
	var ACT = load("res://scripts/ui/mmaduel/PCActs.gd")
	var tag := RegEx.create_from_string("\\[[^\\]]*\\]")
	var n := {"d1": 0, "fz": 0, "d4": 0, "d6": 0, "d7": 0}
	var F: Array = ["fighter_chain_wrestler", "fighter_bjj_technician", "fighter_kickboxer", "fighter_pressure_boxer"]
	for b in 4:
		var u = t._open("v14" if b < 3 else "v15")
		await t.process_frame
		u.start(F[b], F[(b + 1) % 4], str(4100 + b))
		for i in 900:
			var q = u.q
			if q == null:
				break
			var st: Dictionary = u.st
			if (q.t == "read" or q.t == "react") and not st.plan.cards[q.k].revealed:
				var L: Array = LG.lines(st.log, st.log.size(), u)
				var last: String = tag.sub(L[-1].bb, "", true) if not L.is_empty() else ""
				n.d1 += 1
				t.ok(not last.contains(str(OP.O.card_of(st, st.plan.cards[q.k].iid).name).replace(" (basic)", "")) and last.contains("?"), "D1 his hidden card named in the log: " + last)
			elif q.t == "commit":
				var opts: Array = OP.plan_options(st, q.pi, [])
				var at: String = OP.S.pos_of(st, q.pi)
				for iid in st.f[q.pi].hand + st.f[q.pi].basics:
					var c: Dictionary = OP.O.card_of(st, iid)
					if c.kind == "REACTION" or opts.any(func(o): return o.iid == iid):
						continue
					var w: String = OP.why_not(st, q.pi, [], iid)
					n.d4 += 1
					t.ok(not (w == "from on top" and at.ends_with("_TOP")) and not (w.begins_with("on the feet only") and at == "CLINCH"), "D4 " + c.id + " refused '" + w + "' at " + at)
					if not opts.is_empty() and opts[0].iid != iid:
						var w2: String = OP.why_not(st, q.pi, [{"iid": opts[0].iid, "zone": opts[0].zone}], iid)
						if OP.strip_moves(w2.trim_suffix(" after strip")):
							n.d6 += 1
							t.ok(w2.ends_with(" after strip"), "D6 '" + w2 + "' read after the strip without saying so")
				if not opts.is_empty():   # D6: the "nothing reaches" panel with a card on the strip says it reads after it
					u.draft = [{"iid": opts[0].iid, "zone": opts[0].zone, "target": opts[0].target}]
					for tg in ["head", "body", "legs"]:
						var nw: String = ACT._none_why(u, st, q.pi, tg)
						if nw.contains("reaches"):
							n.d6 += 1
							t.ok(nw.begins_with("After your strip"), "D6 the panel with a strip card says: " + nw.get_slice(char(10), 0))
					u.draft = []
				if u.draft.is_empty() and n.d7 < 2:
					var ev := InputEventKey.new()
					ev.keycode = KEY_SPACE
					ev.pressed = true
					ACT.on_key(u, ev)
					n.d7 += 1
					t.ok(u.q == q and u.st.actNo == st.actNo and u.msg != null, "D7 Space on an empty strip passed the turn")
					u.msg = null
			u.answer(u.ghost.answer(st, MDRules.pending(st)))
		var fz: int = 0
		for e in u.st.log:
			if e.t == "FIZZLE":
				fz += 1
		var fl: int = 0
		for l in LG.lines(u.st.log, u.st.log.size(), u):
			var tx: String = tag.sub(l.bb + " " + str(l.get("right", "")) + " " + " ".join(l.get("subs", [])), "", true)
			t.ok(not tx.contains("undefined") and not tx.contains("<null>") and not tx.strip_edges().ends_with(":"), "D2 an empty word: " + tx)
			t.ok(not (tx.contains("stopped it") and RegEx.create_from_string("missed|HIT \\d|CRIT \\d").search(tx) != null), "D3 two outcomes: " + tx)
			if tx.contains("fizzled"):
				fl += 1
				t.ok(tx.contains("fizzled: "), "D5 a fizzle with no reason: " + tx)
		n.fz += fz
		t.ok(fz == fl, "D5 " + str(fz) + " fizzles in the log, " + str(fl) + " fizzle lines")
		u.queue_free()
	var TS = load("res://scripts/ui/TitleScreen.gd")
	var has: bool = TS.get_script_method_list().any(func(m): return m.name == "opens_on_fight")
	t.ok(has and TS.opens_on_fight(PackedStringArray(), "windows") and not TS.opens_on_fight(PackedStringArray(), "headless") and not TS.opens_on_fight(PackedStringArray(["jump=fight"]), "windows"), "D9 the game opens on Puncher's Chance (not headless, not a test jump)")
	t.ok(n.d1 > 10 and n.d4 > 10 and n.d6 > 5 and n.d7 > 0, "REVIEWFIX1 population " + str(n))
	print("REVIEWFIX1 SCREEN: " + str(n))
