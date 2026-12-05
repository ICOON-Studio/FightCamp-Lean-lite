extends Control
## RESOLVE1 (S597): EACH BEAT RESOLVES ON SCREEN, CARD AGAINST CARD, AND THE NARRATOR SAYS IT AS IT HAPPENS - the .exe twin of
## proto/twohands/f4_resolve.js (the same timings, words and places). The owner (4 Dec), on the play-by-play box: "i dont like this
## as it is , i want the text/narration to appear as it happens , how about you you play each beat and each to card are resolved
## like hearthstone does with animating the cards". Our look, nothing taken from any game:
##   1. the thrower's card lifts from his side (your hand row; his corner, face down) and slides to the middle over the ring floor
##   2. the answer card (the rules' record of what the punch met) comes from the other side and turns face up as it arrives
##   3. contact: the cards knock, the ring shakes, hard strike lines (no glow) - the ring plays its picture at the same moment
##   4. the result stamps on the cards in its colour; 5. the damage number flies to the hit man's holo part, the stamina in green
##   6. AT THE SAME MOMENT the beat's line types in where the booth sits (F4NarrateBeat; the number biggest), at most 3 lines
##   7. the cards shrink into the chip row. 1.4 s a beat; 1x / 2x on the SPEED button; Space skips to the end of the exchange.
## The booth steps aside while the beats play and comes back with the verdict (its headline + Why); HISTORY keeps every line.
## Fight4Booth makes it (a sibling under Fight4Panels); Fight4Screen._play_new feeds each line before its picture and waits on
## held() after it. At pace 0 (the tests) nothing is drawn and nothing waits; the lines are still recorded.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

signal beat_done

const Bt := preload("res://scripts/rules/fight4/F4NarrateBeat.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const RK := preload("res://scripts/ui/fight4/Fight4ResolveKit.gd")   # the card, label and box pieces

const BEAT_S := 1.4
const T := {"lift": 0.2, "ans": 0.15, "arrive": 0.35, "flip": 0.42, "hit": 0.45, "stamp": 0.47, "fly0": 0.5, "fly1": 0.8, "shrink": 0.82}
const TONE_C := {"land": Palette.F4_FF7A45, "crit": Palette.F4_BOOTH_GOLD, "trade": Palette.F4_FFB020, "stop": Palette.F4_9FB4D6, "dodge": Palette.F4_BOOTH_CYAN,
	"miss": Palette.F4_9AA6BD, "feint": Palette.F4_B98CFF, "kd": Palette.F4_FF4D5A}
const SIDE_C := [Palette.F4_3D8BFF, Palette.F4_FF3B4A]
const CARD := Vector2(150, 222)
const Y := 526.0
const X_L := 802.0
const X_R := 968.0
const TICK := Rect2(1346, 300, 560, 290)     # the booth's home (Fight4Booth X_HOME / TOP)
const CHIPS := Rect2(470, 770, 980, 32)
const SPD_R := Rect2(1300, 186, 124, 34)   # left of his picks, off the lines

static var speed := 1                         # 1x / 2x, kept across bouts

var booth
var G_now = null
var acc: Array = []
var said: Array = []          # this exchange's lines
var taken: Array = []         # the last finished exchange's lines (the booth's HISTORY row takes them)
var lines_all: Array = []     # every line this bout (the tests read it)
var beats := 0
var skip := false
var playing := false
var busy := false
var tok := 0
var base_pace := -1.0
var layer: Control
var tick: VBoxContainer
var chips: HBoxContainer
var spd_btn: Button


func build(b) -> void:
	booth = b
	name = "Resolve"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	layer = RK.ctl(self, Rect2(0, 0, 1920, 1080))
	tick = VBoxContainer.new()
	tick.position = TICK.position
	tick.size = TICK.size
	tick.alignment = BoxContainer.ALIGNMENT_END
	tick.add_theme_constant_override("separation", 6)
	tick.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(tick)
	chips = HBoxContainer.new()
	chips.position = CHIPS.position
	chips.size = CHIPS.size
	chips.alignment = BoxContainer.ALIGNMENT_CENTER
	chips.add_theme_constant_override("separation", 6)
	chips.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(chips)
	spd_btn = Button.new()
	spd_btn.name = "Speed"
	spd_btn.focus_mode = Control.FOCUS_NONE
	spd_btn.position = SPD_R.position
	spd_btn.size = SPD_R.size
	spd_btn.add_theme_font_override("font", Kit.font_of("bold"))
	spd_btn.add_theme_font_size_override("font_size", 18)
	spd_btn.add_theme_color_override("font_color", Palette.F4_BOOTH_GOLD)
	spd_btn.add_theme_stylebox_override("normal", RK.box(Palette.F4_111827, Palette.F4_LINE, 2))
	spd_btn.add_theme_stylebox_override("hover", RK.box(Palette.F4_1A2238, Palette.F4_BOOTH_GOLD, 2))
	spd_btn.pressed.connect(func(): speed = 2 if speed == 1 else 1; _paint_speed(); _pace_now())
	spd_btn.visible = false
	add_child(spd_btn)
	_paint_speed()


## every log line, before its picture (Fight4Screen._play_new). bars: the bars before this line
func feed(e: Dictionary, bars: Array, G: Dictionary) -> void:
	if not is_same(G, G_now):
		G_now = G
		lines_all = []
		beats = 0
		_begin()
		_end()
	if W.f(e, "round") or W.f(e, "end") or e.get("corner") != null:
		return
	if W.f(e, "start"):
		_begin()
	if e.get("lead") != null:
		_end()
		return
	acc.append(e)
	var N: Dictionary = booth.S.N if booth != null and booth.S.has("N") else W.new_narrator({"names": G.f.map(func(f): return str(f.n)), "me": 0})
	var b = Bt.beat_of(N, e, acc)
	if b == null:
		return
	said.append(b.text)
	lines_all.append(b.text)
	beats += 1
	if _pace() <= 0.0 or skip:   # the tests (pace 0) and the Space skip: the line and the chip, nothing waits
		_say(b)
		_chip(b, N)
		return
	busy = true
	_play(b, N, bars, e.get("s", []))


## Fight4Screen waits here after the line's picture: the beat ends before the bars move
func held() -> void:
	if busy:
		await beat_done


func _begin() -> void:
	tok += 1
	acc = []
	said = []
	skip = false
	playing = true
	busy = false
	for n in [layer, tick, chips]:
		for c in n.get_children():
			c.queue_free()
	_pace_now()


func _end() -> void:
	tok += 1
	if playing:
		taken = said.duplicate()
	playing = false
	skip = false
	busy = false
	for n in [layer, tick]:
		for c in n.get_children():
			c.queue_free()
	_pace_now()
	beat_done.emit()


func _scr():
	var n: Node = get_parent()
	while n != null and not n.has_method("_play_new"):
		n = n.get_parent()
	return n


func _pace() -> float:
	var s = _scr()
	return float(s.ring.pace) if s != null and s.ring != null else 0.0


## 2x and the skip run the ring's pictures faster too (the screen's own pace, kept as the base)
func _base() -> float:
	var s = _scr()
	return float(s.beat_s) / 0.4 if s != null else 1.0


func _pace_now() -> void:
	var s = _scr()
	if s == null or s.show == null:
		return
	var base: float = _base()
	if base <= 0.0:
		return
	s.show.set_pace(base / (40.0 if skip else float(speed) if playing else 1.0))


func _paint_speed() -> void:
	if spd_btn != null:
		spd_btn.text = "SPEED %dx" % speed


func _process(_dt: float) -> void:
	var s = _scr()
	var on: bool = playing and s != null and str(s.state) == "busy" and _pace() > 0.0
	tick.visible = on
	spd_btn.visible = on
	if booth != null:
		booth.modulate.a = 0.0 if on else 1.0   # the verdict takes the booth's spot back


func _unhandled_key_input(ev: InputEvent) -> void:
	if ev is InputEventKey and ev.pressed and not ev.echo and (ev as InputEventKey).keycode == KEY_SPACE and playing:
		var s = _scr()
		if s != null and str(s.state) == "busy":
			skip = true
			_pace_now()
			get_viewport().set_input_as_handled()


# ---- one beat on screen ----
func _play(b: Dictionary, N: Dictionary, before: Array, after: Array) -> void:
	var my := tok
	var ms: float = BEAT_S * _base() / float(speed)   # the screen's pace: 1.4 s a beat at the page's 0.4 s (tests run it 100x faster)
	if b.kind == "kd":
		var st := _stamp("DOWN!", TONE_C.kd, Vector2(870, 610))
		_say(b)
		await _sleep(ms * 0.85)
		if my != tok:
			return
		st.queue_free()
		_chip(b, N)
		_done(my)
		return
	var L: int = 0 if int(b.k) == int(N.me) and not N.get("spec", false) else 1
	var who := func(k): return "YOU" if W.me(N, k) else str(N.names[k]).to_upper()
	var nm: String = "FEINT" if b.kind == "feint" else str(W.card(N, b.id).get("n", b.id))
	var A := RK.card(layer, int(b.k), "feint" if b.kind == "feint" else str(b.id), nm, who.call(int(b.k)), L == 0)
	var Dc := RK.card(layer, int(b.d), str(b.ansArt), str(b.ans), who.call(int(b.d)), false)
	var xA: float = X_L if L == 0 else X_R
	var xD: float = X_R if L == 0 else X_L
	var fromA := Vector2(640, 880) if L == 0 else Vector2(1700, 190)
	var fromD := Vector2(-170, Y) if L == 1 else Vector2(1940, Y)
	A.position = fromA
	A.scale = Vector2(0.8, 0.8)
	Dc.position = fromD
	Dc.scale = Vector2(0.9, 0.9)
	var tw := create_tween()
	tw.tween_property(A, "position", Vector2(xA, Y - 30), ms * T.lift * 0.6).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(A, "scale", Vector2(1.12, 1.12), ms * T.lift * 0.6)
	tw.tween_property(A, "position", Vector2(xA, Y), ms * T.lift * 0.4)
	tw.parallel().tween_property(A, "scale", Vector2(1.06, 1.06), ms * T.lift * 0.4)
	await _sleep(ms * T.ans)
	if my != tok:
		return
	var td := create_tween()
	td.tween_property(Dc, "position", Vector2(xD, Y), ms * (T.arrive - T.ans)).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	td.parallel().tween_property(Dc, "scale", Vector2(1.06, 1.06), ms * (T.arrive - T.ans))
	await _sleep(ms * (T.arrive - T.ans))
	if my != tok:
		return
	RK.up(A)   # his card turns over as it arrives
	var tf := create_tween()
	tf.tween_property(Dc, "scale:x", 0.02, ms * (T.flip - T.arrive) / 2.0)
	tf.tween_callback(func(): RK.up(Dc))
	tf.tween_property(Dc, "scale:x", 1.06, ms * (T.flip - T.arrive) / 2.0)
	await _sleep(ms * (T.hit - T.arrive))
	if my != tok:
		return
	var tc: Color = TONE_C.get(b.tone, TONE_C.miss)
	var dir: float = 1.0 if L == 0 else -1.0
	for pair in [[A, xA, 14.0], [Dc, xD, 10.0]]:   # the cards knock
		var tk := create_tween()
		tk.tween_property(pair[0], "position:x", pair[1] + pair[2] * dir, 0.07)
		tk.tween_property(pair[0], "position:x", pair[1], 0.07)
	if b.tone in ["land", "crit", "trade"]:
		_shake()
	_lines(Vector2(960, Y + 111), tc)
	_say(b)
	await _sleep(ms * (T.stamp - T.hit))
	if my != tok:
		return
	var st2 := _stamp(str(b.stamp), tc, Vector2(960 - str(b.stamp).length() * 15 - 18, Y + 70))
	if str(b.num) != "":
		_fly("-" + str(b.num), false, Vector2(960, Y - 30), _part_at(int(b.d), str(b.zone)), ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp))
	if before.size() == 2 and after.size() == 2:
		for k in 2:
			var dS: int = int(before[k][2]) - int(after[k][2])
			if dS > 0:
				_fly("-%d" % dS, true, Vector2((xA if k == int(b.k) else xD) + 75, Y + 20), _sta_at(k), ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp) + 0.06)
	await _sleep(ms * (T.shrink - T.stamp))
	if my != tok:
		return
	var ts := create_tween().set_parallel(true)
	for c in [A, Dc]:
		ts.tween_property(c, "position", Vector2(960 - 75, 786 - 111), ms * (1.0 - T.shrink))
		ts.tween_property(c, "scale", Vector2(0.12, 0.12), ms * (1.0 - T.shrink))
	ts.tween_property(st2, "modulate:a", 0.0, ms * (1.0 - T.shrink))
	await _sleep(ms * (1.0 - T.shrink) + 0.02)
	if my != tok:
		return
	for c in [A, Dc, st2]:
		c.queue_free()
	_chip(b, N)
	_done(my)


func _done(my: int) -> void:
	if my == tok:
		busy = false
		beat_done.emit()


func _sleep(s: float) -> void:
	await get_tree().create_timer(maxf(0.001, s)).timeout


# ---- the pieces ----
func _stamp(word: String, col: Color, at: Vector2) -> Control:
	var w: float = Kit.font_of("bold").get_string_size(word, HORIZONTAL_ALIGNMENT_LEFT, -1, 40).x + 36.0
	var p := Panel.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_theme_stylebox_override("panel", RK.box(Palette.F4_RGBA_2_3_5_94_2, col, 5))
	p.position = at
	p.size = Vector2(w, 56)
	p.pivot_offset = p.size / 2.0
	p.rotation_degrees = -6.0
	layer.add_child(p)
	RK.label(p, word, 40, col, Rect2(0, 2, w, 52), HORIZONTAL_ALIGNMENT_CENTER)
	p.scale = Vector2(1.7, 1.7)
	create_tween().tween_property(p, "scale", Vector2.ONE, 0.12)
	return p


func _fly(text: String, sta: bool, from: Vector2, to: Vector2, dur: float, delay: float) -> void:
	var l := RK.label(layer, text, 44 if sta else 70, Palette.F4_5FE08E if sta else Palette.F4_FF4D5A, Rect2(from - Vector2(30, 35), Vector2(160, 80)), HORIZONTAL_ALIGNMENT_LEFT)
	l.add_theme_constant_override("outline_size", 8)
	l.add_theme_color_override("font_outline_color", Palette.F4_FXLOOKS_INK)
	l.scale = Vector2(0.4, 0.4)
	var tw := create_tween()
	tw.tween_interval(maxf(0.0, delay))
	tw.tween_property(l, "position", from - Vector2(30, 80), dur * 0.4)
	tw.parallel().tween_property(l, "scale", Vector2(1.25, 1.25), dur * 0.4)
	tw.tween_property(l, "position", to - Vector2(30, 35), dur * 0.6)
	tw.parallel().tween_property(l, "scale", Vector2(0.7, 0.7), dur * 0.6)
	tw.tween_callback(l.queue_free)


func _lines(at: Vector2, col: Color) -> void:
	var i := 0
	for r in [-60, -25, 15, 50, 160, 200]:
		var bar := ColorRect.new()
		bar.color = Palette.F4_WHITE if i % 2 == 0 else col
		bar.size = Vector2(84, 6)
		bar.pivot_offset = Vector2(0, 3)
		bar.position = at + Vector2(18, 0).rotated(deg_to_rad(r)) - Vector2(0, 3)
		bar.rotation_degrees = r
		bar.scale = Vector2(0.3, 1)
		bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		layer.add_child(bar)
		var tw := create_tween()
		tw.tween_property(bar, "scale:x", 1.15, 0.11)
		tw.tween_property(bar, "modulate:a", 0.0, 0.11)
		tw.tween_callback(bar.queue_free)
		i += 1


func _shake() -> void:
	var s = _scr()
	if s == null or s.ring == null:
		return
	var r: Control = s.ring
	var home: Vector2 = r.position
	var tw := create_tween()
	for p in [Vector2(6, -3), Vector2(-6, 3), Vector2(4, -2), Vector2.ZERO]:
		tw.tween_property(r, "position", home + p, 0.03)


## where a man's holo part / stamina sit, in stage pixels
func _part_at(k: int, zone: String) -> Vector2:
	var s = _scr()
	if s == null or s.hud == null or s.hud.holos[k] == null:
		return Vector2(80 if k == 0 else 1840, 80)
	var r: Rect2 = s.hud.holos[k].get_global_rect()
	var f: float = 0.55 if zone == "body" else 0.85 if zone == "legs" else 0.22
	return get_global_transform().affine_inverse() * (r.position + r.size * Vector2(0.5, f))


func _sta_at(k: int) -> Vector2:
	var s = _scr()
	if s == null or s.hud == null or s.hud.gauges[k].is_empty():
		return _part_at(k, "body")
	var r: Rect2 = s.hud.gauges[k][0].get_global_rect()
	return get_global_transform().affine_inverse() * r.get_center()


## the narrator's line for this beat, the number biggest; at most 3 lines, the older step up and fade
func _say(b: Dictionary) -> void:
	var p := PanelContainer.new()
	var sb := RK.box(Palette.F4_RGBA_2_3_5_95, SIDE_C[int(b.d) if b.kind == "kd" else int(b.k)], 0)
	sb.border_width_left = 8
	sb.content_margin_left = 16
	sb.content_margin_right = 14
	sb.content_margin_top = 6
	sb.content_margin_bottom = 8
	p.add_theme_stylebox_override("panel", sb)
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.fit_content = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rt.custom_minimum_size = Vector2(TICK.size.x - 30, 0)
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", Kit.font_of("bold"))
	rt.add_theme_font_size_override("normal_font_size", 26)
	rt.text = "%s FOR [font_size=64][color=#ffd200] %s [/color][/font_size][font_size=22]%s[/font_size]" % [b.words, b.num, b.rest] if str(b.num) != "" else str(b.words)
	p.add_child(rt)
	tick.add_child(p)
	rt.visible_ratio = 0.0   # the line types in with its beat
	create_tween().tween_property(rt, "visible_ratio", 1.0, 0.3 * _base() / float(speed))
	var L: Array = tick.get_children().filter(func(x): return not x.is_queued_for_deletion())
	while L.size() > 3:
		L.pop_front().queue_free()
	for i in L.size():
		L[i].modulate.a = [1.0, 0.6, 0.32][L.size() - 1 - i]


func _chip(b: Dictionary, N: Dictionary) -> void:
	var p := PanelContainer.new()
	var sb := RK.box(Palette.F4_RGBA_2_3_5_92, SIDE_C[int(b.d) if b.kind == "kd" else int(b.k)], 0)
	sb.border_width_left = 5
	sb.content_margin_left = 10
	sb.content_margin_right = 10
	p.add_theme_stylebox_override("panel", sb)
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var nm: String = "DOWN" if b.kind == "kd" else str(W.card(N, b.id).get("n", b.id)).to_upper()
	var tail: String = "" if b.kind == "kd" else str(b.stamp) + ((" " + str(b.num)) if str(b.num) != "" else "")
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.fit_content = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_OFF
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", Kit.font_of("bold"))
	rt.add_theme_font_size_override("normal_font_size", 16)
	rt.text = "%s  [color=#%s]%s[/color]" % [nm, TONE_C.get(b.tone, TONE_C.miss).to_html(false), tail]
	p.add_child(rt)
	chips.add_child(p)
	var L: Array = chips.get_children().filter(func(x): return not x.is_queued_for_deletion())
	while L.size() > 7:
		L.pop_front().queue_free()
