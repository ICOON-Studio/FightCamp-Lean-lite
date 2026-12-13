extends SceneTree
## Focused Fight2 rule checks not dependent on the recorded replay corpus.
const Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")
var checks: int = 0
var bad: int = 0

func _initialize() -> void:
	_rng_checks()
	_floor_checks()
	_opening_checks()
	_jab_draws()
	_stopped_attack_ends_turn()
	_once_card_is_gone()
	_lock_taps()
	_bell_scores()
	_rule_overrides()
	print("FIGHT2 RULES: %d checks, %d wrong" % [checks, bad])
	quit(1 if bad else 0)

func _rng_checks() -> void:
	var expected: Array = [2693262067,11749833,2265367787,4213581821,4159151403,1207330352,2632122864,3095568220,1828783984,4272732017]
	var state: Dictionary = {"rng":1}
	for i in expected.size():
		_check(MDRng.next_u32(state) == expected[i], "MDRng seed 1 value %d" % i)

func _floor_checks() -> void:
	_check(Fight.step2(3) == -1, "step2 floor(3)")
	_check(Fight.step2(4) == 0, "step2 floor(4)")
	_check(Fight.step2(5) == 0, "step2 floor(5)")
	_check(Fight.step2(10) == 3, "step2 floor(10)")

func _opening_checks() -> void:
	var state: Dictionary = _new_state()
	_check(state.round == 1, "opening round is 1")
	_check(state.f.A.hand.size() == 6, "opening A hand size")
	_check(state.f.B.hand.size() == 6, "opening B hand size")
	_check(state.f.A.breath == 7, "opening A breath 7")
	_check(state.f.B.breath == 7, "opening B breath 7")

func _jab_draws() -> void:
	var repeated_jabs: Array = []
	for i in 12: repeated_jabs.append("jab")
	var state: Dictionary = Fight.new_fight(_fighter("box",repeated_jabs),_fighter("box",repeated_jabs),23)
	state.turn = "A"
	state.phase = "main"
	state.range = "mid"
	var jab: Dictionary = {}
	for card in state.f.A.hand:
		if card.id == "jab": jab = card; break
	_check(not jab.is_empty(), "test deck contains Jab")
	var before: int = state.log.size()
	Fight.act(state,{"k":"card","u":jab.u})
	if state.phase == "answer": Fight.act(state,{"k":"take"})
	var drew: bool = false
	for i in range(before,state.log.size()):
		var event: Dictionary = state.log[i]
		if event.get("t") == "draw" and event.get("w") == "A" and event.get("ids",[]).has("jab"):
			drew = true
	_check(drew, "a landed Jab draws a card")

func _stopped_attack_ends_turn() -> void:
	var state: Dictionary = Fight.new_fight(_fighter("box",["jab","cross","slip","high-guard","deep-breath","second-wind"]),_fighter("bjj",["pull-guard","trip","armbar","triangle","angle","squeeze"]),17)
	var guard: Dictionary = {}
	for card in state.f.B.hand:
		if card.id == "pull-guard": guard = card; break
	if guard.is_empty():
		for i in state.f.B.pile.size():
			if state.f.B.pile[i].id == "pull-guard":
				guard = state.f.B.pile[i]
				state.f.B.pile.remove_at(i)
				state.f.B.hand.append(guard)
				break
	state.turn = "A"
	state.phase = "answer"
	state.pend = {"by":"A","card":"double-leg","u":1,"up":false,"kind":"shot","hint":"shot","paid":3}
	_check(not guard.is_empty(), "test has Pull Guard answer")
	Fight.act(state,{"k":"answer","u":guard.u})
	_check(state.turn == "B", "a clean stop gives the turn to defender")
	var stopped_end: bool = false
	for event in state.log:
		if event.get("t") == "end" and event.get("why") == "stopped": stopped_end = true
	_check(stopped_end, "stopped attack logs stopped end")

func _once_card_is_gone() -> void:
	var deck: Array = []
	for i in 12: deck.append("second-wind")
	var state: Dictionary = Fight.new_fight(_fighter("box",deck),_fighter("box",["jab"]),9)
	state.turn = "A"
	state.phase = "main"
	var card: Dictionary = state.f.A.hand[0]
	Fight.act(state,{"k":"card","u":card.u})
	_check(state.f.A.gone.has(card), "once Power moves to gone pile")

func _lock_taps() -> void:
	var state: Dictionary = _new_state()
	# S622 tapHold: anything but a hold he could answer stops one short of the tap
	var short: Dictionary = _new_state()
	Fight.add_lock(short,"B",6,"angle")
	_check(short.f.B.lock == 5 and short.over == null, "only a hold lands the last point")
	Fight.add_lock(state,"B",6,"hold")
	_check(state.f.B.lock == 6, "Lock reaches six")
	_check(state.over != null and state.over.w == "A" and state.over.how == "tap", "Lock six ends bout by tap")

func _bell_scores() -> void:
	var state: Dictionary = _new_state()
	state.round = 1
	state.n = 6
	state.turn = "A"
	Fight.end_turn(state,"stop")
	_check(state.score.size() == 1, "bell after six turns scores round")
	_check(state.log.any(func(event): return event.get("t") == "bell"), "bell event is logged")

func _rule_overrides() -> void:
	var state: Dictionary = Fight.new_fight(_fighter("box",["jab"]),_fighter("wres",["double-leg"]),1,{"underHit":1,"slowStart":0})
	_check(state.R.underHit == 1, "underHit override reaches R")
	_check(state.R.slowStart == 0, "slowStart override reaches R")

func _new_state() -> Dictionary:
	return Fight.new_fight(_fighter("box",["jab","cross","slip","high-guard","deep-breath","second-wind"]),_fighter("wres",["double-leg","single-leg","sprawl","underhook","grind","pass"]),17)

func _fighter(art: String, deck: Array) -> Dictionary:
	return {"name":art,"art":art,"deck":deck.duplicate(true),"attrs":{},"perks":[]}

func _check(ok: bool, label: String) -> void:
	checks += 1
	if not ok:
		bad += 1
		print("FAIL ", label)
