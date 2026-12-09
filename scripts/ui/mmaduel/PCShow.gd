extends RefCounted
## MMAPORT4 (S607): the bout as a broadcast (web/show.mjs + show.css, MMAART2): the TALE OF THE TAPE before round 1 (both paintings
## slide in from their corners, the eight stats race side by side and count up, the rules line; 3.4 s), the ROUND n slam with the bell
## (above the men's heads, 1.15 s), the ROUND CARD between rounds over the board (END OF ROUND n, the three judges' scores flip in 0.42 s
## apart - the engine's own roundEdge + tenEightMargin through MDJudges -, YOUR / HIS / EVEN ROUND, each man's damage taken this round
## on our holo; 3.6 s) and the FINISH of each method (a slow push, the loser greyed, the winner's painting, the method slammed in, the
## numbers counting up; 4.6 s, a decision 5.9 s). A click on a sheet or Space cuts it short; SPEED scales every timing. Nothing here
## decides anything; nothing covers the men (the sheets sit over the board, below the ring). u = the screen.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const J := preload("res://scripts/rules/mmaduel/MDJudges.gd")
const HF := preload("res://scripts/ui/mmaduel/PCHitFx.gd")
const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const HOLO := preload("res://scripts/ui/mmaduel/PCHolo.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const GOLD := Color("#f2c14e")
const YOU := Color("#3d7fe0")
const HIM := Color("#d9534a")
const YOU_T := Color("#8db8ff")
const HIM_T := Color("#ff8f86")
const MUT := Color("#8b97ab")


## a wait that ends early on a click on the sheet or Space (u.skip / u.show_cut); SPEED scales it
static func sw(u, ms: float) -> void:
	var t0: int = Time.get_ticks_msec()
	while Time.get_ticks_msec() - t0 < ms / HF.spd(u) and not u.skip and not u.show_cut and u.is_inside_tree():
		await u.get_tree().process_frame
		while u.paused and u.is_inside_tree():
			await u.get_tree().process_frame


static func sheet(u, r: Rect2, name: String) -> Control:
	u.show_cut = false
	var o := Control.new()
	o.name = name
	o.position = r.position
	o.size = r.size
	o.mouse_filter = Control.MOUSE_FILTER_STOP
	o.gui_input.connect(func(e: InputEvent):
		if e is InputEventMouseButton and e.pressed:
			u.show_cut = true)
	u.showl.add_child(o)
	u.show_log.append(name)
	o.modulate.a = 0.0
	o.create_tween().tween_property(o, "modulate:a", 1.0, 0.28)
	u.show_now = name
	return o


static func close(u, o: Control, ms: float = 320.0) -> void:
	if not is_instance_valid(o):
		return
	var tw: Tween = o.create_tween()
	tw.tween_property(o, "modulate:a", 0.0, ms / 1000.0 / HF.spd(u))
	await tw.finished
	if is_instance_valid(o):
		o.queue_free()
	u.show_now = ""


static func _paint(parent: Control, fid: String, r: Rect2, edge: Color) -> TextureRect:
	var stl: Dictionary = TX.STYLE.get(fid, {})
	var clip := Control.new()
	clip.position = r.position
	clip.size = r.size
	clip.clip_contents = true
	clip.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(clip)
	var p := TextureRect.new()
	p.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	p.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	p.texture = Pics.tex("res://assets/decks/" + str(stl.get("paint", "boxing")) + ".webp")
	p.size = r.size
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	clip.add_child(p)
	K.box(clip, Rect2(0, r.size.y - 6, r.size.x, 6), edge)
	return p


static func _count(u, labels: Array, ms: float) -> void:
	var tw: Tween = u.create_tween()
	tw.tween_method(func(k: float):
		for l in labels:
			if is_instance_valid(l):
				l.text = str(roundi(float(l.get_meta("to")) * (1.0 - pow(1.0 - k, 3.0))))
	, 0.0, 1.0, ms / 1000.0 / HF.spd(u))


# ---- 1. the tale of the tape (3.4 s), then ROUND 1 and the bell
static func opening(u) -> void:
	var st: Dictionary = u.st
	var H: int = u.human
	var o: Control = sheet(u, Rect2(0, 0, 1920, 1080), "Tape")
	K.box(o, Rect2(0, 0, 1920, 1080), Color(0.016, 0.024, 0.043, 0.94))
	var sides: Array = []
	for k in 2:
		var p: int = H if k == 0 else 1 - H
		var stl: Dictionary = TX.STYLE.get(u.ids[p], {})
		var c := Control.new()
		c.size = Vector2(560, 1080)
		c.position = Vector2(-620 if k == 0 else 1980, 0)
		c.mouse_filter = Control.MOUSE_FILTER_IGNORE
		o.add_child(c)
		_paint(c, u.ids[p], Rect2(30, 90, 500, 690), YOU if k == 0 else HIM)
		var al: int = 0 if k == 0 else 2
		var b: Dictionary = u.bio if p != H else {}   # S610: the Gauntlet opponent's nickname / country / ring intro
		K.lab(c, "BLUE CORNER · YOU" if p == H else "RED CORNER" + (" · " + str(b.country).to_upper() if not b.is_empty() else ""), Vector2(40, 800), Vector2(480, 28), "b", 22, YOU_T if k == 0 else HIM_T, al)
		K.lab(c, str(u.names[p]).to_upper(), Vector2(40, 830), Vector2(480, 80), "b", 76, Color.WHITE, al)
		K.lab(c, ("\"" + str(b.nickname).to_upper() + "\" · " if not b.is_empty() else "") + str(stl.get("short", "")), Vector2(40, 908), Vector2(480, 36), "b", 30, GOLD, al)
		var tl := K.lab(c, ("“" + str(b.intro) + "”") if not b.is_empty() else str(stl.get("line", "")), Vector2(40, 944), Vector2(480, 48), "r", 18, MUT, al)
		tl.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		sides.append(c)
		var tw: Tween = c.create_tween()
		tw.tween_property(c, "position:x", 0.0 if k == 0 else 1360.0, 0.55 / HF.spd(u)).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	var mid := Control.new()
	mid.position = Vector2(560, 0)
	mid.size = Vector2(800, 1080)
	mid.mouse_filter = Control.MOUSE_FILTER_IGNORE
	o.add_child(mid)
	K.lab(mid, "TALE OF THE TAPE", Vector2(0, 260), Vector2(800, 64), "b", 54, Color.WHITE, 1)
	K.box(mid, Rect2(190, 326, 420, 4), GOLD)
	var nums: Array = []
	var bars: Array = []
	for i in T4.TAPE.size():
		var key: String = T4.TAPE[i][0]
		var a: int = int(st.f[H].s[key])
		var b: int = int(st.f[1 - H].s[key])
		var y: float = 356.0 + i * 50.0
		var la := K.lab(mid, "0", Vector2(35, y), Vector2(50, 50), "b", 36, Color.WHITE if a > b else Color("#c8d0dc"), 1)
		la.set_meta("to", a)
		var lb := K.lab(mid, "0", Vector2(715, y), Vector2(50, 50), "b", 36, Color.WHITE if b > a else Color("#c8d0dc"), 1)
		lb.set_meta("to", b)
		nums.append_array([la, lb])
		K.box(mid, Rect2(85, y + 18, 250, 14), Color("#141c2b"))
		K.box(mid, Rect2(505, y + 18, 210, 14), Color("#141c2b"))
		var ba := K.box(mid, Rect2(335, y + 18, 0, 14), YOU)
		var bb := K.box(mid, Rect2(505, y + 18, 0, 14), HIM)
		bars.append([ba, 250.0 * a / 5.0, true, i])
		bars.append([bb, 210.0 * b / 5.0, false, i])
		K.lab(mid, str(T4.TAPE[i][1]), Vector2(335, y), Vector2(170, 50), "b", 24, MUT, 1)
	var R: Dictionary = st.rules
	var rv: Dictionary = {}
	for r in TX.RULESETS:
		if r.v == u.rules_key:
			rv = r
	K.lab(mid, (str(rv.get("name", "RULES")) + " " + str(rv.get("label", str(u.rules_key).replace("v1", "1.")))).to_upper() + " · " + str(R.rounds) + " ROUNDS · " + str(R.slots) + " PLACES A TURN · " + str(R.ap) + " POINTS", Vector2(0, 770), Vector2(800, 30), "b", 22, GOLD, 1)
	var race: Tween = u.create_tween().set_parallel(true)
	race.tween_interval(0.65 / HF.spd(u))
	for bar in bars:
		var w: float = bar[1]
		race.tween_property(bar[0], "size:x", w, 0.9 / HF.spd(u)).set_delay((0.65 + bar[3] * 0.09) / HF.spd(u)).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		if bar[2]:
			race.tween_property(bar[0], "position:x", 335.0 - w, 0.9 / HF.spd(u)).set_delay((0.65 + bar[3] * 0.09) / HF.spd(u)).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	u.get_tree().create_timer(0.65 / HF.spd(u)).timeout.connect(func(): _count(u, nums, 900.0))
	await sw(u, 3400)
	await close(u, o, 280)
	await round_slam(u, 1)


# ---- the ROUND n slam (1.15 s) with the bell, above the men's heads
static func round_slam(u, n: int) -> void:
	u.snd.play("bell_round_start")
	var c := Control.new()
	c.position = Vector2(610, 168)
	c.size = Vector2(700, 96)
	c.pivot_offset = c.size / 2.0
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	u.fxl.add_child(c)
	var bg := Polygon2D.new()
	var sk: float = tan(deg_to_rad(8.0)) * 96.0
	bg.polygon = PackedVector2Array([Vector2(sk / 2, 0), Vector2(700 + sk / 2, 0), Vector2(700 - sk / 2, 96), Vector2(-sk / 2, 96)])
	bg.color = Color("#05070c")
	c.add_child(bg)
	K.box(c, Rect2(0, 0, 700, 4), GOLD)
	K.box(c, Rect2(0, 92, 700, 4), GOLD)
	var bell := TextureRect.new()
	bell.texture = load("res://assets/ui/mmaduel/fx/bell.svg")
	bell.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bell.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	bell.modulate = GOLD
	bell.position = Vector2(170, 21)
	bell.size = Vector2(54, 54)
	c.add_child(bell)
	K.lab(c, "ROUND " + str(n), Vector2(240, 3), Vector2(320, 90), "b", 84, Color.WHITE, 0)
	var dur: float = 1.15 / HF.spd(u)
	c.scale = Vector2(2.2, 2.2)
	c.modulate.a = 0.0
	var tw: Tween = c.create_tween()
	tw.tween_property(c, "scale", Vector2(0.96, 0.96), dur * 0.16)
	tw.parallel().tween_property(c, "modulate:a", 1.0, dur * 0.16)
	tw.tween_property(c, "scale", Vector2.ONE, dur * 0.08)
	tw.tween_interval(dur * 0.58)
	tw.tween_property(c, "position:x", c.position.x + 80, dur * 0.18)
	tw.parallel().tween_property(c, "modulate:a", 0.0, dur * 0.18)
	tw.tween_callback(c.queue_free)
	await sw(u, 900)


static func judge_round(R: Dictionary, r: Array) -> Array:
	var out: Array = []
	for name in J.PROFILES:
		var e: Dictionary = J.round_edge(R, r, J.PROFILES[name])
		if int(e.win) < 0:
			out.append({"name": name, "pts": [10, 10]})
			continue
		var big: bool = int(r[e.win].kd) >= 1 or float(e.gap) >= float(R.tenEightMargin)
		var pts: Array = [0, 0]
		pts[e.win] = 10
		pts[1 - int(e.win)] = 8 if big else 9
		out.append({"name": name, "pts": pts})
	return out


## a judge's card: the back first, then it flips (scale.x through 0) to its face with the score
static func jcard(parent: Control, pos: Vector2, sz: Vector2, name: String, y: int, h: int, px: int) -> Control:
	var c := Control.new()
	c.position = pos
	c.size = sz
	c.pivot_offset = sz / 2.0
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	parent.add_child(c)
	var back := K.box(c, Rect2(Vector2.ZERO, sz), Color("#111a2b"), Color("#2c3b57"), [3, 3, 3, 3])
	back.name = "Back"
	var face := Control.new()
	face.name = "Face"
	face.size = sz
	face.visible = false
	face.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.add_child(face)
	var t := TextureRect.new()
	t.texture = load("res://assets/ui/mmaduel/fx/judge_card.svg")
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_SCALE
	t.size = sz
	face.add_child(t)
	K.lab(face, name.to_lower() + " judge", Vector2(0, sz.y * 0.16), Vector2(sz.x, 18), "b", 15, Color("#5d5440"), 1)
	K.rt(face, "[center]" + K.cl(y, Color("#1d4fb8") if y > h else Color("#333333")) + K.cl("-", Color("#333333")) + K.cl(h, Color("#c0281e") if h > y else Color("#333333")) + "[/center]",
		Rect2(0, sz.y * 0.26, sz.x, px + 24), px, Color("#333333"), 1, true).add_theme_font_override("normal_font", K.font("b"))   # fit_content: a 48 px line is taller than px + 10 and was clipped away
	return c


static func flip(c: Control, s: float) -> void:
	var tw: Tween = c.create_tween()
	tw.tween_property(c, "scale:x", 0.0, s / 2.0)
	tw.tween_callback(func():
		c.get_node("Back").visible = false
		c.get_node("Face").visible = true)
	tw.tween_property(c, "scale:x", 1.0, s / 2.0)


# ---- 2. the round card (3.6 s)
static func round_card(u, s: Dictionary, n: int) -> void:
	if n - 1 >= s.score.size():
		return
	var R: Dictionary = u.st.rules
	var r: Array = s.score[n - 1]
	var H: int = u.human
	var o: Control = sheet(u, Rect2(0, 640, 1920, 440), "RoundCard")
	K.box(o, Rect2(0, 0, 1920, 440), Color("#070b14"))
	K.box(o, Rect2(0, 0, 1920, 4), GOLD)
	for k in 2:
		var p: int = H if k == 0 else 1 - H
		var dm: Dictionary = r[1 - p].dmg
		var x0: float = 60.0 if k == 0 else 1440.0
		K.lab(o, str(u.names[p]).to_upper(), Vector2(x0, 50), Vector2(420, 46), "b", 40, YOU_T if k == 0 else HIM_T, 0 if k == 0 else 2)
		var hl := HOLO.new()
		hl.position = Vector2(x0 if k == 0 else x0 + 290, 110)
		hl.size = Vector2(130, 260)
		o.add_child(hl)
		var lit: Dictionary = {}
		for z in ["HEAD", "BODY", "LEGS"]:
			lit[z.to_lower()] = "red" if int(dm[z]) >= 4 else ("amber" if int(dm[z]) >= 1 else "")
		hl.set_lit(lit)
		var zi: int = 0
		for z2 in ["HEAD", "BODY", "LEGS"]:
			var on: bool = int(dm[z2]) > 0
			K.rt(o, K.cl(z2 + " ", Color("#e6e9ee") if on else Color("#56627a")) + K.cl("-" + str(dm[z2]) if on else "0", K.DMG if on else Color("#56627a")),
				Rect2(x0 + 150 if k == 0 else x0, 160 + zi * 50, 270, 40), 26, Color("#e6e9ee"), 0 if k == 0 else 2, false).add_theme_font_override("normal_font", K.font("b"))
			zi += 1
	K.lab(o, "END OF ROUND " + str(n), Vector2(560, 40), Vector2(800, 70), "b", 64, Color.WHITE, 1)
	var JR: Array = judge_round(R, r)
	var cards: Array = []
	for i in JR.size():
		cards.append(jcard(o, Vector2(960 - 3 * 190 / 2.0 - 26 + i * 216, 130), Vector2(190, 150), str(JR[i].name), int(JR[i].pts[H]), int(JR[i].pts[1 - H]), 64))
	var yw: int = JR.filter(func(j): return j.pts[H] > j.pts[1 - H]).size()
	var hw: int = JR.filter(func(j): return j.pts[1 - H] > j.pts[H]).size()
	var ver := K.lab(o, "YOUR ROUND" if yw >= 2 else ("HIS ROUND" if hw >= 2 else "EVEN ROUND"), Vector2(560, 300), Vector2(800, 50), "b", 40, YOU_T if yw >= 2 else (HIM_T if hw >= 2 else MUT), 1)
	ver.modulate.a = 0.0
	ver.pivot_offset = ver.size / 2.0
	ver.scale = Vector2(1.6, 1.6)
	for i in cards.size():
		u.get_tree().create_timer((0.6 + i * 0.42) / HF.spd(u)).timeout.connect(func(): if is_instance_valid(cards[i]): flip(cards[i], 0.45 / HF.spd(u)))
	var vt: Tween = ver.create_tween()
	vt.tween_interval(1.95 / HF.spd(u))
	vt.tween_property(ver, "modulate:a", 1.0, 0.25)
	vt.parallel().tween_property(ver, "scale", Vector2.ONE, 0.25)
	await sw(u, 3600)
	await close(u, o)


# ---- 3. the finish (4.6 s, a decision 5.9 s)
static func totals(u, st: Dictionary) -> Array:
	var landed: Array = [0, 0]
	for e in st.log:
		if e.t == "DMG" and int(e.d) > 0:
			landed[e.p] += 1
	var tot := func(p: int, f: Callable) -> int:
		var a := 0
		for r in st.score:
			a += int(f.call(r[p]))
		return a
	return [["STRIKES LANDED", landed], ["DAMAGE DONE", [tot.call(0, func(x): return x.dmg.HEAD + x.dmg.BODY + x.dmg.LEGS), tot.call(1, func(x): return x.dmg.HEAD + x.dmg.BODY + x.dmg.LEGS)]],
		["KNOCKDOWNS", [tot.call(0, func(x): return x.kd), tot.call(1, func(x): return x.kd)]], ["TAKEDOWNS", [tot.call(0, func(x): return x.td), tot.call(1, func(x): return x.td)]]]


static func finish(u, st: Dictionary) -> void:
	var o0: Dictionary = st.over
	var H: int = u.human
	var fin: Dictionary = T4.FINISH.get(str(o0.method), T4.FINISH.DECISION)
	var win: int = int(o0.winner)
	var lose: int = -1 if win < 0 else 1 - win
	var s: Dictionary = u.D.snap(st, u.human)
	var mid: Vector2 = Vector2(960, 420)
	if st.ground == null and st.kd == null:
		mid = (ART.contact_at(s, H, 0, "BODY") + ART.contact_at(s, H, 1, "BODY")) / 2.0
	HF.push(u, mid, 1.09, 2.6 / HF.spd(u), 0.0)
	var grey: ColorRect = null
	if lose >= 0 and st.ground == null:
		grey = ColorRect.new()
		grey.color = Color(0.1, 0.1, 0.12, 0.0)
		grey.mouse_filter = Control.MOUSE_FILTER_IGNORE
		if st.kd == null:
			var b: Rect2 = ART.man_box(s, H, lose)
			grey.position = Vector2(b.position.x - 40, 150)
			grey.size = Vector2(b.size.x + 80, 490)
		else:
			var left: bool = lose == H
			grey.position = Vector2(0 if left else 960, 150)
			grey.size = Vector2(960, 490)
		var m := ShaderMaterial.new()   # the loser greyed: what is under him, greyed and darkened (show.css .loser)
		m.shader = preload("res://assets/ui/mmaduel/pc_blur.gdshader")
		m.set_shader_parameter("lod", 0.0)
		m.set_shader_parameter("dim", 0.7)
		m.set_shader_parameter("sat", 0.0)
		grey.material = m
		grey.color.a = 1.0
		grey.modulate.a = 0.0
		u.fxl.add_child(grey)
		grey.create_tween().tween_property(grey, "modulate:a", 1.0, 0.9)
	if fin.look != "dec":
		u.arena.flash_crowd(14, 1.4)
		if fin.look == "ko":
			HF.shake(u, 12)
			HF.frame(u, 0.7)
	var wp: int = win if win >= 0 else H
	var who: String = "NO WINNER" if win < 0 else ("YOU WIN" if win == H else "HE WINS")
	var how: String = str(fin.sub)
	if o0.method == "SUBMISSION" and st.sub != null:
		how = "arm lock" if str(st.sub.get("type", "")) == "ARM" else "choke"
	var when: String = (str(st.rules.rounds) + " ROUNDS") if fin.look == "dec" else ("ROUND " + str(o0.get("round", st.round)))
	var o: Control = sheet(u, Rect2(0, 640, 1920, 440), "Finish")
	K.box(o, Rect2(0, 0, 1920, 440), Color("#070b14"))
	K.box(o, Rect2(0, 0, 1920, 4), GOLD)
	var right: bool = win >= 0 and win != H
	var pc := Control.new()
	pc.size = Vector2(420, 380)
	pc.position = Vector2((1920 - 60 - 420) if right else 60, 30)
	pc.mouse_filter = Control.MOUSE_FILTER_IGNORE
	o.add_child(pc)
	var pt: TextureRect = _paint(pc, u.ids[wp], Rect2(0, 0, 420, 380), GOLD if win < 0 else (HIM if right else YOU))
	if win < 0:
		pt.modulate = Color(0.75, 0.75, 0.75)
	var px0: float = pc.position.x
	pc.position.x += 560 if right else -560
	pc.create_tween().tween_property(pc, "position:x", px0, 0.6 / HF.spd(u)).set_delay(0.2).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	var mx: float = 60.0 if right else 500.0
	var icon := TextureRect.new()
	icon.texture = load("res://assets/ui/mmaduel/fx/" + str(fin.icon) + ".svg")
	icon.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	icon.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	icon.position = Vector2(mx + 420 - 110, -10)
	icon.size = Vector2(220, 220)
	icon.pivot_offset = Vector2(110, 110)
	icon.modulate.a = 0.0
	icon.visible = fin.look != "dec"
	o.add_child(icon)
	var jd: float = 1.3 if fin.look == "dec" else 0.0
	var title: String = str(fin.title)
	var cards: Array = []
	if fin.look == "dec" and o0.get("cards") != null:
		var votes: Array = []
		var i := 0
		for nm in o0.cards:
			var t: Array = o0.cards[nm]
			votes.append(H if t[H] > t[1 - H] else (1 - H if t[1 - H] > t[H] else -1))
			cards.append(jcard(o, Vector2(mx + 420 - 260 + i * 176, 150), Vector2(160, 112), str(nm), int(t[H]), int(t[1 - H]), 48))
			i += 1
		var agree: int = votes.filter(func(v): return v == win).size()
		title = "DRAW" if win < 0 else ("UNANIMOUS DECISION" if agree == 3 else ("MAJORITY DECISION" if agree == 2 and votes.has(-1) else "SPLIT DECISION"))
	u.show_log.append("Finish:" + title)
	var tcol: Color = Color("#ffd33d") if fin.look == "ko" else (HIM_T if fin.look == "tko" else (Color("#c7a6ff") if fin.look == "sub" else Color.WHITE))
	var tl := K.lab(o, title, Vector2(mx, 20 if fin.look != "dec" else 40), Vector2(840, 150 if fin.look != "dec" else 96), "b", 150 if fin.look != "dec" else 92, tcol, 1)
	tl.add_theme_constant_override("outline_size", 8)
	tl.add_theme_color_override("font_outline_color", Color("#05070c"))
	tl.pivot_offset = tl.size / 2.0
	tl.scale = Vector2(2.6, 2.6)
	tl.modulate.a = 0.0
	var y2: float = 270.0 if fin.look == "dec" else 176.0
	var sub := K.lab(o, how + " · " + when, Vector2(mx, y2), Vector2(840, 34), "b", 28, MUT, 1)
	var wl := K.lab(o, who + (" · " + str(u.names[win]).to_upper() if win >= 0 else ""), Vector2(mx, y2 + 40), Vector2(840, 54), "b", 46, GOLD if win < 0 else (YOU_T if win == H else HIM_T), 1)
	sub.modulate.a = 0.0
	wl.modulate.a = 0.0
	var nx: float = 60.0 if not right else 1430.0
	if not right:
		nx = 1430.0
	else:
		nx = 500.0 + 840.0 - 420.0 - 430.0 + 60.0
	var nums: Array = []
	var nb := Control.new()
	nb.position = Vector2(1430 if not right else 960, 40)   # his win: the title holds 60-900, his picture 1440-1860
	nb.size = Vector2(430, 360)
	nb.modulate.a = 0.0
	nb.mouse_filter = Control.MOUSE_FILTER_IGNORE
	o.add_child(nb)
	var tt: Array = totals(u, st)
	for i2 in tt.size():
		var y3: float = i2 * 74.0
		var a := K.lab(nb, "0", Vector2(0, y3), Vector2(70, 54), "b", 44, YOU_T, 1)
		a.set_meta("to", int(tt[i2][1][H]))
		K.lab(nb, str(tt[i2][0]), Vector2(70, y3), Vector2(290, 54), "b", 22, MUT, 1)
		var b2 := K.lab(nb, "0", Vector2(360, y3), Vector2(70, 54), "b", 44, HIM_T, 1)
		b2.set_meta("to", int(tt[i2][1][1 - H]))
		K.box(nb, Rect2(0, y3 + 60, 430, 1), Color("#1d2840"))
		nums.append_array([a, b2])
	for i3 in cards.size():
		u.get_tree().create_timer((0.5 + i3 * 0.38) / HF.spd(u)).timeout.connect(func(): if is_instance_valid(cards[i3]): flip(cards[i3], 0.45 / HF.spd(u)))
	var sl: Tween = o.create_tween()
	sl.tween_interval((0.3 + jd) / HF.spd(u))
	sl.tween_callback(func(): if fin.look != "dec": u.snd.play("crowd_roar"))
	sl.tween_property(tl, "scale", Vector2.ONE, 0.45).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	sl.parallel().tween_property(tl, "modulate:a", 1.0, 0.2)
	sl.parallel().tween_property(icon, "modulate:a", 0.22, 0.6)
	sl.tween_property(sub, "modulate:a", 1.0, 0.3)
	sl.tween_property(wl, "modulate:a", 1.0, 0.3)
	var ct: Tween = o.create_tween()
	ct.tween_interval((1.1 + jd) / HF.spd(u))
	ct.tween_property(nb, "modulate:a", 1.0, 0.3)
	ct.tween_callback(func(): _count(u, nums, 1100.0))
	await sw(u, 4600 + jd * 1000.0)
	HF.release(u)
	if grey != null and is_instance_valid(grey):
		grey.queue_free()
	await close(u, o)
