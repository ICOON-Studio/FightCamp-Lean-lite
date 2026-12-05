extends Control
## RESOLVE1 (S597) / RESOLVE2 (S600): EACH BEAT RESOLVES ON SCREEN, CARD AGAINST CARD, AND THE NARRATOR SAYS IT AS IT HAPPENS - the
## .exe twin of proto/twohands/f4_resolve.js (the same places, timings and words). The owner (4 Dec): "i want the text/narration to
## appear as it happens , how about you you play each beat and each to card are resolved like hearthstone does with animating the
## cards". Owner S562: "i told you do not put text or anything near the fighters". RESOLVE2, from the RESOLVE1 critic (5/10):
##   - the meeting lives in a DUEL LANE below the boots (y 852-1078), never on the men; the damage number flies from the stamp
##     along the lane, up the ring's edge, to the hit man's plate (MEET_BOXES: tests/fight4_resolve_why_test.gd)
##   - every beat gets its meeting: punches, trades (both punch cards), feints, steps, knockdowns; the last pair goes first
##   - the THROWER's card is bigger, in his colour, tagged THROWS and lunges in; the ANSWER is tagged ANSWER, turns over and is
##     struck: cracked and dimmed when it fails, a shield when it holds (Fight4ResolveKit); no stamina numbers on the meeting
##   - one narrator line with "BEAT 1 OF 3" dots; the verb follows the damage (Fight4ResolveWhy.verb_of)
##   - at the verdict the booth's Why names the beat that decided it (Fight4ResolveWhy.decided) and that pair stays small in the
##     lane, marked DECIDED IT, until the hand opens; HISTORY gets one row per beat with its two small cards
##   - SPEED is kept once he picks it; until then 1x in round 1, 2x after
## Fight4Booth makes it (a sibling under Fight4Panels); Fight4Screen._play_new feeds each line before its picture and waits on
## held() after it. At pace 0 (the tests) nothing is drawn and nothing waits; the lines are still recorded.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

signal beat_done

const Bt := preload("res://scripts/rules/fight4/F4NarrateBeat.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const RK := preload("res://scripts/ui/fight4/Fight4ResolveKit.gd")   # the card, crack, shield, stamp and box pieces
const RW := preload("res://scripts/ui/fight4/Fight4ResolveWhy.gd")   # the beat that decided it; steps as beats; the verb
const Tiles := preload("res://scripts/ui/fight4/Fight4Tiles.gd")   # the strip ends before the lane while the beats play

const BEAT_S := 1.75   # RESOLVE3 (critic item 1): 1.4 + 25% (the cap); the pair + stamp hold 1.05 s at 1x and stay until the next beat
const T := {"lift": 0.16, "ans": 0.12, "arrive": 0.28, "flip": 0.34, "hit": 0.38, "stamp": 0.4, "fly0": 0.42, "fly1": 0.7}
const TONE_C := {"land": Palette.F4_FF7A45, "crit": Palette.F4_BOOTH_GOLD, "trade": Palette.F4_FFB020, "stop": Palette.F4_9FB4D6, "dodge": Palette.F4_BOOTH_CYAN,
	"miss": Palette.F4_9AA6BD, "feint": Palette.F4_B98CFF, "kd": Palette.F4_FF4D5A}
const SIDE_C := [Palette.F4_3D8BFF, Palette.F4_FF3B4A]
const CARD := Vector2(166, 226)
const Y := 878.0                 # THE DUEL LANE: below the boots - RESOLVE4: under GROUND1's FLOOR 872 (the lowest shadow is y 870)
const LS := 0.84                 # RESOLVE4: the lane drawn 0.84 x about (960, Y) so its 226 px cards end at 1068 (fly numbers in "top", unscaled)
const V := preload("res://scripts/ui/fight4/Fight4Verdict.gd")       # RESOLVE4: the verdict, one card (pure; the web's f4_verdict.js)
const VC := preload("res://scripts/ui/fight4/Fight4VerdictCard.gd")  # RESOLVE4: the card itself
const X_L := 772.0
const X_R := 982.0
const STAMP_C := Vector2(960, 930)
const FLY_Y := 958.0
const EDGE_X := [118.0, 1802.0]
## every box a meeting draws in: the two card places, the stamp, the number's path (lane leg, the two ring-edge legs)
const MEET_BOXES := [Rect2(802, Y, 140, 190), Rect2(978, Y, 140, 190), Rect2(810, 897, 300, 66), Rect2(78, 918, 1832, 80), Rect2(48, 40, 150, 958), Rect2(1722, 40, 150, 958)]
const TICK := Rect2(1346, 300, 560, 290)     # the booth's home (Fight4Booth X_HOME / TOP)
const SPD_R := Rect2(1124, 136, 124, 34)   # RESOLVE3 (critic item 8): beside the lead ribbon, never over his picks

static var speed := 1                         # 1x / 2x, kept across bouts
static var chosen := false                    # he pressed SPEED: his pick stays

var booth
var G_now = null
var acc: Array = []
var said: Array = []          # this exchange's lines
var said_c: Array = []        # this exchange's beats as small cards {k, a, b, t} (HISTORY)
var taken: Array = []         # the last finished exchange's lines (the booth's HISTORY row takes them)
var taken_c: Array = []
var dec := {}                 # the last exchange's deciding beat (Fight4ResolveWhy.decided)
var lines_all: Array = []     # every line this bout (the tests read it)
var beats := 0
var nb := 0
var tot := 0
var i0 := -1
var li := 0
var skip := false
var playing := false
var busy := false
var tok := 0
var layer: Control
var tick: VBoxContainer
var dec_box: Control
var spd_btn: Button
var big: Node = null          # the bottom's result box (Fight4Bottom "Big")
var st_last: Control          # the last beat's stamp (a knockdown's DOWN! replaces it over the same pair)
var top: Control              # RESOLVE4: the flying numbers and the marks on the plates (unscaled, over the lane)
var vcard                     # RESOLVE4: Fight4VerdictCard - the one verdict card
var verdict := {}             # RESOLVE4: the last exchange's verdict (Fight4Verdict.verdict_of)


func build(b) -> void:
	booth = b
	name = "Resolve"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	size = Vector2(1920, 1080)
	dec_box = RK.ctl(self, Rect2(0, 0, 1920, 1080))
	layer = RK.ctl(self, Rect2(0, 0, 1920, 1080))
	layer.pivot_offset = Vector2(960, Y)
	layer.scale = Vector2(LS, LS)
	top = RK.ctl(self, Rect2(0, 0, 1920, 1080))
	vcard = VC.new()
	add_child(vcard)
	tick = VBoxContainer.new()
	tick.position = TICK.position
	tick.size = TICK.size
	tick.add_theme_constant_override("separation", 6)
	tick.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(tick)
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
	spd_btn.pressed.connect(func(): speed = 2 if speed == 1 else 1; chosen = true; _paint_speed(); _pace_now())
	spd_btn.visible = false
	add_child(spd_btn)
	_paint_speed()


## every log line, before its picture (Fight4Screen._play_new). bars: the bars before this line
func feed(e: Dictionary, bars: Array, G: Dictionary) -> void:
	if not is_same(G, G_now):
		G_now = G
		lines_all = []
		beats = 0
		li = 0
		_begin()
		_end()
	if W.f(e, "round") or W.f(e, "end") or e.get("corner") != null:
		return
	if W.f(e, "start"):
		_begin()
	if e.get("lead") != null:
		var was := playing
		_end()
		if was and booth != null and booth.S.has("N"):   # RESOLVE4: the verdict card's words (the web's verdictOf)
			verdict = V.verdict_of(booth.S.N, acc, int(e.lead))
		return
	var N: Dictionary = booth.S.N if booth != null and booth.S.has("N") else W.new_narrator({"names": G.f.map(func(f): return str(f.n)), "me": 0})
	_count(e, G, N)
	acc.append(e)
	var b = Bt.beat_of(N, e, acc)
	if b == null:
		b = RW.step_of(N, e)
	if b == null:
		return
	said.append(b.text)
	lines_all.append(b.text)
	beats += 1
	if _pace() <= 0.0 or skip:   # the tests (pace 0) and the Space skip: the line, nothing waits
		_say(b)
		return
	busy = true
	_play(b, N)


## the beat count looks ahead in the log (it grows as he picks: read again each line); his speed, or 2x after round 1
func _count(e: Dictionary, G: Dictionary, N: Dictionary) -> void:
	var L: Array = G.get("log", [])
	var j: int = li
	while j < L.size() and not is_same(L[j], e):
		j += 1
	if j >= L.size():
		return
	li = j
	if acc.is_empty():
		i0 = j
		if not chosen:
			speed = 2 if int(e.get("r", 1)) > 1 else 1
			_paint_speed()
			_pace_now()
	var ah: Array = []
	for m in range(i0, L.size()):
		if W.f(L[m], "round") or W.f(L[m], "end"):
			break
		if L[m].get("corner") == null:
			ah.append(L[m])
		if L[m].get("lead") != null:
			break
	tot = RW.beats_with(N, ah).size()


## Fight4Screen waits here after the line's picture: the beat ends before the bars move
func held() -> void:
	if busy:
		await beat_done


func _begin() -> void:
	tok += 1
	acc = []
	said = []
	said_c = []
	nb = 0
	tot = 0
	i0 = -1
	skip = false
	playing = true
	busy = false
	dec = {}
	verdict = {}
	Tiles.dec = {}
	for n in [layer, tick, dec_box, top]:
		for c in n.get_children():
			c.queue_free()
	_pace_now()


func _end() -> void:
	tok += 1
	if playing:
		taken = said.duplicate()
		taken_c = said_c.duplicate()
		var N = booth.S.get("N") if booth != null else null
		dec = RW.decided(N, acc) if N != null and not acc.is_empty() else {}
		Tiles.dec = _dec_tile(N) if not dec.is_empty() else {}   # RESOLVE3 (item 9, as the web): DECIDED IT on its strip tile
	playing = false
	skip = false
	busy = false
	for n in [layer, tick, top]:
		for c in n.get_children():
			c.queue_free()
	_pace_now()
	beat_done.emit()


## the strip tile of the deciding punch: the thrower's side, the card's name, the how-many-th throw of it this exchange
func _dec_tile(N: Dictionary) -> Dictionary:
	var b: Dictionary = dec.b
	var nth := 0
	for x in RW.beats_with(N, acc).slice(0, int(dec.i)):
		if x.b.kind == "punch" and int(x.b.k) == int(b.k) and str(x.b.id) == str(b.id):
			nth += 1
	return {"side": "me" if W.me(N, int(b.k)) else "he", "name": str(W.card(N, b.id).get("n", b.id)), "nth": nth}


func _who(N: Dictionary, k: int) -> String:
	return "YOU" if W.me(N, k) else str(N.names[k]).to_upper()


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
	layer.visible = on   # RESOLVE3: the held pair never sits over the open hand
	_so_far(s, on)
	spd_btn.visible = on
	Tiles.end_x = X_L - 24.0 if on else 0.0
	dec_box.visible = s != null and str(s.state) in ["busy", "continue"]   # never over the open hand
	vcard.tick(s, self, on)   # RESOLVE4: the verdict card; the booth, the old exchange box and the strip's end follow it


## RESOLVE3 (critic item 9: one screen in two homes): while the beats play, the bottom's THE EXCHANGE SO FAR / PLAYS box steps
## aside as on the web (the lane, the line and the verdict say it); it is back while he chooses
func _so_far(s, on: bool) -> void:
	if s == null or not (is_instance_valid(big) and big.is_inside_tree()):
		big = s.find_child("Big", true, false) if s != null and Engine.get_process_frames() % 10 == 0 else null
	if big != null:
		for n in ["SoFar", "SoFarLine", "Waiting"]:
			var c = big.get_node_or_null(n)
			if c != null:
				c.visible = not on


func _unhandled_key_input(ev: InputEvent) -> void:
	if ev is InputEventKey and ev.pressed and not ev.echo and (ev as InputEventKey).keycode == KEY_SPACE and playing:
		var s = _scr()
		if s != null and str(s.state) == "busy":
			skip = true
			_pace_now()
			get_viewport().set_input_as_handled()


# ---- one beat on screen, in the duel lane ----
func _play(b: Dictionary, N: Dictionary) -> void:
	var my := tok
	var ms: float = BEAT_S * _base() / float(speed)   # the screen's pace: 1.75 s a beat at the page's 0.4 s (tests run it 100x faster)
	if b.kind == "kd":   # DOWN! lands over the pair that put him down
		if is_instance_valid(st_last):
			st_last.queue_free()
		st_last = RK.stamp(layer, V.stamp_word(b), SIDE_C[int(b.k)], STAMP_C)
		VC.down(self, top, int(b.d))   # RESOLVE4 (critic item 14): DOWN inside his head ring, which turns red
		_say(b)
		await _sleep(ms * 0.85)
		_done(my)
		return
	for c in layer.get_children():   # the last pair is gone before the new line
		c.queue_free()
	var L: int = 0 if W.me(N, int(b.k)) else 1
	var nm: String = "FEINT" if b.kind == "feint" else (str(b.stamp) if b.kind == "step" else str(W.card(N, b.id).get("n", b.id)))
	var verb: String = "MOVES" if b.kind == "step" else ("FEINTS" if b.kind == "feint" else "THROWS")
	var A := RK.card(layer, int(b.k), "feint" if b.kind == "feint" else str(b.id), nm, _who(N, int(b.k)) + " - " + verb, "", false, L == 0)
	var Dc: Control = null
	if b.kind != "step":
		var a_id: String = str(b.ansArt)
		var a_nm: String = str(b.ans)
		var sub := ""
		var ah: Array = G_now.get("log", []).slice(maxi(i0, 0), li + 8) if G_now != null else []
		for l in ah:
			if W.f(l, "p") and int(l.k) == int(b.d) and l.get("lead") == null:
				if a_nm == "Trade":
					a_id = str(l.id)
					a_nm = "TRADE: " + str(W.card(N, l.id).get("n", l.id))
				elif a_nm == "No defence":
					sub = "you were punching" if W.me(N, int(b.d)) else "he was punching"
				break
		Dc = RK.card(layer, int(b.d), a_id, a_nm, _who(N, int(b.d)) + " - ANSWER", sub, true, false)
	var xA: float = X_L if L == 0 else X_R
	var xD: float = X_R if L == 0 else X_L
	var fromA := Vector2(xA - 120, 1100) if L == 0 else Vector2(1940, Y)
	A.position = fromA
	A.scale = Vector2(0.8, 0.8)
	var tw := create_tween()
	tw.tween_property(A, "position", Vector2(xA, Y), ms * T.lift).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	tw.parallel().tween_property(A, "scale", Vector2.ONE, ms * T.lift)
	if Dc != null:
		Dc.position = Vector2(-180, Y) if L == 1 else Vector2(1940, Y)
		Dc.scale = Vector2(0.8, 0.8)
		await _sleep(ms * T.ans)
		if my != tok:
			return
		var td := create_tween()
		td.tween_property(Dc, "position", Vector2(xD, Y), ms * (T.arrive - T.ans)).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		td.parallel().tween_property(Dc, "scale", Vector2(0.9, 0.9), ms * (T.arrive - T.ans))
		await _sleep(ms * (T.arrive - T.ans))
	else:
		await _sleep(ms * T.arrive)
	if my != tok:
		return
	RK.up(A)   # his card turns over as it arrives
	# RESOLVE3: the thrower's card strikes the answer card; the answer turns over on contact (Fight4ResolveKit.strike)
	var tc: Color = TONE_C.get(b.tone, TONE_C.miss)
	var land: bool = b.tone in ["land", "crit", "trade"]
	var stop: bool = b.tone in ["stop", "dodge"]
	await RK.strike(A, Dc, str(b.tone), xA, xD, 1.0 if L == 0 else -1.0, ms * (T.flip - T.arrive), ms * (T.hit - T.flip))
	if my != tok:
		return
	if Dc != null:
		if land:
			RK.broke(Dc, tc)
		elif stop:
			RK.held(Dc, tc)
	if not land and b.kind == "punch":
		RK.spent(A)
	if b.kind != "step":   # RESOLVE4 (critic item 12): no effect on the fighters - the ring no longer shakes
		RK.lines(layer, Vector2(960, Y + 90), tc)
	_say(b)
	await _sleep(ms * (T.stamp - T.hit))
	if my != tok:
		return
	var gs: int = V.good_side(b)   # RESOLVE4 (critic items 3, 4, 11): one word per outcome, in the colour of whose good news it is
	st_last = RK.stamp(layer, V.stamp_word(b), SIDE_C[gs] if gs >= 0 else TONE_C.miss, STAMP_C)
	if str(b.num) != "":
		_fly("-" + str(b.num), int(b.d), str(b.zone), N, ms * (T.fly1 - T.fly0), ms * (T.fly0 - T.stamp))
	await _sleep(ms * (1.0 - T.stamp))   # the pair and the stamp hold; the next beat clears them
	_done(my)


func _done(my: int) -> void:
	if my == tok:
		busy = false
		beat_done.emit()


func _sleep(s: float) -> void:
	await get_tree().create_timer(maxf(0.001, s)).timeout


## the number: out of the stamp, along the lane to the ring's edge on the hit man's side, up the edge to his plate - never on the men
func _fly(text: String, k: int, zone: String, N: Dictionary, dur: float, delay: float) -> void:
	var l := RK.label(top, text, 64, Palette.F4_FF4D5A, Rect2(Vector2(930, FLY_Y - 32), Vector2(110, 80)), HORIZONTAL_ALIGNMENT_LEFT)
	l.add_theme_constant_override("outline_size", 8)
	l.add_theme_color_override("font_outline_color", Palette.F4_FXLOOKS_INK)
	l.scale = Vector2(0.4, 0.4)
	var ex: float = EDGE_X[0 if W.me(N, k) else 1]
	var to: Vector2 = _part_at(k, zone)
	var tw := create_tween()
	tw.tween_interval(maxf(0.0, delay))
	tw.tween_property(l, "scale", Vector2(1.2, 1.2), dur * 0.15)
	tw.tween_property(l, "position", Vector2(ex - 40, FLY_Y - 32), dur * 0.35)
	tw.parallel().tween_property(l, "scale", Vector2.ONE, dur * 0.35)
	tw.tween_property(l, "position", to - Vector2(30, 30), dur * 0.5)
	tw.parallel().tween_property(l, "scale", Vector2(0.6, 0.6), dur * 0.5)
	tw.tween_callback(l.queue_free)
	tw.tween_callback(_mark_at.bind(to))   # RESOLVE3 item 5: it lands and lights the spot


func _mark_at(to: Vector2) -> void:
	RK.mark(top, to, Palette.F4_FF4D5A, "")


## where a man's holo part sits, in stage pixels
func _part_at(k: int, zone: String) -> Vector2:
	var s = _scr()
	if s == null or s.hud == null or s.hud.holos[k] == null:
		return Vector2(80 if k == 0 else 1840, 80)
	var h = s.hud.holos[k]
	var r: Rect2 = (h.clip if "clip" in h and h.clip != null else h).get_global_rect()   # RESOLVE3: the figure, not the whole plate
	var f: float = 0.55 if zone == "body" else 0.85 if zone == "legs" else 0.22
	return get_global_transform().affine_inverse() * (r.position + r.size * Vector2(0.5, f))


## ONE narrator line (its number biggest) under the beat counter "BEAT 2 OF 4" and its dots; HISTORY keeps the beat as small cards
func _say(b: Dictionary) -> void:
	nb += 1
	var k: int = int(b.d) if b.kind == "kd" else int(b.k)
	said_c.append({"k": k, "a": "" if b.kind == "kd" else ("feint" if b.kind == "feint" else str(b.id)), "b": str(b.ansArt), "t": RW.verb_of(b) + ((" FOR %s %s" % [b.num, b.rest]) if str(b.num) != "" else "")})
	for c in tick.get_children():
		c.queue_free()
	var n: int = maxi(tot, nb)
	var bc := RichTextLabel.new()
	bc.bbcode_enabled = true
	bc.fit_content = true
	bc.scroll_active = false
	bc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	bc.custom_minimum_size = Vector2(TICK.size.x, 0)
	bc.add_theme_font_override("normal_font", Kit.font_of("bold"))
	bc.add_theme_font_size_override("normal_font_size", 20)
	var dots := ""
	for i in n:
		dots += " [color=#%s]%s[/color]" % [Palette.F4_BOOTH_GOLD.to_html(false), "■" if i < nb else "□"]
	bc.text = "[color=#%s]BEAT %d OF %d[/color]%s" % [Palette.F4_BOOTH_GOLD.to_html(false), nb, n, dots]
	tick.add_child(bc)
	var p := PanelContainer.new()
	var sb := RK.box(Palette.F4_RGBA_2_3_5_95, SIDE_C[k], 0)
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
	rt.add_theme_font_size_override("normal_font_size", 28)
	var words: String = RW.verb_of(b)
	rt.text = "%s FOR [font_size=64][color=#%s] %s [/color][/font_size][font_size=24]%s[/font_size]" % [words, Palette.F4_BOOTH_GOLD.to_html(false), b.num, b.rest] if str(b.num) != "" else words
	p.add_child(rt)
	tick.add_child(p)   # RESOLVE3: whole at once, like the web (a typed line read as cut: "TO THE H")
