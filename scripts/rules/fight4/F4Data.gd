extends RefCounted
## FIGHT4 data (GODOTFIGHT1A, S596): the tables of proto/twohands/core/fight4_rules.mjs (lines 6-87) and
## fight4_bots.mjs BOT, plus the JS-exact helpers the port needs (number printing, stable sort, Math.round).
## TUNE / BOT here are the DEFAULTS; a game holds its own copy (G.T) that a caller may override.
## Keep these equal to the JS: tests/fight4_rules_match_test.gd checks TUNE against the fixtures.

const Rng := preload("res://scripts/rules/fight4/F4Rng.gd")

const RING := 9
const START_X := [3, 6]
const RANGE_N := ["", "Close", "Mid", "Long", "Out of reach"]
const CRIT_MUL := [0, 1.5, 1.75, 2]
const CHIP := [0, 1, 2, 4]
const CARDS := {
	"jab": {"n": "Jab", "cost": 1, "w": 1, "reach": [1, 2], "dmg": 3, "hit": 84, "crit": 5, "line": "straight", "zone": "head", "hand": "lead", "jab": 1},
	"bjab": {"n": "Body Jab", "cost": 1, "w": 1, "reach": [1, 2], "dmg": 2, "hit": 84, "crit": 5, "line": "straight", "zone": "body", "hand": "lead"},
	"cross": {"n": "Cross", "cost": 2, "w": 2, "reach": [1, 2], "dmg": 5, "hit": 74, "crit": 10, "line": "straight", "zone": "head", "hand": "rear"},
	"hook": {"n": "Left Hook", "cost": 2, "w": 2, "reach": [1], "dmg": 7, "hit": 70, "crit": 15, "line": "hook", "zone": "head", "hand": "lead"},
	"stiff": {"n": "Stiff Jab", "cost": 1, "w": 1, "reach": [1, 2], "dmg": 3, "hit": 80, "crit": 5, "line": "straight", "zone": "head", "hand": "lead", "jab": 1, "push": 1},
	"check": {"n": "Check Hook", "cost": 2, "w": 2, "reach": [1, 2], "dmg": 6, "hit": 70, "crit": 15, "line": "hook", "zone": "head", "hand": "lead"},
	"over": {"n": "Overhand", "cost": 3, "w": 3, "reach": [1, 2], "dmg": 9, "hit": 62, "crit": 20, "line": "hook", "zone": "head", "hand": "rear"},
	"upper": {"n": "Uppercut", "cost": 3, "w": 3, "reach": [1], "dmg": 9, "hit": 66, "crit": 20, "line": "up", "zone": "head", "hand": "rear"},
	"bhook": {"n": "Left Body Hook", "cost": 2, "w": 2, "reach": [1], "dmg": 5, "hit": 72, "crit": 15, "line": "hook", "zone": "body", "hand": "lead"},
	"rhook": {"n": "Right Hook", "cost": 2, "w": 2, "reach": [1], "dmg": 7, "hit": 70, "crit": 15, "line": "hook", "zone": "head", "hand": "rear"},
	"bcross": {"n": "Body Cross", "cost": 2, "w": 2, "reach": [1, 2], "dmg": 4, "hit": 74, "crit": 10, "line": "straight", "zone": "body", "hand": "rear"},
	# KICKFIGHT1 (S597): the kickboxing deck's cards (kb 1: only a kickboxing-deck man holds one)
	"lowk": {"n": "Low Kick", "cost": 1, "w": 2, "reach": [2], "dmg": 5, "hit": 78, "crit": 10, "line": "kick", "zone": "legs", "hand": "rear", "kb": 1},
	"bodyk": {"n": "Body Kick", "cost": 2, "w": 2, "reach": [2, 3], "dmg": 7, "hit": 74, "crit": 12, "line": "kick", "zone": "body", "hand": "rear", "kb": 1},
	"headk": {"n": "Head Kick", "cost": 3, "w": 3, "reach": [2, 3], "dmg": 10, "hit": 56, "crit": 22, "line": "kick", "zone": "head", "hand": "rear", "kb": 1},
	"teep": {"n": "Teep", "cost": 1, "w": 1, "reach": [2, 3], "dmg": 5, "hit": 86, "crit": 5, "line": "kick", "zone": "body", "hand": "lead", "push": 1, "kb": 1},
	"knee": {"n": "Knee", "cost": 2, "w": 2, "reach": [1], "dmg": 6, "hit": 72, "crit": 8, "line": "knee", "zone": "body", "hand": "rear", "kb": 1},
}
const KICKS := ["lowk", "bodyk", "headk", "teep", "knee"]
const BASICS := ["jab", "bjab", "cross", "hook"]
const STYLES := {"out": ["stiff", "check"], "press": ["over", "upper", "bhook"], "counter": ["rhook", "bhook"]}
const TUNE := {
	"rounds": 3, "exch": 10, "comboMax": 3,
	"hp": 80, "bp": 35, "st0": 10, "stCardio": 3, "stBack": 1, "stRound": 0, "stRoundC": 2, "slipSpd": 0, "tired": 3, "tiredHit": 15,
	"gmax": 6, "regen": 2, "breakBack": 3, "blockTax": 1, "hurt": 0.5,
	"block0": 70, "blockD": 3, "slip0": 30, "slipD": 4, "back0": 46, "backS": 3, "clinch": 80, "clinchCost": 2, "clinchBack": 3, "coverPen": 10,
	"spdHit": 3, "timCrit": 3, "chinCrit": 2,
	"cJab": 10, "cBody": 10, "cCounter": 15, "cCounterTrait": 5, "cHurt": 10, "cGassed": 10, "cRopes": 10, "cTrade": 15, "cBroken": 10, "cWrong": 10, "cPress": 10,
	"wrongDmg": 2, "pressCost": 1, "bank": 1, "breathe": 4, "bodyDrain": 3,
	"pBodyCrit": 30,
	"bdAll": 0, "bdHit": 0, "headDrain": 0, "bdPress": 1, "bdPressHit": 0,
	"judge": 2, "kdWin": 3, "kdChin": 12, "kdLight": 0, "counterW": 2, "counterMinW": 1, "tie": 1, "clinchLead": 0, "jabLead": 1, "walkThrough": 1, "heavyMiss": 1,
	"blockPay": 0, "landBack": 0, "clinchNoBack": 2, "clinch2": 60, "slipFirst": 0, "counterLead": 1, "leadMore": 2, "outBody": 1, "hurtWin": 0, "wide": 0,
	"breakLead": 0, "breakStay": 0, "blockW": 0, "shortLead": 0,
	"tiredDef": 5, "blockKeep": 0, "tradeLead": 0,   # FIGHT4FIX1 (S597): tired block / slip -N, a block alone keeps the lead with the leader, a harder trade takes it
	# KICKFIGHT1 (S597): the kickboxing deck (only read in a kickboxing bout, G.kb) - fight4_rules.mjs TUNE has the meaning of each
	"kbKick": 6, "bxKick": 3, "kickSk": 4, "lp": 6, "legHit": 10, "legStep": 15, "stepFloor": 30, "legSlowLead": 1, "legCount": 2, "checkBack": 3, "checkCounts": 1,
	"check0": 48, "checkD": 5, "kickOpen": 0, "inAns": 1, "jamCounter": 1, "noKickSlipCounter": 1, "noKickAfterKick": 1, "teepNoLead": 1, "bodyKickHigh": 0, "rollKick": 10,
	"kickHide": 1, "cornerLegs": 5,
	# KICKFIGHT2 (S597): the height read, the knee as a kick, the step in priced, the teep's lead, hurt legs cost heavy punches (fight4_rules.mjs TUNE says each)
	"kickHeight": 1, "kneeKick": 1, "kneeCrit": 10, "kneeDmg": 2, "inPrice": 1, "jamCounterW": 1, "teepLead": 1, "legPunchHit": 5, "legPunchDmg": 1, "kickBlock": 10, "kickIn": 1,
	"stCap": 0, "fresh": 0, "leadCrit": 0,
	"redDmg": 15, "redHit": 10,
	"startD": 2,
	"corner": 1, "cornerSt": 4, "cornerBody": 5, "cornerHead": 5, "cornerBreath": 1, "cornerSmart": 10, "cornerLow": 50, "cornerBreathN": 5,
	"slipEnd": 1, "slipDull": 0, "slipTire": 0,
	"cd": 0, "cdL": 0, "cdM": 1, "cdH": 2, "cdStyle": 0, "cdAns": 0,
	"backCounter": 0, "backCrit": 1,
	"sweet": 10, "smother": 10,
	"leadGuard": 1, "guardW": 0, "guardCost": 1, "guardHit": 0, "guardP": 0, "guardLead": 0, "guardFade": 10,  # GUARD2 (S596): no punch limit, the Guard fades 10 a punch after the first
	"feint": 1, "feintCost": 1, "feintOpen": 2, "feintPen": 15, "feintCap": 1,
	"feintPunish": 1, "feintHalf": 0, "feintAgain": 0, "feintSee": 1, "feintRefund": 1, "holdAfterWarn": 60,
	"feintAny": 1, "feintLatePen": 0, "feintFree": 1,  # FEINTANY1 + FEINTANY2 (S596): ON - a fake on any card but the last, and it does not count against comboMax / seqMax (docs/FEINTANY2_RESULT.md)
	"holdWarn": 3, "clinchHead": 4,
	# CARDS2 (S597): a round level on clean punches (or within genClose) goes to ring generalship, then effective aggression,
	# then the closer work - never above clean punching or a knockdown. ON since CARDS2 (docs/CARDS2_RESULT.md); genTie 0 = the old card. wideRatio: 10-8 by margin also
	# needs the loser under P% of the winner's points (only with wide). proto/twohands/core/fight4_rules.mjs is the source.
	"genTie": 1, "genClose": 1, "genRopes": 1, "genPush": 1, "aggrLead": 1, "aggrRopes": 1, "aggrHold": 2, "wideRatio": 0,
	# LOCK1A (S600) / LOCK1AP: clinchUp N = a hold against a lead that opens with an Uppercut or a Left Body Hook is N lower (ON 25);
	# clinchRise, gasOne, critCap, critCapBW stay 0 (fight4_rules.mjs TUNE says each)
	"clinchRise": 0, "clinchUp": 25, "gasOne": 0, "critCap": 0, "critCapBW": 0,
	# LOCK2 (S603) the lead: critKeep 0 = the leader's crit alone does not keep it; heavyStop 1 = his heaviest punch stopped passes it; leadCap N (leadCapK)
	"critKeep": 0, "heavyStop": 1, "leadCap": 3, "leadCapK": 1,   # ON since LOCK2, with leadMore 2
	# SYNERGY1B (S601) - the JS-only synergy switches, all OFF (syMarks / syPay / syClock 0): listed so this TUNE matches the JS key for key
	# (LOCK2 re-dumped the fixtures, which now carry them). The GDScript port has no synergy code: turning one on here does nothing.
	"syMarks": 0, "syPay": 0, "syClock": 0, "mk": 1, "mkCap": 3, "mkCash": 15, "mkSure": 1, "mkDecay": 1, "mkClean": 1, "mkAuto": 1, "mkDef": 1, "mkDefCap": 1, "defBack": 1, "jabClock": 1, "force": 1, "forceCost": 1, "forceHit": 10, "syMkVal": 2, "syCdVal": 0.5,
	"moves": 2, "seqMax": 4,
}
const POOL := {
	"silk": {"n": "Silk", "style": "out", "a": {"power": 5, "speed": 7, "timing": 7, "defence": 6, "chin": 6, "body": 5, "cardio": 7, "reach": 1}},
	"iron": {"n": "Iron", "style": "press", "a": {"power": 8, "speed": 5, "timing": 5, "defence": 6, "chin": 7, "body": 7, "cardio": 4}},
	"ghost": {"n": "Ghost", "style": "counter", "a": {"power": 5, "speed": 7, "timing": 7, "defence": 8, "chin": 6, "body": 5, "cardio": 6}},
}
const CORNER := {"legs": "Legs", "body": "Body", "cut": "Head"}
## fight4_bots.mjs BOT (the house bot's weights); a bot holds its own copy
const BOT := {"coast": 0, "shell": 0, "N": 60, "K": 6, "M": 6, "noise": 0.1, "lead": 4, "kd": 12, "pos": 0.3, "ropes": 2, "pts": 2, "prior": 1, "see": 4, "pb": 1, "pr": 1, "gen": 8, "genR": 0, "trust": 2, "posSample": 0, "posNext": 0, "posTurn": 0, "stVal": 0, "breathVal": 0, "ded": 15, "legs": 0.5, "legHurt": 4, "reserve": 6}


static func rng_of(seed) -> Rng:
	return Rng.new(seed)


## JS String(n) for the numbers the rules print: 5 not 5.0, 2.5 as 2.5
static func num(x) -> String:
	if typeof(x) == TYPE_INT:
		return str(x)
	if typeof(x) == TYPE_FLOAT:
		var fx: float = x
		if fx == floor(fx) and absf(fx) < 1e15:
			return str(int(fx))
		return str(fx)
	return str(x)


## Math.round
static func jround(x: float) -> int:
	return int(floor(x + 0.5))


static func clampv(v, lo, hi):
	return max(lo, min(hi, v))


## JS Array.prototype.sort with a comparator (cmp(a, b) < 0: a first): STABLE (a merge sort), unlike sort_custom
static func stable_sort(arr: Array, cmp: Callable) -> Array:
	if arr.size() <= 1:
		return arr.duplicate()
	var mid: int = arr.size() >> 1
	var left: Array = stable_sort(arr.slice(0, mid), cmp)
	var right: Array = stable_sort(arr.slice(mid), cmp)
	var out: Array = []
	var i: int = 0
	var j: int = 0
	while i < left.size() and j < right.size():
		if cmp.call(left[i], right[j]) <= 0:
			out.append(left[i])
			i += 1
		else:
			out.append(right[j])
			j += 1
	while i < left.size():
		out.append(left[i])
		i += 1
	while j < right.size():
		out.append(right[j])
		j += 1
	return out


## JSON numbers as JS sees them: an integer-valued float becomes an int (Godot's JSON reads numbers as floats)
static func norm(v):
	if typeof(v) == TYPE_FLOAT:
		var fv: float = v
		if fv == floor(fv) and absf(fv) < 1e15:
			return int(fv)
		return fv
	if typeof(v) == TYPE_ARRAY:
		var a: Array = []
		for x in v:
			a.append(norm(x))
		return a
	if typeof(v) == TYPE_DICTIONARY:
		var d: Dictionary = {}
		for k in v:
			d[k] = norm(v[k])
		return d
	return v
