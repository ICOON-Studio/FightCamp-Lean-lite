extends RefCounted
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")   # FIVEFIX1
const LOG := preload("res://scripts/ui/mmaduel/PCLog.gd")
## Puncher's Chance screen (MMAPORT3, S607): web/screens.mjs + help.mjs - the pick screen (RULES LIVE 1.4 / TEST 1.5, your fighter,
## his fighter, the bout number, FIGHT), the end screen (who won, how, the judges' cards, the numbers, REMATCH / NEW BOUT / PICK
## FIGHTERS) and HOW TO PLAY (the whole game in eight lines; it opens by itself the first time).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const FIGHTERS := ["fighter_pressure_boxer", "fighter_kickboxer", "fighter_chain_wrestler", "fighter_bjj_technician"]
const STATS := [["power", "POWER"], ["speed", "SPEED"], ["accuracy", "ACCURACY"], ["wrestling", "WRESTLING"], ["grappling", "GRAPPLING"], ["defense", "DEFENSE"], ["cardio", "CARDIO"]]


static func overlay(parent: Control, a: float = 0.94) -> Control:
	var o := Control.new()
	o.position = Vector2.ZERO
	o.size = Vector2(1920, 1080)
	o.mouse_filter = Control.MOUSE_FILTER_STOP
	parent.add_child(o)
	K.box(o, Rect2(0, 0, 1920, 1080), Color(0.02, 0.031, 0.051, a))
	return o


static func _fcard(o: Control, u, fid: String, side: String, sel: bool, pos: Vector2) -> void:
	var F: Dictionary = u.C.fighters[fid]
	var st: Dictionary = TX.STYLE[fid]
	var c := Control.new()
	c.position = pos
	c.size = Vector2(402, 300)
	o.add_child(c)
	var edge: Color = (K.YOU if side == "you" else K.HIM) if sel else K.LINE
	K.box(c, Rect2(0, 0, 402, 300), K.PAN)
	var t: Texture2D = Pics.tex("res://assets/decks/" + str(st.paint) + ".webp")
	if t != null:
		var host := Control.new()
		host.size = Vector2(200, 300)
		host.clip_contents = true
		host.mouse_filter = Control.MOUSE_FILTER_IGNORE
		c.add_child(host)
		var ts: Vector2 = t.get_size()
		var k: float = maxf(200.0 / ts.x, 300.0 / ts.y)
		var reg := Vector2(200, 300) / k
		var at := AtlasTexture.new()
		at.atlas = t
		at.region = Rect2((ts - reg) / 2.0, reg)
		var tr := TextureRect.new()
		tr.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
		tr.stretch_mode = TextureRect.STRETCH_SCALE
		tr.texture = at
		tr.size = Vector2(200, 300)
		tr.mouse_filter = Control.MOUSE_FILTER_IGNORE
		host.add_child(tr)
	K.lab(c, str(F.name).to_upper(), Vector2(212, 8), Vector2(186, 34), "b", 32, K.TXT)
	K.rt(c, str(st.line), Rect2(212, 42, 182, 36), 13, K.MUT)
	for i in STATS.size():
		var y: float = 86.0 + i * 20.0
		K.lab(c, STATS[i][1], Vector2(212, y), Vector2(90, 16), "r", 12, K.MUT)
		var v: int = int(F.stats.get(STATS[i][0], 0))
		K.drawn(c, Rect2(310, y + 3, 85, 10), func(d: Control):
			for j in 5:
				d.draw_rect(Rect2(j * 17, 0, 14, 10), K.GOLD if j < v else Color("#26303f")))
	K.box(c, Rect2(0, 0, 402, 300), Color(0, 0, 0, 0), edge, [3, 3, 3, 3] if sel else [2, 2, 2, 2])
	K.clickable(c, u.act_cb("pick:" + side + ":" + fid))


static func pick(parent: Control, u) -> Control:
	var o := overlay(parent)
	o.name = "Pick"
	var x0: float = 60.0
	# RULES: LIVE 1.4 / TEST 1.5
	var rl := K.lab(o, "RULES", Vector2(560, 48), Vector2(80, 36), "b", 22, K.MUT, 2)
	rl.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(rl, u.tip_for("res:RULESET"))
	var x: float = 652.0
	var line: String = ""
	var tag: String = str(u.rules_version)   # KD20: TEST 2.0 says 2.0
	for r in TX.RULESETS:
		var on: bool = r.v == u.rules_key
		var b: Button = K.btn(o, str(r.name) + " " + str(r.get("label", str(r.v).replace("v1", "1."))), Rect2(x, 48, 120, 36), "go" if on else "ghost small", u.act_cb("rules:" + str(r.v)), 20)
		b.name = "rules_" + str(r.v)
		K.tip(b, u.tip_for("rv:" + str(r.v)))
		x += 130.0
		if on:
			line = r.line
			tag = str(r.get("label", tag))
	var rline := K.lab(o, line, Vector2(x + 10, 34), Vector2(1900.0 - x - 10.0, 64), "r", 14, Color("#c3ccd9"))   # KD20: inside 1920, wrapped (it ran off the edge)
	rline.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	rline.clip_text = false
	K.lab(o, "PUNCHER'S CHANCE", Vector2(x0, 92), Vector2(1800, 84), "b", 84, K.GOLD)
	K.lab(o, "The tuned rules (v" + tag + ") against the computer. Pick your fighter, then his.", Vector2(x0, 176), Vector2(1800, 28), "r", 20, K.MUT)
	for r2 in [["you", 222.0], ["him", 544.0]]:
		K.lab(o, "YOU" if r2[0] == "you" else "HIM", Vector2(x0, r2[1]), Vector2(90, 300), "b", 44, K.YOU_T if r2[0] == "you" else K.HIM_T)
		for i in FIGHTERS.size():
			_fcard(o, u, FIGHTERS[i], r2[0], u.pick_sel[r2[0]] == FIGHTERS[i], Vector2(x0 + 112 + i * 424, r2[1]))
	var sl := K.lab(o, "BOUT No.", Vector2(470, 870), Vector2(120, 50), "b", 26, K.MUT, 2)
	sl.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(sl, u.tip_for("res:SEED"))
	var le := LineEdit.new()
	le.name = "SeedIn"
	le.text = u.pick_sel.seed
	le.position = Vector2(600, 870)
	le.size = Vector2(190, 50)
	le.add_theme_font_override("font", K.font("b"))
	le.add_theme_font_size_override("font_size", 30)
	le.add_theme_stylebox_override("normal", K.sbox(K.DARK, K.LINE, [2, 2, 2, 2]))
	le.add_theme_stylebox_override("focus", K.sbox(K.DARK, K.GOLD, [2, 2, 2, 2]))
	le.text_changed.connect(func(t: String): u.pick_sel.seed = t.strip_edges(); u.pick_sel.typed = true)   # REVIEWFIX2 10: a typed No. is kept
	o.add_child(le)
	K.btn(o, "NEW No.", Rect2(810, 870, 150, 50), "ghost", u.act_cb("reseed"))
	K.btn(o, "FIGHT", Rect2(980, 862, 300, 66), "go", u.act_cb("fight"), 44).name = "Fight"
	K.rt(o, K.bb("v" + TX.VERSION, 18, K.GOLD) + " " + str(TX.CHANGES[0][1]), Rect2(x0, 990, 1800, 70), 14, K.MUT)
	K.btn(o, "BACK", Rect2(x0, 870, 140, 50), "ghost", u.act_cb("leave")).name = "Back"
	var dk: String = F5.difficulty(u)   # FIVEFIX1 item 3: who reads
	K.rt(o, "THE COMPUTER: " + K.bb(F5.DIFF[dk].name, 20, K.GOLD) + " - " + F5.DIFF[dk].line + ". Change it in SETTINGS.", Rect2(x0 + 150, 940, 1650, 30), 15, K.MUT, 0, false).name = "Who"   # the game's way out (the page is a tab)
	return o


static func end(parent: Control, u) -> Control:
	var o := overlay(parent, 0.82)
	o.name = "End"
	var st: Dictionary = u.st
	var ov: Dictionary = st.over
	var H: int = u.human
	var win: String = "YOU WIN" if ov.winner == H else ("DRAW" if ov.winner < 0 else "HE WINS")
	var col: Color = K.YOU if ov.winner == H else (K.GOLD if ov.winner < 0 else K.HIM)
	var tcol: Color = K.YOU_T if ov.winner == H else (K.GOLD if ov.winner < 0 else K.HIM_T)
	var bx := Control.new()
	bx.position = Vector2(580, 150)
	bx.size = Vector2(760, 690)
	o.add_child(bx)
	K.box(bx, Rect2(0, 0, 760, 690), K.PAN, K.LINE, [2, 8, 2, 2])
	K.box(bx, Rect2(0, 0, 760, 8), col)
	K.lab(bx, win, Vector2(0, 28), Vector2(760, 104), "b", 110, tcol, 1)
	var ko: bool = ov.method != "DECISION" and ov.method != "DRAW"
	K.lab(bx, str(TX.METHOD.get(ov.method, ov.method)) + (" · ROUND " + str(ov.round) if ko else " · " + str(st.rules.rounds) + " ROUNDS"), Vector2(0, 134), Vector2(760, 40), "b", 34, K.GOLD, 1)
	var y: float = 178.0
	if ov.get("cards") != null:
		var parts: Array = []
		for n in ov.cards:
			var t: Array = ov.cards[n]
			parts.append(str(n).to_lower() + " judge " + K.bb(t[H], 24, K.YOU_T) + "-" + K.bb(t[1 - H], 24, K.HIM_T))
		K.rt(bx, "      ".join(parts), Rect2(0, y, 760, 34), 15, K.MUT, 1, false)
		y += 36.0
	# FIVEFIX1 item 2: one plain line from the fight's own log, each judge's rounds, the damage by round; the log one click away
	var why = F5.why_of(st, H)
	K.box(bx, Rect2(40, y + 4, 680, 60), Color("#121b2c"))
	K.box(bx, Rect2(40, y + 4, 4, 60), K.YOU if why.won else K.HIM)
	K.rt(bx, str(why.text), Rect2(54, y + 10, 660, 52), 19, K.TXT, 0, true).name = "Why"
	y += 70.0
	if u.end_log:
		var lg := Control.new()
		lg.position = Vector2(40, y)
		lg.size = Vector2(680, 290)
		bx.add_child(lg)
		LOG.render(lg, st.log, st.log.size(), u)
		y += 298.0
	else:
		var JR: Dictionary = F5.judge_rounds(st)
		var DR: Array = F5.dmg_by_round(st)
		var cx: float = 300.0
		for i in DR.size():
			K.lab(bx, "R" + str(i + 1), Vector2(cx + i * 90, y), Vector2(80, 20), "r", 14, K.MUT, 1)
		y += 20.0
		var jrows: Array = []
		for n2 in JR:
			jrows.append([str(n2).to_lower(), JR[n2], true])
		jrows.append(["damage", DR, false])
		for jr in jrows:
			K.lab(bx, jr[0], Vector2(120, y), Vector2(170, 26), "r", 14, K.MUT, 2)
			for i in jr[1].size():
				var sc: Array = jr[1][i]
				var c0: Color = K.MUT if sc[H] == sc[1 - H] else (K.YOU_T if sc[H] > sc[1 - H] else K.HIM_T)
				K.rt(bx, (K.bb(str(sc[H]) + "-" + str(sc[1 - H]), 22, c0) if jr[2] else K.bb(sc[H], 22, K.YOU_T) + "-" + K.bb(sc[1 - H], 22, K.HIM_T)), Rect2(cx + i * 90, y - 2, 80, 28), 14, K.MUT, 1, false)
			y += 26.0
		y += 4.0
	var tot := func(p: int, k: String) -> int:
		var a: int = 0
		for r in st.score:
			a += (r[p].dmg.HEAD + r[p].dmg.BODY + r[p].dmg.LEGS) if k == "dmg" else int(r[p][k])
		return a
	var rows: Array = [[str(u.names[H]).to_upper(), "", str(u.names[1 - H]).to_upper()]]
	for rr in [["DAMAGE DONE", "dmg"], ["KNOCKDOWNS", "kd"], ["TAKEDOWNS", "td"], ["POSITIONS WON", "adv"], ["SUBMISSION TRIES", "sub"]]:
		rows.append([str(tot.call(H, rr[1])), rr[0], str(tot.call(1 - H, rr[1]))])
	y += 8.0
	if u.end_log:
		rows = []
	for r3 in rows:
		K.lab(bx, r3[0], Vector2(40, y), Vector2(210, 40), "b", 30, K.YOU_T, 1)
		K.lab(bx, r3[1], Vector2(250, y), Vector2(260, 40), "r", 14, K.MUT, 1)
		K.lab(bx, r3[2], Vector2(510, y), Vector2(210, 40), "b", 30, K.HIM_T, 1)
		K.box(bx, Rect2(40, y + 41, 680, 1), Color("#1f2a3d"))
		y += 44.0
	y += 14.0
	K.btn(bx, "REMATCH", Rect2(90, y, 220, 60), "go", u.act_cb("rematch"), 36).name = "Rematch"
	K.btn(bx, "NEW BOUT", Rect2(326, y + 6, 180, 50), "", u.act_cb("again"))
	K.btn(bx, "PICK FIGHTERS", Rect2(522, y + 6, 200, 50), "ghost", u.act_cb("picker"))
	K.btn(bx, "FIGHT LOG" if not u.end_log else "THE NUMBERS", Rect2(522, y + 62, 200, 40), "ghost small", u.act_cb("endlog"), 20).name = "EndLog"
	K.lab(bx, "Bout No. " + str(u.seed) + " - the same number deals the same cards.", Vector2(40, y + 72), Vector2(470, 22), "r", 14, K.MUT, 0)
	var bh: float = y + 122.0   # the box ends with its content (the page's auto height)
	bx.size.y = bh
	bx.position.y = (1080.0 - bh) / 2.0
	bx.get_child(0).size.y = bh
	return o


static func help(parent: Control, u) -> Control:
	var o := overlay(parent, 0.88)
	o.name = "Help"
	var px := Control.new()
	px.position = Vector2(420, 130)
	px.size = Vector2(1080, 820)
	o.add_child(px)
	K.box(px, Rect2(0, 0, 1080, 820), K.PAN, K.GOLD, [2, 2, 2, 2])
	K.lab(px, "HOW TO PLAY", Vector2(34, 24), Vector2(1000, 50), "b", 46, K.GOLD)
	var y: float = 86.0
	for ln in TX.HOW_TO_PLAY:
		K.lab(px, ln[0], Vector2(34, y + 6), Vector2(130, 30), "b", 26, K.YOU_T)
		var r := K.rt(px, str(ln[1]), Rect2(182, y + 6, 864, 60), 20, K.TXT)
		var lines: int = ceili(str(ln[1]).length() * 10.2 / 864.0)
		y += maxf(46.0, 18.0 + 27.0 * lines)
		K.box(px, Rect2(34, y - 2, 1012, 1), Color("#1d2840"))
		r.size.y = 27.0 * lines + 4
	K.lab(px, "Hover any word, bar or number in the fight to see what it does.", Vector2(34, y + 12), Vector2(1000, 24), "r", 17, K.MUT)
	K.btn(px, "GOT IT", Rect2(34, y + 50, 260, 60), "go", u.act_cb("helpclose"), 44).name = "GotIt"
	K.btn(px, "SHOW ME AGAIN", Rect2(314, y + 56, 260, 50), "ghost", u.act_cb("coachagain"), 26).name = "CoachAgain"   # FIVEFIX1
	K.clickable(o, u.act_cb("helpclose"))
	px.mouse_filter = Control.MOUSE_FILTER_STOP
	return o
