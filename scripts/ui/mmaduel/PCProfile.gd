extends Control
## HUDTOP2 (S609, owner, on the eight attribute meters in the top panels: "there is no need for these to be shown on the fight screen
## these should be inside the players profile card"): THE FIGHTER PROFILE CARD, as web/profile.mjs. A click on a fighter's holo or
## name in his top panel (PCHud) opens his card on his side of the screen, beside the men (x 24-580 yours, 1340-1896 his; the men use
## 600-1320), above the bottom board: our painting of his style, his name, the eight attributes as pips WITH the number (POWER 4 /5,
## each with its hover), his edge and gap, his style meter, his own kit cards. A click outside, Esc or the close mark shuts it. It
## changes no state - the strip, the hand and the question stay - so closing returns exactly where you were. Gauntlet too.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const M := preload("res://scripts/ui/mmaduel/PCMeters.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const ATTR := ["power", "speed", "accuracy", "defense", "cardio", "wrestling", "grappling", "composure"]
const W := 556.0
const H := 454.0
const TOP := 182.0

var u = null
var p := -1
var card: Panel = null
var _st = null
var _s = null


## open fighter p's card on the screen u (one card at a time; a second click on the other man swaps it)
static func open(host, who: int) -> Control:
	if host.st == null:
		return null
	var n = host.get_node_or_null("Profile")
	if n == null:
		n = (load("res://scripts/ui/mmaduel/PCProfile.gd") as GDScript).new()
		n.name = "Profile"
		n.u = host
		host.add_child(n)
	n.show_for(who)
	return n


static func close_on(host) -> void:
	var n = host.get_node_or_null("Profile")
	if n != null:
		n.close()


## PCHud's every render: a new bout closes a card left open; an open card follows the picture (the style meter's value now)
static func note(host, s: Dictionary) -> void:
	var n = host.get_node_or_null("Profile")
	if n == null:
		return
	if n._st != host.st:
		n.close()
		return
	n._s = s
	if n.p >= 0:
		n.show_for(n.p)


func _ready() -> void:
	position = Vector2.ZERO
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_STOP   # a click outside the card only closes it
	_raise_me()


func _raise_me() -> void:
	var par := get_parent()
	if par == null:
		return
	par.move_child(self, -1)
	if u != null and u.tipl != null and is_instance_valid(u.tipl):
		par.move_child(u.tipl, -1)   # our hover panel stays over the card


func _process(_d: float) -> void:
	# Esc must reach the card before the pause menu (PCFront, raised by _raise after us): stay above it while open
	if visible and u != null and u.front != null and is_instance_valid(u.front) and u.front.get_index() > get_index():
		_raise_me()


func close() -> void:
	p = -1
	visible = false
	set_process(false)
	if card != null:
		card.queue_free()
		card = null


func _gui_input(e: InputEvent) -> void:
	if e is InputEventMouseButton and e.pressed:
		accept_event()
		close()


func _input(e: InputEvent) -> void:
	if visible and e is InputEventKey and e.pressed and not e.echo and e.keycode == KEY_ESCAPE:
		get_viewport().set_input_as_handled()
		close()


func show_for(who: int) -> void:
	_st = u.st
	p = who
	visible = true
	set_process(true)
	_raise_me()
	if card != null:
		remove_child(card)
		card.queue_free()
	var me: bool = who == u.human
	var fid: String = str(u.ids[who])
	var F: Dictionary = u.C.fighters[fid]
	var stl: Dictionary = TX.STYLE.get(fid, {})
	var R: Dictionary = u.st.rules if u.st != null else u.R
	card = K.box(self, Rect2(24.0 if me else 1920.0 - 24.0 - W, TOP, W, H), Color("#0d1422"), K.YOU if me else K.HIM, [2, 2, 2, 2])
	card.name = "card"
	card.mouse_filter = Control.MOUSE_FILTER_STOP   # a click inside does nothing
	# the close mark
	var x := Button.new()
	x.name = "close"
	x.text = "X"
	x.flat = true
	x.position = Vector2(W - 44, 4)
	x.size = Vector2(36, 32)
	x.add_theme_font_override("font", K.font("r"))
	x.add_theme_font_size_override("font_size", 22)
	x.add_theme_color_override("font_color", Color("#c9d3e2"))
	x.add_theme_color_override("font_hover_color", Color.WHITE)
	x.pressed.connect(close)
	card.add_child(x)
	# the head: our painting of his style, then who / name / style / line / edge and gap
	var pic := TextureRect.new()
	pic.name = "painting"
	pic.texture = Pics.tex("res://assets/decks/" + str(stl.get("paint", "boxing")) + ".webp")
	pic.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	pic.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	pic.position = Vector2(18, 16)
	pic.size = Vector2(132, 164)
	pic.clip_contents = true
	pic.mouse_filter = Control.MOUSE_FILTER_IGNORE
	card.add_child(pic)
	var ix := 166.0
	var iw := W - ix - 46.0
	K.lab(card, "YOU" if me else "CPU", Vector2(ix, 14), Vector2(80, 20), "b", 16, K.YOU_T if me else K.HIM_T)
	K.lab(card, str(u.names[who]).to_upper(), Vector2(ix, 34), Vector2(iw, 42), "b", 40, Color.WHITE).name = "pname"
	K.lab(card, str(stl.get("short", "")), Vector2(ix, 76), Vector2(iw, 26), "b", 22, K.GOLD)
	K.lab(card, str(stl.get("line", "")), Vector2(ix, 102), Vector2(W - ix - 12, 20), "r", 14, Color("#c9d3e2"))
	if F.get("traits") != null:
		var tr := HBoxContainer.new()
		tr.position = Vector2(ix, 132)
		tr.size = Vector2(W - ix - 12, 26)
		tr.add_theme_constant_override("separation", 6)
		card.add_child(tr)
		for t in [["edge", "+ ", Color("#1f3b26"), Color("#9be6a8")], ["gap", "- ", Color("#4a2a12"), Color("#ffc58a")]]:
			var chip := PanelContainer.new()
			var sb := K.sbox(t[2])
			sb.content_margin_left = 8
			sb.content_margin_right = 8
			sb.content_margin_top = 2
			sb.content_margin_bottom = 2
			chip.add_theme_stylebox_override("panel", sb)
			chip.mouse_filter = Control.MOUSE_FILTER_PASS
			var l := Label.new()
			l.text = t[1] + str(F.traits[t[0]]).split(":")[0].trim_suffix(".")
			l.add_theme_font_override("font", K.font("rb"))
			l.add_theme_font_size_override("font_size", 13)
			l.add_theme_color_override("font_color", t[3])
			l.mouse_filter = Control.MOUSE_FILTER_IGNORE
			chip.add_child(l)
			tr.add_child(chip)
			K.tip(chip, u.tip_for("trait:" + fid + ":" + t[0]))
	# the eight attributes: two columns of four, pips + the number + / max, each with its hover
	var smax: int = _stat_max(u.C)
	var vals: Dictionary = u.st.f[who].s
	for i in ATTR.size():
		var k: String = ATTR[i]
		var v: int = int(vals.get(k, 0))
		var cell := Control.new()
		cell.name = "pattr_" + k.to_upper()
		cell.position = Vector2(18.0 + float(i % 2) * 270.0, 190.0 + float(i / 2) * 34.0)
		cell.size = Vector2(254, 28)
		cell.mouse_filter = Control.MOUSE_FILTER_PASS
		card.add_child(cell)
		K.lab(cell, k.to_upper(), Vector2(0, 0), Vector2(100, 28), "b", 19, M.LAB)
		K.drawn(cell, Rect2(108, 8, smax * 18, 12), func(c: Control):
			for j in smax:
				var r := Rect2(j * 18, 0, 14, 12)
				M.para(c, r, M.LIT if j < v else K.SUNK, 1.0)
				if j >= v:
					M.para(c, r, M.EDGE, 1.0, false))
		K.lab(cell, str(v), Vector2(204, -2), Vector2(24, 30), "b", 26, Color.WHITE, 2).name = "num"
		K.lab(cell, "/" + str(smax), Vector2(230, 2), Vector2(24, 26), "b", 16, K.MUT)
		K.tip(cell, u.tip_for("stat:" + k.to_upper() + ":" + str(v) + ":" + str(smax)))
	var y := 330.0
	# his style meter: name, pips at its value now, where it pays, its first sentence (the whole text in the hover)
	var sig = F.get("signature")
	if sig != null and R.get("sigStyle"):
		var sk: String = str(sig.kind)
		var mx: int = {"COMBO": R.get("comboMax", 3), "CHOP": R.get("chopMax", 3), "CONTROL": R.get("ctlMax", 3), "THREAT": R.get("thrMax", 3)}[sk]
		var at: int = {"COMBO": 1, "CHOP": R.get("chopAt", 2), "CONTROL": R.get("ctlDrainAt", 2), "THREAT": R.get("thrMax", 3)}[sk]
		var sv: int = int(_s.f[who].get("sigV", 0)) if _s != null else int(u.st.f[who].get("sigV", 0))
		var row := Control.new()
		row.name = "psig"
		row.position = Vector2(18, y)
		row.size = Vector2(W - 36, 64)
		row.mouse_filter = Control.MOUSE_FILTER_PASS
		card.add_child(row)
		K.box(row, Rect2(0, -6, W - 36, 1), Color(1, 1, 1, 0.14))
		var nw: float = M.text_w(str(sig.name).to_upper(), "b", 21) + 12.0
		K.lab(row, str(sig.name).to_upper(), Vector2(0, 2), Vector2(nw, 26), "b", 21, Color.WHITE)
		K.drawn(row, Rect2(nw, 9, mx * 18, 12), func(c: Control):
			for j in mx:
				var r := Rect2(j * 18, 0, 14, 12)
				M.para(c, r, (K.GOLD if sv >= at else M.LIT) if j < sv else K.SUNK, 1.0)
				if j >= sv:
					M.para(c, r, M.EDGE, 1.0, false))
		K.lab(row, str(sv), Vector2(nw + mx * 18 + 8, 0), Vector2(18, 28), "b", 24, K.GOLD)
		K.lab(row, "/" + str(mx), Vector2(nw + mx * 18 + 24, 4), Vector2(30, 24), "b", 15, Color("#c9d3e2"))
		K.lab(row, "PAYS FROM " + str(at), Vector2(W - 36 - 120, 4), Vector2(120, 24), "b", 15, Color("#ff8a80"), 2)
		K.lab(row, str(sig.text).split(". ")[0].trim_suffix(".") + ".", Vector2(0, 32), Vector2(W - 36, 22), "r", 14, Color("#c9d3e2"))
		K.tip(row, u.tip_for("sig:" + fid))
		y += 72.0
	# his own kit cards (the rules' kit), each with its card hover
	var kit: Array = R.get("kit", {}).get(fid, []) if R.get("kit") is Dictionary else []
	if not kit.is_empty():
		var kr := HBoxContainer.new()
		kr.name = "pkit"
		kr.position = Vector2(18, y)
		kr.size = Vector2(W - 36, 28)
		kr.add_theme_constant_override("separation", 8)
		card.add_child(kr)
		var kt: String = ("YOUR OWN CARD" if me else "HIS OWN CARD") + ("S" if kit.size() > 1 else "")
		var kl := K.lab(kr, kt, Vector2.ZERO, Vector2(0, 28), "b", 16, M.LAB)
		kl.name = "kitlab"
		kl.clip_text = false
		kl.custom_minimum_size = Vector2(M.text_w(kt, "b", 16) + 4.0, 28)
		for id in kit:
			var cp := PanelContainer.new()
			var cs := K.sbox(Color(0, 0, 0, 0), K.GOLD, [1, 1, 1, 1])
			cs.content_margin_left = 10
			cs.content_margin_right = 10
			cp.add_theme_stylebox_override("panel", cs)
			cp.mouse_filter = Control.MOUSE_FILTER_PASS
			var cl := Label.new()
			cl.text = str(u.C.cards.get(id, {}).get("name", id)).to_upper()
			cl.add_theme_font_override("font", K.font("b"))
			cl.add_theme_font_size_override("font_size", 18)
			cl.add_theme_color_override("font_color", K.GOLD)
			cl.mouse_filter = Control.MOUSE_FILTER_IGNORE
			cp.add_child(cl)
			kr.add_child(cp)
			K.tip(cp, u.tip_for("card:" + str(id) + ("" if me else ":him")))


static func _stat_max(C: Dictionary) -> int:
	var mx: int = 5
	for F in C.get("fighters", {}).values():
		for v in F.get("stats", {}).values():
			if typeof(v) == TYPE_INT or typeof(v) == TYPE_FLOAT:
				mx = maxi(mx, int(v))
	return mx
