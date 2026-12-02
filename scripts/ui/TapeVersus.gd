extends RefCounted
## Fight night's tale of the tape: the bout offer's versus picture, full screen, with the night's own lines.
##   mount(panel, main, m) draws it on the fight-night panel; mount(.., false) = no buttons (the 3D intro, S436).
##   tape_rows(f, opp, her_cm) is the same list every tape screen reads (TapeRows).

const Palette := preload("res://scripts/ui/Palette.gd")   # S493 Q-251 the one palette
const UI := preload("res://scripts/ui/UI.gd")
const WoodKit := preload("res://scripts/ui/WoodKit.gd")
const VersusPanel := preload("res://scripts/ui/VersusPanel.gd")
const TapeRows := preload("res://scripts/rules/TapeRows.gd")
const TapeForm := preload("res://scripts/state/TapeForm.gd")   # S535 OFFERTAPE1: the last five and the streak
const Faces := preload("res://scripts/rules/Faces.gd")
const FighterPose := preload("res://scripts/rules/FighterPose.gd")
const ClubCrest := preload("res://scripts/rules/ClubCrest.gd")
const BoutRules := preload("res://scripts/rules/BoutRules.gd")
const Data := preload("res://scripts/state/Data.gd")

## The figure stops this far above the bottom. The tag's top sits 16 px under that, clear of the feet.
const FOOT := 72.0
const SHOW := ["Record", "Last 5", "Streak", "Age", "Weight", "Height", "Reach", "Stance"]
const FORM := ["Last 5", "Streak"]   # words, not numbers: drawn at 20 px so "2 losses in a row" stays inside the card
const TITLE := {"Record": "RECORD", "Last 5": "LAST 5", "Streak": "STREAK", "Age": "AGE", "Weight": "ON THE SCALES", "Height": "HEIGHT", "Reach": "REACH", "Stance": "STANCE"}


static func tape_rows(f: Dictionary, opp: Dictionary, her_cm: float = 0.0) -> Array:
	return TapeRows.rows(f, opp, her_cm)


static func mount(panel: PanelContainer, main: Node, m: Dictionary, buttons: bool = true) -> void:
	panel.theme_type_variation = ""
	panel.custom_minimum_size = Vector2(1920, 1080)
	panel.add_theme_stylebox_override("panel", StyleBoxEmpty.new())
	var c: Career = main.career
	var f: Dictionary = c.fighter_by_id(str(m["fid"]))
	var opp: Dictionary = f["bout"]["opp"]
	var wall := TextureRect.new()
	wall.name = "TapeWall"
	wall.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	wall.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	wall.texture = load(VersusPanel.BACKDROP)
	wall.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel.add_child(wall)
	# S420: fight night fills the screen, so the names and corner notes sat on its edge (x 0); the bout offer gets 28 px
	# from its page. Same margin here; the wall stays full-bleed behind.
	var pad := MarginContainer.new()
	pad.name = "TapePad"
	pad.set_meta("on_dark", true)   # S496: the names stand on the dark versus wall
	pad.mouse_filter = Control.MOUSE_FILTER_IGNORE
	for side in ["left", "right"]:
		pad.add_theme_constant_override("margin_" + side, 28)
	pad.add_theme_constant_override("margin_top", 24)
	pad.add_theme_constant_override("margin_bottom", 24)
	panel.add_child(pad)
	pad.add_child(_picture(main, c, f, opp, m, buttons))
	if not buttons:
		WoodKit.ink(panel)   # outside the menus nobody runs the ink pass (the corner tags' words stay in the paper ink)


static func _picture(main: Node, c: Career, f: Dictionary, opp: Dictionary, m: Dictionary, buttons: bool = true) -> Control:
	var stems: Array = Faces.pair(f, opp)
	var poses: Array = FighterPose.pair(str(stems[0]), str(stems[1]), str(f.get("id", "")) + str(c.day))
	var crests: Array = ClubCrest.pair(c.gym_name, str(opp.get("club", "")))
	var tags: Array = VersusPanel.tags_for(f, opp)
	var root := UI.hbox(0)
	root.name = "Versus"
	root.add_child(VersusPanel.side(str(f["name"]), "%s · your fighter" % str(f["wc"]), str(stems[0]), "red", str(tags[0]), false, int(poses[0]), str(crests[0]), hash(str(f.get("id", "")) + "r"), 20, 20, FOOT, false))
	root.add_child(_card(main, c, f, opp, m, buttons))
	root.add_child(VersusPanel.side(str(opp["name"]), "%s · %s" % [str(f["wc"]), str(opp.get("club", ""))], str(stems[1]), "blue", str(tags[1]), true, int(poses[1]), str(crests[1]), hash(str(opp.get("name", "")) + "b"), 20, 20, FOOT, false))
	return root


static func _card(main: Node, c: Career, f: Dictionary, opp: Dictionary, m: Dictionary, buttons: bool = true) -> Control:
	if not buttons:
		return _broadcast(c, f, opp, m)
	var p := PanelContainer.new()
	p.name = "VersusCard"
	p.custom_minimum_size = Vector2(VersusPanel.CARD_W, 0)
	p.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	p.add_theme_stylebox_override("panel", WoodKit.slate(26, 22))
	var v := UI.vbox(0)
	p.add_child(v)
	var total := int(m.get("total", BoutRules.ROUNDS))
	var day := int((f.get("bout", {}) as Dictionary).get("day", c.day))
	v.add_child(_centre(UI.label(Clock.fmt(day).to_upper(), 22, UI.FG, "bold")))
	v.add_child(VersusPanel.gap(4))
	v.add_child(_centre(UI.label("%d x 3 min" % total, 22, UI.FG, "bold")))
	v.add_child(VersusPanel.gap(8))
	var cm := Faces.cm(Faces.stem(f))
	TapeForm.fill(c, f)
	for r in tape_rows(f, opp, cm):
		var row: Dictionary = r
		var key := str(row["label"])
		if not SHOW.has(key):
			continue
		VersusPanel.draw_fact(v, row, str(TITLE[key]), 20, 20 if FORM.has(key) else 25, 190.0)
	# S536 owner C451-C453 on the camp / film line under the facts: "wtf is that doing on the tail of tape ? i do not even
	# understand what it means". The tape is the two boxers side by side; the film count, camp and scouting live on the plan.
	v.add_child(VersusPanel.gap(14))
	v.add_child(_buttons(main, total))
	return p


## S436 the 3D intro's tape. His words, in order: "adjust without the contract offer options and refine it a little
## bit"; "add a bit mor stats here , like record , from where , reach etc"; "remove the panel and makeittransparent and
## do it similar to ufcs presentations". So: no slate, no wooden frame. A title, the bout in one line, then one
## see-through dark band a fact - the fact's name in the middle, each corner's value beside it, a red edge on the left
## and a blue one on the right - with the two walls showing through. A fact a corner lacks is a dash and the row stays.
## The camp and scouting lines belong to the decision before the fight and stay on fight night's own page.
const BROADCAST := ["Record", "Last 5", "Streak", "Age", "Weight", "Height", "Reach", "Stance", "Style"]
const DASH := "-"
const BAND := Color(Palette.PAGE, 0.42)
const BAND_H := 54.0
const BAND_W := 700.0
const EDGE_W := 6.0
const INK := Palette.TEXT
const INK_SOFT := Palette.MUTED
const BETTER := Palette.GOOD
const EDGE_RED := Palette.RED_CORNER
const EDGE_BLUE := Palette.BLUE_CORNER


static func _broadcast(c: Career, f: Dictionary, opp: Dictionary, m: Dictionary) -> Control:
	var v := UI.vbox(6)
	v.name = "VersusCard"
	v.custom_minimum_size = Vector2(BAND_W, 0)
	v.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	var total := int(m.get("total", BoutRules.ROUNDS))
	var day := int((f.get("bout", {}) as Dictionary).get("day", c.day))
	var title := _centre(UI.display("TALE OF THE TAPE", 44, INK))
	title.name = "TapeTitle"
	_shade(title)
	v.add_child(title)
	var bout := _centre(UI.label("%s  ·  %s  ·  %d X 3 MIN" % [Clock.fmt(day).to_upper(), str(f.get("wc", "")).to_upper(), total], 20, INK_SOFT, "bold"))
	_shade(bout)
	v.add_child(bout)
	v.add_child(VersusPanel.gap(10))
	var cm := Faces.cm(Faces.stem(f))
	TapeForm.fill(c, f)
	for row in broadcast_rows(c.gym_name, f, opp, cm):
		v.add_child(_band(row))
	return v


## The rows of the intro's tape: [{label, left, right, better}], From first. Pure.
static func broadcast_rows(gym_name: String, f: Dictionary, opp: Dictionary, cm: float) -> Array:
	var club := str(opp.get("club", ""))
	var out: Array = [{"label": "FROM", "left": gym_name, "right": club if club != "" else DASH, "better": ""}]
	var by := {}
	for r in tape_rows(f, opp, cm):
		by[str((r as Dictionary)["label"])] = r
	if not by.has("Reach"):   # TapeRows leaves it off unless both are measured
		var own := float(f.get("reach", 0.0))
		if own <= 0.0:
			own = float(f.get("height", 0.0)) if float(f.get("height", 0.0)) > 0.0 else cm
		var theirs := float(opp.get("reach", 0.0))
		by["Reach"] = {"label": "Reach", "left": "%d cm" % int(round(own)) if own > 0.0 else DASH,
			"right": "%d cm" % int(round(theirs)) if theirs > 0.0 else DASH, "better": ""}
	for key in BROADCAST:
		if not by.has(key):
			continue
		var row: Dictionary = {"label": str(TITLE.get(key, key.to_upper())), "left": str(by[key]["left"]), "right": str(by[key]["right"]),
			"better": str((by[key] as Dictionary).get("better", ""))}
		for side in ["left", "right"]:
			if str(row[side]) in ["?", "-", ""]:
				row[side] = DASH
				row["better"] = ""
		out.append(row)
	return out


## One see-through band: red edge, her value, the fact's name, their value, blue edge.
static func _band(row: Dictionary) -> Control:
	var p := PanelContainer.new()
	p.name = "Band_" + str(row["label"])
	p.custom_minimum_size = Vector2(BAND_W, BAND_H)
	var box := StyleBoxFlat.new()
	box.bg_color = BAND
	box.set_corner_radius_all(3)
	p.add_theme_stylebox_override("panel", box)
	var h := UI.hbox(0)
	p.add_child(h)
	h.add_child(_edge(EDGE_RED))
	var small := str(row["label"]) == "FROM"
	h.add_child(_value(str(row["left"]), INK if str(row["better"]) != "left" else BETTER, 20 if small else 26))
	var mid := _centre(UI.label(str(row["label"]), 17, INK_SOFT, "caps"))
	mid.custom_minimum_size = Vector2(190, 0)
	mid.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	h.add_child(mid)
	h.add_child(_value(str(row["right"]), INK if str(row["better"]) != "right" else BETTER, 20 if small else 26))
	h.add_child(_edge(EDGE_BLUE))
	return p


static func _value(text: String, colour: Color, px: int) -> Label:
	var l := _centre(UI.label(text, px, colour, "bold"))
	l.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	l.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	l.clip_text = true
	return l


static func _edge(colour: Color) -> ColorRect:
	var r := ColorRect.new()
	r.color = colour
	r.custom_minimum_size = Vector2(EDGE_W, 0)
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return r


## Words that sit straight on the walls get a soft dark shadow so they read on the red and on the blue.
static func _shade(l: Label) -> void:
	l.add_theme_color_override("font_shadow_color", Color(Palette.PAGE, 0.7))
	l.add_theme_constant_override("shadow_offset_x", 0)
	l.add_theme_constant_override("shadow_offset_y", 2)
	l.add_theme_constant_override("shadow_outline_size", 6)


static func _centre(l: Label) -> Label:
	l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	return l


static func _buttons(main: Node, total: int) -> Control:
	var row := UI.hbox(12)
	row.name = "TapeButtons"
	var sim := UI.button("Sim to result", "BtnQuiet", main.act.bind("fightstep", "sim"))
	sim.name = "Sim"
	sim.tooltip_text = "The house bot plays your boxer's cards too; the result goes on the record."   # GODOTFIGHT5
	_button(sim)
	row.add_child(sim)
	var begin := UI.button("Begin fight", "BtnSolid", main.act.bind("fightstep", "start"))
	begin.name = "Begin"
	begin.tooltip_text = _shout(total)
	_button(begin)
	row.add_child(begin)
	return row


static func _button(b: Button) -> void:
	b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b.custom_minimum_size = Vector2(0, 48)
	b.add_theme_font_size_override("font_size", 20)


static func _shout(total: int) -> String:
	var n := "Three" if total == 3 else "Four"
	var extra := ", a pro debut" if total > BoutRules.ROUNDS else ""
	# GODOTFIGHT5: Begin fight opens the card fight (owner Q-S294-370 "Yes, I play them")
	return "%s rounds%s in the card fight: you play your boxer's cards, exchange by exchange. Between rounds you call the corner." % [n, extra]
