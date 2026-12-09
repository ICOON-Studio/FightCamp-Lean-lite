extends RefCounted
## MMAPORT4 (S607): THE GAUNTLET's run rules - port of proto/mmaduel/engine/run/run.mjs (DECKPICK1) line for line. A RUN of 8 bouts
## for one fighter: after each bout a reward stop - pick 1 of 3 cards (1 of 2 after a loss, one answering what beat you) or skip
## for money; every pityEvery-th offer shows a rare; paid removal at a rising price; deck size deckMin..deckMax. Every number is in
## assets/data/mmaduel_run_rules.json (a byte copy of run_rules.json); each bout is the engine's own bout (MDRules) with the run deck
## and the ladder's boosters on him - the run adds no rule. Pure: no nodes. Parity: tests/mmaduel_run_match_test.gd.
##   content = MDContent.load_content(tune, ...)  (C: cards, basics, fighters, decks)   RR = MDRun.load_rules()
##   var run = MDRun.new_run(C, RR, fid, seed); var st = MDRun.new_bout(tune, C, run, MDRun.opponent(run, RR)) ... record_bout ...

const MDRules := preload("res://scripts/rules/mmaduel/MDRules.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")
const RULES_FILE := "res://assets/data/mmaduel_run_rules.json"
const FIGHTERS := ["fighter_pressure_boxer", "fighter_kickboxer", "fighter_chain_wrestler", "fighter_bjj_technician"]


static func load_rules(path: String = RULES_FILE) -> Dictionary:
	var txt: String = FileAccess.get_file_as_string(path)
	var v = JSON.parse_string(txt) if not txt.is_empty() else null
	return MDContent.norm(v) if typeof(v) == TYPE_DICTIONARY else {"error": "cannot read " + path}


static func mirror(p: String) -> String:
	if p.ends_with("_TOP"):
		return p.substr(0, p.length() - 4) + "_BOTTOM"
	if p.ends_with("_BOTTOM"):
		return p.substr(0, p.length() - 7) + "_TOP"
	if p == "KNOCKED_DOWN":
		return "OVER_DOWNED"
	if p == "OVER_DOWNED":
		return "KNOCKED_DOWN"
	return p


## a card's destinations as [from or null, to] pairs
static func dests(c: Dictionary) -> Array:
	var out: Array = []
	for d in [c.get("destination_position_on_success"), c.get("destination_position_on_failure")]:
		if d == null or (typeof(d) == TYPE_STRING and (d == "" or d == "no_change")):
			continue
		if typeof(d) == TYPE_DICTIONARY:
			for from in d:
				out.append([str(from), str(d[from])])
		else:
			out.append([null, str(d)])
	return out


static func art_of(C: Dictionary, fid: String) -> String:
	return str(C.fighters[fid].get("art", ""))


static func opponents_of(fid: String) -> Array:
	return FIGHTERS.filter(func(f): return f != fid)


## the positions (fighter-relative) he can ever stand in, from his cards + the basics and what his opponents' cards can do to him
static func reach(C: Dictionary, ids: Array, opp_ids: Array = []) -> Dictionary:
	var R: Dictionary = {"STANDING": true, "CLINCH": true, "KNOCKED_DOWN": true, "OVER_DOWNED": true}
	var mine: Array = []
	for id in ids + C.basics:
		mine.append(C.cards[id])
	var his: Array = []
	for id in opp_ids + C.basics:
		his.append(C.cards[id])
	var grew: bool = true
	while grew:
		grew = false
		for c in mine:
			for ft in dests(c):
				if (R.has(ft[0]) if ft[0] != null else _any_in(c.source_positions, R, false)) and not R.has(ft[1]):
					R[ft[1]] = true
					grew = true
		for c in his:
			for ft in dests(c):
				var to: String = mirror(ft[1])
				if (R.has(mirror(ft[0])) if ft[0] != null else _any_in(c.source_positions, R, true)) and not R.has(to):
					R[to] = true
					grew = true
	return R


static func _any_in(list: Array, R: Dictionary, mirrored: bool) -> bool:
	for p in list:
		if R.has(mirror(str(p)) if mirrored else str(p)):
			return true
	return false


static func opp_pool(C: Dictionary, fid: String) -> Array:
	var out: Array = []
	for f in opponents_of(fid):
		out += C.decks[f]
	return out


## a card is playable for this fighter when one of its source positions is reachable with his deck + the card itself
static func playable(C: Dictionary, fid: String, deck: Array, id: String) -> bool:
	var R: Dictionary = reach(C, deck + [id], opp_pool(C, fid))
	return _any_in(C.cards[id].source_positions, R, false)


## the cards his style can be offered: the art's library + cards carrying this art; never a basic, never another art's
static func library(C: Dictionary, RR: Dictionary, fid: String) -> Array:
	var art: String = art_of(C, fid)
	var lib: Dictionary = RR.library
	var seq: Array = []
	for id in (lib.get("shared", []) as Array) + (lib.get(art, []) as Array):
		if not seq.has(id):
			seq.append(id)
	for id in C.cards:
		if str(C.cards[id].get("art", "")) == art and not seq.has(id):
			seq.append(id)
	var no: Dictionary = RR.get("notOffered", {})
	var out: Array = []
	for id in seq:
		if not C.cards.has(id) or C.cards[id].get("basic", false) or no.has(id):
			continue
		var a = C.cards[id].get("art")
		if a == null or str(a) == "" or str(a) == art:
			out.append(id)
	return out


static func count(deck: Array) -> Dictionary:
	var o: Dictionary = {}
	for id in deck:
		o[id] = int(o.get(id, 0)) + 1
	return o


## what can be offered now: the library, minus cards at the copy cap, minus cards he could never play
static func offerable(C: Dictionary, RR: Dictionary, run: Dictionary) -> Array:
	var n: Dictionary = count(run.deck)
	return library(C, RR, run.fid).filter(func(id): return int(n.get(id, 0)) < int(RR.rules.copiesMax) and playable(C, run.fid, run.deck, id))


static func new_run(C: Dictionary, RR: Dictionary, fid: String, seed: int) -> Dictionary:
	var starter: Dictionary = RR.get("starter", {})
	var deck: Array = (starter[fid] if starter.has(fid) else C.decks[fid]).duplicate()
	return {"fid": fid, "seed": seed & MDRng.M32, "deck": deck, "cash": int(RR.rules.startCash), "removes": 0, "bout": 0, "offers": 0,
		"wins": 0, "results": [], "picks": [], "removed": [], "added": []}


## bout i (0-based) of the ladder: who, which fighter, the shown boosters
static func opponent(run: Dictionary, RR: Dictionary, i: int = -1) -> Dictionary:
	if i < 0:
		i = run.bout
	var L: Dictionary = RR.ladder[i % RR.ladder.size()]
	var b: Dictionary = {"health": 0, "breath": 0, "reads": 0}
	for k in L.get("boosters", {}):
		b[k] = L.boosters[k]
	return {"name": L.name, "fid": opponents_of(run.fid)[int(L.slot) % 3], "boosters": b, "index": i,
		"nickname": str(L.get("nickname", "")), "country": str(L.get("country", "")), "intro": str(L.get("intro", ""))}   # S610: shown on the tale of the tape only


static func apply_boosters(st: Dictionary, side: int, b: Dictionary) -> void:
	var f: Dictionary = st.f[side]
	var R: Dictionary = st.rules
	if int(b.get("health", 0)):
		var h: int = int(b.health)
		f.head += h
		f.body += h
		f.legs += h
		f.legsMax += h
	if int(b.get("breath", 0)):
		f.sta = mini(int(R.maxSta), f.sta + int(b.breath))
	if int(b.get("reads", 0)):
		f.reads = mini(int(R.readsMax), f.reads + int(b.reads))


static func bout_seed(run: Dictionary, i: int = -1) -> int:
	return MDRng.hash_seed([run.seed, "bout", run.bout if i < 0 else i])


## one bout of the run, waiting for its first question (MDRules.new_bout with the run deck in his seat and the opponent's
## boosters put on before the first turn - run.mjs runBout / the page's GDuel). on_log: the screen's per-event hook.
static func new_bout(tune: Dictionary, run: Dictionary, opp: Dictionary, seed: int = -1, on_log = null) -> Dictionary:
	var content: Dictionary = MDContent.load_content(tune, str(tune.get("_content", MDContent.CONTENT_FILE)), str(tune.get("_decks", "v12")))
	if content.has("error"):
		return content
	var st: Dictionary = S.create_match(content, {"fighter": run.fid, "cards": run.deck.duplicate()}, opp.fid, bout_seed(run) if seed < 0 else seed)
	apply_boosters(st, 1, opp.boosters)
	if on_log != null:
		st.on_log = on_log
	st.m = {"stage": "start", "who": -1, "k": 0, "opts": []}
	MDRules.step(st)
	return st


## what beat him: the attack family that did the most damage to fighter me (SLOT says which card, DMG how much)
static func beat_by(st: Dictionary, me: int):
	var log: Array = MDRules.log(st)
	if log.is_empty():
		return null
	var by: Dictionary = {}
	var cur = null
	for e in log:
		if e.t == "SLOT":
			cur = e.card if int(e.p) == 1 - me else null
		if e.t == "DMG" and int(e.p) == 1 - me and int(e.d) > 0 and cur != null:
			var af = st.C[cur].get("attack_family")
			var fam = af.get(e.get("z")) if typeof(af) == TYPE_DICTIONARY else af
			if fam != null and str(fam) != "":
				by[fam] = int(by.get(fam, 0)) + int(e.d)
	var top = null
	var best: int = -1
	for k in by:   # the first family with the most (a stable sort keeps the first of equals)
		if by[k] > best:
			best = by[k]
			top = k
	return top


static func record_bout(run: Dictionary, RR: Dictionary, won: bool, extra: Dictionary = {}) -> void:
	var r: Dictionary = {"i": run.bout, "won": won}
	r.merge(extra, true)
	run.results.append(r)
	if won:
		run.wins += 1
	run.cash += int(RR.rules.purseWin) if won else int(RR.rules.purseLoss)
	run.bout += 1


## the offer at this stop, reproducible from the run seed and the offer number. ctx: {lost, beatBy}
static func make_offer(C: Dictionary, RR: Dictionary, run: Dictionary, ctx: Dictionary = {}) -> Dictionary:
	var K: Dictionary = RR.rules
	var rng: Dictionary = MDRng.make_rng(MDRng.hash_seed([run.seed, "offer", run.offers]))
	var no: int = run.offers + 1
	var lost: bool = bool(ctx.get("lost", false))
	var size: int = int(K.lossOfferSize) if lost else int(K.offerSize)
	var pool: Array = offerable(C, RR, run)
	var pity: bool = int(K.pityEvery) > 0 and no % int(K.pityEvery) == 0
	var out: Array = []
	var own: Dictionary = {}
	for id in RR.library.get(art_of(C, run.fid), []):
		own[id] = true
	for id in C.cards:
		if C.cards[id].get("art") != null and str(C.cards[id].art) != "":
			own[id] = true
	var answer = null
	var beat = ctx.get("beatBy")
	if lost and K.lossAnswer and beat != null:
		var fits: Array = _left(pool, out).filter(func(id): return C.cards[id].kind == "REACTION" and (C.cards[id].get("response_tags", []) as Array).has(beat))
		if not fits.is_empty():
			answer = fits[MDRng.int_of(rng, fits.size())]
			out.append(answer)
	if pity and out.size() < size:
		var rares: Array = _left(pool, out).filter(func(id): return C.cards[id].get("rarity") == "RARE")
		var has_rare: bool = out.any(func(id): return C.cards[id].get("rarity") == "RARE")
		if not rares.is_empty() and not has_rare:
			out.append(rares[MDRng.int_of(rng, rares.size())])
	while out.size() < size and not _left(pool, out).is_empty():
		out.append(_draw(C, K, own, rng, _left(pool, out)))
	run.offers = no
	return {"no": no, "cards": out, "pity": pity, "answer": answer, "beatBy": beat, "lost": lost, "skip": int(K.skipCash),
		"full": run.deck.size() >= int(K.deckMax), "removed": 0, "done": false}


static func _left(pool: Array, out: Array) -> Array:
	return pool.filter(func(id): return not out.has(id))


static func _draw(C: Dictionary, K: Dictionary, own: Dictionary, rng: Dictionary, list: Array) -> String:
	var w: Array = []
	var tot: float = 0.0
	var sw: float = float(K.get("styleWeight", 1)) if K.get("styleWeight", 0) else 1.0
	for id in list:
		var rw: Dictionary = K.rarityWeights
		var x: float = float(rw.get(C.cards[id].get("rarity"), 1)) * (sw if own.has(id) else 1.0)
		w.append(x)
		tot += x
	var r: float = MDRng.float_of(rng) * tot
	for i in list.size():
		r -= w[i]
		if r < 0:
			return list[i]
	return list[-1]


## take a card (id) or skip (null). Returns an error or "".
static func take_offer(C: Dictionary, RR: Dictionary, run: Dictionary, offer: Dictionary, id) -> String:
	if offer.get("done", false):
		return "this offer is closed"
	if id == null:
		run.cash += int(RR.rules.skipCash)
		offer.done = true
		run.picks.append({"no": offer.no, "cards": offer.cards, "took": null})
		return ""
	if not offer.cards.has(id):
		return str(id) + " was not offered"
	if run.deck.size() >= int(RR.rules.deckMax):
		return "the deck is full (%d): remove a card or skip" % int(RR.rules.deckMax)
	run.deck.append(id)
	run.added.append(id)
	offer.done = true
	run.picks.append({"no": offer.no, "cards": offer.cards, "took": id})
	return ""


static func remove_price(RR: Dictionary, run: Dictionary) -> int:
	return int(RR.rules.removeBase) + int(RR.rules.removeStep) * int(run.removes)


static func can_remove(RR: Dictionary, run: Dictionary, offer = null) -> String:
	if run.deck.size() <= int(RR.rules.deckMin):
		return "the deck is at its minimum (%d)" % int(RR.rules.deckMin)
	if run.cash < remove_price(RR, run):
		return "not enough money ($%d)" % remove_price(RR, run)
	if offer != null and int(offer.removed) >= int(RR.rules.removesPerStop):
		return "one removal a stop"
	return ""


static func remove_card(RR: Dictionary, run: Dictionary, id: String, offer = null) -> String:
	var why: String = can_remove(RR, run, offer)
	if why != "":
		return why
	var i: int = run.deck.rfind(id)
	if i < 0:
		return id + " is not in the deck"
	run.cash -= remove_price(RR, run)
	run.removes += 1
	run.deck.remove_at(i)
	run.removed.append(id)
	if offer != null:
		offer.removed += 1
	return ""
