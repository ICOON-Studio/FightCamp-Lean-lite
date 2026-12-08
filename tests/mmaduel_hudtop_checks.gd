extends RefCounted
## HUDTOP1 (S609, owner: "i cannot read the numbers in black background, remove the background(opaque) and use meters and improved
## layout"): the two fighter panels at the top - no opaque plate (only a see-through shade that fades to nothing), the eight
## attributes as meters (no digit labels; the number in the hover), every bar value 18 px or more and outlined, nothing outside the
## panel's own box, the red corner the mirror of the blue. Called from tests/mmaduel_screen_test.gd on a TEST 1.5 bout.

const STATS := ["POWER", "SPEED", "ACCURACY", "DEFENSE", "CARDIO", "WRESTLING", "GRAPPLING", "COMPOSURE"]


static func _digits(n: Node) -> bool:
	for c in n.find_children("*", "Label", true, false):
		for ch in str(c.text):
			if ch >= "0" and ch <= "9":
				return true
	return false


static func _opaque(c: Node) -> bool:
	if c is Polygon2D:
		if c.color.a > 0.5 and c.vertex_colors.is_empty():
			return true
		for vc in c.vertex_colors:
			if vc.a > 0.5:
				return true
	if c is ColorRect and c.color.a > 0.5:
		return true
	if c is Panel or c is PanelContainer:
		var sb = c.get_theme_stylebox("panel")
		if sb is StyleBoxFlat and sb.bg_color.a > 0.5 and c.size.x > 300:
			return true
	return false


static func run(t, u) -> void:
	await t.process_frame
	await t.process_frame
	for side in ["pYou", "pHim"]:
		var h: Control = u.holders[side]
		var plate: bool = false
		for c in h.get_children():
			plate = plate or _opaque(c)
		t.ok(not plate, side + ": no opaque plate behind the panel")
		var sh = h.find_child("shade", false, false)
		var img: Image = sh.texture.get_image() if sh is TextureRect and sh.texture != null else null
		var top: float = 0.0
		var edge: float = 0.0
		if img != null:
			for x in img.get_width():
				top = maxf(top, img.get_pixel(x, 0).a)
				edge = maxf(edge, img.get_pixel(x, img.get_height() - 1).a)
			for y in img.get_height():
				edge = maxf(edge, img.get_pixel(img.get_width() - 1 if side == "pYou" else 0, y).a)
		t.ok(img != null and top < 0.7 and edge < 0.02, side + ": only a see-through shade, fading to nothing at the bottom and toward the middle (darkest " + str(snappedf(top, 0.01)) + ")")
		var meters: int = 0
		var digits: bool = false
		for k in STATS:
			var cell = h.find_child("attr_" + k, true, false)
			if cell != null:
				meters += 1
				digits = digits or _digits(cell)
		t.ok(meters == 8 and not digits, side + ": the eight attributes are meters with no digit labels (" + str(meters) + " meters)")
		var big: bool = true
		for n in ["hp_HEAD", "hp_BODY", "hp_LEGS", "sta"]:
			var l = h.find_child(n, true, false)
			if not (l is Label) or l.get_theme_font_size("font_size") < 18 or l.get_theme_constant("outline_size") <= 0:
				big = false
		t.ok(big, side + ": every bar value is 18 px or more, with a dark outline")
		var out: Array = []
		var hr: Rect2 = h.get_global_rect().grow(2)
		for c in h.find_children("*", "Control", true, false):
			var r: Rect2 = c.get_global_rect()
			if c.is_visible_in_tree() and r.size.x > 0 and not hr.encloses(r):
				out.append(str(c.name) + " '" + (str(c.text) if c is Label else "") + "' " + str(r))
		t.ok(out.is_empty(), side + ": nothing outside the panel's box " + str(out.slice(0, 3)))
	var yb = u.holders.pYou.find_child("bar_HEAD", true, false)
	var yv = u.holders.pYou.find_child("hp_HEAD", true, false)
	var hb = u.holders.pHim.find_child("bar_HEAD", true, false)
	var hv = u.holders.pHim.find_child("hp_HEAD", true, false)
	t.ok(yb != null and hb != null and yv.global_position.x > yb.global_position.x and hv.global_position.x < hb.global_position.x
		and bool(hb.get_meta("rev", false)) and not bool(yb.get_meta("rev", true)), "the red corner is the mirror of the blue (bars fill from the outside)")
	var tip = u.tip_for("stat:POWER:4:5")
	t.ok(tip != null and str(tip.title).contains("4 / 5"), "an attribute meter's hover gives its number")
