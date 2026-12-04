extends RefCounted
## HOLOHUD1 (S596, owner Q-S294-367: "remove the bars and put the holo gfighter and link the numbers to head and body"): the
## fight screen test calls start() once, at the pick; this then watches the bouts the screen test plays, every frame:
##  - each plate shows the holo (Fight4Holo with its figure drawn) and no HEAD / BODY bar is left (no node with meta "bar");
##  - at every lead (after each exchange, when the screen shows the live numbers) the HEAD and BODY numbers on both holos are
##    G.f[k].head / body of the rules;
##  - a part that took damage pulsed (the number ran down and the part flashed) at least once;
##  - a men's bout shows the male figure (holo_m), a women's bout the female one (holo_f) - never the other.
## Prints HOLO sides=2 bars=0 checks=N bad=0 pulses=P figure=holo_m (the men's bout) and HOLO women figure=holo_f checks=N bad=0.

const Holo := preload("res://scripts/ui/fight4/Fight4Holo.gd")
const BodyHolo := preload("res://scripts/ui/BodyHolo.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

var test
var scr
var bout := 0          # 0 = the first men's bout (the one the HOLO line reports)
var last_ex := -1
var checks := 0
var bad := 0
var w_checks := 0
var w_bad := 0
var said_men := false
var said_women := false
var chip_bad := 0          # HOLOHUD2: real chips past their plate (every lead)
var chip_n := 0
var line_bad := 0          # HOLOHUD2: a line that does not end on its part (every lead)
var line_n := 0
var busy_at := {}          # HOLOHUD2: window heights the busiest set was laid at -> chips outside
var lit := ""              # HOLOHUD2: the hurt_lit numbers
var lit_ok := false


static func start(t, s) -> void:
	_cost_pick(t)
	var c = new()
	c.test = t
	c.scr = s
	t.set_meta("holo_check", c)   # kept alive by the test
	t.process_frame.connect(c._tick)


func _fail(msg: String) -> void:
	test._fail("HOLO " + msg)


func _tick() -> void:
	if not is_instance_valid(scr) or scr.hud == null:
		return
	var st: String = str(scr.state)
	if Set.women:
		if st == "lead" and int(scr.exchanges) != last_ex:
			last_ex = int(scr.exchanges)
			var r := _numbers()
			w_checks += 1
			w_bad += r
		if not said_women and st == "lead" and w_checks >= 3:
			said_women = true
			var paths := _paths()
			print("HOLO women figure=%s checks=%d bad=%d" % [",".join(paths), w_checks, w_bad])
			for p in paths:
				if p != BodyHolo.HOLO.get_file():
					_fail("a women's bout shows %s, not holo_f" % p)
			if w_bad:
				_fail("women's bout: %d leads with numbers off the rules" % w_bad)
		return
	var wy: int = int(test.root.size.y)
	if said_men:
		if wy != 1080 and not busy_at.has(wy):   # his 945 window (the screen test's BOUNDS end_945)
			busy_at[wy] = _busiest()
			print("HOLO chips_inside_%d=%d (busiest set, both plates)" % [wy, 1 if busy_at[wy] == 0 else 0])
			if busy_at[wy]:
				_fail("at %d high the busiest chips cross the plate" % wy)
		return
	if (st == "lead" or st == "end") and not busy_at.has(wy):
		busy_at[wy] = _busiest()
	if st == "lead" and int(scr.exchanges) != last_ex:
		last_ex = int(scr.exchanges)
		checks += 1
		bad += _numbers()
		_layout()
	if st == "end":
		said_men = true
		last_ex = -1
		bad += _numbers()   # the end screen: the last numbers are the rules' last numbers
		var sides := 0
		var pulses := 0
		for k in [0, 1]:
			var h = scr.hud.holos[k]
			if h != null and is_instance_valid(h) and h.is_visible_in_tree() and h.fig != null and h.fig.get("_tex") != null:
				sides += 1
				# HOLOFIX1: our holo is SEEN - never hidden under a stand-in body (HUDC6's flat head disc + torso block)
				if h.fig.self_modulate.a < 0.99 or h.fig.modulate.a < 0.99 or h.find_child("Flat", true, false) != null:
					_fail("plate %d hides our holo figure (self_modulate %.2f) or draws a flat stand-in body" % [k, h.fig.self_modulate.a])
			if h != null:
				pulses += int(h.pulses)
		var bars := 0
		for n in scr.hud.find_children("*", "Control", true, false):
			if n.has_meta("bar"):
				bars += 1
		var paths := _paths()
		print("HOLO sides=%d bars=%d checks=%d bad=%d pulses=%d figure=%s" % [sides, bars, checks, bad, pulses, ",".join(paths)])
		if sides != 2 or bars != 0:
			_fail("%d plates show the holo, %d bar nodes left" % [sides, bars])
		if checks < 10 or bad:
			_fail("%d leads checked, %d with numbers off G.f head / body" % [checks, bad])
		if pulses == 0:
			_fail("no part pulsed when it took damage")
		for p in paths:
			if p != BodyHolo.HOLO_M.get_file():
				_fail("a men's bout shows %s, not holo_m" % p)
		_holohud2()


## HOLOHUD2: HOLO hurt_lit=1 numbers_on_part=2 chips_inside=1 (HUDC1: the numbers sit ON the parts, no lines) (the main session's still: the hurt head a speck, the lines on
## the shoulder and hip, "DOWN 1 of 3" past the plate)
func _holohud2() -> void:
	var lp := 0
	for k in [0, 1]:
		var h = scr.hud.holos[k]
		var ok := 0
		for part in ["HEAD", "BODY"]:
			ok += 1 if beside(h, part) else 0
		lp = ok if k == 0 else mini(lp, ok)
	var busy_ok := not busy_at.is_empty()
	for wy in busy_at:
		busy_ok = busy_ok and int(busy_at[wy]) == 0
	var ci := 1 if busy_ok and chip_bad == 0 and chip_n > 0 else 0
	print("HOLO hurt_lit=%d numbers_beside=%d chips_inside=%d (%s; numbers checked %d, %d off; chips checked %d, %d out; busiest at %s)" % [
		1 if lit_ok else 0, lp if line_bad == 0 else 0, ci, lit, line_n, line_bad, chip_n, chip_bad, str(busy_at)])
	if not lit_ok:
		_fail("a hurt part is not lit clearly apart from a calm one: " + lit)
	if lp != 2 or line_bad:
		_fail("a HEAD / BODY number is not beside its part - over the figure or not level (%d of %d leads off)" % [line_bad, line_n])
	if ci != 1:
		_fail("a chip crosses its plate's edge: %d of %d live, busiest %s" % [chip_bad, chip_n, str(busy_at)])


## HUDC2 (his marks 01 / 02, critic 1: "nothing in the face"): a number's badge is clear of the figure's column and level with
## its part (its rows overlap the part's rows, or the badge sits right under the head's badge)
static func beside(h, part: String) -> bool:
	var row: Control = h.rows[part].row
	var br := Rect2(row.position, row.size)
	var col := Rect2((h.clip as Control).position, (h.clip as Control).size)
	if br.grow(-0.5).intersects(col):
		return false
	var pr: Rect2 = h.parts[part]
	var level := br.position.y <= pr.end.y + 30.0 and br.end.y >= pr.position.y - 30.0
	return level


## every lead: each chip inside its plate, each number's badge beside its part
func _layout() -> void:
	for k in [0, 1]:
		var out := _chips_out(scr.hud, k)
		chip_n += int(out[1])
		chip_bad += int(out[0])
		var h = scr.hud.holos[k]
		for part in ["HEAD", "BODY"]:
			line_n += 1
			if not beside(h, part):
				line_bad += 1


## [chips outside or over the figure, chips] on side k's plate (global rects: the same at 1080 and at his 945)
static func _chips_out(hud, k: int) -> Array:
	var p: Control = hud.plates[k].get_child(0)
	var pr := p.get_global_rect().grow(0.5)
	var row: Control = p.find_child("Chips", false, false)
	var n := 0
	var out := 0
	if row == null:
		return [1, 1]
	var fr: Rect2 = (hud.holos[k].clip as Control).get_global_rect().grow(-0.5)   # the figure as shown
	for ch in row.get_children():
		n += 1
		if not pr.encloses((ch as Control).get_global_rect()) or fr.intersects((ch as Control).get_global_rect()):
			out += 1
			print("HOLO chip out side %d '%s' %s plate %s" % [k, str(ch.get_meta("chip", "")), (ch as Control).get_global_rect(), pr])
	return [out, n]


## the busiest set on both plates of a throwaway HUD (HEAD HURT, BODY HURT, TIRED, FEINT READY, HOLDS, DOWN, STAMINA, GUARD):
## chips outside their plate (0 = right). Also the hurt_lit numbers: the lit hurt head / torso against the calm ones.
func _busiest() -> int:
	var Hud := preload("res://scripts/ui/fight4/Fight4Hud.gd")
	var G: Dictionary = scr.G.duplicate(true)
	G.T.feint = true
	if not G.T.get("holdWarn", 0):
		G.T.holdWarn = 3
	var V: Dictionary = scr.V.duplicate(true)
	V.r = 1
	V.kds = [2, 2]
	var calm := {"G": G, "V": V, "HS": {"feint": {}, "hold": {0: {1: 2}, 1: {1: 2}}}, "S": []}
	var busy := calm.duplicate(true)
	for k in [0, 1]:
		var f: Dictionary = G.f[k]
		calm.S.append([f.headMax, f.bodyMax, f.stMax, G.T.gmax])
		busy.S.append([1, 1, 0, 0])
	var busy7 := busy.duplicate(true)   # the brief's busiest set (no HOLDS): two rows at the text side
	busy7.HS.hold = {}
	var out := 0
	var cols := {}
	for pass_ in [calm, busy7, busy]:
		var hud = Hud.new()
		scr.hud.get_parent().add_child(hud)
		hud.build()
		for k in [0, 1]:
			hud._plate(k, pass_)
		if pass_ != calm:
			for k in [0, 1]:
				out += int(_chips_out(hud, k)[0])
		var h = hud.holos[0]
		for part in ["HEAD", "BODY"]:
			cols[("calm_" if pass_ == calm else "hurt_") + part] = _seen(h, part)
		scr.hud.get_parent().remove_child(hud)
		hud.free()
	if lit == "":
		var dh: float = _dist(cols.hurt_HEAD, cols.calm_HEAD)
		var db: float = _dist(cols.hurt_BODY, cols.calm_BODY)
		lit_ok = dh >= 0.3 and db >= 0.3
		lit = "head calm %s hurt %s d=%.2f, body calm %s hurt %s d=%.2f" % [cols.calm_HEAD.to_html(false), cols.hurt_HEAD.to_html(false), dh,
			cols.calm_BODY.to_html(false), cols.hurt_BODY.to_html(false), db]
	return out


## the part's mean colour as drawn: the holo's own pixels inside the part's lit box, the spot colour mixed in at the shader's
## mean weight there (full inside 0.35 of the box, fading out to its rim: ~0.6 over the box)
static func _seen(h, part: String) -> Color:
	var fig = h.fig
	var tex: Texture2D = fig.get("_tex")
	var img: Image = tex.get_image() if tex != null else null
	var group: Array = ["head", "left_eye", "right_eye", "nose"] if part == "HEAD" else ["left_ribs"]
	var spot: Color = fig.spot_colour(group)
	var box: Array = h.LIT[group[0]]
	var base := Color(0.25, 0.55, 0.85)
	if img != null:
		if img.is_compressed():
			img.decompress()
		var acc := Vector3.ZERO
		var n := 0
		var sz := img.get_size()
		for i in 15:
			for j in 15:
				var u := float(box[0]) + float(box[2]) * (i / 7.0 - 1.0) * 0.6
				var v := float(box[1]) + float(box[3]) * (j / 7.0 - 1.0) * 0.6
				var px := img.get_pixel(clampi(int(u * sz.x), 0, sz.x - 1), clampi(int(v * sz.y), 0, sz.y - 1))
				if px.a > 0.2:
					acc += Vector3(px.r, px.g, px.b)
					n += 1
		if n:
			acc /= n
			base = Color(acc.x, acc.y, acc.z)
	return base.lerp(Color(spot.r, spot.g, spot.b), spot.a * 0.6)


static func _dist(a: Color, b: Color) -> float:
	return Vector3(a.r - b.r, a.g - b.g, a.b - b.b).length()


## the result page's WHAT IT COST: a woman's figure is never a man's body (the S596 male holo for Lucy), and the other way
static func _cost_pick(t) -> void:
	var RR := preload("res://scripts/ui/ResultRounds.gd")
	var Faces := preload("res://scripts/rules/Faces.gd")
	var lucy := {"name": "Lucy Jackson", "sex": "f"}
	var josh := {"name": "Josh Harper", "sex": "m"}
	var a := str(RR.body_of(lucy, Faces.glb("mh_boxer_02"))).get_file().get_basename()   # a man's body handed to her
	var b := str(RR.body_of(lucy, Faces.glb("mh_boxer_11"))).get_file().get_basename()
	var c := str(RR.body_of(josh, Faces.glb("mh_boxer_13"))).get_file().get_basename()
	var hf := BodyHolo.holo_for(a, "f").get_file()
	print("HOLO cost lucy_from_male=%s lucy=%s josh_from_female=%s holo=%s" % [a, b, c, hf])
	if Faces.MEN_CM.has(a) or b != "mh_boxer_11" or not Faces.MEN_CM.has(c) or hf != "holo_f":
		t._fail("HOLO the result page's figure does not follow the boxer's sex")


## both holos' HEAD and BODY numbers against the rules' G.f: the count that differ (0 = right)
func _numbers() -> int:
	var off := 0
	for k in [0, 1]:
		var f: Dictionary = scr.G.f[k]
		var h = scr.hud.holos[k]
		var want := {"HEAD": Holo.words(f.head, f.headMax), "BODY": Holo.words(f.body, f.bodyMax)}
		for part in want:
			var got := str((h.rows[part].num as Label).get_meta("target", ""))
			if got != want[part]:
				off += 1
				if off <= 4:
					print("HOLO off side %d %s shows %s, the rules %s (state %s)" % [k, part, got, want[part], scr.state])
	return off


func _paths() -> Array:
	var out: Array = []
	for k in [0, 1]:
		out.append(str(scr.hud.holos[k].holo_path).get_file())
	return out
