extends RefCounted
## HUDCLEAN1 (S610, owner on a still of the fight screen: "why the ropes are so high, the fight scene is covered by menus, fix this,
## use tooltips or modals for things that can be hidden"; "what guard pass does, it has no tooltip"; "there is no meter for guard
## anywhere"): the page's web/hudclean.mjs in the game.
## - the stage: the men (the ring player's camera, the ground, the click zones) 10% bigger about their feet and 6 px lower
##   (to_frame / scale_men; the zones and the mat through the StageScale holder so the hit push's own scale composes); the ring
##   painting and the crowd 60 px lower (PCArt, PCArena);
## - the click zones follow the men in the picture shown (men_boxes: measured from its own pixels), a soft tint under the mouse;
## - the position box -> one slim line (PCCorner.badge), its details in its hover (pos_tip);
## - the fight log -> a window (L, or the LOG strip at the stage's bottom-left that shows its last line; Esc, L or a click
##   outside shuts it; a new bout or the end shuts it);
## - a Guard meter beside the man whose Guard is up (points left, the hit it soaked named); nothing when it is down;
## - a ground move's hover in plain words from the card's own fields (move_tip).
## Display only: no rule, no number changes.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const LOG := preload("res://scripts/ui/mmaduel/PCLog.gd")
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")
const O := preload("res://scripts/rules/mmaduel/MDOdds.gd")
const SK := 1.1
const SDY := 6.0
const SOY := 600.0   # the frame y the stage grows about (the men's feet)
const MOVE := ["GROUND", "SUB", "ESCAPE", "STANDUP", "TAKEDOWN", "PULL_GUARD", "FOLLOW", "DISENGAGE"]
const LADDER := ["OPEN_GUARD", "CLOSED_GUARD", "HALF_GUARD", "SIDE_CONTROL", "MOUNT", "BACK_CONTROL"]
static var _boxes := {}


## a point of the unscaled stage (frame px) -> where it is drawn now
static func to_frame(p: Vector2) -> Vector2:
	return Vector2(960.0 + (p.x - 960.0) * SK, SOY + SDY + (p.y - SOY) * SK)


## a layer of the men (at the frame origin): scaled about the men's feet, moved down
static func scale_men(n: Control) -> void:
	n.pivot_offset = Vector2(960.0, SOY) - n.position
	n.scale = Vector2(SK, SK)
	n.position.y += SDY


## the holder the click zones and the mat go in (scaled like the men)
static func holder(u) -> Control:
	var w: Control = u.get_node_or_null("StageScale")
	if w == null:
		w = Control.new()
		w.name = "StageScale"
		w.size = Vector2(1920, 1080)
		w.mouse_filter = Control.MOUSE_FILTER_IGNORE
		u.add_child(w)
		scale_men(w)
	return w


# ---- the click zones on the men
## the men's boxes in a picture, in texture px [x0, y0, x1, y1, head x]: {"one": box} for a one-man layer, {"blue", "red"} for a
## pair picture (blue = the right-hand man in the picture; touching men split at the thinnest column between them)
static func men_boxes(tex: Texture2D, two: bool) -> Dictionary:
	if tex == null:
		return {}
	var key: String = str(tex.get_instance_id()) + ("2" if two else "1")
	if _boxes.has(key):
		return _boxes[key]
	var img: Image = tex.get_image()
	if img == null:
		return {}
	if img.is_compressed():
		img.decompress()
	var W0: float = img.get_width()
	var H0: float = img.get_height()
	var n: int = 160
	img.resize(n, n, Image.INTERPOLATE_NEAREST)
	var col: Array = []
	col.resize(n)
	col.fill(0)
	for x in n:
		for y in n:
			if img.get_pixel(x, y).a > 0.16:
				col[x] += 1
	var xs: Array = []
	for x in n:
		if col[x] > 1:
			xs.append(x)
	if xs.size() < 6:
		_boxes[key] = {}
		return {}
	var lo: int = xs[0]
	var hi: int = xs[xs.size() - 1]
	var box := func(x0: int, x1: int) -> Array:
		var y0: int = n
		var y1: int = 0
		var c0: int = x0
		var c1: int = x1
		while c0 < x1 and col[c0] <= 1:
			c0 += 1
		while c1 > c0 and col[c1] <= 1:
			c1 -= 1
		for x in range(c0, c1 + 1):
			for y in n:
				if img.get_pixel(x, y).a > 0.16:
					y0 = mini(y0, y)
					y1 = maxi(y1, y)
		var sx: float = 0.0
		var k: int = 0
		for x in range(c0, c1 + 1):
			for y in range(y0, int(y0 + (y1 - y0) * 0.12) + 1):
				if img.get_pixel(x, y).a > 0.16:
					sx += x
					k += 1
		var fx: float = W0 / n
		var fy: float = H0 / n
		return [c0 * fx, y0 * fy, (c1 + 1) * fx, (y1 + 1) * fy, ((sx / k) if k > 0 else (c0 + c1) / 2.0) * fx]
	var out: Dictionary
	if two:
		var a: int = lo + int((hi - lo) * 0.3)
		var b: int = lo + int((hi - lo) * 0.7)
		var cut: int = a
		for x in range(a, b + 1):
			if col[x] < col[cut]:
				cut = x
		out = {"red": box.call(lo, cut), "blue": box.call(cut + 1, hi)}
	else:
		out = {"one": box.call(lo, hi)}
	_boxes[key] = out
	return out


## a texture-px box on a TextureRect -> the stage's own px [x0, y0, x1, y1, head x] (its flip, its place, the scales between)
static func _to_stage(stage: Control, t: TextureRect, b: Array) -> Array:
	var ts: Vector2 = t.texture.get_size()
	var kx: float = t.size.x / ts.x
	var ky: float = t.size.y / ts.y
	var xf: Transform2D = stage.get_global_transform().affine_inverse() * t.get_global_transform()
	var px := func(x: float) -> float: return (ts.x - x) * kx if t.flip_h else x * kx
	var p0: Vector2 = xf * Vector2(px.call(b[0]), b[1] * ky)
	var p1: Vector2 = xf * Vector2(px.call(b[2]), b[3] * ky)
	var ph: Vector2 = xf * Vector2(px.call(b[4]), b[1] * ky)
	return [minf(p0.x, p1.x), minf(p0.y, p1.y), maxf(p0.x, p1.x), maxf(p0.y, p1.y), ph.x]


## [you, him] boxes in stage px from what the ring shows now ([] = none: the zones stay on the guard picture's spot)
static func live_boxes(stage: Control, art, human_blue: bool = true) -> Array:
	if art == null or art.ring == null:
		return []
	var r = art.ring
	if r.men != null and r.men.visible and r.men.texture != null and not r.lb.visible:
		var mb: Dictionary = men_boxes(r.men.texture, true)
		if mb.is_empty():
			return []
		return [_to_stage(stage, r.men, mb.blue), _to_stage(stage, r.men, mb.red)]
	if r.lb != null and r.lb.visible and r.lr.visible and r.lb.texture != null and r.lr.texture != null:
		var a: Dictionary = men_boxes(r.lb.texture, false)
		var b: Dictionary = men_boxes(r.lr.texture, false)
		if a.is_empty() or b.is_empty():
			return []
		return [_to_stage(stage, r.lb, a.one), _to_stage(stage, r.lr, b.one)]
	return []


## the shapes on a box in stage px (stage.mjs artZones): him - head / body / legs; you - the whole man
static func him_shapes(b: Array) -> Dictionary:
	var h: float = b[3] - b[1]
	return {"head": [["c", Vector2(b[4], b[1] + 0.09 * h), 0.085 * h + 4.0]], "body": [["r", Rect2(b[0] + 6, b[1] + 0.17 * h, b[2] - b[0] - 12, 0.35 * h)]],
		"legs": [["r", Rect2(b[0], b[1] + 0.52 * h, b[2] - b[0], 0.48 * h)]]}


static func self_shapes(b: Array) -> Array:
	var h: float = b[3] - b[1]
	return [["r", Rect2(b[0], b[1] + 0.17 * h, b[2] - b[0], 0.83 * h)], ["c", Vector2(b[4], b[1] + 0.09 * h), 0.085 * h + 4.0]]


# ---- the log window, its last line, the Guard meter
static func setup(u) -> void:
	var last := Control.new()
	last.name = "LogLast"
	last.position = Vector2(24, 602)
	last.size = Vector2(660, 28)
	u.add_child(last)
	K.clickable(last, func(): set_log(u, true))
	K.box(last, Rect2(0, 0, 62, 26), Color(0.02, 0.03, 0.05, 0.85), Color("#3a4a66"), [1, 1, 1, 1])
	K.lab(last, "LOG", Vector2(8, 1), Vector2(34, 24), "b", 18, K.TXT)
	K.lab(last, "L", Vector2(44, 3), Vector2(14, 22), "b", 14, K.GOLD)
	var t := K.lab(last, "", Vector2(74, 2), Vector2(580, 24), "r", 14, K.TXT)
	t.name = "Text"
	t.clip_text = true
	t.add_theme_constant_override("outline_size", 6)
	t.add_theme_color_override("font_outline_color", Color(0, 0, 0, 0.85))
	K.tip(last, {"title": "FIGHT LOG", "rows": [], "foot": "Every card of the bout in plain words. Click or press L to open it; Esc, L or a click outside shuts it."})
	var scrim := Control.new()
	scrim.name = "LogScrim"
	scrim.size = Vector2(1920, 1080)
	scrim.mouse_filter = Control.MOUSE_FILTER_STOP
	scrim.visible = false
	scrim.gui_input.connect(func(e: InputEvent):
		if e is InputEventMouseButton and e.pressed:
			scrim.accept_event()
			set_log(u, false))
	u.add_child(scrim)
	var gm := Control.new()
	gm.name = "GuardMeter"
	gm.size = Vector2(180, 64)
	gm.mouse_filter = Control.MOUSE_FILTER_PASS
	gm.visible = false
	u.add_child(gm)


static func log_open(u) -> bool:
	return bool(u.get_meta("log_open", false))


static func set_log(u, on: bool) -> void:
	u.set_meta("log_open", on)
	var f: Control = u.holders.get("flog")
	var sc: Control = u.get_node_or_null("LogScrim")
	if f == null or sc == null:
		return
	f.visible = on
	sc.visible = on
	if on:
		u.move_child(sc, -1)
		u.move_child(f, -1)
		_dress_log(f)
		if u.has_method("_raise"):
			u._raise()


## the window's own look over PCLog's: an opaque ground, the close mark
static func _dress_log(f: Control) -> void:
	if f.get_node_or_null("LClose") != null:
		return
	var bg := K.box(f, Rect2(Vector2.ZERO, f.size), Color("#05070c"), Color("#3a4a66"), [6, 2, 2, 2])
	f.move_child(bg, 0)
	var x := K.lab(f, "X", Vector2(f.size.x - 40, 6), Vector2(30, 30), "b", 26, K.MUT)
	x.name = "LClose"
	x.mouse_filter = Control.MOUSE_FILTER_STOP
	K.clickable(x, func(): set_log(f.get_parent(), false))


## every render (PunchersChance.render): the last line, the window kept as it is (shut on a new bout or at the end), the Guard meter
static func render(u, s: Dictionary, upto: int) -> void:
	var f: Control = u.holders.get("flog")
	var bout: int = int(u.get("play_gen")) if u.get("play_gen") != null else 0   # a new bout (start) counts play_gen up
	if int(u.get_meta("log_bout", -1)) != bout or (u.st != null and u.st.over != null):
		u.set_meta("log_bout", bout)
		set_log(u, false)
	if f != null:
		f.visible = log_open(u)
		if f.visible:
			_dress_log(f)
	var last: Control = u.get_node_or_null("LogLast")
	if last != null and u.st != null:
		var L: Array = LOG.lines(u.st.log, upto, u)
		var t: String = ""
		var re := RegEx.create_from_string("\\[[^\\]]*\\]")
		for i in range(L.size() - 1, -1, -1):
			if not str(L[i].cls).begins_with("turn"):
				t = re.sub(str(L[i].bb), "", true)
				break
		last.get_node("Text").text = t
		last.visible = u.pick_ov == null
	_guard(u, s, upto)


## a Guard is up (MDGuard: gZ is its zone while up, null once spent or his turn is over)
static func guard_up(f: Dictionary) -> bool:
	var z = f.get("gZ")
	return z != null and typeof(z) == TYPE_STRING and str(z) != ""


static func meter_text(n: int, mx: int) -> String:
	var t: String = ""
	for i in mx:
		t += "●" if i < n else "○"
	return t


static func last_soak(u, seat: int, upto: int) -> String:
	var L: Array = u.st.log
	for i in range(mini(upto, L.size()) - 1, -1, -1):
		var e: Dictionary = L[i]
		if e.t == "GUARD_SET" and int(e.p) == seat:
			return ""
		if e.t == "GUARD_SOAK" and int(e.p) == seat:
			var nm: String = ""
			for j in range(i - 1, -1, -1):
				if L[j].t == "SLOT":
					var c = u.C.cards.get(str(L[j].card))
					nm = str(c.name).replace(" (basic)", "") if c != null else ""
					break
			return "took " + str(e.d) + (" (a takedown " + str(e.get("ctrl", "")) + " harder)" if str(e.get("zone", "")) == "CONTROL" else "") + ((" · " + nm) if nm != "" else "")
	return ""


static func _guard(u, s: Dictionary, upto: int) -> void:
	var g: Control = u.get_node_or_null("GuardMeter")
	if g == null:
		return
	K.clear(g)
	var R: Dictionary = u.R
	var seat: int = -1
	for p in [0, 1]:
		if guard_up(s.f[p]) and R.get("guardPool", 0):
			seat = p
	g.visible = seat >= 0 and s.over == null and u.pick_ov == null
	if not g.visible:
		return
	var me: bool = seat == u.human
	var f: Dictionary = s.f[seat]
	var mx: int = int(R.guardPool)
	var edge: Color = Color("#3d7fe0") if me else Color("#d9534a")
	var soak: String = last_soak(u, seat, upto) if u.st != null else ""
	g.size = Vector2(180, 64 if soak != "" else 46)
	K.box(g, Rect2(Vector2.ZERO, g.size), Color(0.02, 0.03, 0.05, 0.82), edge, [4, 0, 0, 0])
	K.lab(g, "GUARD", Vector2(12, 4), Vector2(70, 20), "b", 18, Color("#9fc1ff") if me else Color("#ff9a92"))
	K.lab(g, str(f.gN) + " / " + str(mx), Vector2(84, 2), Vector2(80, 22), "b", 22, Color.WHITE)
	var n: int = int(f.gN)
	K.drawn(g, Rect2(12, 28, 156, 12), func(c: Control):
		var w: float = (156.0 - 4.0 * (mx - 1)) / mx
		for i in mx:
			var r := Rect2(i * (w + 4.0), 0, w, 12)
			c.draw_rect(r, (Color("#4f8ff0") if me else Color("#d9534a")) if i < n else Color("#1d2638"))
			c.draw_rect(r, Color("#8db8ff") if i < n else Color("#3a4a66"), false, 1.0))
	if soak != "":
		K.lab(g, soak, Vector2(12, 42), Vector2(160, 18), "r", 12, Color("#ffcf8a")).clip_text = true
	var box: Rect2 = u.art.man_box(s, u.human, seat) if s.ground == null and s.kd == null and u.art != null else Rect2()
	var x: float = (box.position.x - 192.0 if me else box.end.x + 12.0) if box.size.x > 0 else (560.0 if me else 1180.0)
	g.position = Vector2(clampf(x, 12.0, 1720.0), to_frame(Vector2(0, 300)).y)
	K.tip(g, {"title": ("YOUR" if me else "HIS") + " GUARD", "rows": [["points left", meter_text(n, mx)]], "foot": TX.RES.GUARD.does})


# ---- hovers
## a line of card names, each with its own hover (the hand's NOT NOW / ANSWERS lines): items [[bbcode, card id], ...]
static func tip_line(v: Control, u, head: String, items: Array, px: int, sep: String = "   ") -> void:
	var fl := HFlowContainer.new()
	fl.add_theme_constant_override("h_separation", 0)
	fl.add_theme_constant_override("v_separation", 0)
	fl.custom_minimum_size = Vector2(v.size.x, 0)
	fl.mouse_filter = Control.MOUSE_FILTER_PASS
	v.add_child(fl)
	var hl := K.rt(fl, head, Rect2(0, 0, 10, 18), px, K.MUT, 0, false)
	hl.clip_contents = false
	for i in items.size():
		var r := K.rt(fl, items[i][0] + (sep if i < items.size() - 1 else ""), Rect2(0, 0, 10, 18), px, K.MUT, 0, false)
		r.clip_contents = false
		r.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(r, u.tip_for("card:" + str(items[i][1])))


# ---- hovers
## the slim line's hover: where you are, what reaches him from here, the place's own words
static func pos_tip(u, s: Dictionary, q, key: String) -> Dictionary:
	var rows: Array = []
	if s.ground != null:
		rows.append(["who", ("you on top" if s.ground.top == u.human else "he is on top") + (("" if not str(s.ground.pos).ends_with("GUARD") else (", in his guard" if s.ground.top == u.human else ", in your guard")))])
	elif s.kd == null:
		rows.append(["range", "clinch" if s.clinch else str(s.range).to_lower()])
	if q != null and q.t == "commit":
		var F: Dictionary = F5.range_facts(q.st, q.pi)
		rows.append(["you reach", ", ".join(F.reach.slice(0, 5)) if not F.reach.is_empty() else "nothing from here"])
		if not F.price.is_empty():
			rows.append(["off range", ", ".join(F.price.slice(0, 4)), "sg"])
	return {"title": str(TX.POS.get(key, key)).to_upper(), "rows": rows, "foot": str(TX.POS_TIP.get(key, ""))}


## the Guard card's hover: the meter (full, or what is left while it is up)
static func guard_rows(u, who: int) -> Array:
	var R: Dictionary = u.C.rules
	var mx: int = int(R.get("guardPool", 0))
	var f = u.st.f[who] if u.st != null else null
	var up: bool = f != null and guard_up(f)
	return [["up now" if up else "when you answer", meter_text(int(f.gN) if up else mx, mx)]]


static func _place(p: String) -> String:
	for side in ["_TOP", "_BOTTOM"]:
		if p.ends_with(side):
			var b: String = p.trim_suffix(side)
			var nm: String = str(TX.POS.get(b, b)).to_lower()
			var g: bool = b.ends_with("GUARD")
			if side == "_TOP":
				return "on top" + ((" in his " + nm) if g else (", " + nm))
			return "underneath" + ((" with him in your " + nm) if g else (", " + nm))
	return {"STANDING": "standing", "CLINCH": "in the clinch", "KNOCKED_DOWN": "knocked down"}.get(p, str(TX.POS.get(p, p)).to_lower())


static func _from(src: Array) -> String:
	var top: Array = []
	var bot: Array = []
	var rest: Array = []
	for p in src:
		if str(p).ends_with("GUARD_TOP"):
			top.append(str(TX.POS[str(p).trim_suffix("_TOP")]).to_lower())
		elif str(p).ends_with("GUARD_BOTTOM"):
			bot.append(str(TX.POS[str(p).trim_suffix("_BOTTOM")]).to_lower())
		elif p != "OVER_DOWNED" and not rest.has(_place(p)):
			rest.append(_place(p))
	var out: Array = []
	if not top.is_empty():
		out.append("on top in his " + " or ".join(top).replace(" guard or ", " or "))
	if not bot.is_empty():
		out.append("underneath with him in your " + " or ".join(bot).replace(" guard or ", " or "))
	return ", or ".join((out + rest).slice(0, 3))


## a ground (takedown, escape, stand-up) card in plain words from its own fields (hudclean.mjs moveWords); {} = not such a card
static func move_tip(u, c: Dictionary, who: int) -> Dictionary:
	if not MOVE.has(str(c.kind)):
		return {}
	var d = c.get("destination_position_on_success")
	var dests: Array = []
	for t in (d.values() if typeof(d) == TYPE_DICTIONARY else [d]):
		if t != null and str(t) != "no_change" and not dests.has(str(t)):
			dests.append(str(t))
	var go: Array = []
	for t in dests:
		var w: String = _place(t)
		for pre in ["on top in his ", "underneath with him in your ", "on top, ", "underneath, "]:
			w = w.trim_prefix(pre)
		if not go.has(w):
			go.append(w)
	var step: String = ""
	if not dests.is_empty() and dests[0].ends_with("_TOP"):
		var i: int = LADDER.find(dests[0].trim_suffix("_TOP"))
		var j: int = -1
		for p in c.source_positions:
			j = maxi(j, LADDER.find(str(p).trim_suffix("_TOP").trim_suffix("_BOTTOM")))
		if i > j and i < LADDER.find("MOUNT"):
			step = " (a step toward mount)"
	var wr: bool = c.kind == "TAKEDOWN" or c.kind == "PULL_GUARD"
	var od = null
	if u.st != null and (u.st.ground != null or not ["GROUND", "SUB", "ESCAPE"].has(str(c.kind))):
		od = O.odds_for(u.st, who, c, null)
	var mine: bool = who == u.human
	var rows: Array = [["works", (str(od.chance) + "%") if od != null and typeof(od) == TYPE_DICTIONARY and od.get("chance") != null else "-"],
		["on", ("your " if mine else "his ") + ("wrestling" if wr else "grappling") + " v " + ("his" if mine else "yours")], ["points", c.ap], ["breath", c.sta, "sg"]]
	var line: String = _from(c.source_positions).capitalize().left(1) + _from(c.source_positions).substr(1) + ((" -> " + " or ".join(go) + step) if not go.is_empty() else "") + "."
	if c.kind == "SUB":
		line += " Submission +" + str(c.get("progress", 1)) + ": at 3 he taps."
	var base: String = dests[0].trim_suffix("_TOP").trim_suffix("_BOTTOM") if not dests.is_empty() else ""
	var after: String = ("\n" + str(TX.POS[base]) + ": " + str(TX.POS_TIP[base])) if TX.POS_TIP.has(base) else ("\nBack on your feet: strikes and takedowns at range again." if ["STANDUP", "DISENGAGE"].has(str(c.kind)) else "")
	return {"title": str(c.name).to_upper(), "rows": rows, "foot": line + after}
