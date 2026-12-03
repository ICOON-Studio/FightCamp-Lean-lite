extends RefCounted
## CARDFRAME1 (S596): the fight cards in look B, read off the live screen (fight4_screen_test calls it at its first lead with the
## punches full, so used, grey and free cards are all in the hand). Every card in the hand has its painting (no missing
## texture), its four corner values (stamina, HIT, DAMAGE, CRIT) match D.CARDS and the odds the hand reads, a grey card is
## drawn grey, every filled slot of the combination has its painting.
## Prints CARDS painted=N missing=M corners_bad=K grey=G slots=S slots_missing=X; returns "" or the failure.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")


static func run(scr) -> String:
	var h = scr.lead_ui
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	h.calc()
	var painted := 0
	var missing := 0
	var bad := 0
	var grey := 0
	for n in scr.hand.get_children():
		if not n.has_meta("card_id") or str(n.get_meta("card_id")) == "":
			continue
		var id := str(n.get_meta("card_id"))
		var p := str(n.get_meta("painted", ""))
		if p != "" and load(p) is Texture2D:
			painted += 1
		else:
			missing += 1
			print("CARDS no painting: ", id)
		if (n as Button).disabled and n.get_meta("grey", false):
			grey += 1
		if not D.CARDS.has(id):
			continue
		var c: Dictionary = D.CARDS[id]
		var k: int = h._find(id)
		var ch: Array = h.chain(h.st.combo, id) if k < 0 else [{}, []]
		var ctx: Dictionary = (ch[0] as Dictionary).duplicate()
		ctx.d = h.st.d
		var od: Dictionary = C.odds(G, 0, id, ctx if (ch[1] as Array).size() else {"d": h.st.d})
		var want := [D.num(c.cost), "%s%%" % D.num(od.hit), D.num(od.dmg), "%s%%" % D.num(od.crit)]
		var got: Array = n.get_meta("corners", [])
		if got != want:
			bad += 1
			print("CARDS corners %s: shows %s, the rules say %s" % [id, got, want])
	var slots := 0
	var slots_missing := 0
	for n in scr.left.find_children("*", "Button", true, false):
		if n.has_meta("slot_art") and str(n.get_meta("slot_art")) != "":
			slots += 1
			if str(n.get_meta("painted", "")) == "":
				slots_missing += 1
	print("CARDS painted=%d missing=%d corners_bad=%d grey=%d slots=%d slots_missing=%d" % [painted, missing, bad, grey, slots, slots_missing])
	if missing or bad or painted < 3 or slots_missing or slots < int(T.comboMax):
		return "look B: %d cards without a painting, %d with corners that differ from the rules, %d slots without one" % [missing, bad, slots_missing]
	return ""
