extends SceneTree
## FIGHT2PORT3C (S621): the new fight's log -> the beats our 3D men play (scripts/fight3d/md/F2Beats.gd). Every card has a row (a
## take, a stand-in or a listed gap); every event the rules can write is known; the events the brief names give the beat a viewer
## must see; and whole bouts, played by the bots, keep the beats' places (who is on top, where, from -> to) equal to the rules'.
## Godot --headless --audio-driver Dummy --path . --script res://tests/fight2_beats_test.gd

const PATH := "res://scripts/fight3d/md/F2Beats.gd"
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Cards := preload("res://scripts/rules/fight2/F2Cards.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const MDTakes := preload("res://scripts/fight3d/md/MDTakes.gd")
const PUNCHES := ["jab", "cross", "lead_hook", "rear_hook", "rear_uppercut", "body_hook"]
const KINDS := ["punch", "kick", "step", "clinch", "count", "bell", "end", "ground", "takedown", "standup", "feint", "setup", "cage"]
const RULES := "res://scripts/rules/fight2/"

var B = null
var checks := 0
var fails := 0
var kinds := {}
var played := {}


func _initialize() -> void:
	if not ResourceLoader.exists(PATH):
		ok(false, "the beat list exists: " + PATH)
		_end()
		return
	B = load(PATH)
	_cards()
	_events()
	_named()
	for a in ["box", "kick", "wres", "bjj"]:
		for b in ["box", "kick", "wres", "bjj"]:
			for seed in [21, 22, 23]:
				_bout(a, b, seed)
	_seen()
	print("F2 BEATS kinds ", JSON.stringify(kinds))
	_end()


func _end() -> void:
	print("FIGHT2 BEATS: %d checks, %d failures" % [checks, fails])
	quit(1 if fails > 0 else 0)


func ok(is_ok: bool, what: String) -> void:
	checks += 1
	if not is_ok:
		fails += 1
		if fails <= 30:
			print("FAIL ", what)


func _cards() -> void:
	var said: Dictionary = B.gaps()
	for id in Cards.meta():
		ok(B.CARDS.has(id), "card %s has a row" % id)
		if not B.CARDS.has(id):
			continue
		var row: Dictionary = B.CARDS[id]
		ok(row.has("kind") and row.has("move") and row.has("gap"), "card %s: kind, move and gap" % id)
		match str(row.kind):
			"punch":
				ok(PUNCHES.has(str(row.move)), "card %s: %s is a punch the v2 player has" % [id, row.move])
			"kick":
				ok(MDTakes.TAKES.has(str(row.move)), "card %s: %s is a kick take we own" % [id, row.move])
			"takedown", "ground":
				ok(MDGround.MOVES.has(str(row.move)), "card %s: %s is a ground sequence" % [id, row.move])
			"setup", "answer":
				pass
			_:
				ok(str(row.gap) != "" or str(row.move) != "", "card %s has a take or a listed gap" % id)
		if str(row.gap) != "":
			ok(said.has(id) and str(said[id]) == str(row.gap), "gaps() says what %s lacks" % id)
		if str(Cards.card_data(id).type) == "Attack":
			ok(str(row.kind) in ["punch", "kick", "takedown", "clinch", "ground"], "attack %s moves a body" % id)
	for id in B.CARDS:
		ok(Cards.has_card(id), "row %s is a card" % id)


## every event the rules write or the words know
func _events() -> void:
	var types := {}
	var rx := RegEx.create_from_string("\"t\": ?\"([a-z]+)\"")
	for f in DirAccess.get_files_at(RULES):
		if f.ends_with(".gd"):
			for m in rx.search_all(FileAccess.get_file_as_string(RULES + f)):
				types[m.get_string(1)] = true
	var cases := RegEx.create_from_string("(?m)^\\t\\t\"([a-z]+)\":")
	for m in cases.search_all(FileAccess.get_file_as_string(RULES + "F2Words.gd")):
		types[m.get_string(1)] = true
	ok(types.size() >= 40, "the rules' event types were read (%d)" % types.size())
	for t in types:
		ok(B.EVENTS.has(t), "event %s is a beat or listed quiet" % t)
	var said: Dictionary = B.gaps()
	for t in B.EVENTS:
		ok(str(B.EVENTS[t]) in ["beat", "card", "quiet", "gap"], "event %s: how it shows" % t)
		if str(B.EVENTS[t]) == "gap":
			ok(str(said.get("event:" + t, "")) != "", "gaps() says what event %s lacks" % t)


func _st(range_: String = "mid", place: String = "", top: String = "A", more: Dictionary = {}) -> Dictionary:
	var st: Dictionary = B.fresh()
	st.range = range_
	if place != "":
		st.ground = {"top": top, "place": place}
	return st.merged(more, true)


func _one(what: String, e: Dictionary, near: Array, st: Dictionary, want: Dictionary, at: int = 0) -> void:
	var got: Array = B.beat(e, near, st)
	ok(got.size() > at, "%s gives a beat" % what)
	if got.size() <= at:
		return
	for k in want:
		ok(got[at].get(k) == want[k], "%s: %s is %s, want %s" % [what, k, str(got[at].get(k)), str(want[k])])


func _hit(w: String, card: String, kind: String, zone: String, dmg: int, less: int = 0, crit: bool = false) -> Dictionary:
	return {"t": "hit", "w": w, "card": card, "dmg": dmg, "zone": zone, "crit": crit, "less": less, "kind": kind, "at": "feet"}


func _named() -> void:
	_one("a jab that lands", _hit("A", "jab", "punch", "head", 1), [], _st(), {"kind": "punch", "move": "jab", "result": "lands", "def": "", "who": "a", "k": 0, "zone": "HEAD", "big": false})
	_one("a clean cross", _hit("B", "cross", "punch", "head", 5, 0, true), [], _st(), {"kind": "punch", "move": "cross", "result": "lands", "who": "b", "k": 1, "big": true})
	_one("a covered cross", _hit("A", "cross", "punch", "head", 2, 1), [], _st(), {"kind": "punch", "move": "cross", "result": "blocked", "def": "block"})
	_one("a jab on the guard", _hit("A", "jab", "punch", "head", 0, 3), [], _st(), {"result": "blocked", "def": "block"})
	_one("a slipped jab", {"t": "stop", "w": "B", "by": "slip", "card": "jab", "kind": "punch", "clean": true, "at": "feet"}, [], _st(), {"kind": "punch", "move": "jab", "result": "misses", "def": "slip", "who": "a"})
	_one("a hook he rolls under", {"t": "stop", "w": "B", "by": "slip", "card": "lead-hook", "kind": "punch", "clean": true, "at": "feet"}, [], _st("close"), {"move": "lead_hook", "result": "misses", "def": "weave"})
	_one("a head kick he leans from", {"t": "stop", "w": "A", "by": "lean-back", "card": "head-kick", "kind": "kick", "clean": true, "at": "feet"}, [], _st(), {"kind": "kick", "move": "md_head_kick", "result": "misses", "def": "pull", "who": "b"})
	_one("a low kick", _hit("A", "low-kick", "kick", "legs", 2), [], _st(), {"kind": "kick", "move": "md_low_kick", "result": "lands", "zone": "LEGS"})
	_one("a checked low kick", {"t": "stop", "w": "B", "by": "check", "card": "low-kick", "kind": "kick", "clean": true, "at": "feet"}, [], _st(), {"kind": "kick", "result": "blocked", "def": "block"})
	_one("the knee of Ground and Pound on the feet", _hit("A", "ground-and-pound", "knee", "body", 2), [], _st("close"), {"kind": "kick", "move": "md_knee_short"})
	_one("a counter", {"t": "hurt", "w": "A", "n": 3, "zone": "head", "hp": 20, "why": "counter"}, [], _st(), {"kind": "punch", "move": "cross", "result": "lands", "who": "b"})
	ok(B.beat({"t": "hurt", "w": "A", "n": 3, "zone": "head", "hp": 20, "why": "hit"}, [], _st()).is_empty(), "the hurt after a hit is the hit's own")
	var shot := {"t": "ground", "w": "A", "place": "guard", "why": "shot"}
	_one("a double leg", shot, [], _st("mid", "", "A", {"card": "double-leg"}), {"kind": "takedown", "card": "double-leg", "from": "STANDING", "to": "OPEN_GUARD", "k": 0, "top": 0, "ok": true, "ids": [2016, 1038], "gap": ""})
	_one("a takedown he stops", {"t": "stop", "w": "B", "by": null, "card": "double-leg", "kind": "shot", "clean": false, "at": "feet"}, [], _st(), {"kind": "setup", "result": "misses", "from": "STANDING", "to": "STANDING"})
	_one("a guard pull", {"t": "ground", "w": "A", "place": "guard", "why": "pull"}, [], _st("mid", "", "A", {"card": "double-leg"}), {"kind": "takedown", "ids": [1293], "top": 0, "k": 1})
	_one("a pass", {"t": "ground", "w": "A", "place": "side", "why": "up"}, [], _st("close", "guard", "A", {"card": "pass"}), {"kind": "ground", "from": "OPEN_GUARD", "to": "SIDE_CONTROL", "ids": [976], "top": 0})
	_one("side control to mount", {"t": "ground", "w": "B", "place": "mount", "why": "up"}, [], _st("close", "side", "B", {"card": "pass"}), {"from": "SIDE_CONTROL", "to": "MOUNT", "ids": [735], "top": 1})
	_one("the back from on top", {"t": "ground", "w": "A", "place": "back", "why": "back"}, [], _st("close", "side", "A", {"card": "back-take"}), {"to": "BACK_CONTROL", "ids": [634]})
	_one("the back from underneath", {"t": "ground", "w": "A", "place": "back", "why": "back"}, [], _st("close", "side", "B", {"card": "back-take"}), {"to": "BACK_CONTROL", "ids": [], "top": 0})
	_one("a sweep", {"t": "ground", "w": "B", "place": "side", "why": "sweep"}, [], _st("close", "guard", "A", {"card": "trip"}), {"from": "OPEN_GUARD", "to": "SIDE_CONTROL", "ids": [1359], "top": 1, "k": 1})
	_one("a sweep from guard to guard", {"t": "ground", "w": "B", "place": "guard", "why": "sweep"}, [], _st("close", "guard", "A", {"card": "double-leg"}), {"from": "OPEN_GUARD", "to": "OPEN_GUARD", "ids": [1359], "top": 1})
	_one("a sweep out of back control", {"t": "ground", "w": "B", "place": "guard", "why": "sweep"}, [], _st("close", "back", "A", {"card": "single-leg"}), {"from": "BACK_CONTROL", "to": "OPEN_GUARD", "ids": [], "top": 1})
	_one("a slide out of back control", {"t": "ground", "w": "A", "place": "mount", "why": "shrimp"}, [], _st("close", "back", "A", {"card": "pass"}), {"from": "BACK_CONTROL", "to": "MOUNT", "ids": [], "top": 0})
	var tight := {"t": "lock", "w": "A", "n": 2, "at": 2, "why": "hold"}
	_one("an armbar from his guard", tight, [], _st("close", "guard", "A", {"card": "armbar"}), {"kind": "ground", "card": "armbar", "from": "OPEN_GUARD", "to": "OPEN_GUARD", "ids": [693], "sub": true, "fin": false, "k": 1, "top": 0})
	_one("the armbar he taps to", tight, [{"t": "over", "w": "B", "how": "tap"}], _st("close", "guard", "A", {"card": "armbar"}), {"fin": true, "ids": [693]})
	_one("a choke off the back", {"t": "lock", "w": "B", "n": 4, "at": 4, "why": "hold"}, [], _st("close", "back", "A", {"card": "choke"}), {"ids": [1237], "k": 0})
	_one("a choke from side control", {"t": "lock", "w": "B", "n": 2, "at": 2, "why": "hold"}, [], _st("close", "side", "A", {"card": "choke"}), {"ids": [1434], "stay": true, "gap": ""})   # HOLDS1: the arm triangle
	_one("an armbar from under side control", {"t": "lock", "w": "A", "n": 2, "at": 2, "why": "hold"}, [], _st("close", "side", "A", {"card": "armbar"}), {"ids": [988, 990, 693], "stay": true, "gap": ""})
	_one("the same armbar again", {"t": "lock", "w": "A", "n": 2, "at": 4, "why": "hold"}, [], _st("close", "side", "A", {"card": "armbar", "grip": "Barmbar"}), {"tight": true, "ids": [988, 990, 693]})
	_one("the Lock comes off", {"t": "lock", "w": "A", "n": -2, "at": 0, "why": "slack"}, [], _st("close", "side", "A", {"grip": "Barmbar"}), {"settle": true, "ids": []})
	_one("a tap to a Lock an angle finished", {"t": "lock", "w": "A", "n": 1, "at": 6, "why": "angle"}, [{"t": "over", "w": "B", "how": "tap"}], _st("close", "guard", "A", {"card": "angle"}), {"ids": [693], "fin": true, "k": 1})
	ok(B.beat({"t": "lock", "w": "A", "n": 1, "at": 5, "why": "angle"}, [], _st("close", "guard", "A", {"card": "angle"})).is_empty(), "a Lock that tightens by itself is the Lock row's")
	ok(B.beat({"t": "lock", "w": "B", "n": -1, "at": 1, "why": "slack"}, [], _st("close", "back", "A", {"card": "choke"})).is_empty(), "a hold that slips is the Lock row's")
	_one("a punch on the ground", _hit("A", "jab", "punch", "head", 2), [], _st("close", "mount"), {"kind": "ground", "from": "MOUNT", "to": "MOUNT", "ids": [], "result": "lands"})
	_one("a get-up", {"t": "stand", "range": "mid", "why": "getup", "w": "B"}, [], _st("close", "side"), {"kind": "standup", "from": "SIDE_CONTROL", "to": "STANDING", "ids": [940], "k": 1})
	var down := [{"t": "hurt", "w": "B", "n": 5, "zone": "head", "hp": 4, "why": "hit"}, {"t": "down", "w": "B"}]
	_one("the punch of a knockdown", _hit("A", "cross", "punch", "head", 5), down, _st(), {"kind": "punch", "move": "cross", "result": "lands"})
	_one("a knockdown", _hit("A", "cross", "punch", "head", 5), down, _st(), {"kind": "count", "k": 1, "who": "b", "stop": ""}, 1)
	_one("a knockout", _hit("A", "cross", "punch", "head", 5), [{"t": "hurt", "w": "B", "n": 5, "zone": "head", "hp": 0, "why": "hit"}, {"t": "over", "w": "A", "how": "ko"}], _st(), {"kind": "count", "k": 1, "stop": "KO"}, 1)
	ok(B.beat(_hit("A", "cross", "punch", "head", 5), [{"t": "play", "w": "A", "id": "jab"}, {"t": "down", "w": "B"}], _st()).size() == 1, "a later punch's knockdown is not this one's")
	_one("the man down, in guard", {"t": "ground", "w": "A", "place": "guard", "why": "knockdown"}, [], _st(), {"kind": "takedown", "from": "KNOCKDOWN", "to": "OPEN_GUARD", "ids": [], "top": 0})
	_one("the winner", {"t": "over", "w": "B", "how": "ko"}, [], _st(), {"kind": "end", "k": 1})
	_one("the bell on the ground", {"t": "bell"}, [], _st("close", "guard"), {"kind": "standup", "to": "STANDING"})
	var e := _hit("A", "jab", "punch", "head", 1)
	ok(JSON.stringify(B.beat(e, down, _st())) == JSON.stringify(B.beat(e, down, _st())), "the same event gives the same beats")


## a whole bout by the bots: the places the beats are told are the rules' own after every choice
func _bout(a: String, b: String, seed: int) -> void:
	var s: Dictionary = Fight.new_fight(Builds.fighter(a, {}, "You"), Builds.fighter(b, {}, "Blake"), seed)
	var rng: Dictionary = MDRng.make_rng(seed * 31 + 7)
	var st: Dictionary = B.fresh()
	var at := 0
	var n := 0
	var tag := "%s v %s seed %d" % [a, b, seed]
	while n < 900:
		var L: Array = s.log.slice(at)
		at = s.log.size()
		for i in L.size():
			_line(tag, L[i], L.slice(i + 1), st)
			st = B.after(st, L[i])
		if s.over != null:
			break
		ok(st.range == s.range and str(st.ground) == str(s.ground) and st.clinch == s.clinch, "%s pick %d: the beats have them at %s %s %s, the rules at %s %s %s" % [tag, n, st.range, str(st.ground), str(st.clinch), s.range, str(s.ground), str(s.clinch)])
		Fight.act(s, Bots.quick(s, rng))
		n += 1
	ok(s.over != null, tag + " ends")


func _line(tag: String, e: Dictionary, near: Array, st: Dictionary) -> void:
	var got: Array = B.beat(e, near, st)
	var next: Dictionary = B.after(st, e)
	if e.t == "hit":
		ok(not got.is_empty() and str(got[0].kind) in ["punch", "kick", "ground"], "%s: a hit moves a body (%s)" % [tag, str(e.card)])
	if e.t in ["ground", "stand"]:
		ok(got.size() == 1, "%s: %s %s gives one beat" % [tag, e.t, str(e.why)])
	for x in got:
		kinds[x.kind] = int(kinds.get(x.kind, 0)) + 1
		ok(KINDS.has(str(x.kind)), "%s: beat kind %s" % [tag, x.kind])
		ok(str(x.result) in ["lands", "blocked", "misses"], "%s: result %s" % [tag, x.result])
		if x.kind == "punch":
			ok(PUNCHES.has(str(x.move)) and st.ground == null, "%s: a %s on the feet" % [tag, x.move])
		if x.kind == "kick":
			ok(MDTakes.TAKES.has(str(x.move)) and st.ground == null, "%s: a %s on the feet" % [tag, x.move])
		if x.has("to") and e.t in ["ground", "stand"]:
			var want: String = "STANDING" if next.ground == null else str(B.POS[next.ground.place])
			ok(x.to == want, "%s: %s goes to %s, the rules say %s" % [tag, str(e.why), x.to, want])
			ok(next.ground == null or int(x.top) == (0 if next.ground.top == "A" else 1), "%s: %s has the right man on top" % [tag, str(e.why)])
		if x.kind in ["takedown", "ground", "standup"]:
			for id in x.ids:
				played[int(id)] = true
			var turned: bool = st.ground != null and next.ground != null and st.ground.top != next.ground.top
			ok(not (x.ids as Array).is_empty() or str(x.gap) != "" or (x.from == x.to and not turned), "%s: a place change with no sequence is listed (%s)" % [tag, str(e.get("why"))])


func _seen() -> void:
	for id in [2016, 1038, 1293, 976, 735, 1359, 940]:
		ok(played.has(id), "the bouts play sequence %d" % id)
	for k in ["punch", "kick", "takedown", "ground", "standup", "step", "clinch", "end"]:
		ok(kinds.has(k), "the bouts have a %s" % k)
