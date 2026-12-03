extends RefCounted
## REPLAY3D1 (S597, owner: "also and option to replay fight in our 3d engine would be nice"): ONE shape for a finished card
## fight, whichever home played it - the .fcbout.json replay file. The web page writes it (phase 2: "Save this bout"),
## fight4_dump.mjs writes it (set=boutfile), an online bout log (FIGHTNET1, tests/data/fightnet1_bout.json) converts to it,
## and the .exe's own bout converts from memory (from_game). Nothing here decides anything: a file is re-run whole through
## scripts/rules/fight4 (the GDScript port, 0-diff with the JS) and must give its own log line for line and its result,
## else the replay says why and plays nothing. The 3D ring then SHOWS the settled log (F4BeatList -> Replay3D).
##   {"fcbout": 1, "rules": "fight4", "made": "web|exe|dump|net", "names": [a, b], "fighters": [id or sheet, id or sheet],
##    "seed": n, "tune": {TUNE}, "askCorner": [1, 1]?, "picks": [{"p": "lead|answer|react|corner|retire", "k": 0|1,
##    "plan"|"ans"|"ch"|"pick": ...}], "log": [the rules' log lines], "result": {"winner", "how", "score", "kds"}}
## A fighter is a POOL id ("silk") or a rules-ready sheet {"id", "n", "style", "a": {...}} (Fight4Watch.fighter_of).

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const W := preload("res://scripts/ui/fight4/Fight4Watch.gd")   # read only: apply_pick, compare_log, same, fighter_of
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")
const K := preload("res://scripts/rules/fight4/F4Corner.gd")

const VERSION := 1
const EXT := ".fcbout.json"
const DIR := "user://replays"


## a file's text -> the bout ({} when it is not one); an online bout log or a dump bout converts on the way in
static func parse(txt: String) -> Dictionary:
	var v = JSON.parse_string(txt)
	if typeof(v) != TYPE_DICTIONARY:
		return {}
	var b: Dictionary = D.norm(v)
	if b.has("fcbout"):
		return b
	if b.has("sheets") and b.has("picks"):
		return from_net(b)
	if b.has("decisions") and b.has("a"):
		return from_dump(b, b.get("TUNE", {}))
	return {}


static func load_file(path: String) -> Dictionary:
	return parse(FileAccess.get_file_as_string(path)) if FileAccess.file_exists(path) else {}


## writes the bout to path (or user://replays/<names>_<date>.fcbout.json when path is ''); returns the path or ''
static func save(B: Dictionary, path: String = "") -> String:
	if path == "":
		DirAccess.make_dir_recursive_absolute(DIR)
		path = DIR.path_join(file_name(B))
	var f := FileAccess.open(path, FileAccess.WRITE)
	if f == null:
		return ""
	f.store_string(JSON.stringify(B))
	f.close()
	return path


static func file_name(B: Dictionary) -> String:
	var n: Array = B.get("names", ["a", "b"])
	var day := Time.get_datetime_string_from_system().replace(":", "").replace("T", "_")
	return "%s_v_%s_%s%s" % [_slug(str(n[0])), _slug(str(n[1])), day, EXT]


static func _slug(s: String) -> String:
	var out := ""
	for ch in s.to_lower():
		out += ch if (ch >= "a" and ch <= "z") or (ch >= "0" and ch <= "9") else "_"
	return out if out != "" else "boxer"


## a fight4_dump.mjs bout (decisions, log, end) under the set's TUNE + the bout's tune_over
static func from_dump(b: Dictionary, set_tune: Dictionary = {}) -> Dictionary:
	var T: Dictionary = (set_tune if set_tune.size() else D.TUNE).duplicate()
	for key in b.get("tune_over", {}):
		T[key] = b.tune_over[key]
	var picks: Array = []
	for d in b.get("decisions", []):
		var p: Dictionary = (d as Dictionary).duplicate(true)
		p["p"] = str(p.get("phase", ""))
		p.erase("phase")
		picks.append(p)
	var e: Dictionary = b.get("end", {})
	var out := {"fcbout": VERSION, "rules": "fight4", "made": "dump", "names": [_name(b.a), _name(b.b)], "fighters": [b.a, b.b],
		"seed": int(b.seed), "tune": T, "picks": picks, "log": b.get("log", []),
		"result": {"winner": e.get("winner", -1), "how": e.get("how", ""), "score": e.get("score", [0, 0]), "kds": e.get("kds", [0, 0])}}
	if b.has("askCorner"):
		out["askCorner"] = b.askCorner
	return out


static func _name(id) -> String:
	if typeof(id) == TYPE_STRING:
		return str((D.POOL.get(id, {}) as Dictionary).get("n", id))
	return str((id as Dictionary).get("n", "?"))


## an online bout log (FIGHTNET1 /api/f4/bout): sheets -> rules-ready fighters, the server's picks and lines as they are
static func from_net(b: Dictionary) -> Dictionary:
	var sh: Array = b.get("sheets", [{}, {}])
	var res: Dictionary = b.get("result", {}) if typeof(b.get("result")) == TYPE_DICTIONARY else {}
	return {"fcbout": VERSION, "rules": "fight4", "made": "net", "id": str(b.get("id", "")),
		"names": [str(sh[0].get("name", "")), str(sh[1].get("name", ""))], "fighters": [W.fighter_of(sh[0]), W.fighter_of(sh[1])],
		"seed": int(b.get("seed", 1)), "tune": b.get("tune", D.TUNE), "askCorner": b.get("askCorner", [1, 1]), "picks": b.get("picks", []),
		"log": b.get("log", []), "result": {"winner": res.get("winner", -1), "how": res.get("how", ""), "score": res.get("score", [0, 0]),
		"kds": res.get("kds", [0, 0])}}


## the .exe's own finished bout (phase 2 hook: the Fight4 end panel's "Replay in 3D" needs no file)
static func from_game(G: Dictionary, fighters: Array, seed: int, picks: Array, made: String = "exe") -> Dictionary:
	var out := {"fcbout": VERSION, "rules": "fight4", "made": made, "names": [str(G.f[0].n), str(G.f[1].n)], "fighters": fighters,
		"seed": seed, "tune": G.T, "picks": picks, "log": G.log,
		"result": {"winner": G.winner, "how": G.how, "score": G.score, "kds": G.kds}}
	if G.has("askCorner"):   # only when the bout had one: the rules pick the corner themselves without it
		out["askCorner"] = G.askCorner
	return out


static func new_game(B: Dictionary) -> Dictionary:
	var fs: Array = B.get("fighters", ["silk", "iron"])
	var G: Dictionary = R.new_game(fs[0], fs[1], int(B.get("seed", 1)), B.get("tune", {}))
	if B.has("askCorner"):
		G.askCorner = (B.askCorner as Array).duplicate()
	return G


## the whole bout re-run: {"G": the rules' game, "why": '' when the picks give the file's log line for line and its result}
static func rerun(B: Dictionary) -> Dictionary:
	if int(B.get("fcbout", 0)) != VERSION or str(B.get("rules", "")) != "fight4":
		return {"G": {}, "why": "not a card-fight replay file"}
	var fs: Array = B.get("fighters", [])
	if fs.size() != 2 or not B.has("seed") or not B.has("picks"):
		return {"G": {}, "why": "the file has no fighters, seed or picks"}
	for f in fs:
		if typeof(f) == TYPE_STRING and not D.POOL.has(f):
			return {"G": {}, "why": "an unknown boxer '%s'" % f}
	var G := new_game(B)
	var picks: Array = B.picks
	for i in picks.size():
		var why: String = W.apply_pick(G, picks[i])
		if why != "":
			return {"G": G, "why": "pick %d: %s" % [i + 1, why.replace("the server", "the file")]}
		if str(picks[i].get("p", "")) == "retire":
			break
	var bad: String = W.compare_log(G.log, B.get("log", []))
	if bad == "":
		bad = _punches_differ(G.log, B.get("log", []))
	if bad != "":
		return {"G": G, "why": bad.replace("the server", "the file")}
	var res = B.get("result", null)
	if typeof(res) == TYPE_DICTIONARY and res.size():
		if int(res.get("winner", -1)) != int(G.winner):
			return {"G": G, "why": "the rules give the bout to %d, the file to %d" % [int(G.winner), int(res.get("winner", -1))]}
		if res.has("score") and not W.same(res.score, G.score) and str(G.how) != "retirement":
			return {"G": G, "why": "the rules score it %s, the file %s" % [str(G.score), str(res.score)]}
	if not G.over:
		return {"G": G, "why": "the picks end before the bout does"}
	return {"G": G, "why": ""}


## the punch fields the 3D reads (card, result, damage) - compare_log checks the text and the bars, not these
static func _punches_differ(mine: Array, theirs: Array) -> String:
	for i in mini(mine.size(), theirs.size()):
		var e: Dictionary = mine[i]
		var j: Dictionary = theirs[i]
		for key in ["p", "k", "id", "res", "dmg", "kd", "step", "clinch", "end", "round"]:
			if e.has(key) != j.has(key) or (e.has(key) and not W.same(e[key], j[key])):
				return "line %d: the file's %s is %s, the rules' %s" % [i + 1, key, str(j.get(key)), str(e.get(key))]
	return ""


## a house bout made on the spot (TITLE > REPLAY A FIGHT works with no file): two house bots, the dumper's bot seeds
static func house(a: String = "silk", b: String = "iron", seed: int = 30, level: int = 1) -> Dictionary:
	var G: Dictionary = R.new_game(a, b, seed)
	var r: Array = [D.rng_of(seed * 7 + 3), D.rng_of(seed * 11 + 5)]
	var bots: Array = [Bot.new(level), Bot.new(level)]
	var picks: Array = []
	var guard := 0
	while not G.over and guard < 3000:
		guard += 1
		match str(G.phase):
			"lead":
				var k: int = G.lead
				var p: Dictionary = bots[k].lead(G, r[k])
				picks.append({"p": "lead", "k": k, "plan": p.duplicate(true)})
				R.set_lead(G, p)
			"answer":
				var o: int = 1 - int(G.cur.k)
				var x: Dictionary = bots[o].answer(G, r[o])
				picks.append({"p": "answer", "k": o, "ans": x.duplicate(true)})
				R.set_answer(G, x)
			"react":
				var w: int = G.win.who
				var ch: Dictionary = bots[w].react(G, r[w])
				picks.append({"p": "react", "k": w, "ch": ch.duplicate(true)})
				R.react(G, ch)
			"corner":
				for k in [0, 1]:
					if G.cornerDone[k] == null:
						var pick: String = K.corner_auto(G, k)
						picks.append({"p": "corner", "k": k, "pick": pick})
						R.set_corner(G, k, pick)
			_:
				break
	return from_game(G, [a, b], seed, picks, "house")
