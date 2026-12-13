extends Control
## FIGHT2PORT3B: before and after the fight (screens.mjs): the fighter screen - who, the deck, the numbers, one perk, the opponent's
## level and who he is - How it plays, and the end of a bout. Kept in <save_dir>fight2_build.json (the page's localStorage f2_build).

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Deck := preload("res://scripts/ui/fight2/F2Deck.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const Words := preload("res://scripts/rules/fight2/F2Words.gd")
const DMIN := 12      # a thinner deck deals its best cards every turn (docs/fight2/RUN_S618.md)
const DMAX := 18
const COPIES := 2
const HOWS := {"ko": "Knockout", "body": "Stopped by a body shot", "legs": "Stopped on leg kicks", "tap": "Submission", "points": "On points", "draw": "On points"}

var scr = null
var all := {}         # each style's own fighter
var me := "box"
var lvl := 1
var tab := "own"
var _run = null       # the run waiting in the file
var _page: Control
var _rules: Control
var _read: Control


func build(screen) -> void:
	name = "Menus"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	_page = K.layer(self, "Page")
	_rules = K.layer(self, "Rules2")


func clear() -> void:
	K.clear(_page)
	close_rules()


func keep() -> void:
	if not all.is_empty():
		scr.save_json("fight2_build.json", {"me": me, "all": all, "lvl": lvl, "speed": scr.speed})


# ---- the fighter screen ------------------------------------------------------------------------------------------------
func open_build(run) -> void:
	_run = run
	var mem: Dictionary = scr.load_json("fight2_build.json", {})
	all = (Builds.data().BUILDS as Dictionary).duplicate(true)
	all.merge(mem.get("all", {}), true)
	me = str(mem.get("me", "box"))
	lvl = int(mem.get("lvl", 1))
	tab = "own"
	paint()


func deck_ids() -> Array:
	var b: Dictionary = all[me]
	if not b.has("deck"):
		b.deck = Builds.deck_of(me) + b.get("extra", [])
	return b.deck


func _left() -> int:
	var n := int(Builds.data().POINTS)
	for k in all[me].attrs:
		n -= int(all[me].attrs[k])
	return n


func paint() -> void:
	clear()
	var deck := deck_ids()
	keep()
	var p := K.box(_page, Rect2(0, 0, 1920, 1080), K.PAGE)
	p.name = "Build"
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	K.inline(p, [["Puncher's Chance", K.TXT], ["   the new fight", K.MUT, 17, K.SEMI]], 54, Rect2(34, 20, 800, 54))
	var name_ := str(K.who(me).name)
	if _run != null:
		K.says(p, "Run", Rect2(1326, 10, 560, 66), "Go on with your run", "bout %d of %d, your %s is level %d" % [int(_run.bout) + 1, int(Builds.data().BOUTS), K.who(_run.me).name, int(_run.level)], 30, func() -> void: scr.start({"run_on": _run}), {"bg": K.GO, "rim": K.GOLD, "bw": 2})
	else:
		K.says(p, "Run", Rect2(1326, 10, 560, 66), "Start a run", "four bouts as the %s, from the starting deck: you win the rest" % name_, 30, func() -> void: scr.start({"run_new": me}), {"bg": K.GO, "rim": K.GOLD, "bw": 2})
	_who(p)
	_deck(p, deck, name_)
	_pool(p, deck)
	_mine(p)
	_foot(p, deck.size() >= DMIN and deck.size() <= DMAX)


func _who(p: Panel) -> void:
	var arts: Array = K.data().WHO.keys()
	for i in arts.size():
		var k: String = arts[i]
		var w: Dictionary = K.who(k)
		var b := K.button(p, "Me_" + k, Rect2(34 + i * 467, 88, 451, 128), func() -> void:
			me = k
			tab = "own"
			paint(), {"on": k == me, "bw": 3})
		K.picture(b, Rect2(3, 3, 150, 122), K.pic(str(w.pic)))
		K.word(b, str(w.name), 38, K.TXT, Rect2(167, 10, 270, 38), K.BIG)
		K.word(b, str(w.line), 16, K.TXT, Rect2(167, 50, 272, 74), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)


func _deck(p: Panel, deck: Array, name_: String) -> void:
	var n := deck.size()
	var says := "%d to %d" % [DMIN, DMAX]
	if n < DMIN:
		says = "put %d more card%s in: a deck needs %d" % [DMIN - n, "s" if DMIN - n > 1 else "", DMIN]
	elif n > DMAX:
		says = "take %d out: a deck holds %d" % [n - DMAX, DMAX]
	elif n == DMAX:
		says = "full"
	K.inline(p, [["Your deck", K.TXT], ["   %d cards (%s)" % [n, says], K.MUT if n >= DMIN and n <= DMAX else K.WHY, 17, K.SEMI]], 30, Rect2(34, 236, 560, 34))
	K.word(p, "Click a card to take it out. The gold ones are not in the %s's starting deck." % name_, 15, K.MUT, Rect2(34, 271, 560, 20))
	var std := Builds.deck_of(me)
	var count := {}
	var fresh := {}
	for id in deck:
		count[id] = int(count.get(id, 0)) + 1
		if std.has(id):
			std.remove_at(std.find(id))
		else:
			fresh[id] = true
	var ids: Array = count.keys()
	Deck.grid(ids.size(), Vector2(34, 299), 560, 5, func(i: int, r: Rect2) -> void:
		var id: String = str(ids[i])
		Deck.mini(p, "Rem_" + id, id, r, {"n": count[id], "on": fresh.has(id)}, func() -> void:
			deck.remove_at(deck.rfind(id))
			paint(), _point.bind(id)))


func _pool(p: Panel, deck: Array) -> void:
	K.inline(p, [["Every card", K.TXT], ["   click one to put it in your deck, from any style, two of a card at most", K.MUT, 17, K.SEMI]], 30, Rect2(620, 236, 640, 34))
	var x := 620.0
	for k in ["own"] + ["box", "kick", "wres", "bjj", "any"].filter(func(a): return a != me):
		var t := K.artn(me if k == "own" else k)
		var w := K.width(t, 19, K.BIG) + 24.0
		var on: bool = tab == k
		K.says(p, "Tab_" + k, Rect2(x, 274, w, 32), t, "", 19, func() -> void:
			tab = k
			paint(), {"bg": K.GOLD if on else K.BTN, "ink": K.INK if on else K.TXT})
		x += w + 5.0
	var art := me if tab == "own" else tab
	var ids: Array = Text.data().TEXT.keys().filter(func(id): return str(Text.card(id).art) == art)
	var end := Deck.grid(ids.size(), Vector2(620, 314), 640, 5, func(i: int, r: Rect2) -> void:
		var id: String = str(ids[i])
		var n := deck.count(id)
		Deck.mini(p, "Add_" + id, id, r, {"n": n, "on": n > 0}, _add.bind(id), _point.bind(id)))
	_read = K.layer(p, "Read")
	_read.position = Vector2(620, end + 4)
	_read.size = Vector2(640, 990 - end)
	Deck.hint(_read, "Point at a card to read it.")


func _point(id: String) -> void:
	Deck.read(_read, Deck.rows_build(id), 17)


func _add(id: String) -> void:
	var deck := deck_ids()
	if deck.count(id) >= COPIES:
		Deck.hint(_read, "Two %s at most." % str(Text.card(id).name), true)
	elif deck.size() >= DMAX:
		Deck.hint(_read, "A deck holds %d cards: take one out first." % DMAX, true)
	else:
		deck.append(id)
		paint()


func _mine(p: Panel) -> void:
	var left := _left()
	K.inline(p, [["Your numbers", K.TXT], ["   %d points left" % left if left else "   all points spent", K.MUT, 17, K.SEMI]], 30, Rect2(1286, 236, 600, 34))
	var b: Dictionary = all[me]
	var y := Deck.numbers(p, Vector2(1286, 276), 600, Builds.data().STATS, b.attrs,
		func(k: String) -> bool: return int(b.attrs.get(k, 0)) > 0,
		func(k: String) -> bool: return left > 0 and int(b.attrs.get(k, 0)) < int(Builds.data().MAXPT),
		func(k: String, d: int) -> void:
			b.attrs[k] = int(b.attrs.get(k, 0)) + d
			paint())
	K.word(p, "One perk", 30, K.TXT, Rect2(1286, y + 2, 600, 34), K.BIG)
	Deck.perks(p, Vector2(1286, y + 42), 600, Deck.perks_of(me), str(b.get("perk", "")), func(n: String) -> void:
		b.perk = n
		paint())


func _foot(p: Panel, fits: bool) -> void:
	var y := 1002.0
	K.says(p, "Back", Rect2(34, y, 150, 54), "Back", "", 24, scr.leave_game)
	K.says(p, "Reset", Rect2(196, y, 330, 54), "Back to the standard fighter", "", 24, func() -> void:
		all[me] = (Builds.data().BUILDS[me] as Dictionary).duplicate(true)
		paint())
	K.says(p, "Rules", Rect2(538, y, 160, 54), "How it plays", "", 24, open_rules)
	var foes: Array = K.data().WHO.keys().filter(func(k): return k != me)
	var x := 1886.0
	for i in range(foes.size() - 1, -1, -1):
		var k: String = foes[i]
		var w := K.width(str(K.who(k).name), 28, K.BIG) + 54.0
		x -= w
		var b := K.says(p, "Go_" + k, Rect2(x, y, w, 54), str(K.who(k).name), "", 28, func() -> void: scr.start({"me": me, "him": k, "build": (all[me] as Dictionary).duplicate(true), "mind": str(Builds.data().MIND[lvl])}), {"bg": K.GO, "rim": K.GO_RIM, "off": not fits})
		b.set_meta("foe", k)
		x -= 12.0
	var ranks: Array = Builds.data().RANK
	for i in range(ranks.size() - 1, -1, -1):
		var w := K.width(str(ranks[i]), 20, K.BIG) + 24.0
		x -= w
		var on: bool = i == lvl
		var b := K.says(p, "Lvl_%d" % i, Rect2(x, y + 8, w, 38), str(ranks[i]), "", 20, func() -> void:
			lvl = i
			paint(), {"bg": K.GOLD if on else K.BTN, "ink": K.INK if on else K.TXT, "radius": 0})
		b.mouse_entered.connect(func() -> void:
			Deck.read(_read, [["h", str(ranks[i]), "the same fighter at every level: only how well he plays changes"], ["t", str(Builds.data().RANKWHY[i])]], 17))
	K.word(p, "One bout against a", 26, K.MUT, Rect2(x - 212, y, 200, 54), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)


# ---- how it plays ------------------------------------------------------------------------------------------------------
func rules_open() -> bool:
	return _rules.get_child_count() > 0


func close_rules() -> void:
	K.clear(_rules)


func open_rules() -> void:
	K.clear(_rules)
	scr.tips.hide_tip()
	var dim := K.box(_rules, Rect2(0, 0, 1920, 1080), Color(K.GROUND, 0.6))
	dim.mouse_filter = Control.MOUSE_FILTER_STOP
	var p := K.box(_rules, Rect2(260, 150, 1400, 700), K.PAGE, K.GOLD, 3)
	p.name = "RulesPanel"
	K.word(p, "How it plays", 54, K.TXT, Rect2(34, 24, 900, 54), K.BIG)
	var cw := (1400.0 - 74.0 - 60.0) / 3.0
	var list: Array = K.data().RULES
	for i in list.size():
		var at := Vector2(37 + (i % 3) * (cw + 30), 108 + floori(i / 3.0) * 252)
		K.word(p, str(list[i][0]), 26, K.GOLD, Rect2(at.x, at.y, cw, 30), K.BIG)
		K.word(p, str(list[i][1]), 20, K.TXT, Rect2(at.x, at.y + 36, cw, 206), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	K.says(p, "CloseRules", Rect2(37, 624, 150, 50), "Close", "", 24, close_rules)


# ---- how it ended ------------------------------------------------------------------------------------------------------
## btns: [[words, what it does, is it the main one]]
func open_end(s: Dictionary, btns: Array) -> void:
	clear()
	var w = s.over.w
	var how := str(s.over.how)
	var pts := how in ["points", "draw"]
	var a: Dictionary = Words.tally(s, "A")
	var b: Dictionary = Words.tally(s, "B")
	var rows: Array = []
	for i in s.score.size():
		rows.append(["Round %d" % (i + 1), str(int(s.score[i][0])), str(int(s.score[i][1]))])
	rows.append(["Damage done", str(int(a.dmg)), str(int(b.dmg))])
	if int(a.lock) or int(b.lock):
		rows.append(["Tightest Lock", "%d of %d" % [int(a.lock), int(s.R.lock)], "%d of %d" % [int(b.lock), int(s.R.lock)]])
	rows.append(["Best turn", "%d cards, %d damage" % [int(a.best[0]), int(a.best[1])], "%d cards, %d damage" % [int(b.best[0]), int(b.best[1])]])
	# F2LAYOUT2: a strip along the bottom, where the hand was; the men stay in view over it
	var won: bool = w == "A"
	var p := K.box(_page, Rect2(20, 808, 1880, 264), K.PANEL)
	p.name = "End"
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	K.box(p, Rect2(0, 0, 1880, 6), K.YOU if won else K.HIM)
	K.word(p, "You win" if won else ("You lose" if w != null else "A draw"), 92, K.TXT, Rect2(28, 62, 620, 92), K.BIG)
	var tail := ", round %d" % int(s.over.round)
	if pts:
		tail = " " + " to ".join(PackedStringArray((s.over.total as Array).map(func(x): return str(int(x))))) if s.over.get("total") != null else ""
	K.word(p, str(HOWS.get(how, how)) + tail, 34, K.GOLD, Rect2(28, 156, 620, 38), K.BIG)
	var all: Array = [["", "You", str(s.f.B.name)]] + rows
	var lh := minf(30.0, 240.0 / all.size())
	var y := 135.0 - lh * all.size() / 2.0
	for row in all:
		K.word(p, row[0], 20, K.MUT, Rect2(681, y, 160, lh))
		K.word(p, row[1], 20, K.TXT, Rect2(832, y, 200, lh), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
		K.word(p, row[2], 20, K.TXT, Rect2(1046, y, 200, lh), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
		y += lh
	y = 135.0 - (74.0 + 59.0 * (btns.size() - 1)) / 2.0
	for i in btns.size():
		var main: bool = btns[i][2]
		var bh := 74.0 if main else 48.0
		K.says(p, "EndBtn_%d" % i, Rect2(1452, y, 400, bh), btns[i][0], "", 34 if main else 26, btns[i][1], {"bg": K.GO, "rim": K.GO_RIM} if main else {})
		y += bh + 11.0
