extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): play.mjs badge() and header() - the POSITION box in the stage's corner (position, who is
## where, the range pills, YOUR / HIS submission n/3, ON THE CAGE n/3, YOU REACH) and the TURN LINE over the strip.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const W := preload("res://scripts/ui/mmaduel/PCWords.gd")
const OP := preload("res://scripts/ui/mmaduel/PCOptions.gd")
const FX2 := preload("res://scripts/ui/mmaduel/PCFix2.gd")   # REVIEWFIX2: the knockout, the turn line, the reach line
const F5 := preload("res://scripts/ui/mmaduel/PCFive.gd")


static func badge(holder: Control, s: Dictionary, q, u) -> void:
	K.clear(holder)
	var H: int = u.human
	var R: Dictionary = u.R
	var Wd: float = holder.size.x
	var pos_key: String = "KNOCKDOWN" if s.kd != null else (s.ground.pos if s.ground != null else ("CLINCH" if s.clinch else "STANDING"))
	var ko: bool = s.kd != null and s.over != null and (str(s.over.method).begins_with("KO") or str(s.over.method).begins_with("TKO"))   # REVIEWFIX2 3
	var pos: String = ("KNOCKOUT" if ko else "KNOCKDOWN") if s.kd != null else (str(TX.POS[s.ground.pos]).to_upper() if s.ground != null else ("CLINCH" if s.clinch else "STANDING"))
	var sub: String
	if s.kd != null:
		sub = ("you are out" if ko else "you are down") if s.kd.down == H else ("he is out" if ko else "he is down")
	elif s.ground != null:
		sub = ("you on top" if s.ground.top == H else "he is on top") + (("" if not str(s.ground.pos).ends_with("GUARD") else (", in his guard" if s.ground.top == H else ", in your guard")))   # REVIEWFIX1 D4
	elif s.clinch:
		sub = "close: knees, throws, the cage"
	else:
		sub = str(s.range).to_lower() + " range"
	var v := VBoxContainer.new()
	v.position = Vector2(18, 8)
	v.size = Vector2(Wd - 32, 10)
	v.add_theme_constant_override("separation", 4)
	v.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var bg := K.box(holder, Rect2(0, 0, Wd, 60), Color(0.051, 0.078, 0.133, 0.92), K.GOLD, [4, 0, 0, 0])
	holder.add_child(v)
	var pl := K.lab(v, pos, Vector2.ZERO, Vector2(Wd - 32, 34), "b", 36, K.GOLD)
	pl.custom_minimum_size = Vector2(Wd - 32, 34)
	pl.mouse_filter = Control.MOUSE_FILTER_PASS
	K.tip(pl, u.tip_for("pos:" + pos_key))
	K.lab(v, sub, Vector2.ZERO, Vector2(Wd - 32, 20), "r", 15, K.TXT).custom_minimum_size = Vector2(Wd - 32, 20)
	if s.ground == null and s.kd == null:
		var rr := HBoxContainer.new()
		rr.add_theme_constant_override("separation", 4)
		rr.mouse_filter = Control.MOUSE_FILTER_PASS
		v.add_child(rr)
		for r in (["CLINCH"] if s.clinch else ["LONG", "MID", "CLOSE"]):
			var on: bool = s.clinch or r == s.range
			var pc := PanelContainer.new()
			var sb := K.sbox(K.GOLD if on else Color("#1f2a3d"))
			sb.content_margin_left = 12
			sb.content_margin_right = 12
			pc.add_theme_stylebox_override("panel", sb)
			pc.mouse_filter = Control.MOUSE_FILTER_IGNORE
			rr.add_child(pc)
			var l := Label.new()
			l.text = r
			l.add_theme_font_override("font", K.font("b"))
			l.add_theme_font_size_override("font_size", 20)
			l.add_theme_color_override("font_color", Color("#111111") if on else Color("#9fb0c8"))
			pc.add_child(l)
		K.tip(rr, u.tip_for("res:RANGE"))
	if s.sub != null:
		var mine: bool = s.sub.att == H
		var sl := K.rt(v, ("YOUR " if mine else "HIS ") + ("ARM LOCK" if s.sub.type == "ARM" else "CHOKE") + " " + K.bb(str(s.sub.progress) + "/" + str(R.subMax), 24, K.YOU_T if mine else K.HIM_T), Rect2(0, 0, Wd - 32, 28), 15, K.TXT, 0, false)
		sl.custom_minimum_size = Vector2(Wd - 32, 28)
		sl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(sl, u.tip_for("res:SUB"))
	if s.cage.on >= 0 and s.cage.n > 0:
		var cl := K.rt(v, ("YOU ARE" if s.cage.on == H else "HE IS") + " ON THE CAGE " + K.bb(str(s.cage.n) + "/3", 24, K.TXT), Rect2(0, 0, Wd - 32, 28), 15, K.TXT, 0, false)
		cl.custom_minimum_size = Vector2(Wd - 32, 28)
		cl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(cl, u.tip_for("res:CAGE"))
	if q != null and q.t == "commit":
		var RF5: Dictionary = F5.range_facts(q.st, q.pi)   # REVIEWFIX2 1: an OFF RANGE strike is not "in reach"
		var reach: Array = RF5.reach
		var rl := K.rt(v, ("YOU REACH: " + ", ".join(reach.slice(0, 5))) if not reach.is_empty() else (("ONLY OFF RANGE: " + ", ".join(RF5.price.slice(0, 4))) if not RF5.price.is_empty() else "NO ATTACK REACHES FROM HERE"), Rect2(0, 0, Wd - 32, 20), 13, K.MUT)
		rl.custom_minimum_size = Vector2(Wd - 32, 0)
		rl.mouse_filter = Control.MOUSE_FILTER_PASS
		K.tip(rl, u.tip_for("res:REACH"))
	# the box grows with its lines (the page's auto height)
	var hh: float = 8.0 + 34 + 4 + 20 + 4
	if s.ground == null and s.kd == null:
		hh += 32
	if s.sub != null:
		hh += 32
	if s.cage.on >= 0 and s.cage.n > 0:
		hh += 32
	if q != null and q.t == "commit":
		hh += 22
	bg.size = Vector2(Wd, hh + 8)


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
