extends Control
## NARREXE1 part B (S597, owner: "put the narrator in the exe too"): the narrator booth on the .exe fight screen - the web's look A
## (his pick, Q-S294-373; proto/twohands/narrate4.js booth() + narrate_css.js), words from scripts/rules/fight4/F4Narrate*.gd (the
## same words as the web, tests/fight4_narrate_test.gd 0 differences). Three slabs on the side of the man who acts: the gold
## PLAY-BY-PLAY (LAST + the headline), the chain (every punch and answer, one a line, its man's chip) and the WHY (+ its grey sub,
## NEXT with the lead rule, the status tag); at the bell the round story. A side change slides the booth in 150 ms; the edge
## colour says who acts. Sizes at 1080 (NARRATE6): headline 40, chain / WHY 30, LAST 24, nothing under 22; a long booth steps down
## (tiers) and ends 24 px above the hand. Never over the men (S562: x 640-1280 is theirs). It replaces the one-line ringside line
## (Fight4Panels hides it). The voice lines play on the Voice bus, one at a time (a big one cuts in, three wait at most).
## Fed by Fight4Panels: begin(e) when an exchange opens (before its picture), line(e) after each line's picture.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const NR := preload("res://scripts/rules/fight4/F4Narrate.gd")
const W := preload("res://scripts/rules/fight4/F4NarrateWords.gd")

const TOP := 268.0                 # under the plates and his picks line (y 196-250)
const X_EDGE := 32.0
const WIDTH := 580.0               # 32 + 580 = 612 < 640, the men's band
const LIM := [752.0, 776.0]        # the bottom: 24 px above the left tray (y 776) / the hand (y 800)
const PAD := Vector4(26, 8, 30, 10)   # left, top, right, bottom inside a slab
const EDGE_W := 8
const INNER := 580.0 - 26.0 - 30.0 - 8.0   # WIDTH less the pads and the edge
const SIDE_COL := [Color("#2f7bff"), Color("#ff3b4a")]
const GOLD := Color("#ffd200")
const NAVY := Color(0.043, 0.063, 0.125, 0.94)
const DARK := Color(0.02, 0.027, 0.047, 0.92)
const CYAN := Color("#3dd9ff")
const WARM := Color("#ffe08a")
const GREY := Color("#b8c1d3")
## NARRATE6's step-down tiers (narrate_css.js t1..t4, floor 22): head, chain, why, sub, next, rule, last, tag, chip, story
const TIERS := [[40, 30, 30, 24, 26, 22, 24, 24, 24, 30], [36, 26, 27, 22, 26, 22, 24, 24, 24, 27], [32, 24, 27, 22, 24, 22, 0, 24, 22, 25],
	[30, 24, 24, 0, 24, 0, 0, 0, 22, 24], [28, 22, 22, 0, 22, 0, 0, 0, 22, 22]]

var S: Dictionary = {}             # the F4Narrate session of this bout
var G_now = null
var side := 0                      # 0 = the left edge (the player's side), 1 = the right edge
var pend := false                  # an exchange began on a corner / bell line: open on its first real line
var take := ""                     # the round's one takeaway (its Try / Keep line or why it went that way)
var story_lines: Array = []        # the fight story for the end panel
var shown: Dictionary = {}         # what the booth shows now (tests read it)
var draws := 0
var tier := 0
var voice_on := true
var q: Array = []
var talking := false
var spoken: Array = []             # every voice line played (tests: no file twice in a round)
var col: VBoxContainer
var npb: PanelContainer
var chs: PanelContainer
var nay: PanelContainer
var who_l: Label
var last_l: Label
var head_rt: RichTextLabel
var chain_rt: RichTextLabel
var total_l: Label
var nay_chip: Label
var why_rt: RichTextLabel
var sub_l: Label
var next_rt: RichTextLabel
var rule_l: Label
var tag_p: PanelContainer
var tag_l: Label
var player: AudioStreamPlayer
var _dim_t := 0.0
static var _have = null


func build() -> void:
	name = "Booth"
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	position = Vector2(X_EDGE, TOP)
	clip_contents = true   # never past its box, whatever the words
	size = Vector2(WIDTH, LIM[0] - TOP)
	col = VBoxContainer.new()
	col.add_theme_constant_override("separation", 6)
	col.mouse_filter = Control.MOUSE_FILTER_IGNORE
	col.custom_minimum_size = Vector2(WIDTH, 0)
	add_child(col)
	npb = _slab(GOLD)
	var nv := _vbox(npb)
	who_l = _chip(nv, Color("#111111"), GOLD)
	last_l = _label(nv, 24, Color("#2e2600"), "semi")
	head_rt = _rich(nv, Color("#111111"))
	chs = _slab(DARK)
	var cv := _vbox(chs)
	chain_rt = _rich(cv, Color.WHITE)
	total_l = _label(cv, 24, Color("#cfd6e6"), "semi")
	nay = _slab(NAVY)
	var av := _vbox(nay)
	nay_chip = _chip(av, Color("#05070c"), CYAN)
	why_rt = _rich(av, WARM)
	sub_l = _label(av, 24, GREY, "semi")
	next_rt = _rich(av, Kit.TXT)
	rule_l = _label(av, 22, Color("#9aa6bd"), "semi")
	tag_p = PanelContainer.new()
	tag_p.add_theme_stylebox_override("panel", _style(Color("#b3121d"), 4, Vector4(12, 4, 12, 4)))
	tag_p.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	av.add_child(tag_p)
	tag_l = _label(tag_p, 24, Color.WHITE, "bold")
	tag_l.autowrap_mode = TextServer.AUTOWRAP_OFF
	tag_l.custom_minimum_size = Vector2.ZERO
	player = AudioStreamPlayer.new()
	player.bus = &"Voice" if AudioServer.get_bus_index("Voice") >= 0 else &"Master"
	player.volume_db = -1.4   # the web's 0.85
	player.finished.connect(_said)
	add_child(player)
	visible = false


## a new bout. spec: a watched bout (both men by name, nobody is "you")
func reset(G: Dictionary, spec: bool = false) -> void:
	G_now = G
	var names: Array = G.f.map(func(f): return str(f.n)) if G.has("f") else ["", ""]
	var ids: Array = G.f.map(func(f): return str(f.get("id", ""))) if G.has("f") else ["", ""]
	S = NR.session({"names": names, "ids": ids, "me": 0, "TUNE": G.get("T", {}), "have": have(), "spec": spec})
	side = 0
	pend = false
	take = ""
	story_lines = []
	shown = {}
	q = []
	if player != null:
		player.stop()
	talking = false
	visible = false


## the voice keys that have a file in the game (assets/audio/voice/narr), read once
static func have() -> Dictionary:
	if _have == null:
		_have = {}
		for key in W.BANK:
			if ResourceLoader.exists(W.res_path(W.voice_file(key, 0))):
				_have[key] = true
	return _have


## the side the booth stands on (0 left, 1 right; -1 hidden) - the replay words and the moment banners take the other edge
func side_now() -> int:
	return side if visible else -1


## the moment an exchange starts, before its first picture: a one-line LAST and who attacks
func begin(e: Dictionary) -> void:
	if S.is_empty():
		return
	if e.get("corner") != null or W.f(e, "round") or W.f(e, "end"):
		pend = true
		return
	var d: Dictionary = NR.begin(S, e, side)
	d.k = int(d.k)
	_paint(d, false)


## every log line AFTER its picture (as the web booth's line())
func line(e: Dictionary, G: Dictionary, spec: bool = false) -> void:
	if S.is_empty() or not is_same(G, G_now):
		reset(G, spec)
	if W.f(e, "round"):
		var r: Dictionary = NR.feed(S, e)
		take = W.plain(r.adv if r.adv != "" else r.an.text)
		_paint({"bell": 1, "k": side, "text": r.pbp.text, "story": r.story}, true)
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
		var punched: bool = S.acc.any(func(l): return W.f(l, "p"))   # LAST clears at the first punch
		_paint({"n": e.get("x"), "k": int(x.k), "last": "" if punched else x.last, "text": x.text, "chain": x.chain}, b != null)
	else:
		var x: Dictionary = o.ex
		var d: Dictionary = x.row.duplicate()
		d.k = int(d.k)
		_paint(d, true)
		_speak([x.pbp.voice, x.an.voice], false)


## d: { k, n, last, text, chain, total, why, sub, next, rule, tag } or a bell { bell, k, text, story }
func _paint(d: Dictionary, pop: bool) -> void:
	var k: int = clampi(int(d.get("k", side)), 0, 1)
	var moved: bool = k != side or not visible
	side = k
	shown = d
	draws += 1
	visible = true
	var right: bool = side == 1
	var bell: bool = W.jt(d.get("bell"))
	var edge: Color = GOLD if bell else SIDE_COL[side]
	for p in [npb, chs, nay]:
		var sb := (p.get_theme_stylebox("panel") as StyleBoxFlat).duplicate() as StyleBoxFlat
		sb.border_width_left = 0 if right else EDGE_W
		sb.border_width_right = EDGE_W if right else 0
		sb.border_color = CYAN if p == nay else edge
		p.add_theme_stylebox_override("panel", sb)
	who_l.text = "BELL" if bell else ("PLAY-BY-PLAY" + (" - EXCHANGE %s" % W.js(d.n) if d.get("n") != null else ""))
	last_l.text = "LAST: " + str(d.get("last", "")) if not bell and W.jt(d.get("last")) else ""
	head_rt.text = bb(str(d.get("text", "")), "gold")
	var chain: String = str(d.get("chain", ""))
	chs.visible = not bell and (chain != "" or W.jt(d.get("total")))
	chain_rt.text = bb(chain, "chips")
	chain_rt.visible = chain != ""
	total_l.text = str(d.get("total", ""))
	total_l.visible = total_l.text != ""
	nay.visible = bell or W.jt(d.get("why"))
	nay_chip.text = "ROUND STORY" if bell else "WHY"
	if bell:
		why_rt.text = "\n".join((d.get("story", []) as Array).map(func(l): return bb(str(l), "dark")))
		sub_l.text = ""
		next_rt.text = ""
		rule_l.text = ""
		tag_l.text = ""
	else:
		why_rt.text = bb(str(d.get("why", "")), "dark")
		sub_l.text = str(d.get("sub", ""))
		var nx: String = str(d.get("next", ""))
		var i: int = nx.find(" - ")
		var who0: String = nx if i < 0 else nx.substr(0, i)
		var why0: String = "" if i < 0 else nx.substr(i + 3)
		next_rt.text = ("[b]%s[/b]%s" % [_esc(who0), (" - " + _esc(str(d.rule))) if W.jt(d.get("rule")) else ""]) if nx != "" else ""
		rule_l.text = W.cap(why0)
		tag_l.text = str(d.get("tag", ""))
		var amber: bool = W.t("TIRED|IN A ROW", tag_l.text)
		tag_p.add_theme_stylebox_override("panel", _style(Color("#a86a00") if amber else Color("#b3121d"), 4, Vector4(12, 4, 12, 4)))
	_fit()
	position.x = (1920.0 - X_EDGE - WIDTH) if right else X_EDGE
	if moved:   # NARRATE5: a side change slides the whole booth in from its own edge
		var to: float = position.x
		position.x = to + (90.0 if right else -90.0)
		modulate.a = 0.35
		var tw := create_tween().set_parallel(true)
		tw.tween_property(self, "position:x", to, 0.15).set_ease(Tween.EASE_OUT)
		tw.tween_property(self, "modulate:a", 1.0, 0.15)
	elif pop:
		modulate.a = 1.0


## the step-down: the biggest tier whose height fits between TOP and the tray under this side
func _fit() -> void:
	var lim: float = LIM[side] - TOP
	for t in TIERS.size():
		tier = t
		_sizes(TIERS[t])
		if need() <= lim:
			break
	# still too tall at the last tier: the chain keeps its newest lines ("..." says some went), then the grey sub goes
	var ch: PackedStringArray = str(shown.get("chain", "")).split("\n", false)
	while need() > lim and ch.size() > 1:
		ch.remove_at(0)
		chain_rt.text = "[color=#9aa6bd]...[/color]\n" + bb("\n".join(ch), "chips")
	if need() > lim:
		sub_l.visible = false
		rule_l.visible = false
	size = Vector2(WIDTH, lim)


func _sizes(z: Array) -> void:
	_fs(head_rt, z[0])
	_fs(chain_rt, z[1])
	_fs(why_rt, z[9] if nay_chip.text == "ROUND STORY" else z[2])
	sub_l.add_theme_font_size_override("font_size", maxi(22, z[3]))
	sub_l.visible = z[3] > 0 and sub_l.text != ""
	_fs(next_rt, z[4])
	next_rt.visible = next_rt.text != ""
	rule_l.visible = z[5] > 0 and rule_l.text != ""
	last_l.visible = z[6] > 0 and last_l.text != ""
	tag_p.visible = z[7] > 0 and tag_l.text != ""
	who_l.add_theme_font_size_override("font_size", z[8])
	nay_chip.add_theme_font_size_override("font_size", z[8])


## the booth's height, measured from the words (the same in a headless test and on screen)
func need() -> float:
	var w: float = INNER
	var h := 0.0
	for p in [npb, chs, nay]:
		if not p.visible:
			continue
		h += PAD.y + PAD.w + 6.0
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
				h += float(tag_l.get_theme_font_size("font_size")) + 14.0
	return h


## [[k|words]] -> BBCode. how: "gold" (on the play-by-play slab), "chips" (the chain: each man's chip), "dark"
static func bb(s: String, how: String) -> String:
	var out := ""
	var at := 0
	for m in W.rx("\\[\\[([\\dgdaq])\\|([^\\]]*)\\]\\]").search_all(s):
		out += _esc(s.substr(at, m.get_start() - at))
		var k: String = m.get_string(1)
		var t: String = _esc(m.get_string(2))
		match k:
			"0", "1":
				if how == "chips":
					out += "[bgcolor=%s][color=#ffffff] %s [/color][/bgcolor]" % ["#1d5fd6" if k == "0" else "#c8202c", t]
				else:
					out += "[color=%s]%s[/color]" % [("#0b3fa8" if k == "0" else "#a3101c") if how == "gold" else ("#6aa6ff" if k == "0" else "#ff6b76"), t]
			"g":
				out += "[color=#aab3c5]%s[/color]" % t
			"d":
				out += "[i][color=#8fe9ff]%s[/color][/i]" % t
			"a":
				out += "[b][color=#ffe08a]%s[/color][/b]" % t
			"q":
				out += "[color=#9aa6bd]%s[/color]" % t
		at = m.get_end()
	return out + _esc(s.substr(at))


static func _esc(s: String) -> String:
	return s.replace("[", "[lb]")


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


## HUDC1's CRIT! slab wins its side for its 0.8 s: the booth on that side steps back (the punch is said once at a time)
func _process(dt: float) -> void:
	_dim_t -= dt
	if _dim_t > 0.0 or not visible:
		return
	_dim_t = 0.1
	var st: Node = get_parent().get_parent() if get_parent() != null else null
	var crit: Node = st.find_child("Crit", true, false) if st != null else null
	var on_me: bool = crit is Control and is_instance_valid(crit) and ((crit as Control).position.x > 900.0) == (side == 1)
	col.modulate.a = 0.12 if on_me else 1.0


# ---- the slabs ----
func _style(bg: Color, radius: int = 2, pad: Vector4 = PAD) -> StyleBoxFlat:
	var sb := StyleBoxFlat.new()
	sb.bg_color = bg
	sb.set_corner_radius_all(radius)
	sb.content_margin_left = pad.x
	sb.content_margin_top = pad.y
	sb.content_margin_right = pad.z
	sb.content_margin_bottom = pad.w
	return sb


func _slab(bg: Color) -> PanelContainer:
	var p := PanelContainer.new()
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.custom_minimum_size = Vector2(WIDTH, 0)
	p.add_theme_stylebox_override("panel", _style(bg))
	col.add_child(p)
	return p


func _vbox(p: Control) -> VBoxContainer:
	var v := VBoxContainer.new()
	v.add_theme_constant_override("separation", 2)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_child(v)
	return v


func _chip(parent: Control, bg: Color, fg: Color) -> Label:
	var p := PanelContainer.new()
	p.add_theme_stylebox_override("panel", _style(bg, 3, Vector4(10, 1, 10, 1)))
	p.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(p)
	var l := _label(p, 24, fg, "bold")
	l.autowrap_mode = TextServer.AUTOWRAP_OFF   # a chip is one short word
	l.custom_minimum_size = Vector2.ZERO
	return l


func _label(parent: Control, fs: int, c: Color, kind: String) -> Label:
	var l := Label.new()
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	l.custom_minimum_size = Vector2(INNER, 0)   # a wrapping line needs its width, or it reports one word a line
	l.add_theme_font_override("font", Kit.font_of(kind))
	l.add_theme_font_size_override("font_size", fs)
	l.add_theme_color_override("font_color", c)
	l.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(l)
	return l


func _rich(parent: Control, c: Color) -> RichTextLabel:
	var rt := RichTextLabel.new()
	rt.bbcode_enabled = true
	rt.fit_content = true
	rt.scroll_active = false
	rt.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rt.custom_minimum_size = Vector2(INNER, 0)
	rt.mouse_filter = Control.MOUSE_FILTER_IGNORE
	rt.add_theme_font_override("normal_font", Kit.font_of("bold"))
	rt.add_theme_font_override("bold_font", Kit.font_of("bold"))
	rt.add_theme_font_override("italics_font", Kit.font_of("slant"))
	rt.add_theme_color_override("default_color", c)
	parent.add_child(rt)
	return rt


func _fs(rt: RichTextLabel, fs: int) -> void:
	for key in ["normal_font_size", "bold_font_size", "italics_font_size"]:
		rt.add_theme_font_size_override(key, maxi(22, fs))
