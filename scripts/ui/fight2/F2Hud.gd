extends Control
## FIGHT2PORT3B: everything drawn around the men (hud.mjs hud): the two fighters and the middle (F2HudMen), the FIGHT LOG always
## open, HIS HAND after Read Him, this turn's tiles, the ask / pick boxes (F2HudAsk), the buttons that are not cards, the hand
## (F2HudHand), the "No card to play now" line with its reasons, the piles, Speed / How it plays / Leave.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Men := preload("res://scripts/ui/fight2/F2HudMen.gd")
const Hand := preload("res://scripts/ui/fight2/F2HudHand.gd")
const Ask := preload("res://scripts/ui/fight2/F2HudAsk.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const KEEP := 90          # the log's last lines
const ACTS := Rect2(1360, 652, 540, 92)
const CHAIN := Rect2(20, 652, 1330, 92)

var scr = null
var men: Control
var hand: Control
var ask: Control
var _log: VBoxContainer
var _scroll: ScrollContainer
var _said := 0
var _his: Control
var _chain: Control
var _acts: Control
var _foot: Control
var _top: Control


func build(screen) -> void:
	name = "Hud"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	K.box(self, Rect2(0, 652, 1920, 428), K.GROUND).name = "Floor"
	men = Men.new()
	add_child(men)
	men.build()
	_log_box()
	_his = K.layer(self, "HisHand")
	_chain = K.layer(self, "Chain")
	_acts = K.layer(self, "Acts")
	_foot = K.layer(self, "Foot")
	hand = Hand.new()
	add_child(hand)
	hand.build(screen)
	_top = K.layer(self, "Top")
	ask = Ask.new()
	add_child(ask)
	ask.build(screen)


func fresh() -> void:
	men.fresh()
	hand.forget()
	_said = 0
	K.clear(_log)


func render(s: Dictionary, v: Dictionary) -> void:
	var opts: Array = Fight.options(s) if scr.live else []
	var mine: bool = scr.live and Fight.actor(s) == "A"
	var main: bool = mine and s.phase == "main"
	var asks: bool = mine and s.phase == "answer"
	men.now = scr.instant
	men.render(s, v, scr.ring.s)
	scr.ring.clear_y = men.foot()
	_lines()
	_his_hand(s)
	_tiles()
	_buttons(s, opts, main, asks)
	hand.render(s, opts, main, asks)
	_under(s, opts, main)
	_system()
	ask.render(s, opts, mine)


# ---- the log, always open ----------------------------------------------------------------------------------------------
func _log_box() -> void:
	var p := K.box(self, Rect2(20, 190, 420, 446), Color(K.GROUND, 0.9), K.LINE, 1)
	p.name = "Log"
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	K.word(p, "FIGHT LOG", 20, K.MUT, Rect2(14, 8, 300, 24), K.BIG)
	_scroll = ScrollContainer.new()
	_scroll.name = "Lines"
	_scroll.position = Vector2(14, 34)
	_scroll.size = Vector2(402, 404)
	_scroll.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	p.add_child(_scroll)
	var bar := _scroll.get_v_scroll_bar()
	bar.custom_minimum_size.x = 8
	for st in ["scroll", "scroll_focus"]:
		bar.add_theme_stylebox_override(st, K.flat(K.CLEAR))
	for st in ["grabber", "grabber_highlight", "grabber_pressed"]:
		bar.add_theme_stylebox_override(st, K.flat(K.RIM, K.CLEAR, 0, 4))
	bar.changed.connect(func() -> void: _scroll.scroll_vertical = int(bar.max_value))
	_log = VBoxContainer.new()
	_log.name = "Words"
	_log.custom_minimum_size.x = 384
	_log.add_theme_constant_override("separation", 3)
	_log.mouse_filter = Control.MOUSE_FILTER_IGNORE
	_scroll.add_child(_log)


func _lines() -> void:
	var all: Array = scr.lines
	while _said < all.size():
		var d: Dictionary = all[_said]
		_said += 1
		var c := str(d.c)
		var head := c in ["ty", "th", "rnd"]
		var l := Label.new()
		l.text = str(d.t)
		l.mouse_filter = Control.MOUSE_FILTER_IGNORE
		l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		l.custom_minimum_size.x = 384
		l.add_theme_font_override("font", K.font(K.BIG if head else K.SEMI))
		l.add_theme_font_size_override("font_size", 21 if head else 16)
		l.add_theme_constant_override("line_spacing", 0)
		l.add_theme_color_override("font_color", K.GOLD if c == "rnd" else (K.TXT if head else (K.LABEL if c == "you" else (K.WARN if c == "him" else K.TXT))))
		if head:
			var st := K.flat(K.CLEAR, K.YOU if c == "ty" else (K.HIM if c == "th" else K.CLEAR))
			st.border_width_top = 2 if c != "rnd" else 0
			st.content_margin_top = 4
			l.add_theme_stylebox_override("normal", st)
		_log.add_child(l)
	while _log.get_child_count() > KEEP:
		var old := _log.get_child(0)
		_log.remove_child(old)
		old.queue_free()


# ---- his hand, on show after Read Him ----------------------------------------------------------------------------------
func _his_hand(s: Dictionary) -> void:
	K.clear(_his)
	if not s.f.A.get("reading", false):
		return
	var h: Array = s.f.B.hand
	var p := K.box(_his, Rect2(450, 190, 200, 42 + 27 * maxi(1, h.size())), Color(K.GROUND, 0.9), K.LINE, 1)
	p.name = "His"
	K.word(p, "HIS HAND", 20, K.MUT, Rect2(14, 8, 180, 24), K.BIG)
	if h.is_empty():
		K.word(p, "He holds no cards.", 16, K.MUT, Rect2(14, 35, 180, 25))
	for i in h.size():
		var c: Dictionary = h[i]
		var row := K.box(p, Rect2(8, 35 + 27 * i, 184, 25), K.CLEAR)
		row.name = "HisCard_%d" % int(c.u)
		K.inline(row, [[str(Text.name(c.id, Fight.where(s, "B"))) + ("+" if c.up else "") + " ", K.TXT], [str(Fight.cost(s, "B", c)), K.BREATH]], 17, Rect2(6, 0, 172, 25), K.SEMI)
		Tip.attach(row, func() -> Array: return Tip.his_rows(scr.s, c) if scr.s != null else [], "side")


# ---- this turn's tiles -------------------------------------------------------------------------------------------------
func _tiles() -> void:
	K.clear(_chain)
	var mine: bool = scr.turn == "A"
	var p := K.box(_chain, CHAIN, K.CARD)
	K.edge(p, SIDE_LEFT, 6, K.YOU if mine else K.HIM)
	K.word(p, "YOUR" if mine else "HIS", 28, K.TXT, Rect2(18, 18, 76, 28), K.BIG)
	K.word(p, "TURN", 28, K.TXT, Rect2(18, 46, 76, 28), K.BIG)
	var all: Array = scr.chain
	var from := maxi(0, all.size() - 9)
	for i in range(from, all.size()):
		var c: Dictionary = all[i]
		var t := K.layer(p, "Tile_%d" % i)
		t.position = Vector2(102 + (i - from) * 120, 4)
		t.size = Vector2(112, 84)
		if c.hide:
			K.word(K.box(t, Rect2(0, 0, 112, 42), K.PIC), "?", 34, K.MUT, Rect2(0, 0, 112, 42), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		else:
			K.picture(t, Rect2(0, 0, 112, 42), K.pic(str(c.id) if c.id != null else "hip-escape", str(c.get("at", ""))))
		var nm: String = str(c.hint) if c.hide else str(c.name)
		K.word(t, nm, K.fit(nm, 16, 110, K.BIG, 12), K.TXT, Rect2(0, 43, 112, 18), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		var r := str(c.get("r", ""))
		var kind := str(c.get("c", ""))
		var big := kind == "d"
		K.word(t, r, K.fit(r, 22 if big else 14, 116, K.BIG if big else K.SEMI, 11), K.DMG if big else (K.BREATH if kind == "g" else K.MUT), Rect2(-2, 62, 116, 20), K.BIG if big else K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
	var n := 0
	var dmg := 0
	for c in all:
		n += 1 if c.id != null else 0
		dmg += int(c.get("d", 0))
	if n > 0:
		K.inline(p, [[str(dmg), K.DMG, 34, K.BIG], [" damage", K.MUT]], 15, Rect2(1190, 18, 126, 30), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
		K.word(p, "%d card%s" % [n, "s" if n > 1 else ""], 15, K.MUT, Rect2(1190, 50, 126, 20), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)


# ---- the buttons that are not cards ------------------------------------------------------------------------------------
func _buttons(s: Dictionary, opts: Array, main: bool, asks: bool) -> void:
	K.clear(_acts)
	var f: Dictionary = s.f.A
	var list: Array = []   # [k, words, breath, tip]
	var cradle := Fight.num(f.t, "cradle")
	if cradle:
		list = [["uncradle", "Break the cradle", cradle, "You cannot play a card until you do."]]
	elif s.ground != null and Fight.top(s, "A"):
		var n: int = Fight.letup_cost(s, "A")
		list = [["letup", "Tear free and stand up", n, "He has a hold on you: standing up out of it costs 1 breath for every 2 Lock."] if n else ["letup", "Let him up", 0, "Back to the feet at mid range."]]
	elif s.ground != null:
		list = [["getup", "Get up", Fight.getup_cost(s, "A"), "He cannot stop this one." if f.t.get("buck", false) else "He can try to hold you down, or sprawl."]]
	elif s.clinch != null:
		list = [["break", "Break free", 2 + int(f.dead), "Out of the clinch, back to mid range."]]
	else:
		var n: int = Fight.step_cost(s, "A")
		list = [["in", "Step in", n, "One range closer."], ["out", "Step out", n, "One range back. Takedowns and most punches do not reach long range."]]
	var unit := (ACTS.size.x - 8.0 * list.size()) / (list.size() + 1.5)
	var x := ACTS.position.x
	for d in list:
		var k: String = d[0]
		var can: bool = main and opts.any(func(o): return str(o.k) == k)
		var b := K.button(_acts, "Act_" + k, Rect2(x, ACTS.position.y, unit, ACTS.size.y), func() -> void: scr.choose({"k": k}), {"off": not can})
		K.inline(b, [[str(d[1]) + " ", K.TXT], [str(d[2]), K.BREATH]], 24, Rect2(8, 0, unit - 16, ACTS.size.y), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		Tip.attach(b, str(d[3]))
		x += unit + 8.0
	var w := unit * 1.5
	var small := "keep %d breath to defend with" % int(f.breath) if main else ("answer him first" if asks else ("his turn" if scr.turn == "B" else ""))
	var next: bool = main and not opts.any(func(o): return str(o.k) == "card")
	var stop := K.says(_acts, "Act_end", Rect2(x, ACTS.position.y, w, ACTS.size.y), "End turn", small, 24, func() -> void: scr.choose({"k": "end"}), {"bg": K.GO, "rim": K.WHITE if next else K.GO_RIM, "bw": 2 if next else 1, "off": not main, "small_px": 14})
	if next and not scr.instant:   # nothing left to play: the one thing to press breathes
		stop.pivot_offset = stop.size / 2.0
		var tw := stop.create_tween().set_loops()
		tw.tween_property(stop, "scale", Vector2(1.03, 1.03), 0.55)
		tw.tween_property(stop, "scale", Vector2.ONE, 0.55)


# ---- under the men: the dead turn says why, the piles ------------------------------------------------------------------
func _under(s: Dictionary, opts: Array, main: bool) -> void:
	K.clear(_foot)
	var f: Dictionary = s.f.A
	var piles := "%d cards to draw, %d used, hand of %d" % [f.pile.size(), f.disc.size(), Fight.hand_max(s, f)]
	K.word(_foot, piles, 14, K.MUT, Rect2(24, 747, 300, 20)).name = "Piles"
	if not main or opts.any(func(o): return str(o.k) == "card"):
		return
	var t := no_move(s, opts)
	var px := K.fit(t, 17, 1540.0, K.SEMI, 12)
	K.word(_foot, t, px, K.WHY, Rect2(350, 745, 1550, 22), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER).name = "NoMove"


## a turn with nothing left to play says so, and why (owner S619: "i can't play anything here")
static func no_move(s: Dictionary, opts: Array) -> String:
	var f: Dictionary = s.f.A
	var at: String = Fight.where(s, "A")
	var att: Array = f.hand.filter(func(c): return str(Text.card(c.id).type) != "Answer")
	var ans: int = f.hand.size() - att.size()
	var short: PackedStringArray = []
	for c in att:
		var n: int = Fight.cost(s, "A", c)
		if n > int(f.breath):
			short.append("%s needs %d breath" % [str(Text.name(c.id, at)), n])
	var bits: PackedStringArray = []
	if not short.is_empty():
		bits.append(", ".join(short) + " and you have %d" % int(f.breath))
	elif not att.is_empty() and f.t.get("calm", false):
		bits.append("you are catching your breath after Deep Breath, so your attacks wait until next turn")
	elif not att.is_empty():
		bits.append("the cards you hold do not work from here (point at one to see why)")
	if ans > 0:
		bits.append("your %s for his turn" % ("answer card is" if ans == 1 else "%d answer cards are" % ans))
	var step := opts.any(func(o): return str(o.k) in ["in", "out"])
	return "No card to play now%s. %s" % [": " + "; ".join(bits) if not bits.is_empty() else "", "Step in or out, or end your turn." if step else "End your turn."]


func _system() -> void:
	if _top.get_child_count() > 0 and _top.get_meta("speed") == scr.speed:
		return
	K.clear(_top)
	_top.set_meta("speed", scr.speed)
	var x := 1900.0
	for d in [["Leave", "Leave", scr.menu], ["Rules", "How it plays", scr.open_rules], ["Speed", "Speed %sx" % str(scr.speed).trim_suffix(".0"), scr.next_speed]]:
		var w := K.width(d[1], 18, K.BIG) + 28.0
		x -= w
		K.says(_top, d[0], Rect2(x, 190, w, 32), d[1], "", 18, d[2])
		x -= 6.0
