extends RefCounted
## GODOTFIGHT4 (S596): the bottom of the fight screen, split out of Fight4Screen.gd (it had reached 490 lines): what the
## left box and the hand show for each state (redraw), and the row of cards.
## HUDC1 (S597, look C): the hand of full-art cards along the foot (Kit.HAND_R), the combination and the big yellow THROW on
## the left (Kit.LEFT_R). While an exchange plays the hand gives way to the exchange's picture tiles (Fight4Tiles, the HUD's
## beats layer); after it the big slanted line says what happened (the C mock's "HE MISSED A HEAVY PUNCH") with one numbers
## line under it, and the big yellow button says what the click does (HUDC4: PICK YOUR PUNCHES > / DEFEND >, who leads small).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Answer := preload("res://scripts/ui/fight4/Fight4Answer.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const CARD_W := 166.0   # HUDC6 (critic 5 item 6): one card size on every hand - the lead hand's height (Fight4HandLay.H)
const CARD_H := 226.0


static func redraw(scr) -> void:
	scr.panels.habits(scr)
	var left: Control = scr.left
	var hand: Control = scr.hand
	var G: Dictionary = scr.G
	var state: String = scr.state
	scr._clear(left)
	scr._clear(hand)
	var him := str(G.f[1].n).to_upper()
	# HUDC5 (critic 4 items 1, 4, 5): the corner's ribbon, and the leader's rim (gone in the corner and at the end)
	var was: String = scr.hud.phase
	scr.hud.phase = state
	if (state == "corner") != (was == "corner"):
		scr.hud._bug(G, scr.V)
	if scr.get("show") != null and scr.show.get("fx") != null:
		scr.show.fx.lead_rim(-1 if state in ["corner", "end", "pick"] or G.get("over", false) else int(scr.V.lead))
	scr.hud.beats.visible = state in ["think", "busy", "continue"]
	scr.hud.range_box.visible = state != "corner"   # HUDC3 (critic 2 item 9): no range tabs between rounds
	scr.hud.replay(scr)   # HUDC2: the replay words on the ring + "NEXT: ..." on the ribbon after an exchange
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
			# HUDC4: while the exchange plays the panel stands at BIG_R (the tiles still grow under it); after it, 40 px past them
			var big: Control = _big_area(hand, preload("res://scripts/ui/fight4/Fight4Tiles.gd").count(scr.hud.beats) if state == "continue" else 0)
			if state == "continue":
				_after(scr, big)
			else:
				_so_far(scr, big, him)


## the big line's box, in the hand's coordinates (the hand area lies under the tiles and the big line)
## HUDC3 (critic 2 item 10): it sits 40 px after the last tile (C), never further right than BIG_R
static func _big_area(hand: Control, tiles: int = 0) -> Control:
	var c := Control.new()
	c.name = "Big"
	var x := minf(Kit.BIG_R.position.x, preload("res://scripts/ui/fight4/Fight4Tiles.gd").row_end(tiles) + 40.0) if tiles > 0 else Kit.BIG_R.position.x
	c.position = Vector2(x, Kit.BIG_R.position.y) - Kit.HAND_R.position
	c.size = Kit.BIG_R.size
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hand.add_child(c)
	return c


## HUDC4 (critic 3 item 11: "Mid-exchange bottom right is empty ... put the result panel there from the first beat"): while
## the exchange plays (and while he chooses) the same panel stands where the result will: THE EXCHANGE SO FAR and the hits
## landed, the button's place keeping who is choosing - one shape on every screen
static func _so_far(scr, big: Control, him: String) -> void:
	var cap := "THE EXCHANGE SO FAR"
	var hw: float = Kit.font_of("bold").get_string_size(cap, HORIZONTAL_ALIGNMENT_LEFT, -1, 16).x + 24.0
	var plate := Kit.box(big, Rect2(0, -2, hw, 24), Kit.CAP_PLATE, Kit.CLEAR, 4)
	plate.name = "SoFar"
	Kit.put(plate, cap, 16, Kit.CAP, Rect2(12, 0, hw - 16, 24), HORIZONTAL_ALIGNMENT_LEFT, "bold")
	var got: String = scr.hud.so_far()
	var l := Kit.outline(Kit.put(big, got if got != "" else "NOTHING CLEAN YET", 32, Kit.TXT if got != "" else Kit.CAP, Rect2(0, 30, Kit.BIG_R.size.x, 44), HORIZONTAL_ALIGNMENT_LEFT, "arcade"))
	l.name = "SoFarLine"
	scr.hud.so_far_lbl = l
	var wait := Kit.box(big, Rect2(10, 96, Kit.BIG_R.size.x - 20, 86), Palette.F4_RGBA_2_3_5_60, Palette.F4_RGBA_100_100_100_10, 4, 1)
	wait.name = "Waiting"
	var w := (him + " IS CHOOSING . . .") if str(scr.state) == "think" else "THE EXCHANGE PLAYS . . ."
	Kit.put(wait, Kit.say(w), 30, Kit.DIM, Rect2(24, 0, wait.size.x - 48, 86), HORIZONTAL_ALIGNMENT_LEFT, "arcade")


## after an exchange: the reason big and slanted, one numbers line, and the button that says who leads next
static func _after(scr, big: Control) -> void:
	var G: Dictionary = scr.G
	var end: Array = scr.hud.lane_data.get("end", [])
	var reason := ""
	var nums := ""
	if end.size():
		reason = str(end[0].sub) if str(end[0].sub) != "" else str(end[0].title)
		if str(end[0].side) in ["me", "he"] and str(end[0].sub) != "":   # HUDC6 (critic 5 item 9): the verdict names the man
			var lk := 0 if str(end[0].side) == "me" else 1
			reason = verdict(reason, str(scr.hud.who[lk]), str(scr.hud.who[1 - lk]))
		var rest: Array = []
		for e in end.slice(1):
			rest.append((str(e.title) + " " + str(e.sub)).strip_edges())
		nums = "  -  ".join(rest)
	var col := Kit.GOLD
	if end.size():
		var side := str(end[0].side)
		col = Kit.ME if side == "me" else (Kit.HIM if side == "he" else Kit.GOLD)
	var line := Kit.outline(Kit.put(big, Kit.say(reason).to_upper(), 32, col, Rect2(0, -4, Kit.BIG_R.size.x, 48), HORIZONTAL_ALIGNMENT_LEFT, "arcade"))
	line.name = "Reason"
	if nums != "":
		Kit.outline(Kit.put(big, Kit.say(nums), 16, Kit.TXT, Rect2(0, 44, Kit.BIG_R.size.x, 26), HORIZONTAL_ALIGNMENT_LEFT, "slant"))
	# HUDC4 (critic 3 item 3: "big text = what the click does ... the who-leads word small beside it, 28-32 px minimum"):
	# the action is the big word - PICK YOUR PUNCHES > / DEFEND > / NEXT ROUND > / THE RESULT >; who leads is the small one
	var word := "CONTINUE >"
	var small := ""
	var V: Dictionary = scr.V
	var last: Dictionary = G.log[scr.seen - 1] if scr.seen and scr.seen <= G.log.size() else {}
	if G.over:
		word = "THE RESULT >"
	elif last.get("round", 0):
		word = "NEXT ROUND >"
		small = "TO THE CORNER"
	elif int(V.lead) == 0 and scr.wm == null:   # FIGHTNET2: a watched bout names both leaders
		word = "PICK YOUR PUNCHES >"
		small = "YOUR LEAD"
	else:
		word = "NEXT EXCHANGE >" if scr.wm != null else "DEFEND >"
		small = Kit.say(str(G.f[int(V.lead)].n).to_upper() + " LEADS")
	var b := Kit.big_button(word, small, scr.go_on, "# Continue\nKEYS|Space or Enter")
	b.name = "Continue"
	b.position = Vector2(10, 96)
	b.size = Vector2(Kit.BIG_R.size.x - 20, 86)
	big.add_child(b)
	var pulse := b.create_tween().set_loops()   # the one next action pulses (S544)
	b.pivot_offset = b.size * 0.5
	pulse.tween_property(b, "scale", Vector2(1.03, 1.03), 0.5)
	pulse.tween_property(b, "scale", Vector2.ONE, 0.5)


## HUDC6 (critic 5 fault 6: "MADE HIM MISS AND COUNTERED in red ... it is Iron who made you miss, but it reads as if you did"):
## the rules' why (F4Finish, said of the man who takes the lead) with the men named - "IRON MADE YOU MISS AND COUNTERED",
## "YOU BROKE IRON'S GUARD", "IRON HIT AIR" (the why that is about the man who lost it names him)
static func verdict(why: String, lead: String, other: String) -> String:
	var ls := "YOUR" if lead == "YOU" else lead + "'S"
	var os := "YOUR" if other == "YOU" else other + "'S"
	match why:
		"made him miss and countered": return "%s MADE %s MISS AND COUNTERED" % [lead, other]
		"he made him miss": return "%s MADE %s MISS" % [lead, other]
		"his trade landed harder": return "%s TRADE LANDED HARDER" % ls
		"he broke the guard": return "%s BROKE %s GUARD" % [lead, os]
		"his jab won it": return "%s JAB WON IT" % ls
		"he hit air": return "%s HIT AIR" % other
		"he threw nothing": return "%s THREW NOTHING" % other
		"the critical hit": return "%s CRITICAL HIT" % ls
		"the knockdown": return "%s KNOCKDOWN" % ls
		"the faster man after the break": return "%s - FASTER AFTER THE BREAK" % lead
	return why.to_upper()


## cards along the bottom: look B full-art cards, up to CARD_W wide, as many as fit in one row
## CARDFACE5: the lead hand (cards with a target column) is laid out by Fight4HandLay - HEAD / BODY / LEGS columns, never squeezed
static func lay_cards(h: Control, cards: Array) -> void:
	var n := cards.size()
	if n == 0:
		return
	for o in cards:
		if o.has("zone"):
			preload("res://scripts/ui/fight4/Fight4HandLay.gd").lay(h, cards)
			return
	h.set_meta("hand_mode", "row")
	var w := minf(CARD_W, (h.size.x - 8.0 * (n - 1)) / n)   # HUDC5 (critic 4 item 7): 8 px apart
	for i in n:
		var c := Kit.card(cards[i], Vector2(w, CARD_H))
		c.position = Vector2(i * (w + 8), h.size.y - CARD_H - 2.0)
		c.name = "Card%d" % i
		h.add_child(c)
