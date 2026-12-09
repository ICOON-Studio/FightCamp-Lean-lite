extends RefCounted
## HUDTOP1 (S609, owner: "i cannot read the numbers in black background, remove the background(opaque) and use meters and improved
## layout"): the two fighter panels at the top - no opaque plate (only a see-through shade that fades to nothing), the eight
## attributes as meters (no digit labels; the number in the hover), every bar value 18 px or more and outlined, nothing outside the
## panel's own box, the red corner the mirror of the blue. Called from tests/mmaduel_screen_test.gd on a TEST 1.5 bout.
## HUDTOP2 (S609, owner: "there is no need for these to be shown on the fight screen these should be inside the players profile
## card"): NO attribute meter in either panel; a click on the holo opens the fighter's profile card listing all 8 attributes with
## their numbers (and a hover each); it sits beside the men, inside the screen; Esc / a click outside close it and the question and
## the strip are exactly as before; the name opens his card too.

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
		for k in STATS:
			if h.find_child("attr_" + k, true, false) != null:
				meters += 1
		t.ok(meters == 0, side + ": HUDTOP2 - no attribute meters on the fight screen (" + str(meters) + " found)")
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
	t.ok(tip != null and str(tip.title).contains("4 / 5"), "an attribute's hover gives its number")
	await profile(t, u)


## HUDTOP2: the fighter profile card, opened from the holo (yours) and the name (his)
static func _click(c: Control) -> void:
	var e := InputEventMouseButton.new()
	e.button_index = MOUSE_BUTTON_LEFT
	e.pressed = true
	c.gui_input.emit(e)


static func _esc(n: Control) -> void:
	var e := InputEventKey.new()
	e.keycode = KEY_ESCAPE
	e.pressed = true
	n._input(e)


static func profile(t, u) -> void:
	var before := str(u.q.t if u.q != null else "") + "|" + str(u.draft.size()) + "|" + str(u.focus) + "|" + str(u.hand_open)
	var hol = u.holders.pYou.find_child("holo", true, false)
	t.ok(hol != null and hol.mouse_filter == Control.MOUSE_FILTER_STOP, "the holo in your panel takes a click")
	if hol == null:
		return
	_click(hol)
	await t.process_frame
	var n = u.get_node_or_null("Profile")
	t.ok(n != null and n.visible and n.p == u.human, "a click on the holo opens YOUR profile card")
	if n == null:
		return
	var nums: Array = []
	var tips: int = 0
	for k in STATS:
		var cell = n.find_child("pattr_" + k, true, false)
		var num = cell.find_child("num", true, false) if cell != null else null
		if num is Label and str(num.text).is_valid_int():
			nums.append(k + " " + str(num.text))
		if cell != null and cell.has_meta("f4tip"):
			tips += 1
	t.ok(nums.size() == 8, "the card lists all 8 attributes with their numbers " + str(nums))
	t.ok(tips == 8 and str(u.tip_for("stat:POWER:4:5").foot) != "", "each attribute in the card has its hover (what it does)")
	var vals: Dictionary = u.st.f[u.human].s
	t.ok(nums.size() == 8 and str(nums[0]) == "POWER " + str(int(vals.power)), "the card's numbers are his stats (" + str(nums[0] if nums.size() > 0 else "") + " = power " + str(vals.power) + ")")
	var cr: Rect2 = n.card.get_global_rect()
	t.ok(Rect2(0, 0, 1920, 1080).encloses(cr) and (cr.end.x <= 600.0 or cr.position.x >= 1320.0) and cr.end.y <= 640.0, "the card sits inside the screen, beside the men, above the board " + str(cr))
	var out: Array = []
	for c in n.card.find_children("*", "Control", true, false):
		if c.is_visible_in_tree() and c.size.x > 0 and not cr.grow(1).encloses(c.get_global_rect()):
			out.append(str(c.name) + " " + str(c.get_global_rect()))
	t.ok(out.is_empty(), "nothing in the card is cut by its edges " + str(out.slice(0, 3)))
	t.ok(n.find_child("psig", true, false) == null, "the card leaves his style meter to the HUD (PROFILE611, his 'why is in the profile ?')")
	_esc(n)
	await t.process_frame
	var after := str(u.q.t if u.q != null else "") + "|" + str(u.draft.size()) + "|" + str(u.focus) + "|" + str(u.hand_open)
	t.ok(not n.visible and before == after, "Esc closes it; the question and the strip are exactly as before (" + after + ")")
	t.ok(u.front == null or not u.front.paused, "Esc on the card does not open the pause menu")
	var pn = u.holders.pHim.find_child("pname", true, false)
	_click(pn)
	await t.process_frame
	t.ok(n.visible and n.p == 1 - u.human and n.card.get_global_rect().position.x >= 1320.0, "a click on his name opens HIS card, on his side")
	var e := InputEventMouseButton.new()
	e.button_index = MOUSE_BUTTON_LEFT
	e.pressed = true
	n._gui_input(e)
	t.ok(not n.visible, "a click outside the card closes it")
