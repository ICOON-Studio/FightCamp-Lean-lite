extends Control
## F2LAYOUT2 (hud.mjs face + the #hand part; layout.css #hand): the hand as ONE LOW ROW along the bottom - every card's painting, its
## price now, the damage or the Lock it would add now (F2Peek.peek), its name and first words, why it cannot be played or what it does
## against this attack ON the card. On his turn the card he points at STANDS UP with its whole text; the cards it would make better
## light up and say how. While he answers no card stands up: it would cover the question (its words open on the left edge).
## The cards to choose from (Patience, Switch the Attack) lie here too, in the hand's place.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Says := preload("res://scripts/ui/fight2/F2HudSays.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const FOOT := 1072.0
const H := 158.0
const UP := Vector2(250, 266)
const ROOM := 1440.0          # the hand ends where the buttons start
const ROOM_PICK := 1880.0
const MANY := 170.0           # a card narrower than this has no room for its words
const DIM := 0.45

var scr = null                # F2Screen
var cards := {}               # u -> the card's Button
var _peeks := {}              # (log length, u) -> what F2Peek said: a redraw while the log plays asks nothing twice
var _peek_at := -1


func build(screen) -> void:
	name = "Hand"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)


func peek(s: Dictionary, c: Dictionary) -> Dictionary:
	if _peek_at != s.log.size():
		_peek_at = s.log.size()
		_peeks = {}
	if not _peeks.has(c.u):
		_peeks[c.u] = {"peek": Peek.peek(s, "A", c), "trap": Peek.trap(s, "A", c)}
	return _peeks[c.u]


func forget() -> void:
	_peek_at = -1


func render(s: Dictionary, opts: Array, main: bool, ask: bool, pick: bool) -> void:
	K.clear(self)
	cards = {}
	if s.over != null:
		return
	var f: Dictionary = s.f.A
	var list: Array = (s.pend.from as Array).map(func(u): return Says.find(f, int(u))).filter(func(c): return not c.is_empty()) if pick else f.hand
	var n := list.size()
	if n == 0:
		return
	var room := ROOM_PICK if pick else ROOM
	var w := minf(220.0 if pick else 226.0, floorf((room - 8.0 * (n - 1)) / n))
	var x0 := 20.0 + (room - (n * (w + 8.0) - 8.0)) / 2.0
	for i in n:
		var c: Dictionary = list[i]
		var u := int(c.u)
		var o := {"many": w < MANY}
		if pick:
			o.gold = true
		else:
			_about(s, opts, main, ask, c, o)
		var r := Rect2(roundf(x0 + i * (w + 8.0)), FOOT - H, w, H)
		var b := face(self, s, "A", c, r, o, func() -> void: scr.choose({"k": "pick", "u": u} if scr.s.phase == "pick" else {"k": "answer" if scr.s.phase == "answer" else "card", "u": u}))
		b.name = ("Pick_%d" if pick else "Card_%d") % u
		b.set_meta("rect", r)
		cards[u] = b
		Tip.attach(b, _words.bind(c, o), "left")
		b.mouse_entered.connect(_over.bind(b, c, o, main))
		b.mouse_exited.connect(_out.bind(b, c, o))
		if o.get("off", false):
			b.gui_input.connect(_no.bind(b))


## what stands on a card of the hand now: {off, gold, peek, why | warn | good}
func _about(s: Dictionary, opts: Array, main: bool, ask: bool, c: Dictionary, o: Dictionary) -> void:
	var can := opts.any(func(x): return str(x.k) in ["card", "answer"] and int(x.u) == int(c.u))
	var t: Dictionary = Text.card(c.id)
	o.off = not can
	o.gold = ask and can
	if s.phase == "main" and s.turn == "A":
		var p := peek(s, c)
		o.peek = p.peek
		if main and can:
			o.warn = p.trap
		elif main and Text.says(t, Fight.where(s, "A")) != "-":
			o.why = Fight.blocked(s, "A", c)
	if ask and str(t.type) == "Answer" and str(s.pend.kind) != "feint":
		o.merge(Says.answer(s, c), true)


## the words on the left edge: what it would do now first, then why not / what it does against this attack, then everything else
func _words(c: Dictionary, o: Dictionary) -> Array:
	var s = scr.s
	if s == null:
		return []
	var note = null
	if s.phase == "main" and str(Text.card(c.id).type) != "Answer":
		note = Fight.blocked(s, "A", c)
	else:
		for k in ["why", "warn", "good"]:
			note = o.get(k) if note == null else note
	return Tip.card_rows(s, c, Says.aim_says(s, scr.v, Says.aim(s, c)) if scr.live else "", note)


func _over(b: Button, c: Dictionary, o: Dictionary, main: bool) -> void:
	if not main or not scr.live:
		return
	var r: Rect2 = b.get_meta("rect")
	b.set_meta("up", true)
	b.move_to_front()
	b.position = Vector2(clampf(r.get_center().x - UP.x / 2.0, 20.0, 20.0 + ROOM - UP.x), FOOT - UP.y)
	b.size = UP
	var big := o.duplicate()
	big.up = true
	_fill(b, scr.s, "A", c, big)
	light(c)
	scr.hud.aim(Says.aim(scr.s, c))


func _out(b: Button, c: Dictionary, o: Dictionary) -> void:
	dark()
	scr.hud.aim({})
	if not b.has_meta("up") or scr.s == null:
		return
	b.remove_meta("up")
	var r: Rect2 = b.get_meta("rect")
	b.position = r.position
	b.size = r.size
	_fill(b, scr.s, "A", c, o)


## the cards this one would make better light up and say how
func light(c: Dictionary) -> void:
	dark()
	var s = scr.s
	if s == null or not scr.live or s.phase != "main" or s.turn != "A":
		return
	var h: Dictionary = Peek.helps(s, "A", c)
	for u in h:
		var b = cards.get(int(u))
		if b == null:
			continue
		var r := Rect2(Vector2.ZERO, b.size)
		var say := ", ".join(PackedStringArray(h[u]))
		var rim := K.box(b, r, K.CLEAR, K.GOLD, 2, 6)
		rim.name = "HelpRim"
		if b.get_node_or_null("Why") != null and not h[u].has("can be played"):
			continue   # cheaper, but it still cannot be played: the reason stays
		var px := K.fit(say, 19, r.size.x - 14.0, K.BIG, 11)
		var h_ := 34.0   # over the reason that stands there, and the words' second line
		for k in ["Why", "Warn"]:
			var note: Control = b.get_node_or_null(k)
			h_ = maxf(h_, note.size.y) if note != null else h_
		var strip := K.box(b, Rect2(2, r.size.y - h_ - 2, r.size.x - 4, h_), K.GOLD)
		strip.name = "Help"
		K.word(strip, say, px, K.INK, Rect2(4, 0, r.size.x - 12, h_), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)


func dark() -> void:
	for u in cards:
		var b = cards[u]
		if not is_instance_valid(b):
			continue
		for k in ["Help", "HelpRim"]:
			var x: Node = b.get_node_or_null(k)
			if x != null:
				b.remove_child(x)
				x.queue_free()


## a click on a card that cannot be played shakes it
func _no(e: InputEvent, b: Button) -> void:
	if not (e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT) or not scr.live or b.has_meta("shakes"):
		return
	var x := b.position.x
	b.set_meta("shakes", true)
	var tw := b.create_tween()
	for d in [-7.0, 7.0, -7.0, 7.0, 0.0]:
		tw.tween_property(b, "position:x", x + d, 0.05)
	tw.tween_callback(b.remove_meta.bind("shakes"))


# ---- one card ----------------------------------------------------------------------------------------------------------
## o: {off, gold, peek, why, warn, good, up, many}. The whole card is the button; its parts are named (Cost, Dmg, Lock, Name, Why ...).
static func face(parent: Node, s: Dictionary, w: String, c: Dictionary, r: Rect2, o: Dictionary, cb: Callable) -> Button:
	var b := K.button(parent, "Card", r, cb, {"bg": K.CARD, "rim": K.RIM, "bw": 2, "radius": 6, "off": o.get("off", false), "off_a": 1.0})
	b.clip_contents = true
	_fill(b, s, w, c, o)
	return b


static func _fill(b: Button, s: Dictionary, w: String, c: Dictionary, o: Dictionary) -> void:
	K.clear(b)
	var t: Dictionary = Text.card(c.id)
	var at: String = Fight.where(s, w)
	var pk: Dictionary = o.get("peek", {})
	var price: int = int(pk.cost) if not pk.is_empty() else Fight.cost(s, w, c)
	var up: bool = o.get("up", false)
	var a := DIM if o.get("off", false) and not up else 1.0
	var sz := b.size
	var rim := K.WHITE if up else (K.GOLD if o.get("gold", false) else K.RIM)
	for st in ["normal", "focus", "disabled"]:
		b.add_theme_stylebox_override(st, K.flat(K.CARD, rim, 2, 6))
	var inner := sz.x - 18.0
	# its foot: why not, what it would cost him, or what it does against this attack
	var foot := _note(b, sz, o)
	# its words, measured first: a card that stands up gives its painting what they leave
	var says := Text.says(t, at)
	var na := says == "-"
	if na:
		says = "Nothing from underneath" if at == "under" else ("Nothing on the ground" if s.ground != null else "Only on the ground")
	var plus := "+ " + str(t.up) if c.get("up", false) and not na else ""
	var px := 16 if up else 15
	var lh := px + 2
	var pic_h := 54.0
	if up:
		while px > 12 and (K.count(says, px, inner) + (K.count(plus, px, inner) if plus != "" else 0)) * (px + 2) > sz.y - 6.0 - 40.0 - 54.0 - foot:
			px -= 1
		lh = px + 2
		pic_h = clampf(sz.y - 6.0 - 54.0 - foot - 8.0 - (K.count(says, px, inner) + (K.count(plus, px, inner) if plus != "" else 0)) * lh, 40.0, 80.0)
	K.picture(b, Rect2(2, 6, sz.x - 4, pic_h), K.pic(c.id, at)).modulate.a = a
	K.box(b, Rect2(0, 0, sz.x, 6), K.WHITE if up else (K.GOLD if o.get("gold", false) else K.style_col(t.art)))
	_price(b, price, int(t.cost))
	_number(b, s, pk, sz.x)
	var y := 6.0 + pic_h + 4.0
	var nm := str(Text.name(c.id, at)) + ("+" if c.get("up", false) else "")
	var big := 28 if up else (21 if o.get("many", false) else 23)
	var nl := K.word(b, nm, K.fit(nm, big, inner), K.TXT, Rect2(9, y, inner, big), K.BIG)
	nl.name = "Name"
	nl.modulate.a = a
	y += big
	_type(b, s, t, nm.trim_suffix("+") != str(t.name), Rect2(9, y, inner, 16), a)
	y += 17.0
	var left := floori((sz.y - 2.0 - foot - y) / lh)
	if o.get("many", false) and not up or left < 1:
		return
	var tl := K.word(b, says, px, K.MUT if na else K.TXT, Rect2(9, y, inner, 10), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	tl.name = "Words"
	tl.modulate.a = a
	var used := K.lines(tl, lh, left)
	if plus != "" and left > used:
		var pl := K.word(b, plus, px, K.GOLD, Rect2(9, y + used * lh, inner, 10), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		pl.modulate.a = a
		K.lines(pl, lh, left - used)


## the strip at the foot of a card; returns how high it is
static func _note(b: Button, sz: Vector2, o: Dictionary) -> float:
	for d in [["why", "Why", K.WHY, K.WHY_BG], ["warn", "Warn", K.WARN, K.WHY_BG], ["good", "Good", K.GOOD_INK, K.GOOD_BG]]:
		var t = o.get(d[0])
		if t == null:
			continue
		var l := K.word(null, str(t), 14, d[2], Rect2(7, 3, sz.x - 18, 10), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		var h := K.lines(l, 16) * 16.0 + 7.0
		var strip := K.box(b, Rect2(2, sz.y - h - 2, sz.x - 4, h), d[3])
		strip.name = d[1]
		strip.add_child(l)
		return h
	return 0.0


static func _price(b: Button, price: int, base: int) -> void:
	var cheap := price < base
	var co := K.box(b, Rect2(8, 12, 40, 40), K.BREATH if cheap else K.PANEL, K.DMG if price > base else K.BREATH, 2, 20)
	co.name = "Cost"
	K.word(co, str(price), 30, K.INK if cheap else (K.DMG if price > base else K.BREATH), Rect2(0, 1, 40, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	if price != base:
		var t := "was %d" % base
		var was := K.box(b, Rect2(52, 17, K.width(t, 14) + 14.0, 22), K.PANEL, K.CLEAR, 0, 4)
		was.name = "Was"
		K.word(was, t, 14, K.TXT, Rect2(6, 0, was.size.x - 8, 22))


## what kind of card it is, from where, and its own name when it goes by another one here: "Attack mid (Armbar)"
static func _type(b: Button, s: Dictionary, t: Dictionary, other: bool, r: Rect2, a: float) -> void:
	var ty := K.layer(b, "Type")
	ty.modulate.a = a
	var kind := K.word(ty, str(t.type), 13, K.style_col(t.art), Rect2(r.position, Vector2(K.width(str(t.type), 13) + 4.0, r.size.y)))
	var rest := str(t.where) if s.ground == null and str(t.type) != "Answer" and not str(t.where) in ["-", "any"] else ""
	if other:
		rest += (" " if rest != "" else "") + "(%s)" % str(t.name)
	if rest != "":
		var x := kind.size.x + 1.0
		K.trim(K.word(ty, rest, 13, K.MUT, Rect2(r.position.x + x, r.position.y, r.size.x - x, r.size.y)))


## the big number: the Lock it adds, or the damage it does, now
static func _number(b: Button, s: Dictionary, pk: Dictionary, wd: float) -> void:
	var lock := int(pk.get("lock", 0))
	var dmg := int(pk.get("dmg", 0))
	if lock == 0 and dmg == 0:
		return
	var big := "+%d" % lock if lock > 0 else str(dmg)
	var small := ""
	if lock > 0:
		small = "TAP" if int(pk.lockAt) >= int(s.R.lock) else "Lock %d to %d" % [int(pk.lockAt) - lock, int(pk.lockAt)]
	elif pk.crit:
		small = "sure crit"
	elif pk.sure:
		small = "no answer"
	var bw := maxf(K.width(big, 40, K.BIG), K.width(small, 13) if small != "" else 0.0) + 18.0
	var p := K.box(b, Rect2(wd - bw - 7, 10, bw, 40.0 + (15.0 if small != "" else 0.0)), K.LOCK_BOX if lock > 0 else K.DMG_BOX, K.CLEAR, 0, 4)
	p.name = "Lock" if lock > 0 else "Dmg"
	K.word(p, big, 40, K.WHITE, Rect2(8, 1, bw - 16, 40), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	if small != "":
		K.word(p, small, 13, K.WHITE, Rect2(8, 38, bw - 15, 15), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
