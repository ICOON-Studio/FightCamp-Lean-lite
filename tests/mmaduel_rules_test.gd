extends SceneTree
## MMAPORT1 (S606): unit checks of the GDScript MMA Duel v1.2 rules (scripts/rules/mmaduel): the rng against the JS,
## the content contract, a knockdown, a submission at 3 (SUBFIX), the referee stand-up, a Read + a specialist card
## (a sure block that hits back 2) v a Read + Basic Cover (an ordinary contest), and one bout played to its end
## through the MDRules questions. Godot --headless --audio-driver Dummy --path . --script res://tests/mmaduel_rules_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const RES := preload("res://scripts/rules/mmaduel/MDResolve.gd")
const SL := preload("res://scripts/rules/mmaduel/MDSlot.gd")
const T := preload("res://scripts/rules/mmaduel/MDTurn.gd")
const BX := "fighter_pressure_boxer"
const KB := "fighter_kickboxer"
const WR := "fighter_chain_wrestler"
const BJ := "fighter_bjj_technician"
## node -e "import('./rng.mjs').then(m => { const s = { rng: 1 }; ... m.nextU32(s) x10; m.hashSeed('mmaport1', 'v12', 5, 'x') })"
const JS_U32_SEED1 := [2693262067, 11749833, 2265367787, 4213581821, 4159151403, 1207330352, 2632122864, 3095568220, 1828783984, 4272732017]
const JS_HASH := 1620699456

var passed := 0
var failed := 0


func _initialize() -> void:
	_rng()
	_content()
	_knockdown()
	_submission_at_3()
	_ref_standup()
	_read_stakes()
	_whole_bout()
	print("MMADUEL RULES: %d passed, %d failed" % [passed, failed])
	quit(1 if failed > 0 else 0)


func _check(ok: bool, label: String) -> void:
	if ok:
		passed += 1
		print("PASS ", label)
	else:
		failed += 1
		print("FAIL ", label)


func _ev(st: Dictionary, t: String) -> Array:
	return MDRules.log(st).filter(func(e): return e.t == t)


## a fresh card instance of id in pi's hand (or his basic of that id); returns the iid
static func hold(st: Dictionary, pi: int, id: String) -> int:
	for iid in st.f[pi].basics:
		if st.inst[iid] == id:
			return iid
	st.inst.append(id)
	var iid2: int = st.inst.size() - 1
	st.f[pi].hand.append(iid2)
	return iid2


func _rng() -> void:
	var s: Dictionary = {"rng": 1}
	var got: Array = []
	for i in 10:
		got.append(MDRng.next_u32(s))
	_check(got == JS_U32_SEED1, "rng: the first 10 u32 of seed 1 equal the JS mulberry32 %s" % str(got))
	_check(MDRng.hash_seed(["mmaport1", "v12", 5, "x"]) == JS_HASH, "rng: hashSeed('mmaport1', 'v12', 5, 'x') = the JS %d" % JS_HASH)
	var a: Array = [0, 1, 2, 3, 4, 5]
	MDRng.shuffle({"rng": 9}, a)
	var sorted: Array = a.duplicate()
	sorted.sort()
	_check(sorted == [0, 1, 2, 3, 4, 5], "rng: shuffle keeps the multiset %s" % str(a))


func _content() -> void:
	var c: Dictionary = MDContent.load_content({})
	_check(not c.has("error") and c.cards.size() == 69, "content: res://assets/data/mmaduel_content_v12.json loads, 69 cards %s" % str(c.get("error", "")))
	_check(c.basics.size() == 9 and c.basics[c.basics.size() - 1] == "basic_cover", "content: 8 basic actions + Basic Cover last %s" % str(c.basics))
	var arm: Dictionary = c.cards.armbar.duplicate(true)
	arm.erase("control_side")
	_check(MDContent.check_card(arm).has("missing control_side"), "content: a card missing a patch-2 field is refused")
	var arm2: Dictionary = c.cards.armbar.duplicate(true)
	arm2.source_positions = ["GROUND"]
	_check(MDContent.check_card(arm2).has("unknown position GROUND"), "content: an unknown position is refused")
	var arm3: Dictionary = c.cards.armbar.duplicate(true)
	arm3.kind = "LASER"
	_check(MDContent.check_card(arm3).has("unknown kind LASER"), "content: an unknown kind is refused")
	var deck: Array = c.decks[BX].duplicate()
	deck.append("jab")
	_check(MDContent.validate_deck(c, deck).has("COPIES jab x3"), "content: a third copy is an illegal deck")
	var bad: Array = c.decks[BX].duplicate()
	bad.append("basic_cover")
	_check(MDContent.validate_deck(c, bad).has("BASIC_IN_DECK basic_cover"), "content: a basic in the deck is illegal")
	for f in c.decks:
		_check(MDContent.validate_deck(c, c.decks[f]).is_empty(), "content: the %s deck is legal" % f)
	var R: Dictionary = MDContent.rules({"futureLever": 5, "narrow": true})
	_check(R.futureLever == 5 and R.narrow and R.subMax == 4 and R.head == 18 and R.stakesSpecOnly == false,
		"content: a TUNE key the loader does not know is kept, the rest default (v12 = every arm off)")
	var R2: Dictionary = MDContent.rules(MDContent.TUNE_ALL3_SPEC)
	_check(R2.narrow and R2.readStakes == 2 and R2.stakesSpecOnly and R2.drawPerAct == 2 and R2.stallBoth and R2.subMax == 3,
		"content: TUNE_ALL3_SPEC = narrow + draw2 + hp67 + subfix + stakesSpecOnly")
	var st: Dictionary = MDRules.new_bout(MDContent.TUNE_ALL3_SPEC, BX, BJ, 3)
	_check(st.rules.head == 12 and st.rules.body == 13 and st.rules.legs == 11 and st.f[0].head == 12, "content: hp67 = health 12 / 13 / 11")


func _knockdown() -> void:
	var st: Dictionary = MDRules.new_bout({}, BX, KB, 11)
	RES.apply_damage(st, 0, 1, "HEAD", 4)
	_check(st.kd == null, "knockdown: 4 to the head is no knockdown (kdDamage 5)")
	RES.apply_damage(st, 0, 1, "HEAD", 5)
	_check(st.kd != null and st.kd.down == 1 and S.pos_of(st, 1) == "KNOCKED_DOWN" and S.pos_of(st, 0) == "OVER_DOWNED"
		and st.score[0][0].kd == 1 and _ev(st, "KNOCKDOWN").size() == 1 and st.f[1].head == 9,
		"knockdown: 5 to the head standing knocks him down (KNOCKED_DOWN / OVER_DOWNED, scored)")
	var up: Dictionary = st.C.technical_standup_basic
	_check(MDRules.O.legal_now(st, 1, up) and MDRules.O.ctrl_def(st, 1, up) == 2, "knockdown: the downed man's stand-up is legal and contested against the count (2)")


func _sub_state(tune: Dictionary) -> Dictionary:
	var st: Dictionary = MDRules.new_bout(tune, BJ, WR, 5)
	st.ground = {"pos": "MOUNT", "top": 0}
	st.sub = {"att": 0, "progress": 2, "type": "ARM"}
	st.force = "success"
	return st


func _submission_at_3() -> void:
	var st: Dictionary = _sub_state(MDContent.TUNE_ALL3_SPEC)
	var armbar: Dictionary = st.C.armbar
	_check(MDRules.O.legal_now(st, 0, armbar), "submission: the armbar is legal from MOUNT_TOP")
	RES.control(st, 0, armbar, null, false)
	_check(st.over != null and st.over.method == "SUBMISSION" and st.over.winner == 0 and st.sub.progress == 3,
		"submission: progress 2 + 1 = 3 finishes it under SUBFIX (subMax 3) %s" % str(st.over))
	var st2: Dictionary = _sub_state({})
	RES.control(st2, 0, st2.C.armbar, null, false)
	_check(st2.over == null and st2.sub.progress == 3, "submission: the same armbar at progress 3 does not finish v1.2 as written (subMax 4)")


func _ref_standup() -> void:
	var st: Dictionary = MDRules.new_bout({}, WR, BX, 21)
	st.active = 0
	st.ground = {"pos": "SIDE_CONTROL", "top": 0}
	st.stall = [1, 0]
	st.f[0].meaningful = false
	var mom0: int = st.f[1].mom
	T.end_post(st)
	_check(st.ground == null and st.range == "CLOSE" and st.stall[0] == 0 and st.f[1].mom == mom0 + 1 and _ev(st, "REF_STANDUP").size() == 1,
		"referee stand-up: a second top activation with nothing meaningful stands them up; the bottom man gets 1 momentum")
	var st2: Dictionary = MDRules.new_bout({}, WR, BX, 21)
	st2.active = 0
	st2.ground = {"pos": "SIDE_CONTROL", "top": 0}
	st2.stall = [1, 0]
	st2.f[0].meaningful = true
	T.end_post(st2)
	_check(st2.ground != null and st2.stall[0] == 0, "referee stand-up: a meaningful top activation resets the count")


## P15 of check_v12.mjs: Boxer jabs the head; the Wrestler Reads the slot, then answers with rx.
func _read_run(rx: String, seed: int) -> Dictionary:
	var st: Dictionary = MDRules.new_bout({"narrow": true, "readStakes": 2, "stakesSpecOnly": true}, BX, WR, 1)
	st.f[0].mom = 0
	st.f[1].mom = 0
	st.log = []
	st.rng = seed
	st.active = 0
	st.f[1].token = 1
	st.f[1].reads = 1
	var rci: int = hold(st, 1, rx)
	var iid: int = hold(st, 0, "jab")
	T.apply_plan(st, 0, [{"iid": iid, "zone": "HEAD"}])
	if SL.slot_begin(st, 0):
		SL.apply_read(st, 0, 0)
		var opts: Array = SL.react_window(st, 0)
		SL.apply_react(st, 0, rci, opts)
		SL.slot_finish(st, 0)
	return st


func _read_stakes() -> void:
	var spec_ok: bool = true
	for sd in range(1, 41):
		var st: Dictionary = _read_run("high_guard", sd)
		var c: Array = _ev(st, "CONTEST")
		var back: bool = _ev(st, "DMG").any(func(e): return e.p == 1 and e.d == 2 and e.z == "HEAD")
		if c.is_empty() or c[0].res != "FULL" or not back or _ev(st, "READ").size() != 1:
			spec_ok = false
	_check(spec_ok, "Read + High Guard (a fitting specialist): a sure FULL block that hits back 2 to the head, 40 seeds")
	var res: Dictionary = {}
	var cover_back: bool = false
	for sd in range(1, 81):
		var st2: Dictionary = _read_run("basic_cover", sd)
		var c2: Array = _ev(st2, "CONTEST")
		if not c2.is_empty():
			res[c2[0].res] = true
		if _ev(st2, "DMG").any(func(e): return e.p == 1 and e.d == 2):
			cover_back = true
	_check(res.size() > 1 and not cover_back, "Read + Basic Cover: an ordinary contest (results %s), never the hit back" % str(res.keys()))


## one bout through the questions only: the first legal attack plan, no Reads, no reactions, the default discard
func _whole_bout() -> void:
	var st: Dictionary = MDRules.new_bout(MDContent.TUNE_ALL3_SPEC, KB, BJ, 77)
	var asked: Dictionary = {}
	var guard: int = 0
	while MDRules.pending(st).what != "over" and guard < 2000:
		guard += 1
		var p: Dictionary = MDRules.pending(st)
		asked[p.what] = int(asked.get(p.what, 0)) + 1
		var err: String = ""
		match p.what:
			"commit":
				var plans: Array = MDRules.legal_plans(st, p.who)
				err = MDRules.commit(st, p.who, plans[plans.size() - 1])
			"read":
				err = MDRules.read(st, p.who, null)
			"react":
				err = MDRules.react(st, p.who, p.opts[0])
			"discard":
				err = MDRules.discard(st, p.who, T.default_discard(st, p.who))
		if err != "":
			_check(false, "whole bout: %s refused: %s" % [p.what, err])
			return
	var r: Dictionary = MDRules.result(st)
	_check(r.over != null and asked.get("commit", 0) > 0 and asked.get("react", 0) > 0,
		"whole bout through MDRules: %s in round %d after %d questions %s" % [str(r.over.method if r.over else null), r.round, guard, str(asked)])
	var refused: String = MDRules.commit(MDRules.new_bout({}, BX, KB, 2), 1 - MDRules.new_bout({}, BX, KB, 2).active, [])
	_check(refused != "", "the wrong fighter's commit is refused: " + refused)
