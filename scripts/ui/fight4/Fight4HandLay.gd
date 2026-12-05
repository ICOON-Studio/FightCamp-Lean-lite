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
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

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
static var key := ""                 # KICKUI1 bug 9: the build this hand belongs to (round.exchange); Fight4Hand sets it
static var pin := {}                 # {key, order: [ids], zones: [zone keys], n, step} - the hand's places while one combination is built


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
## HUDC6 (critic 5 item 6: "the hand changes shape ... one hand layout, always one row"): ONE ROW, every card the same size
## (W x H, never under 150 wide); head / body shown by a small tag over each card (HEAD red, BODY orange, ...), the cards of a
## zone side by side; too many for the row: they overlap like a held fan (the one under the mouse rises - Kit.card), never a
## second row. A tag click (or his head / body on his figure) shows only that zone, again: all.
static func lay(h: Control, cards: Array) -> void:
	var groups := {}
	var far: Array = []
	var fixed: Array = []
	var same: bool = lit == "" and key != "" and str(pin.get("key", "")) == key   # KICKUI1 bug 9 (owner: "the second click lands on a different card")
	for o in cards:
		if not o.has("zone"):
			fixed.append(o)
		elif o.get("far", false) and str(o.get("used", "")) == "" and not (same and (pin.order as Array).has(str(o.get("id", "")))):
			far.append(o)
		else:
			if not groups.has(o.zone):
				groups[o.zone] = []
			groups[o.zone].append(o)
	if lit != "" and not groups.has(lit):
		lit = ""
	var row: Array = []   # [card, zone, first of its zone, zone size]
	var zs: Array = ZONES.duplicate()
	if same:   # the places of the build's first draw: its zone order, its card order; a card a step brought in comes last
		var zk = func(z): return (pin.zones as Array).find(z[0]) if (pin.zones as Array).has(z[0]) else 99
		zs.sort_custom(func(a, b): return zk.call(a) < zk.call(b))
		for g in groups:
			var ok = func(o): return (pin.order as Array).find(str(o.get("id", ""))) if (pin.order as Array).has(str(o.get("id", ""))) else 999
			(groups[g] as Array).sort_custom(func(a, b): return ok.call(a) < ok.call(b))
	for z in zs:
		if groups.has(z[0]) and (lit == "" or lit == z[0]):
			var list: Array = groups[z[0]]
			for i in list.size():
				row.append([list[i], z, i == 0, list.size()])
	var rest := fixed.size() * (W + COL_GAP) + ((CHIP + COL_GAP) if far.size() else 0.0)
	var room := h.size.x - rest
	var n := row.size()
	var step := W + GAP
	var mode := "full"
	if n > 1 and n * W + (n - 1) * GAP > room:
		mode = "fan"
		step = floorf((room - W) / float(n - 1))
	if same and int(pin.get("n", -1)) == n:
		step = float(pin.step)
		mode = str(pin.mode)
	elif lit == "" and key != "":
		var ids: Array = []
		var zl: Array = []
		for r in row:
			ids.append(str(r[0].get("id", "")))
			if not zl.has(r[1][0]):
				zl.append(r[1][0])
		if same:
			for i in ids:
				if not (pin.order as Array).has(i):
					(pin.order as Array).append(i)
			pin.n = n
			pin.step = step
			pin.mode = mode
		else:
			pin = {"key": key, "order": ids, "zones": zl, "n": n, "step": step, "mode": mode}
	h.set_meta("hand_mode", mode)
	var y0 := TOP + HEAD_H + 4.0
	var x := 0.0
	for i in n:
		var o: Dictionary = row[i][0]
		var z: Array = row[i][1]
		var c := Kit.card(o, Vector2(W, H))
		c.position = Vector2(x, y0)
		c.name = "Card_" + str(o.get("id", i))
		c.set_meta("zone", z[0])
		h.add_child(c)
		_tag(h, Vector2(x, TOP), str(z[1]), str(z[0]), row[i][2], int(row[i][3]))
		x += step
	x = (x - step + W + COL_GAP) if n else 0.0
	if far.size():
		_chip(h, Rect2(x, y0, CHIP, H), far)
		x += CHIP + COL_GAP
	for o in fixed:
		var c := Kit.card(o, Vector2(W, H))
		c.position = Vector2(x, y0)
		c.name = "Card_" + str(o.get("id", ""))
		h.add_child(c)
		x += W + COL_GAP


const TAG_COL := {"head": Palette.F4_FF4A4A, "body": Palette.F4_FF9A3C, "legs": Palette.F4_3CCF7A, "clinch": Palette.F4_C58CFF, "ground": Palette.F4_5AA0FF}


## the small zone tag over a card; the first of its zone carries the zone's metas (tests: zone_col, zone_n) and the help
static func _tag(h: Control, at: Vector2, word: String, z: String, first: bool, n: int) -> void:
	var on := lit == z
	var p := Kit.box(h, Rect2(at, Vector2(58, HEAD_H - 2.0)), Kit.GOLD if on else TAG_COL.get(z, Kit.DIM), Kit.CLEAR, 2)
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	p.mouse_default_cursor_shape = Control.CURSOR_POINTING_HAND
	Kit.put(p, word, 14, Kit.INK, Rect2(0, 0, 58, HEAD_H - 2.0), HORIZONTAL_ALIGNMENT_CENTER, "bold")
	if first:
		p.name = "Zone_" + z
		p.set_meta("zone_col", z)
		p.set_meta("zone_n", n)
	Kit.help(p, "# %s\nCARDS|%d\n- Click: only these cards (again: all)." % [word.capitalize(), n], "up")
	p.gui_input.connect(func(e: InputEvent) -> void:
		if e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT:
			Kit.click()
			light(z))


static func _chip(h: Control, r: Rect2, far: Array) -> void:
	var p := Kit.box(h, r, Palette.F4_0B1020, Palette.F4_RGBA_100_54_50_47, 4, 2)
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	p.name = "OutOfRange"
	p.set_meta("far_n", far.size())
	Kit.put(p, str(far.size()), 34, Palette.F4_CARDSEAT_DMG, Rect2(0, r.size.y * 0.5 - 52, r.size.x, 40), HORIZONTAL_ALIGNMENT_CENTER, "display")
	var l := Kit.wrap_text(p, "OUT OF RANGE", 15, Palette.F4_FF8A80, Rect2(4, r.size.y * 0.5 - 10, r.size.x - 8, 44), "bold")
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	var t := "# Out of range from here\nCANNOT USE THEM|step in first|red"
	for o in far:
		t += "\n%s|needs %s" % [str(o.get("name", "")), str(o.get("needs", ""))]
	Kit.help(p, t, "up")


## HUDC2: a step move (moved from Fight4Hand.gd by NIGHTRED598, the 500-line rule) as a real button - a green slanted slab, an arrow (back points back), the name big, where it takes you small
static func step_button(word: String, small: String, x: String, on: bool, cb: Callable, tip: String) -> Button:
	var bg := Palette.F4_CARDSEAT_STAM if on else Palette.F4_2A3242
	var ink := Palette.F4_0B1A10 if on else Palette.F4_8590A8
	var b := Kit.button("", 14, bg, ink, cb, tip)
	for sname in ["normal", "focus"]:
		b.add_theme_stylebox_override(sname, Kit.slab_style(bg))
	b.add_theme_stylebox_override("hover", Kit.slab_style(bg.lightened(0.18), Palette.F4_WHITE, 2))
	b.add_theme_stylebox_override("pressed", Kit.slab_style(bg.darkened(0.15)))
	b.add_theme_stylebox_override("disabled", Kit.slab_style(bg))
	b.disabled = not on
	var arrow := Polygon2D.new()   # a block arrow, 22 px
	var pts := [Vector2(0, 7), Vector2(12, 7), Vector2(12, 0), Vector2(22, 11), Vector2(12, 22), Vector2(12, 15), Vector2(0, 15)]
	var poly := PackedVector2Array()
	for p in pts:
		poly.append(Vector2(22.0 - p.x, p.y) if x == "back" else p)
	arrow.polygon = poly
	arrow.color = ink
	arrow.position = Vector2(16, 12)
	b.add_child(arrow)
	Kit.put(b, word, 22, ink, Rect2(46, -1, 300, 26), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	Kit.put(b, small, 14, Kit.RED.darkened(0.1) if not on else ink, Rect2(46, 21, 300, 18), HORIZONTAL_ALIGNMENT_LEFT, "semi")   # HUDC5: inside the 40 px button
	b.set_meta("step", x)
	b.resized.connect(func():   # the words fit the button (ellipsis, never past its edge)
		for ch in b.get_children():
			if ch is Label:
				(ch as Label).size.x = maxf(40.0, b.size.x - 56.0))
	return b
