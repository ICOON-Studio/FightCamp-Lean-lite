extends RefCounted
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")   # FIVEFIX1: DIFFICULTY
## MMAPORT4 (S607): the front end's screens, built for PCFront (500-line rule): the intro, the face-off card of the main menu, SETTINGS
## and WHAT'S NEW (web/menu.mjs introHTML / mainHTML / settingsHTML / newsHTML, menu.css). Every word is the page's (PCText4 / PCText).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const BLUR := preload("res://assets/ui/mmaduel/pc_blur.gdshader")
const GOLD := Color("#f2c14e")
const INK := Color("#e8edf5")
const MUT2 := Color("#8a97ad")
const BLUE := Color("#3d7fe0")
const RED := Color("#d9534a")


## a frosted panel (menu.css .mface / .mset / .ppan): the blurred screen under it, a dark wash, the two cut corners, a light top edge
static func frost(parent: Control, r: Rect2, cut: float, a: float = 0.62) -> Control:
	var c := Control.new()
	c.position = r.position
	c.size = r.size
	c.mouse_filter = Control.MOUSE_FILTER_PASS
	parent.add_child(c)
	var w: float = r.size.x
	var h: float = r.size.y
	var pts := PackedVector2Array([Vector2(cut, 0), Vector2(w, 0), Vector2(w, h - cut), Vector2(w - cut, h), Vector2(0, h), Vector2(0, cut)])
	var mask := Polygon2D.new()   # the cut shape: it draws nothing itself, it clips the blur and the wash to it
	mask.polygon = pts
	mask.clip_children = CanvasItem.CLIP_CHILDREN_ONLY
	c.add_child(mask)
	var bl := ColorRect.new()
	bl.size = r.size
	bl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var m := ShaderMaterial.new()
	m.shader = BLUR
	m.set_shader_parameter("lod", 3.2)
	m.set_shader_parameter("dim", 0.9)
	bl.material = m
	mask.add_child(bl)
	var wash := Polygon2D.new()
	wash.polygon = pts
	wash.color = Color(0.035, 0.055, 0.1, a)
	mask.add_child(wash)
	var top := Line2D.new()
	top.points = PackedVector2Array([Vector2(cut, 0), Vector2(w, 0)])
	top.width = 1.0
	top.default_color = Color(1, 1, 1, 0.12)
	c.add_child(top)
	return c


static func intro(f, body: Control) -> void:
	f.intro_ready = false
	var rm: bool = f.reduced()
	var ropes: Array = []
	for rr in [[0.0, BLUE, false], [960.0, RED, true]]:
		for yy in [236.0, 826.0]:
			var g := Gradient.new()
			g.set_color(0, Color(rr[1], 0.0) if not rr[2] else rr[1])
			g.set_color(1, rr[1] if not rr[2] else Color(rr[1], 0.0))
			var gt := GradientTexture2D.new()
			gt.gradient = g
			gt.width = 256
			gt.height = 4
			var t := TextureRect.new()
			t.texture = gt
			t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
			t.stretch_mode = TextureRect.STRETCH_SCALE
			t.position = Vector2(rr[0], yy)
			t.size = Vector2(960, 5)
			t.pivot_offset = Vector2(960.0 if rr[2] else 0.0, 2.5)
			t.scale = Vector2(1.0 if rm else 0.0, 1.0)
			t.modulate.a = 0.28 if rm else 1.0
			t.mouse_filter = Control.MOUSE_FILTER_IGNORE
			body.add_child(t)
			ropes.append(t)
	var tl: Array = f._title(body, Vector2(0, 250), 1920, 250, 330, 1)
	var sub := K.lab(body, T4.INTRO.sub, Vector2(0, 806), Vector2(1920, 40), "r", 30, Color("#c9d2df"), 1)
	var press := K.lab(body, T4.INTRO.press.to_upper(), Vector2(0, 900), Vector2(1920, 50), "b", 40, GOLD, 1)
	if rm or f.host.instant:
		f.intro_ready = true
		return
	for t in ropes:
		var tw: Tween = t.create_tween()
		tw.tween_interval(0.12)
		tw.tween_property(t, "scale:x", 1.0, 0.5).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_IN_OUT)
		tw.tween_interval(0.3)
		tw.tween_property(t, "modulate:a", 0.28, 0.8)
	tl[0].scale = Vector2(2.7, 2.7)
	tl[0].modulate.a = 0.0
	tl[1].position.y += 90
	tl[1].modulate.a = 0.0
	var a: Tween = tl[0].create_tween()
	a.tween_interval(0.62)
	a.tween_property(tl[0], "scale", Vector2.ONE, 0.46).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	a.parallel().tween_property(tl[0], "modulate:a", 1.0, 0.2)
	var b: Tween = tl[1].create_tween()
	b.tween_interval(0.8)
	b.tween_property(tl[1], "position:y", tl[1].position.y - 90, 0.55).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
	b.parallel().tween_property(tl[1], "modulate:a", 1.0, 0.3)
	for pair in [[sub, 1.45], [press, 2.0]]:
		pair[0].modulate.a = 0.0
		pair[0].position.y += 18
		var c: Tween = pair[0].create_tween()
		c.tween_interval(pair[1])
		c.tween_property(pair[0], "modulate:a", 1.0, 0.6)
		c.parallel().tween_property(pair[0], "position:y", pair[0].position.y - 18, 0.6).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
	var br: Tween = press.create_tween().set_loops()
	br.tween_interval(2.6)
	br.tween_property(press, "modulate:a", 0.35, 1.2)
	br.tween_property(press, "modulate:a", 1.0, 1.2)
	var ft: Tween = f.create_tween()
	ft.tween_interval(0.64)
	ft.tween_callback(func(): f._snd("punch_power_head", 0.7))
	ft.tween_property(f.flash, "color:a", 0.5, 0.05)
	ft.tween_property(f.flash, "color:a", 0.0, 0.21)
	var s: Tween = f.create_tween()
	s.tween_interval(0.64)
	for o in [Vector2(-14, 6), Vector2(12, -8), Vector2(-8, 4), Vector2(6, -2), Vector2(-2, 1), Vector2.ZERO]:
		s.tween_property(body, "position", o, 0.055)
	f.get_tree().create_timer(2.0).timeout.connect(func(): f.intro_ready = true)



## the face-off card (main menu, right): your corner v his, FIGHT THIS BOUT / CHANGE FIGHTERS, the rules line
static func face(f, body: Control) -> void:
	var u = f.host
	var p: Control = frost(body, Rect2(1150, 330, 660, 470), 28, 0.58)
	var y: float = 34.0
	for side in [0, 1]:
		var fid: String = u.pick_sel.you if side == 0 else u.pick_sel.him
		var stl: Dictionary = TX.STYLE.get(fid, {})
		K.lab(p, "BLUE CORNER" if side == 0 else "RED CORNER", Vector2(40, y), Vector2(580, 22), "b", 18, MUT2, 0)
		K.lab(p, str(u.C.fighters[fid].name).to_upper() if u.C.has("fighters") and u.C.fighters.has(fid) else "", Vector2(40, y + 20), Vector2(580, 64), "b", 64, Color("#9cc2ff") if side == 0 else Color("#ff9a90"), 0)
		K.lab(p, str(stl.get("line", "")), Vector2(40, y + 84), Vector2(580, 24), "r", 18, Color("#aeb8c8"), 0)
		y += 116.0
		if side == 0:
			K.box(p, Rect2(40, y + 36, 230, 2), Color(BLUE, 0.55))
			K.lab(p, "VS", Vector2(270, y), Vector2(120, 76), "b", 74, GOLD, 1)
			K.box(p, Rect2(390, y + 36, 230, 2), Color(RED, 0.55))
			y += 84.0
	var b1 := K.btn(p, T4.FACE.go, Rect2(40, y + 18, 290, 54), "go", func(): f.go("quick"), 30)
	b1.name = "FightThisBout"
	K.btn(p, T4.FACE.change, Rect2(346, y + 18, 274, 54), "ghost", func(): f.go("fight"), 30).name = "ChangeFighters"
	var rv: Dictionary = {}
	for r in TX.RULESETS:
		if r.v == u.rules_key:
			rv = r
	K.lab(p, str(rv.get("name", "")) + " rules " + str(rv.get("label", str(rv.get("v", "")).replace("v1", "1."))), Vector2(40, y + 86), Vector2(580, 22), "r", 16, MUT2, 0)
	if not (f.reduced() or u.instant):
		p.modulate.a = 0.0
		p.position.x += 90
		var tw: Tween = p.create_tween()
		tw.tween_interval(0.35)
		tw.tween_property(p, "position:x", p.position.x - 90, 0.7).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		tw.parallel().tween_property(p, "modulate:a", 1.0, 0.45)


static func _head(f, p: Control, title: String) -> void:
	K.btn(p, "BACK", Rect2(52, 52, 130, 56), "ghost", func(): f.go("back"), 30).name = "Back"
	for lay in [[Vector2(-3, 0), BLUE], [Vector2(3, 0), RED], [Vector2.ZERO, INK]]:
		K.lab(p, title, Vector2(212, 30) + lay[0], Vector2(1200, 100), "b", 96, lay[1], 0)


## a switch of a few values (menu.css .seg / .sg): the one on is gold
## REVIEWFIX2 7: the switches wrap inside their column (max_w) and the rules' each say their set on hover; returns the height used
static func seg(f, p: Control, pos: Vector2, key: String, opts: Array, cur: String, max_w: float = 467.0) -> float:
	var x: float = pos.x
	var y: float = pos.y
	for o in opts:
		var on: bool = str(o[0]) == cur
		var w: float = 26.0 + str(o[1]).length() * 13.0
		if x + w > pos.x + max_w:
			x = pos.x
			y += 46.0
		var b := K.btn(p, str(o[1]), Rect2(x, y, w, 40), "go" if on else "ghost", func(): f.set_opt(key, str(o[0])), 24)
		b.name = "set_" + key + "_" + str(o[0])
		if key == "rules" and f.host != null:
			K.tip(b, f.host.tip_for("rv:" + str(o[0])))
		x += w
	return y - pos.y + 40.0


static func settings(f, body: Control) -> void:
	var u = f.host
	var p: Control = frost(body, Rect2(160, 100, 1600, 880), 34)
	_head(f, p, "SETTINGS")
	var rows: Dictionary = {}
	for r in T4.SETTINGS:
		rows[r[0]] = r[1]
	var rules_line: String = preload("res://scripts/ui/mmaduel/PCFix2.gd").RULES_ROW   # REVIEWFIX2 7: was every set's line (150 words): DIFFICULTY and INTRO sat below 1080
	var cols: Array = [["Gameplay", [["Hints", rows.get("Hints", ""), "seg", "hints", [["0", "OFF"], ["1", "ON"]], "1" if u.hints else "0"],
		["Rules", rules_line, "seg", "rules", TX.RULESETS.map(func(r): return [r.v, str(r.name) + " " + str(r.get("label", str(r.v).replace("v1", "1.")))]), u.rules_key],
		["Difficulty", "Learner: " + F5.DIFF.learner.line + ". Fighter: " + F5.DIFF.fighter.line + ". Your first bout is against the Learner.", "seg", "diff", [["learner", "LEARNER"], ["fighter", "FIGHTER"]], F5.difficulty(u)]]],   # FIVEFIX1
		["Screen", [["Intro", rows.get("Intro", ""), "seg", "intro", [["on", "PLAY"], ["off", "SKIP"]], str(u.setting("intro", "on"))],   # REVIEWFIX2 7: in the Screen column, inside 1080
		["Fight screen layout", rows.get("Fight screen layout", ""), "btn", "edithud", "EDIT LAYOUT"],
		["Reset layout", rows.get("Reset layout", ""), "btn", "resethud", "SURE? RESET" if f._reset_armed else "RESET"],
		["Menu background", rows.get("Menu background", ""), "seg", "menubg", [["film", "FILM"], ["painted", "PAINTED"], ["still", "STILL"]],   # MENUFILM1: took the Motion row's place
			"still" if str(u.setting("motion", "full")) == "reduced" else str(u.setting("menubg", "film"))]]],
		["View and sound", [["Fight view", "3D: our men in the ring play every exchange. Pictures: the drawn men.", "seg", "view3d", [["3d", "3D"], ["pictures", "PICTURES"]], str(u.setting("view3d", "3d"))],   # FIGHT3D1
		["Ground camera", "The view on the mat: from above, low from the side, or three-quarter high.", "seg", "groundcam", [["A", "ABOVE"], ["B", "LOW SIDE"], ["C", "3/4"]], str(u.setting("groundcam", "B"))],   # S612: his Q-459 pick B + C598 "add option to select camera"
		["Sound", rows.get("Sound", ""), "seg", "sound", [["on", "ON"], ["off", "OFF"]], str(u.setting("sound", "on"))],
		["Volume", "", "vol"]]]]
	for ci in cols.size():
		var x: float = 52.0 + ci * 515.0
		K.lab(p, str(cols[ci][0]).to_upper(), Vector2(x, 160), Vector2(467, 46), "b", 40, GOLD, 0)
		K.box(p, Rect2(x, 208, 467, 2), Color(GOLD, 0.3))
		var y: float = 226.0
		for row in cols[ci][1]:
			K.lab(p, row[0], Vector2(x, y), Vector2(467, 30), "rb", 24, INK, 0)
			var hl: float = 0.0
			if str(row[1]) != "":
				var r2 := K.rt(p, str(row[1]), Rect2(x, y + 32, 460, 90), 17, Color("#a6b1c2"), 0, true)
				r2.fit_content = true
				hl = maxf(24.0, ceil(str(row[1]).length() / 48.0) * 24.0)
			var cy: float = y + 40.0 + hl
			var ch: float = 40.0
			match row[2]:
				"seg":
					ch = seg(f, p, Vector2(x, cy), row[3], row[4], str(row[5]))
				"btn":
					K.btn(p, row[4], Rect2(x, cy, 220, 46), "" if row[3] == "edithud" else "ghost", func(): f.go(row[3]), 30).name = row[3]
				"vol":
					var sl := HSlider.new()
					sl.min_value = 0
					sl.max_value = 100
					sl.step = 1
					sl.value = float(u.setting("volume", 80))
					sl.position = Vector2(x, y + 40)
					sl.size = Vector2(320, 30)
					sl.name = "Volume"
					sl.value_changed.connect(func(v: float): f.set_volume(v))
					p.add_child(sl)
			y = cy + ch + 32.0
			K.box(p, Rect2(x, y - 14, 467, 1), Color(1, 1, 1, 0.06))


static func news(f, body: Control) -> void:
	var p: Control = frost(body, Rect2(160, 100, 1600, 880), 34)
	_head(f, p, "WHAT'S NEW")
	var sc := ScrollContainer.new()
	sc.position = Vector2(52, 170)
	sc.size = Vector2(1496, 674)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	p.add_child(sc)
	var col := VBoxContainer.new()
	col.custom_minimum_size = Vector2(1470, 0)
	col.add_theme_constant_override("separation", 0)
	sc.add_child(col)
	for i in mini(30, TX.CHANGES.size()):
		var c: Array = TX.CHANGES[i]
		var row := HBoxContainer.new()
		row.add_theme_constant_override("separation", 20)
		var v := Label.new()
		v.text = "v" + str(c[0])
		v.custom_minimum_size = Vector2(130, 0)
		v.add_theme_font_override("font", K.font("b"))
		v.add_theme_font_size_override("font_size", 28)
		v.add_theme_color_override("font_color", GOLD if i == 0 else MUT2)
		row.add_child(v)
		var t := Label.new()
		t.text = str(c[1])
		t.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		t.custom_minimum_size = Vector2(1300, 0)
		t.add_theme_font_override("font", K.font("r"))
		t.add_theme_font_size_override("font_size", 19)
		t.add_theme_color_override("font_color", Color.WHITE if i == 0 else Color("#c9d2df"))
		row.add_child(t)
		var mc := MarginContainer.new()
		mc.add_theme_constant_override("margin_top", 14)
		mc.add_theme_constant_override("margin_bottom", 14)
		mc.add_child(row)
		col.add_child(mc)
		var line := ColorRect.new()
		line.color = Color(1, 1, 1, 0.06)
		line.custom_minimum_size = Vector2(1470, 1)
		col.add_child(line)

## The main menu's lines: the page's (PCText4.MAIN), plus two the game adds. PRACTICE (S615, owner: "where did the direct
## control mode go ?" - the practice room sat behind GYM CAREER > FREE PLAY) after THE GAUNTLET; CAREER reads GYM CAREER and
## leads to the game's title (REVIEWFIX1 D9).
static func menu_items() -> Array:
	var out: Array = []
	for m in T4.MAIN:
		var x: Dictionary = m.duplicate()
		if x.id == "career":
			x.erase("locked")
			x.name = "GYM CAREER"
			x.line = "The gym career and the older prototypes (shelved): the game's title screen."
		out.append(x)
		if x.id == "gauntlet":
			out.append({"id": "practice", "name": "PRACTICE", "line": "Direct control: move your fighter and throw every punch on a key, against a sparring dummy."})
	return out


## PRACTICE: the practice room (scripts/freeplay, PRACTICE1) opens over the fight screen's host; the host sleeps under it
## (no menu film, no keys of its own - Esc belongs to the room) and wakes when the room closes.
static func practice(front) -> Control:
	var host: Node = front.host
	var room: Control = load("res://scripts/freeplay/FreePlay.gd").open(host.get_parent(), {"room": "practice"})
	host.visible = false
	host.process_mode = Node.PROCESS_MODE_DISABLED
	room.tree_exited.connect(func() -> void:
		if is_instance_valid(host) and host.is_inside_tree():
			host.process_mode = Node.PROCESS_MODE_INHERIT
			host.visible = true)
	return room
