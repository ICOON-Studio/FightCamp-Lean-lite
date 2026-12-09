extends RefCounted
## Part of tests/mmaduel_screen_test.gd (kept apart for the 500-line rule): it runs these with its own ok() and _open().
## Godot --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/mmaduel_screen_test.gd
## REVIEWFIX2 (S610, docs/review609/fable/REVIEW609_FABLE.md section 2): the REVIEW609 defects in the game, through the real screen.
## G1 the reach line names no OFF RANGE card as "in reach"; G2 Recover Breath says "already fresh" only when breath is full;
## G3 a knockout is logged KNOCKOUT; G4 the ground's turn line has no floor step; G5 a card put on the strip leaves no strip card
## selected (the next click adds); G6 the rules switch on the pick screen keeps it and both picks; G7 SETTINGS fits 1080;
## G8 the Gauntlet plays LIVE unless picked for the run, and its pick says which; G9 the reward text is whole above TAKE;
## G10 a new bout draws a new No. Bouts on LIVE 1.9, seeds 4200..4207, the four fighters. Red on main: docs/REVIEWFIX2_RESULT.md.

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")
const DEC := preload("res://scripts/ui/mmaduel/PCDecor.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const FX2_PATH := "res://scripts/ui/mmaduel/PCFix2.gd"


static func _txt(holder: Node) -> String:
	var out: Array = []
	for c in holder.find_children("*", "RichTextLabel", true, false):
		out.append(c.get_parsed_text())
	for c in holder.find_children("*", "Label", true, false):
		out.append(c.text)
	return " ".join(out)


func run(t) -> void:
	var LG = load("res://scripts/ui/mmaduel/PCLog.gd")
	var COR = load("res://scripts/ui/mmaduel/PCCorner.gd")
	var tag := RegEx.create_from_string("\\[[^\\]]*\\]")
	var n := {"g1": 0, "g2": 0, "g3": 0, "ko": 0, "g4": 0}
	var F: Array = ["fighter_pressure_boxer", "fighter_kickboxer", "fighter_chain_wrestler", "fighter_bjj_technician"]
	for b in 8:
		var u = t._open("v19")
		await t.process_frame
		u.start(F[b % 4], F[(b + 1 + b / 4) % 4], str(4200 + b))
		for i in 900:
			var q = u.q
			if q == null:
				break
			var st: Dictionary = u.st
			if q.t == "commit":
				var RF: Dictionary = F5.range_facts(st, q.pi)
				var plain: Array = []
				for o in OP.plan_options(st, q.pi, []):
					if o.card.tell == "ATTACK" and o.card.kind != "FEINT" and not OP.O.stretched(st, q.pi, o.card):
						plain.append(o.card.name)
				for o in OP.plan_options(st, q.pi, []):
					if o.card.tell == "ATTACK" and o.card.kind != "FEINT" and OP.O.stretched(st, q.pi, o.card) and not plain.has(o.card.name):
						n.g1 += 1
						t.ok(not RF.reach.has(o.card.name) and RF.get("price", []).has(o.card.name), "G1 " + str(o.card.name) + " (OFF RANGE) in: " + F5.range_sentence(st, q.pi))
				if st.ground != null and n.g4 < 12:
					n.g4 += 1
					var h := Control.new()
					h.size = Vector2(1400, 40)
					t.root.add_child(h)
					COR.header(h, DEC.snap(st), q, u)
					var tx: String = _txt(h)
					var floor_card: bool = OP.plan_options(st, q.pi, []).any(func(o): return o.target == "floor")
					t.ok(not tx.contains("floor to step") and tx.contains("floor") == floor_card, "G4 on the ground the turn line says: " + tx)
					h.queue_free()
			u.answer(u.ghost.answer(st, MDRules.pending(st)))
		var L: Array = u.st.log
		var lines: Array = []
		for l in LG.lines(L, L.size(), u):
			lines.append(tag.sub(str(l.bb) + " " + str(l.get("right", "")) + " " + " ".join(l.get("subs", [])), "", true).strip_edges())
		var rec: Array = lines.filter(func(x): return x.contains("Recover Breath"))
		var kdl: Array = lines.filter(func(x): return x.begins_with("KNOCKDOWN ·") or x.begins_with("KNOCKOUT ·"))
		var r := 0
		var k := 0
		for j in L.size():
			var e: Dictionary = L[j]
			if e.t == "SLOT" and u.C.cards.has(e.card) and u.C.cards[e.card].kind == "RECOVERY" and j < u.snaps.size():
				var bf: Dictionary = u.snaps[j].f[int(e.p)]
				var fresh: bool = int(bf.sta) >= int(u.R.maxSta) and int(bf.fat) <= 0
				var tx2: String = rec[r] if r < rec.size() else ""
				r += 1
				n.g2 += 1
				t.ok(tx2.contains("already fresh") == fresh, "G2 Recover Breath at " + str(bf.sta) + " breath, fatigue " + str(bf.fat) + ": " + tx2)
			if e.t == "KNOCKDOWN":
				var ko: bool = j + 1 < L.size() and L[j + 1].t == "OVER" and (str(L[j + 1].get("method", "")).begins_with("KO") or str(L[j + 1].get("method", "")).begins_with("TKO"))
				var tx3: String = kdl[k] if k < kdl.size() else ""
				k += 1
				n.g3 += 1
				if ko:
					n.ko += 1
				t.ok(tx3.begins_with("KNOCKOUT · ") if ko else tx3.begins_with("KNOCKDOWN · "), "G3 " + ("the knockout" if ko else "a knockdown") + " logged: " + tx3)
		u.queue_free()
	# G3 again on a bout that ends on a knockout (the first of a few seeds that has one)
	for sd in range(200, 260):
		var u = t._open("v19")
		await t.process_frame
		u.start("fighter_pressure_boxer", "fighter_kickboxer", str(sd))
		var m := 0
		while u.q != null and m < 3000:
			u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
			m += 1
		var L: Array = u.st.log
		var j: int = L.size() - 2
		if j >= 0 and L[j].t == "KNOCKDOWN" and str(u.st.over.get("method", "")).begins_with("KO"):
			var ll: Array = LG.lines(L, L.size(), u)
			var last: String = tag.sub(str(ll[-1].bb), "", true) if not ll.is_empty() else ""
			n.ko += 1
			t.ok(last.begins_with("KNOCKOUT · ") and last.ends_with("out"), "G3 the knockout of bout " + str(sd) + " logged: " + last)
			u.queue_free()
			break
		u.queue_free()
	t.ok(n.g1 > 5 and n.g2 > 3 and n.g3 >= 1 and n.ko >= 1 and n.g4 > 3, "REVIEWFIX2 population " + str(n))
	print("REVIEWFIX2 GAME population ", n)
	await _clicks(t)


func _clicks(t) -> void:
	var FX2 = load(FX2_PATH) if ResourceLoader.exists(FX2_PATH) else null
	var u = t._open("v19")
	await t.process_frame
	# G6: the rules switch on the pick screen keeps the pick screen and both picks
	u.on_act_test("pick:him:fighter_bjj_technician")
	u.on_act_test("rules:v19kd")
	t.ok(u.pick_ov != null and u.rules_key == "v19kd" and u.pick_sel.him == "fighter_bjj_technician", "G6 a rules switch on the pick screen keeps it and the picks")
	u.on_act_test("rules:v19")
	# G5: his head -> a card from the list: no strip card is selected, the hand adds the next one
	u.hints = false
	u.start("fighter_pressure_boxer", "fighter_kickboxer", "4210")
	var n := 0
	while u.q != null and not (u.q.t == "commit" and u.st.ground == null and u.st.kd == null) and n < 300:
		u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
		n += 1
	if u.q != null:
		var tg := ""
		for t2 in ["head", "body", "legs"]:
			if tg == "" and not OP.for_target(OP.plan_options(u.st, u.q.pi, []), t2).is_empty():
				tg = t2
		u.on_target(tg)
		u.on_act_test("pickadd:0")
		t.ok(u.draft.size() == 1 and u.focus == -1, "G5 the card put on the strip from his " + tg + " is selected: the next hand click swaps it (focus " + str(u.focus) + ")")
		u.focus = 0
		u.rerender()
		await t.process_frame
		t.ok(FX2 != null and _txt(u.holders.left).contains("SWAP"), "G5 the panel under a selected strip card says a click there swaps")
	# G10: a new bout from the pick screen draws a new No.
	u.start("fighter_pressure_boxer", "fighter_kickboxer", "5150")
	n = 0
	while u.q != null and n < 3000:
		u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
		n += 1
	u.on_act_test("picker")
	t.ok(str(u.pick_sel.seed) != "5150", "G10 PICK FIGHTERS after bout 5150 shows " + str(u.pick_sel.seed))
	u.pick_sel.seed = "5150"
	u.show_pick()
	u.on_act_test("fight")
	t.ok(str(u.seed) != "5150", "G10 FIGHT from the pick screen (menu path) plays the last bout's No. again: " + str(u.seed))
	# G7: SETTINGS - nothing past the 1080 bottom
	var f = u.front
	f.open("settings")
	await t.process_frame
	await t.process_frame
	var low: Array = []
	for c in f.body.find_children("*", "Control", true, false):
		if c.is_visible_in_tree() and c.get_global_rect().end.y > 1080.5:
			low.append(str(c.name) + "@" + str(int(c.get_global_rect().end.y)))
	t.ok(low.is_empty(), "G7 SETTINGS past the 1080 bottom: " + str(low.slice(0, 6)))
	f.close()
	# G8: the rules last tried are TEST 2.0; the Gauntlet's pick says which rules the run plays and the run plays LIVE
	u.set_rules("v19kd")
	u.gauntlet_open("fighter_kickboxer")
	var g = u.gaunt
	t.ok(u.gaunt_ov != null and u.gaunt_ov.find_child("RunRules", true, false) != null, "G8 the Gauntlet's pick does not say which rules the run plays")
	g.act("start")
	t.ok(u.rules_key == "v19", "G8 the Gauntlet run took the rules last tried: " + u.rules_key)
	# G9: the reward scene with Cage Cut: its words whole, above TAKE
	n = 0
	while u.st.over == null and u.q != null and n < 3000:
		u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
		n += 1
	if g.scene == "reward":
		g.offer.cards[0] = "cage_cut"
		g.draw()
		await t.process_frame
		await t.process_frame
		var host = u.gaunt_ov.find_child("offer_cage_cut", true, false)
		var does = null
		for c in host.find_children("*", "RichTextLabel", false, false) if host != null else []:
			if c.get_parsed_text().begins_with(W.does(u.C.cards.cage_cut).substr(0, 12)):
				does = c
		var take = host.find_child("take_cage_cut", true, false) if host != null else null
		var bottom: float = does.position.y + does.get_content_height() if does != null else 9999.0
		t.ok(does != null and take != null and does.get_content_height() <= does.size.y + 1 and bottom <= take.position.y + 1 and host.get_global_rect().position.y + take.position.y + take.size.y <= 1080, "G9 Cage Cut's reward text cut or under TAKE (text %d of %d px, ends %d, TAKE at %d)" % [does.get_content_height() if does != null else -1, does.size.y if does != null else -1, bottom, take.position.y if take != null else -1])
	else:
		t.ok(false, "G9 no reward scene (" + str(g.scene) + ")")
	u.queue_free()
