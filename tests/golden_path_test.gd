extends SceneTree
## The golden path, played through the real scenes. Week 1: quick start -> the walk-in (CONTINUE says NEEDS YOU and opens
## her) -> three cards -> sign -> GYM > Staff -> hire Luke Reid -> a week of CONTINUE that stops at the review. Week 2: two
## offers arrive (one legal, one unsafe that cannot be accepted) -> accept -> SET CAMP -> the weeks run to the weigh-in ->
## she makes weight -> GO TO FIGHT NIGHT -> three rounds with two corner calls -> the result books record, cash, members ->
## NEW GOAL -> the office -> her next goal -> the next offer comes. Week 3: sponsors, a repair, the MONEY tabs, save from
## the Gear menu mid-camp and load it back, a second bout, twelve weeks that hold together, the rankings.
## Then a second career where she misses weight.
## Every area and tab draws, mid-camp and at the end.

const ProWeekLines := preload("res://scripts/ui/ProWeekLines.gd")
const BoutNight := preload("res://scripts/state/BoutNight.gd")
const GoldenDues := preload("res://tests/golden_dues_step.gd")
const Data := preload("res://scripts/state/Data.gd")
const Needs := preload("res://scripts/state/Needs.gd")
const Sim := preload("res://scripts/state/Sim.gd")
const Bouts := preload("res://scripts/state/Bouts.gd")
const OppFile := preload("res://scripts/rules/OppFile.gd")
const LiveRound := preload("res://scripts/state/LiveRound.gd")
const Region := preload("res://scripts/state/Region.gd")
const SaveGame := preload("res://scripts/state/SaveGame.gd")
const BoutRules := preload("res://scripts/rules/BoutRules.gd")
const Roster := preload("res://scripts/state/Roster.gd")
const ProDebut := preload("res://scripts/rules/ProDebut.gd")
const UI := preload("res://scripts/ui/UI.gd")
const ProLadder := preload("res://scripts/state/ProLadder.gd")
const JudgeNight := preload("res://scripts/state/JudgeNight.gd")
const GymSpend := preload("res://scripts/state/GymSpend.gd")
const ClubShow := preload("res://scripts/rules/ClubShow.gd")
const Fight4Screen := preload("res://scripts/ui/fight4/Fight4Screen.gd")   # GODOTFIGHT4: fight night is the card fight

var failures := 0
var main: Node


func _initialize() -> void:
	Fight4Screen.test_auto = {"beat_s": 0.0, "auto_me": true, "use_thread": false}
	main = load("res://scenes/Main.tscn").instantiate()
	root.add_child(main)
	await process_frame
	await _play()
	print("GOLDEN_PATH failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## S443 R29: every judged bout keeps three judges (JudgeNight) with a lean each, each card its rounds' sum, reasons; while
## they do not decide (S443 HOLD until JUDGES1) the result's cards stay BoutRules.cards_of and the page hides JudgeCards.
func _judged(m: Dictionary) -> void:
	var j: Dictionary = m.get("judges", {})
	_check(not j.is_empty() and (j["leans"] as Array).size() == 3, "the bout was judged by three judges with a lean each: %s" % str(j.get("leans", [])))
	if j.is_empty():
		return
	var ok := true
	for k in 3:
		var a := 0
		var b := 0
		for row in j["by_round"]:
			a += int(row[k]["a"])
			b += int(row[k]["b"])
		ok = ok and j["cards"][k] == [a, b]
	_check(ok, "each judge's card adds up its rounds: %s" % str(j["cards"]))
	var deciding := bool(j.get("decides", false))
	_check(deciding == JudgeNight.decides() and (deciding or m["cards"] == BoutRules.cards_of(m["rounds"])),
		"while the judges do not decide, the result keeps today's cards: %s" % str(m["cards"]))
	var reason_ok := (j["reasons"] as Array).filter(func(t): return str(t) != "").size() >= 2
	_check(reason_ok, "at least two cards carry a reason: %s" % str(j["reasons"]))
	_check(str(m["outcome"]) == BoutRules.verdict(m["cards"]) or str(m.get("stopped", "")) != "", "the verdict follows the judges' cards")
	print("  judges: %s %s, %s" % [str(j["verdict"]), str(j["leans"]), str(j["reasons"])])


## GODOTFIGHT4: fight night in the card fight - the screen opens on her and the booked opponent, the house bot plays both
## corners at pace 0, CONTINUE books the result. Returns Fight4's winner (0 hers, 1 his, -1 a draw; -2 = it never opened).
func _card_fight(c: Career, check: bool) -> int:
	var scr = main.get_node_or_null("Fight4Career")
	var f := c.fighter()
	_check(scr != null and str(main.modal.get("type", "")) != "fight", "fight night opens the card fight, not the old fight pop-up")
	if scr == null:
		return -2
	var opp: Dictionary = f["bout"]["opp"]
	_check(str(scr.G.f[0].n) == str(f["first"]) and str(scr.G.f[1].n) == str(opp["first"]) and int(scr.G.T.rounds) == BoutNight.rounds_of(f),
		"her name and the booked opponent on the cards: %s v %s, %d rounds" % [scr.G.f[0].n, scr.G.f[1].n, int(scr.G.T.rounds)])
	_check(scr.over_layer.find_child("Back", true, false) == null and scr.over_layer.find_child("Fight", true, false) == null, "career mode: no pick, no BACK")
	var steps := 0
	while scr.state != "end" and steps < 20000:
		steps += 1
		await process_frame
	_check(scr.state == "end" and bool(scr.G.over), "the card fight reaches its end (%d frames, %s by %s)" % [steps, str(scr.G.winner), str(scr.G.how)])
	var w: int = scr.G.winner
	_check(scr.over_layer.find_child("FightAgain", true, false) == null, "career mode: no FIGHT AGAIN")
	var go: Button = scr.over_layer.find_child("CareerContinue", true, false)
	_check(go != null, "the end panel has CONTINUE")
	if go != null:
		go.pressed.emit()
	await process_frame
	_check(not is_instance_valid(scr) or scr.is_queued_for_deletion(), "CONTINUE closes the card fight")
	return w


## GODOTFIGHT4: the result of a card fight - the cards are the round count (no judges' panel: Fight4 scored it), and the
## verdict is Fight4's own winner.
func _f4_judged(m: Dictionary, w: int) -> void:
	var want := "win" if w == 0 else ("loss" if w == 1 else str(m.get("outcome", "")))
	_check(m.get("cards", []) == BoutRules.cards_of(m["rounds"]) and str(m["outcome"]) == want and (m["rounds"] as Array).all(func(r): return bool(r.get("f4", false))),
		"the result is the card fight's: %s, cards %s" % [str(m["outcome"]), str(m.get("cards", []))])


func _check(ok: bool, label: String) -> void:
	if not ok:
		failures += 1
		print("  FAIL: " + label)
	else:
		print("  ok: " + label)


func _play() -> void:
	_check(main.screen == "title", "the game opens on the title")
	main.act("quick")
	var c: Career = main.career
	# S327: the golden path plays one known career - Career.seed is randi() per new career, so the injury dice could hurt
	# her in the debut camp on some runs (the gate went red once). A fixed seed keeps the path the same every run.
	c.seed = 1
	# S397 rank 5: the golden path plays the long road (week 2 offers 2-4 weeks out, twelve weeks, save/load, a second bout,
	# a missed weigh-in) as a career without the first hour's fixed show; first_hour_walk_test plays the first hour itself.
	c.first_hour = {}
	load("res://scripts/state/ProspectWire.gd").restart(c)   # S545: the scout's first two names drawn on the fixed seed too
	_check(main.screen == "career" and c != null, "quick start opens the career")
	# S397 money bites: 3 months of costs now includes January's heating and power, insurance and the kit budget (was 14,600).
	_check(c.members == 30 and c.cash == 17200, "quick start: 30 members, $17,200 (3 months of costs, S324/S397) - got %d" % c.cash)
	_check(Needs.go_state(c, false)["t"] == "NEEDS YOU (1)", "CONTINUE reads NEEDS YOU while the walk-in waits")

	main.act("go_btn")
	_check(main.modal.get("type", "") == "interview", "pressing NEEDS YOU opens the interview")
	for card in ["Jab and move", "Pad rounds", "Hill sprints"]:
		main.act("pickcard", card)
	_press(_modal_button("Sign"), "three cards picked: the Sign button is live")
	_check(c.fighters.size() == 1 and c.applicant.is_empty(), "Lucy signed")
	_check(main.modal.is_empty(), "the interview closed")
	# S352: Lucy walks in 3-1, so her signing goal is her next bout, never a 'debut'.
	_check(str(c.fighter()["goal"].get("id", "")) == "next_bout_inside_a_month", "her signing goal is her next bout inside a month")
	_check(Needs.go_state(c, false)["t"] == "NEEDS YOU (1)", "the first-week guide wants a coach next")

	main.act("go", "gym:1")
	_check(main.route["area"] == "gym" and int(main.route["tab"]) == 1, "GYM > Staff is open")
	main.act("hire", "reid")
	_check(str(c.coach.get("name", "")) == "Luke Reid" and c.cash == 16200, "Luke Reid hired, $1,000 paid (17,200 - 1,000)")
	var debut := str(Sim.goal_read(c, c.fighter())["status"])
	_check(["ON TRACK", "AT RISK"].has(debut), "with a coach her debut goal is within reach: %s" % debut)
	main.act("back")
	_check(main.route["area"] == "home", "Back returns to HOME")
	_press(_shell_button("Go"), "CONTINUE opens the week")
	_check(main.on_week_tab(), "the guide opens the Training tab")
	_press(_shell_button("GuideStep"), "Lock in week 1")
	_check(Needs.go_state(c, false)["t"] == "CONTINUE", "with nobody waiting, the button reads CONTINUE")
	main.act("area", "home")

	await _week_two(c)   # GODOTFIGHT4: the card fight is played out frame by frame
	_week_three(c)
	_week_four(main.career)
	_draw_everything()
	_missed_weight()
	await GoldenDues.run(self, main, _check)   # DUESWIRE1 (S434: its own file, the game's day step)
	main.act("settings")
	_check(main.modal.get("type", "") == "info", "Settings opens")
	main.act("close")
	main.act("title")
	_check(main.screen == "title" and main.career == null, "Quit to title returns to the title")


func _shell_button(name: String) -> Button:
	return main._shell.find_child(name, true, false) as Button


func _modal_button(name: String) -> Button:
	var m: Node = main.modal_node()
	return null if m == null else m.find_child(name, true, false) as Button


## S308: fights the open round from the shout bar: the coach's read, once Say nothing; checks the clock moved on.
func _shout_round() -> void:
	var i := 0
	while not LiveRound.live(main.modal).is_empty() and i < 6:
		var pv := LiveRound.preview(c_fighter(), main.modal)
		_press(_modal_button("SayNothing" if i == 2 else "Shout_" + str(pv["coach"])), "shout at %d:%02d" % [int(pv["at"]) / 60, int(pv["at"]) % 60])
		i += 1
	_check(LiveRound.live(main.modal).is_empty(), "the round's five shouts fought it to the bell")


## S540 PICS2D2: the round page opens round 1 in pictures (the second view beside the 3D), then back to the corner.
func _pictures() -> void:
	_press(_modal_button("Pictures"), "PICS2D2: the round page offers the round in pictures")
	var pv: Node = main.get_node_or_null("FightPictures")
	var n: int = (pv.pics as Array).size() if pv != null else 0
	_check(pv != null and n >= 6 and pv._pic.texture != null, "PICS2D2: round 1 plays as %d pictures, the first drawn" % n)
	if pv != null:
		_press(pv.find_child("PicsClose", true, false) as Button, "PICS2D2: back to the corner")
	_check(main.get_node_or_null("FightPictures") == null, "PICS2D2: the pictures view closed")


func c_fighter() -> Dictionary:
	return main.career.fighter_by_id(str(main.modal["fid"]))


func _press(b: Button, label: String) -> void:
	_check(b != null and not b.disabled, label)
	if b != null and not b.disabled:
		b.emit_signal("pressed")


func _draw_everything() -> void:
	for a in Data.AREAS:
		for i in maxi(1, (a["tabs"] as Array).size()):
			main.act("go", "%s:%d" % [a["id"], i])
	main.act("fighter", "lucy")
	for i in 7:   # S354 + Training
		main.act("ftab", str(i))
	main.act("go", "home:0")


## Runs CONTINUE, opening and closing each week review on the way, until `until` is true.
func _run_until(until: Callable, label: String) -> bool:
	for i in 12:
		if until.call():
			return true
		main.run_to_stop()
		if main.career.review_pending and not until.call():
			main.act("review")
			main.act("close")
	_check(until.call(), label)
	return until.call()


func _week_two(c: Career) -> void:
	var days: int = main.run_to_stop()
	var named := 0
	while not c.review_pending and days < 7 and load("res://scripts/state/ProspectWire.gd").stop_today(c):   # S545: a scouted name's day stops it once
		named += 1
		days += main.run_to_stop()
	_check(days == 7 and c.review_pending, "week 1: CONTINUE ran 7 days and stopped at the review (%d stop%s on a scouted name's day)" % [named, "" if named == 1 else "s"])
	main.act("review")
	var review: Node = main.modal_node()
	_check(review != null and main.modal.get("type", "") == "review", "week 1: the review opened (%d stats crossed a point)" % (
		0 if review == null else int(review.crossed)))
	# S352: the review shows the week's running costs (Home's figure) beside the cash paid out, and names what was paid.
	var money: Dictionary = c.last_report["money"]
	_check(int(money.get("costs", 0)) > 0 and (money.get("paid", []) as Array).has("Signing fee: Luke Reid"),
		"week 1 review: running costs %d beside paid out %d (%s)" % [int(money.get("costs", 0)), int(money["out"]), money.get("paid", [])])
	main.act("close")

	# Offers: Tuesday of week 2.
	main.run_to_stop()
	_check(c.day == 8 and c.fighter()["offers"].size() == 2, "day 8: two bout offers arrived (day %d, %d offers)" % [c.day, c.fighter()["offers"].size()])
	_check(Needs.go_state(c, false)["t"] == "NEEDS YOU (1)", "the legal offer blocks time; the unsafe one does not")
	main.act("go_btn")
	_check(str(main.route.get("bout", "")) == "lucy:o8", "NEEDS YOU opens the bout page")
	main.act("openBout", "lucy:m8")
	var unsafe := _shell_button("Accept")
	_check(unsafe != null and unsafe.disabled, "the mismatch (4 bouts vs 16) cannot be accepted")
	_check(not Bouts.accept(c, "lucy:m8"), "the rules refuse it too")
	main.act("openBout", "lucy:o8")
	_press(_shell_button("Accept"), "the even match's Accept is live")
	_check(not c.fighter()["bout"].is_empty() and bool(c.fighter()["booked_fight"]), "bout booked: %s on %s" % [
		c.fighter()["bout"].get("opp", {}).get("name", "?"), Clock.fmt(int(c.fighter()["bout"].get("day", 0)))])
	var lead := int(c.fighter()["bout"].get("day", 0)) - c.day
	_check(lead >= 14 and lead <= 32 and posmod(int(c.fighter()["bout"].get("day", 0)), 7) == 5, "fight night is a Saturday 2-4 weeks out (%d days)" % lead)
	# S481 FIGHTWEEK2 (S428 scope): a club-show bout asks for its FIGHT WEEK, not a camp (fight_week_screen_test walks it);
	# this path still sets a camp through the act, which makes it a camp bout (Bouts.start_camp), to keep the camp checks.
	_check(Needs.flags(c).any(func(x): return x["t"] == "FIGHT WEEK") and not Needs.flags(c).any(func(x): return x["t"] == "SET CAMP"),
		"FIGHT WEEK waits on the top bar, no SET CAMP")
	_check(str(Sim.goal_read(c, c.fighter())["row"]).contains("booked fight 1"), "the debut goal counts the booking: %s" % Sim.goal_read(c, c.fighter())["row"])

	# The camp.
	var cash_before := c.cash
	main.act("camp")
	_check(main.modal.get("type", "") == "camp", "SET CAMP opens the camp")
	_press(_modal_button("StartCamp"), "Start the camp is live")
	_check(not c.fighter()["camp"].is_empty() and c.cash == cash_before, "standard camp + film: the gym's own nights, nothing paid (S381 C229)")
	# S341 scouting in stages: the camp's first tape session opens her best weapon; the rest come a session at a time.
	var opp_file: Dictionary = c.fighter()["bout"]["opp"]
	_check(OppFile.found(opp_file) == ["weapon"] and int(c.fighter()["bout"]["film"]) == 2,
		"tape study day 1: her best weapon found, film depth %d of 3" % int(c.fighter()["bout"]["film"]))
	_draw_everything()

	# To the weigh-in.
	if not _run_until(func(): return Bouts.weigh_in_today(c, c.fighter()), "CONTINUE reaches the weigh-in"):
		return
	var opp_seen: Array = opp_file.get("notes_seen", [])
	_check(OppFile.hidden(opp_file).is_empty() and int(c.fighter()["bout"]["film"]) == 3 and opp_seen.all(func(x): return str(x).begins_with("habit:")),
		"by the weigh-in the tape has opened her whole file (film depth 3); the coach's notes hold her habits (%d), never her character" % opp_seen.size())
	_check(c.day == int(c.fighter()["bout"]["day"]) - 1, "the weigh-in is the day before")
	_check(str(Needs.go_state(c, false)["t"]).begins_with("NEEDS YOU"), "the weigh-in blocks time")
	main.act("go_btn")
	_check(main.modal.get("type", "") == "weighin", "NEEDS YOU opens the weigh-in")
	var weight := float(c.fighter()["weight"])
	_press(_modal_button("Scale"), "Step on the scale")
	_check(bool(c.fighter()["bout"].get("made", false)), "the camp cut her to the limit: %.2f kg for %.1f" % [weight, c.fighter()["limit"]])
	if c.fighter()["bout"].is_empty():
		return

	# Fight night.
	main.run_to_stop()
	_check(Bouts.fight_day(c, c.fighter()), "the next stop is fight night")
	_check(Needs.go_state(c, false)["t"] == "GO TO FIGHT NIGHT", "the button reads GO TO FIGHT NIGHT")
	var cash_fight := c.cash
	var members_fight := c.members
	var morale_fight := float(c.fighter()["morale"])
	main.act("go_btn")
	# GODOTFIGHT4 (owner Q-S294-370 "Yes, I play them"): fight night is the card fight with her v the booked opponent; the
	# house bot plays both corners here (beat_s 0), CONTINUE books it through BoutFinish and opens the result page.
	var f4w := await _card_fight(c, true)
	if f4w < -1:
		return
	# S442 LOOP: the headline card comes first, once; See the fight opens the result page.
	_check(_modal_button("BackHome") == null, "the headline card before the result page")
	_press(_modal_button("HeadlineGo"), "the headline card: See the fight")
	_check(main.modal.get("step", "") == "result" and (main.modal.get("cards", []) as Array).size() == 3, "the result shows three scorecards")
	_f4_judged(main.modal, f4w)
	var win := bool(main.modal.get("win", false))
	print("  bout: %s, rounds %s, why %s" % ["WIN" if win else "LOSS",
		str((main.modal["rounds"] as Array).map(func(r): return r["won"])), str(main.modal.get("why", []))])
	var f := c.fighter()
	# S327 update 29 part B: the body report on the result page; its button sets next week's focus.
	var rep: Dictionary = main.modal.get("body_report", {})
	_check((str(rep.get("line", "")).begins_with("The ") or str(rep.get("line", "")).begins_with("Everything ")) and not str(rep.get("line", "")).contains(str(f["first"])) and f.get("last_body_report", {}) == rep, "the body report: %s" % str(rep.get("line", "")))
	if str(rep.get("focus", "")) != "":
		_press(_modal_button("BodyFocus"), "Train it next week")
		_check(str(f["focus"]) == str(rep["focus"]) and main.modal.get("step", "") == "result", "the body report's button sets her focus: %s" % str(f["focus"]))
	_check(int(f["w"]) + int(f["l"]) == 5, "her record moved to %d-%d" % [f["w"], f["l"]])
	_check(c.cash == cash_fight + 450, "the club's $450 ticket cut is in")
	_check(c.members == members_fight + (8 if win else -int(main.modal.get("members_lost", 0))), "members after the news: %d (GODOTFIGHT4: the card fight can lose - a loss costs its members)" % c.members)
	_check(c.results.size() == 1 and (f["history"] as Array).size() == 1, "the result and her finished goal are on the books: %s" % str(f["history"]))
	# Fight model step 1: the booking, the result and the goal moved her stored morale; the reason names the last one.
	# S356: measured across the result (a twist card's morale before the bout can bring the sum back to the 60 it started at).
	_check(float(f["morale"]) != morale_fight and (str(f["mood_reason"]).ends_with("met") or str(f["mood_reason"]).ends_with("missed")),
		"her morale moved: %.1f -> %.1f (%s)" % [morale_fight, float(f["morale"]), f["mood_reason"]])
	_press(_modal_button("BackHome"), "Back home")
	_check(c.fighter()["bout"].is_empty() and Needs.flags(c).any(func(x): return x["t"] == "NEW GOAL"), "NEW GOAL waits on the top bar")

	# The office.
	main.act("goaltalk")
	var set_b := _modal_button("SetGoal")
	_check(set_b != null and set_b.disabled, "Set goal waits for a pick")
	_press(_modal_button("Goal_southpaw_answer"), "pick Southpaw answer")
	_press(_modal_button("SetGoal"), "Set goal")
	_check(str(f["goal"].get("title", "")) == "Southpaw answer" and not c.fighter()["goal_talk"], "her next goal is set")
	_run_until(func(): return not c.fighter()["offers"].is_empty() and str(c.fighter()["offers"][0]["id"]) != "lucy:o8", "after the bout the next offer arrives on its own")
	if not c.fighter()["offers"].is_empty():
		_check(str(c.fighter()["offers"][0]["opp"]["name"]) == "Priya Nair", "the next opponent is the next on the list: %s" % c.fighter()["offers"][0]["opp"]["name"])


## A second career. S537 WEIGHTCUT1: the diet follows the booking, so with no camp she is on weight by herself; a bout
## the diet could not cover (a kilo over on the morning) still misses weight and the bout is off.
func _missed_weight() -> void:
	var c := Career.quick_start()
	Sim.sign(c, ["Jab and move", "Pad rounds", "Hill sprints"])
	Sim.hire(c, "reid")
	while c.fighter()["offers"].is_empty():
		Sim.step_day(c)
	_check(Bouts.accept(c, str(c.fighter()["offers"][0]["id"])), "second career: bout accepted, no camp, holding weight")
	# S481: a club show weighs walking weights within a gap and its fight week cuts; the missed weight is a camp bout's
	# (title, pro) never cut - this bout is made one.
	for k in ["fight_week", "load"]:
		(c.fighter()["bout"] as Dictionary).erase(k)
	while not Bouts.weigh_in_today(c, c.fighter()):
		Sim.step_day(c)
	_check(float(c.fighter()["weight"]) <= float(c.fighter()["limit"]), "booked: the diet ran by itself and she is on weight (%.1f for %.1f)" % [c.fighter()["weight"], c.fighter()["limit"]])
	c.fighter()["weight"] = float(c.fighter()["limit"]) + 1.0
	var cash := c.cash
	_check(not Bouts.weigh(c, c.fighter()), "a kilo over on the morning: she misses weight (%.1f for %.1f)" % [c.fighter()["weight"], c.fighter()["limit"]])
	_check(c.fighter()["bout"].is_empty() and c.cash == cash - 300, "the bout is off and the gym pays $300 for the empty slot")
	_check(str(c.news[0]["t"]).contains("missed weight"), "the news says so")


## Answers whatever stops the clock the way a steady player would: reviews closed, offers declined, office talks settled.
func _settle_stop(c: Career) -> void:
	if c.review_pending:
		main.act("review")
		main.act("close")
	for f in c.fighters:
		for o in f["offers"]:
			if not bool(o["answered"]) and not bool(o["mismatch"]):
				main.act("declineOffer", str(o["id"]))
	for f in c.fighters:
		if bool(f["goal_talk"]):
			main.act("goaltalk", f["id"])
			main.act("pickgoal", "five_round_engine")
			main.act("setgoal")
	for p in c.prospects:
		if str(p["state"]) == "invited" and int(p["trial_day"]) <= c.day:
			main.act("trial", p["id"])
			main.act("passprospect")
	if not c.pro_offer.is_empty():
		main.act("prooffer")
		main.act("declinepro")


func _week_three(c: Career) -> void:
	main.save_path = "user://golden_path.save"
	# Sponsors: Ironclad from the start; Bow Road after her first win.
	main.act("go", "money:3")
	_press(_shell_button("Deal_ironclad"), "MONEY > Deals: sign Ironclad")
	var bow: Dictionary = c.deals.filter(func(d): return d["id"] == "bowroad")[0]
	var won_first := int(c.fighter()["w"]) >= 4
	_check(str(bow["state"]) == ("offer" if won_first else "locked"), "Bow Road is on the table only after a win (%s)" % bow["state"])
	if str(bow["state"]) == "offer":
		_press(_shell_button("Deal_bowroad"), "sign Bow Road")
	var sponsors := 250 + (150 if won_first else 0)
	_check(int(Sim.weekly_income(c)["sponsors"]) == sponsors, "sponsors pay %d a week" % sponsors)
	# The worn bags.
	main.act("go", "gym:3")
	var rep := c.reputation
	var cash := c.cash
	_press(_shell_button("Repair_bags"), "GYM > Facilities: repair the worn bags")
	_check(c.cash == cash - 120 and c.reputation == rep + 2, "repair: $120 paid, reputation +2")
	main.act("go", "money:2")
	_check(str(c.ledger[0]["t"]).begins_with("Repair") and int(c.ledger[0]["amount"]) == -120, "the repair is on the bills ledger")
	_check(c.ledger.any(func(e): return str(e["t"]).begins_with("Ticket cut")), "the first bout's ticket cut is on the ledger")
	main.act("go", "money:0")
	_check(_shell_button("Deal_ironclad") == null and main._shell.find_child("CashChart", true, false) != null, "MONEY > Overview draws the cash chart")

	# The second offer: Priya Nair. Accept, set a camp, save mid-camp.
	var priya := ""
	for o in c.fighter()["offers"]:
		if not bool(o["mismatch"]) and not bool(o["answered"]):
			priya = str(o["id"])
	_check(priya != "", "the second offer is open")
	if priya == "":
		return
	main.act("openBout", priya)
	_press(_shell_button("Accept"), "accept Priya Nair")
	main.act("camp")
	main.act("cfocus", "technique")
	main.act("cproto", "3")
	_press(_modal_button("StartCamp"), "a hard technique camp")
	_check(int(c.fighter()["camp"].get("protocol", 0)) == 3 and str(c.fighter()["camp"].get("focus", "")) == "technique", "the camp is hard, on technique")
	main.run_to_stop()
	_settle_stop(c)
	var saved_day := c.day
	var saved_cash := c.cash
	main.act("save")
	_check(SaveGame.exists(main.save_path), "Gear > Save wrote the slot")
	main.run_to_stop()
	_settle_stop(c)
	_check(c.day > saved_day, "time moved on after the save (day %d)" % c.day)
	main.act("title")
	var resume: Button = main._screen_holder.find_child("Resume", true, false) as Button
	_check(resume != null and not resume.disabled, "the title offers Resume career")
	if resume != null:
		resume.emit_signal("pressed")
	c = main.career
	_check(main.screen == "career" and c.day == saved_day and c.cash == saved_cash and not c.fighter()["camp"].is_empty(),
		"Resume career is back on day %d, mid-camp, cash %d" % [c.day, c.cash])

	# The second bout, simmed to the result.
	if not _run_until(func(): return Bouts.weigh_in_today(c, c.fighter()), "CONTINUE reaches the second weigh-in"):
		return
	main.act("go_btn")
	_press(_modal_button("Scale"), "the second weigh-in")
	_check(bool(c.fighter()["bout"].get("made", false)), "she made weight again")
	main.run_to_stop()
	_check(Bouts.fight_day(c, c.fighter()), "the second fight night")
	main.act("go_btn")
	_check(main.get_node_or_null("Fight4Career") != null, "the second fight night opens the card fight too")
	main.act("fightstep", "sim")   # GODOTFIGHT4: no player - the house bot plays both corners, the result is booked
	_check(main.modal.get("step", "") == "result" and bool(main.modal.get("f4", false)), "Sim to result plays the card fight to the result page")
	var en: Array = (main.modal["rounds"] as Array).map(func(r): return r.get("energy", {}))
	_check(en.size() >= 1 and en.all(func(e): return float(e.get("a", -1)) >= 0.0 and float(e.get("a", 101)) <= 100.0 and float(e.get("a_end", -1)) >= 0.0),
		"GODOTFIGHT4 energy: every round carries her stamina at its bells, 0-100 (%s)" % JSON.stringify(en.map(func(e): return [snappedf(float(e.get("a", 0)), 0.1), snappedf(float(e.get("a_end", 0)), 0.1)])))
	print("  bout 2: %s vs Priya Nair, %s" % ["WIN" if bool(main.modal.get("win", false)) else "LOSS", ", ".join(main.modal.get("cards", []))])
	main.act("afterfight")
	_check(c.results.size() == 2 and int(c.fighter()["w"]) + int(c.fighter()["l"]) == 6, "two bouts on her record: %d-%d" % [c.fighter()["w"], c.fighter()["l"]])
	var fc: Dictionary = c.fighter().get("combos", {})
	_check(not fc.is_empty() and fc.values().any(func(v): return float(v) > 0.0) and str(c.fighter().get("combo_learning", "")) != "",
		"S302 combos: weeks of pad time built her combos (%s), drilling %s" % [JSON.stringify(fc), c.fighter().get("combo_learning", "")])
	_check((c.fighter().get("notes_seen", []) as Array).size() >= 2, "S302: two fights taught the coach two things about her (%d)" % (c.fighter().get("notes_seen", []) as Array).size())
	var priya_r := c.rival("Priya Nair")
	_check(int(priya_r["w"]) + int(priya_r["l"]) >= 7, "Priya's own record took the result: %d-%d" % [priya_r["w"], priya_r["l"]])

	# Twelve weeks hold together.
	for i in 30:
		if c.day >= 84:
			break
		main.run_to_stop()
		_settle_stop(c)
	_check(c.day >= 84, "twelve weeks played (day %d)" % c.day)
	var unfilled := c.news.filter(func(x): return str(x["t"]).contains("{"))
	_check(unfilled.is_empty(), "every news line has its names filled (%d of %d not: %s)" % [unfilled.size(), c.news.size(), str(unfilled.slice(0, 1))])
	# S545 KNOWBUILD1: a rival club signing a scouted name is the gym's own mail (one line each), never a rival result
	var gone_mail := c.prospects.filter(func(x): return str(x.get("state", "")) == "gone").size()
	_check(c.unread <= 40 + gone_mail, "Mail counts mail, not every rival result (%d unread, %d of them a rival signing a scouted name)" % [c.unread, gone_mail])
	_check(c.cash_history.size() >= 13, "MONEY has a cash bar for every week (%d)" % c.cash_history.size())
	_check(c.cash > 8000 and not c.closed, "the gym's money holds over twelve weeks (S324: the real bills bite; was > 15,000 on a $25,000 start): %s" % GameMoney_text(c.cash))
	_check(c.ledger.filter(func(e): return str(e["t"]).begins_with("Month-end bill")).size() == 3, "three month-end bills paid (days 28, 56, 84)")
	var f := c.fighter()
	_check(int(f["rank"]) == Region.our_rank(c, f) and (int(f["rank"]) > 0) == (int(f["w"]) >= Region.RANK_MIN_WINS),
		"rankings: %s, %d-%d, rank %d" % [f["name"], f["w"], f["l"], int(f["rank"])])
	main.act("go", "world:1")
	_check(main._shell.find_child("Rankings_wlw", true, false) != null, "WORLD > Rankings draws")
	# S396: the Search tab went once every name became a link (design 5.4); a rival's name in the table opens her file.
	main.act("go", "world:3")
	_check(int(main.route["tab"]) == 1, "an old link to WORLD > Search lands on Rankings")
	DirAccess.remove_absolute(ProjectSettings.globalize_path(main.save_path))


func GameMoney_text(n: int) -> String:
	return "$%d" % n


## A steady player for everything but trials and pro offers: reviews closed, offers declined, office talks settled,
## weigh-ins stepped, fight nights simmed. Runs CONTINUE until until() is true.
func _play_until(until: Callable, label: String, max_stops: int = 40) -> bool:
	var c: Career = main.career
	for i in max_stops:
		if until.call():
			return true
		if c.review_pending:
			main.act("review")
			main.act("close")
		for f in c.fighters:
			for o in f["offers"]:
				if not bool(o["answered"]) and not bool(o["mismatch"]):
					main.act("declineOffer", str(o["id"]))
			if Bouts.weigh_in_today(c, f):
				main.act("weighin", f["id"])
				main.act("doWeigh")
			if Bouts.fight_day(c, f):
				main.act("fightnight")
				main.act("fightstep", "sim")
				main.act("afterfight")
			if bool(f["goal_talk"]):
				main.act("goaltalk", f["id"])
				main.act("pickgoal", "five_round_engine")
				main.act("setgoal")
		if until.call():
			return true
		main.run_to_stop()
	_check(until.call(), label)
	return until.call()


func _week_four(c: Career) -> void:
	var lucy := c.fighter()
	_check(BoutRules.weapons(lucy["moves"]).size() >= 5, "twelve weeks of drilling: Lucy has %d weapons (%s)" % [
		BoutRules.weapons(lucy["moves"]).size(), ", ".join(BoutRules.weapons(lucy["moves"]))])
	_check(c.news.any(func(x): return str(x["t"]).contains("new weapon")), "a new weapon made the news")
	# Scouting (S545 KNOWBUILD1, owner K2-K4): the scout brings Kira Mensah today - a featherweight with a bout at the region
	# show and a rival club's window. Her card opens the signing card; a trial by the day, two questions picked, signed on day 3.
	var PW: GDScript = load("res://scripts/state/ProspectWire.gd")
	var kira_p: Dictionary = PW.arrive(c, "kira")
	if int(kira_p["window_from"]) <= c.day + 4:   # the test keeps the rival off the three trial days (a real one may come sooner)
		kira_p["window_from"] = c.day + 8
		kira_p["window_to"] = c.day + 14
		kira_p["rival_day"] = c.day + 12
	main.act("go", "fighters:3")
	_press(_shell_button("Open_kira"), "FIGHTERS > Find a fighter: Kira's card opens the signing card")
	_check(main.modal.get("type", "") == "prospect" and main.find_child("Range_body", true, false) != null, "the signing card: the read as ranges")
	_press(_modal_button("StartTrial"), "start Kira's trial, the fitness test tomorrow")
	for q in ["skills", "pads", ""]:
		_play_until(func(): return PW.evening(kira_p), "CONTINUE reaches the trial evening")
		_check(str(Needs.go_state(c, false)["s"]).begins_with("Trial day"), "the trial evening stops time: %s" % Needs.go_state(c, false)["s"])
		main.act("go_btn")
		_check(main.modal.get("type", "") == "trial", "NEEDS YOU opens the trial evening")
		if q != "":
			_press(_modal_button("Q_" + q), "tomorrow's question: %s" % q)
	_press(_modal_button("TrialSign"), "sign Kira on trial day 3")
	_check(c.fighters.size() == 2 and str(kira_p["state"]) == "signed" and int(kira_p["trial"]["days"]) == 3, "two fighters on the roster")
	var kira_bouts0 := int(kira_p["w"]) + int(kira_p["l"])   # S545: her own region bouts before she was signed count too
	_check(main.modal.is_empty() and str(main.route.get("fighter", "")) == "kira" and main.find_child("NewsTitle", true, false) != null,
		"after Sign the new boxer's profile says what changed, no pop-up")
	var kira := c.fighter_by_id("kira")
	_check(str(kira["div"]) == "wfw" and float(kira["limit"]) == 57.0 and str(kira["learning"]) == "Uppercut",
		"Kira: featherweight, 57 kg, learning the uppercut")
	_check(int(Sim.weekly_costs(c)["fighters"]) == 500, "two gym stipends: $500 a week")
	main.act("go", "fighters:0")
	var roster: Node = main._shell.find_child("Roster", true, false)
	# S440 PAGES2B: the painted rows on the painted gym; the S410 full-body cards are one click away (roster_cards_test).
	_check(roster != null and roster.find_child("Row_lucy", true, false) != null and roster.find_child("Row_kira", true, false) != null,
		"the roster shows both as rows")
	_check(main._shell.find_child("View_cards", true, false) != null, "the cards are one click away")
	# Her new weapon: two weeks of pads with a coach (S498 his Q-S294-260 "full pads, no sharing": Lucy on the same nights
	# costs her nothing).
	var up_start := float(kira["moves"]["Uppercut"])
	var weeks_start := c.cash_history.size()
	_play_until(func(): return c.cash_history.size() >= weeks_start + 2, "two weeks pass")
	_check(float(kira["moves"]["Uppercut"]) >= BoutRules.WEAPON_MASTERY, "two weeks of pads: Kira's uppercut %.0f -> %.0f, a weapon" % [up_start, float(kira["moves"]["Uppercut"])])
	_check(str(kira["learning"]) != "Uppercut", "she moves on to the next move: %s" % kira["learning"])
	# Her own bout: the featherweights.
	_play_until(func(): return not (kira["offers"] as Array).is_empty() and not bool(kira["offers"][0]["answered"]), "Kira's first offers arrive")
	if (kira["offers"] as Array).is_empty():
		return
	var kid := str(kira["offers"][0]["id"])
	_check(kid.begins_with("kira:") and str(kira["offers"][0]["opp"]["name"]) == "Holly Marsh", "her offer: %s vs Holly Marsh" % kid)
	_check(bool(kira["offers"][1]["mismatch"]), "and an unsafe one (Bethany Cole, 18 bouts)")
	main.act("accept", kid)
	main.act("camp", "kira")
	_press(_modal_button("StartCamp"), "Kira's camp")
	var holly_before := int(c.rival("Holly Marsh")["w"]) + int(c.rival("Holly Marsh")["l"])
	_play_until(func(): return (kira["bout"] as Dictionary).is_empty() and c.results.any(func(r): return r.get("fid", "") == "kira"), "Kira's bout is fought")
	_check(int(kira["w"]) + int(kira["l"]) == kira_bouts0 + 1, "Kira's record moved: %d-%d" % [kira["w"], kira["l"]])
	_check(int(c.rival("Holly Marsh")["w"]) + int(c.rival("Holly Marsh")["l"]) == holly_before + 1, "Holly's record took the result")
	main.act("go", "world:1")
	_check(main._shell.find_child("Rankings_wfw", true, false) != null, "WORLD > Rankings shows the featherweights too")

	# Turning pro. The test puts Lucy at the line (9 wins) instead of playing 4 more bouts.
	lucy["w"] = 9
	_play_until(func(): return not c.pro_offer.is_empty(), "a promoter calls at the line")
	_check(str(c.pro_offer.get("fid", "")) == "lucy" and int(c.pro_offer.get("purse", 0)) == 1500 and not c.pro_offer.has("offers"), "the offer: %s, %s a fight (S543 v17: one promoter, one offer)" % [c.pro_offer.get("promoter", "?"), UI.money(int(c.pro_offer.get("purse", 0)))])
	_check(str(Needs.go_state(c, false)["s"]).contains("promoter"), "the offer stops time")
	main.act("go_btn")
	_check(main.modal.get("type", "") == "prooffer", "NEEDS YOU opens the offer")
	var stipends := int(Sim.weekly_costs(c)["fighters"])
	# S329 update 31: the offer shows the debut's tickets and what the gym pays now; signing pays it.
	var offer_node: Node = main.modal_node()
	_check(offer_node != null and offer_node.find_child("Tickets", true, false) != null and offer_node.find_child("PaysNow", true, false) != null,
		"the offer shows her debut tickets and what the gym pays now")
	var sheet := Roster.debut_sheet(c, lucy, 1.0)
	var before_sign := c.cash
	_press(_modal_button("TurnPro"), "Turn Lucy pro")
	_check(c.cash == before_sign - int(sheet["costs"]) and int(sheet["costs"]) >= ProDebut.LICENCE + ProDebut.MEDICALS,
		"signing pays her licence and brain scans: %s" % UI.money(int(sheet["costs"])))
	_check(bool(lucy.get("licensed", false)) and Roster.trainer_licensed(c), "she and her trainer hold BBBofC licences")
	_check(bool(lucy.get("pro", false)) and int(Sim.weekly_costs(c)["fighters"]) == stipends - 250, "she is a pro: her stipend stops")
	# S543 TURNPRO17: the debut is pro fight 1 of six - two bouts on Fights, the promoter's tune-up and a step up
	_check((lucy["bout"] as Dictionary).is_empty() and not (lucy.get("pro_pair", {}) as Dictionary).is_empty(), "the debut's two bouts wait on Fights")
	main.act("go", "fights:0")
	var take := main._shell.find_child("Take_safe", true, false) as Button
	_check(take != null and main._shell.find_child("Pair_risky", true, false) != null, "FIGHTS shows the two bouts side by side")
	_press(take, "Take the promoter's tune-up for the debut")
	_check(int(lucy["bout"].get("rounds", 0)) == 4 and bool(lucy["bout"].get("pro", false)) and str(lucy["bout"].get("pair_kind", "")) == "safe", "her debut is booked: 4 rounds, %s" % Clock.fmt(int(lucy["bout"].get("day", 0))))
	_check(Region.our_rank(c, lucy) == 0, "a pro leaves the amateur rankings")
	var cash := c.cash
	main.act("camp", "lucy")
	_press(_modal_button("StartCamp"), "her debut camp")
	_play_until(func(): return Bouts.weigh_in_today(c, lucy), "her debut weigh-in comes")
	main.act("weighin", "lucy")
	main.act("doWeigh")
	_check(bool(lucy["bout"].get("made", false)), "she made weight for her debut")
	_play_until(func(): return Bouts.fight_day(c, lucy), "her debut night comes")
	# S517: a newcomer's legal offer for the other boxer is a NEEDS YOU blocker before fight night: answer it (no).
	for o2 in c.fighters:
		if str(o2["id"]) != "lucy":
			for o in (o2.get("offers", []) as Array).duplicate():
				if not bool(o["answered"]):
					Bouts.decline(c, str(o["id"]))
	main.act("go", "home:0")
	main.act("go_btn")
	var f4d = main.get_node_or_null("Fight4Career")
	_check(f4d != null and int(f4d.G.T.rounds) == 4 and int(f4d.pick_level) == 2, "fight night: the card fight, four rounds, the house bot two steps ahead for a pro")
	var debut_gym := int(Roster.debut_night(c, lucy)["gym"])   # the gym's cut of the tickets (S543 v17: the purse is paid beside it)
	var purse_gym := Roster.gym_cut(int(lucy["bout"]["purse"]), lucy)
	var dw: int = -1
	if f4d != null:
		main.act("fightstep", "sim")   # GODOTFIGHT4: the house bot plays both corners to the end, CONTINUE books it
		dw = int(f4d.G.winner)
	var stopped_in := BoutNight.stopped(main.modal)
	_check(int(main.modal.get("round", 0)) == 4 or stopped_in != "", "the debut went four rounds or was stopped (round %d, %s)" % [int(main.modal.get("round", 0)), stopped_in if stopped_in != "" else "distance"])
	_press(_modal_button("HeadlineGo"), "the debut's headline card: See the fight")
	print("  pro debut: %s, %s" % [main.modal.get("outcome", "?"), ", ".join(main.modal.get("cards", []))])
	_f4_judged(main.modal, dw)
	_check(int(lucy.get("pro_w", 0)) + int(lucy.get("pro_l", 0)) + int(lucy.get("pro_d", 0)) == 1 and int(lucy["w"]) == 9,
		"a pro record of one bout; the amateur record stays 9-%d" % lucy["l"])
	_check(c.ledger.any(func(e): return str(e["t"]).begins_with("Debut tickets") and int(e["amount"]) == debut_gym),
		"the debut pays the gym its cut of the purse and the tickets: %s" % UI.money(debut_gym))
	_check(c.ledger.any(func(e): return str(e["t"]).begins_with("Purse share") and int(e["amount"]) == purse_gym), "the debut pays its purse beside the tickets (S543 v17): %s" % UI.money(purse_gym))
	_check(str(main.modal.get("bar_line", "")).contains("Hunger"), "the result carries what the debut did to both bars: %s" % str(main.modal.get("bar_line", "")))
	var deb: Dictionary = (lucy.get("pro_signed", {}) as Dictionary).get("debut", {})   # S524 map M11: the week review's debut ledger
	_check(int(deb.get("gym", -1)) == debut_gym + purse_gym and ProWeekLines.lines_for(lucy, c.day + 1).any(func(l): return str(l["kind"]) == "ledger"),
		"the debut is on the ledger the week review reads (gym %s)" % UI.money(int(deb.get("gym", 0))))
	_press(_modal_button("BackHome"), "Back home")
	_check(c.news.any(func(x): return str(x["t"]).contains("turns pro")), "the news: she turns pro")
	# S443 R85: the pro year end becomes World > News (the names) and one Mail line; arrivals carry the new-face mark.
	var ye := ProLadder.year_end(c)
	var told := c.news.filter(func(x): return not bool(x.get("own", true))).map(func(x): return str(x["t"]))
	var named: Array = (ye["arrived"] as Array).filter(func(b): return told.any(func(t): return t.contains(str(b["name"]))))
	_check(not named.is_empty() and c.news.any(func(x): return str(x["t"]).begins_with("The pro year closes")),
		"the year end is news: %d arrivals, %d named on World > News" % [(ye["arrived"] as Array).size(), named.size()])
	_check((ye["arrived"] as Array).all(func(b): return bool(b.get("new_face", false))), "every arrival carries the new-face mark")
	main.act("go", "world:0")
	_check(main._shell.find_child("NewsCols", true, false) != null, "WORLD > News draws the year's lines")
	_check(c.cash > cash - 5000, "the money holds through week 4 (%d)" % c.cash)
	_club_show(c)


## S541 HOSTLIGHT1: Club > Money's show row reads the hall that pays and books it on one click, two reserves with it.
func _club_show(c: Career) -> void:
	if int(c.show.get("day", -1)) >= 0:
		_check(c.show.has("hall"), "a show already booked carries its hall")
		return
	c.cash = maxi(c.cash, 10000)   # the step reads the row and books; the money checks above are done
	main.act("go", "money:0")
	var rd: Dictionary = GymSpend.show_read(c)
	var line := str(rd["row"])   # S547: the row names the one hall; the other is on its button
	var shown: bool = main._shell.find_children("*", "Label", true, false).any(func(l): return (l as Label).text.contains(line))
	_check(shown and (line.begins_with(ClubShow.hall_name(str(rd["hall"]))) or line.begins_with("Close - your call")), "the show row reads the hall: %s" % line)
	var book := _shell_button("BookShow")
	_check(book != null and not book.disabled and str(load("res://scripts/ui/Tip.gd").of(book).get("title", "")).contains("club show"), "the book button names the hall and its hover card gives the read (S544: a card, not a paragraph)")
	var before := c.cash
	var hall := str(rd["hall"]) if not bool(rd["close"]) else "community"
	_press(book, "book the club show")
	_check(str(c.show.get("hall", "")) == hall and c.cash == before - ClubShow.cost(hall) and int(c.show.get("day", -1)) > c.day,
		"booked at %s for %s, two reserves on standby" % [ClubShow.hall_name(hall), Clock.fmt(int(c.show.get("day", -1)))])
