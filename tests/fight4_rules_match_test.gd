extends SceneTree
## GODOTFIGHT1A (S596): the GDScript fight4 rules play EXACTLY the bouts the JS plays. For every bout of every
## fixture (tests/fixtures/fight4/*.json, made by proto/twohands/tools/fight4_dump.mjs) build G with the fixture's
## TUNE, replay the recorded decisions, and compare every log line (text, s, v, r, x, d) and the end block.
## NARRATE7 (S597): also the cause record - every punch line's c and every lead line's cause, field for field.
## Also TUNE parity: default.json's TUNE equals F4Data.TUNE key for key (a JS default that moved shows here).
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_rules_match_test.gd

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const SETS := ["default", "startlong", "switches", "corner", "kickboxing"]   # kickboxing: KICKFIGHT1 (S597), each bout carries its deck

var failures := 0
var bouts := 0
var lines := 0


func _initialize() -> void:
	var t0: int = Time.get_ticks_msec()
	for name in SETS:
		var fx: Dictionary = load_set(name)
		if fx.is_empty():
			_fail("fixture %s missing" % name)
			continue
		if name == "default":
			_tune_parity(fx.TUNE)
		for b in fx.bouts:
			_bout(name, fx.TUNE, b)
	print("FIGHT4_RULES_MATCH failures=%d bouts=%d lines=%d (%d ms)" % [failures, bouts, lines, Time.get_ticks_msec() - t0])
	quit(1 if failures > 0 else 0)


static func load_set(name: String) -> Dictionary:
	var txt: String = FileAccess.get_file_as_string("res://tests/fixtures/fight4/%s.json" % name)
	if txt.is_empty():
		return {}
	var v = JSON.parse_string(txt)
	return D.norm(v) if typeof(v) == TYPE_DICTIONARY else {}


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _tune_parity(T: Dictionary) -> void:
	for key in T:
		if not D.TUNE.has(key):
			_fail("TUNE.%s is in the JS but not in F4Data.TUNE" % key)
		elif T[key] != D.TUNE[key]:
			_fail("TUNE.%s: JS %s, GDScript %s" % [key, str(T[key]), str(D.TUNE[key])])
	for key in D.TUNE:
		if not T.has(key):
			_fail("TUNE.%s is in F4Data.TUNE but not in the JS" % key)


static func same_num_tree(a, b) -> bool:
	if typeof(a) == TYPE_ARRAY or typeof(b) == TYPE_ARRAY:
		if typeof(a) != TYPE_ARRAY or typeof(b) != TYPE_ARRAY or a.size() != b.size():
			return false
		for i in a.size():
			if not same_num_tree(a[i], b[i]):
				return false
		return true
	if typeof(a) == TYPE_DICTIONARY or typeof(b) == TYPE_DICTIONARY:
		if typeof(a) != TYPE_DICTIONARY or typeof(b) != TYPE_DICTIONARY or a.size() != b.size():
			return false
		for k in a:
			if not b.has(k) or not same_num_tree(a[k], b[k]):
				return false
		return true
	if (typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT) and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT):
		return float(a) == float(b)
	return a == b


## replays one recorded bout; returns the G it ends with
static func replay(T: Dictionary, b: Dictionary) -> Dictionary:
	var TT: Dictionary = T.duplicate()
	for key in b.get("tune_over", {}):
		TT[key] = b.tune_over[key]
	var G: Dictionary = R.new_game(b.a, b.b, b.seed, TT, b.get("deck", null))
	if b.has("askCorner"):
		G.askCorner = b.askCorner.duplicate()
	if b.has("flip"):
		G.flipAt = b.flip[0]
		G.flipTo = b.flip[1]
		G.flipSeed = b.flip[2]
	if b.has("setup"):
		apply_setup(G, b.setup)
	var i: int = 0
	var dec: Array = b.decisions
	var guard: int = 0
	while not G.over and i < dec.size() and guard < 5000:
		guard += 1
		var d: Dictionary = dec[i]
		if d.phase != G.phase:
			G.replay_error = "decision %d is %s but the game is in %s" % [i, d.phase, G.phase]
			break
		i += 1
		if d.phase == "lead":
			R.set_lead(G, d.plan)
		elif d.phase == "answer":
			R.set_answer(G, d.ans)
		elif d.phase == "react":
			R.react(G, d.ch)
		elif d.phase == "corner":
			R.set_corner(G, d.k, d.pick)
	return G


## a hand-made state (fight4_dump.mjs applySetup): where they stand, who leads, clinches held, stamina
static func apply_setup(G: Dictionary, su: Dictionary) -> void:
	if su.has("x"):
		G.x = su.x.duplicate()
	if su.has("lead"):
		G.lead = su.lead
	for key in ["clR", "st"]:
		if su.has(key):
			for i in [0, 1]:
				G.f[i][key] = su[key][i]


func _bout(set_name: String, T: Dictionary, b: Dictionary) -> void:
	bouts += 1
	var tag: String = "%s %s v %s seed %d" % [set_name, b.a, b.b, b.seed]
	var G: Dictionary = replay(T, b)
	if G.has("replay_error"):
		_fail("%s: %s" % [tag, G.replay_error])
	lines += b.log.size()
	var err: String = compare(G, b, tag)
	if err:
		_fail(err)


## the first difference between the GDScript game and the recorded JS bout ('' = none)
static func compare(G: Dictionary, b: Dictionary, tag: String) -> String:
	var mine: Array = G.log
	var theirs: Array = b.log
	for i in theirs.size():
		if i >= mine.size():
			return "%s line %d: JS '%s', GDScript has no line" % [tag, i, theirs[i].t]
		var e: Dictionary = mine[i]
		var j: Dictionary = theirs[i]
		var bad: String = ""
		if e.t != j.t:
			bad = "text"
		elif not same_num_tree(e.s, j.s):
			bad = "s %s v %s" % [str(e.s), str(j.s)]
		elif not same_num_tree(e.v, j.v):
			bad = "v %s v %s" % [str(e.v), str(j.v)]
		elif e.r != j.r or e.x != j.x or e.d != j.d:
			bad = "r/x/d %d.%d.%d v %d.%d.%d" % [e.r, e.x, e.d, j.r, j.x, j.d]
		elif not same_num_tree(e.get("c"), j.get("c")):   # NARRATE7: what the punch's dice met (F4Cause.gd = fight4_rules.mjs factOf)
			bad = "c %s v %s" % [str(e.get("c")), str(j.get("c"))]
		elif not same_num_tree(e.get("cause"), j.get("cause")):   # NARRATE7: what decided the exchange (causeOf)
			bad = "cause %s v %s" % [str(e.get("cause")), str(j.get("cause"))]
		if bad:
			return "%s line %d (%s)\n  JS: %s\n  GD: %s" % [tag, i, bad, j.t, e.t]
	if mine.size() != theirs.size():
		return "%s: GDScript has %d lines, JS %d" % [tag, mine.size(), theirs.size()]
	if not b.has("end"):
		return "" if G.phase == b.get("phase", G.phase) else "%s: phase %s, JS %s" % [tag, G.phase, b.phase]
	var end: Dictionary = b.end
	var got: Dictionary = {"winner": G.winner, "how": G.how, "score": G.score, "kds": G.kds, "pts": G.pts, "dealt": [G.f[0].dealt, G.f[1].dealt], "rolls": G.rolls,
		"head": [G.f[0].head, G.f[1].head], "body": [G.f[0].body, G.f[1].body], "st": [G.f[0].st, G.f[1].st]}
	if not same_num_tree(got, end):
		return "%s end block\n  JS: %s\n  GD: %s" % [tag, str(end), str(got)]
	return ""
