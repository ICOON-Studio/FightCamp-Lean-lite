extends SceneTree
## GODOTFIGHT4 (S596): F4Career - the career's boxers on the cards and the card fight's log back into the career's rounds.
## 1. a better boxer has better numbers (attributes, bars, odds), and a 20-point gap leans without deciding (slope cap);
## 2. bouts played bot v bot: the rounds rounds_of makes are read by BoutNight.outcome_of to Fight4's own winner;
## 3. made-up logs: a knockout, a decision the round count alone would turn (a 10-8 round), a draw over 4 rounds and a
##    level bout over 3 (no amateur draw: the tie-break) each map right.
## Prints FIGHT4_CAREER failures=N and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_career_test.gd

const F4C := preload("res://scripts/rules/fight4/F4Career.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")
const BoutNight := preload("res://scripts/state/BoutNight.gd")
const JudgeNight := preload("res://scripts/state/JudgeNight.gd")
const Headline := preload("res://scripts/rules/Headline.gd")
const F4Read := preload("res://scripts/ui/fight4/F4Read.gd")
const CareerMode := preload("res://scripts/ui/fight4/Fight4CareerMode.gd")

var failures := 0


func _check(ok: bool, msg: String) -> void:
	if not ok:
		failures += 1
		print("FAIL ", msg)
	else:
		print("ok ", msg)


static func stats(v: float, shape: Dictionary = {}) -> Dictionary:
	var s := {"power": v, "speed": v, "technique": v, "defense": v, "conditioning": v, "fight_iq": v, "chin": v}
	for k in shape:
		s[k] = float(s[k]) + float(shape[k])
	return s


func _initialize() -> void:
	_mapping()
	_played()
	_made_up()
	print("FIGHT4_CAREER failures=%d" % failures)
	quit(1 if failures else 0)


## the land chance of a card from side k on an open guard (no answer) and on his best stop (block / slip), worst of the two
func _land(G: Dictionary, k: int, id: String) -> float:
	G.cur = {"k": k, "guard": 0, "prevJab": [0, 0], "bodyHit": [0, 0]}
	var open: Dictionary = C.odds(G, k, id, {"d": 2})
	var blk: Dictionary = C.odds(G, k, id, {"d": 2, "def": {"t": "block", "zone": D.CARDS[id].zone}})
	var slp: Dictionary = C.odds(G, k, id, {"d": 2, "def": {"t": "slip" if D.CARDS[id].line == "straight" else "roll"}})
	G.cur = null
	var hit := float(open.hit)
	return minf(hit * (100.0 - float(blk.stop)) / 100.0, hit * (100.0 - float(slp.stop)) / 100.0)


func _mapping() -> void:
	var lo := F4C.fighter_of(stats(50), "Weak", 0, "Out-boxer")
	var hi := F4C.fighter_of(stats(70), "Strong", 1, "Pressure fighter")
	var eq := F4C.fighter_of(stats(50, {"power": 4}), "Even", 1, "Pressure fighter")
	_check(lo.style == "out" and hi.style == "press" and F4C.style_of("Counter-puncher", {}) == "counter", "styles from the career's words")
	_check(F4C.style_of("Boxer-puncher", {"speed": 70, "power": 60}) == "out" and F4C.style_of("Boxer-puncher", {"speed": 50, "power": 60}) == "press", "a boxer-puncher by speed v power")
	var better := true
	for k in ["power", "speed", "timing", "defence", "chin", "body", "cardio"]:
		better = better and int(hi.a[k]) > int(lo.a[k])
	_check(better, "a 70 boxer has every attribute over a 50 boxer: %s v %s" % [JSON.stringify(hi.a), JSON.stringify(lo.a)])
	var G := F4C.new_bout(lo, hi, 3, 7)
	var G0 := F4C.new_bout(lo, eq, 3, 7)
	_check(int(G.f[1].headMax) > int(G.f[0].headMax) and int(G.f[1].stMax) > int(G.f[0].stMax) and int(G.f[1].bodyMax) > int(G.f[0].bodyMax),
		"better bars: head %d v %d, body %d v %d, stamina %d v %d" % [G.f[1].headMax, G.f[0].headMax, G.f[1].bodyMax, G.f[0].bodyMax, G.f[1].stMax, G.f[0].stMax])
	_check(C.dmg_of(G.f[1], D.CARDS.cross) > C.dmg_of(G.f[0], D.CARDS.cross), "a harder cross: %d v %d" % [C.dmg_of(G.f[1], D.CARDS.cross), C.dmg_of(G.f[0], D.CARDS.cross)])
	# the slope: the weaker man's best card against an equal man and against a man 20 points better
	var best_eq := 0.0
	var best_gap := 0.0
	var worst_drop := 0.0
	for id in G.f[0].list:
		var a := _land(G0, 0, id)
		var b := _land(G, 0, id)
		best_eq = maxf(best_eq, a)
		best_gap = maxf(best_gap, b)
		worst_drop = maxf(worst_drop, a - b)
	print("SLOPE per=%d stat points a point; weaker man's best card lands %.1f%% v an equal man, %.1f%% v +20 (drop %.1f); worst card drop %.1f" % [int(F4C.PER), best_eq, best_gap, best_eq - best_gap, worst_drop])
	_check(best_eq - best_gap <= 15.0 and best_eq - best_gap > 0.0, "a 20-point gap leans (drop %.1f) but stays under ~15 hit points" % (best_eq - best_gap))
	_check(F4C.tank_off(0.0) == 0 and F4C.tank_off(25.0) == 3, "the Tank: 25 energy off = 3 stamina points")
	var Gt := F4C.new_bout(lo, hi, 4, 7, 3)
	_check(int(Gt.f[0].st) == int(Gt.f[0].stMax) - 3 and int(Gt.T.rounds) == 4, "the Tank comes off his stamina at the first bell; the bout's rounds are the booking's")
	_check(F4C.seed_of(40, "lucy", "Priya Nair") == F4C.seed_of(40, "lucy", "Priya Nair") and F4C.seed_of(40, "lucy", "Priya Nair") != F4C.seed_of(47, "lucy", "Priya Nair"), "the same night deals the same bout")


## m as fight night keeps it, and the verdict BoutNight.outcome_of reads
func _outcome(res: Dictionary, champ: bool = false) -> String:
	var f := {"id": "t", "first": "Lucy", "bout": {"opp": {"name": "Priya Nair", "first": "Priya"}}}
	if champ:
		f.bout.champ = true
	var m := {"rounds": res.rounds}
	return BoutNight.outcome_of(f, m)


static func want(winner: int) -> String:
	return "win" if winner == 0 else ("loss" if winner == 1 else "draw")


func _played() -> void:
	var looks := []
	for i in 4:
		var a := F4C.fighter_of(stats(55 + 5 * i, {"speed": 6}), "Lucy", 0, ["Out-boxer", "Counter-puncher", "Pressure fighter", "Slugger"][i])
		var b := F4C.fighter_of(stats(62 - 3 * i, {"power": 5}), "Priya", 1, ["Pressure fighter", "Out-boxer", "Counter-puncher", "Boxer-puncher"][i])
		var G := F4C.new_bout(a, b, 3 + (i % 2), 1000 + i * 77)
		F4C.auto_bout(G, [Bot.new(1), Bot.new(1)], D.rng_of(i * 13 + 5))
		var res := F4C.rounds_of(G.log, int(G.T.rounds), int(G.winner), str(G.how), [int(G.f[0].stMax), int(G.f[1].stMax)])
		var got := _outcome(res)
		var w: int = G.winner
		var ok: bool = got == res.outcome and (got == want(w) or (w < 0 and int(G.T.rounds) % 2 == 1 and got != "draw"))
		looks.append("%s/%s rounds=%d swung=%d" % [want(w), got, res.rounds.size(), res.swung])
		_check(G.over and ok, "played bout %d: Fight4 %s by %s (score %s) -> outcome_of %s, stop '%s', rounds %s" % [i, want(w), G.how, str(G.score), got, res.stopped, str(res.rounds.map(func(r): return r.won))])
		var lines_ok := true
		for r in res.rounds:
			lines_ok = lines_ok and (r.lines as Array).size() >= 1 and not str(r.lines).contains("{") and r.has("energy") and r.has("landed")
		_check(lines_ok, "bout %d: every round has words, landed counts and energy" % i)
		_one_verdict(i, G, res)


## GODOTFIGHT5 ONE VERDICT: the end panel (winner + G.score), the judges' three cards, the headline's title and the result
## page's verdict all say the same winner and the same card.
func _one_verdict(i: int, G: Dictionary, res: Dictionary) -> void:
	var f := {"id": "t", "first": "Lucy", "bout": {"opp": {"name": "Priya Nair", "first": "Priya"}}}
	var m := {"rounds": res.rounds, "f4": true, "f4_outcome": res.outcome, "f4_tiebreak": res.tiebreak, "f4_how": str(G.how), "f4_log": G.log}
	var cards := JudgeNight.cards(f, m)
	var outcome := BoutNight.outcome_of(f, m)
	m["outcome"] = outcome
	m["stopped"] = res.stopped
	var end := CareerMode.end_words_of(res, str(G.how))
	var panel_card := "%d-%d" % [int(G.score[0]), int(G.score[1])]
	var panel_side := int(end[0])
	var title := Headline.title({"first": "Lucy", "opp_first": "Priya", "outcome": outcome, "stopped": res.stopped, "won": res.rounds.map(func(r): return r.won),
		"cards": cards, "f4": true, "f4_card": F4Read.card(m)})
	var card_ok: bool = res.stopped != "" or (cards == [panel_card, panel_card, panel_card])
	var side_ok: bool = panel_side == (0 if outcome == "win" else (1 if outcome == "loss" else -1))
	var hi := maxi(int(G.score[0]), int(G.score[1]))
	var lo := mini(int(G.score[0]), int(G.score[1]))
	var title_ok: bool = res.stopped != "" or title.contains("%d-%d" % [hi, lo])
	title_ok = title_ok and title.contains("wins" if outcome == "win" else ("loses" if outcome == "loss" else "draw"))
	_check(card_ok and side_ok and title_ok and F4Read.cause(m) != "",
		"ONE VERDICT end panel == headline == result page, bout %d: panel %s side %d, judges %s, outcome %s, title \"%s\", cause \"%s\"" % [i, panel_card, panel_side, str(cards), outcome, title, F4Read.cause(m)])


static func L(r: int, extra: Dictionary) -> Dictionary:
	var e := {"r": r, "x": 1, "t": "", "s": [[100, 50, 20, 6], [100, 50, 20, 6]], "v": {"score": [0, 0]}}
	for k in extra:
		e[k] = extra[k]
	return e


static func end_of(r: int, score: Array) -> Dictionary:
	return L(r, {"round": 1, "t": "END OF ROUND %d: cards %d-%d" % [r, score[0], score[1]], "v": {"score": score}})


static func hit(r: int, k: int) -> Dictionary:
	return L(r, {"p": 1, "k": k, "id": "jab", "res": "hit", "t": "a jab lands"})


func _made_up() -> void:
	# a knockout: round 1 his, he drops her in round 2 and she does not get up
	var ko := [hit(1, 1), end_of(1, [9, 10]), hit(2, 1), L(2, {"kd": 1, "k": 1, "t": "KNOCKDOWN: Lucy is down"}), L(2, {"end": 1, "t": "Priya wins by knockout"})]
	var r1 := F4C.rounds_of(ko, 3, 1, "knockout")
	_check(r1.stopped == "KO" and r1.rounds[-1].down == "a" and _outcome(r1) == "loss" and r1.rounds.size() == 2, "a knockout against her: KO, down a, loss in round 2 (%s)" % _outcome(r1))
	var kd3 := [hit(1, 0), L(1, {"kd": 1, "k": 0, "t": "KNOCKDOWN"}), L(1, {"kd": 1, "k": 0, "t": "KNOCKDOWN"}), L(1, {"kd": 1, "k": 0, "t": "KNOCKDOWN"}), L(1, {"end": 1, "t": "Lucy wins by 3 knockdowns"})]
	var r2 := F4C.rounds_of(kd3, 3, 0, "3 knockdowns")
	_check(r2.stopped == "RSC" and r2.rounds[-1].down == "b" and int(r2.rounds[-1].counts) == 3 and _outcome(r2) == "win", "three knockdowns for her: RSC, a win, 3 counts")
	# a decision the round count would turn: her 10-8 round, his two 10-9s - 28-28 on the cards, the damage tie-break hers
	var dec := [hit(1, 0), L(1, {"kd": 1, "k": 0, "t": "KNOCKDOWN"}), end_of(1, [10, 8]), hit(2, 1), end_of(2, [19, 18]), hit(3, 1), hit(3, 0), end_of(3, [28, 28]), L(3, {"end": 1, "t": "Lucy wins by the judges"})]
	var r3 := F4C.rounds_of(dec, 3, 0, "the judges (level on rounds: more damage done)")
	_check(r3.stopped == "" and r3.swung == 1 and _outcome(r3) == "win" and r3.outcome == "win", "a 10-8 round and the tie-break: one close round swung, outcome_of reads her win (%s, %s)" % [_outcome(r3), str(r3.rounds.map(func(r): return r.won))])
	var f3 := {"id": "t", "first": "Lucy", "bout": {"opp": {"name": "Priya Nair", "first": "Priya"}}}
	var m3 := {"rounds": r3.rounds, "f4": true, "f4_outcome": r3.outcome, "f4_how": "the judges (level on rounds: more damage done)", "outcome": "win"}
	var c3 := JudgeNight.cards(f3, m3)
	var t3 := Headline.title({"first": "Lucy", "outcome": BoutNight.outcome_of(f3, m3), "cards": c3, "f4": true, "f4_card": F4Read.card(m3)})
	_check(c3 == ["28-28", "28-28", "28-28"] and BoutNight.outcome_of(f3, m3) == "win" and t3 == "Lucy wins on the tie-break, 28-28" and F4Read.cause(m3) == "Level on the cards, 28-28: your boxer won it on more damage done.",
		"ONE VERDICT on a level card (the S596 still: 28-28 on the panel, a split on the page): judges %s, \"%s\", \"%s\"" % [str(c3), t3, F4Read.cause(m3)])
	var dec2 := [end_of(1, [10, 9]), end_of(2, [19, 19]), end_of(3, [28, 29]), L(3, {"end": 1, "t": "Priya wins by the judges"})]
	var r3b := F4C.rounds_of(dec2, 3, 1, "the judges")
	_check(_outcome(r3b) == "loss" and r3b.swung == 0, "a plain decision for him: the level round 2 is his, no swing (%s)" % str(r3b.rounds.map(func(r): return r.won)))
	# a draw over four rounds (a pro bout) stays a draw
	var dr := [end_of(1, [10, 9]), end_of(2, [19, 19]), end_of(3, [29, 28]), end_of(4, [38, 38]), L(4, {"end": 1, "t": "A draw"})]
	var r4 := F4C.rounds_of(dr, 4, -1, "the judges")
	_check(_outcome(r4) == "draw" and r4.outcome == "draw", "a draw over four rounds: outcome_of reads a draw (%s)" % str(r4.rounds.map(func(r): return r.won)))
	_check(_outcome(r4, true) != "draw", "a championship draw still gets a winner (outcome_of's own rule)")
	# a level bout over three rounds: no amateur draw - more clean punches wins it
	var lv := [hit(1, 0), hit(1, 0), end_of(1, [10, 9]), hit(2, 1), end_of(2, [19, 19]), end_of(3, [29, 29]), L(3, {"end": 1, "t": "A draw"})]
	var r5 := F4C.rounds_of(lv, 3, -1, "the judges")
	_check(_outcome(r5) == "win" and r5.outcome == "win", "a level bout over three rounds goes to the cleaner puncher: %s" % _outcome(r5))
