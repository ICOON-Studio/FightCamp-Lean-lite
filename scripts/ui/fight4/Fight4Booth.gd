extends Control
## NARREXE1 part B (S597, owner: "put the narrator in the exe too"): the narrator booth on the .exe fight screen, words from
## scripts/rules/fight4/F4Narrate*.gd (the same words as the web, tests/fight4_narrate_test.gd 0 differences). The voice lines
## play on the Voice bus, one at a time (a big one cuts in, three wait at most). Fed by Fight4Panels: begin(e) when an exchange
## opens (before its picture), line(e) after each line's picture.
## HUDC6 (S597, critic 5 items 1-3): ONE FIXED HOME, TOP RIGHT under IRON'S PICKS (x 1346-1906, y 300-440), never moving:
## a card with the result headline and "Why:" always shown; NARRATE7's other lines (hero, chain capped at 5, second WHY line,
## NEXT: <WHO> LEADS - rule, the hurt-choice WHY, the tag) open on HOVER under the card; HISTORY on H (Fight4BoothHist), ESC
## closes it. Card 28 / 22, panel 40 / 28 / 22; a long panel drops content, never size. The CRIT! slab hides the booth.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")
const Hist := preload("res://scripts/ui/fight4/Fight4BoothHist.gd")
const BK := preload("res://scripts/ui/fight4/Fight4BoothKit.gd")
const RSV := preload("res://scripts/ui/fight4/Fight4Resolve.gd")   # RESOLVE1: the beats, card against card (a sibling)

const TOP := 300.0                 # under IRON'S PICKS (Fight4Panels.HB_RECT, clipped to y 196-292)
const X_HOME := 1346.0
const WIDTH := 560.0               # 1346 + 560 = 1906: 14 px from the right edge
const CARD_H := 140.0              # the card's fixed height (the replay words on this side start under it)
const LIM := [776.0, 776.0]        # the open panel ends 24 px above the hand (y 800)
const PAD := Vector4(22, 6, 22, 8)   # left, top, right, bottom inside a slab
const EDGE_W := 8
const INNER := 560.0 - 22.0 - 22.0 - 8.0
const SIDE_COL := [Palette.F4_2F7BFF, Palette.F4_FF3B4A]
const GOLD := Palette.F4_BOOTH_GOLD
const NAVY := Palette.F4_BOOTH_NAVY
const DARK := Palette.F4_BOOTH_DARK
const CYAN := Palette.F4_BOOTH_CYAN
const WARM := Palette.F4_BOOTH_WARM
const GREY := Palette.F4_BOOTH_GREY
## NARRATE7 SOFA: one size set; a step drops content, never size. Steps: 1 tag, 2 total, 3 the second WHY line, 4 chain to 3, 5 chain to 2 + hero
const SZ := {"head": 40, "hero": 28, "chain": 28, "why": 28, "sub": 28, "next": 28, "tag": 24, "chip": 22, "story": 28, "total": 24}
const CARD_SZ := {"head": 28, "why": 22, "chip": 22}

var S: Dictionary = {}             # the F4Narrate session of this bout
var G_now = null
var side := 1                      # the booth's home: always the right (kept for the tests' LIM[side])
var acts := 0                      # who acts now (0 you, 1 him): the edge colour
var pend := false
var take := ""                     # the round's one takeaway (its Try / Keep line or why it went that way)
var story_lines: Array = []
var shown: Dictionary = {}         # what the booth shows now (tests read it)
var hist: Array = []               # every finished exchange and bell, newest first (the HISTORY modal)
var draws := 0
var tier := 0
var open := false                  # the hover panel is out
var voice_on := true
var q: Array = []
var talking := false
var spoken: Array = []
var col: VBoxContainer             # the card (always shown)
var card: PanelContainer
var chip_l: Label
var hbtn: Button
var c_head: RichTextLabel
var c_why: RichTextLabel
var more: VBoxContainer            # the hover panel
var npb: PanelContainer
var chs: PanelContainer
var nay: PanelContainer
var head_rt: RichTextLabel
var hero_rt: RichTextLabel
var chain_rt: RichTextLabel
var total_l: Label
var nay_chip: Label
var why_rt: RichTextLabel
var sub_l: Label
var next_rt: RichTextLabel
var tag_p: PanelContainer
var tag_l: Label
var hist_ui: Node
var player: AudioStreamPlayer
var _dim_t := 0.0
var rs   # RESOLVE1: Fight4Resolve - each beat resolves with its line as it happens; its lines go into HISTORY
static var _have = null


func build() -> void:
	name = "Booth"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	position = Vector2(X_HOME, TOP)
	size = Vector2(WIDTH, CARD_H)
	col = VBoxContainer.new()
	col.name = "Card"
	col.mouse_filter = Control.MOUSE_FILTER_IGNORE
	col.custom_minimum_size = Vector2(WIDTH, CARD_H)
	add_child(col)
	card = PanelContainer.new()
	card.custom_minimum_size = Vector2(WIDTH, CARD_H)
	card.mouse_filter = Control.MOUSE_FILTER_STOP   # hover opens the panel
	card.add_theme_stylebox_override("panel", _style(NAVY))
	card.mouse_entered.connect(func(): set_open(true))
	card.mouse_exited.connect(func(): set_open(false))
	col.add_child(card)
	var cv := _vbox(card)
	var hrow := HBoxContainer.new()
	hrow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	cv.add_child(hrow)
	chip_l = _chip(hrow, Palette.F4_05070C, GOLD)
	var gap := Control.new()
	gap.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	gap.mouse_filter = Control.MOUSE_FILTER_IGNORE
	hrow.add_child(gap)
	hbtn = Button.new(); hbtn.name = "History"
	hbtn.text = "HISTORY  H"; hbtn.focus_mode = Control.FOCUS_NONE
	hbtn.add_theme_font_override("font", Kit.font_of("bold"))
	hbtn.add_theme_font_size_override("font_size", 22)
	hbtn.add_theme_color_override("font_color", GOLD)
	for st in ["normal", "hover", "pressed"]:
		hbtn.add_theme_stylebox_override(st, _style(Palette.F4_1A2238 if st != "normal" else Palette.F4_05070C, 4, Vector4(10, 0, 10, 0)))
	hbtn.pressed.connect(func(): history())
	hbtn.mouse_entered.connect(func(): set_open(true))
	hrow.add_child(hbtn)
	c_head = _rich(cv, Palette.F4_WHITE)
	c_head.autowrap_mode = TextServer.AUTOWRAP_OFF
	c_head.clip_contents = true
	c_why = _rich(cv, WARM)
	more = VBoxContainer.new()
	more.name = "More"
	more.add_theme_constant_override("separation", 4)
	more.mouse_filter = Control.MOUSE_FILTER_IGNORE
	more.custom_minimum_size = Vector2(WIDTH, 0)
	more.position = Vector2(0, CARD_H + 6.0)
	more.visible = false
	add_child(more)
	npb = _slab(GOLD)
	var nv := _vbox(npb)
	head_rt = _rich(nv, Palette.F4_111111)
	hero_rt = _rich(nv, Palette.F4_2E2600)
	chs = _slab(DARK)
	var chv := _vbox(chs)
	chain_rt = _rich(chv, Palette.F4_WHITE)
	total_l = _label(chv, 24, Palette.F4_D8DEEA, "semi")
	nay = _slab(NAVY)
	var av := _vbox(nay)
	nay_chip = _chip(av, Palette.F4_05070C, CYAN)
	why_rt = _rich(av, WARM)
	sub_l = _label(av, 28, Palette.F4_E6EBF5, "bold")
	next_rt = _rich(av, Kit.TXT)
	tag_p = PanelContainer.new()
	tag_p.add_theme_stylebox_override("panel", _style(Palette.F4_B3121D, 4, Vector4(12, 4, 12, 4)))
	tag_p.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	av.add_child(tag_p)
	tag_l = _label(tag_p, 24, Palette.F4_WHITE, "bold")
	tag_l.autowrap_mode = TextServer.AUTOWRAP_OFF
	tag_l.custom_minimum_size = Vector2.ZERO
	player = AudioStreamPlayer.new()
	player.bus = &"Voice" if AudioServer.get_bus_index("Voice") >= 0 else &"Master"
	player.volume_db = -1.4   # the web's 0.85
	player.finished.connect(_said)
	add_child(player)
	visible = false
	rs = RSV.new(); get_parent().add_child(rs); rs.build(self)


func reset(G: Dictionary, spec: bool = false) -> void:
	G_now = G
	var names: Array = G.f.map(func(f): return str(f.n)) if G.has("f") else ["", ""]
	var ids: Array = G.f.map(func(f): return str(f.get("id", ""))) if G.has("f") else ["", ""]
	S = NR.session({"names": names, "ids": ids, "me": 0, "TUNE": G.get("T", {}), "have": have(), "spec": spec})
	acts = 0
	pend = false
	take = ""
	story_lines = []
	shown = {}
	hist = []
	history(false)
	q = []
	if player != null:
		player.stop()
	talking = false
	visible = false


static func have() -> Dictionary:
	if _have == null:
		_have = {}
		for key in W.BANK:
			if ResourceLoader.exists(W.res_path(W.voice_file(key, 0))):
				_have[key] = true
	return _have


## HUDC6: the booth no longer holds an edge of the ring (it sits above the right replay words), so -1: every man's replay
## words and the CRIT! slab keep their own places
func side_now() -> int:
	return -1


## the moment an exchange starts, before its first picture: who leads
func begin(e: Dictionary) -> void:
	if S.is_empty():
		return
	if e.get("corner") != null or W.f(e, "round") or W.f(e, "end"):
		pend = true
		return
	var d: Dictionary = NR.begin(S, e, acts)
	d.k = int(d.k)
	d.last = ""   # NARRATE7: no LAST line (it lives in HISTORY)
	_paint(d, false)


## every log line AFTER its picture (as the web booth's line())
func line(e: Dictionary, G: Dictionary, spec: bool = false) -> void:
	if S.is_empty() or not is_same(G, G_now):
		reset(G, spec)
	if W.f(e, "round"):
		var r: Dictionary = NR.feed(S, e)
		take = W.plain(r.adv if r.adv != "" else r.an.text)
		var bd := {"bell": 1, "k": acts, "text": r.pbp.text, "story": r.story}
		hist.push_front(bd)
		_paint(bd, true)
		_speak([r.pbp.voice, r.pbp.voice2, r.an.voice], true)
		return
	if W.f(e, "end"):
		var s: Dictionary = NR.feed(S, e)
		story_lines = s.lines
		_speak(s.voice, true)
		return
	if e.get("corner") != null:
		NR.feed(S, e)
		return
	if pend and not W.has(e, "lead"):
		pend = false
		begin(e)
	var o: Dictionary = NR.feed(S, e)
	var b = o.b
	if b != null:
		_speak([b.voice], W.jt(b.big))
	if o.has("part"):
		var x: Dictionary = o.part
		_paint({"n": e.get("x"), "k": int(x.k), "text": x.text, "chain": x.chain, "why": x.get("why", "")}, b != null)   # NARRATE7: the hurt-choice WHY
	else:
		var x: Dictionary = o.ex
		var d: Dictionary = x.row.duplicate()
		d.k = int(d.k)
		d.r = int(S.get("round", 1)); d.beats = rs.taken.duplicate() if rs != null else []
		Hist.decide(d, rs)   # RESOLVE2: the Why names the beat that decided it; HISTORY gets the beats as small cards
		hist.push_front(d)
		_paint(d, true)
		_speak([x.pbp.voice, x.an.voice], false)


## d: { k, n, text, hero, chain, total, why, sub, next, rule, tag } or a bell { bell, k, text, story }
func _paint(d: Dictionary, pop: bool) -> void:
	acts = clampi(int(d.get("k", acts)), 0, 1)
	shown = d
	draws += 1
	visible = true
	var bell: bool = W.jt(d.get("bell"))
	var edge: Color = GOLD if bell else SIDE_COL[acts]
	for p in [card, npb, chs, nay]:
		var sb := (p.get_theme_stylebox("panel") as StyleBoxFlat).duplicate() as StyleBoxFlat
		sb.border_width_left = EDGE_W
		sb.border_color = CYAN if p == nay else edge
		p.add_theme_stylebox_override("panel", sb)
	# the card: the headline (one line, its size stepping 28 -> 22 to fit) and Why: (two rows at most)
	chip_l.text = "BELL" if bell else ("PLAY-BY-PLAY" + (" - %s" % W.js(d.n) if d.get("n") != null else ""))
	var why0: String = str(d.get("why", ""))
	if bell:
		var st: Array = d.get("story", [])
		why0 = str(st[0]) if st.size() else ""
	var htxt := W.plain(str(d.get("text", "")))
	var hs: int = CARD_SZ.head
	while hs > 22 and Kit.font_of("bold").get_string_size(htxt, HORIZONTAL_ALIGNMENT_LEFT, -1, hs).x > INNER:
		hs -= 1
	c_head.text = BK.bb(str(d.get("text", "")), "card")
	_fs(c_head, hs)
	c_head.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART if Kit.font_of("bold").get_string_size(htxt, HORIZONTAL_ALIGNMENT_LEFT, -1, hs).x > INNER else TextServer.AUTOWRAP_OFF   # RESOLVE3: never cut
	c_why.text = ("[b]Why:[/b] " if why0 != "" and not bell else "") + _tagn(BK.bb(why0, "dark"))
	_fs(c_why, CARD_SZ.why)
	c_why.visible = why0 != ""
	_two_rows(c_why, why0)
	# the hover panel: NARRATE7's whole booth
	head_rt.text = BK.bb(str(d.get("text", "")), "gold")
	hero_rt.text = BK.bb(str(d.get("hero", "")), "gold")
	var chain: String = BK.cap5(str(d.get("chain", "")))
	chs.visible = not bell and (chain != "" or W.jt(d.get("total")))
	chain_rt.text = BK.bb(chain, "chips")
	chain_rt.visible = chain != ""
	total_l.text = str(d.get("total", ""))
	nay_chip.text = "ROUND STORY" if bell else "WHY"
	if bell:
		why_rt.text = "\n".join((d.get("story", []) as Array).map(func(l): return BK.bb(str(l), "dark")))
		sub_l.text = ""
		next_rt.text = ""
		tag_l.text = ""
	else:
		why_rt.text = _tagn(BK.bb(str(d.get("why", "")), "dark"))
		sub_l.text = str(d.get("sub", ""))
		var nx: String = str(d.get("next", ""))
		var i: int = nx.find(" - ")
		var who0: String = (nx if i < 0 else nx.substr(0, i)).trim_prefix("Next: ").trim_prefix("NEXT: ")
		next_rt.text = ("[b]NEXT: %s[/b]%s" % [BK.esc(who0.to_upper()), (" - " + BK.esc(str(d.rule))) if W.jt(d.get("rule")) else ""]) if nx != "" else ""
		tag_l.text = str(d.get("tag", ""))
		var amber: bool = W.t("TIRED|IN A ROW", tag_l.text)
		tag_p.add_theme_stylebox_override("panel", _style(Palette.F4_A86A00 if amber else Palette.F4_B3121D, 4, Vector4(12, 4, 12, 4)))
	nay.visible = bell or W.jt(d.get("why")) or next_rt.text != ""
	_fit()
	position = Vector2(X_HOME, TOP)   # one home: it never moves
	if pop:
		modulate.a = 1.0


## RESOLVE3: the deciding beat's number [n] as a yellow tag
static func _tagn(s: String) -> String:
	return W.rx("\\[lb\\](\\d{1,2})\\]").sub(s, "[bgcolor=#ffd200][color=#111111] $1 [/color][/bgcolor]", true)


## the Why: line keeps two rows - RESOLVE2 (critic: "never cut it with ..."): a longer one steps its size down, never its words
func _two_rows(rt: RichTextLabel, why0: String) -> void:
	var f: Font = Kit.font_of("bold")
	var t := W.plain(why0)
	var s: int = CARD_SZ.why
	while s > 16 and f.get_multiline_string_size("Why: " + t, HORIZONTAL_ALIGNMENT_LEFT, INNER, s).y > 2.2 * s * 1.25:
		s -= 1
	_fs(rt, s)


## the hover panel's steps (NARRATE7): drop content, never size, until it ends above the hand
func _fit() -> void:
	var lim: float = LIM[1] - TOP - CARD_H - 6.0
	_fs(head_rt, SZ.head)
	_fs(hero_rt, SZ.hero)
	_fs(chain_rt, SZ.chain)
	_fs(why_rt, SZ.story if nay_chip.text == "ROUND STORY" else SZ.why)
	_fs(next_rt, SZ.next)
	hero_rt.visible = hero_rt.text != ""
	sub_l.visible = sub_l.text != ""
	next_rt.visible = next_rt.text != ""
	tag_p.visible = tag_l.text != ""
	total_l.visible = total_l.text != ""
	why_rt.visible = why_rt.text != ""
	var ch: PackedStringArray = BK.cap5(str(shown.get("chain", ""))).split("\n", false)
	tier = 0
	while _need_more() > lim and tier < 5:
		tier += 1
		match tier:
			1: tag_p.visible = false
			2: total_l.visible = false
			3: sub_l.visible = false
			4: chain_rt.text = BK.bb("\n".join(ch.slice(0, 3)), "chips")
			5:
				chain_rt.text = BK.bb("\n".join(ch.slice(0, 2)), "chips")
				hero_rt.visible = false
	more.visible = open
	size = Vector2(WIDTH, CARD_H + (6.0 + minf(lim, _need_more()) if open else 0.0))


func set_open(on: bool) -> void:
	open = on and visible
	if more != null:
		more.visible = open
		size = Vector2(WIDTH, CARD_H + (6.0 + minf(LIM[1] - TOP - CARD_H - 6.0, _need_more()) if open else 0.0))


## the booth's height now: the card, and the panel when it is out (the same in a headless test and on screen)
func need() -> float:
	return CARD_H + (6.0 + _need_more() if open else 0.0)


func _need_more() -> float:
	var w: float = INNER
	var h := 0.0
	for p in [npb, chs, nay]:
		if not p.visible:
			continue
		h += PAD.y + PAD.w + 4.0
		for c in p.get_child(0).get_children():
			if not (c as Control).visible:
				continue
			if c is RichTextLabel:
				var fs: int = (c as RichTextLabel).get_theme_font_size("normal_font_size")
				h += Kit.font_of("bold").get_multiline_string_size(W.plain((c as RichTextLabel).get_parsed_text()), HORIZONTAL_ALIGNMENT_LEFT, w, fs).y + 2.0
			elif c is Label:
				var l := c as Label
				h += Kit.font_of("bold").get_multiline_string_size(l.text, HORIZONTAL_ALIGNMENT_LEFT, w, l.get_theme_font_size("font_size")).y + 2.0
			elif c is PanelContainer:
				h += 24.0 + 14.0
	return h


## HISTORY (H key / the header button): the modal over the fight, newest first; ESC or H closes it. open: true / false / toggle
func history(on = null) -> void:
	var want: bool = (hist_ui == null) if on == null else bool(on)
	if hist_ui != null and is_instance_valid(hist_ui):
		hist_ui.queue_free()
	hist_ui = null
	if want and is_inside_tree():
		hist_ui = Hist.open(self, hist)


func _unhandled_key_input(ev: InputEvent) -> void:
	if not (ev is InputEventKey) or not ev.pressed or ev.echo or S.is_empty():
		return
	var kc: int = (ev as InputEventKey).keycode
	if kc == KEY_H and not (ev as InputEventKey).ctrl_pressed:
		history()
		get_viewport().set_input_as_handled()
	elif kc == KEY_ESCAPE and hist_ui != null:
		history(false)
		get_viewport().set_input_as_handled()


# ---- the voice ----
func _speak(vs: Array, big: bool) -> void:
	vs = vs.filter(func(v): return v != null)
	if vs.is_empty() or not voice_on:
		return
	if big:
		q = []
		player.stop()
		talking = false
	q.append_array(vs)
	while q.size() > 3:
		q.pop_front()
	_next()


func _next() -> void:
	if talking or q.is_empty() or not voice_on or not is_inside_tree():
		return
	var v: Dictionary = q.pop_front()
	spoken.append(v.file)
	if DisplayServer.get_name() == "headless":   # tests: the line is recorded, no sound loads
		_next()
		return
	var path: String = W.res_path(v.file)
	var st = load(path) if ResourceLoader.exists(path) else null
	if st == null:
		_next()
		return
	talking = true
	player.stream = st
	player.play()


func _said() -> void:
	talking = false
	await get_tree().create_timer(0.12).timeout
	_next()


func stop_voice() -> void:
	q = []
	if player != null:
		player.stop()
	talking = false


## HUDC6 (critic 5 item 3): the CRIT! slab has its own fixed spot (the left edge) and the booth HIDES for its 0.7 s - never
## two big things at once
func _process(dt: float) -> void:
	_dim_t -= dt
	if _dim_t > 0.0 or not visible:
		return
	_dim_t = 0.05
	var st: Node = get_parent().get_parent() if get_parent() != null else null
	var crit: Node = st.find_child("Crit", true, false) if st != null else null
	var on: bool = crit is Control and is_instance_valid(crit) and (crit as Control).is_visible_in_tree()
	modulate.a = 0.0 if on else 1.0


# ---- the slabs (widgets: Fight4BoothKit) ----
func _slab(bg: Color) -> PanelContainer:
	var p := PanelContainer.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.custom_minimum_size = Vector2(WIDTH, 0)
	p.add_theme_stylebox_override("panel", _style(bg))
	more.add_child(p)
	return p


func _style(bg: Color, radius: int = 2, pad: Vector4 = PAD) -> StyleBoxFlat:
	return BK.style(bg, radius, pad)


func _vbox(p: Control) -> VBoxContainer:
	return BK.vbox(p)


func _chip(parent: Control, bg: Color, fg: Color) -> Label:
	return BK.chip(parent, bg, fg)


func _label(parent: Control, fs: int, c: Color, kind: String) -> Label:
	return BK.label(parent, fs, c, kind)


func _rich(parent: Control, c: Color) -> RichTextLabel:
	return BK.rich(parent, c)


func _fs(rt: RichTextLabel, fs: int) -> void:
	BK.fs(rt, fs)
