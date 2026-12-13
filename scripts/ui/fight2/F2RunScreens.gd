extends Control
## FIGHT2PORT3B: the run's two screens (run.mjs): the road - four men, your fighter, what the last reward changed (was -> now, NEW) -
## and the reward after a win - one move on your deck, 2 points, a perk at level 3. The rules are F2Run; nothing here decides.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Deck := preload("res://scripts/ui/fight2/F2Deck.gd")
const Run := preload("res://scripts/rules/fight2/F2Run.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const MODES := [["card", "Take a card"], ["up", "Make a card stronger"], ["cut", "Throw a card out"], ["skip", "Take nothing"]]

var scr = null
var _page: Control
var _read: Control
# the reward being picked: held until he goes on, so a wrong click costs nothing
var _mode := "card"
var _sel: Dictionary = {}
var _perk := ""
var _base := {}


func build(screen) -> void:
	name = "RunScreens"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	_page = K.layer(self, "RunPage")


func clear() -> void:
	K.clear(_page)


func is_open() -> bool:
	return _page.get_child_count() > 0


func _sheet(id: String) -> Panel:
	clear()
	var p := K.box(_page, Rect2(0, 0, 1920, 1080), K.PAGE)
	p.name = id
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	return p


func _reader(p: Panel, r: Rect2) -> void:
	_read = K.layer(p, "Read")
	_read.position = r.position
	_read.size = r.size
	Deck.hint(_read, "Point at a card to read it.")


func _point(c: Dictionary) -> void:
	Deck.read(_read, Deck.rows_run(str(c.id), bool(c.get("up", false))), 18)


# ---- the road ----------------------------------------------------------------------------------------------------------
func road(run: Dictionary) -> void:
	var p := _sheet("Road")
	var done: bool = run.done
	var lost := int(run.lost)
	var small := "four bouts, each man better than the last. Win and your fighter grows."
	if done:
		small = "four wins" + (", %d bout%s fought twice" % [lost, "s" if lost > 1 else ""] if lost else ", not one lost")
	K.inline(p, [["You won the run" if done else "The run", K.TXT], ["   " + small, K.MUT, 17, K.SEMI]], 54, Rect2(34, 22, 1500, 54))
	for i in run.foes.size():
		_foe(p, run, i)
	var who := str(K.who(run.me).name)
	var fresh: Dictionary = run.fresh if run.get("fresh") != null else {}
	var cut = fresh.get("cut")
	K.inline(p, [["Your " + who, K.TXT], ["   level %d, %d cards%s" % [int(run.level), run.deck.size(), ", %s thrown out" % str(cut) if cut != null else ""], K.MUT, 17, K.SEMI]], 30, Rect2(34, 440, 1200, 34))
	_numbers(p, run, fresh)
	Deck.grid(run.deck.size(), Vector2(34, 524), 1200, 9, func(i: int, r: Rect2) -> void:
		var c: Dictionary = run.deck[i]
		Deck.mini(p, "Deck_%d" % i, str(c.id), r, {"up": c.up, "fresh": int(fresh.get("i", -1)) == i, "on": int(fresh.get("i", -1)) == i, "dead": true}, func() -> void: pass, _point.bind(c)))
	_reader(p, Rect2(1286, 446, 600, 520))
	var y := 986.0
	if done:
		K.says(p, "Quit", Rect2(1260, y, 290, 70), "Back to the fighters", "", 28, scr.give_up)
		K.says(p, "NewRun", Rect2(1566, y, 320, 70), "A new run", "", 34, func() -> void: scr.give_up(str(run.me)), {"bg": K.GO, "rim": K.GO_RIM})
		return
	var x: Dictionary = Run.foe(run)
	K.says(p, "Quit", Rect2(1250, y, 240, 70), "Give up the run", "", 24, scr.give_up)
	K.says(p, "Fight", Rect2(1506, y, 380, 70), "Fight " + str(x.name), "bout %d of %d: the %s %s" % [int(run.bout) + 1, int(Run.data().BOUTS), x.rank, K.who(x.art).name], 34, func() -> void: scr.start({"run": run}), {"bg": K.GO, "rim": K.GO_RIM})


func _foe(p: Panel, run: Dictionary, i: int) -> void:
	var x: Dictionary = Run.foe(run, i)
	var st := "won" if i < int(run.bout) else ("now" if i == int(run.bout) and not run.done else "later")
	var w := 451.0
	var f := K.box(p, Rect2(34 + i * 467, 92, w, 326), K.PICKED if st == "now" else K.ASK, K.GOLD if st == "now" else (K.BREATH if st == "won" else K.LINE), 3)
	f.name = "Foe_%d" % i
	f.set_meta("st", st)
	var pic := K.picture(f, Rect2(3, 3, w - 6, 128), K.pic(str(K.who(x.art).pic)))
	if st == "won":
		pic.modulate.a = 0.45
	elif st == "later":
		f.modulate.a = 0.55
	var tag := "BOUT %d%s" % [i + 1, " · WON" if st == "won" else ""]
	var t := K.box(f, Rect2(3, 3, K.width(tag, 20, K.BIG) + 20, 30), K.BREATH if st == "won" else K.PANEL)
	K.word(t, tag, 20, K.INK if st == "won" else K.TXT, Rect2(10, 1, 200, 28), K.BIG)
	K.word(f, str(x.name), 40, K.TXT, Rect2(14, 138, w - 28, 42), K.BIG)
	K.word(f, "%s %s" % [x.rank, K.who(x.art).name], 24, K.GOLD, Rect2(14, 180, w - 28, 28), K.BIG)
	K.word(f, str(x.says), 17, K.TXT, Rect2(14, 212, w - 28, 44), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	K.word(f, built(x.build), 17, K.MUT, Rect2(14, 260, w - 28, 60), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)


static func built(b: Dictionary) -> String:
	var out: PackedStringArray = []
	var n: int = b.extra.size()
	out.append("%d won card%s" % [n, "s" if n > 1 else ""] if n else "starting deck")
	if not b.attrs.is_empty():
		var pts := 0
		for k in b.attrs:
			pts += int(b.attrs[k])
		out.append("%d points" % pts)
	if b.get("perk") != null:
		out.append(str(b.perk))
	return ", ".join(out)


## his numbers; what the last reward changed is shown as was -> now (owner S544: a click shows what changed)
func _numbers(p: Panel, run: Dictionary, fresh: Dictionary) -> void:
	var x := 34.0
	var keys: Array = Run.data().STATS
	for i in keys.size():
		var k: String = str(keys[i])
		var now := 4 + int(run.attrs.get(k, 0))
		var d := int(fresh.get("pts", {}).get(k, 0))
		var l := K.layer(p, "Num_" + k)
		l.position = Vector2(x, 478)
		l.size = Vector2(10, 34)
		var parts: Array = [["%d -> %d" % [now - d, now] if d else str(now), K.WHITE if d else K.GOLD], ["  " + str(Text.attrs()[i][0]), K.GOLD if d else K.MUT, 17, K.SEMI]]
		if d:
			parts.append(["  NEW", K.GOLD, 17, K.BIG])
		l.size.x = K.inline(l, parts, 30, Rect2(0, 0, 400, 34))
		x += l.size.x + 26.0
	for q in run.perks:
		var l := K.layer(p, "Num_perk")
		l.position = Vector2(x, 478)
		l.size = Vector2(10, 34)
		var new_: bool = bool(fresh.get("perk", false))
		l.size.x = K.inline(l, [[str(q), K.WHITE if new_ else K.TXT], ["  new perk" if new_ else "  perk", K.GOLD if new_ else K.MUT, 17, K.SEMI]], 30, Rect2(0, 0, 400, 34))
		x += l.size.x + 26.0


# ---- the reward --------------------------------------------------------------------------------------------------------
func reward(run: Dictionary) -> void:
	_mode = "card"
	_sel = {}
	_perk = ""
	_base = (run.attrs as Dictionary).duplicate()
	_paint(run)


func _paint(run: Dictionary) -> void:
	var p := _sheet("Reward")
	var o: Dictionary = run.owe
	var pts := int(Run.data().PTS)
	K.inline(p, [["You win", K.TXT], ["   level %d: one move on your deck, %d points%s" % [int(run.level), pts, ", a perk" if o.perk else ""], K.MUT, 17, K.SEMI]], 54, Rect2(34, 22, 1500, 54))
	K.word(p, "One move on your deck", 30, K.TXT, Rect2(34, 96, 800, 34), K.BIG)
	var x := 34.0
	for m in MODES:
		var k: String = m[0]
		var on: bool = str(_sel.get("k", "")) == "skip" if k == "skip" else _mode == k
		var w := K.width(m[1], 19, K.BIG) + 26.0
		K.says(p, "Mode_" + k, Rect2(x, 136, w, 34), m[1], "", 19, _pick_mode.bind(run, k), {"bg": K.GOLD if on else K.BTN, "ink": K.INK if on else K.TXT})
		x += w + 5.0
	var end := 184.0
	if _mode == "card":
		for i in o.offer.size():
			var id: String = str(o.offer[i])
			Deck.big(p, "Take_" + id, id, Rect2(34 + i * 322, end, 300, 330), _sel.get("k") == "card" and _sel.id == id, _select.bind(run, {"k": "card", "id": id}), _point.bind({"id": id}))
		end += 346.0
	else:
		var no = Run.cut_why(run)
		var says := "Click the card to make stronger. Point at it to read what it gains."
		if _mode == "cut":
			says = "Click the card to throw out: one card in a run. A thinner deck brings your best cards round sooner." if no == null else str(no)
		K.word(p, says, 19, K.MUT, Rect2(34, 180, 1200, 26))
		end = Deck.grid(run.deck.size(), Vector2(34, 214), 1200, 9, func(i: int, r: Rect2) -> void:
			var c: Dictionary = run.deck[i]
			var can: bool = not c.up if _mode == "up" else no == null
			var tap: Callable = _select.bind(run, {"k": _mode, "i": i}) if can else func() -> void: pass
			Deck.mini(p, "Deck_%d" % i, str(c.id), r, {"up": c.up, "on": _sel.get("k") == _mode and int(_sel.get("i", -1)) == i, "dead": not can}, tap, _point.bind(c)))
	_reader(p, Rect2(34, end + 12, 1200, 960 - end))
	_mine(p, run, o)
	var need := "Pick your move on the deck first." if _sel.is_empty() else ("Pick your perk first." if o.perk and _perk == "" else "")
	var next: Dictionary = Run.foe(run)
	K.word(p, need if need != "" else ("Points you keep can be spent after the next win." if int(run.points) else ""), 26, K.WHY if need != "" else K.MUT, Rect2(900, 986, 560, 70), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	K.says(p, "GoOn", Rect2(1486, 986, 400, 70), "On to bout %d" % (int(run.bout) + 1), "%s, the %s %s" % [next.name, next.rank, K.who(next.art).name], 34, _go.bind(run), {"bg": K.GO, "rim": K.GO_RIM, "off": need != ""})


func _mine(p: Panel, run: Dictionary, o: Dictionary) -> void:
	var left := int(run.points)
	K.inline(p, [["Your numbers", K.TXT], ["   %d point%s to spend" % [left, "s" if left > 1 else ""] if left else "   all points spent", K.MUT, 17, K.SEMI]], 30, Rect2(1286, 96, 600, 34))
	var y := Deck.numbers(p, Vector2(1286, 138), 600, Run.data().STATS, run.attrs,
		func(k: String) -> bool: return int(run.attrs.get(k, 0)) > int(_base.get(k, 0)),
		func(k: String) -> bool: return left > 0 and int(run.attrs.get(k, 0)) < int(Run.data().MAXPT),
		func(k: String, d: int) -> void:
			Run.spend(run, k, d)
			_paint(run))
	if o.perk:
		K.word(p, "Your perk", 30, K.TXT, Rect2(1286, y + 2, 600, 34), K.BIG)
		Deck.perks(p, Vector2(1286, y + 42), 600, Deck.perks_of(run.me), _perk, func(n: String) -> void:
			_perk = n
			_paint(run))
	elif not run.perks.is_empty():
		K.word(p, "Your perk", 30, K.TXT, Rect2(1286, y + 2, 600, 34), K.BIG)
		Deck.perks(p, Vector2(1286, y + 42), 600, Deck.perks_of(run.me).filter(func(q): return str(q[0]) == str(run.perks[0])), str(run.perks[0]), func(_n: String) -> void: pass)
	else:
		K.word(p, "A perk comes at level %d." % int(Run.data().PERK_AT), 19, K.MUT, Rect2(1286, y + 6, 600, 26))


func _pick_mode(run: Dictionary, k: String) -> void:
	if k == "skip":
		_sel = {"k": "skip"}
	else:
		_mode = k
		if str(_sel.get("k", "")) != k:
			_sel = {}
	_paint(run)


func _select(run: Dictionary, o: Dictionary) -> void:
	_sel = o
	_paint(run)


func _go(run: Dictionary) -> void:
	var pts := {}
	for k in Run.data().STATS:
		var d := int(run.attrs.get(k, 0)) - int(_base.get(k, 0))
		if d > 0:
			pts[k] = d
	# what this reward changed, for the road: the card that is new or stronger (its place in the deck), the one thrown out, the points, the perk
	var k: String = _sel.k
	run.fresh = {"pts": pts, "perk": run.owe.perk, "cut": str(Text.card(run.deck[int(_sel.i)].id).name) if k == "cut" else null,
		"i": run.deck.size() if k == "card" else (int(_sel.i) if k == "up" else -1)}
	Run.take(run, _sel)
	if run.owe.perk:
		Run.perk(run, _perk)
	Run.next(run)
	scr.run_on(run)
