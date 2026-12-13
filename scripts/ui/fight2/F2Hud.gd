extends Control
## F2LAYOUT2 (hud.mjs hud; web/layout.css is the plan): everything drawn around the two men, every piece on an edge, none over another:
## the men's corners (F2HudMen), the round and the Lock (F2HudMid), the last three lines of the log low left with the whole log on a
## button, his hand after Read Him and this turn's tiles on the right edge, the buttons that are not cards low right, the hand along the
## bottom (F2HudHand), his question over it (F2HudAsk). What the thing he points at would do: aim().

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const Men := preload("res://scripts/ui/fight2/F2HudMen.gd")
const Mid := preload("res://scripts/ui/fight2/F2HudMid.gd")
const Hand := preload("res://scripts/ui/fight2/F2HudHand.gd")
const Ask := preload("res://scripts/ui/fight2/F2HudAsk.gd")
const Tip := preload("res://scripts/ui/fight2/F2Tip.gd")
const Says := preload("res://scripts/ui/fight2/F2HudSays.gd")
const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const KEEP := 90          # the whole log's last lines
const LOG := Rect2(20, 206, 410, 532)
const ACTS := Rect2(1480, 808, 420, 264)
const CHAIN_FOOT := 784.0
const TILE := Vector2(100, 66)
const TILES := 8
## the edges go dark so the words on them read on any picture; the middle stays as it is (layout.css #shade): [px, how dark]
const SHADE_X := [[0, 0.88], [190, 0.8], [320, 0.6], [430, 0.25], [540, 0.0], [1380, 0.0], [1490, 0.25], [1600, 0.6], [1730, 0.8], [1920, 0.88]]
const SHADE_Y := [[0, 0.92], [92, 0.8], [150, 0.0], [780, 0.0], [808, 1.0], [1080, 1.0]]

var scr = null
var men: Control
var mid: Control
var hand: Control
var ask: Control
var _log: VBoxContainer
var _open: Control          # the whole log
var _last: Control          # its last three lines
var _piles: Control
var _said := 0
var _his: Control
var _chain: Control
var _acts: Control
var _top: Control
var _aside := Rect2()       # where a tip lies on the left edge: the log makes room


func build(screen) -> void:
	name = "Hud"
	scr = screen
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	_shade()
	men = Men.new()
	add_child(men)
	men.build()
	mid = Mid.new()
	add_child(mid)
	mid.build()
	_last = K.layer(self, "LogLines")
	_log_box()
	_piles = K.layer(self, "Foot")
	_his = K.layer(self, "HisHand")
	_chain = K.layer(self, "Chain")
	_acts = K.layer(self, "Acts")
	_top = K.layer(self, "Top")
	hand = Hand.new()
	add_child(hand)
	hand.build(screen)
	ask = Ask.new()
	add_child(ask)
	ask.build(screen)


func _shade() -> void:
	var host := K.layer(self, "Shade")
	for d in [[SHADE_X, Vector2(1, 0), 1920.0], [SHADE_Y, Vector2(0, 1), 1080.0]]:
		var g := Gradient.new()
		g.offsets = PackedFloat32Array(d[0].map(func(p): return p[0] / d[2]))
		g.colors = PackedColorArray(d[0].map(func(p): return Color(K.GROUND, p[1])))
		var t := GradientTexture2D.new()
		t.gradient = g
		t.width = 1920 if d[2] > 1080.0 else 4
		t.height = 1080 if d[2] < 1920.0 else 4
		t.fill_to = d[1]
		var r := TextureRect.new()
		r.texture = t
		r.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		r.size = size
		r.mouse_filter = Control.MOUSE_FILTER_IGNORE
		host.add_child(r)


func fresh() -> void:
	men.fresh()
	mid.fresh()
	hand.forget()
	_said = 0
	K.clear(_log)


func render(s: Dictionary, v: Dictionary) -> void:
	var opts: Array = Fight.options(s) if scr.live else []
	var mine: bool = scr.live and Fight.actor(s) == "A"
	var main: bool = mine and s.phase == "main"
	var asks: bool = mine and s.phase == "answer"
	var picks: bool = mine and s.phase == "pick"
	_bars(s, v)
	_lines()
	_foot(s)
	_his_hand(s)
	_tiles()
	_buttons(s, opts, main, asks or picks)
	hand.render(s, opts, main, asks, picks)
	_system()
	ask.render(s, opts, mine)


func _bars(s: Dictionary, v: Dictionary) -> void:
	men.now = scr.instant
	mid.now = scr.instant
	men.render(s, v, scr.ring.s, scr.aim)
	mid.render(s, v, scr.ring.s, scr)
	scr.ring.roof = mid.foot()


## what the thing he points at would take or add: the stripes on the bars (F2HudSays.aim; {} = nothing)
func aim(a: Dictionary) -> void:
	if a == scr.aim or scr.s == null:
		return
	scr.aim = a
	_bars(scr.s, scr.v)


# ---- what just happened: three lines, or the whole log -----------------------------------------------------------------
func _log_box() -> void:
	var p := K.box(self, LOG, K.PANEL, K.LINE, 1)
	p.name = "Log"
	p.mouse_filter = Control.MOUSE_FILTER_STOP
	p.visible = false
	_open = p
	var sc := ScrollContainer.new()
	sc.name = "Lines"
	sc.position = Vector2(14, 8)
	sc.size = Vector2(LOG.size.x - 18, LOG.size.y - 16)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	p.add_child(sc)
	var bar := sc.get_v_scroll_bar()
	bar.custom_minimum_size.x = 8
	for st in ["scroll", "scroll_focus"]:
		bar.add_theme_stylebox_override(st, K.flat(K.CLEAR))
	for st in ["grabber", "grabber_highlight", "grabber_pressed"]:
		bar.add_theme_stylebox_override(st, K.flat(K.RIM, K.CLEAR, 0, 4))
	bar.changed.connect(func() -> void: sc.scroll_vertical = int(bar.max_value))
	_log = VBoxContainer.new()
	_log.name = "Words"
	_log.custom_minimum_size.x = LOG.size.x - 34
	_log.add_theme_constant_override("separation", 3)
	_log.mouse_filter = Control.MOUSE_FILTER_IGNORE
	sc.add_child(_log)


static func _ink(c: String) -> Color:
	return {"rnd": K.GOLD, "you": K.LABEL, "him": K.WARN}.get(c, K.TXT)


func _lines() -> void:
	var all: Array = scr.lines
	while _said < all.size():
		var d: Dictionary = all[_said]
		_said += 1
		var c := str(d.c)
		var head := c in ["ty", "th", "rnd"]
		var l := K.word(null, str(d.t), 21 if head else 16, _ink(c), Rect2(0, 0, LOG.size.x - 34, 10), K.BIG if head else K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		l.custom_minimum_size.x = LOG.size.x - 34
		l.clip_text = false   # in a list it asks for its own height; a cut label asks for none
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
	# the last three: what happened, not whose turn it is (the strip on top says that)
	K.clear(_last)
	var three: Array = all.filter(func(d): return not str(d.c) in ["ty", "th"] and not (str(d.t).begins_with("ROUND ") and str(d.c) == "rnd" and str(d.t).length() < 9)).slice(-3)
	var foot := LOG.end.y
	for i in range(three.size() - 1, -1, -1):
		var d: Dictionary = three[i]
		var big := i == three.size() - 1
		var rnd: bool = str(d.c) == "rnd"
		var l := K.word(_last, str(d.t), 19 if rnd else (21 if big else 18), _ink(str(d.c)), Rect2(0, 0, LOG.size.x, 10), K.BIG if rnd else K.SEMI, HORIZONTAL_ALIGNMENT_LEFT, true)
		K.lines(l, 25 if big else 22)
		foot -= l.size.y
		l.position = Vector2(LOG.position.x, foot)
		l.modulate.a = 1.0 if big else 0.75
		foot -= 3.0
	reading(_aside)


## a tip lies on the left edge: what it would cover steps aside
func reading(r: Rect2) -> void:
	_aside = r
	_open.visible = scr.open_log and not r.has_area()
	_last.visible = not scr.open_log
	if r.has_area():
		for l in _last.get_children():
			(l as Control).visible = not r.intersects((l as Control).get_rect())
	else:
		for l in _last.get_children():
			(l as Control).visible = true


func his_on() -> bool:
	return _his.get_child_count() > 0


func _foot(s: Dictionary) -> void:
	K.clear(_piles)
	K.says(_piles, "WholeLog", Rect2(20, 747, 122, 32), "Close Log" if scr.open_log else "Log", "", 18, func() -> void:
		scr.open_log = not scr.open_log
		_foot(scr.s)
		reading(Rect2()))
	if s.over != null:
		return
	var f: Dictionary = s.f.A
	var rest := "%d used, hand of %d" % [f.disc.size(), Fight.hand_max(s, f)]
	var l := K.rich(_piles, Rect2(150, 744, 290, 38), [["t", ""]], 14)
	l.name = "Piles"
	l.clear()
	if f.pile.is_empty():
		l.push_color(K.WHY)
		l.add_text("0 cards to draw: a card that draws gives nothing this turn")
		l.pop()
		l.push_color(K.MUT)
		l.add_text(", " + rest)
	else:
		l.push_color(K.MUT)
		l.add_text("%d cards to draw, %s" % [f.pile.size(), rest])
	l.pop()
	l.position.y = 744.0 + maxf(0.0, (38.0 - l.get_content_height()) / 2.0)


# ---- his hand, on show after Read Him ----------------------------------------------------------------------------------
func _his_hand(s: Dictionary) -> void:
	K.clear(_his)
	if not s.f.A.get("reading", false):
		return
	var h: Array = s.f.B.hand
	var row := minf(27.0, 324.0 / maxi(1, h.size()))
	var p := K.box(_his, Rect2(1600, 246, 300, 42 + row * maxi(1, h.size())), K.PANEL)
	p.name = "His"
	K.edge(p, SIDE_LEFT, 4, K.HIM)
	K.word(p, "HIS HAND: %d" % h.size(), 20, K.MUT, Rect2(16, 6, 130, 24), K.BIG)
	# S625, his "it says 5 head kick" and "just put dmg on the column headr": every number stands under its own word
	K.word(p, "dmg", 15, K.DMG, Rect2(146, 9, 66, 22), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
	K.word(p, "breath", 15, K.BREATH, Rect2(220, 9, 64, 22), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
	if h.is_empty():
		K.word(p, "He holds no cards.", 18, K.MUT, Rect2(20, 33, 260, 27))
	for i in h.size():
		var c: Dictionary = h[i]
		var line := K.box(p, Rect2(16, 33 + row * i, 272, row), K.CLEAR)
		line.name = "HisCard_%d" % int(c.u)
		var nm := str(Text.name(c.id, Fight.where(s, "B"))) + ("+" if c.up else "")
		K.word(line, nm, K.fit(nm, 18, 134, K.SEMI), K.TXT, Rect2(4, 0, 136, row))
		var th: Dictionary = Peek.threat(s, "B", c)
		var does: String = "Lock +%d" % th.lock if th.lock > 0 else (str(th.dmg) if th.dmg > 0 else "-")
		K.word(line, does, 18 if th.lock == 0 else 15, K.DMG if does != "-" else K.MUT, Rect2(130, 0, 66, row), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
		K.word(line, str(Fight.cost(s, "B", c)), 18, K.BREATH, Rect2(204, 0, 64, row), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT)
		Tip.attach(line, func() -> Array: return Tip.his_rows(scr.s, c) if scr.s != null else [])


# ---- this turn's tiles, low right: the last eight -----------------------------------------------------------------------
func _tiles() -> void:
	K.clear(_chain)
	var mine: bool = scr.turn == "A"
	var all: Array = scr.chain
	var n := 0
	var dmg := 0
	for c in all:
		n += 1 if c.id != null else 0
		dmg += int(c.get("d", 0))
	var show: Array = all.slice(-TILES)
	var rows := ceili(show.size() / 4.0)
	var foot := CHAIN_FOOT - rows * (TILE.y + 6.0)
	var ink := K.LABEL if mine else K.WARN
	var head: Array = [["YOUR TURN" if mine else "HIS TURN", ink]]
	if n > 0:
		head = [["%s: %d card%s, " % [head[0][0], n, "s" if n > 1 else ""], ink], [str(dmg), K.DMG, 27], [" damage", ink]]
	var top := K.layer(_chain, "ChainHead")
	top.position = Vector2(1480, foot - 30)
	top.size = Vector2(420, 26)
	top.set_meta("piece", true)
	K.inline(top, head, 21, Rect2(0, 0, 420, 26), K.BIG, HORIZONTAL_ALIGNMENT_RIGHT)
	for i in show.size():
		var row := floori(i / 4.0)
		var count := mini(4, show.size() - row * 4)
		var r := Rect2(Vector2(1900.0 - (count - i % 4) * (TILE.x + 6.0) + 6.0, foot + row * (TILE.y + 6.0)), TILE)
		_tile(show[i], r, i, mine)


func _tile(c: Dictionary, r: Rect2, i: int, mine: bool) -> void:
	var t := K.box(_chain, r, K.PANEL)
	t.name = "Tile_%d" % i
	K.box(t, Rect2(0, 0, r.size.x, 3), K.YOU if mine else K.HIM)
	var pic := Rect2(0, 3, r.size.x, 26)
	if c.hide:
		K.word(K.box(t, pic, K.PIC), "?", 23, K.MUT, Rect2(0, 0, pic.size.x, 26), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	else:
		K.picture(t, pic, K.pic(str(c.id) if c.id != null else "hip-escape", str(c.get("at", ""))))
	var nm: String = str(c.hint) if c.hide else str(c.name)
	K.word(t, nm, K.fit(nm, 16, r.size.x - 4, K.BIG, 11), K.TXT, Rect2(1, 29, r.size.x - 2, 18), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
	var res := str(c.get("r", ""))
	var kind := str(c.get("c", ""))
	var big := kind == "d"
	var f := K.BIG if big else K.SEMI
	K.word(t, res, K.fit(res, 21 if big else 14, r.size.x - 4, f, 10), K.DMG if big else (K.BREATH if kind == "g" else K.MUT), Rect2(1, 47, r.size.x - 2, 18), f, HORIZONTAL_ALIGNMENT_CENTER)


# ---- the buttons that are not cards, low right --------------------------------------------------------------------------
func _buttons(s: Dictionary, opts: Array, main: bool, gone: bool) -> void:
	K.clear(_acts)
	if gone or s.over != null:
		return
	var f: Dictionary = s.f.A
	var list: Array = []   # [k, words, breath, tip, small words]
	var cradle := Fight.num(f.t, "cradle")
	var step: int = Fight.step_cost(s, "A")
	if cradle:
		list = [["uncradle", "Break the cradle", cradle, "You cannot play a card until you do.", ""]]
	elif s.ground != null and Fight.top(s, "A"):
		var n: int = Fight.letup_cost(s, "A")
		list = [["letup", "Tear free and stand up", n, "He has a hold on you: standing up out of it costs 1 breath for every 2 Lock.", ""] if n else ["letup", "Let him up", 0, "Back to the feet at mid range.", ""]]
	elif s.ground != null:
		list = [["getup", "Get up", Fight.getup_cost(s, "A"), "He cannot stop this one." if f.t.get("buck", false)
			else "He can try to hold you down: %d%% for 1 breath, %d%% for %d. An answer card of his can stop it too." % [int(s.R.hang), mini(95, int(s.R.hang) + int(s.R.hard)), int(s.R.hardCost)], Says.getup(s)]]
	elif s.clinch != null:
		list = [["break", "Break free", 2 + int(f.dead), "Out of the clinch, back to mid range.", ""]]
	else:
		list = [["in", "Step in", step, "One range closer.", Says.step(s, "in")],
			["out", "Step out", step, "One range back. Takedowns and most punches do not reach long range.", Says.step(s, "out")]]
	var wide := (ACTS.size.x - 8.0 * (list.size() - 1)) / list.size()
	for i in list.size():
		var d: Array = list[i]
		var k: String = d[0]
		var can: bool = main and opts.any(func(o): return str(o.k) == k)
		var b := K.button(_acts, "Act_" + k, Rect2(ACTS.position.x + i * (wide + 8.0), ACTS.end.y - 158.0, wide, 72), func() -> void: scr.choose({"k": k}), {"off": not can})
		K.inline(b, [[str(d[1]) + " ", K.TXT], [str(d[2]), K.BREATH]], 24, Rect2(8, 0 if d[4] == "" else 12, wide - 16, 72 if d[4] == "" else 30), K.BIG, HORIZONTAL_ALIGNMENT_CENTER)
		if d[4] != "":
			K.word(b, d[4], K.fit(d[4], 15, wide - 12, K.SEMI, 12), K.MUT, Rect2(6, 42, wide - 12, 19), K.SEMI, HORIZONTAL_ALIGNMENT_CENTER)
		Tip.attach(b, str(d[3]))
		if can:
			b.mouse_entered.connect(func() -> void: aim({"me": {"breath": int(f.breath) - int(d[2])}}))
			b.mouse_exited.connect(func() -> void: aim({}))
	var small := Says.end_says(s) if main else ("his turn" if scr.turn == "B" else "")
	var next: bool = main and not opts.any(func(o): return str(o.k) == "card")
	var stop := K.says(_acts, "Act_end", Rect2(ACTS.position.x, ACTS.end.y - 78.0, ACTS.size.x, 78), "End turn", small, 30, func() -> void: scr.choose({"k": "end"}), {"bg": K.GO, "rim": K.WHITE if next else K.GO_RIM, "bw": 2 if next else 1, "off": not main, "small_px": 16})
	if not next:
		return
	var l := K.word(_acts, Says.no_move(s, opts), 15, K.WHY, Rect2(ACTS.position.x, 0, ACTS.size.x, 10), K.SEMI, HORIZONTAL_ALIGNMENT_RIGHT, true)
	l.name = "NoMove"
	var px := 15
	while K.lines(l, px + 4) * (px + 4) > 96 and px > 11:
		px -= 1
		l.add_theme_font_size_override("font_size", px)
	l.position.y = ACTS.end.y - 164.0 - l.size.y
	if not scr.instant:   # nothing left to play: the one thing to press breathes
		var tw := stop.create_tween().set_loops()
		tw.tween_property(stop, "self_modulate", K.WHITE.lerp(K.LIT, 0.6), 0.55)
		tw.tween_property(stop, "self_modulate", K.WHITE, 0.55)


func _system() -> void:
	if _top.get_child_count() > 0 and _top.get_meta("speed") == scr.speed:
		return
	K.clear(_top)
	_top.set_meta("speed", scr.speed)
	var x := 1900.0
	for d in [["Leave", "Leave", scr.menu], ["Rules", "How to Play", scr.open_rules], ["Speed", "Speed %sx" % str(scr.speed).trim_suffix(".0"), scr.next_speed]]:
		var w := K.width(d[1], 17, K.BIG) + 24.0
		x -= w
		K.says(_top, d[0], Rect2(x, 204, w, 30), d[1], "", 17, d[2])
		x -= 6.0
