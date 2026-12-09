extends RefCounted
## MMAPORT4 (S607): THE GAUNTLET in the game (web/gauntlet.mjs, DECKPICK1): one fighter, 8 bouts against the ladder, a reward scene
## after each bout (pick 1 of 3 cards as real card faces, or skip for money; pay to cut a card), the deck view that shows what changed
## (NEW marked, was -> now in plain words), the run's end. Every rule is MDRun (run.mjs line for line, tests/mmaduel_run_match_test.gd);
## each bout is the screen's own bout with the run deck and the ladder's boosters on him (MDRun.new_bout). S544: a decision is a scene
## with cards; S545: the page you land on says what changed; S597: no glow, our own hover panel; one 1920x1080 screen.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const R := preload("res://scripts/rules/mmaduel/MDRun.gd")
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")   # FIVEFIX1
const BOARD := preload("res://scripts/ui/mmaduel/PCBoard.gd")
const SCREENS := preload("res://scripts/ui/mmaduel/PCScreens.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const GOLD := Color("#f2c14e")

var u = null
var RR: Dictionary = {}
var fid := ""
var seed := 0
var run: Dictionary = {}
var offer: Dictionary = {}
var scene := "pick"
var changed = null
var removing := false
var last: Dictionary = {}
var msg := ""
var ov: Control = null
var rules := ""   ## REVIEWFIX2 8: the rule set picked for this run ("" = LIVE, TX.RULES_DEFAULT)


func open(host, f: String) -> void:
	u = host
	RR = R.load_rules()
	fid = f if R.FIGHTERS.has(f) else R.FIGHTERS[0]
	seed = randi() & 0x7fffffff
	rules = ""   # REVIEWFIX2 8: a run plays LIVE unless picked on its pick screen
	scene = "pick"
	run = {}
	draw()


func C() -> Dictionary:
	return u.C


static func money(n) -> String:
	return "$" + str(n)


func short(f: String) -> String:
	return str(TX.STYLE.get(f, {}).get("short", ""))


func run_rules() -> String:
	return rules if rules != "" else TX.RULES_DEFAULT


func start_run() -> void:
	if u.rules_key != run_rules():   # REVIEWFIX2 8 (REVIEW609: the Gauntlet took the rules last tried, its tape said TEST 2.0)
		u.set_rules(run_rules())
	run = R.new_run(C(), RR, fid, seed)
	offer = {}
	changed = null
	removing = false
	next_bout()


func next_bout() -> void:
	scene = "bout"
	offer = {}
	changed = null
	removing = false
	_free()
	u.start_gauntlet_bout(run, R.opponent(run, RR), R.bout_seed(run))


## the bout is over (the screen's show_end): purse, then the reward scene - or the run's end
func bout_over(st: Dictionary) -> void:
	var opp: Dictionary = R.opponent(run, RR)
	var won: bool = int(st.over.winner) == 0
	var why = F5.why_of(st, 0)   # FIVEFIX1 item 2: the loss card's line; the pick leans to the answer it names
	var beat = null if won else (why.fam if why != null and why.fam != null else R.beat_by(st, 0))
	R.record_bout(run, RR, won, {"name": opp.name, "fid": opp.fid, "method": st.over.method, "round": st.over.get("round", st.round)})
	last = {"won": won, "draw": int(st.over.winner) < 0, "opp": opp, "method": str(st.over.method), "why": why.text if why != null else ""}
	if run.bout >= int(RR.rules.bouts):
		scene = "end"
	else:
		offer = R.make_offer(C(), RR, run, {"lost": not won, "beatBy": beat})
		scene = "reward"
	changed = null
	draw()


func take(id) -> void:
	var before := {"n": run.deck.size(), "cash": run.cash}
	var err: String = R.take_offer(C(), RR, run, offer, id)
	if err != "":
		msg = err
		draw()
		return
	changed = {"kind": "add" if id != null else "skip", "id": id, "before": before, "after": {"n": run.deck.size(), "cash": run.cash}, "prev": null}
	scene = "deck"
	removing = false
	msg = ""
	draw()


func cut(id: String) -> void:
	var before := {"n": run.deck.size(), "cash": run.cash}
	var price: int = R.remove_price(RR, run)
	var err: String = R.remove_card(RR, run, id, offer if not offer.is_empty() else null)
	if err != "":
		msg = err
		draw()
		return
	changed = {"kind": "cut", "id": id, "price": price, "before": before, "after": {"n": run.deck.size(), "cash": run.cash}, "prev": changed}
	removing = false
	msg = ""
	scene = "deck"
	draw()


func act(k: String, v: String = "") -> void:
	match k:
		"fighter":
			fid = v
			draw()
		"grules":   # REVIEWFIX2 8
			rules = "" if v == TX.RULES_DEFAULT else v
			draw()
		"start":
			start_run()
		"single":
			_free()
			u.gaunt = null
			u.show_pick()
		"take":
			take(v)
		"skip":
			take(null)
		"deck":
			scene = "deck"
			removing = false
			draw()
		"back":
			scene = "reward"
			removing = false
			draw()
		"cutmode":
			scene = "deck"
			removing = not removing
			draw()
		"cut":
			if removing:
				cut(v)
		"fight":
			next_bout()
		"again":
			open(u, fid)
		"menu":
			_free()
			u.gaunt = null
			u.to_menu()


func _free() -> void:
	if ov != null and is_instance_valid(ov):
		ov.queue_free()
	ov = null
	u.gaunt_ov = null


func draw() -> void:
	_free()
	if u.end_ov != null and is_instance_valid(u.end_ov):
		u.end_ov.queue_free()
		u.end_ov = null
	if u.pick_ov != null and is_instance_valid(u.pick_ov):
		u.pick_ov.queue_free()
		u.pick_ov = null
	for c in u.showl.get_children():   # a show sheet cut short (the tape of a bout that ended) never stays behind a Gauntlet screen
		c.queue_free()
	ov = SCREENS.overlay(u, 1.0)   # solid, as the page's gauntlet screens: the bout behind does not show through
	ov.name = "Gauntlet_" + scene
	u.gaunt_ov = ov
	match scene:
		"pick":
			_pick()
		"reward":
			_reward()
		"deck":
			_deck()
		"end":
			_end()
	K.btn(ov, "MENU", Rect2(22, 1022, 120, 44), "ghost", act.bind("menu", ""), 26).name = "ToMenu"
	u._raise()


func _btn(text: String, r: Rect2, kind: String, k: String, v: String = "", px: int = 30) -> Button:
	var b := K.btn(ov, text, r, kind, act.bind(k, v), px)
	b.name = k + ("_" + v if v != "" else "")
	return b


func _opp_chip(parent: Control, o: Dictionary, pos: Vector2, w: float) -> void:
	var c := K.box(parent, Rect2(pos, Vector2(w, 46)), Color("#101828"), Color("#2a3a55"), [1, 1, 1, 1])
	c.mouse_filter = Control.MOUSE_FILTER_PASS
	K.lab(c, str(int(o.index) + 1), Vector2(8, 0), Vector2(30, 46), "b", 30, GOLD, 1)
	K.lab(c, str(o.name).to_upper(), Vector2(44, 0), Vector2(w * 0.42, 46), "b", 26, K.TXT, 0)
	K.lab(c, short(o.fid), Vector2(44 + w * 0.42, 0), Vector2(120, 46), "b", 20, K.MUT, 0)
	var b: Dictionary = o.boosters
	var bits: Array = []
	if int(b.health):
		bits.append(K.cl("+" + str(b.health) + " HEALTH ", K.DMG))
	if int(b.breath):
		bits.append(K.cl("+" + str(b.breath) + " BREATH ", K.STA))
	if int(b.reads):
		bits.append(K.cl("+" + str(b.reads) + " READ", GOLD))
	var rt := K.rt(c, "[right]" + ("".join(bits) if not bits.is_empty() else K.cl("NO EXTRAS", K.MUT)) + "[/right]", Rect2(w * 0.42 + 160, 12, w - (w * 0.42 + 170), 26), 16, K.TXT, 2, false)
	rt.add_theme_font_override("normal_font", K.font("b"))
	K.tip(c, {"title": "HIS EXTRAS", "rows": [["health", "+" + str(b.health) + " head, body, legs"], ["breath", "+" + str(b.breath) + " at the start"], ["Reads", "+" + str(b.reads) + " at the start"]], "foot": T4.G.tipHis})


func _pick() -> void:
	K.lab(ov, T4.G.title, Vector2(0, 40), Vector2(1920, 110), "b", 110, Color.WHITE, 1)
	K.lab(ov, T4.G.line, Vector2(0, 150), Vector2(1920, 30), "r", 22, K.MUT, 1)
	for i in R.FIGHTERS.size():
		var f: String = R.FIGHTERS[i]
		var stl: Dictionary = TX.STYLE.get(f, {})
		var sel: bool = f == fid
		var x: float = 160.0 + i * 410.0
		var card := K.box(ov, Rect2(x, 210, 380, 330), Color("#101828"), GOLD if sel else Color("#2a3a55"), [3, 3, 3, 3] if sel else [1, 1, 1, 1])
		var p := TextureRect.new()
		p.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		p.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
		p.texture = Pics.tex("res://assets/decks/" + str(stl.get("paint", "boxing")) + ".webp")
		p.position = Vector2(4, 4)
		p.size = Vector2(372, 200)
		p.mouse_filter = Control.MOUSE_FILTER_IGNORE
		card.add_child(p)
		K.lab(card, str(C().fighters[f].name).to_upper(), Vector2(12, 210), Vector2(356, 40), "b", 36, Color.WHITE, 0)
		K.lab(card, str(stl.get("line", "")), Vector2(12, 250), Vector2(356, 24), "r", 15, K.MUT, 0)
		K.lab(card, str((RR.starter.get(f, []) as Array).size()) + " CARDS TO START", Vector2(12, 286), Vector2(356, 28), "b", 22, GOLD, 0)
		K.clickable(card, act.bind("fighter", f))
		card.name = "fighter_" + f
	_rules_row(Vector2(160, 552))
	K.lab(ov, "THE LADDER - " + short(fid), Vector2(160, 598), Vector2(1600, 36), "b", 30, GOLD, 0)
	var r0: Dictionary = R.new_run(C(), RR, fid, seed)
	for i in RR.ladder.size():
		_opp_chip(ov, R.opponent(r0, RR, i), Vector2(160 + (i % 2) * 810, 640 + (i / 2) * 54), 790)


## REVIEWFIX2 8: which rules this run plays, said and pickable on its pick screen (LIVE and TEST sets; OLD ones are for single bouts)
func _rules_row(pos: Vector2) -> void:
	K.lab(ov, "RULES FOR THIS RUN", pos, Vector2(250, 36), "b", 24, K.TXT, 0).name = "RunRules"
	var x: float = pos.x + 260.0
	var line: String = "The Gauntlet plays the LIVE rules unless you pick another set here."
	for r in TX.RULESETS:
		if str(r.name) == "OLD":
			continue
		var on: bool = r.v == run_rules()
		var b := _btn(str(r.name) + " " + str(r.get("label", str(r.v).replace("v1", "1."))), Rect2(x, pos.y, 130, 36), "go" if on else "ghost small", "grules", str(r.v), 20)
		K.tip(b, u.tip_for("rv:" + str(r.v)))
		x += 140.0
		if on and r.v != TX.RULES_DEFAULT:
			line = "This run plays " + str(r.name) + " " + str(r.get("label", "")) + ": " + str(r.line)
	var rl := K.lab(ov, line, Vector2(x + 10, pos.y - 4), Vector2(1760 - x, 44), "r", 15, K.MUT, 0)
	rl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rl.name = "RunRulesLine"
	_btn("SINGLE BOUT", Rect2(560, 880, 360, 70), "ghost", "single", "", 34)
	_btn("START THE GAUNTLET", Rect2(940, 872, 440, 86), "go", "start", "", 44)


func _head() -> void:
	var res: String = "DRAW" if last.draw else ("YOU WON" if last.won else "HE WON")
	K.lab(ov, res, Vector2(60, 24), Vector2(560, 100), "b", 96, K.YOU_T if last.won else K.HIM_T, 0)
	K.lab(ov, "BOUT " + str(run.bout) + " OF " + str(RR.rules.bouts) + " · " + str(last.opp.name).to_upper() + " (" + short(last.opp.fid) + ") · " + str(last.method).replace("_", " "), Vector2(60, 122), Vector2(1100, 30), "b", 26, K.MUT, 0)
	K.lab(ov, "PURSE +" + money(int(RR.rules.purseWin) if last.won else int(RR.rules.purseLoss)), Vector2(1380, 30), Vector2(300, 30), "b", 26, K.STA, 2)
	K.lab(ov, money(run.cash), Vector2(1380, 60), Vector2(300, 60), "b", 56, GOLD, 2)
	var x: float = 1700.0
	for r in run.results:
		K.box(ov, Rect2(x, 52, 22, 30), K.STA if r.won else K.DMG)
		K.lab(ov, "W" if r.won else "L", Vector2(x, 52), Vector2(22, 30), "b", 22, Color("#0b1018"), 1)
		x += 26.0
	if str(last.get("why", "")) != "":   # FIVEFIX1 item 2: the line from the fight's own log
		K.box(ov, Rect2(60, 156, 1800, 34), Color("#121b2c"))
		K.box(ov, Rect2(60, 156, 4, 34), K.YOU if last.won else K.HIM)
		K.rt(ov, str(last.why), Rect2(74, 160, 1780, 30), 19, K.TXT, 0, false).name = "Why"


func _card_line(c: Dictionary) -> String:
	if c.kind == "STRIKE":
		var dm: int = maxi(0, int(c.dmg) + preload("res://scripts/rules/mmaduel/MDState.gd").pmod(C().fighters[run.fid if not run.is_empty() else fid].stats.power))
		var zs: Array = (c.get("zones", []) as Array).map(func(z): return str(TX.ZONE.get(z, z)))
		return K.cl(str(dm), K.DMG) + " dmg · " + " / ".join(zs) + ((" · +" + str(c.hit_bonus) + " hit") if int(c.get("hit_bonus", 0)) else "")
	if c.kind == "REACTION":
		var fams: Array = []
		for t in c.get("response_tags", []):
			var nm: String = str(TX.FAM.get(t, t))
			if not fams.has(nm):
				fams.append(nm)
		return "stops " + ", ".join(fams.slice(0, 3))
	return ""


func _reward() -> void:
	_head()
	var n: Dictionary = R.count(run.deck)
	var note: String = (T4.G.full + str(RR.rules.deckMax) + T4.G.fullEnd) if offer.full else ((T4.G.lossA + (T4.G.lossAns if offer.answer != null else T4.G.lossSkip)) if offer.lost else (T4.G.pity if offer.pity else T4.G.one))
	K.rt(ov, K.bb("PICK ONE CARD", 44, Color.WHITE) + "  " + K.cl(note, K.MUT, 20), Rect2(60, 192, 1800, 56), 20, K.TXT, 0, false)
	var x: float = (1920.0 - (offer.cards.size() * 420.0 + 220.0)) / 2.0   # the offer row centred, as the page's
	for id in offer.cards:
		var c: Dictionary = C().cards[id]
		var host := Control.new()
		host.position = Vector2(x, 250)
		host.size = Vector2(380, 560)
		host.name = "offer_" + str(id)
		ov.add_child(host)
		var tags: Array = []
		if c.get("rarity") == "RARE":
			tags.append(["RARE", GOLD])
		elif c.get("rarity") == "UNCOMMON":
			tags.append(["UNCOMMON", Color("#9fc1ff")])
		if id == offer.answer:
			tags.append(["ANSWERS HIS " + str(TX.FAM.get(offer.beatBy, offer.beatBy)).to_upper(), K.STA])
		if n.has(id):
			tags.append(["YOU HAVE " + str(n[id]), K.MUT])
		var tx: float = 0.0
		for t in tags:
			var tw: float = 20.0 + str(t[0]).length() * 11.0
			K.box(host, Rect2(tx, 0, tw, 28), Color(0, 0, 0, 0), t[1], [2, 2, 2, 2])
			K.lab(host, t[0], Vector2(tx, 0), Vector2(tw, 28), "b", 20, t[1], 1)
			tx += tw + 6.0
		var fc := K.box(host, Rect2(0, 36, 380, 184), Color("#172033"), Color("#3a4a66"), [2, 2, 2, 2])
		fc.scale = Vector2.ONE
		BOARD.face(fc, c, 380, _card_line(c), null)
		K.rt(host, W.does(c), Rect2(0, 228, 380, 92), 17, K.TXT, 0, true).name = "does"   # REVIEWFIX2 9: four lines, the TAKE button under them (was over the third)
		var b := K.btn(host, "TAKE", Rect2(90, 328, 200, 60), "go", act.bind("take", str(id)), 36)
		b.name = "take_" + str(id)
		K.tip(fc, u.tip_for("card:" + str(id) + ":you:-1"))
		x += 420.0
	var sk := K.box(ov, Rect2(x, 286, 220, 184), Color("#101828"), Color("#3a4a66"), [2, 2, 2, 2])
	sk.name = "skip"
	K.lab(sk, "SKIP", Vector2(0, 40), Vector2(220, 60), "b", 56, Color.WHITE, 1)
	K.lab(sk, "+" + money(RR.rules.skipCash), Vector2(0, 100), Vector2(220, 40), "b", 34, K.STA, 1)
	K.clickable(sk, act.bind("skip", ""))
	K.tip(sk, {"title": "SKIP", "rows": [["money", "+" + money(RR.rules.skipCash)]], "foot": T4.G.tipSkip})
	if msg != "":
		K.lab(ov, msg, Vector2(60, 830), Vector2(1800, 30), "rb", 20, K.WHY, 0)
	_bottom([["YOUR DECK (" + str(run.deck.size()) + ")", "", "deck"]], true)


func _cut_btn(r: Rect2) -> void:
	var why: String = R.can_remove(RR, run, offer if not offer.is_empty() else null)
	var label: String = ("CANCEL THE CUT" if removing else "CUT A CARD " + money(R.remove_price(RR, run)))
	var b := _btn(label, r, "on" if removing else "", "cutmode", "", 28)
	if why != "":
		b.disabled = true
		b.modulate.a = 0.5
		K.tip(b, {"title": "NOT NOW", "rows": [], "foot": why})


func _bottom(btns: Array, cut_btn: bool) -> void:
	var x: float = 180.0
	for b in btns:
		_btn(b[0], Rect2(x, 960, 300, 60), b[1], b[2], "", 28)
		x += 316.0
	if cut_btn:
		_cut_btn(Rect2(x, 960, 300, 60))
	K.lab(ov, "NEXT", Vector2(1080, 968), Vector2(80, 44), "b", 28, K.MUT, 2)
	_opp_chip(ov, R.opponent(run, RR), Vector2(1170, 964), 700)


func _deck() -> void:
	var ch = changed
	var new_at: int = run.deck.rfind(ch.id) if ch != null and ch.kind == "add" else -1
	K.rt(ov, K.bb("YOUR DECK", 72, Color.WHITE) + "  " + K.cl(str(run.deck.size()) + " CARDS · " + str(RR.rules.deckMin) + " TO " + str(RR.rules.deckMax), K.MUT, 26), Rect2(60, 24, 1100, 90), 26, K.TXT, 0, false).add_theme_font_override("normal_font", K.font("b"))
	K.lab(ov, "MONEY", Vector2(1380, 30), Vector2(300, 30), "b", 26, K.MUT, 2)
	K.lab(ov, money(run.cash), Vector2(1380, 60), Vector2(300, 60), "b", 56, GOLD, 2)
	var lines: Array = []
	var c0 = ch
	while c0 != null:
		if c0.kind == "add":
			lines.push_front("NEW " + str(C().cards[c0.id].name).to_upper() + " · " + str(c0.before.n) + " → " + str(c0.after.n) + " cards")
		elif c0.kind == "skip":
			lines.push_front("SKIPPED · " + money(c0.before.cash) + " → " + money(c0.after.cash))
		elif c0.kind == "cut":
			lines.push_front("CUT " + str(C().cards[c0.id].name).to_upper() + " for " + money(c0.price) + " · " + str(c0.before.n) + " → " + str(c0.after.n) + " cards · " + money(c0.before.cash) + " → " + money(c0.after.cash))
		c0 = c0.prev
	K.lab(ov, "   ".join(lines), Vector2(60, 112), Vector2(1800, 30), "b", 24, GOLD, 0).name = "Changed"
	if removing:
		K.rt(ov, K.bb("CLICK A CARD TO CUT IT", 34, K.DMG) + "  " + K.cl(money(R.remove_price(RR, run)) + " · the next cut costs " + money(R.remove_price(RR, run) + int(RR.rules.removeStep)), K.MUT, 18), Rect2(60, 146, 1800, 44), 18, K.TXT, 0, false)
	var dense: bool = run.deck.size() > 18
	var cw: float = 169.0
	var sc: float = 0.78 if dense else 0.9
	var per: int = int(1800.0 / ((cw + 8.0) * sc))
	for i in run.deck.size():
		var id: String = run.deck[i]
		var cell := Control.new()
		cell.position = Vector2(60 + (i % per) * (cw + 8.0) * sc, 196 + (i / per) * 190.0 * sc)
		cell.size = Vector2(cw, 184)
		cell.scale = Vector2(sc, sc)
		cell.name = "deck_" + str(i)
		ov.add_child(cell)
		K.box(cell, Rect2(0, 0, cw, 184), Color("#172033"), GOLD if i == new_at else (K.DMG if removing else Color("#3a4a66")), [2, 2, 2, 2])
		BOARD.face(cell, C().cards[id], cw, _card_line(C().cards[id]), null)
		if i == new_at:
			K.box(cell, Rect2(cw - 56, 4, 52, 24), GOLD)
			K.lab(cell, "NEW", Vector2(cw - 56, 4), Vector2(52, 24), "b", 20, Color("#111111"), 1)
		if removing:
			K.clickable(cell, act.bind("cut", id))
		K.tip(cell, u.tip_for("card:" + id + ":you:-1"))
	if msg != "":
		K.lab(ov, msg, Vector2(60, 920), Vector2(1800, 30), "rb", 20, K.WHY, 0)
	var open_offer: bool = not offer.is_empty() and not offer.get("done", false)
	var btns: Array = []
	if open_offer:
		btns.append(["BACK TO THE PICK", "", "back"])
	_bottom(btns, true)
	if not open_offer:
		_btn("FIGHT BOUT " + str(int(run.bout) + 1), Rect2(180 + 316 * (btns.size() + 1), 952, 300, 76), "go", "fight", "", 36)


func _end() -> void:
	K.lab(ov, "THE GAUNTLET IS OVER", Vector2(0, 40), Vector2(1920, 100), "b", 96, Color.WHITE, 1)
	var good: bool = int(run.wins) * 2 >= int(RR.rules.bouts)
	K.lab(ov, "YOU WON " + str(run.wins) + " OF " + str(RR.rules.bouts), Vector2(0, 140), Vector2(1920, 90), "b", 84, K.YOU_T if good else K.HIM_T, 1)
	for i in run.results.size():
		var r: Dictionary = run.results[i]
		var c := K.box(ov, Rect2(160 + (i % 4) * 405, 260 + (i / 4) * 120, 390, 108), Color("#101828"), K.STA if r.won else K.DMG, [0, 0, 0, 4])
		K.lab(c, str(int(r.i) + 1), Vector2(10, 4), Vector2(40, 50), "b", 40, GOLD, 0)
		K.lab(c, str(r.name).to_upper(), Vector2(56, 4), Vector2(320, 50), "b", 34, Color.WHITE, 0)
		K.lab(c, short(str(r.fid)), Vector2(56, 46), Vector2(160, 26), "b", 20, K.MUT, 0)
		K.lab(c, ("WON" if r.won else "LOST") + " · " + str(r.method).replace("_", " "), Vector2(56, 70), Vector2(320, 30), "b", 24, K.STA if r.won else K.DMG, 0)
	var st0: Dictionary = R.new_run(C(), RR, run.fid, run.seed)
	var nm := func(ids: Array) -> String:
		return "none" if ids.is_empty() else ", ".join(ids.map(func(x): return str(C().cards[x].name)))
	var y: float = 540.0
	for row in [["YOUR DECK", str(st0.deck.size()) + " → " + str(run.deck.size()) + " cards"], ["TAKEN", nm.call(run.added)], ["CUT", nm.call(run.removed)], ["MONEY LEFT", money(run.cash)]]:
		K.rt(ov, K.cl(row[0] + "  ", K.MUT, 26) + K.cl(row[1], Color.WHITE, 26), Rect2(160, y, 1600, 40), 26, K.TXT, 0, false).add_theme_font_override("normal_font", K.font("b"))
		y += 46.0
	_btn("SINGLE BOUT", Rect2(560, 880, 360, 70), "ghost", "single", "", 34)
	_btn("NEW GAUNTLET", Rect2(940, 872, 440, 86), "go", "again", "", 44)
