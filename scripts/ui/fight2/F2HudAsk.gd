extends Control
## FIGHT2PORT3B: the two boxes that ask him something (hud.mjs askBox, the pick box): his attack - the hint headline, what he paid,
## the stop chance, Cover up / Resist hard / Take it with their prices - the feint and the buck; and the pick (throw away, take any
## kick, take a card back).

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Hand := preload("res://scripts/ui/fight2/F2HudHand.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const X := 1340.0
const W := 560.0
const Y := 250.0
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
	var p: Dictionary = s.pend
	var can := func(k: String) -> bool: return opts.any(func(o): return str(o.k) == k)
	if str(p.kind) == "feint":
		var buck := bool(p.get("buck", false))
		var b: Array = []
		if can.call("pay"):
			b.append(["pay", "Ride it out" if buck else "React", int(p.pay), "", true])
		b.append(["take", "Do nothing" if buck else "Stay still", -1, "keep your breath" if buck else "", true])
		_box("He BUCKS under you" if buck else "He FAKES with the shoulder",
			[["Pay %d breath to keep your balance, or you cannot stop him getting up this turn." if buck else "Pay %d breath, or you cannot answer his next punch.", int(p.pay)]], b)
		return
	var know: bool = Fight.has(f, "Film Study") or Fight.attr(f, "iq") >= 10
	var says: Array = Fight.cover_says(s)
	var n := 0
	for c in f.hand:
		if Fight.answer_why(s, "A", c) == null:
			n += 1
	var hint = Text.hint(str(p.hint))
	var head := (str(Text.name(p.card, Fight.where(s, "B"))) + ": " if know and p.card != null else "") + (str(hint) if hint != null else "He attacks")
	var words: Array = [["He paid %d breath for it. ", int(p.paid)]] if int(p.paid) > 0 else [["It cost him nothing. "]]
	if n > 0:
		words.append(["An answer card stops it %d%% of the time%s." % [Fight.stop_pct(s, "A"), "" if p.get("chain", false) else " and ends his turn"]])
	else:
		words.append(["You hold no answer card for it."])
	var cover: bool = can.call("cover")
	var btns: Array = [["cover", says[0], Fight.cover_cost(s), says[1] if cover else "not enough breath", cover]]
	if Fight.wrestled(p):
		var hard: bool = can.call("hard")
		btns.append(["hard", says[2], int(s.R.hardCost), says[3] if hard else "not enough breath", hard])
	btns.append(["take", says[4] if says.size() > 4 else "Take it", -1, "keep your breath", true])
	_box(head, words, btns)


## words: [[words, the breath in it]?, ...] on up to two lines, the breath green; btns: [k, words, breath or -1, small words, can]
func _box(head: String, words: Array, btns: Array) -> void:
	var box := K.box(self, Rect2(X, Y, W, 240), K.ASK, K.HIM, 3)
	box.name = "Ask"
	box.mouse_filter = Control.MOUSE_FILTER_STOP
	var inner := W - 36.0
	K.word(box, head, K.fit(head, 40, inner, K.BIG, 22), K.TXT, Rect2(18, 12, inner, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER).name = "AskHead"
	var l := RichTextLabel.new()
	l.name = "AskBody"
	l.scroll_active = false
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	l.add_theme_font_override("normal_font", K.font(K.SEMI))
	l.add_theme_font_size_override("normal_font_size", 19)
	l.add_theme_color_override("default_color", K.TXT)
	l.position = Vector2(18, 58)
	l.size = Vector2(inner, 48)
	box.add_child(l)
	l.push_paragraph(HORIZONTAL_ALIGNMENT_CENTER)
	for w in words:
		if w.size() == 1:
			l.add_text(str(w[0]))
			continue
		var cut: PackedStringArray = str(w[0]).split("%d breath")
		l.add_text(cut[0])
		l.push_color(K.BREATH)
		l.add_text("%d breath" % int(w[1]))
		l.pop()
		l.add_text(cut[1])
	l.pop()
	var th := maxf(26.0, float(l.get_content_height()))
	l.size.y = th
	var y := 58.0 + th + 12.0
	var n := btns.size()
	var bw := (inner - 12.0 * (n - 1)) / n
	var bh := 104.0
	for i in n:
		var d: Array = btns[i]
		var k: String = d[0]
		var b := K.button(box, "Ask_" + k, Rect2(18 + i * (bw + 12), y, bw, bh), func() -> void: scr.choose({"k": k}), {"off": not d[4]})
		var w := bw - 12.0
		var small := str(d[3])
		var sh := K.wrap_h(small, 14, w) if small != "" else 0.0
		var total := 27.0 + (23.0 if int(d[2]) >= 0 else 0.0) + (sh + 3.0 if small != "" else 0.0)
		var at := (bh - total) / 2.0
		K.word(b, str(d[1]), K.fit(str(d[1]), 24, w), K.TXT, Rect2(6, at, w, 27), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		at += 27.0
		if int(d[2]) >= 0:
			K.word(b, "%d breath" % int(d[2]), 20, K.BREATH, Rect2(6, at, w, 23), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
			at += 23.0
		if small != "":
			K.word(b, small, 14, K.MUT, Rect2(6, at + 3.0, w, sh + 2.0), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER, true)
	box.size.y = y + bh + 17.0


func _pick(s: Dictionary) -> void:
	var p: Dictionary = s.pend
	var f: Dictionary = s.f.A
	var from: Array = p.from
	var rows := 1 if from.size() <= 10 else 2
	var per := ceili(float(from.size()) / rows)
	var w := minf(200.0, (1688.0 - 10.0 * (per - 1)) / per)
	var h := 270.0
	var box := K.box(self, Rect2(100, 260, 1720, 92 + rows * (h + 10) + (58 if p.get("done", false) else 0)), K.ASK, K.GOLD, 3)
	box.name = "Pick"
	box.mouse_filter = Control.MOUSE_FILTER_STOP
	K.word(box, str(PICKS.get(str(p.kind), "Take a card")), 32, K.TXT, Rect2(16, 16, 1688, 36), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	for i in from.size():
		var u := int(from[i])
		var card := _find(f, u)
		if card.is_empty():
			continue
		var row := floori(float(i) / per)
		var count := mini(per, from.size() - row * per)
		var x0 := 860.0 - (count * (w + 10.0) - 10.0) / 2.0
		var b := Hand.face(box, s, "A", card, Rect2(x0 + (i - row * per) * (w + 10.0), 64 + row * (h + 10), w, h), {}, func() -> void: scr.choose({"k": "pick", "u": u}))
		b.name = "Pick_%d" % u
	if p.get("done", false):
		K.says(box, "Pick_done", Rect2(770, 68 + rows * (h + 10), 180, 46), "Done: draw", "", 24, func() -> void: scr.choose({"k": "done"}))


static func _find(f: Dictionary, u: int) -> Dictionary:
	for k in ["hand", "disc", "pile"]:
		for c in f[k]:
			if int(c.u) == u:
				return c
	return {}
