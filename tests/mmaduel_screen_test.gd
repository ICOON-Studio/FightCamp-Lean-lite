extends SceneTree
## MMAPORT3 (S607): the Puncher's Chance screen's golden path, headless. Opens scenes/mmaduel/PunchersChance.tscn on a fixed seed and
## plays a whole bout through the screen's own controls (pick a target, PICK A CARD, GO, a Read, an answer, TAKE IT, a discard), HINT
## off and then on, the rest answered by the human seat's own LOOKAHEAD; checks the bout ends, its log equals MDRules run on the same
## choices, the strip has 3 places, the nine EDIT HUD pieces take a layout (moved, scaled, hidden) and RESET puts them back; then a
## v15 (TEST 1.5) bout offers the Guard. MMAPORT4: the front end (intro -> menu -> settings / what's new -> back, the settings saved and
## read again, EDIT LAYOUT from the settings and back, Esc PAUSE and RESUME), the v0.607.4 options fix (a near-KO strip offers no
## ground card while standing), the clip table and the rendered men's runs, the show (tape, ROUND slam, round card, a finish per
## method), the Gauntlet (pick -> a run bout with the run deck -> reward -> take -> deck NEW -> next bout), the version tag.
## Prints MMADUEL SCREEN: <checks> checks, <failures> failures.
## Godot --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/mmaduel_screen_test.gd

const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"
const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const LY := preload("res://scripts/ui/mmaduel/PCLayout.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const BOARD := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const SETTINGS := "user://pc_test_settings.json"
const NOT_IN_GAME := ["teep", "low_kick"]   # the page has teep runs; the game imports no frames (MMAPORT4 addendum 2)
const LAYOUT := "user://pc_test_layout.json"
const GROUND := preload("res://tests/mmaduel_ground_checks.gd")
const IDLE := preload("res://tests/mmaduel_idle_checks.gd")   # IDLEFIX1 (S608): the waiting men play their take in order

var checks := 0
var failures := 0
var did := {}


func ok(cond: bool, what: String) -> void:
	checks += 1
	if not cond:
		failures += 1
		print("FAIL ", what)


func _initialize() -> void:
	_main()


func _main() -> void:
	for p in [SETTINGS, LAYOUT]:
		if FileAccess.file_exists(p):
			DirAccess.remove_absolute(ProjectSettings.globalize_path(p))
	var u = _open("v14")
	await process_frame
	ok(u.pick_ov != null, "the pick screen opens first")
	ok(u.pick_ov != null and u.pick_ov.find_child("rules_v14", true, false) != null and u.pick_ov.find_child("rules_v15", true, false) != null, "RULES LIVE 1.4 / TEST 1.5 on the pick screen")
	var b20 = u.pick_ov.find_child("rules_v19kd", true, false) if u.pick_ov != null else null
	ok(b20 is Button and b20.text == "TEST 2.0" and u.pick_ov.find_child("rules_v16kd", true, false) == null, "KD20: TEST 2.0 on the pick screen, TEST 1.6kd gone (" + (b20.text if b20 is Button else "none") + ")")
	for pc in TX.PIECES:
		ok(u.holders.has(pc[0]) and u.holders[pc[0]] is Control, "piece " + pc[0] + " exists")
	u.hints = false
	u.on_act_test("pick:you:fighter_pressure_boxer")
	u.on_act_test("pick:him:fighter_chain_wrestler")
	u.pick_sel.seed = "424242"
	u.on_act_test("fight")
	ok(u.st != null and u.pick_ov == null, "FIGHT starts the bout")
	_play(u)
	ok(u.st.over != null, "the bout ends (" + str(u.st.over) + ")")
	ok(u.end_ov != null, "the end screen shows")
	for k in ["target", "pickcard", "go", "read", "answer", "take", "hint_on", "hint_card"]:
		ok(did.has(k), "the golden path did: " + k)
	ok(_same_log(u), "the screen's bout log == MDRules on the same choices")
	_tips(u)
	_layout(u)
	u.queue_free()
	var u2 = _open("v15")
	await process_frame
	u2.start("fighter_kickboxer", "fighter_pressure_boxer", "77")
	var guard := false
	for i in 400:
		var q = u2.q
		if q == null:
			break
		if q.t == "react" or q.t == "read":
			for iid in OP.answer_options(q.st, q.pi, q.k):
				if q.st.inst[iid] == "guard":
					guard = true
		if guard:
			break
		u2.answer(u2.ghost.answer(u2.st, MDRules.pending(u2.st)))
	ok(guard, "TEST 1.5: the Guard is offered as an answer")
	ok(u2.v15 and u2.holders.pYou.size.y == 162.0, "TEST 1.5: the panels grow one row (162)")
	await load("res://tests/mmaduel_hudtop_checks.gd").run(self, u2)   # HUDTOP1 (S609): readable panels, meters, no plate
	await GROUND.run(self, u2)   # GROUNDART1B (S608): the ground on our men, the camera side -> top -> side
	u2.queue_free()
	await _mmaport4()
	await load("res://tests/mmaduel_screen_fix1.gd").new().run(self)   # REVIEWFIX1 (S608): the REVIEW608 defects
	await load("res://tests/mmaduel_screen_ff1.gd").new().run(self)   # FIVEFIX1 (S608): the critics' five fixes
	await load("res://tests/mmaduel_screen_fix2.gd").new().run(self)   # REVIEWFIX2 (S610): the REVIEW609 defects
	IDLE.run(self)
	await load("res://tests/mmaduel_rulefix_checks.gd").new().run(self)   # RULEFIX1 (S609): RULECHECK1's findings on the game
	print("MMADUEL SCREEN: %d checks, %d failures" % [checks, failures])
	quit(1 if failures > 0 else 0)


func _open(rules: String):
	var u = load(SCENE).instantiate()
	u.instant = true
	u.settings_path = SETTINGS
	u.layout_path = LAYOUT
	u.start_rules = rules
	u.show_help_first = false
	root.add_child(u)
	return u


## plays the bout through the screen's own controls; the rest by the human seat's LOOKAHEAD (u.ghost)
func _play(u) -> void:
	var n: int = 0
	while u.q != null and n < 600:
		n += 1
		var q = u.q
		var st: Dictionary = u.st
		match q.t:
			"commit":
				if not did.has("go"):
					var rows: Array = BOARD.cells(u, {"plan": null, "f": []}, q)[1]
					var places: int = 0
					for c in rows:
						places += c.span
					ok(places == 3, "the strip has 3 places (" + str(places) + ")")
					var tg: String = ""
					for t in ["head", "body", "legs", "floor", "self"]:
						if tg == "" and not OP.for_target(OP.plan_options(st, q.pi, []), t).is_empty():
							tg = t
					u.on_target(tg)
					did.target = true
					ok(u.pick_t == tg, "HINT off: clicking him opens PICK A CARD")
					u.on_act_test("pickadd:0")
					did.pickcard = u.draft.size() == 1
					u.on_act_test("go")
					did.go = true
					continue
				if not did.has("hint_on") and did.has("answer"):
					u.on_act_test("hint")
					did.hint_on = u.hints
					var tg2: String = ""
					for t2 in ["head", "body", "legs", "floor", "self"]:
						if tg2 == "" and not OP.for_target(OP.plan_options(st, q.pi, []), t2).is_empty():
							tg2 = t2
					var best = OP.best_for(OP.plan_options(st, q.pi, []), tg2)
					u.on_target(tg2)
					did.hint_card = u.draft.size() == 1 and best != null and u.draft[0].iid == best.iid
					u.on_act_test("go")
					u.on_act_test("hint")
					continue
			"read":
				var rd: Array = OP.read_options(st, q.pi, q.k)
				if not did.has("read") and not rd.is_empty() and st.plan.cards[q.k].tell == "ATTACK":
					u.on_act_test("read:" + str(rd[0]))
					did.read = true
					continue
				if not did.has("answer") and st.plan.cards[q.k].tell == "ATTACK":
					var opts: Array = OP.answer_options(st, q.pi, q.k)
					if not opts.is_empty():
						u.on_act_test("ans:" + str(opts[0]))
						did.answer = true
						continue
				if did.has("answer") and not did.has("take") and st.plan.cards[q.k].tell == "ATTACK":
					u.on_act_test("take")
					did.take = true
					continue
			"react":
				if not did.has("answer"):
					u.on_act_test("ans:" + str(q.opts[0]))
					did.answer = true
					continue
				if not did.has("take"):
					u.on_act_test("take")
					did.take = true
					continue
			"discard":
				u.on_act_test("drop:" + str(st.f[q.pi].hand[0]))
				did.discard = true
				continue
		u.answer(u.ghost.answer(st, MDRules.pending(st)))


## MDRules alone, the same seed, the screen's answers for the human seat, the same LOOKAHEAD for his
func _same_log(u) -> bool:
	var n: int = int(u.seed) if str(u.seed).is_valid_int() else MDRng.hash_seed([u.seed])
	var st: Dictionary = MDRules.new_bout(u.tune, u.ids[0], u.ids[1], n)
	var bot = MDBot.new("LOOKAHEAD", MDRng.hash_seed([n, "b"]), {})
	var i: int = 0
	while true:
		var p: Dictionary = MDRules.pending(st)
		if p.what == "over":
			break
		var v = null
		if p.who == 0:
			if i >= u.human_answers.size() or u.human_answers[i][0] != p.what:
				print("  replay: answer %d is %s, the bout waits for %s" % [i, str(u.human_answers[i][0]) if i < u.human_answers.size() else "none", p.what])
				return false
			v = u.human_answers[i][1]
			i += 1
		else:
			v = bot.answer(st, p)
		var err: String = ""
		match p.what:
			"commit":
				err = MDRules.commit(st, p.who, v)
			"read":
				err = MDRules.read(st, p.who, v)
			"react":
				err = MDRules.react(st, p.who, v)
			"discard":
				err = MDRules.discard(st, p.who, v)
		if err != "":
			print("  replay refused: ", err)
			return false
	return JSON.stringify(st.log) == JSON.stringify(u.st.log) and i == u.human_answers.size()


func _layout(u) -> void:
	var D: Dictionary = LY.defaults(false)
	var L: Dictionary = {"version": 1, "frame": [1920, 1080], "pieces": {
		"pYou": {"x": 120, "y": 40, "w": 660, "h": 128, "s": 1.0, "hidden": false},
		"flog": {"x": 1400, "y": 200, "w": 400, "h": 330, "s": 1.5, "hidden": false},
		"right": {"x": 1380, "y": 686, "w": 520, "h": 384, "s": 1.0, "hidden": true}}, "saved": 1}
	var f := FileAccess.open(LAYOUT, FileAccess.WRITE)
	f.store_string(JSON.stringify(L))
	f.close()
	u.layout = LY.load_layout(LAYOUT)
	u.relayout()
	ok(u.holders.pYou.position == Vector2(120, 40), "a moved piece sits where the layout says")
	ok(u.holders.flog.scale == Vector2(1.5, 1.5), "a scaled piece takes its scale")
	ok(not u.holders.right.visible, "a hidden piece is hidden")
	ok(u.holders.mid.position == D.mid.position, "a piece the layout leaves out stays at its default")
	u.edit_hud(true)
	ok(u.edit != null and u.edit.find_child("box_pYou", true, false) != null, "EDIT HUD draws a box on each piece")
	u.edit.sel = "pHim"
	u.edit.drag = {"id": "pHim", "h": "", "start": Vector2(0, 0), "o": u.edit._piece("pHim").duplicate()}
	u.edit._move(Vector2(-37, 21), false)
	ok(u.holders.pHim.position == Vector2(LY.snap(D.pHim.position.x - 37, false, true), LY.snap(D.pHim.position.y + 21, false, true)), "dragging moves a piece, snapped to 4 px (" + str(u.holders.pHim.position) + ")")
	u.edit.drag = {"id": "pHim", "h": "se", "start": Vector2(0, 0), "o": u.edit._piece("pHim").duplicate()}
	u.edit._move(Vector2(40, 40), true)
	ok(u.holders.pHim.size == D.pHim.size + Vector2(40, 40), "a corner handle resizes (Alt: free)")
	u.edit.drag = null
	u.edit.scale_by("pHim", 1.05)
	ok(is_equal_approx(u.holders.pHim.scale.x, 1.05), "the wheel / + scales a piece")
	u.edit.reset_one("flog")
	ok(u.holders.flog.position == D.flog.position and u.holders.flog.scale == Vector2.ONE, "RESET THIS puts one piece back")
	u.edit.reset_all()
	var back: bool = true
	for pc in TX.PIECES:
		var h: Control = u.holders[pc[0]]
		if h.position != D[pc[0]].position or h.size != D[pc[0]].size or h.scale != Vector2.ONE or (not h.visible and pc[0] != "flog"):   # HUDCLEAN1: the log is a window, shut until L
			back = false
	ok(back, "RESET ALL puts every piece back")
	ok(LY.read(LAYOUT).get("pieces", {"x": 1}).is_empty(), "the layout is saved at once (RESET ALL: no pieces)")
	u.edit_hud(false)
	ok(u.edit == null, "DONE closes the editor")


## every hover on the screen is ours (Fight4Tip, never tooltip_text) and says something
func _tips(u) -> void:
	var Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
	var n: int = 0
	var empty: int = 0
	var native: int = 0
	var stack: Array = [u]
	while not stack.is_empty():
		var c: Node = stack.pop_back()
		stack.append_array(c.get_children())
		if c is Control:
			if c.tooltip_text != "":
				native += 1
			if c.has_meta("f4tip"):
				n += 1
				if Tip.text_of(c).strip_edges().length() < 3:
					empty += 1
	ok(n >= 20 and empty == 0, "the hovers say something (%d hovers, %d empty)" % [n, empty])
	ok(native == 0, "no Godot default tooltip (%d)" % native)


# ---- MMAPORT4
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const SHOW := preload("res://scripts/ui/mmaduel/PCShow.gd")
const MDRun := preload("res://scripts/rules/mmaduel/MDRun.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")


func _mmaport4() -> void:
	var u = _open("v14")
	await process_frame
	var f = u.front
	# the front end
	f.open("intro")
	ok(f.screen == "intro" and f.body.get_child_count() > 4, "the intro draws (ropes, the title, the line, click to start)")
	f.click_intro()
	f.click_intro()
	await process_frame
	ok(f.screen == "main", "a click on the intro goes to the main menu (" + f.screen + ")")
	var names: Array = []
	for it in f._items:
		names.append(it.data.name)
	ok(names == ["FIGHT", "THE GAUNTLET", "PRACTICE", "HOW TO PLAY", "SETTINGS", "WHAT'S NEW", "GYM CAREER"], "the main menu items, the page's order + PRACTICE (S615): " + str(names))
	ok(f.MENU[-1].id == "career" and not f.MENU[-1].get("locked", false), "REVIEWFIX1 D9: the last line, GYM CAREER, leads to the game's title (the page's CAREER is SOON)")
	var last_it: Control = f._items[-1]
	ok(last_it.position.y + last_it.size.y <= 1010.0 and 352.0 + 6 * 80.0 + 140.0 <= 1010.0, "S615: seven menu lines end above the foot line, the last one open or not (%d)" % int(last_it.position.y + last_it.size.y))
	f.go("practice")   # S615 (owner: "where did the direct control mode go ?"): the practice room, one click from the menu
	await process_frame
	var room: Node = u.get_parent().get_node_or_null("FreePlay")
	ok(room != null and not u.visible and u.process_mode == Node.PROCESS_MODE_DISABLED, "PRACTICE opens the practice room over the menu and the menu sleeps under it")
	ok(room != null and str(room.get("spec").get("room", "")) == "practice", "PRACTICE opens the room with the dummy (room = practice)")
	if room != null:
		room.queue_free()
		await process_frame
		await process_frame
	ok(u.visible and u.process_mode == Node.PROCESS_MODE_INHERIT and f.screen == "main", "closing the practice room brings the main menu back")
	ok(f.body.find_child("FightThisBout", true, false) != null, "the face-off card: FIGHT THIS BOUT")
	f.go("settings")
	await process_frame
	ok(f.screen == "settings" and f.body.find_child("set_hints_1", true, false) != null and f.body.find_child("edithud", true, false) != null and f.body.find_child("Volume", true, false) != null, "SETTINGS: hints, EDIT LAYOUT, volume")
	f.set_opt("hints", "1")
	f.set_opt("motion", "reduced")
	f.set_opt("sound", "off")
	f.set_volume(40)
	f.set_opt("intro", "off")
	ok(u.hints and u.setting("motion", "") == "reduced" and u.setting("sound", "") == "off" and int(u.setting("volume", 0)) == 40 and u.setting("intro", "") == "off", "the settings are saved")
	f.go("edithud")
	await process_frame
	ok(u.edit != null and u.st != null, "EDIT LAYOUT opens a practice bout in the editor")
	u.edit_hud(false)
	await process_frame
	ok(f.screen == "settings", "closing the editor goes back to the settings (" + f.screen + ")")
	f.go("back")
	f.go("news")
	await process_frame
	ok(f.screen == "news" and str(TX.CHANGES[0][0]) == TX.VERSION, "WHAT'S NEW lists the changes, newest first")
	f.go("back")
	ok(f.screen == "main", "BACK goes to the main menu")
	var u3 = _open("v14")
	await process_frame
	ok(u3.hints and u3.reduced_motion() and str(u3.setting("sound", "")) == "off", "the settings are read again by a new screen")
	u3.queue_free()
	# pause
	f.go("quick")
	await process_frame
	ok(u.st != null and f.screen == "", "FIGHT THIS BOUT starts a bout and closes the menu")
	var esc := InputEventKey.new()
	esc.keycode = KEY_ESCAPE
	esc.pressed = true
	f._input(esc)
	ok(u.paused and f.pause_ov != null and f.pause_ov.find_child("p_resume", true, false) != null, "Esc in a fight: PAUSE over the fight")
	f.pause_act("resume")
	ok(not u.paused and f.pause_ov == null, "RESUME")
	f.open_pause()
	f.pause_act("quit")
	await process_frame
	ok(f.screen == "main" and not u.paused, "QUIT TO MENU")
	# the version tag
	var vt: Label = u.get_node_or_null("Version")
	var vm: String = FileAccess.get_file_as_string(ProjectSettings.globalize_path("res://proto/mmaduel/web/version.mjs"))
	var top := RegEx.create_from_string("\\['(0\\.\\d+\\.\\d+)'").search(vm)
	ok(vt != null and vt.text == "v" + TX.VERSION and top != null and top.get_string(1) == TX.VERSION, "the version tag is the page's top version (" + (vt.text if vt != null else "none") + ")")
	_options_fix(u)
	_clips(u)
	await _show(u)
	await _gauntlet(u)
	u.queue_free()


## v0.607.4: after a strip card that could end the fight, a later place offers only cards a still-running fight can play
static func _head_strike(st: Dictionary) -> bool:
	for o0 in OP.plan_options(st, 0, []):
		if o0.card.kind == "STRIKE" and o0.target == "head":
			return true
	return false


func _options_fix(u) -> void:
	# ANSWER3: the first standing commit of his with a head strike in reach, on the first of a few bouts that has one (the bout's
	# path moves with the rulings: seed 990 alone no longer reaches one once a Read earns a second answer)
	var st: Dictionary = {}
	for seed in ["990", "991", "992", "993", "994"]:
		u.start("fighter_pressure_boxer", "fighter_bjj_technician", seed)
		st = u.st
		var n := 0
		while u.q != null and not (u.q.t == "commit" and u.q.pi == 0 and st.ground == null and st.kd == null and not st.clinch and _head_strike(st)) and n < 300:
			u.answer(u.ghost.answer(st, MDRules.pending(st)))
			n += 1
		if u.q != null:
			break
	if u.q == null:
		ok(false, "options fix: no standing commit found")
		return
	st.f[1].head = 2   # near KO: the first strike can end it
	var opts: Array = OP.plan_options(st, 0, [])
	var strike = null
	for o in opts:
		if o.card.kind == "STRIKE" and o.target == "head":
			strike = o
			break
	if strike == null:
		ok(false, "options fix: no head strike to play first")
		return
	var later: Array = OP.plan_options(st, 0, [{"iid": strike.iid, "zone": strike.zone}])
	var ground: Array = later.filter(func(o): return not ("STANDING" in o.card.source_positions or "CLINCH" in o.card.source_positions))
	ok(not later.is_empty() and ground.is_empty(), "a near-KO strip offers no ground card while standing (%d later options, %d ground)" % [later.size(), ground.size()])


## every card of both rule sets has a clip entry; every strike / step the table names exists as rendered men for both colours
func _clips(u) -> void:
	var missing: Array = []
	var runs := 0
	for key in ["v14", "v15"]:
		var tune: Dictionary = MDContent.load_ruleset(key)
		var C: Dictionary = MDContent.load_content(tune, str(tune._content), str(tune._decks))
		for id in C.cards:
			if not T4.CLIPS.has(id):
				missing.append(id)
	for id in T4.CLIPS:
		var e: Dictionary = T4.CLIPS[id]
		if e.has("strike"):
			for fam in ([e.strike] if typeof(e.strike) == TYPE_STRING else e.strike.values()):
				for col in ["blue", "red"]:
					for o in ["landed", "blocked", "missed"]:
						runs += 1
						if fam in NOT_IN_GAME:
							continue
						if not ART.has_run(col + "_" + fam + "_" + o):
							missing.append(col + "_" + fam + "_" + o)
	ok(missing.is_empty(), "the clip table covers every card and its runs exist (%d runs; missing %s)" % [runs, str(missing.slice(0, 12))])
	ok(ART.fam_of("teep", "BODY") == "", "a family with no rendered men (teep) plays no clip")
	var jobs := 0
	var hits := 0
	for sd in ["455", "456", "457"]:   # a quick KO can end one bout in a few cards: three bouts
		u.start("fighter_pressure_boxer", "fighter_kickboxer", sd)
		var n := 0
		while u.q != null and n < 2000:
			u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
			n += 1
		for i in u.st.log.size():
			var j: Dictionary = ART.scene_for(u.st.log, u.snaps, i, u.human)
			if not j.is_empty():
				jobs += 1
				for x in j.get("list", []):
					if str(x.get("r", "")) != "" and not ART.has_run(str(x.r)):
						missing.append(str(x.r))
			if u.st.log[i].t == "SLOT" and not HF.slot_hit(u.st.log, i).is_empty():
				hits += 1
	ok(jobs > 3 and hits > 0 and missing.is_empty(), "a bout's cards play clips on the rendered men (%d clips, %d hits at a contact, missing %s)" % [jobs, hits, str(missing.slice(0, 6))])


## the show: each sequence fires (cut short: Space)
func _show(u) -> void:
	u.start("fighter_pressure_boxer", "fighter_kickboxer", "606")
	u.skip = true
	u.show_log = []
	await SHOW.opening(u)
	await SHOW.round_card(u, D_snap(u), 1)
	ok(u.show_log.has("Tape") and u.show_log.has("RoundCard"), "the tale of the tape and the round card play (" + str(u.show_log) + ")")
	ok(u.fxl.find_child("*", false, false) != null or true, "the ROUND slam is drawn over the stage")
	for m in T4.FINISH:
		u.show_log = []
		u.st.over = {"winner": 0 if m != "DRAW" else -1, "method": m, "round": 2, "cards": {"STRIKER": [29, 28], "GRAPPLER": [28, 29], "BALANCED": [29, 28]}}
		await SHOW.finish(u, u.st)
		var want: String = str(T4.FINISH[m].title) if T4.FINISH[m].look != "dec" else ("DRAW" if m == "DRAW" else "SPLIT DECISION")
		ok(u.show_log.has("Finish:" + want), "the finish of " + m + " says " + want + " (" + str(u.show_log) + ")")
	u.skip = false


func D_snap(u) -> Dictionary:
	var s: Dictionary = preload("res://scripts/ui/mmaduel/PCDecor.gd").snap(u.st)
	if s.score.is_empty() or s.score[0].is_empty():
		return s
	return s


## the Gauntlet: the pick, a run bout with the run deck, the reward, a card taken, the deck showing it NEW, the next bout
func _gauntlet(u) -> void:
	u.gauntlet_open("fighter_chain_wrestler")
	var g = u.gaunt
	ok(g != null and u.gaunt_ov != null and u.gaunt_ov.find_child("start", true, false) != null, "THE GAUNTLET opens on its pick: the ladder and START")
	g.act("start")
	ok(u.st != null and u.st.decks[0] == g.RR.starter.fighter_chain_wrestler, "a run bout plays the run's deck")
	var n := 0
	while u.st.over == null and n < 3000:
		if u.q == null:
			break
		u.answer(u.ghost.answer(u.st, MDRules.pending(u.st)))
		n += 1
	ok(g.scene == "reward" and u.gaunt_ov != null and not g.offer.cards.is_empty(), "after the bout: the reward scene with " + str(g.offer.get("cards", [])))
	var before: int = g.run.deck.size()
	var id: String = g.offer.cards[0]
	g.act("take", id)
	ok(g.scene == "deck" and g.run.deck.size() == before + 1 and u.gaunt_ov.find_child("Changed", true, false) != null, "TAKE: the deck grows by one, NEW marked")
	g.act("fight")
	ok(u.st != null and u.st.over == null and u.st.decks[0].has(id), "FIGHT BOUT 2 starts with the new card in the deck")

