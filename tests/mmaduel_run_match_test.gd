extends SceneTree
## MMAPORT4 (S607): THE GAUNTLET's run rules in GDScript (scripts/rules/mmaduel/MDRun.gd) give EXACTLY what the JS run.mjs gives, on
## DECKPICK1's check_run cases and whole runs played by bots. Fixture: tests/fixtures/mmaduel/run_v14.json (made by
## tests/fixtures/mmaduel/dump_run.mjs from proto/mmaduel/engine/run/run.mjs, content = rules v14 + the owner's rulings, the page's
## LIVE set): the library / offerable / playable lists, 960 offers on growing decks, 240 loss offers (with the answer card), the removal
## prices, the deck bounds, the boosters, the ladder, and 8 runs x 8 bouts (LOOKAHEAD both seats, GREEDY / THIN / RANDOM pickers) with
## every bout's full event log, the offer, the cut, the pick and the money after each stop.
## Godot --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/mmaduel_run_match_test.gd

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const MDBot := preload("res://scripts/rules/mmaduel/MDBot.gd")
const MDRun := preload("res://scripts/rules/mmaduel/MDRun.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const Match := preload("res://tests/mmaduel_bots_match_test.gd")
const FX := "res://tests/fixtures/mmaduel/run_v14.json"
const MAX_PRINT := 25

var failures := 0
var checks := 0
var bouts := 0
var lines := 0


func _initialize() -> void:
	var t0: int = Time.get_ticks_msec()
	var fx: Dictionary = Match.load_json(FX)
	var RR: Dictionary = MDRun.load_rules()
	var tune: Dictionary = MDContent.load_ruleset("v14")
	if fx.is_empty() or RR.has("error") or tune.has("error"):
		_fail("cannot load: fixture %s, run rules %s, tune %s" % [not fx.is_empty(), not RR.has("error"), not tune.has("error")])
		_end(t0)
		return
	var C: Dictionary = MDContent.load_content(tune, str(tune.get("_content", MDContent.CONTENT_FILE)), str(tune.get("_decks", "v12")))
	if C.has("error"):
		_fail("content: " + str(C.error))
		_end(t0)
		return
	for f in MDRun.FIGHTERS:
		_eq("library " + f, MDRun.library(C, RR, f), fx.library[f])
		_eq("offerable " + f, MDRun.offerable(C, RR, MDRun.new_run(C, RR, f, 1)), fx.offerable[f])
		var lad: Array = []
		for i in int(RR.rules.bouts):
			lad.append(MDRun.opponent(MDRun.new_run(C, RR, f, 1), RR, i))
		_eq("ladder " + f, lad, fx.ladder[f])
	for p in fx.playable:
		var got: Array = []
		for id in p.ids:
			got.append(MDRun.playable(C, p.fid, p.deck, id))
		_eq("playable " + str(p.fid), got, p.ok)
	for key in ["offers", "loss"]:
		var n: int = 0
		for f in MDRun.FIGHTERS:
			for r in fx[key][f]:
				n += _offers(C, RR, f, r, key)
		print("  %s: %d offers replayed" % [key, n])
	_remove(C, RR, fx.remove)
	_bounds(C, RR, fx.bounds)
	for b in fx.boosters:
		var st: Dictionary = S.create_match(C, b.a, b.b, int(b.seed))
		_eq("boosters pre %s" % JSON.stringify(b.boosters), _hp(st), b.pre)
		MDRun.apply_boosters(st, 1, b.boosters)
		_eq("boosters post %s" % JSON.stringify(b.boosters), _hp(st), b.post)
	for r in fx.runs:
		_run(tune, C, RR, fx.worth, r)
	_end(t0)


func _end(t0: int) -> void:
	print("MMADUEL RUN MATCH: %d checks, %d bouts, %d lines, %d failures (%d ms)" % [checks, bouts, lines, failures, Time.get_ticks_msec() - t0])
	quit(1 if failures > 0 else 0)


func _fail(msg: String) -> void:
	failures += 1
	if failures <= MAX_PRINT:
		print("FAIL ", msg)


static func _js(v):   # the JS null error is our ""
	return null if typeof(v) == TYPE_STRING and v == "" else v


func _eq(tag: String, got, want) -> bool:
	checks += 1
	if not Match.same_num_tree(_js(got), want):
		_fail("%s\n  JS: %s\n  GD: %s" % [tag, JSON.stringify(want), JSON.stringify(got)])
		return false
	return true


static func _pub(o: Dictionary) -> Dictionary:
	return {"no": o.no, "cards": o.cards, "pity": o.pity, "answer": o.answer, "beatBy": o.beatBy, "lost": o.lost, "full": o.full}


static func _hp(st: Dictionary) -> Array:
	var out: Array = []
	for f in st.f:
		out.append([f.head, f.body, f.legs, f.legsMax, f.sta, f.reads])
	return out


func _offers(C: Dictionary, RR: Dictionary, f: String, r: Dictionary, key: String) -> int:
	var run: Dictionary = MDRun.new_run(C, RR, f, int(r.seed))
	var n: int = 0
	for s in r.seq:
		var o: Dictionary = MDRun.make_offer(C, RR, run, s.ctx)
		n += 1
		if not _eq("%s %s seed %d offer %d" % [key, f, r.seed, n], _pub(o), s.offer):
			return n
		var took = o.cards[0] if not o.cards.is_empty() and run.deck.size() < int(RR.rules.deckMax) else null
		_eq("%s %s took" % [key, f], took, s.took)
		_eq("%s %s take error" % [key, f], MDRun.take_offer(C, RR, run, o, took), s.err)
		_eq("%s %s deck / cash" % [key, f], [run.deck, run.cash], [s.deck, s.cash])
	return n


func _remove(C: Dictionary, RR: Dictionary, W: Dictionary) -> void:
	var run: Dictionary = MDRun.new_run(C, RR, MDRun.FIGHTERS[1], 77)
	run.cash = 10000
	run.deck = C.decks[MDRun.FIGHTERS[1]].duplicate()
	for s in W.steps:
		var o: Dictionary = MDRun.make_offer(C, RR, run, {})
		var price: int = MDRun.remove_price(RR, run)
		var id: String = run.deck[0]
		var err: String = MDRun.remove_card(RR, run, id, o)
		var cash: int = run.cash
		var err2: String = MDRun.remove_card(RR, run, run.deck[0], o)
		MDRun.take_offer(C, RR, run, o, null)
		_eq("removal step", {"price": price, "id": id, "err": _js(err), "cash": cash, "err2": _js(err2), "deck": run.deck, "after": run.cash}, s)
	var poor: Dictionary = MDRun.new_run(C, RR, MDRun.FIGHTERS[1], 78)
	poor.cash = int(RR.rules.removeBase) - 1
	_eq("removal without the money", MDRun.remove_card(RR, poor, poor.deck[0]), W.poor)
	var thin: Dictionary = MDRun.new_run(C, RR, MDRun.FIGHTERS[1], 79)
	thin.cash = 1000000
	thin.deck = thin.deck.slice(0, int(RR.rules.deckMin))
	_eq("removal at the minimum", MDRun.remove_card(RR, thin, thin.deck[0]), W.thin)
	_eq("removal of a card not held", MDRun.remove_card(RR, MDRun.new_run(C, RR, MDRun.FIGHTERS[0], 3), "armbar"), W.missing)


func _bounds(C: Dictionary, RR: Dictionary, W: Dictionary) -> void:
	var f: String = MDRun.FIGHTERS[2]
	var run: Dictionary = MDRun.new_run(C, RR, f, 5)
	while run.deck.size() < int(RR.rules.deckMax):
		var n: Dictionary = MDRun.count(run.deck)
		var add: String = "jab"
		for id in MDRun.library(C, RR, f):
			if not n.has(id):
				add = id
				break
		run.deck.append(add)
	_eq("bounds: the full deck", run.deck, W.filled)
	var o: Dictionary = MDRun.make_offer(C, RR, run, {})
	var err: String = MDRun.take_offer(C, RR, run, o, o.cards[0])
	var skip: String = MDRun.take_offer(C, RR, run, o, null)
	var closed: String = MDRun.take_offer(C, RR, run, o, null)
	var r2: Dictionary = MDRun.new_run(C, RR, f, 6)
	var o2: Dictionary = MDRun.make_offer(C, RR, r2, {})
	var not_off: String = MDRun.take_offer(C, RR, r2, o2, "basic_cover")
	var ok2: String = MDRun.take_offer(C, RR, r2, o2, o2.cards[1])
	var again: String = MDRun.take_offer(C, RR, r2, o2, o2.cards[0])
	_eq("bounds", {"offer": _pub(o), "err": _js(err), "skip": _js(skip), "closed": _js(closed), "cash": run.cash, "offer2": _pub(o2),
		"notOff": _js(not_off), "ok2": _js(ok2), "again": _js(again), "deck2": r2.deck},
		{"offer": W.offer, "err": W.err, "skip": W.skip, "closed": W.closed, "cash": W.cash, "offer2": W.offer2, "notOff": W.notOff,
		"ok2": W.ok2, "again": W.again, "deck2": W.deck2})


# ---- the DECKPICK1 pickers (run/pickers.mjs), for the bot runs only
static func _value(Wt: Dictionary, run: Dictionary, id: String) -> float:
	var w: float = float(Wt.get(run.fid, {}).get(id, 0))
	return w * pow(0.5, int(MDRun.count(run.deck).get(id, 0)))


static func _worst(Wt: Dictionary, run: Dictionary) -> Array:
	var best = null
	var bv: float = INF
	var seen: Dictionary = {}
	for id in run.deck:
		if seen.has(id):
			continue
		seen[id] = true
		var v: float = float(Wt.get(run.fid, {}).get(id, 0))
		if v < bv:
			bv = v
			best = id
	return [best, bv]


static func _best_of(Wt: Dictionary, run: Dictionary, offer: Dictionary) -> Array:
	var best: Array = [null, -1.0]
	for id in offer.cards:   # a stable sort, highest first: the first of equals
		var v: float = _value(Wt, run, id)
		if best[0] == null or v > best[1]:
			best = [id, v]
	return best


static func _pick(kind: String, Wt: Dictionary, rng: Dictionary, RR: Dictionary, run: Dictionary, offer: Dictionary):
	var full: bool = run.deck.size() >= int(RR.rules.deckMax)
	match kind:
		"RANDOM":
			return null if full or offer.cards.is_empty() else offer.cards[MDRng.int_of(rng, offer.cards.size())]
		"GREEDY":
			var b: Array = _best_of(Wt, run, offer)
			return null if full or b[1] <= 0 else b[0]
		"THIN":
			var b2: Array = _best_of(Wt, run, offer)
			return b2[0] if not full and b2[1] > _worst(Wt, run)[1] else null
	return null


static func _remove_pick(kind: String, Wt: Dictionary, RR: Dictionary, run: Dictionary, offer: Dictionary):
	if kind != "THIN":
		return null
	return _worst(Wt, run)[0] if MDRun.can_remove(RR, run, offer) == "" else null


func _run(tune: Dictionary, C: Dictionary, RR: Dictionary, Wt: Dictionary, r: Dictionary) -> void:
	var run: Dictionary = MDRun.new_run(C, RR, r.fid, int(r.seed))
	var prng: Dictionary = MDRng.make_rng(MDRng.hash_seed([r.seed, "picker", r.picker]))
	var tag0: String = "run %s %s seed %d" % [r.fid, r.picker, r.seed]
	for b in r.bouts:
		var tag: String = "%s bout %d" % [tag0, int(b.i) + 1]
		var opp: Dictionary = MDRun.opponent(run, RR)
		var bs: int = MDRun.bout_seed(run)
		if not _eq(tag + " opponent", opp, b.opp) or not _eq(tag + " seed", bs, b.seed) or not _eq(tag + " deck", run.deck, b.deck):
			return
		var st: Dictionary = MDRun.new_bout(tune, run, opp, bs)
		var bots: Array = [MDBot.new("LOOKAHEAD", MDRng.hash_seed([bs, "a"]), {}), MDBot.new("LOOKAHEAD", MDRng.hash_seed([bs, "b"]), {})]
		var guard: int = 0
		while MDRules.pending(st).what != "over" and guard < 5000:
			guard += 1
			var p: Dictionary = MDRules.pending(st)
			var ans = bots[p.who].answer(st, p)
			var err: String = ""
			match p.what:
				"commit":
					err = MDRules.commit(st, p.who, ans)
				"read":
					err = MDRules.read(st, p.who, ans)
				"react":
					err = MDRules.react(st, p.who, ans)
				"discard":
					err = MDRules.discard(st, p.who, ans)
			if err != "":
				_fail("%s: %s refused: %s" % [tag, p.what, err])
				return
		bouts += 1
		lines += b.log.size()
		var mine: Array = MDRules.log(st)
		checks += 1
		for i in b.log.size():
			if i >= mine.size() or not Match.same_num_tree(mine[i], b.log[i]):
				_fail("%s log line %d\n  JS: %s\n  GD: %s" % [tag, i, JSON.stringify(b.log[i]), JSON.stringify(mine[i]) if i < mine.size() else "none"])
				return
		if mine.size() != b.log.size():
			_fail("%s: GDScript %d lines, JS %d" % [tag, mine.size(), b.log.size()])
			return
		var won: bool = int(st.over.winner) == 0
		var beat = null if won else MDRun.beat_by(st, 0)
		_eq(tag + " beatBy", beat, b.beatBy)
		MDRun.record_bout(run, RR, won, {"opp": opp.fid, "name": opp.name, "method": st.over.method, "deck": run.deck.size()})
		if b.has("offer"):
			var offer: Dictionary = MDRun.make_offer(C, RR, run, {"lost": not won, "beatBy": beat})
			_eq(tag + " offer", _pub(offer), b.offer)
			var rm = _remove_pick(r.picker, Wt, RR, run, offer)
			var removed = null
			if rm != null and MDRun.remove_card(RR, run, rm, offer) == "":
				removed = rm
			var id = _pick(r.picker, Wt, prng, RR, run, offer)
			var e2: String = MDRun.take_offer(C, RR, run, offer, id)
			_eq(tag + " stop", {"removed": removed, "took": id, "cash": run.cash, "err": _js(e2)}, {"removed": b.removed, "took": b.took, "cash": b.cash, "err": null})
	_eq(tag0 + " end", {"results": run.results, "picks": run.picks, "deck": run.deck, "cash": run.cash, "wins": run.wins, "removes": run.removes,
		"added": run.added, "removed": run.removed}, r.end)
