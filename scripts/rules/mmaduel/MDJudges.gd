extends RefCounted
## MMA Duel scorecard (MMAPORT1, S606): proto/mmaduel/engine/v11/judges.mjs, used unchanged by v1.2; the MMACORE4
## levers mustScore / boutTiebreak of v13/judge13.mjs (MMAPORT2). Base points a
## round, three judge profiles, 10-9 / 10-8 / 10-10; the SUM of the three cards decides, the majority is reported.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")

const PROFILES := {"STRIKER": {"d": 1.25, "k": 1.25, "g": 0.75}, "GRAPPLER": {"d": 0.85, "k": 1.0, "g": 1.25},
	"BALANCED": {"d": 1.0, "k": 1.0, "g": 1.0}}


static func round_base(s: Dictionary) -> Dictionary:
	return {"d": floori(s.dmg.HEAD / 3.0) + floori(s.dmg.BODY / 3.0) + floori(s.dmg.LEGS / 3.0), "k": 3 * s.kd,
		"g": 2 * s.td + s.adv + 2 * s.sub}


static func judge_points(s: Dictionary, w: Dictionary) -> float:
	var b: Dictionary = round_base(s)
	return b.d * w.d + b.k * w.k + b.g * w.g


static func judge_cards(st: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	for name in PROFILES:
		var w: Dictionary = PROFILES[name]
		var tot: Array = [0, 0]
		for r in st.score:
			var p0: float = judge_points(r[0], w)
			var p1: float = judge_points(r[1], w)
			if absf(p0 - p1) < 1e-9:
				tot[0] += 10
				tot[1] += 10
				continue
			var win: int = 0 if p0 > p1 else 1
			var big: bool = r[win].kd >= 1 or absf(p0 - p1) >= st.rules.tenEightMargin
			tot[win] += 10
			tot[1 - win] += 8 if big else 9
		out[name] = tot
	return out


static func decide_bout(st: Dictionary) -> void:
	var cards: Dictionary = judge_cards(st)
	var sum: Array = [0, 0]
	var votes: Array = [0, 0]
	for name in cards:
		var t: Array = cards[name]
		sum[0] += t[0]
		sum[1] += t[1]
		if t[0] != t[1]:
			votes[0 if t[0] > t[1] else 1] += 1
	var winner: int = -1 if sum[0] == sum[1] else (0 if sum[0] > sum[1] else 1)
	var majority: int = 0 if votes[0] >= 2 else (1 if votes[1] >= 2 else -1)
	st.over = {"winner": winner, "method": "DRAW" if winner < 0 else "DECISION", "round": st.round, "act": st.act,
		"actNo": st.actNo, "cards": cards, "sum": sum, "majority": majority}
	S.log_ev(st, "OVER", {"winner": winner, "method": st.over.method, "sum": sum.duplicate(), "majority": majority})


# ---- MMACORE4 (v13/judge13.mjs): mustScore breaks a level round by raw damage, control, momentum at the bell;
# boutTiebreak breaks a level bout by raw damage, then control.
static func raw_dmg(s: Dictionary) -> int:
	return s.dmg.HEAD + s.dmg.BODY + s.dmg.LEGS


static func ctl_pts(s: Dictionary) -> int:
	return 2 * s.td + s.adv + 2 * s.sub


static func _key(i: int, s: Dictionary) -> int:
	if i == 0:
		return raw_dmg(s)
	if i == 1:
		return ctl_pts(s)
	return int(s.get("mom", 0))


## the round's winner on one judge's card: {win: 0 | 1 | -1, gap, tb}
static func round_edge(rules: Dictionary, r: Array, w: Dictionary) -> Dictionary:
	var p0: float = judge_points(r[0], w)
	var p1: float = judge_points(r[1], w)
	if absf(p0 - p1) > 1e-9:
		return {"win": 0 if p0 > p1 else 1, "gap": absf(p0 - p1), "tb": false}
	if not rules.get("mustScore", false):
		return {"win": -1, "gap": 0, "tb": false}
	for i in 3:
		var a: int = _key(i, r[0])
		var b: int = _key(i, r[1])
		if a != b:
			return {"win": 0 if a > b else 1, "gap": 0, "tb": true}
	return {"win": -1, "gap": 0, "tb": false}


static func judge_cards13(st: Dictionary) -> Dictionary:
	var out: Dictionary = {}
	var tb_rounds: int = 0
	for name in PROFILES:
		var tot: Array = [0, 0]
		for r in st.score:
			var e: Dictionary = round_edge(st.rules, r, PROFILES[name])
			if e.win < 0:
				tot[0] += 10
				tot[1] += 10
				continue
			if e.tb:
				tb_rounds += 1
			var big: bool = r[e.win].kd >= 1 or e.gap >= st.rules.tenEightMargin
			tot[e.win] += 10
			tot[1 - e.win] += 8 if big else 9
		out[name] = tot
	return {"cards": out, "tbRounds": tb_rounds}


static func decide_bout13(st: Dictionary) -> void:
	var jc: Dictionary = judge_cards13(st)
	var cards: Dictionary = jc.cards
	var sum: Array = [0, 0]
	var votes: Array = [0, 0]
	for name in cards:
		var t: Array = cards[name]
		sum[0] += t[0]
		sum[1] += t[1]
		if t[0] != t[1]:
			votes[0 if t[0] > t[1] else 1] += 1
	var winner: int = -1 if sum[0] == sum[1] else (0 if sum[0] > sum[1] else 1)
	var bout_tb: bool = false
	if winner < 0 and st.rules.get("boutTiebreak", false):
		for i in 2:
			var a: int = 0
			var b: int = 0
			for r in st.score:
				a += _key(i, r[0])
				b += _key(i, r[1])
			if a != b:
				winner = 0 if a > b else 1
				bout_tb = true
				break
	var majority: int = 0 if votes[0] >= 2 else (1 if votes[1] >= 2 else -1)
	st.over = {"winner": winner, "method": "DRAW" if winner < 0 else "DECISION", "round": st.round, "act": st.act,
		"actNo": st.actNo, "cards": cards, "sum": sum, "majority": majority, "tbRounds": jc.tbRounds, "boutTb": bout_tb}
	S.log_ev(st, "OVER", {"winner": winner, "method": st.over.method, "sum": sum.duplicate(), "majority": majority,
		"tbRounds": jc.tbRounds, "boutTb": bout_tb})
