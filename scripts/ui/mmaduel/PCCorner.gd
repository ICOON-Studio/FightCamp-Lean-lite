extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): play.mjs badge() and header() - the POSITION box in the stage's corner (position, who is
## where, the range pills, YOUR / HIS submission n/3, ON THE CAGE n/3, YOU REACH) and the TURN LINE over the strip.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const FX2 := preload("res://scripts/ui/mmaduel/PCFix2.gd")   # REVIEWFIX2: the knockout, the turn line, the reach line
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1


## HUDCLEAN1 (S610, owner: "the fight scene is covered by menus"): one slim line under the top bar - the position (who is on top
## on the ground), the range pills, ON THE CAGE n/3 and a submission n/3 only while on; who is where and what reaches him in its hover
static func badge(holder: Control, s: Dictionary, q, u) -> void:
	K.clear(holder)
	var H: int = u.human
	var R: Dictionary = u.R
	var pos_key: String = "KNOCKDOWN" if s.kd != null else (s.ground.pos if s.ground != null else ("CLINCH" if s.clinch else "STANDING"))
	var ko: bool = s.kd != null and s.over != null and (str(s.over.method).begins_with("KO") or str(s.over.method).begins_with("TKO"))   # REVIEWFIX2 3
	var pos: String = ("KNOCKOUT" if ko else "KNOCKDOWN") if s.kd != null else (str(TX.POS[s.ground.pos]).to_upper() if s.ground != null else ("CLINCH" if s.clinch else "STANDING"))
	var who: String = ""
	if s.kd != null:
		who = ("you are out" if ko else "you are down") if s.kd.down == H else ("he is out" if ko else "he is down")
	elif s.ground != null:
		who = "you on top" if s.ground.top == H else "he is on top"
	var bg := K.box(holder, Rect2(0, 0, 10, 34), Color(0.02, 0.03, 0.05, 0.78), K.GOLD, [5, 0, 0, 0])
	var row := HBoxContainer.new()
	row.position = Vector2(12, 0)
	row.size = Vector2(10, 34)
	row.add_theme_constant_override("separation", 10)
	row.alignment = BoxContainer.ALIGNMENT_BEGIN
	row.mouse_filter = Control.MOUSE_FILTER_IGNORE
	holder.add_child(row)
	var tip: Dictionary = CLEAN.pos_tip(u, s, q, pos_key)
	var pl := K.rt(row, K.bb(pos, 26, K.GOLD) + ((" " + K.cl(who, K.TXT, 15)) if who != "" else ""), Rect2(0, 0, 10, 34), 15, K.TXT, 0, false)
	pl.clip_contents = false
	pl.size_flags_vertical = Control.SIZE_SHRINK_CENTER
	pl.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(pl, tip, "down")
	if s.ground == null and s.kd == null:
		var rr := HBoxContainer.new()
		rr.add_theme_constant_override("separation", 3)
		rr.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		rr.mouse_filter = Control.MOUSE_FILTER_PASS
		row.add_child(rr)
		for r in (["CLINCH"] if s.clinch else ["LONG", "MID", "CLOSE"]):
			var on: bool = s.clinch or r == s.range
			var pc := PanelContainer.new()
			var sb := K.sbox(K.GOLD if on else Color("#1f2a3d"))
			sb.content_margin_left = 9
			sb.content_margin_right = 9
			pc.add_theme_stylebox_override("panel", sb)
			pc.mouse_filter = Control.MOUSE_FILTER_IGNORE
			rr.add_child(pc)
			var l := Label.new()
			l.text = r
			l.add_theme_font_override("font", K.font("b"))
			l.add_theme_font_size_override("font_size", 17)
			l.add_theme_color_override("font_color", Color("#111111") if on else Color("#9fb0c8"))
			pc.add_child(l)
		K.tip(rr, tip, "down")
	if s.cage.on >= 0 and s.cage.n > 0:
		var cl := K.rt(row, ("YOU ARE" if s.cage.on == H else "HE IS") + " ON THE CAGE " + K.bb(str(s.cage.n) + "/3", 20, K.TXT), Rect2(0, 0, 10, 28), 14, Color("#ffd0cb"), 0, false)
		cl.clip_contents = false
		cl.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		cl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(cl, u.tip_for("res:CAGE"), "down")
	if s.sub != null:
		var mine: bool = s.sub.att == H
		var sl := K.rt(row, ("YOUR " if mine else "HIS ") + ("ARM LOCK" if s.sub.type == "ARM" else "CHOKE") + " " + K.bb(str(s.sub.progress) + "/" + str(R.subMax), 20, K.YOU_T if mine else K.HIM_T), Rect2(0, 0, 10, 28), 14, K.TXT, 0, false)
		sl.clip_contents = false
		sl.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		sl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(sl, u.tip_for("res:SUB"), "down")
	# the plate fits the line (measured once the row has laid out)
	row.resized.connect(func(): if is_instance_valid(bg): bg.size.x = row.size.x + 24)
	bg.size.x = maxf(row.get_combined_minimum_size().x + 24, 120.0)


static func header(holder: Control, s: Dictionary, q, u) -> void:
	K.clear(holder)
	var Wd: float = holder.size.x
	var left: String
	var right: String = ""
	if q != null and q.t == "commit":
		left = K.bb("YOUR TURN", 28, K.YOU_T) + "  " + FX2.turn_hint(q.st, q.pi, OP.plan_options(q.st, q.pi, []).map(func(o): return o.target))   # REVIEWFIX2 4
		right = "he can answer one of your attacks"
	elif q != null and (q.t == "read" or q.t == "react"):
		left = K.bb("HIS TURN", 28, K.HIM_T) + "  you defend · click a ? to Read it · Read + the right answer card = a counter: sure stop, 3 back"
		right = "one answer · a Read earns a second" if int(u.C.rules.get("answersPerTurn", 0)) > 1 else "one answer covers his whole turn"
	elif q != null and q.t == "discard":
		left = K.bb("END OF YOUR TURN", 28, K.YOU_T) + "  too many cards in your hand"
	elif s.over != null:
		left = K.bb("THE FIGHT IS OVER", 28, K.TXT)
	else:
		left = K.bb("YOUR CARDS", 28, K.YOU_T) if s.active == u.human else K.bb("HIS CARDS", 28, K.HIM_T)
	K.rt(holder, left, Rect2(0, -6, Wd * 0.75, 40), 16, K.MUT, 0, false)
	if right != "":
		K.lab(holder, right, Vector2(Wd * 0.6, 2), Vector2(Wd * 0.4, 28), "r", 15, K.MUT, 2)
