extends RefCounted
## FIGHT2PORT3B: the cards as the menus show them - the small card (screens.mjs / run.mjs mini), the big one to take (run.mjs big),
## the card he points at in words (#cd), the numbers with + and -, the perks to pick. Used by F2Menus and F2RunScreens.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const MINI_H := 138.0


## a small card: painting, price, name. o: {n, on, up, fresh, dead}; dead = it is only read, not pressed
static func mini(parent: Node, id: String, card: String, r: Rect2, o: Dictionary, cb: Callable, read: Callable) -> Button:
	var t: Dictionary = Text.card(card)
	var b := K.button(parent, id, r, cb, {"bg": K.CARD, "rim": K.GOLD if o.get("on", false) else K.RIM, "bw": 2, "radius": 0})
	b.clip_contents = true
	if o.get("dead", false):
		b.mouse_default_cursor_shape = Control.CURSOR_ARROW
		b.add_theme_stylebox_override("hover", b.get_theme_stylebox("normal"))
		b.add_theme_stylebox_override("pressed", b.get_theme_stylebox("normal"))
	K.box(b, Rect2(0, 0, r.size.x, 5), K.style_col(t.art))
	K.picture(b, Rect2(2, 5, r.size.x - 4, r.size.y - 54), K.pic(card))
	var co := K.box(b, Rect2(5, 8, 26, 26), K.PANEL, K.CLEAR, 0, 13)
	K.word(co, str(int(t.cost)), 20, K.BREATH, Rect2(0, 1, 26, 26), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	if o.get("fresh", false):
		var nw := K.box(b, Rect2(r.size.x - 42, 5, 40, 22), K.GOLD)
		K.word(nw, "NEW", 17, K.INK, Rect2(0, 1, 40, 22), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	var nm := str(t.name) + ("+" if o.get("up", false) else "") + (" x%d" % int(o.n) if int(o.get("n", 1)) > 1 else "")
	var px := 18
	while px > 13 and K.wrap_h(nm, px, r.size.x - 12, K.BIG, -3) > 42.0:
		px -= 1
	var l := K.word(b, nm, px, K.TXT, Rect2(7, r.size.y - 46, r.size.x - 12, 44), K.BIG, HORIZONTAL_ALIGNMENT_LEFT, true)
	l.add_theme_constant_override("line_spacing", -3)
	b.mouse_entered.connect(read)
	return b


## a card offered after a win, big enough to read
static func big(parent: Node, id: String, card: String, r: Rect2, on: bool, cb: Callable, read: Callable) -> Button:
	var t: Dictionary = Text.card(card)
	var col := K.style_col(t.art)
	var b := K.button(parent, id, r, cb, {"bg": K.CARD, "rim": K.GOLD if on else K.RIM, "bw": 5 if on else 2, "radius": 6})
	b.clip_contents = true
	K.picture(b, Rect2(5, 8, r.size.x - 10, 150), K.pic(card))
	K.box(b, Rect2(5, 5, r.size.x - 10, 6), col)
	var co := K.box(b, Rect2(11, 17, 40, 40), K.PANEL, K.BREATH, 2, 20)
	K.word(co, str(int(t.cost)), 30, K.BREATH, Rect2(0, 1, 40, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	K.word(b, str(t.name), K.fit(str(t.name), 28, r.size.x - 24), K.TXT, Rect2(12, 164, r.size.x - 24, 30), K.BIG)
	K.word(b, "%s, %s" % [t.type, K.artn(t.art)], 14, col, Rect2(12, 195, r.size.x - 24, 18))
	var says := str(t.feet) if str(t.feet) != "-" else str(t.ground)
	K.word(b, says, 17, K.TXT, Rect2(12, 218, r.size.x - 24, r.size.y - 226), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	b.mouse_entered.connect(read)
	return b


## cards in rows; `each` = func(i, rect)
static func grid(n: int, at: Vector2, w: float, cols: int, each: Callable, h: float = MINI_H) -> float:
	var cw := (w - 8.0 * (cols - 1)) / cols
	for i in n:
		each.call(i, Rect2(at.x + (i % cols) * (cw + 8.0), at.y + floori(float(i) / cols) * (h + 8.0), cw, h))
	return at.y + ceili(float(n) / cols) * (h + 8.0)


# ---- the card he points at, in words -----------------------------------------------------------------------------------
static func read(host: Control, rows: Array, px: int = 19) -> void:
	K.clear(host)
	K.rich(host, Rect2(Vector2.ZERO, host.size), rows, px, 23)


static func hint(host: Control, t: String, bad: bool = false) -> void:
	read(host, [["why" if bad else "t", t]])


## the fighter screen's reading (feet, top, underneath, the label, goes with)
static func rows_build(id: String) -> Array:
	var t: Dictionary = Text.card(id)
	var out: Array = [["h", str(t.name), "%s, %d breath, %s" % [t.type, int(t.cost), K.artn(t.art)]]]
	if str(t.feet) != "-":
		out.append(["lab", "On the feet", str(t.feet)])
	for p in [["top", "On top"], ["under", "Underneath"]]:
		var w := Text.says(t, p[0])
		if w != "-":
			var nm := str(Text.name(id, p[0]))
			out.append(["lab", p[1], (nm + ". " if nm != str(t.name) else "") + w])
	out.append(["lab", str(t.type), str(Text.label(t.type))])
	out.append(["lab", "Goes with", str(t.goes)])
	return out


## the run's reading (feet, ground, what a stronger one gains)
static func rows_run(id: String, up: bool) -> Array:
	var t: Dictionary = Text.card(id)
	var out: Array = [["h", str(t.name) + ("+" if up else ""), "%s, %d breath, %s" % [t.type, int(t.cost), K.artn(t.art)]]]
	if str(t.feet) != "-":
		out.append(["lab", "On the feet", str(t.feet)])
	if str(t.ground) != "-":
		out.append(["lab", "On the ground", str(t.ground)])
	out.append(["has" if up else "lab", "Stronger" if up else "Made stronger", str(t.up)])
	out.append(["lab", str(t.type), str(Text.label(t.type))])
	out.append(["lab", "Goes with", str(t.goes)])
	return out


# ---- the numbers and the perks -----------------------------------------------------------------------------------------
## five rows: name, -, the number, +, what it does. can_dn / can_up = func(key) -> bool; step = func(key, +1 / -1)
static func numbers(parent: Node, at: Vector2, w: float, keys: Array, attrs: Dictionary, can_dn: Callable, can_up: Callable, step: Callable) -> float:
	var y := at.y
	for i in keys.size():
		var k: String = str(keys[i])
		var a: Array = Text.attrs()[i]
		K.word(parent, str(a[0]), 24, K.TXT, Rect2(at.x, y, 150, 40), K.BIG)
		K.says(parent, "Dn_" + k, Rect2(at.x + 154, y + 3, 46, 34), "-", "", 24, func() -> void: step.call(k, -1), {"off": not can_dn.call(k)})
		K.word(parent, str(4 + int(attrs.get(k, 0))), 32, K.GOLD, Rect2(at.x + 208, y, 44, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		K.says(parent, "Up_" + k, Rect2(at.x + 260, y + 3, 46, 34), "+", "", 24, func() -> void: step.call(k, 1), {"off": not can_up.call(k)})
		var says := str(a[2])
		K.word(parent, says, 17, K.MUT, Rect2(at.x + 316, y + (40.0 - K.wrap_h(says, 17, w - 316)) / 2.0, w - 316, 44), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		y += 50.0
	return y


## the perks a style may pick
static func perks_of(art: String) -> Array:
	return Text.perks().filter(func(p): return str(p[1]).contains(K.artn(art)) or str(p[1]).contains("Any"))


static func perks(parent: Node, at: Vector2, w: float, list: Array, on: String, pick: Callable) -> float:
	var cw := (w - 6.0) / 2.0
	var y := at.y
	for i in range(0, list.size(), 2):
		var h := 0.0
		for j in [i, i + 1]:
			if j < list.size():
				h = maxf(h, K.wrap_h(str(list[j][2]), 16, cw - 22) + 40.0)
		for j in [i, i + 1]:
			if j >= list.size():
				continue
			var nm := str(list[j][0])
			var b := K.button(parent, "Perk_" + nm.replace(" ", "_"), Rect2(at.x + (j - i) * (cw + 6.0), y, cw, h), func() -> void: pick.call(nm), {"on": nm == on})
			K.word(b, nm, 23, K.TXT, Rect2(10, 5, cw - 20, 26), K.BIG)
			K.word(b, str(list[j][2]), 16, K.TXT, Rect2(10, 32, cw - 20, h - 34), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		y += h + 6.0
	return y
