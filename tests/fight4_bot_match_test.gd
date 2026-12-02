extends SceneTree
## GODOTFIGHT1A (S596): the GDScript house bot (F4Bot, levels 1 and 2) makes EXACTLY the decisions the JS oddsBot
## made in the fixtures (tests/fixtures/fight4/*.json, made by proto/twohands/tools/fight4_dump.mjs): drive every
## bout like the dumper does, each decision must equal the recorded one, and the end block must match.
## Prints ms per decision at level 1 and level 2 (the game calls the bot live).
## Every bout of every set by default (~2,200 decisions, ~3.5 min on the PC: under the brief's 4-minute line).
## -- quick=1 runs SUBSET below (~8 bouts, ~40 s); -- sets=default,switches picks sets; -- max=N bouts per set.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_bot_match_test.gd [-- quick=1]

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const Core := preload("res://scripts/rules/fight4/F4Core.gd")
const Corner := preload("res://scripts/rules/fight4/F4Corner.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")
const Match := preload("res://tests/fight4_rules_match_test.gd")
## set -> the bout indexes run by default (empty = all of that set)
## edge.json: only its house-bot bouts (moves 0, the persona switches); the random-bot bouts belong to fight4_rules_edge_test.gd
const SUBSET := {"default": [0, 1, 12, 13], "switches": [0, 1], "startlong": [0], "corner": [0]}

var failures := 0
var bouts := 0
var decisions := 0
var ms := [0, 0, 0]
var nd := [0, 0, 0]
var worst := [0, 0, 0]


func _initialize() -> void:
	var args: Dictionary = {}
	for x in OS.get_cmdline_user_args():
		var i: int = x.find("=")
		if i > 0:
			args[x.substr(0, i)] = x.substr(i + 1)
	var all: bool = args.get("quick", "0") != "1"
	var sets: Array = Array(args.get("sets", "default,switches,startlong,corner,edge").split(","))
	var mx: int = int(args.get("max", "999"))
	var t0: int = Time.get_ticks_msec()
	for name in sets:
		var fx: Dictionary = Match.load_set(name)
		if fx.is_empty():
			_fail("fixture %s missing" % name)
			continue
		var pick: Array = [] if all else SUBSET.get(name, [])
		var n: int = 0
		for i in fx.bouts.size():
			if (pick.size() and not pick.has(i)) or n >= mx:
				continue
			if typeof(fx.bouts[i].level[0]) == TYPE_STRING or typeof(fx.bouts[i].level[1]) == TYPE_STRING:
				continue
			n += 1
			_bout(name, fx.TUNE, fx.BOT, fx.bouts[i])
	var l1: float = float(ms[1]) / max(1, nd[1])
	var l2: float = float(ms[2]) / max(1, nd[2])
	print("FIGHT4_BOT_MATCH failures=%d bouts=%d decisions=%d ms_per_decision=%.1f (level 1 %.1f over %d, worst %d; level 2 %.1f over %d, worst %d; %s; %d s)" % [failures, bouts, decisions, float(ms[1] + ms[2]) / max(1, nd[1] + nd[2]), l1, nd[1], worst[1], l2, nd[2], worst[2], "all bouts" if all else "subset", (Time.get_ticks_msec() - t0) / 1000])
	quit(1 if failures > 0 else 0)


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


static func _plan_eq(a: Dictionary, b: Dictionary) -> bool:
	return str(a.get("step", "none")) == str(b.get("step", "none")) and Match.same_num_tree(a.combo, b.combo) and Match.same_num_tree(a.get("mv", []), b.get("mv", [])) \
		and int(a.get("guard", 0)) == int(b.get("guard", 0)) and int(a.get("feint", 0)) == int(b.get("feint", 0))


func _bout(set_name: String, T: Dictionary, BOT: Dictionary, b: Dictionary) -> void:
	bouts += 1
	var tag: String = "%s %s v %s seed %d level %s %s" % [set_name, b.a, b.b, b.seed, str(b.level), JSON.stringify(b.get("tune_over", {})) + JSON.stringify(b.get("bot_over", {}))]
	var s: int = b.seed
	var TT: Dictionary = T.duplicate()
	for key in b.get("tune_over", {}):
		TT[key] = b.tune_over[key]
	var BB: Dictionary = BOT.duplicate()
	for key in b.get("bot_over", {}):
		BB[key] = b.bot_over[key]
	var G: Dictionary = R.new_game(b.a, b.b, s, TT)
	if b.has("askCorner"):
		G.askCorner = b.askCorner.duplicate()
	var r: Array = [D.rng_of(s * 7 + 3), D.rng_of(s * 11 + 5)]
	var bots: Array = [Bot.new(b.level[0], BB), Bot.new(b.level[1], BB)]
	var dec: Array = b.decisions
	var i: int = 0
	while not G.over and i < dec.size():
		var d: Dictionary = dec[i]
		i += 1
		if d.phase != G.phase:
			_fail("%s decision %d: JS in %s, GDScript in %s" % [tag, i - 1, d.phase, G.phase])
			return
		if d.phase == "corner":
			var pick: String = Corner.corner_auto(G, d.k)
			if pick != d.pick:
				_fail("%s decision %d corner: JS %s, GDScript %s" % [tag, i - 1, d.pick, pick])
				return
			R.set_corner(G, d.k, pick)
			continue
		var t0: int = Time.get_ticks_usec()
		var mine: Dictionary
		var ok: bool
		var who: int = d.k
		if d.phase == "lead":
			mine = bots[who].lead(G, r[who])
			ok = _plan_eq(mine, d.plan)
		elif d.phase == "answer":
			mine = bots[who].answer(G, r[who])
			ok = Core.same(mine, d.ans)
		else:
			mine = bots[who].react(G, r[who])
			ok = Core.same(mine, d.ch)
		var lv: int = b.level[who]
		var took: int = (Time.get_ticks_usec() - t0) / 1000
		ms[lv] += took
		worst[lv] = max(worst[lv], took)
		nd[lv] += 1
		decisions += 1
		if not ok:
			_fail("%s decision %d (%s, level %d)\n  JS: %s\n  GD: %s" % [tag, i - 1, d.phase, lv, JSON.stringify(d.get("plan", d.get("ans", d.get("ch")))), JSON.stringify(mine)])
			return
		if d.phase == "lead":
			R.set_lead(G, mine)
		elif d.phase == "answer":
			R.set_answer(G, mine)
		else:
			R.react(G, mine)
	var end: Dictionary = b.end
	var got: Dictionary = {"winner": G.winner, "how": G.how, "score": G.score, "kds": G.kds, "pts": G.pts, "dealt": [G.f[0].dealt, G.f[1].dealt], "rolls": G.rolls,
		"head": [G.f[0].head, G.f[1].head], "body": [G.f[0].body, G.f[1].body], "st": [G.f[0].st, G.f[1].st]}
	if not G.over or not Match.same_num_tree(got, end):
		_fail("%s end block\n  JS: %s\n  GD: %s" % [tag, str(end), str(got)])
