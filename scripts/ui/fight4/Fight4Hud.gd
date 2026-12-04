extends Control
## GODOTFIGHT1B (S596): the HUD over the ring. HUDC1 (S597, his pick Q-S294-373 "C bold arcade", the C mock frames
## ops/previews/s596_hudfx/mock/C_arcade_*.png, the web page v0.597 the same): look C -
##  - the two plates at the TOP corners: black slanted slabs, the holo fighter in the outer corner with the HEAD and BODY
##    numbers ON the figure (Fight4Holo), the name in big slanted type, the style, STAMINA and GUARD as gauges (Fight4Gauge:
##    the number big, pips that drain), the chips under the slab (the weightiest that fit, the rest in "+N MORE");
##  - the middle: the judges' score either side of the R hexagon (round, EXCH n / 10), the lead ribbon under it (YOUR LEAD /
##    IRON LEADS; the fight's moments flash on it, Fight4Fx);
##  - the range tabs CLOSE / MID / LONG over the combination; the exchange as picture tiles (Fight4Tiles) while it plays.
## It draws what the screen hands it: the bars AS THEY WERE at the line being shown (S), never the live rules.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const UI := preload("res://scripts/ui/UI.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Help := preload("res://scripts/ui/fight4/Fight4StateHelp.gd")
const Holo := preload("res://scripts/ui/fight4/Fight4Holo.gd")
const Gauge := preload("res://scripts/ui/fight4/Fight4Gauge.gd")
const Tiles := preload("res://scripts/ui/fight4/Fight4Tiles.gd")
const Call := preload("res://scripts/ui/fight4/Fight4Call.gd")

const STYLE_N := {"out": "Out-fighter", "press": "Pressure fighter", "counter": "Counter-puncher"}
const PW := 560.0                 # a plate's width (Kit.PLATE_L)
const SLAB_H := 150.0
const TEXT_IN := 206.0            # the words start this far in from the plate's outer edge (the holo + its badges, HUDC2)
const GAUGE_STEP := 172.0         # STAMINA to GUARD
const CHIP_GAP := 6.0
const TOOK_W := Vector2(64, 34)   # HUDC4: the "-26" chip (the C mock's)
## the weight of a chip: the first ones that fit are shown, the rest go in "+N MORE" (web v0.597.2: "at most 3 by weight")
const ORDER := ["DOWN", "HEAD HURT", "BODY HURT", "TIRED", "HOLDS", "FEINT"]

var bug: Control
var plates: Array = [null, null]
var holos: Array = [null, null]    # Fight4Holo per side, kept across refreshes (its numbers tween)
var gauges: Array = [[], []]       # HUDC1: [STAMINA, GUARD] per side, kept across refreshes (they tween)
var range_box: Control
var beats: Control
var flash: Label
var lane_data: Dictionary = {}     # the last exchange's tiles (Fight4Bottom's big line reads its end cells)
var slam: Control                  # HUDC1: the CRIT! slab
var _hp: Array = [-1, -1]          # HUDC1: head + body last shown per side, and what this exchange took ("-19" on the plate)
var _took: Array = [0, 0]
var _took_at: Array = ["", ""]
var slams := 0                     # tests: CRIT! slabs shown
var rep: Control                   # HUDC2: the replay words on the ring after an exchange
var replays := []                  # tests: the replay words shown last ([side, hits, words])
var who := ["YOU", "HIM"]          # HUDC2: how the screen names each side (YOU / IRON; both names when watched)
var _hb: Array = [[-1, -1], [-1, -1]]   # HUDC2: head, body last shown per side, and what this exchange took of each
var _tk: Array = [[0, 0], [0, 0]]
var so_far_lbl: Label              # HUDC4: Fight4Bottom's "so far" line while an exchange plays (kept current here)
var phase := ""                    # HUDC5: the screen's state (Fight4Bottom.redraw) - the corner's ribbon


func build() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	bug = _layer()
	plates = [_layer(), _layer()]
	for k in [0, 1]:
		var h = Holo.new()
		add_child(h)
		h.build(k)
		holos[k] = h
		var x0 := _x0(k)
		for i in 2:
			var g = Gauge.new()
			add_child(g)
			g.setup(["STAMINA", "GUARD"][i], [Kit.GOLD, Kit.GRN][i])
			g.position = Vector2(x0 + (_text_x(k) + i * GAUGE_STEP if k == 0 else PW - TEXT_IN - Gauge.W - (1 - i) * GAUGE_STEP), Kit.PLATE_L.position.y + 76.0)
			gauges[k].append(g)
	range_box = _layer()
	beats = _layer()
	slam = _layer()
	rep = _layer()
	rep.name = "Replay"


func _layer() -> Control:
	var c := Control.new()
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.size = Vector2(1920, 1080)
	add_child(c)
	return c


static func _x0(k: int) -> float:
	return 1920.0 - Kit.PLATE_L.position.x - PW if k == 1 else Kit.PLATE_L.position.x


static func _text_x(k: int) -> float:
	return TEXT_IN if k == 0 else 20.0


static func _clear(c: Control) -> void:
	for ch in c.get_children():
		c.remove_child(ch)
		ch.queue_free()


## everything above the hand: scr holds G, S (bars as shown), V (round, exchange, lead, score, kds as shown), HS (feints, holds played)
func refresh(scr) -> void:
	var G: Dictionary = scr.G
	var Wt := preload("res://scripts/ui/fight4/Fight4Watch.gd")
	who = [Wt.side_word("me", str(G.f[1].n)), Wt.side_word("he", str(G.f[1].n))]
	_bug(G, scr.V)
	for k in [0, 1]:
		_plate(k, scr)
	_range(scr.V.d)
	_so_far_now()


func _bug(G: Dictionary, V: Dictionary) -> void:
	_clear(bug)
	var T: Dictionary = G.T
	var sc: Array = V.score
	for k in [0, 1]:
		var bx := Kit.box(bug, Rect2(772.0 if k == 0 else 1088.0, 42, 60, 60), Color(0.02, 0.03, 0.05, 0.94), Kit.CLEAR, 2)
		bx.mouse_filter = Control.MOUSE_FILTER_PASS
		Kit.put(bx, D.num(sc[k]), 40, Kit.TXT, Rect2(0, 0, 60, 60), HORIZONTAL_ALIGNMENT_CENTER, "slant")
		Kit.help(bx, "# The judges - %s\nA ROUND|10 to its winner\nTHIS ROUND SO FAR|\n  you|%s\n  %s|%s" % ["you" if k == 0 else str(G.f[1].n), D.num(V.rd[0]), G.f[1].n, D.num(V.rd[1])], "down")
	var hex := Polygon2D.new()
	hex.polygon = PackedVector2Array([Vector2(840, 72), Vector2(870, 14), Vector2(1050, 14), Vector2(1080, 72), Vector2(1050, 130), Vector2(870, 130)])
	hex.color = Color(0.02, 0.03, 0.05, 0.94)
	bug.add_child(hex)
	var mid := Control.new()
	mid.position = Vector2(860, 14)
	mid.size = Vector2(200, 116)
	mid.mouse_filter = Control.MOUSE_FILTER_PASS
	bug.add_child(mid)
	Kit.help(mid, "# Round %s of %s\nEXCHANGE|%s of %s" % [D.num(V.r), D.num(T.rounds), D.num(mini(int(T.exch), int(V.x))), D.num(T.exch)], "down")
	Kit.put(mid, "R" + D.num(V.r), 50, Kit.GOLD, Rect2(0, 4, 200, 62), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	Kit.put(mid, "EXCH %s / %s" % [D.num(mini(int(T.exch), int(V.x))), D.num(T.exch)], 16, Kit.TXT, Rect2(0, 68, 200, 26), HORIZONTAL_ALIGNMENT_CENTER)
	var me_lead: bool = V.lead == 0
	var tab_txt := preload("res://scripts/ui/fight4/Fight4Watch.gd").lead_word(G, int(V.lead))   # FIGHTNET2: names when watched
	var tab_col: Color = Kit.ME if me_lead else Kit.HIM
	if G.over:   # S596: the end screen says who won, not whose lead it was
		tab_txt = "DRAW" if G.winner < 0 else preload("res://scripts/ui/fight4/Fight4Watch.gd").win_word(G, int(G.winner))
		tab_col = Kit.GOLD if G.winner < 0 else (Kit.ME if G.winner == 0 else Kit.HIM)
	elif phase == "corner":   # HUDC5 (critic 4 item 5): between rounds the lead banner gives way to where we are
		tab_txt = "CORNER - ROUND %s NEXT" % D.num(G.round); tab_col = Kit.GOLD
	var tab := Kit.slab(bug, Rect2(808, 136, 304, 42), tab_col)
	tab.name = "Lead"
	flash = Kit.put(tab, tab_txt, 34, Kit.INK if tab_col == Kit.GOLD else Color.WHITE, Rect2(0, 0, 304, 42), HORIZONTAL_ALIGNMENT_CENTER, "arcade")


## HUDC1 (the C mock's frame c): a crit slams a big yellow CRIT! slab in from the puncher's edge at chest height, the punch
## and its damage on a black strip under it; it holds, then slides out. Never over the men (they stand from x 520 to 1400).
func crit_slab(k: int, words: String, pace: float = 1.0) -> void:
	slams += 1
	_clear(slam)
	if pace <= 0.0:
		return
	var right := k == 1
	var box := Control.new()
	box.name = "Crit"
	box.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.size = Vector2(470, 190)
	box.position = Vector2(1920.0 - 470.0 if right else 0.0, 300)   # from his edge, never past it
	box.pivot_offset = Vector2(470.0 if right else 0.0, 95)
	box.scale = Vector2(0.15, 1.0)
	slam.add_child(box)
	var big := Kit.slab(box, Rect2(0, 0, 450, 124), Kit.GOLD)
	Kit.put(big, "CRIT!", 118, Kit.INK, Rect2(60 if not right else 40, 0, 380, 124), HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	var strip := Kit.slab(box, Rect2(0 if not right else 50, 128, 420, 50), Color(0.02, 0.03, 0.05, 0.94))
	# HUDC2 (critic 1 item 5: "the crit slab never says who landed it"): the thrower first - "YOU - CROSS -15 HEAD"
	Kit.put(strip, Kit.say(str(who[k]) + " - " + words), 30, Kit.ME if k == 0 else Kit.HIM, Rect2(30, 0, 370, 50), HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT, "arcade")
	var tw := box.create_tween()
	tw.tween_property(box, "scale", Vector2.ONE, 0.09).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	tw.tween_interval(0.9 * maxf(pace, 0.4))
	tw.tween_property(box, "modulate:a", 0.0, 0.3)
	tw.tween_callback(box.queue_free)


## HUDC2: the ribbon word for a crit - whose it is ("YOUR CRIT" / "IRON'S CRIT"), never just CRITICAL
func crit_word(k: int) -> String:
	return Kit.say("YOUR CRIT" if str(who[k]) == "YOU" else str(who[k]) + "'S CRIT")


## HUDC2 (item 1, frame b "2 HITS -19 HEAD"; his S597 "appear on either side"): after an exchange each man who landed gets his
## replay words big and slanted on HIS side, never over a fighter (REPLAY_KEEP_OUT); the ribbon says what comes next, "NEXT: YOUR
## LEAD" / "NEXT: IRON LEADS" (HUDC5: LEADS, never ATTACKS). Cleared by the next state.
const REPLAY_W := 500.0
const REPLAY_Y := 286.0
const REPLAY_KEEP_OUT := Rect2(640, 250, 640, 560)
static var _dmg_re: RegEx = null


func replay(scr) -> void:
	_clear(rep)
	replays = []
	if str(scr.state) != "continue":
		return
	var G: Dictionary = scr.G
	if not G.over and flash != null:
		var nk := int(scr.V.lead)
		var nw := "NEXT: YOUR LEAD" if str(who[nk]) == "YOU" else "NEXT: %s LEADS" % str(who[nk])
		flash.text = Kit.say(nw)
		var tab: Control = flash.get_parent()
		tab.add_theme_stylebox_override("panel", Kit.slab_style(Kit.ME if nk == 0 else Kit.HIM))
		flash.add_theme_color_override("font_color", Color.WHITE)
	if _dmg_re == null:
		_dmg_re = RegEx.create_from_string("-\\d+\\s*(HEAD|BODY|head|body)")
	var bs: int = scr.panels.booth_side() if scr.get("panels") != null and scr.panels.has_method("booth_side") else -1
	var used := {}   # NARREXE1: the booth holds its edge - a man's replay words on it go to the other edge, under the other man's
	for k in [0, 1]:
		var took: Array = _tk[1 - k]   # what k's punches took from the other man
		var hits := 0
		var names: Array = []   # S597: the landed punches, for the ringside call
		var crit := false
		for c in lane_data.get("cols", []):
			for x in (c as Dictionary).get("me" if k == 0 else "he", []):
				var t := "%s %s %s" % [str(x.get("stamp", "")), str(x.get("flag", "")), str(x.get("sub", ""))]
				if _dmg_re.search(t) != null and not str(x.get("cls", "")).contains(" df"):
					hits += 1
					names.append(str(x.get("title", "")))
					crit = crit or t.contains("CRIT")
		var dmg := int(took[0]) + int(took[1])
		if dmg <= 0:
			continue
		hits = maxi(1, hits)
		var parts: Array = []
		if int(took[0]) > 0:
			parts.append("-%d HEAD" % int(took[0]))
		if int(took[1]) > 0:
			parts.append("-%d BODY" % int(took[1]))
		var right: bool = (k == 1) != (k == bs)
		var col: Color = Kit.ME if k == 0 else Kit.HIM
		var box := Control.new()
		box.name = "Replay%d" % k
		box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		box.size = Vector2(REPLAY_W, 230)
		box.position = Vector2(1920.0 - 70.0 - REPLAY_W if right else 36.0, REPLAY_Y + (236.0 if used.has(right) else 0.0))
		used[right] = true
		rep.add_child(box)
		var al := HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT
		# a dark slanted slab behind, fading out toward the middle: the words read over the corner post and the crowd
		var g := Gradient.new()
		g.offsets = PackedFloat32Array([0.0, 0.55, 1.0])
		g.colors = PackedColorArray([Color(0.02, 0.03, 0.05, 0.82), Color(0.02, 0.03, 0.05, 0.6), Color(0.02, 0.03, 0.05, 0.0)])
		var gt := GradientTexture2D.new()
		gt.gradient = g
		gt.width = 64
		gt.height = 4
		gt.fill_from = Vector2(1.0, 0.5) if right else Vector2(0.0, 0.5)
		gt.fill_to = Vector2(0.0, 0.5) if right else Vector2(1.0, 0.5)
		var back := TextureRect.new()
		back.texture = gt
		back.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		back.stretch_mode = TextureRect.STRETCH_SCALE
		back.size = Vector2(REPLAY_W + (60.0 if right else 46.0), 226)
		back.position = Vector2(-20.0 if right else -36.0, -4)   # HUDC5 item 10: from the screen's edge (x 0), never past it
		back.mouse_filter = Control.MOUSE_FILTER_IGNORE
		box.add_child(back)
		var cr: Array = Call.rows(str(who[k]), names, int(took[0]), int(took[1]), crit)   # S597 owner: "like a speaker would say it"
		Kit.outline(Kit.put(box, Kit.say(cr[0]), 40, col, Rect2(0, 0, REPLAY_W, 46), al, "arcade")).add_theme_constant_override("outline_size", 8)
		var fs := Call.fit(cr[1], REPLAY_W, 96, 46)
		Kit.outline(Kit.put(box, cr[1], fs, col, Rect2(0, 44, REPLAY_W, 104), al, "arcade")).add_theme_constant_override("outline_size", 12)
		Kit.outline(Kit.put(box, cr[2], Call.fit(cr[2], REPLAY_W, 62, 40), Color.WHITE, Rect2(0, 146, REPLAY_W, 70), al, "arcade")).add_theme_constant_override("outline_size", 10)
		for l in box.get_children():
			if l is Label:
				(l as Label).clip_text = false   # the lean overhangs the box
		replays.append([k, hits, "  ".join(parts)])
		var dx := 60.0 if right else -60.0
		box.set_meta("at", box.position)   # where it settles (tests)
		box.position.x += dx
		var tw := box.create_tween()   # slides in from his edge, readable from the first frame
		tw.tween_property(box, "position:x", box.position.x - dx, 0.22).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)


## HUDC4 (critic 3 item 11: "put the result panel there from the first beat ('THE EXCHANGE SO FAR - IRON 1 HIT, -26 HEAD') so
## the band is one shape on every screen"): what each man has landed in this exchange so far, from the tiles shown and what
## the plates have lost - "IRON 1 HIT -26 HEAD", both men when both landed, "" when nothing clean has landed yet
func so_far() -> String:
	var re := RegEx.create_from_string("-(\\d+)\\s*(HEAD|BODY|head|body)")
	var out: Array = []
	for k in [0, 1]:   # what k's punches took, read off the beats shown (the tiles are the truth while the plates catch up)
		var hits := 0
		var took := [0, 0]
		for c in lane_data.get("cols", []):
			for x in (c as Dictionary).get("me" if k == 0 else "he", []):
				if str(x.get("cls", "")).contains(" df"):
					continue
				var m := re.search("%s %s %s" % [str(x.get("stamp", "")), str(x.get("flag", "")), str(x.get("sub", ""))])
				if m != null:
					hits += 1
					took[0 if m.get_string(2).to_upper() == "HEAD" else 1] += int(m.get_string(1))
		if hits == 0:
			continue
		var w := "%s %d HIT%s" % [str(who[k]), hits, "" if hits == 1 else "S"]
		for i in 2:
			if int(took[i]) > 0:
				w += "  -%d %s" % [int(took[i]), ["HEAD", "BODY"][i]]
		out.append(w)
	return Kit.say("   ".join(out))


## a fight moment as a word on the lead ribbon (fx.js): CRITICAL, KNOCKDOWN, HE MISSED, YOUR LEAD ... then it settles back
func moment(word: String, col: Color) -> void:
	if flash == null:
		return
	var tab: Control = flash.get_parent()
	var keep := flash.text
	flash.text = Kit.say(word)
	tab.add_theme_stylebox_override("panel", Kit.slab_style(col))
	flash.add_theme_color_override("font_color", Kit.INK if col.get_luminance() > 0.55 else Color.WHITE)
	tab.pivot_offset = tab.size / 2
	var tw := tab.create_tween()
	tw.tween_property(tab, "scale", Vector2(1.25, 1.25), 0.12)
	tw.tween_property(tab, "scale", Vector2.ONE, 0.25)
	tw.tween_interval(0.5)
	tw.tween_callback(func():
		if is_instance_valid(flash) and flash.text == word:
			flash.text = keep)


func _plate(k: int, scr) -> void:
	var c: Control = plates[k]
	_clear(c)
	var G: Dictionary = scr.G
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var s: Array = scr.S[k]
	var right := k == 1
	var col := Kit.HIM if right else Kit.ME
	var p := Control.new()   # the plate: the slab and the chips under it (tests: hud.plates[k].get_child(0))
	p.name = "Plate"
	p.position = Vector2(_x0(k), Kit.PLATE_L.position.y)
	p.size = Vector2(PW, Kit.CHIP_Y + 30.0)
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	c.add_child(p)
	Kit.slab(p, Rect2(0, 0, PW, SLAB_H), Kit.SLAB)
	Kit.slab(p, Rect2(0, SLAB_H - 5.0, PW, 5), col)
	var al := HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT
	var tx := _text_x(k)
	var tw := PW - TEXT_IN - 20.0
	var nm := Kit.put(p, str(f.n).to_upper(), 60, col, Rect2(tx, -2, tw, 58), al, "arcade")
	nm.clip_text = false   # the italic leans past its box: never cut
	nm.mouse_filter = Control.MOUSE_FILTER_PASS
	var a: Dictionary = f.a
	Kit.help(nm, "# %s - %s\nPOWER|%s\nSPEED|%s\nTIMING|%s\nDEFENCE|%s\nCHIN|%s\nCARDIO|%s" % [f.n, STYLE_N[f.style], a.power, a.speed, a.timing, a.defence, a.chin, a.cardio], "down", p)
	Kit.put(p, (STYLE_N[f.style] + (" - you" if k == 0 and not preload("res://scripts/ui/fight4/Fight4Watch.gd").on else "")).to_upper(), 14, Kit.DIM, Rect2(tx + (0.0 if right else 4.0), 58, tw - 4.0, 20), al)
	# HOLOHUD1 (owner Q-S294-367): no bars - the numbers sit on the holo's head and body, the parts glow by what is left
	holos[k].show_numbers(s[0], f.headMax, s[1], f.bodyMax, float(T.hurt), head_tip(T, f, s[0], k), body_tip(T, f, s[1]))
	gauges[k][0].show_value(float(s[2]), float(f.stMax), float(T.tired), Help.stamina_tip(G, k, s))
	gauges[k][1].show_value(float(s[3]), float(T.gmax), 0.0, "# Guard - %s of %s\nEACH BLOCKED PUNCH|takes 1 light, 2 medium, 4 heavy\nAT 0|the guard is BROKEN|red\nBACK|+%s each exchange" % [D.num(s[3]), D.num(T.gmax), T.regen])
	_took_slab(k, scr, p, s)
	var row := Control.new()
	row.name = "Chips"
	row.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.add_child(row)
	var items: Array = []
	var V: Dictionary = scr.V
	if V.kds[1 - k]:
		items.append(_chip("DOWN %s of %s" % [D.num(V.kds[1 - k]), D.num(T.kdWin)], Color("#e23b4a"), Kit.TXT, "# Knockdowns - %s\nTHE BOUT ENDS AT|%s|red" % [D.num(V.kds[1 - k]), D.num(T.kdWin)]))
	if s[0] <= f.headMax * T.hurt:
		items.append(_chip("HEAD HURT", Color("#e23b4a"), Kit.TXT, head_tip(T, f, s[0], k)))
	if s[1] <= f.bodyMax * T.hurt:
		items.append(_chip("BODY HURT", Color("#e23b4a"), Kit.TXT, "# Body hurt\nSTAMINA BACK|none between exchanges|red\n  body punches crit|+%s" % T.cHurt))
	if s[2] <= T.tired:
		var tc := _chip("TIRED", Kit.GOLD, Kit.INK, Help.tired_tip(G, k, s))
		tc.set_meta("chip", "TIRED")
		items.append(tc)
	var holds: int = int(scr.HS.hold.get(k, {}).get(V.r, 0))
	if T.holdWarn and holds:
		items.append(_chip("HOLDS %d of %s" % [holds, D.num(T.holdWarn)], Kit.GOLD, Kit.INK, "# Holds this round - %d\nTHE REFEREE WARNS AT|%s\nTAKES A POINT AT|%s|red" % [holds, D.num(T.holdWarn - 1), D.num(T.holdWarn)]))
	if T.feint:   # TIPS1: READY bright purple; USED grey, with the round it comes back
		var spent: bool = int(scr.HS.feint.get(k, -1)) == int(V.r)
		var last: bool = int(V.r) >= int(T.rounds)
		var back: String = "" if last else "back in round %s" % D.num(int(V.r) + 1)
		var ftip: String = "# Feint ready\nTHIS ROUND|one feint: the 1st punch shown, not thrown|pur"
		if spent:
			ftip = "# Feint used\nTHIS ROUND|used|dim\nBACK|%s" % ("not in this bout: the last round" if last else back.trim_prefix("back "))
		var fc := _chip("FEINT USED" if spent else "FEINT READY", Kit.OFF if spent else Color("#5b2fa0"), Kit.OFF_INK if spent else Color.WHITE, ftip)
		fc.set_meta("chip", "FEINT")
		fc.set_meta("feint_state", "used" if spent else "ready")
		items.append(fc)
	for it in items:
		row.add_child(it)
		Kit.help(it, it.get_meta("f4tip", ""), "down", p)
	lay_chips(row, items, right)


## HUDC1 (the C mock's frame b, "-19" in red on the plate): what this exchange has taken from him, head and body together, on
## a red slab beside his gauges; it stays until the next exchange starts
func _took_slab(k: int, scr, p: Control, s: Array) -> void:
	var hp := int(s[0]) + int(s[1])
	var key := "%s-%s" % [str(scr.V.r), str(scr.V.x)]
	if key != _took_at[k]:
		_took_at[k] = key
		_took[k] = 0
		_tk[k] = [0, 0]
	for i in 2:   # HUDC2: head and body apart, for the replay words ("-19 HEAD")
		if int(_hb[k][i]) >= 0 and int(s[i]) < int(_hb[k][i]):
			_tk[k][i] = int(_tk[k][i]) + int(_hb[k][i]) - int(s[i])
		_hb[k][i] = int(s[i])
	if _hp[k] >= 0 and hp < _hp[k]:
		_took[k] += _hp[k] - hp
	_hp[k] = hp
	if _took[k] <= 0:
		return
	var right := k == 1
	# HUDC4 (critic 3 item 2: "shrink the header '-26' slab to the mock's chip (about 60 x 34 px, red, at the right end of the
	# hurt man's panel)"): a small chip at the plate's inner end - the side slab and the tile carry the headline
	var tk := Kit.slab(p, Rect2(PW - TOOK_W.x - 44.0 if not right else 44.0, 24, TOOK_W.x, TOOK_W.y), Color("#e23b4a"))
	tk.name = "Took"
	Kit.put(tk, "-%d" % _took[k], 28, Color.WHITE, Rect2(0, 0, TOOK_W.x, TOOK_W.y), HORIZONTAL_ALIGNMENT_CENTER, "arcade")


## HUDC1: the chips in one row under the slab from the plate's outer edge, the weightiest first; what does not fit goes in
## a "+N MORE" chip whose help lists them (they stay in the row, hidden, so their state can still be read)
func lay_chips(row: Control, items: Array, right: bool) -> void:
	row.position = Vector2(0, Kit.CHIP_Y)
	row.size = Vector2(PW, 28)
	var x := 0.0
	var hid: Array = []
	for i in items.size():
		var it: Control = items[i]
		var ms := it.get_combined_minimum_size()
		var room := PW - (70.0 if i < items.size() - 1 else 0.0)
		if hid.is_empty() and x + ms.x <= room:
			it.size = ms
			it.position = Vector2(PW - x - ms.x if right else x, 0)
			x += ms.x + CHIP_GAP
		else:
			it.visible = false
			hid.append(it)
	if hid.size():
		var words: Array = hid.map(func(h): return "  " + ((h as Control).get_child(0) as Label).text if (h as Control).get_child(0) is Label else "")
		var more := _chip("+%d MORE" % hid.size(), Color("#2a3147"), Kit.TXT, "# Also\n" + "\n".join(words))
		row.add_child(more)
		Kit.help(more, more.get_meta("f4tip", ""), "down", row.get_parent())
		var ms := more.get_combined_minimum_size()
		more.size = ms
		more.position = Vector2(PW - x - ms.x if right else x, 0)


## BODY: the help the BODY bar had (HOLOHUD1: now on the holo's body number and torso)
static func body_tip(T: Dictionary, f: Dictionary, now) -> String:
	return "# Body - %s of %s\nHURT AT|%s (now %s)\nTHEN|no stamina back between exchanges\n  body punches crit|+%s\nSTOPPED AT|0" % [D.num(maxi(0, int(now))), D.num(f.bodyMax), D.num(floori(f.bodyMax * T.hurt)), D.num(maxi(0, int(now))), T.cHurt]


func _chip(text: String, bg: Color, ink: Color, tip: String, under: String = "") -> Control:
	var pc := PanelContainer.new()
	var st := Kit.slab_style(bg)
	st.content_margin_left = 9
	st.content_margin_right = 9
	pc.add_theme_stylebox_override("panel", st)
	pc.set_meta("bg", bg)
	Kit.help(pc, tip)
	var l := Kit.label(text, 22, ink, "arcade")   # HUDC5 (critic 4 item 6): the tags in the plates' bold italic, 22 px
	l.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	if under == "":
		pc.add_child(l)
		return pc
	var v := VBoxContainer.new()   # TIPS1: FEINT USED / back in round N
	v.add_theme_constant_override("separation", -4)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	v.add_child(l)
	v.add_child(Kit.label(under, 14, ink, "semi"))
	pc.add_child(v)
	return pc


## HEAD: when he is hurt, what a hurt head lets the other man do, and the knockout (numbers from TUNE)
static func head_tip(T: Dictionary, f: Dictionary, now, k: int) -> String:
	var hurt_at := floori(f.headMax * T.hurt)
	var who := "him" if k == 1 else "you"
	var kd: String = "any crit to the head can knock %s down" % who if T.kdLight else "a MEDIUM or HEAVY crit to the head (Cross or heavier) can knock %s down" % who
	return "# Head - %s of %s\nHURT AT|%s (now %s)\nTHEN|%s\n  head punches crit|+%s\nKO AT|0|red" % [D.num(maxi(0, int(now))), D.num(f.headMax), D.num(hurt_at), D.num(maxi(0, int(now))), kd, T.cHurt]


## HUDC1: the range as three slanted tabs over the combination (look C); the one he stands at in yellow
func _range(d: int) -> void:
	_clear(range_box)
	var p := Control.new()
	p.position = Vector2(30, 732)
	p.size = Vector2(384, 38)
	p.mouse_filter = Control.MOUSE_FILTER_PASS
	range_box.add_child(p)
	Kit.help(p, "# Range - out of reach\nNOTHING|lands from here" if d >= 4 else "# Range - %s\nAPART|%d tile%s" % [D.RANGE_N[d], d, "s" if d > 1 else ""], "up")
	for i in 3:
		var on := mini(3, d) == 3 - i and d < 4
		var tab := Kit.slab(p, Rect2(i * 128, 0, 122, 38), Kit.GOLD if on else Color(0.05, 0.06, 0.10, 0.92))
		Kit.put(tab, ["LONG", "MID", "CLOSE"][i], 28, Kit.INK if on else Kit.DIM, Rect2(0, 0, 122, 38), HORIZONTAL_ALIGNMENT_CENTER, "arcade")


## THE EXCHANGE: data from Fight4Beats.lanes, drawn as picture tiles (Fight4Tiles); title "LAST EXCHANGE" / "THIS EXCHANGE"
func lanes(data: Dictionary, title: String, sub: String, him: String) -> void:
	_clear(beats)
	lane_data = data
	Tiles.draw(beats, data, title, sub, him)
	_so_far_now()


func _so_far_now() -> void:
	if so_far_lbl != null and is_instance_valid(so_far_lbl):
		var t := so_far()
		so_far_lbl.text = t if t != "" else "NOTHING CLEAN YET"
		so_far_lbl.add_theme_color_override("font_color", Kit.TXT if t != "" else Kit.CAP)
