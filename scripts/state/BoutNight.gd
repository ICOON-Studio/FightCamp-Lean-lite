extends RefCounted
## S326 fight night, split out of Bouts.gd (it had reached the 500-line cap): the bout from the first bell to the
## scorecards - rounds of six exchanges (LiveRound), the corner's calls and jobs, standing counts and stoppages
## (Knockdowns), the result (record, money, members, morale, goals) and the injury roll. Bouts keeps the offers, camp
## and weigh-in, and delegates its fight-night entry points here so callers did not change.

const LiverFold := preload("res://scripts/state/LiverFold.gd")
const StyleName := preload("res://scripts/rules/StyleName.gd")
const Data := preload("res://scripts/state/Data.gd")
const BoutRules := preload("res://scripts/rules/BoutRules.gd")
const AmateurBooking := preload("res://scripts/rules/AmateurBooking.gd")
const GameMoney := preload("res://scripts/rules/GameMoney.gd")
const FighterGoal := preload("res://scripts/rules/FighterGoal.gd")
const FighterProfile := preload("res://scripts/rules/FighterProfile.gd")
const FightWords := preload("res://scripts/rules/FightWords.gd")
const Region := preload("res://scripts/state/Region.gd")
const OppFile := preload("res://scripts/rules/OppFile.gd")
const RivalPast := preload("res://scripts/rules/RivalPast.gd")
const Roster := preload("res://scripts/state/Roster.gd")
const Knockdowns := preload("res://scripts/rules/Knockdowns.gd")
const ProReadWire := preload("res://scripts/state/ProReadWire.gd")   # S462 INTEGRATE1 #5 pros get read
const TowelWire := preload("res://scripts/state/TowelWire.gd")   # S461 INTEGRATE1 #4 the towel card
const FilmNight := preload("res://scripts/state/FilmNight.gd")   # S510 FIGHTFILM1 the corner minute's film claims
const CrackWire := preload("res://scripts/state/CrackWire.gd")   # S470 LIVERRIBS1 step 4 the crack card
const RingDuel := preload("res://scripts/state/RingDuel.gd")
const Attrs := preload("res://scripts/rules/Attrs.gd")
const RoundScript := preload("res://scripts/rules/RoundScript.gd")
const CoachNotes := preload("res://scripts/rules/CoachNotes.gd")
const RoundStyle := preload("res://scripts/rules/RoundStyle.gd")
const SkillAwards := preload("res://scripts/rules/SkillAwards.gd")
const Combos := preload("res://scripts/rules/Combos.gd")
const OwnCombos := preload("res://scripts/rules/OwnCombos.gd")
const LiveRound := preload("res://scripts/state/LiveRound.gd")
const Exchanges := preload("res://scripts/rules/Exchanges.gd")
const CornerJobs := preload("res://scripts/rules/CornerJobs.gd")
const Injuries := preload("res://scripts/state/Injuries.gd")
const BoutBurn := preload("res://scripts/rules/BoutBurn.gd")
const BodyReport := preload("res://scripts/rules/BodyReport.gd")
const BodyTrack := preload("res://scripts/rules/BodyTrack.gd")
const PlanFight := preload("res://scripts/rules/PlanFight.gd")
const PlanBoard := preload("res://scripts/rules/PlanBoard.gd")
const CoachPlan := preload("res://scripts/rules/CoachPlan.gd")
const PlanRecord := preload("res://scripts/rules/PlanRecord.gd")
const PerkFight := preload("res://scripts/rules/PerkFight.gd")
const PeakCamp := preload("res://scripts/rules/PeakCamp.gd")
const ProLadder := preload("res://scripts/state/ProLadder.gd")
const LiverRibs := preload("res://scripts/rules/LiverRibs.gd")
const CornerTrust := preload("res://scripts/rules/CornerTrust.gd")
const AfterFight := preload("res://scripts/state/AfterFight.gd")
const JudgeNight := preload("res://scripts/state/JudgeNight.gd")
const BoutFinish := preload("res://scripts/state/BoutFinish.gd")
const F4Read := preload("res://scripts/ui/fight4/F4Read.gd")   # GODOTFIGHT5 the card fight's log, read for the result page


## The fight-night moment: {type, fid, step: tape|round|result, round, rounds, total, ...}.
static func fight_modal(f: Dictionary) -> Dictionary:
	return {"type": "fight", "fid": f["id"], "step": "tape", "round": 0, "rounds": [], "total": rounds_of(f)}


## Rounds in her booked bout: 3 for an amateur, 4 for her pro debut.
static func rounds_of(f: Dictionary) -> int:
	return int((f.get("bout", {}) as Dictionary).get("rounds", BoutRules.ROUNDS))


## Advances fight night: "start" opens round 1, "corner:<call>[|<habit>]" the next round on that plan (and that habit
## fixed, S309), "shout:<call>" fights the
## open round's next 30 seconds ("shout:" = say nothing), "sim" the whole bout, "rest" the rest of it (the corner's calls;
## the 3D view's SKIP BOUT), "end" the scorecards. S308: a round is six exchanges (LiveRound); opening one fights its first
## 30 seconds on the plan, so the corner always has a clue to read before the first shout.
static func fight_step(c: Career, f: Dictionary, m: Dictionary, a: String) -> void:
	if a == "start" or a == "sim":
		m["step"] = "round"
		m["round"] = 0
		m["rounds"] = []
		_peak(c, f)
		ProReadWire.open(f)
		m["lab_from"] = f.duplicate(true)   # S443 the boxer at the first bell: the result page's measured fix replays her (FixLab)
		_open(c, f, m, "")
	elif a.begins_with("corner:") and not stopped(m) and LiveRound.live(m).is_empty():
		# S309: "corner:<call>|<habit>" also fixes one habit for the round. S310 the other corner jobs ride as labelled
		# parts: "|fix=<habit>|setup=<combo>@<gap>|talk=<calm|fire|truth>|rec=water:2,ice:1,head:0". S339 "|arrow=<i>:<move>"
		# changes ONE arrow of the coach's plan (i == the plan's size adds one).
		var parts := a.trim_prefix("corner:").split("|")
		var jobs := corner_jobs(parts)
		var plan := TowelWire.answer(c, f, m, str(jobs.get("towel", "")), parts[0])   # S461 "|towel=pull|box_safe|one_more"
		CrackWire.answer(c, f, m, str(jobs.get("crack", "")))   # S470 "|crack=pull|defend|fight"
		if stopped(m) == "" and not CrackWire.bell(c, f, m, rounds_of(f)): _open(c, f, m, plan, str(jobs.get("fix", "")), jobs)   # a pull retires her: no round
	elif a.begins_with("shout:"):
		_shout(c, f, m, a.trim_prefix("shout:"))
	elif a == "round_out":
		_shout_out(c, f, m)
	# S341: "end" before the last bell boxes out what is left first - a result with 0 rounds (a 0-0 draw) cannot be booked
	# (layout_snapshot never shouted, so its fight ended on empty cards and the draw went on her record).
	if a == "end" and not stopped(m) and (int(m.get("round", 0)) < rounds_of(f) or not LiveRound.live(m).is_empty()):
		a = "rest"
	if a == "sim" or a == "rest":
		_box_out(c, f, m)
	if a == "sim" or a == "rest" or a == "end":
		_finish(c, f, m)


## S356 the whole bout on the corner's own calls with nothing booked (no record, money or news): the plan's Test it
## (PlanTest) plays its 20 bouts through the same rounds fight night does.
static func play_out(c: Career, f: Dictionary, m: Dictionary) -> void:
	fight_step(c, f, m, "start")
	_box_out(c, f, m)


## S356 the peak-camp bonus at the first bell: a camp with all three goal lines met sends her out +1 every stat, taken
## back at the result (_finish). Checked once a bout.
static func _peak(c: Career, f: Dictionary) -> void:
	var b: Dictionary = f["bout"]
	if b.has("peak_rows"):
		return
	var rows := PeakCamp.lines(f.get("camp", {}), f)
	b["peak_rows"] = rows
	# S433 NOCAMP1 + TANK1: the Tank off at the first bell on EVERY bout, camp or not (BoutRules.tank; Friday's tiredness)
	if not b.has("stale"):   # PlanTest's scratch bouts carry the forecast's fight-night number instead of today's
		var tp := BoutRules.tank_parts_for(c.results, f, float(f.get("week_fatigue", 20.0)), int(b.get("day", c.day)))
		b["stale"] = float(tp["off"])
		b["tank_why"] = BoutRules.tank_words(tp)
	if PeakCamp.met(rows):
		b["peak_add"] = PeakCamp.boost(f["stats"], PeakCamp.CAP)


static func _box_out(c: Career, f: Dictionary, m: Dictionary) -> void:
	_shout_out(c, f, m)
	while int(m["round"]) < rounds_of(f) and not stopped(m) and not TowelWire.coach_pull(c, f, m) and not CrackWire.bell(c, f, m, rounds_of(f)):
		_open(c, f, m, BoutRules.auto_corner(f["stats"]))
		_shout_out(c, f, m)


## win | loss | draw from the bout's rounds: the cards, a stoppage settles it whatever they say (the boxer still standing
## wins), and a championship bout must have a winner (S328: level cards go to the boxer who took the last round).
static func outcome_of(f: Dictionary, m: Dictionary) -> String:
	var rounds: Array = m["rounds"]
	var won := rounds.filter(func(r): return bool(r["won"])).size()
	var outcome := BoutRules.verdict(JudgeNight.cards(f, m))   # S443 R29: the judges, stored; deciding only when switched on
	if JudgeNight.is_card_bout(m):   # GODOTFIGHT5: the card fight's winner (its tie-break on a level card), not a level card's draw
		outcome = str(m.get("f4_outcome", BoutRules.verdict(BoutRules.cards_of(rounds))))
	if stopped(m) != "":
		outcome = "loss" if stopped(m) == "RTD" or (str((rounds[-1] as Dictionary)["down"]) == "a" and stopped(m) != CrackWire.STOP_B) else "win"
	if outcome == "draw" and f["bout"].has("champ"):
		outcome = "win" if bool((rounds[-1] as Dictionary)["won"]) else "loss"
	return outcome


## The corner action's parts after the call: a bare second part is the S309 habit; "key=value" parts are S310 jobs.
static func corner_jobs(parts: PackedStringArray) -> Dictionary:
	var jobs := {}
	for i in range(1, parts.size()):
		var p := str(parts[i])
		if not p.contains("="):
			jobs["fix"] = p
			continue
		var kv := p.split("=", true, 1)
		match kv[0]:
			"fix", "talk", "adapt", "towel", "crack":
				jobs[kv[0]] = kv[1]
			"arrow":
				var am := kv[1].split(":", true, 1)
				if am.size() == 2 and am[0].is_valid_int():
					jobs["arrow"] = {"i": int(am[0]), "move": am[1]}
			"setup":
				var sg := kv[1].split("@")
				if sg.size() == 2:
					jobs["setup"] = {"combo": sg[0], "gap": sg[1]}
			"rec":
				var pts := {}
				for item in kv[1].split(",", false):
					var q := item.split(":")
					if q.size() == 2:
						pts[q[0]] = int(q[1])
				jobs["rec"] = pts
	return jobs


static func _open(c: Career, f: Dictionary, m: Dictionary, plan: String, fix: String = "", jobs: Dictionary = {}) -> void:
	m["round"] = int(m["round"]) + 1
	var n := int(m["round"])
	var e := _energy(f, n, plan)
	# S310 the second's recover points on the round she starts; a hurt she was not cleared of comes out with her.
	var rounds: Array = m.get("rounds", [])
	if n > 1 and not rounds.is_empty():
		var last: Dictionary = rounds[-1]
		var body: Dictionary = f["bout"].get("body", {"a": 0, "b": 0})
		var rec := CornerJobs.recover(jobs.get("rec", {}), float(e.get("a", 100.0)), int(body.get("a", 0)), bool(last.get("hurt_at_bell", false)))
		e["a"] = float(e.get("a", 100.0)) + float(rec["energy"])
		e["a_end"] = float(e.get("a_end", 100.0)) + float(rec["energy"])
		body["a"] = int(body.get("a", 0)) - int(rec["body"])
		if (f["bout"].get("sides", {}) as Dictionary).has("a"):   # S535: the drain reads this tally (LiverRibs.ice)
			LiverRibs.ice(f["bout"]["sides"]["a"], int(rec["body"]))
		jobs["hurt"] = bool(rec["hurt"])
		jobs["did"] = rec
	LiveRound.open(c, f, m, n, plan, e, fix, jobs)
	LiveRound.live(m)["did"] = jobs.get("did", {})
	# S339 the corner's one arrow (after open: round 1 copies her plan onto the bout, with the coach's limit).
	if n == 1:
		f["bout"]["arrow_limit"] = StyleName.limit(f, arrow_limit(c))   # S459 the named style's extra line
		# S397 rule 1: no plan written - the coach writes one from the tape (CoachPlan; no coach writes nothing).
		if (f["bout"]["arrows"] as Array).is_empty():
			f["bout"]["arrows"] = CoachPlan.write(str(f["bout"]["opp"].get("style", "")), float(c.coach.get("rating", 0.0)),
				f.get("moves", {}), f.get("combos", {}), f.get("steps", {}))
	var ja: Dictionary = jobs.get("arrow", {})
	if n > 1 and not ja.is_empty():
		var before: Array = f["bout"]["arrows"]
		f["bout"]["arrows"] = PlanFight.corner_change(before, int(ja["i"]), str(ja["move"]), int(f["bout"].get("arrow_limit", arrow_limit(c))))
		LiveRound.live(m)["arrow_change"] = {"i": int(ja["i"]), "move": str(ja["move"]), "ok": f["bout"]["arrows"] != before}
	_shout(c, f, m, "")


## How many arrows the gym's coach can hold in a plan (PlanBoard: a new coach 4 .. a top coach 9; no coach = 4).
static func arrow_limit(c: Career) -> int:
	return PlanBoard.arrow_limit(float(c.coach.get("rating", 0.0)))


## One exchange; the sixth closes the round into m["rounds"] with its lines and counts.
static func _shout(c: Career, f: Dictionary, m: Dictionary, call: String) -> void:
	var r := LiveRound.exchange(c, f, m, call)
	if r.is_empty():
		return
	_lines(c, f, r)
	(m["rounds"] as Array).append(r)
	r["film"] = FilmNight.minute(f, r, (m["rounds"] as Array).size())   # S510 FIGHTFILM1: the film's claims in the corner
	_counts(c, f, m, r)
	m["towel"] = TowelWire.card(c, f, m, count_sides(f, f["bout"]["opp"]), rounds_of(f))


static func _shout_out(c: Career, f: Dictionary, m: Dictionary) -> void:
	while not LiveRound.live(m).is_empty():
		_shout(c, f, m, "")


## "RSC" / "KO" when the referee stopped the bout in its last round, else "".
static func stopped(m: Dictionary) -> String:
	var rounds: Array = m.get("rounds", [])
	return "" if rounds.is_empty() else str((rounds[-1] as Dictionary).get("stopped", ""))


## S433 STOPMULT1: both corners for the counts. Each side's stop_mult = the OTHER side's Finisher on the referee's odds
## (side "a" was never set: the opponent's perks and our own fighter's traits had no way in).
static func count_sides(f: Dictionary, opp: Dictionary) -> Dictionary:
	var sides := {"a": RingDuel.side(Attrs.of(f)), "b": RingDuel.side(RingDuel.opp(opp))}
	sides["a"]["stop_mult"] = PerkFight.stop_mult(opp)
	sides["b"]["stop_mult"] = PerkFight.stop_mult(f)
	return sides


## Fight model step 2 (Knockdowns, Qwen KNOCKDOWN1): the round's loser may take standing counts; three in a round, four
## in the bout, or a count she does not beat, and the referee stops it. Damage and counts carry across the bout.
static func _counts(c: Career, f: Dictionary, m: Dictionary, r: Dictionary) -> void:
	var opp: Dictionary = f["bout"]["opp"]
	# S398 both sides from their profiles (RingDuel.side: the punch, the chin, the heart); a chin weakness is in the shape.
	var sides := count_sides(f, opp)
	sides["a"]["power"] = float(sides["a"].get("power", 60.0)) + StyleName.knock_power(f, Knockdowns.POWER_CHIN_SCALE)   # S459 Slugger x1.1
	var so_far: Dictionary = m.get("counts", {"a": 0, "b": 0})
	var rng := RandomNumberGenerator.new()
	rng.seed = c.day * 53 + int(r["n"]) * 11 + c.fighters.find(f) * 2003
	var loser := "b" if bool(r["won"]) else "a"
	var k := Knockdowns.round_counts(RoundScript.margin(r), loser, sides, m.get("damage", {"a": 0.0, "b": 0.0}), so_far, rng,
		bool(f["bout"].get("pro", false)))   # S535 DMGCLASS2: a pro bout has no four-count bout limit
	# S355 Iron chin: her first count of the bout is a stagger - she stays up.
	var stagger := loser == "a" and int(k["counts"]) > 0 and PerkFight.has(f, "iron_chin") and not bool(f["bout"].get("iron_chin_used", false))
	if stagger:
		k = PerkFight.iron_chin(k, int(so_far["a"]))
		f["bout"]["iron_chin_used"] = true
		r["stagger"] = true
		(r["lines"] as Array).append("%s is rocked but stays on the feet - Iron chin." % str(f["first"]))
	m["damage"] = k["damage"]
	so_far[loser] = int(so_far[loser]) + int(k["counts"])
	# S398 the puncher's chance: the round's winner can be dropped too (Knockdowns.puncher_chance).
	var winner := "a" if loser == "b" else "b"
	var lf := LiverFold.roll(f, so_far, rng.seed, m["damage"], r["lines"]) if int(k["counts"]) == 0 and not bool(k["stopped"]) else {}
	if not lf.is_empty():   # S467 LIVERRIBS1: a body knockdown from the liver
		k = lf; loser = str(lf["who"]); so_far[loser] = int(so_far[loser]) + 1; r["liver_fold"] = true
	if not bool(k["stopped"]) and int(k["counts"]) == 0:
		var kc := Knockdowns.puncher_chance(winner, sides, m["damage"], so_far, rng)
		if int(kc["counts"]) > 0:
			so_far[winner] = int(so_far[winner]) + 1
			k = {"counts": 1, "up_at": [clampi(8 - int(float(sides[winner]["heart"]) / 25.0), 2, 9)], "how": str(kc["how"]),
				"stopped": bool(kc["stopped"]), "damage": m["damage"]}
			loser = winner
	m["counts"] = so_far
	r["counts"] = int(k["counts"])
	r["up_at"] = (k["up_at"] as Array).duplicate()   # S377 KNOCKCOUNT1: the ring's count gets him up on the sim's number
	r["down"] = loser if int(k["counts"]) > 0 else ""
	r["stopped"] = str(k["how"])
	if int(k["counts"]) == 0:
		return
	var name := str(f["first"]) if loser == "a" else str(opp["first"])
	var lines: Array = r["lines"]
	lines.append("%s folds from a shot to the liver: body knockdown, an 8-count." % name if bool(r.get("liver_fold", false)) else "%s is caught and takes a standing count%s." % [name, "" if int(k["counts"]) == 1 else " - %d of them" % int(k["counts"])])
	if str(k["how"]) == "KO":
		lines.append("%s goes down and does not beat the count." % name)
	elif str(k["how"]) == "RSC":
		lines.append("The referee waves it off: %s has taken enough." % name)


static func _lines(c: Career, f: Dictionary, r: Dictionary) -> void:
	var opp: Dictionary = f["bout"]["opp"]
	var camp: Dictionary = f["camp"]
	var n := int(r["n"])
	var subs := {"her": "your boxer", "opp": "the opponent",   # S448: roles below the header (FightWords capitalises)
		 "threat": str(opp["threat"]).to_lower(), "round": n,
		"focus": str(Data.LABEL.get(camp.get("focus", ""), "")).to_lower()}
	r["lines"] = FightWords.round_lines(str(opp["style"]), bool(r["won"]), str(r["corner"]), subs, c.day + n * 13,
		f, r.get("exchanges", []))
	var ln: Array = r["landed"]
	(r["lines"] as Array).append("Exchanges %d-%d; punches landed %d-%d." % [int(r["won_n"]), Exchanges.EXCHANGES - int(r["won_n"]), int(ln[0]), int(ln[1])])
	if int(r["calls"]) > 0:
		(r["lines"] as Array).append("Your shouts that worked: %d of %d." % [int(r["worked"]), int(r["calls"])])
	for l in RingDuel.round_lines(r.get("exchanges", []), [str(f["first"]), str(opp["first"])]):   # S398 where, and the duel
		(r["lines"] as Array).append(l)
	if n == PerkFight.SECOND_WIND_ROUND and PerkFight.has(f, "second_wind"):
		(r["lines"] as Array).append("Second wind: %s comes out for round %d with fresh legs." % [f["first"], n])
	var perks := PerkFight.round_line(r.get("exchanges", []), str(f["first"]))
	if perks != "":
		(r["lines"] as Array).append(perks)


## S302 combos + energy (operator: "combos should also be associated with energy (stamina) in the fight"). Both tanks run
## across the bout (f["bout"]["energy"]): her combos and the corner's call spend hers, her Stamina sets the rate and the
## 60 s break gives some back by her Recovery (Combos; S433 CARDIO1). Her drilled combos add an edge that shrinks as she tires; an empty tank costs
## power. The opponent tires too (her penalty helps us); her combos add no edge, her rating already holds her skill.
## Returns {a, b (energy at the bell to start the round), a_end, b_end, bonus (power points for play_round)}.
static func _energy(f: Dictionary, n: int, corner: String) -> Dictionary:
	var fb: Dictionary = f["bout"]
	if n == 1 or not fb.has("energy"):
		# S327 she fights hurt (the player's call, Injuries.fight_hurt): less in her tank from the first bell.
		# S433 and the Tank off at the first bell, camp or not (BoutRules.tank, set in _peak).
		fb["energy"] = {"a": Combos.TANK - float(fb.get("hurt", 0.0)) - float(fb.get("stale", 0.0)), "b": Combos.TANK, "qa": 0.0, "qb": 0.0}
	var op := RoundStyle.from_opponent(fb["opp"])
	var mine: Dictionary = OwnCombos.all_mastery(f)   # S375 COMBOPLAN1: his own drilled combinations count too
	# S378 PLANCOMBO1: the plan's go-to pays NAMED_SHARE while he still throws it whole mid-round (ring_edge's whole_energy).
	var own := Attrs.of(f)
	var cond_b := RoundStyle.stat(op, "conditioning")
	var a0 := PerkFight.second_wind(f, n, float(fb["energy"]["a"]))   # S355 Second wind: energy back at the round-3 bell
	var b0 := float(fb["energy"]["b"])
	# S303 (John J-COMBOENERGY1): the rest refills half the fast debt; the slow part stays spent all fight.
	# S373 GOALTESTS1 phase 2: a passed grade's moves cost less gas (SkillAwards.ECONOMY over the round's punch mix).
	var econ := SkillAwards.bout_economy(f, RoundStyle.SHARE) * StyleName.effect(f, "combo_energy")   # S459 Volume puncher x0.9
	var ra := Combos.after_round(a0, float(fb["energy"].get("qa", 0.0)), Combos.round_spend(mine, corner, float(own["stamina"]), econ), float(own["recovery"]))
	var rb := Combos.after_round(b0, float(fb["energy"].get("qb", 0.0)), Combos.round_spend(op["combos"], "", cond_b), cond_b)
	var a1 := float(ra["bell"])
	var b1 := float(rb["bell"])
	fb["energy"] = {"a": ra["next"], "b": rb["next"], "qa": ra["debt"], "qb": rb["debt"]}
	return {"a": a0, "b": b0, "a_end": a1, "b_end": b1,
		"bonus": Combos.edge(mine, a0) + OwnCombos.ring_edge(f, a0, (a0 + a1) / 2.0) - Combos.tired_penalty(a1) + Combos.tired_penalty(b1)}


## GODOTFIGHT4 (S596, owner Q-S294-370 "Yes, I play them"): the player's own fight night is fought in the card fight
## (scripts/ui/fight4, career mode). f4_open is the first bell's bookkeeping ("start" without the old rounds): the Tank and
## the peak camp (_peak), the pro read, the boxer at the first bell. f4_finish takes F4Career.rounds_of's records and runs
## the same finish as every other bout (BoutFinish). The rounds above (LiveRound) stay for PlanTest / FixLab / play_out.
static func f4_open(c: Career, f: Dictionary) -> Dictionary:
	var m := fight_modal(f)
	m["step"] = "round"
	m["round"] = 0
	m["rounds"] = []
	_peak(c, f)
	ProReadWire.open(f)
	m["f4"] = true   # no "lab_from": the plan does not fight a card bout, so the result page measures no plan fix
	return m


static func f4_finish(c: Career, f: Dictionary, m: Dictionary, res: Dictionary, log: Array = []) -> void:
	m["rounds"] = res["rounds"]
	m["round"] = (res["rounds"] as Array).size()
	m["f4_how"] = str(res.get("how", ""))
	# GODOTFIGHT5: ONE VERDICT (the card fight's winner, its tie-break on a level card) and the log the result page reads
	m["f4_outcome"] = str(res.get("outcome", ""))
	m["f4_tiebreak"] = str(res.get("tiebreak", ""))
	m["f4_log"] = []
	for e in log:
		var kept := {}
		for k in F4_LOG_KEYS:
			if (e as Dictionary).has(k):
				kept[k] = e[k]
		(m["f4_log"] as Array).append(kept)
	var exs: Array = F4Read.exchanges(m["f4_log"])
	for r in m["rounds"]:   # each round's exchanges won and times hurt, for the judges' sheets
		var mine := exs.filter(func(x): return int(x.r) == int(r["n"]))
		r["ex_won"] = [mine.filter(func(x): return int(x.won) == 0).size(), mine.filter(func(x): return int(x.won) == 1).size()]
		r["ex_n"] = mine.size()
		r["hurt_n"] = [mine.reduce(func(a, x): return a + int(x.hurt[0]), 0), mine.reduce(func(a, x): return a + int(x.hurt[1]), 0)]
	_finish(c, f, m)
	if m.has("night"):   # the headline card: the card's own numbers and the moment that decided it
		m["night"]["f4"] = true
		m["night"]["f4_cause"] = F4Read.cause(m)
		m["night"]["f4_card"] = F4Read.card(m)
		m["night"]["f4_tie"] = F4Read.tie_words(m)


const F4_LOG_KEYS := ["r", "x", "t", "combo", "lk", "p", "k", "id", "res", "dmg", "kd", "round", "end", "lead", "was", "start"]


## SPLIT471: the end-of-bout bookkeeping moved to BoutFinish.gd; this one-liner keeps every caller unchanged.
static func _finish(c: Career, f: Dictionary, m: Dictionary) -> void:
	BoutFinish.run(c, f, m)


## S302 coach's notes (Qwen COACHNOTES1, Kalli's words): the coach learns one more thing about her from a fight, sometimes
## from a week of sparring; each new note is a news line and fills her card (FighterPage). SPLIT471: implementation in BoutFinish.
static func coach_note(c: Career, f: Dictionary, source: String) -> void:
	BoutFinish.coach_note(c, f, source)


static func notes_bank() -> Dictionary:
	return BoutFinish.notes_bank()
