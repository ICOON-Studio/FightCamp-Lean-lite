extends RefCounted
## GODOTFIGHT4 (S596, owner Q-S294-370 "Yes, I play them"): the career's booked bout fought in the card fight. Pure: the
## career's two boxers -> two Fight4 fighters (fighter_of), the bout (new_bout, the Tank off his stamina), a bot-v-bot bout
## for callers with no player (auto_bout), and the Fight4 log -> the round records BoutFinish reads (rounds_of).
## THE MAPPING (career stat 0-100 -> a Fight4 attribute 1-10: 5 at a stat of 55 (CENTER), one point a PER = 15 stat points,
## rounded - 40 = 4, 55 = 5, 70 = 6, 85 = 7):
##   power -> power (damage +1 a weight step for each point over 4, crit damage +5% a point over 5)
##   speed -> speed (hit +3 a point over his speed; step back +3 a point)
##   (technique + fight_iq) / 2 -> timing (crit +3 a point over 5)
##   defense -> defence (block +3, slip / roll +4 a point)
##   chin -> chin (head bar 30 + 2 a point + 80; his crits on you -2 a point over 5; holding a knockdown 12% a point)
##   (chin + conditioning) / 2 -> body (body bar 20 + 2 a point + 35)
##   conditioning -> cardio (stamina 10 + 3 a point; +2 a point back between rounds)
##   style word -> Fight4 style: Out-boxer = out (long arms: straight punches one tile further), Pressure fighter /
##   Swarmer / Slugger = press, Counter-puncher = counter, Boxer-puncher = out when speed >= power, else press.
## Slope cap (feedback loop STRONGER BOXER -> BETTER CARDS): 20 stat points = 1 attribute point (2 at some edges of the
## rounding) = -3 hit on his best card from Speed and +3 block / +4 slip for the stronger man (tests/fight4_career_test.gd
## SLOPE: his best card lands 2.9 points less) - inside the brief's ~15; the cards decide, the stats lean. PER 10 was
## tried first: a 20-point gap won 10 of 10 bot v bot (the stats decided), so the slope was halved.
## Nothing here reads the career; the caller hands in the stats dictionaries (ours: f["stats"] after the peak camp;
## his: RoundStyle.from_opponent(opp)["stats"]).

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const K := preload("res://scripts/rules/fight4/F4Corner.gd")
const BoutRules := preload("res://scripts/rules/BoutRules.gd")

const PER := 15.0   # career stat points per Fight4 attribute point
const CENTER := 55.0   # a career stat of 55 = attribute 5 (the house fighters' middle)
const LO := 1
const HI := 10
const TANK_PER := 10.0   # the Tank's energy points (of 100) per stamina point off at the first bell
const STYLE_OF := {"out-boxer": "out", "counter-puncher": "counter", "pressure fighter": "press", "swarmer": "press", "slugger": "press"}


static func attr(v: float) -> int:
	return clampi(roundi(5.0 + (v - CENTER) / PER), LO, HI)


static func _s(stats: Dictionary, key: String) -> float:
	return float(stats.get(key, 55.0))


static func style_of(style_word: String, stats: Dictionary) -> String:
	var w := style_word.strip_edges().to_lower()
	if STYLE_OF.has(w):
		return STYLE_OF[w]
	return "out" if _s(stats, "speed") >= _s(stats, "power") else "press"


static func attrs_of(stats: Dictionary) -> Dictionary:
	return {"power": attr(_s(stats, "power")), "speed": attr(_s(stats, "speed")),
		"timing": attr((_s(stats, "technique") + _s(stats, "fight_iq")) / 2.0), "defence": attr(_s(stats, "defense")),
		"chin": attr(_s(stats, "chin")), "body": attr((_s(stats, "chin") + _s(stats, "conditioning")) / 2.0),
		"cardio": attr(_s(stats, "conditioning"))}


## A Fight4 fighter (the {id, n, style, a} F4Core.mk_f takes) from career stats; side 0 = the player's boxer.
static func fighter_of(stats: Dictionary, name: String, side: int, style_word: String = "") -> Dictionary:
	var st := style_of(style_word, stats)
	var a := attrs_of(stats)
	if st == "out":
		a["reach"] = 1
	return {"id": "you" if side == 0 else "him", "n": name, "style": st, "a": a}


## Stamina points the Tank (and fighting hurt) takes off at the first bell (BoutNight._peak's "stale", 0-100 energy).
static func tank_off(off: float) -> int:
	return maxi(0, roundi(off / TANK_PER))


## The bout's dice: the same night always deals the same bout (a closed game replays the night on load).
static func seed_of(day: int, fid: String, opp_name: String) -> int:
	return absi(hash([day, fid, opp_name])) % 999999937 + 1


## The house bot's level: one step ahead for amateur bouts, two steps ahead from the pro debut.
static func bot_level(pro: bool) -> int:
	return 2 if pro else 1


static func new_bout(fa: Dictionary, fb: Dictionary, rounds: int, seed: int, off_a: int = 0) -> Dictionary:
	var G: Dictionary = R.new_game(fa, fb, seed, {"rounds": maxi(1, rounds)})
	if off_a > 0:
		G.f[0].st = maxi(1, int(G.f[0].st) - off_a)
	return G


## The whole bout bot v bot (no player: TestJump, old callers' "sim", the trial). bots[k] picks for side k.
static func auto_bout(G: Dictionary, bots: Array, rnd) -> Dictionary:
	var guard := 0
	while not G.over and guard < 6000:
		guard += 1
		match str(G.phase):
			"lead":
				R.set_lead(G, bots[int(G.lead)].lead(G, rnd))
			"answer":
				R.set_answer(G, bots[1 - int(G.cur.k)].answer(G, rnd))
			"react":
				R.react(G, bots[int(G.win.who)].react(G, rnd))
			"corner":
				for k in [0, 1]:
					if G.cornerDone[k] == null:
						R.set_corner(G, k, K.corner_auto(G, k))
			_:
				break
	return G


static func stop_word(how: String) -> String:
	if how == "knockout" or how == "body shot":
		return "KO"
	if how.ends_with("knockdowns"):
		return "RSC"
	return ""


## The Fight4 log -> {rounds, outcome, stopped, winner, how, swung}: the round records BoutFinish reads (per round: won on
## the cards, landed mine / theirs, knockdowns "down" + "counts", the stop on the last). winner / how are G.winner / G.how.
## outcome is what BoutNight.outcome_of will read off these rounds: the same winner as Fight4's end. Where the round count
## alone would disagree (a 10-8 round, a deduction, the damage tie-break) the narrowest round goes the other way ("swung").
## A level bout over an odd number of rounds has no draw (amateur cards always pick one): the tie-break below picks.
static func rounds_of(log: Array, n_rounds: int, winner: int, how: String, st_max: Array = []) -> Dictionary:
	var top := [1, 1]
	for e in log:
		if e.has("s"):
			for i in [0, 1]:
				top[i] = maxi(top[i], int(e.s[i][2]))
	if st_max.size() == 2:
		top = [maxi(1, int(st_max[0])), maxi(1, int(st_max[1]))]
	var by := {}
	var last_r := 1
	for e in log:
		var rn := int(e.get("r", last_r))
		last_r = rn
		if not by.has(rn):
			by[rn] = {"n": rn, "landed": [0, 0], "crits": [0, 0], "downs": [0, 0], "lines": [], "end": {}, "s0": e.get("s", []), "s1": e.get("s", []), "leads": [0, 0]}
		var b: Dictionary = by[rn]
		if e.has("s"):
			b.s1 = e.s
		if e.get("p", 0) and (str(e.get("res", "")) == "hit" or str(e.get("res", "")) == "crit"):
			b.landed[int(e.k)] += 1
			if str(e.res) == "crit":
				b.crits[int(e.k)] += 1
		if e.get("kd", 0):
			b.downs[1 - int(e.k)] += 1
			b.lines.append(str(e.t))
		if e.has("lead") and e.get("was", null) != null:
			b.leads[int(e.lead)] += 1
		if e.get("round", 0):
			b.end = e
		if e.get("end", 0):
			b.lines.append(str(e.t))
	var stop := stop_word(how)
	var keys: Array = by.keys()
	keys.sort()
	var recs: Array = []
	var prev := [0, 0]
	for rn in keys:
		var b: Dictionary = by[rn]
		var pts := [0, 0]
		if not (b.end as Dictionary).is_empty():
			var sc: Array = b.end.v.score
			pts = [int(sc[0]) - prev[0], int(sc[1]) - prev[1]]
			prev = [int(sc[0]), int(sc[1])]
			b.lines.push_front(str(b.end.t).replace("END OF ROUND", "Round"))
		var won: bool = int(pts[0]) > int(pts[1])
		var level: bool = int(pts[0]) == int(pts[1])
		if (b.end as Dictionary).is_empty():   # the stopped round: no card, the man left standing had it
			won = winner == 0
			level = false
		var down := ""
		var counts := 0
		if b.downs[0] > 0 or b.downs[1] > 0:
			down = "a" if b.downs[0] >= b.downs[1] else "b"
			counts = maxi(b.downs[0], b.downs[1])
		b.lines.append("Punches landed %d-%d; critical hits %d-%d." % [b.landed[0], b.landed[1], b.crits[0], b.crits[1]])
		var en := {"a": _pct(b.s0, 0, top), "a_end": _pct(b.s1, 0, top), "b": _pct(b.s0, 1, top), "b_end": _pct(b.s1, 1, top)}
		recs.append({"n": int(rn), "won": won, "level": level, "pts": pts, "mine": b.landed[0], "theirs": b.landed[1],
			"landed": [b.landed[0], b.landed[1]], "crits": b.crits.duplicate(), "corner": "", "energy": en, "lines": b.lines,
			"counts": counts, "up_at": [], "down": down, "stopped": "", "calls": 0, "worked": 0, "fix": "", "habits_paid": {},
			"fix_came": 0, "arrows": {}, "plan": [], "ropes": 0, "hurt_at_bell": false, "leads": b.leads.duplicate(), "f4": true})
	if recs.is_empty():
		recs.append({"n": 1, "won": winner == 0, "level": false, "pts": [0, 0], "mine": 0, "theirs": 0, "landed": [0, 0], "crits": [0, 0],
			"corner": "", "energy": {}, "lines": [], "counts": 0, "up_at": [], "down": "", "stopped": "", "calls": 0, "worked": 0, "fix": "",
			"habits_paid": {}, "fix_came": 0, "arrows": {}, "plan": [], "ropes": 0, "hurt_at_bell": false, "leads": [0, 0], "f4": true})
	var swung := 0
	var tb_step := -1
	if stop != "":
		var last: Dictionary = recs[-1]
		last.stopped = stop
		last.down = "a" if winner == 1 else "b"
		last.counts = maxi(1, int(last.counts))
		last.won = winner == 0
	else:
		tb_step = _tiebreak_step(recs) if winner < 0 else -1
		swung = _settle_cards(recs, winner)
	for r in recs:
		r.up_at = []
		for i in int(r.counts):
			r.up_at.append(8)
	var outcome := ""
	if stop != "":
		outcome = "loss" if winner == 1 else "win"
	else:
		outcome = BoutRules.verdict(BoutRules.cards_of(recs))
	# GODOTFIGHT5 ONE VERDICT: the card fight's own card (the last bell's totals) is what all three judges show
	var tb := ""
	if stop == "" and winner < 0 and outcome != "draw" and tb_step >= 0:
		tb = TIEBREAK_WORDS[tb_step]
	return {"rounds": recs, "outcome": outcome, "stopped": stop, "winner": winner, "how": how, "swung": swung, "card": prev.duplicate(),
		"tiebreak": tb}


static func _pct(s, i: int, top: Array) -> float:
	if not (s is Array) or (s as Array).size() < 2:
		return 100.0
	return snappedf(100.0 * float(s[i][2]) / float(top[i]), 0.1)


## The rounds' won flags so the round count gives Fight4's winner (-1 a draw: only on an even number of rounds).
static func _settle_cards(recs: Array, winner: int) -> int:
	var n := recs.size()
	var target := winner
	if target < 0 and n % 2 == 1:
		target = _tiebreak(recs)
	var turn := 0
	for r in recs:   # a level round goes to the winner (alternating on a draw)
		if r.level:
			r.won = target == 0 if target >= 0 else turn % 2 == 0
			turn += 1
	var swung := 0
	for _i in n:
		var w := recs.filter(func(x): return bool(x.won)).size()
		var ok: bool = (w * 2 > n) if target == 0 else ((w * 2 < n) if target == 1 else w * 2 == n)
		if ok:
			break
		var flip_ours: bool = (target == 1) or (target < 0 and w * 2 > n)
		var best = null
		for r in recs:
			if bool(r.won) == flip_ours and not r.get("swung", false):
				if best == null or _gap(r) < _gap(best):
					best = r
		if best == null:
			break
		best.won = not flip_ours
		best.swung = true
		swung += 1
	return swung


static func _gap(r: Dictionary) -> int:
	return absi(int(r.pts[0]) - int(r.pts[1])) * 100 + absi(int(r.landed[0]) - int(r.landed[1]))


## A level bout with no draw: more rounds won, then more clean punches, then more crits, then the last round's puncher.
static func _tiebreak(recs: Array) -> int:
	var rw := [0, 0]
	var ld := [0, 0]
	var cr := [0, 0]
	for r in recs:
		if not r.level:
			rw[0 if r.won else 1] += 1
		ld[0] += int(r.landed[0])
		ld[1] += int(r.landed[1])
		cr[0] += int(r.crits[0])
		cr[1] += int(r.crits[1])
	for pair in [rw, ld, cr]:
		if pair[0] != pair[1]:
			return 0 if pair[0] > pair[1] else 1
	var last: Dictionary = recs[-1]
	return 0 if int(last.landed[0]) >= int(last.landed[1]) else 1


const TIEBREAK_WORDS := ["more rounds won", "more clean punches", "more critical hits", "the last round's punches"]


## Which step of _tiebreak picked (0 rounds won, 1 clean punches, 2 crits, 3 the last round), for the verdict's words.
static func _tiebreak_step(recs: Array) -> int:
	var pairs := [[0, 0], [0, 0], [0, 0]]
	for r in recs:
		if not r.level:
			pairs[0][0 if r.won else 1] += 1
		for i in [0, 1]:
			pairs[1][i] += int(r.landed[i])
			pairs[2][i] += int(r.crits[i])
	for s in 3:
		if pairs[s][0] != pairs[s][1]:
			return s
	return 3
