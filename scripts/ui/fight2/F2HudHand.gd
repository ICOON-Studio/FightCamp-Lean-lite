extends Control
## FIGHT2PORT3B: the hand (hud.mjs face + the #hand part): every card with its painting, its price now, the damage or the Lock it
## would add NOW (F2Peek.peek), its name and its words for where he is, why it cannot be played ON the card, the Deep Breath warning
## ON the card; pointing at a card lights the cards it would make better and writes how on them (F2Peek.helps).
## Difference from the page: with 8 or more cards the cards get narrower, so none covers the next one's price or name.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const TOP := 770.0
const H := 296.0
const LIFT := 12.0
const ASK_LIFT := 14.0
const DIM := 0.42

var scr = null                 # F2Screen
var cards := {}                # u -> the card's Button
var _peeks := {}               # (log length, u) -> what F2Peek said: a redraw while the log plays asks nothing twice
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


func render(s: Dictionary, opts: Array, main: bool, ask: bool) -> void:
	K.clear(self)
	cards = {}
	var hand: Array = s.f.A.hand
	var n := hand.size()
	if n == 0:
		return
	var w := 252.0 if n <= 7 else floorf((1880.0 - 8.0 * (n - 1)) / n)
	var gap := minf(w + 12.0, (1880.0 - w) / maxf(1.0, n - 1.0))
	var x0 := 960.0 - (gap * (n - 1) + w) / 2.0
	for i in n:
		var c: Dictionary = hand[i]
		var can := opts.any(func(o): return str(o.k) in ["card", "answer"] and int(o.u) == int(c.u))
		var o := {"off": not can, "gold": ask and can}
		if s.phase == "main" and s.turn == "A":
			var p := peek(s, c)
			o.peek = p.peek
			if main:
				if can:
					o.warn = p.trap
				else:
					o.why = Fight.blocked(s, "A", c)
		var y := TOP - (ASK_LIFT if ask and can else 0.0)
		var b := face(self, s, "A", c, Rect2(roundf(x0 + i * gap), y, w, H), o, func() -> void: scr.choose({"k": "answer" if scr.s.phase == "answer" else "card", "u": c.u}))
		b.name = "Card_%d" % int(c.u)
		cards[int(c.u)] = b
		b.set_meta("y", y)
		Tip.attach(b, func() -> Array: return Tip.card_rows(scr.s, c) if scr.s != null else [])
		b.mouse_entered.connect(_over.bind(b, c, can))
		b.mouse_exited.connect(_out.bind(b))
		if not can:
			b.gui_input.connect(_no.bind(b))


func _over(b: Button, c: Dictionary, can: bool) -> void:
	if can and not scr.instant:
		b.z_index = 1
		b.create_tween().tween_property(b, "position:y", float(b.get_meta("y")) - LIFT, 0.14)
	light(c)


func _out(b: Button) -> void:
	dark()
	if b.z_index == 1:
		b.z_index = 0
		b.create_tween().tween_property(b, "position:y", float(b.get_meta("y")), 0.14)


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
		var px := K.fit(say, 20, r.size.x - 14.0, K.BIG, 13)
		var strip := K.box(b, Rect2(2, r.size.y - 33, r.size.x - 4, 31), K.GOLD)
		strip.name = "Help"
		K.word(strip, say, px, K.INK, Rect2(4, 0, r.size.x - 12, 31), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		var rim := K.box(b, r, K.CLEAR, K.GOLD, 3, 6)
		rim.name = "HelpRim"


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
	if not (e is InputEventMouseButton and e.pressed and e.button_index == MOUSE_BUTTON_LEFT) or not scr.live:
		return
	var x := b.position.x
	if b.has_meta("x"):
		x = float(b.get_meta("x"))
	b.set_meta("x", x)
	var tw := b.create_tween()
	for d in [-7.0, 7.0, -7.0, 7.0, 0.0]:
		tw.tween_property(b, "position:x", x + d, 0.05)


# ---- one card ----------------------------------------------------------------------------------------------------------
## o: {off, gold, peek, why, warn}. The whole card is the button; its parts are named (Cost, Dmg, Lock, Name, Why, Warn).
static func face(parent: Node, s: Dictionary, w: String, c: Dictionary, r: Rect2, o: Dictionary, cb: Callable) -> Button:
	var t: Dictionary = Text.card(c.id)
	var at: String = Fight.where(s, w)
	var pk: Dictionary = o.get("peek", {})
	var price: int = int(pk.cost) if not pk.is_empty() else Fight.cost(s, w, c)
	var off: bool = o.get("off", false)
	var b := K.button(parent, "Card", r, cb, {"bg": K.CARD, "rim": K.GOLD if o.get("gold", false) else K.RIM, "bw": 2, "radius": 6, "off": off, "off_a": 1.0})
	b.clip_contents = true
	var a := DIM if off else 1.0
	var wd := r.size.x
	var col := K.style_col(t.art)
	var pic_h := 106.0
	K.box(b, Rect2(0, 0, wd, 6), col)
	K.picture(b, Rect2(2, 6, wd - 4, pic_h), K.pic(c.id, at)).modulate.a = a
	var cheap := price < int(t.cost)
	var co := K.box(b, Rect2(8, 12, 40, 40), K.BREATH if cheap else K.PANEL, K.BREATH, 2, 20)
	co.name = "Cost"
	K.word(co, str(price), 30, K.INK if cheap else K.BREATH, Rect2(0, 1, 40, 40), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	_number(b, s, pk, wd)
	# why it cannot be played / what it would cost him, at the foot of the card: the card's words end above it
	var foot := 0.0
	var why = o.get("why")
	var warn = o.get("warn")
	if why != null or warn != null:
		var say := str(why) if why != null else str(warn)
		foot = K.wrap_h(say, 14, wd - 20) + 11.0
		var strip := K.box(b, Rect2(2, r.size.y - foot - 2, wd - 4, foot), K.WHY_BG)
		strip.name = "Why" if why != null else "Warn"
		K.word(strip, say, 14, K.WHY if why != null else K.WARN, Rect2(8, 4, wd - 20, foot), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	var nm := str(Text.name(c.id, at)) + ("+" if c.get("up", false) else "")
	var nl := K.word(b, nm, K.fit(nm, 28, wd - 18), K.TXT, Rect2(9, pic_h + 11, wd - 18, 28), K.BIG)
	nl.name = "Name"
	nl.modulate.a = a
	var ty := K.layer(b, "Type")
	ty.modulate.a = a
	var range_: String = "  " + str(t.where) if s.ground == null and str(t.type) != "Answer" and not str(t.where) in ["-", "any"] else ""
	K.inline(ty, [[str(t.type), col], [range_, K.MUT]], 14, Rect2(9, pic_h + 39, wd - 18, 18), K.SEMI)
	var says := Text.says(t, at)
	var na := says == "-"
	if na:
		says = "Nothing from underneath" if at == "under" else ("Nothing on the ground" if s.ground != null else "Only on the ground")
	var top := pic_h + 61.0
	var room := r.size.y - top - foot - 4.0
	var px := 17
	while px > 13 and K.wrap_h(says, px, wd - 18) > room:
		px -= 1
	var tl := K.word(b, says, px, K.MUT if na else K.TXT, Rect2(9, top, wd - 18, room), K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
	tl.name = "Words"
	tl.modulate.a = a
	return b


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
	var bw := maxf(K.width(big, 46, K.BIG), K.width(small, 13) if small != "" else 0.0) + 18.0
	var p := K.box(b, Rect2(wd - bw - 8, 10, bw, 48.0 + (17.0 if small != "" else 0.0)), K.LOCK_BOX if lock > 0 else K.DMG_BOX, K.CLEAR, 0, 4)
	p.name = "Lock" if lock > 0 else "Dmg"
	K.word(p, big, 46, K.WHITE, Rect2(9, 2, bw - 16, 46), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	if small != "":
		K.word(p, small, 13, K.WHITE, Rect2(9, 46, bw - 16, 16), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
