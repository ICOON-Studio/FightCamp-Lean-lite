extends RefCounted
## GODOTFIGHT4 (S596): the bottom of the fight screen, split out of Fight4Screen.gd (it had reached 490 lines): what the
## left box and the hand show for each state (redraw), your combination while it plays, and the row of cards.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Answer := preload("res://scripts/ui/fight4/Fight4Answer.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")


static func redraw(scr) -> void:
	scr.panels.habits(scr)
	var left: Control = scr.left
	var hand: Control = scr.hand
	var G: Dictionary = scr.G
	var state: String = scr.state
	scr._clear(left)
	scr._clear(hand)
	var him := str(G.f[1].n).to_upper()
	match state:
		"lead":
			scr.lead_ui.draw(left, hand)
		"answer":
			scr.ans_ui.draw_answer(left, hand)
		"react":
			scr.ans_ui.draw_react(left, hand)
		"corner":
			scr.ans_ui.draw_corner(left, hand)
		"think", "busy", "continue":
			if G.cur != null and G.cur.k == 1 and G.phase != "lead":
				scr.ans_ui.coming(left, him + " THROWS", "", Kit.HIM)
			elif G.cur != null and G.cur.k == 0 and scr.EXI != null and G.phase != "lead":
				_mine(scr, left)
			elif state == "think":
				Kit.put(left, him + " LEADS", 22, Kit.HIM, Rect2(12, 0, 440, 30))
				Kit.put(left, "he is choosing", 14, Kit.DIM, Rect2(12, 30, 440, 22), HORIZONTAL_ALIGNMENT_LEFT, "semi")
			if state == "think":
				Kit.put(hand, him + " IS CHOOSING . . .", 22, Kit.DIM, Rect2(0, 110, 1408, 40), HORIZONTAL_ALIGNMENT_CENTER)
			elif state == "continue":
				var b := Kit.button("CONTINUE", 30, Kit.GOLD, Kit.INK, scr.go_on, "# Continue\nKEYS|Space or Enter")
				b.name = "Continue"
				b.position = Vector2(524, 86)
				b.size = Vector2(360, 76)
				hand.add_child(b)
				Kit.put(hand, "Space or Enter", 16, Kit.DIM, Rect2(524, 168, 360, 26), HORIZONTAL_ALIGNMENT_CENTER, "semi")


static func _mine(scr, l: Control) -> void:
	Kit.put(l, "YOUR COMBINATION", 22, Kit.ME, Rect2(12, 0, 440, 30))
	var x := 12.0
	for id in scr.EXI.combo:
		var s := Kit.slot({"art": id, "name": D.CARDS[id].n, "sub": "SPEED %d - %s" % [Kit.speed(D.CARDS[id]), str(D.CARDS[id].zone).to_upper()]}, Answer.SLOT)
		s.position = Vector2(x, 76)
		l.add_child(s)
		x += Answer.SLOT.x + 8


## cards along the bottom: up to 230 wide, as many as fit in one row
static func lay_cards(h: Control, cards: Array) -> void:
	var n := cards.size()
	if n == 0:
		return
	var w := minf(230.0, (h.size.x - 10.0 * (n - 1)) / n)
	for i in n:
		var c := Kit.card(cards[i], Vector2(w, 284))
		c.position = Vector2(i * (w + 10), 26)
		c.name = "Card%d" % i
		h.add_child(c)
