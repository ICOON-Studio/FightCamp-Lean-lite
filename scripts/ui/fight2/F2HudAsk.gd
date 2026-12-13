extends Control
## F2LAYOUT2 (hud.mjs askBox, pickbar): the question, low over the hand - his attack, what he paid for it and what an answer card does -
## and two or three large choices, each with its price, its chance and WHAT IT LEAVES HIM; the feint and the buck the same way; and the
## line over the cards to choose from (throw away, take any kick, take a card back: the cards themselves lie where the hand lies).

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Says := preload("res://scripts/ui/fight2/F2HudSays.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const AT := Rect2(20, 808, 1880, 100)
const ASK_W := 590.0     # the question's own width; the choices share the rest
const PICKS := {"throw": "Throw away what you do not need", "kick": "Take any kick", "disc": "Take any card back"}

var scr = null


func build(screen) -> void:
	name = "Asks"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)


func render(s: Dictionary, opts: Array, mine: bool) -> void:
	K.clear(self)
	if mine and s.phase == "answer":
		_ask(s, opts)
	elif mine and s.phase == "pick":
		_pick(s)


func _ask(s: Dictionary, opts: Array) -> void:
	var f: Dictionary = s.f.A
	var b := int(f.breath)
	var p: Dictionary = s.pend
	var can := func(k: String) -> bool: return opts.any(func(o): return str(o.k) == k)
	if str(p.kind) == "feint":
		var buck := bool(p.get("buck", false))
		var n := int(p.pay)
		_box("He BUCKS under you" if buck else "He FAKES with the shoulder",
			[["Pay %d breath to keep your balance, or you cannot stop him getting up this turn." % n if buck else "Pay %d breath, or you cannot answer his next punch." % n]],
			[["pay", "Ride it out" if buck else "React", n, "You can still hold him down" if buck else "You can answer his next punch", "Leaves you %d breath." % (b - n), can.call("pay")],
			["take", "Do nothing" if buck else "Stay still", 0, "You cannot stop his next get-up" if buck else "No answer to his next punch", "You keep %d breath." % b, true]])
		return
	var all: Array = f.hand.filter(func(c): return Fight.answer_why(s, "A", c) == null)
	var usable: Array = all.filter(func(c): return Says.kick_for(s, c) != "high")
	var high: Array = all.filter(func(c): return not usable.has(c))
	var soft: int = usable.filter(func(c): return Says.softens(s, c)).size()
	var n: int = usable.size() - soft
	var ends := "" if p.get("chain", false) else " and ends his turn"
	var words: Array = []
	if int(p.paid) > 0:
		words = [["He paid "], ["%d breath" % int(p.paid), K.BREATH], [" for it and has %d left. " % int(s.f.B.breath)]]
	else:
		words = [["It cost him nothing. He has %d breath left. " % int(s.f.B.breath)]]
	if n > 0:
		words.append(["An answer card stops it %d%% of the time%s." % [Fight.stop_pct(s, "A"), ends] + (" A card that only softens it lets his turn go on." if soft else "")])
	elif soft > 0:
		words.append(["Your answer %s it: his turn goes on." % ("card softens" if soft == 1 else "cards soften")])
	else:
		words.append(["You hold no answer card for it."])
	if str(p.hint) == "legs":
		words.append([" A kick that starts low may go high: " + ("a head answer is allowed against it too." if high.is_empty() else "%s is only for that." % str(Text.name(high[0].id, Fight.where(s, "A"))))])
	var hint = Text.hint(str(p.hint))
	var head := (str(Text.name(p.card, Fight.where(s, "B"))) + ": " if Says.knows(s) and p.card != null else "") + (str(hint) if hint != null else "He attacks")
	_box(head, words, _choices(s, can))


## cover up / resist / resist hard / take it: [k, name, breath, what it does, what it leaves him, can]
func _choices(s: Dictionary, can: Callable) -> Array:
	var p: Dictionary = s.pend
	var f: Dictionary = s.f.A
	var b := int(f.breath)
	var says: Array = Fight.cover_says(s)
	var land: Dictionary = Says.lands(s)
	var strike: bool = Fight.is_strike(p)
	var drop := func(d: int) -> String: return " You drop to %d." % maxi(0, int(f.hp) - d) if int(land.hit) else ""
	var after := func(c: int) -> String:
		if strike:
			return "Leaves you %d breath.%s" % [b - c, drop.call(maxi(0, int(land.hit) - int(s.R.guard)))]
		if str(p.kind) == "hold":
			return "Leaves you %d breath. The Lock stays at %d of %d." % [b - c, int(f.lock), int(s.R.lock)]
		return "Leaves you %d breath. If it fails: %s." % [b - c, str(land.at)]
	var cc: int = Fight.cover_cost(s)
	var hard := int(s.R.hardCost)
	var out: Array = [["cover", says[0], cc, Says.cap(str(says[1])), after.call(cc), can.call("cover")]]
	if Fight.wrestled(p):
		out.append(["hard", says[2], hard, Says.cap(str(says[3])), after.call(hard), can.call("hard")])
	out.append(["take", says[4] if says.size() > 4 else "Take it", 0, "The hit lands in full" if strike else Says.cap(str(land.at)), "You keep %d breath.%s" % [b, drop.call(int(land.hit)) if strike else ""], true])
	return out


func _frame(id: String, col: Color) -> Control:
	var box := K.layer(self, id)
	box.position = AT.position
	box.size = AT.size
	box.set_meta("piece", true)
	K.box(box, Rect2(0, 0, 6, AT.size.y), col)
	return box


## words: [[words, colour?], ...] on up to four lines; btns: [k, name, breath, what it does, what it leaves him, can]
func _box(head: String, words: Array, btns: Array) -> void:
	var box := _frame("Ask", K.HIM)
	K.word(box, head, K.fit(head, 31, ASK_W, K.BIG, 20), K.WARN, Rect2(22, 0, ASK_W, 33), K.BIG).name = "AskHead"
	var px := 16   # his question is read in full: four lines at most, smaller before it is cut
	var plain := "".join(PackedStringArray(words.map(func(w): return str(w[0]))))
	while px > 12 and K.wrap_h(plain, px, ASK_W) > 66.0:
		px -= 1
	var l := K.rich(box, Rect2(22, 34, ASK_W, 66), [["t", ""]], px)
	l.name = "AskBody"
	l.clear()
	for w in words:
		l.push_color(w[1] if w.size() > 1 else K.TXT)
		l.add_text(str(w[0]))
		l.pop()
	var n := btns.size()
	var x := 622.0
	var wide := (AT.size.x - x - 10.0 * (n - 1)) / n
	for d in btns:
		_choice(box, d, Rect2(x, 0, wide, AT.size.y))
		x += wide + 10.0


func _choice(box: Control, d: Array, r: Rect2) -> void:
	var k: String = d[0]
	var can: bool = d[5]
	var b := K.button(box, "Ask_" + k, r, func() -> void: scr.choose({"k": k}), {"off": not can, "off_a": 0.5, "bg": K.CARD})
	var w := r.size.x - 22.0
	K.box(b, Rect2(0, 0, r.size.x, 4), K.BTN_RIM)
	var price := "%d breath" % int(d[2])
	var pw := K.width(price, 27, K.BIG) + 4.0
	K.word(b, str(d[1]), K.fit(str(d[1]), 27, w - pw - 8.0), K.TXT, Rect2(11, 6, w - pw - 8.0, 28), K.BIG)
	K.word(b, price, 27, K.BREATH, Rect2(11 + w - pw, 6, pw, 28), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	var does := str(d[3]) if can else "Not enough breath"
	var left := str(d[4]) if can else "You have %d." % int(scr.s.f.A.breath)
	K.word(b, does, K.fit(does, 18, w, K.SEMI), K.TXT, Rect2(11, 35, w, 22))
	var l := K.word(b, left, 15, K.SOFT, Rect2(11, 59, w, 20), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	K.lines(l, 18)
	if can:
		var at: int = int(scr.s.f.A.breath) - int(d[2])
		b.mouse_entered.connect(func() -> void: scr.hud.aim({"me": {"breath": at}}))
		b.mouse_exited.connect(func() -> void: scr.hud.aim({}))


func _pick(s: Dictionary) -> void:
	var p: Dictionary = s.pend
	var box := _frame("Pick", K.GOLD)
	var t := str(PICKS.get(str(p.kind), "Take a card"))
	var w := K.width(t, 38, K.BIG) + 6.0
	K.word(box, t, 38, K.TXT, Rect2(22, 0, w, AT.size.y), K.BIG)
	if p.get("done", false):
		K.says(box, "Pick_done", Rect2(22 + w + 36, 18, 184, 64), "Done: draw", "", 28, func() -> void: scr.choose({"k": "done"}), {"bg": K.GO, "rim": K.GO_RIM})
