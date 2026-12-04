extends RefCounted
## CARDFACE5 item 0 (S597, the .exe half; the web half is proto/twohands/f4_hand.js groupHand, v0.597.20-21, and this follows
## it): THE HAND FOR BIG DECKS. Owner on the kickboxing hand, 14 cards squeezed to ~70 px: "this looks terrible can read anythiing
## from huds ... mma will ahve a lot of cards"; then his idea "the player clicks on opponents head select the kind of card then
## step in then selects body and the kind of body shot". The lead hand is laid out by TARGET:
## a. a card is never squeezed: full size (150 x 226) when the row has room, else the COMPACT face (150 x 106, two rows a column:
##    name, HIT, DMG, CRIT - the line, the holo and the speed go to the hover panel; Fight4CardArt.compact);
## b. HEAD / BODY / LEGS columns (MMA's grappling cards: CLINCH and GROUND), each with a header "HEAD 5" (how many you can throw
##    now); a click on a header - or on HIS head / body on his holo (his plate) - shows only that column; again or ALL = every card;
##    a throw resets it;
## c. a card that does not reach from here leaves its column: ONE chip "N OUT OF RANGE" (hover lists them with the range each needs);
## d. still too wide: the columns' cards overlap like a held fan (the one under the mouse grows to the front: Fight4CardArt._grow);
## e. Feint / Guard (cards with no zone) stay at the right at full size.
## Metas the test reads: zone_col (on a column header), hand_mode ("full" / "mini" / "fan", on the hand), far_n (on the chip).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")

const ZONES := [["head", "HEAD"], ["body", "BODY"], ["legs", "LEGS"], ["clinch", "CLINCH"], ["ground", "GROUND"]]
const W := 150.0
const H := 226.0
const CH := 106.0
const GAP := 8.0          # HUDC5 (critic 4 item 7): cards 8 px apart
const COL_GAP := 14.0
const CHIP := 78.0
const TOP := 26.0        # under the hand's caption
const HEAD_H := 22.0

static var lit := ""                 # the column shown alone ("" = all)
static var redraw: Callable = Callable()


## the column a card goes in: its target (head / body / legs); a grappling card (no target): CLINCH when it starts standing or in
## the tie-up, GROUND otherwise
static func zone_key(c: Dictionary) -> String:
	if c.has("zone") and not c.has("g"):
		var z := str(c.zone)
		return z if z in ["head", "body", "legs"] else "head"
	for a in c.get("at", []):
		if str(a) in ["stand", "clinch"]:
			return "clinch"
	return "ground" if c.has("g") else "head"


## his figure as the shortcut (the web: his HEAD / BODY rings in his corner panel): a click on his head or his body on his holo
## (Fight4Holo in his plate) shows only that column; wired once per holo
static func wire_holo(scr) -> void:
	var hud = scr.get("hud")
	if hud == null or not ("holos" in hud) or hud.holos.size() < 2 or hud.holos[1] == null:
		return
	var holo = hud.holos[1]
	for part in holo.rows:
		for key in ["zone", "row"]:
			var c: Control = holo.rows[part][key]
			if c == null or c.has_meta("cf_light"):
				continue
			c.set_meta("cf_light", true)
			var z := "head" if part == "HEAD" else "body"
			c.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
			c.gui_input.connect(func(e: InputEvent) -> void:
				if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT and str(scr.get("state")) == "lead":
					light(z))


static func light(z: String) -> void:
	lit = "" if lit == z else z
	if redraw.is_valid():
		redraw.call()


## lay the hand: lead cards carry "zone" (their column) and "far" (does not reach from here)
static func lay(h: Control, cards: Array) -> void:
	var groups := {}
	var far: Array = []
	var fixed: Array = []
	for o in cards:
		if not o.has("zone"):
			fixed.append(o)
		elif o.get("far", false) and str(o.get("used", "")) == "":
			far.append(o)
		else:
			if not groups.has(o.zone):
				groups[o.zone] = []
			groups[o.zone].append(o)
	if lit != "" and not groups.has(lit):
		lit = ""
	var order: Array = []
	for z in ZONES:
		if groups.has(z[0]) and (lit == "" or lit == z[0]):
			order.append(z)
	var rest := fixed.size() * (W + COL_GAP) + ((CHIP + COL_GAP) if far.size() else 0.0)
	var room := h.size.x
	var wide := func(per: int) -> float:
		var t := rest
		for z in order:
			var cols := ceili(groups[z[0]].size() / float(per))
			t += cols * W + (cols - 1) * GAP + COL_GAP
		return t
	var mode := "full"
	var ov := 0.0
	if float(wide.call(1)) > room:
		mode = "mini"
		var need: float = wide.call(2)
		if need > room:
			mode = "fan"
			var cols := 0
			for z in order:
				cols += ceili(groups[z[0]].size() / 2.0)
			ov = ceilf((need - room) / maxf(1.0, cols - order.size()) + 2.0)
	h.set_meta("hand_mode", mode)
	var x := 0.0
	var y0 := TOP + HEAD_H + 4.0
	for z in order:
		var list: Array = groups[z[0]]
		var ok := 0
		for o in list:
			if not o.get("off", false):
				ok += 1
		var cols := list.size() if mode == "full" else ceili(list.size() / 2.0)
		var step := W + GAP - ov
		var colw := (cols - 1) * step + W
		_header(h, Rect2(x, TOP, colw, HEAD_H), str(z[1]), ok, list.size(), str(z[0]))
		for i in list.size():
			var o: Dictionary = list[i]
			var c: Control
			if mode == "full":
				c = Kit.card(o, Vector2(W, H))
				c.position = Vector2(x + i * (W + GAP), y0)
			else:
				c = Art.compact(o, Vector2(W, CH))
				c.position = Vector2(x + floorf(i / 2.0) * step, y0 + (i % 2) * (CH + 4.0))
			c.name = "Card_" + str(o.get("id", i))
			c.set_meta("zone", z[0])
			h.add_child(c)
		x += colw + COL_GAP
	if far.size():
		_chip(h, Rect2(x, y0, CHIP, H), far)
		x += CHIP + COL_GAP
	for o in fixed:
		var c := Kit.card(o, Vector2(W, H))
		c.position = Vector2(x, y0)
		c.name = "Card_" + str(o.get("id", ""))
		h.add_child(c)
		x += W + COL_GAP


static func _header(h: Control, r: Rect2, word: String, ok: int, n: int, z: String) -> void:
	var on := lit == z
	var p := Kit.box(h, r, Kit.GOLD if on else Color(0.043, 0.063, 0.125, 0.85), Kit.CLEAR, 2)
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	p.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	p.name = "Zone_" + z
	p.set_meta("zone_col", z)
	p.set_meta("zone_n", n)
	var ink := Kit.INK if on else Color("#cfd6e6")
	Kit.put(p, word, 16, ink, Rect2(10, 0, 120, r.size.y), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	var wd := Kit.font_of("slant").get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, 16).x + 4.0
	Kit.put(p, str(ok), 14, ink if on else Color("#9fb0d0"), Rect2(10 + wd + 8, 1, 40, r.size.y), HORIZONTAL_ALIGNMENT_LEFT, "bold")
	if on:
		var all := Kit.box(p, Rect2(r.size.x - 46, 2, 42, r.size.y - 4), Color("#111111"), Kit.CLEAR, 2)
		Kit.put(all, "ALL", 14, Kit.GOLD, Rect2(0, 0, 42, r.size.y - 4), HORIZONTAL_ALIGNMENT_CENTER, "bold")
	Kit.help(p, "# %s\nYOU CAN THROW NOW|%d of %d\n- Click: only these cards (again: all)." % [word.capitalize(), ok, n], "up")
	p.gui_input.connect(func(e: InputEvent) -> void:
		if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT:
			Kit.click()
			light(z))


static func _chip(h: Control, r: Rect2, far: Array) -> void:
	var p := Kit.box(h, r, Color("#0b1020"), Color(1.0, 0.54, 0.5, 0.47), 4, 2)
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	p.name = "OutOfRange"
	p.set_meta("far_n", far.size())
	Kit.put(p, str(far.size()), 34, Color("#ff5a4f"), Rect2(0, r.size.y * 0.5 - 52, r.size.x, 40), HORIZONTAL_ALIGNMENT_CENTER, "display")
	var l := Kit.wrap_text(p, "OUT OF RANGE", 15, Color("#ff8a80"), Rect2(4, r.size.y * 0.5 - 10, r.size.x - 8, 44), "bold")
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var t := "# Out of range from here\nCANNOT USE THEM|step in first|red"
	for o in far:
		t += "\n%s|needs %s" % [str(o.get("name", "")), str(o.get("needs", ""))]
	Kit.help(p, t, "up")
