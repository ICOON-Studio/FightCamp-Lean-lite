extends RefCounted
## HUDC6 (S597, out of Fight4Hud.gd - 500-line rule): THE RINGSIDE CALL after an exchange, one for each man who landed, on HIS
## side (the right one under the booth's card). His words stay (owner S597: "make it like a speaker would say it 'hits him with
## the jab for ##'"); critic 5 item / fault 5 asked for the number first, so the NUMBER is the biggest thing in it:
##   IRON HITS YOU WITH THE CROSS          (34 px, his colour, one line)
##   FOR [7] TO THE HEAD                    (the 7 at 104 px - the old "-19" size - the words at 34)
## Pure layout: the words are Fight4Call's (tests/fight4_call_test.gd); the web page has the same (fight4.html comboHit).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Call := preload("res://scripts/ui/fight4/Fight4Call.gd")
const NUM_PX := 104
const WORD_PX := 34
static var _dmg_re: RegEx = null


static func draw(hud, scr) -> void:
	hud._clear(hud.rep)
	hud.replays = []
	if str(scr.state) != "continue":
		return
	var G: Dictionary = scr.G
	var who: Array = hud.who
	if not G.over and hud.flash != null:
		var nk := int(scr.V.lead)
		var nw := "NEXT: YOUR LEAD" if str(who[nk]) == "YOU" else "NEXT: %s LEADS" % str(who[nk])
		hud.flash.text = Kit.say(nw)
		var tab: Control = hud.flash.get_parent()
		tab.add_theme_stylebox_override("panel", Kit.slab_style(Kit.ME if nk == 0 else Kit.HIM))
		hud.flash.add_theme_color_override("font_color", Palette.F4_WHITE)
	if _dmg_re == null:
		_dmg_re = RegEx.create_from_string("-\\d+\\s*(HEAD|BODY|head|body)")
	for k in [0, 1]:
		var took: Array = hud._tk[1 - k]   # what k's punches took from the other man
		var hits := 0
		var names: Array = []
		var crit := false
		for c in hud.lane_data.get("cols", []):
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
		var right: bool = k == 1
		var col: Color = Kit.ME if k == 0 else Kit.HIM
		var W: float = hud.REPLAY_W
		var box := Control.new()
		box.name = "Replay%d" % k
		box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		box.size = Vector2(W, 160)
		box.position = Vector2(1920.0 - 36.0 - W if right else 36.0, hud.REPLAY_Y_R if right else hud.REPLAY_Y)
		hud.rep.add_child(box)
		_back(box, right, W)
		var al := HORIZONTAL_ALIGNMENT_RIGHT if right else HORIZONTAL_ALIGNMENT_LEFT
		var cr: Array = Call.rows(str(who[k]), names, int(took[0]), int(took[1]), crit)
		var l1: String = Kit.say("%s %s" % [cr[0], cr[1]])
		Kit.outline(Kit.put(box, l1, Call.fit(l1, W, WORD_PX, 24), col, Rect2(0, 0, W, 44), al, "arcade")).add_theme_constant_override("outline_size", 8)
		_number_row(box, Call.num_row(cr[2]), right, W)
		for l in box.get_children():
			if l is Label:
				(l as Label).clip_text = false   # the lean overhangs the box
		hud.replays.append([k, hits, "  ".join(parts)])
		var dx := 60.0 if right else -60.0
		box.set_meta("at", box.position)   # where it settles (tests)
		box.position.x += dx
		var tw := box.create_tween()   # slides in from his edge, readable from the first frame
		tw.tween_property(box, "position:x", box.position.x - dx, 0.22).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)


## "FOR" [7] "TO THE HEAD": the number big and white with a hard dark outline, the words either side at the call's size
static func _number_row(box: Control, nr: Array, right: bool, W: float) -> void:
	var f: Font = Kit.font_of("arcade")
	var w0: float = f.get_string_size(nr[0], HORIZONTAL_ALIGNMENT_LEFT, -1, WORD_PX).x + 14.0
	var w1: float = f.get_string_size(nr[1], HORIZONTAL_ALIGNMENT_LEFT, -1, NUM_PX).x + 18.0
	var w2: float = minf(W - w0 - w1, f.get_string_size(nr[2], HORIZONTAL_ALIGNMENT_LEFT, -1, WORD_PX).x + 10.0)
	var x: float = (W - w0 - w1 - w2) if right else 0.0
	var y := 40.0
	Kit.outline(Kit.put(box, nr[0], WORD_PX, Palette.F4_WHITE, Rect2(x, y + 50, w0, 46), HORIZONTAL_ALIGNMENT_LEFT, "arcade")).add_theme_constant_override("outline_size", 8)
	var n := Kit.outline(Kit.put(box, nr[1], NUM_PX, Kit.GOLD, Rect2(x + w0, y - 4, w1, 116), HORIZONTAL_ALIGNMENT_LEFT, "arcade"))
	n.name = "Number"
	n.add_theme_constant_override("outline_size", 14)
	Kit.outline(Kit.put(box, nr[2], WORD_PX, Palette.F4_WHITE, Rect2(x + w0 + w1, y + 50, w2, 46), HORIZONTAL_ALIGNMENT_LEFT, "arcade")).add_theme_constant_override("outline_size", 8)


## a dark slab behind, fading toward the middle: the words read over the corner post and the crowd
static func _back(box: Control, right: bool, W: float) -> void:
	var g := Gradient.new()
	g.offsets = PackedFloat32Array([0.0, 0.55, 1.0])
	g.colors = PackedColorArray([Palette.F4_RGBA_2_3_5_82, Palette.F4_RGBA_2_3_5_60, Palette.F4_RGBA_2_3_5_0])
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
	back.size = Vector2(W + 36.0, 164)
	back.position = Vector2(0.0 if right else -36.0, -4)   # from the screen's edge (x 0 / 1920), never past it
	back.mouse_filter = Control.MOUSE_FILTER_IGNORE
	box.add_child(back)
