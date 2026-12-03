extends Control
## GODOTFIGHT2 (S596): the ring and the two men PLAYING their runs, as fight4.html does (playScene / drawPlan / idle / slideM):
## a run is a flipbook of its frames (assets/fight4/men, 75 ms a frame at the page's pace; a knockout / get-up at its own
## clock), a trade or an answer is one scene of the two one-man layers (Fight4Layers.gd), the knockdown count is a big number
## at the side of the ring, the corner picture covers the ring between rounds. You are blue, on the left (the frames have blue
## on the right: every picture is flipped). Nothing is written on or near the men.
## pace = beat_s / 0.4 (1 = the page's speed); pace 0 = the tests: nothing waits and no picture loads, every frame of every
## run asked for is checked on disk instead (missing counts the runs with a frame not found).

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")   # WOMENART1: the men's or the women's pictures

const FAM := {"stiff": "jab", "jab": "jab", "cross": "cross", "bjab": "body_jab", "hook": "lead_hook", "check": "lead_hook", "rhook": "rear_hook",
	"bhook": "body_hook", "upper": "rear_uppercut", "over": "overhand", "bcross": "body_cross"}
const ALT := {"slipped": "missed", "rolled": "missed", "short": "missed", "ko": "landed"}
const RANGE_M := {3: 0.0, 2: 0.355, 1: 0.55}
const MEN := 700.0          # a frame is drawn 700 px square (a wide one 1400 x 700)
const MEN_TOP := 6.0
const AXIS_PX := 243.88     # frames.json camera.axis_px[0], per render_px 768
const PXM := AXIS_PX / 768.0 * MEN   # px a metre on the ring axis

var men: TextureRect
var lb: TextureRect
var lr: TextureRect
var corner: TextureRect
var count_lbl: Label
var fx_layer: Control
var pace := 1.0
var last_pic := {}          # the last pair picture: {run, k, m} (posIn)
var missing := 0
var missing_names: Array = []
var played: Array = []
var _checked := {}
var dirs := {}              # WOMENART1: frame folders checked, folder -> frames (a women's bout must never ask the men's)
var _swap: ShaderMaterial = null   # WOMENART1: the kit colours swapped (Set.needs_swap: his boxer in the red corner)
var cues: Array = []         # GODOTFIGHT3: sounds (Callables) for the next contact frames; what is left plays at the scene's end


func build(h: float) -> void:
	position = Vector2.ZERO
	size = Vector2(1920, h)
	clip_contents = true
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	Kit.picture(self, Rect2(0, 0, 1920, h), load("res://assets/fight4/ring_bg.webp"))
	var shade := ColorRect.new()   # the lower ring darkens a little under the plates and the range box
	shade.color = Color(0.04, 0.05, 0.08, 0.25)
	shade.position = Vector2(0, h - 190)
	shade.size = Vector2(1920, 190)
	shade.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(shade)
	# S596 (main session): the effects play BEHIND the men - they frame the moment and never cover a fighter (owner S559 "tubes
	# or circles on the fighters are forbidden", S562 "do not put text or anything near the fighters")
	fx_layer = Control.new()
	fx_layer.size = Vector2(1920, h)
	fx_layer.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(fx_layer)
	men = _rect()
	lb = _rect()
	lr = _rect()
	lb.visible = false
	lr.visible = false
	corner = TextureRect.new()
	corner.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	corner.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_COVERED
	corner.flip_h = true
	corner.texture = load("res://assets/fight4/corner_scene.webp")
	corner.position = Vector2.ZERO
	corner.size = Vector2(1920, h)
	corner.mouse_filter = Control.MOUSE_FILTER_IGNORE
	corner.visible = false
	add_child(corner)
	count_lbl = Kit.label("", 190, Color.WHITE, "bold")
	count_lbl.add_theme_constant_override("outline_size", 22)
	count_lbl.add_theme_color_override("font_outline_color", Color("#0a0d17"))
	count_lbl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	count_lbl.vertical_alignment = VERTICAL_ALIGNMENT_CENTER
	count_lbl.position = Vector2(250, 150)
	count_lbl.size = Vector2(300, 260)
	count_lbl.pivot_offset = count_lbl.size / 2
	count_lbl.visible = false
	add_child(count_lbl)


func _rect() -> TextureRect:
	var t := TextureRect.new()
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_SCALE
	t.flip_h = true   # the frames have blue on the right: flipped, you are on the left as in the mock-up
	t.size = Vector2(MEN, MEN)
	t.position = Vector2(960 - MEN / 2, MEN_TOP)
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(t)
	return t


# ---- which run (fight4.html runFor / koRuns / the steps) ----
## the run's name for this colour, punch family, outcome and distance, or ""
static func run_for(color: String, fam: String, out: String, d: int) -> String:
	for o in [out, ALT.get(out, ""), "landed"]:
		if o == "":
			continue
		var n := "%s_%s_%s" % [color, fam, o]
		if out != "short" and d <= 2 and Set.runs().has("%s_r%d" % [n, d]):
			return "%s_r%d" % [n, d]
		if Set.runs().has(n):
			return n
	return ""


## the knockdown: his landed run to the contact, the fall, then the get-up of the man down when the bout goes on
static func ko_runs(color: String, fam: String, d: int, up: bool) -> Array:
	var ko := run_for(color, fam, "ko", d)
	var m := RegEx.create_from_string("_ko(_r\\d)?$").search(ko)
	if m == null:
		return [{"r": ko}]
	var rg := m.get_string(1)
	var out: Array = []
	var ld := "%s_%s_landed%s" % [color, fam, rg]
	if Set.runs().has(ld) and int(Set.runs()[ld][1]) > 0:
		out.append({"r": ld, "to": int(Set.runs()[ld][1])})
	out.append({"r": ko})
	if up:
		var gc := "blue" if color == "red" else "red"
		for g in ([gc + "_getup" + rg] if rg != "" else [gc + "_getup_" + fam, gc + "_getup"]):
			if Set.runs().has(g):
				out.append({"r": g, "up": 1})
				break
	return out


static func step_run(color: String, step: String, d: int) -> String:
	var n := color + "_" + ("step_in" if step == "in" else "back_off" if step == "back" else "circle_out")
	for x in ["%s_r%d" % [n, mini(3, d)], n]:
		if Set.runs().has(x):
			return x
	return ""


## the slide of a pair picture, metres (slideM): blue runs are drawn from a camera on their own man
static func slide_m(r: String, t: float) -> float:
	if r.begins_with("red_") == r.contains("_getup"):
		return 0.0
	var m := RegEx.create_from_string("_r(\\d)$").search(r)
	var rg := int(m.get_string(1)) if m else 3
	var st := RegEx.create_from_string("^red_(step_in|back_off)").search(r)
	if st == null:
		return -float(RANGE_M[rg])
	var to := rg if m else (2 if st.get_string(1) == "step_in" else 3)
	var from := mini(3, to + 1) if st.get_string(1) == "step_in" else maxi(1, to - 1)
	return -(float(RANGE_M[from]) + (float(RANGE_M[to]) - float(RANGE_M[from])) * t)


static func is_wide(r: String) -> bool:
	return RegEx.create_from_string("_ko(_r\\d)?$|_getup|_knockdown$").search(r) != null


## every frame of the run on disk (pace 0 checks instead of drawing)
func check(r: String) -> bool:
	var key := Set.dir() + r   # WOMENART1: the men's and the women's set are checked apart
	if _checked.has(key):
		return _checked[key]
	var ok := r != "" and Set.runs().has(r)
	if ok:
		dirs[Set.dir()] = int(dirs.get(Set.dir(), 0)) + Set.frames(r).size()
		for f in Set.frames(r):
			if not ResourceLoader.exists(Set.dir() + f):
				ok = false
				break
	_checked[key] = ok
	if not ok:
		missing += 1
		missing_names.append(r if r != "" else "(no run)")
	return ok


func check_plan(P: Dictionary) -> bool:
	dirs[Set.ld_dir()] = int(dirs.get(Set.ld_dir(), 0)) + P.files.size()
	for f in P.files:
		if not ResourceLoader.exists(Set.ld_dir() + str(f)):
			missing += 1
			missing_names.append(str(f))
			return false
	return true


# ---- drawing ----
func _wait(ms: float) -> void:
	if pace <= 0.0:
		return
	await get_tree().create_timer(ms * pace / 1000.0).timeout


func show_frame(run: String, k: int, m: float) -> void:
	var files := Set.frames(run)
	if files.is_empty():
		return
	var f: String = files[clampi(k, 0, files.size() - 1)]
	var wide := is_wide(run)
	lb.visible = false
	lr.visible = false
	men.visible = true
	men.texture = load(Set.dir() + f)
	_kit(men)
	men.size = Vector2(MEN * (2.0 if wide else 1.0), MEN)
	men.position = Vector2(960 - men.size.x / 2 - m * PXM, MEN_TOP)
	last_pic = {} if wide else {"run": str(Set.runs()[run][0]), "k": k, "m": m}


func idle(d: int) -> void:
	var dd := clampi(d, 1, 3)
	for n in ["blue_guard_bob_r%d" % dd if dd <= 2 else "blue_guard_bob", "blue_guard_bob", "blue_guard"]:
		if Set.runs().has(n):
			if pace > 0.0:
				show_frame(n, 0, 0.0)
			return


## the runs one after another, each frame at the page's pace (playScene): [{r, to?, up?}]
func play_scene(list: Array) -> void:
	var todo: Array = []
	for x in list:
		if check(str(x.get("r", ""))):
			todo.append(x)
	if todo.is_empty():
		flush_cues()
		await _wait(450)
		return
	for x in todo:
		var r: String = x.r
		played.append(r)
		if pace <= 0.0:
			continue
		var offs: Array = Set.runs()[r][2]
		var n: int = int(x.get("to", 0)) if int(x.get("to", 0)) > 0 else offs.size()
		var sp := 400.0 if x.has("up") else 1000.0 if is_wide(r) else 0.0
		var span: float = float(offs[-1]) - float(offs[0])
		for i in n:
			show_frame(r, i, slide_m(r, (float(offs[i]) - float(offs[0])) / (span if span != 0.0 else 1.0)))
			if i == int(Set.runs()[r][1]):
				_cue()
			await _wait(maxf(60.0, (float(offs[i + 1]) - float(offs[i])) * sp) if sp > 0.0 and i + 1 < n else 75.0)
		if not x.has("to"):
			await _wait(380)
	flush_cues()


## a trade or an answer: the two layers step by step (drawPlan); top = who is in front first; follow = the take's own order
func play_plan(P: Dictionary, top: String, follow: bool) -> void:
	if not check_plan(P):
		flush_cues()
		return
	played.append("plan")
	if pace <= 0.0:
		flush_cues()
		return
	_front(top)
	for s in P.steps:
		if follow:
			var fa := Lay.front_of(s.blue.file)
			var fb := Lay.front_of(s.red.file)
			var fr := "" if (fa != "" and fb != "" and fa != fb) else (fa if fa != "" else fb)
			if fr != "":
				_front(fr)
		draw_step(s)
		if s.has("contact"):
			_cue()
		await _wait(float(s.get("hold", 75)))
	flush_cues()
	await _wait(120)


func _cue() -> void:
	if not cues.is_empty():
		var c: Callable = cues.pop_front()
		c.call()


func flush_cues() -> void:
	while not cues.is_empty():
		_cue()


## one step of a plan: the two layers where the step puts them
func draw_step(s: Dictionary) -> void:
	for pair in [[lb, s.blue], [lr, s.red]]:
		var t: TextureRect = pair[0]
		t.texture = load(Set.ld_dir() + str(pair[1].file))
		_kit(t)
		t.position = Vector2(960 - MEN / 2 - float(pair[1].dx) * PXM, MEN_TOP)
		t.visible = true
	men.visible = false


func _kit(t: TextureRect) -> void:
	if Set.needs_swap() and _swap == null:
		_swap = ShaderMaterial.new()
		_swap.shader = load("res://scripts/ui/fight4/kit_swap.gdshader")
	t.material = _swap if Set.needs_swap() else null


func _front(side: String) -> void:
	var t := lb if side == "blue" else lr
	var o := lr if side == "blue" else lb
	if t.get_index() < o.get_index():
		move_child(t, o.get_index())


## where the men stood in the last pair picture (posIn), for a plan's carry-in
func last_pos() -> Dictionary:
	if last_pic.is_empty() or pace <= 0.0:
		return {}
	return Lay.pos_in(last_pic.run, last_pic.k, last_pic.m)


## the count over the ring (beside the men, never on them): 1 .. n, a beat each
func count(n: int) -> void:
	if pace <= 0.0:
		return
	count_lbl.visible = true
	for i in range(1, n + 1):
		count_lbl.text = str(i)
		count_lbl.add_theme_color_override("font_color", Kit.RED if i >= 8 else Color.WHITE)
		count_lbl.scale = Vector2(1.6, 1.6)
		count_lbl.modulate.a = 0.0
		var tw := count_lbl.create_tween().set_parallel()
		tw.tween_property(count_lbl, "scale", Vector2.ONE, 0.18 * pace).set_trans(Tween.TRANS_BACK).set_ease(Tween.EASE_OUT)
		tw.tween_property(count_lbl, "modulate:a", 1.0, 0.1 * pace)
		await _wait(330)
	await _wait(250)
	count_lbl.visible = false


func show_count_still(n: int) -> void:   # the still tool: one number held
	count_lbl.visible = true
	count_lbl.text = str(n)
	count_lbl.scale = Vector2.ONE
	count_lbl.modulate.a = 1.0


func show_corner(on: bool) -> void:
	corner.visible = on
	if on:
		corner.modulate.a = 0.0
		corner.create_tween().tween_property(corner, "modulate:a", 1.0, 0.35)
