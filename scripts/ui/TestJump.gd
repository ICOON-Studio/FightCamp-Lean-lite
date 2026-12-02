extends RefCounted
## S310 (operator: "add a link on the board to launch the latest version, or the part I need to test only"): the build
## started with user args jumps straight to the part a weekly update asks him to test. The ops board's Play buttons pass
##   FightCamp.exe -- jump=fight          quick start -> Lucy booked -> camp WITH film study -> weigh-in -> fight night
##   FightCamp.exe -- jump=fight_nofilm   the same, camp WITHOUT film study (no coach's pick on the shout bar)
##   FightCamp.exe -- jump=round3         S323 (Ziva's playtest could not reach round 3 inside its 27 s runs): jump=fight,
##                                        then the bout starts and rounds 1-2 are skipped (corner calls "lead") - round 3
##                                        plays live, where the tired look shows
##   FightCamp.exe -- jump=corner         jump=fight with two combinations drilled on the pads (1-2, 1-2-3), so the
##                                        corner minute's set-up has something to set up (S310)
##   FightCamp.exe -- jump=injury         S325 update 28: Lucy booked and in camp, then a hand injury in training pulls her
##                                        out of the bout (the club pays the empty slot); opens on her fighter page
##   FightCamp.exe -- jump=nationals      S328 update 30: a known career played through its first bouts (offers accepted,
##                                        bouts boxed) until Lucy can enter the nationals; opens on WORLD > Nationals
##   FightCamp.exe -- jump=camp           S357 update 59: quick start, Lucy booked and her camp started, a choice twist dealt
##                                        (the short-notice swap when the bout is 2+ weeks out); opens on her Training tab -
##                                        the coach's whiteboard
##   FightCamp.exe -- jump=training       S382 TRAINING1: quick start, no bout taken, week 1 played to its review and closed
##                                        - Lucy between fights in week 2 (the Uppercut on Mon + Wed pads, the 1-1 on Fri);
##                                        opens on her Training tab, the week's plan (S490 operator: "can you add the training
##                                        scene here" - the board's Training button)
##   FightCamp.exe -- jump=club4          S489 FOURSTART1: the test club (Lucy, Kira, Josh + Ana, Reid hired); opens on the gym
##   FightCamp.exe -- jump=staff          S547 STAFFCARDS1: quick start, the walk-in signed, no coach yet; opens the Staff cards
##   FightCamp.exe -- jump=belt           S362 update 64: quick start, Ana Ribeiro's belt road (the no-gi Record tab)
##   FightCamp.exe -- jump=men            S371 update 68: quick start, then Danny Osei (a man, the men's lightweights) signed
##                                        through scouting, played on until his first men's offers arrive; opens on FIGHTS >
##                                        Offers (Lucy's records wall is on her Training tab)
##   FightCamp.exe -- jump=gameplan      S378 update 74 (PLANCOMBO1): Lucy booked, two of her own combinations drilled (a
##                                        3-punch signature, a jab-cross); opens on PLAYBOOK > Game plan's GO-TO row - name
##                                        one, then Continue on to fight night
##   FightCamp.exe -- jump=pro            S329 update 31: quick start, Lucy put at the line (9-1 amateur) - the promoter's
##                                        offer opens: her debut tickets, what the gym pays now; sign and play to the debut
##   FightCamp.exe -- jump=prorival       S544 (owner: "add a jumpswitch for the new feattures on the board"): turning pro v17,
##                                        Not yet said twice (eight weeks played) - the third call is a rival gym's
##   FightCamp.exe -- jump=propair        S544: turned pro at the first call; opens FIGHTS on pro fight 1's two bouts,
##                                        the safe tune-up beside the risky step up
##   FightCamp.exe -- jump=prohunger      S544: Not yet twice, turned pro, then safe bouts until the hunger runs out;
##                                        opens the boxer card: the TURNING PRO bars and the warning (the pair is on FIGHTS)
##   FightCamp.exe -- jump=prospect      S545 KNOWBUILD1: a scouted name with a bout and a rival window - the signing card
##   FightCamp.exe -- jump=prospecttrial S545: trial day 2's evening (tomorrow's question, tonight's odds)
##   FightCamp.exe -- jump=prospectsigned S545: signed after two trial days - the profile says what changed
##   FightCamp.exe -- jump=prospectgone  S545: the rival club's window ran out - the office computer's Mail
## The same button presses tools/fight3d_play.gd makes. It plays on its own save slot, never his career save.
## Scene jumps (SCENE_JUMPS, no career - prototypes outside the boxing game open on their own scene):
##   FightCamp.exe -- jump=grapple        S335 the GrappleMap ground-move browser
##   FightCamp.exe -- jump=strikemap      S337 the boxing move map (StrikeMap's position cards)
##   FightCamp.exe -- jump=theatre        S379 the Grappling theatre: GrappleMap chains played straight, documentary
##                                        camera + free orbit; `chain=<id>` opens one (TheatreChains ids, e.g. fifty_fifty)

const PullOutWire := preload("res://scripts/state/PullOutWire.gd")
const LateAskWire := preload("res://scripts/state/LateAskWire.gd")
const FirstWeek := preload("res://scripts/rules/FirstWeek.gd")
const Bouts := preload("res://scripts/state/Bouts.gd")
const Injuries := preload("res://scripts/state/Injuries.gd")
const Champs := preload("res://scripts/state/Champs.gd")
const Roster := preload("res://scripts/state/Roster.gd")
const ProLadder := preload("res://scripts/state/ProLadder.gd")
const Sim := preload("res://scripts/state/Sim.gd")
const TestClub := preload("res://scripts/state/TestClub.gd")
const WeekTwist := preload("res://scripts/rules/WeekTwist.gd")
const OwnCombos := preload("res://scripts/rules/OwnCombos.gd")
const ComboWords := preload("res://scripts/rules/ComboWords.gd")
const ProspectWire := preload("res://scripts/state/ProspectWire.gd")   # S545 KNOWBUILD1

const SAVE_PATH := "user://test_jump_save.json"
const SCENE_JUMPS := {"grapple": "res://scenes/dev/GrappleBrowser.tscn", "strikemap": "res://scenes/dev/StrikeBrowser.tscn",
	"theatre": "res://scenes/dev/GrappleTheatre.tscn"}
const JUMPS := ["fight", "fight_nofilm", "corner", "round3", "injury", "nationals", "pro", "taperoom", "camp", "belt", "men", "men_fight", "gameplan",
	"training", "proladder", "proranked", "club4", "staff", "prorival", "propair", "prohunger", "prospect", "prospecttrial", "prospectsigned", "prospectgone"]
## What two weeks of pad time on the 1-2 and the 1-2-3 leave her with (Combos.LEARN_AT is 30).
const DRILLED := {"1-2": 62.0, "1-2-3": 48.0}
## S378 jump=gameplan: her own combinations (PLAYBOOK > Combos rows) and their pad time - the first a signature.
const OWN_BOOK := [{"name": "jab, cross, lead hook", "chain": ["jab", "cross", "lead_hook"], "score": 72},
	{"name": "jab, cross", "chain": ["jab", "cross"], "score": 62}]


## S323 jump=round3: from fight night, start the bout and skip rounds 1 and 2 (the corner takes "lead"); round 3 then
## plays live. A coroutine - Main fires it after run().
static func to_round3(main: Node) -> void:
	var tree := main.get_tree()
	main.act("fightstep", "start")
	for k in 4:
		await tree.process_frame
	if main.get_node_or_null("Fight4Career") != null:   # GODOTFIGHT5: Begin fight opens the card fight - the jump lands there
		return
	var view: Node = main.get("_fight_layer").get_child(0)
	for ch in view.get_children():
		if ch.has_method("cue_touch"):
			ch.finish()
	for n in [1, 2]:
		while not (bool(view.playing) and int(view.round_n) == n):
			await tree.process_frame
		view.skip_round()
		var cm: Node = null
		for k in 120:
			await tree.process_frame
			for ch in view.get_children():
				if ch.has_method("cue_walk_out"):
					cm = ch
			if cm != null and cm.get("ui") != null and cm.ui._card.visible:
				break
		if cm != null:
			cm._pick("lead")
			cm.finish()
	print("TESTJUMP round3 reached: round ", view.round_n)


## The scene a scene jump opens ("" = none).
static func scene_for(args: PackedStringArray) -> String:
	for a in args:
		if a.begins_with("jump=") and SCENE_JUMPS.has(a.trim_prefix("jump=")):
			return str(SCENE_JUMPS[a.trim_prefix("jump=")])
	return ""


## The jump the command line asks for ("" = none).
static func wanted(args: PackedStringArray) -> String:
	for a in args:
		if a.begins_with("jump=") and JUMPS.has(a.trim_prefix("jump=")):
			return a.trim_prefix("jump=")
	return ""


## Plays main to fight night. Returns false if a step did not reach its screen.
static func run(main: Node, jump: String) -> bool:
	main.save_path = SAVE_PATH
	main.quiet_moments = true
	main.act("quick")
	# S356 one known career, like the golden path (S327): Career.seed is randi() per new career, so on about 1 run in 8 a
	# training injury pulled her out before fight night and the jump opened an empty bout.
	(main.career as Career).seed = 1
	(main.career as Career).first_hour = {}   # S397 rank 5: a jump tests its part on the classic calendar, not the first show
	main.act("interview")
	for card in ["Jab and move", "Pad rounds", "Hill sprints"]:
		main.act("pickcard", card)
	main.act("sign")
	if jump == "staff":   # S547 STAFFCARDS1: no coach yet - the Staff window with the coaches for hire
		FirstWeek.skip(main.career)
		main.act("go", "gym:1")
		return (main.career as Career).coach.is_empty()
	main.act("hire", "reid")
	var c: Career = main.career
	FirstWeek.skip(c)   # S387 a jump is past the first-week guide
	var f: Dictionary = c.fighter()
	if jump.begins_with("prospect"):
		return _prospect(main, c, jump)
	if jump == "club4":   # S489 FOURSTART1: the test club, four fighters on the books; opens on the gym
		TestClub.make(c)
		main.render()
		return c.fighters.size() == 3 and c.grapplers.size() == 1
	if jump == "belt":
		FirstWeek.ana_joins(c)
		main.act("fighter", "ana")
		return main.find_child("GrapplerPage", true, false) != null
	if jump == "nationals":
		return _to_nationals(main, c, f)
	if jump == "men" or jump == "men_fight":
		Roster.prospect(c, "danny")["state"] = "invited"
		var m := Roster.sign_prospect(c, "danny", ["signature"])
		for i in 40:
			if not (m["offers"] as Array).is_empty():
				break
			_tidy(main, c)
			main.run_to_stop()
		if jump == "men":
			main.act("go", "fights:0")
			return str(m.get("sex", "")) == "m" and not (m["offers"] as Array).is_empty()
		# S372 jump=men_fight: Danny takes his first even offer and boxes it - two men in the ring (the male MetaHumans).
		# He walks in at 61.6 kg for the 60 kg class; S374 Bouts.makeable_day dates his offer where his camp cut makes the
		# scale, so he boxes as a player would leave him (S372 had to start him 1 kg over: he missed by 0.32 kg).
		f = m
	if jump == "training":
		for i in 14:
			if c.review_pending:
				break
			main.run_to_stop()
		_tidy(main, c)
		if not main.modal.is_empty():
			main.act("close")
		main.act("fighter", str(f["id"]))
		main.act("ftab", "3")   # S490 the Training tab
		return (f.get("bout", {}) as Dictionary).is_empty() and c.day >= 7
	if jump == "proladder" or jump == "proranked":   # S397 rank 4: a pro after the debut, the promoter's offers waiting
		f["w"] = 9
		f["l"] = 1
		f["offers"] = []
		Roster.check_pro(c)
		Roster.turn_pro(c)
		# S543 TURNPRO17: these jumps are about the normal booking (fight 7 on): the debut is booked as the pair's last fight
		f["pro_start"]["fights"] = Roster.ProStart.FIGHTS - 1
		Roster.ProPair.book(c, f, "safe")
		_pro_night(c, f)
		_pro_wait(c, f)
		if jump == "proranked":   # a pro with a few wins behind her (a place on the table comes from the reviews)
			# S398: up to six nights (a loss is no rank), the STEP UP row first - rows[-1] was often the payday, and after a
			# loss the promoter calls 12-20 weeks later (S397 real loss costs), past the old 90-day wait: the jump ended empty.
			# A 66-rated debut pro went 1-5-1 taking the step ups (S398 run), so she takes the offer she most likely wins. Wins
			# alone do not seat her: ranks are seeded by rating at the monthly and year-end reviews (S397 "ranks mean levels").
			for i in 6:
				if int(ProLadder.entry(c, f).get("rank", 0)) > 0:
					break
				var rows := ProLadder.offer_rows(c, f)
				if rows.is_empty():
					break
				var pick: Dictionary = rows[0]
				for r in rows:
					if float(r["chance"]["mid"]) > float(pick["chance"]["mid"]):
						pick = r
				ProLadder.book(c, f, int(pick["opp"]["id"]), false)
				_pro_night(c, f)
				_pro_wait(c, f)
		_tidy(main, c)
		main.act("go", "fights:0")
		return not (f.get("pro_offers", []) as Array).is_empty()
	if jump in ["prorival", "propair", "prohunger"]:   # S544 turning pro v17's other screens
		f["w"] = 9
		f["l"] = 1
		f["offers"] = []
		Roster.check_pro(c)
		if jump != "propair":
			for i in 2:   # Not yet twice: each time the promoter is back four weeks on
				main.act("prooffer")
				main.act("declinepro")
				_pro_call(c)
			main.clear_toast()
		main.act("prooffer")
		if jump == "prorival":
			return str(main.modal.get("type", "")) == "prooffer" and bool(c.pro_offer.get("rival", false))
		main.act("turnpro")
		main.clear_toast()
		if jump == "propair":
			main.act("go", "fights:0")
			return not (f.get("pro_pair", {}) as Dictionary).is_empty()
		for i in Roster.ProStart.FIGHTS - 1:   # safe bouts until the hunger is gone (a lost bout does not feed it either)
			if int(f["pro_start"]["hunger"]) <= 0 or (f.get("pro_pair", {}) as Dictionary).is_empty():
				break
			Roster.ProPair.book(c, f, "safe")
			_pro_night(c, f)
			for d in 10:   # the next booking opens the day after (ProPair.day_events)
				if not (f.get("pro_pair", {}) as Dictionary).is_empty() or not c.fighters.has(f):
					break
				Sim.step_day(c)
				c.review_pending = false
		_tidy(main, c)
		if not main.modal.is_empty():
			main.act("close")
		main.act("fighter", str(f["id"]))
		main.act("ftab", "0")
		return c.fighters.has(f) and bool(f.get("pro", false))
	if jump == "pro":
		f["w"] = 9
		f["l"] = 1
		Roster.check_pro(c)
		main.act("prooffer")
		return str(main.modal.get("type", "")) == "prooffer"
	for i in 60:
		if not (f["offers"] as Array).is_empty():
			break
		_tidy(main, c)
		main.run_to_stop()
	var offer: Dictionary = {}
	for o in f["offers"]:
		if not bool(o["mismatch"]):
			offer = o
	if offer.is_empty():
		return false
	main.act("accept", str(offer["id"]))
	main.act("camp", str(f["id"]))
	if jump == "fight_nofilm" and bool(main.modal.get("film", false)):
		main.act("cfilm", "")
	main.act("startcamp")
	if jump == "injury":
		Injuries._hurt(c, f, {"type": "hand", "days_out": 35}, "in training")
		main.act("fighter", str(f["id"]))
		# S327 (Q-S294-46): the injury runs past her bout, so the player decides - the jump lands on that choice.
		main.act("injurychoice", str(f["id"]))
		return Injuries.pending(f) and str(main.modal.get("title", "")).contains("hurt before the bout")
	if jump == "camp":
		# The week review deals the next week's card and Monday locks it: a card dealt mid-week is replaced unseen at the
		# review (S357 stills: the swap never ran). So run to the review, close it, then deal the week ahead's card.
		for i in 14:
			if c.review_pending:
				break
			main.run_to_stop()
		_tidy(main, c)
		WeekTwist.deal(f, WeekTwist.card("short_notice" if Bouts.can_swap(c, f) else "trash_talk"))
		main.act("fighter", str(f["id"]))
		main.act("ftab", "3")
		return not (f["camp"] as Dictionary).is_empty() and WeekTwist.card(str(f["twist"])).has("a")
	if jump == "gameplan":
		for mv in ["Jab", "Cross", "Lead hook"]:
			f["moves"][mv] = maxf(float(f["moves"].get(mv, 0.0)), 70.0)
		f["book"] = OWN_BOOK.duplicate(true)
		OwnCombos.ensure_ids(f)
		f["own_combos"] = {"own:1": ComboWords.SIGNATURE_AT, "own:2": 55.0}
		_tidy(main, c)
		if not main.modal.is_empty():
			main.act("close")
		main.act("go", "playbook:1")
		return OwnCombos.rows_for_ring(f).size() == 2
	if jump == "taperoom":
		# S343: her camp with film study opens the tape room on her opponent (Q-S294-68).
		main.act("fighter", str(f["id"]))
		main.act("taperoom", str(f["id"]))
		return main.get_node_or_null("FightAnalysis") != null   # S511: the Tape Room retired into FIGHT ANALYSIS
	for i in 60:
		if Bouts.weigh_in_today(c, f):
			break
		_tidy(main, c)
		main.run_to_stop()
	main.act("weighin", str(f["id"]))
	main.act("doWeigh")
	main.run_to_stop()
	if jump == "corner":
		f["combos"] = DRILLED.duplicate()
	main.act("fightnight")
	return str(main.modal.get("type", "")) == "fight"


## S545 KNOWBUILD1: one named prospect brought in with a bout before the rival's window closes (the window a few days off,
## the bout before the rival's day); the other names stay as they were. Prints the read at each step (the one-rep trial).
static func _prospect(main: Node, c: Career, jump: String) -> bool:
	var p: Dictionary = {}
	for id in ["kira", "samira", "tess", "danny", "josh"]:
		var was: Dictionary = ProspectWire.by_id(c, id).duplicate(true)
		var q := ProspectWire.arrive(c, id)
		if p.is_empty() and not q.is_empty() and int(q["window_from"]) > c.day + 4 and int(q["bout_day"]) < int(q["rival_day"]):
			p = q
		elif not q.is_empty():
			q.clear()
			q.merge(was)
	if p.is_empty():
		return false
	var id := str(p["id"])
	_print_read(c, p, "arrived")
	if jump == "prospect":
		main.act("prospect", id)
		return str(main.modal.get("type", "")) == "prospect"
	if jump == "prospectgone":
		for i in 30:
			if str(p["state"]) == "gone":
				break
			Sim.step_day(c)
			c.review_pending = false
		_tidy(main, c)
		main.act("mail")
		return str(p["state"]) == "gone"
	ProspectWire.start_trial(c, id)   # day 1 the fitness test, then the evening's pick: skills
	for i in 2:
		Sim.step_day(c)
		c.review_pending = false
		_print_read(c, p, "trial day %d (%s)" % [int(p["trial"]["days"]), str(p["trial"]["last"]["q"])])
		if i == 0:
			ProspectWire.ask(c, id, "skills")
	_tidy(main, c)
	if not main.modal.is_empty():
		main.act("close")
	main.render()   # the top bar reads the days the trial played
	if jump == "prospecttrial":
		main.act("trial", id)
		return str(main.modal.get("type", "")) == "trial" and int(p["trial"]["days"]) == 2
	main.act("trial", id)
	main.act("prospectsign", id)
	_print_read(c, p, "signed")
	return not c.fighter_by_id(id).is_empty() and str(main.route.get("fighter", "")) == id


static func _print_read(c: Career, p: Dictionary, when: String) -> void:
	var r: Dictionary = ProspectWire.card(c, p)["ranges"]
	print("TESTJUMP prospect %s %s: body %d-%d, skills %d-%d, ceiling %d-%d; level %.1f; bout %s, %s decide %s-%s (signs %s); paid %d" % [p["name"], when,
		int(r["body"]["lo"]), int(ceil(float(r["body"]["hi"]))), int(r["skills"]["lo"]), int(ceil(float(r["skills"]["hi"]))), int(r["ceiling"]["lo"]), int(ceil(float(r["ceiling"]["hi"]))),
		ProspectWire.level(c, str(p["div"])), Clock.fmt(int(p["bout_day"])), str(p["club"]), Clock.fmt(int(p["window_from"])), Clock.fmt(int(p["window_to"])),
		Clock.fmt(int(p["rival_day"])), int((p.get("trial", {}) as Dictionary).get("paid", 0))])


static func _tidy(main: Node, c: Career) -> void:
	if c.review_pending:
		main.act("review")
		main.act("close")
	for f in c.fighters:
		if PullOutWire.is_open(f) and PullOutWire.answer(c, str(f["id"]), "take_replacement") != "":   # S490 a fall-through never stalls a jump
			PullOutWire.answer(c, str(f["id"]), "go_home")
		if load("res://scripts/state/RivalOfferWire.gd").is_open(f):   # S517b a rival gym's offer never stalls a jump: no booking
			if load("res://scripts/state/RivalOfferWire.gd").answer(c, str(f["id"]), "not_this_show") != "":
				load("res://scripts/state/RivalOfferWire.gd").answer(c, str(f["id"]), "pass")
		if LateAskWire.is_open(f):   # S514 a host's late ask never stalls a jump
			LateAskWire.answer(c, str(f["id"]), false)
		if bool(f["goal_talk"]):
			main.act("goaltalk", f["id"])
			main.act("pickgoal", "five_round_engine")
			main.act("setgoal")


## S328 jump=nationals: one known career (fixed dice) plays on - every even offer taken with a camp, every bout boxed, a hurt bout
## pulled out - until she can enter (5 bouts, 3 months registered, entries open); lands on WORLD > Nationals.
static func _to_nationals(main: Node, c: Career, f: Dictionary) -> bool:
	c.seed = 1
	for i in 400:
		if Champs.cannot_enter(c, f) == "" or c.closed:
			break
		_tidy(main, c)
		for o in f["offers"]:
			if not bool(o["answered"]) and not bool(o["mismatch"]):
				main.act("accept", str(o["id"]))
		if Bouts.camp_due(c, f):
			main.act("camp", str(f["id"]))   # the camp cuts her weight: without it she misses the limit
			main.act("startcamp")
		if Injuries.pending(f):
			main.act("pullout", str(f["id"]))
		if Bouts.weigh_in_today(c, f):
			main.act("weighin", str(f["id"]))
			main.act("doWeigh")
		if Bouts.fight_day(c, f):
			main.act("fightnight")
			main.act("fightstep", "sim")
			main.act("afterfight")
			continue
		if not main.modal.is_empty():
			main.act("close")
		main.run_to_stop()
	main.act("go", "world:4")
	return Champs.cannot_enter(c, f) == ""


## S397 a pro night simulated (TestJump only): the bout is today, she made weight, the sim fights it, after_fight tidies.
static func _pro_night(c: Career, f: Dictionary) -> void:
	for i in 70:   # S397 blind: the night is fought on its own date, not the booking day
		if c.day >= int(f["bout"]["day"]):
			break
		Sim.step_day(c)
		c.review_pending = false
	f["bout"]["day"] = c.day
	f["bout"]["weighed"] = true
	f["bout"]["made"] = true
	var m := {"fid": f["id"], "step": "tape", "total": int(f["bout"].get("rounds", 4))}
	Bouts.fight_step(c, f, m, "sim")
	Bouts.after_fight(c, f)


## S544 after a Not yet: the days are played until the promoter (or the rival gym) calls again.
static func _pro_call(c: Career) -> void:
	for i in 40:
		if not c.pro_offer.is_empty():
			return
		Sim.step_day(c)
		c.review_pending = false
		Roster.check_pro(c)


static func _pro_wait(c: Career, f: Dictionary) -> void:
	for i in 200:   # S398: a stopped loss waits up to 20 weeks for the next offers (Matchmaking.next_weeks + STOP_REST_WEEKS)
		if not (f.get("pro_offers", []) as Array).is_empty():
			return
		Sim.step_day(c)
		c.review_pending = false
