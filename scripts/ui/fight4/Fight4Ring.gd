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
const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")   # THINKLIFE1: what each man does while the player thinks
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")
const C4 := preload("res://scripts/rules/fight4/F4Core.gd")   # THINKLIFE1: the range now, when the loop comes back after a scene
const Shadows := preload("res://scripts/ui/fight4/Fight4Shadows.gd")   # THINKLIFE2: a soft shadow under each boot

const Runs := preload("res://scripts/ui/fight4/Fight4RingRuns.gd")   # THINKLIFE3: the "which run" statics
const Play := preload("res://scripts/ui/fight4/Fight4RingPlay.gd")   # EXCHFLOW1: the scenes' playback, the walk home
const FAM := Runs.FAM
const ALT := Runs.ALT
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
var shadows: Control         # THINKLIFE2: the boots' shadows, on the canvas under the men
var pace := 1.0
var last_pic := {}          # the last pair picture: {run, k, m} (posIn)
var missing := 0
var missing_names: Array = []
var played: Array = []
var _checked := {}
var dirs := {}              # WOMENART1: frame folders checked, folder -> frames (a women's bout must never ask the men's)
var _swap: ShaderMaterial = null   # WOMENART1: the kit colours swapped (Set.needs_swap: his boxer in the red corner)
var cues: Array = []         # GODOTFIGHT3: sounds (Callables) for the next contact frames; what is left plays at the scene's end
## THINKLIFE1: the think loop (idle() starts it, anything the ring plays stops it the same instant)
var life: RefCounted = null
var life_id := 0
var life_on := false
var life_frames := 0         # tests: pictures the loop drew
var life_lands := 0          # tests: pictures of a landed punch the loop drew (must stay 0)
var life_rows: Dictionary = {}   # tests: rows the loop drew
var life_stops := 0
var life_off_m := 0.0        # tests: at the last stop, how far a man stood from his guard spot (m)
var life_pos := {}           # where the men stood when the loop stopped (the next plan carries in from there)
var life_t := 0.0            # THINKLIFE3: the loop's clock (where a step is when the ring cuts in)
var life_settles := 0        # tests: times a man finished his step home before a beat
var player = Play.new(self)   # EXCHFLOW1
var dist := 2                # EXCHFLOW1: the range the men wait at after this scene (Fight4Show sets it)
var hurt_now := [false, false]   # EXCHFLOW2: took a big shot this exchange (a crit or 10+): he waits hurt
var trace = null             # EXCHFLOW1 (tests/fight4_flow_check.gd): every picture drawn and every wait, in order
const SETTLE_S := 0.4        # THINKLIFE3: a click mid-step: the step home at its own pace (at most this long) before the beat
                             # (0.15 s read as "a snap back to the mark, 75 px in one quarter second" to the frame critic)
## the loop's own dice: the bout seeds the global ones, and every wait replayed the first one move for move (S596 critic)
var _life_rng := RandomNumberGenerator.new()


func build(h: float) -> void:
	position = Vector2.ZERO
	size = Vector2(1920, h)
	_life_rng.randomize()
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
	shadows = Shadows.new()
	add_child(shadows)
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


# ---- which run: Fight4RingRuns.gd ----
static func run_for(color: String, fam: String, out: String, d: int) -> String:
	return Runs.run_for(color, fam, out, d)
static func ko_runs(color: String, fam: String, d: int, up: bool) -> Array:
	return Runs.ko_runs(color, fam, d, up)
static func step_run(color: String, step: String, d: int) -> String:
	return Runs.step_run(color, step, d)
static func slide_m(r: String, t: float) -> float:
	return Runs.slide_m(r, t)
static func is_wide(r: String) -> bool:
	return Runs.is_wide(r)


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
	if trace != null:
		trace.append(["wait", ms])
	if pace <= 0.0:
		return
	await get_tree().create_timer(ms * pace / 1000.0).timeout


func show_frame(run: String, k: int, m: float) -> void:
	life_stop()
	life_pos = {}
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
	shadows.put("men", Set.dir() + f, men.position, men.size)
	if trace != null:
		trace.append(["men", Set.dir() + f, men.position.x, men.size.x])
	last_pic = {} if wide else {"run": str(Set.runs()[run][0]), "k": k, "m": m}


func idle(d: int) -> void:
	var dd := clampi(d, 1, 3)
	if life_on and life != null and int(life.d) == dd and pace > 0.0:
		return   # THINKLIFE3: already waiting at this range - the men carry on (the screen calls idle again when he picks his
		# lead; the restart drew both men on their spots mid-step: the frame critic's "teleports 70 px at the cut")
	for n in ["blue_guard_bob_r%d" % dd if dd <= 2 else "blue_guard_bob", "blue_guard_bob", "blue_guard"]:
		if Set.runs().has(n):
			if pace > 0.0:
				show_frame(n, 0, 0.0)
			break
	_life_start(dd)


## the runs one after another, each frame at the page's pace (playScene): [{r, to?, up?}]; a trade or an answer, the two layers
## step by step (drawPlan). EXCHFLOW1: both played by Fight4RingPlay (cin / cout: one combination flows, the walk home)
func play_scene(list: Array, cin := false, cout := false) -> void:
	await player.scene(list, cin, cout)


func play_plan(P: Dictionary, top: String, follow: bool, cin := false, cout := false) -> void:
	await player.plan(P, top, follow, cin, cout)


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
		shadows.put("lb" if t == lb else "lr", Set.ld_dir() + str(pair[1].file), t.position, t.size)
	men.visible = false
	if trace != null:
		trace.append(["pair", Set.ld_dir() + str(s.blue.file), lb.position.x, Set.ld_dir() + str(s.red.file), lr.position.x])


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
	if not life_pos.is_empty() and pace > 0.0:   # THINKLIFE1: the loop drew last
		return _spots() if _off_spot() else life_pos   # THINKLIFE3: mid-step, the plan starts from the spot _settle ends on
	if last_pic.is_empty() or pace <= 0.0:
		return {}
	return Lay.pos_in(last_pic.run, last_pic.k, last_pic.m)


## the count over the ring (beside the men, never on them): 1 .. n, a beat each
func count(n: int) -> void:
	life_stop()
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
	if on:
		life_stop()
	corner.visible = on
	if on:
		corner.modulate.a = 0.0
		corner.create_tween().tween_property(corner, "modulate:a", 1.0, 0.35)


# ---- THINKLIFE1: the think loop (Fight4Life plans, this draws each man on his own layer at the page's pace) ----
func _screen() -> Node:
	var n := get_parent()
	while n != null:
		if n.get("G") != null:
			return n
		n = n.get_parent()
	return null


func _game() -> Variant:
	var s := _screen()
	return s.get("G") if s != null else null


## after a scene, when the screen waits on the player (CONTINUE, a lead) and nothing else plays, the loop comes back (S596
## video critic: "once the exchange finishes, both boxers freeze 100% motionless for 3.5 seconds")
func _life_later() -> void:
	if pace <= 0.0 or not is_inside_tree():
		return
	var id := life_id
	for k in 12:
		await get_tree().create_timer(0.25 * pace).timeout
		if id != life_id or life_on or not is_inside_tree():
			return
		var s := _screen()
		if s != null and str(s.get("state")) in ["continue", "lead"] and s.get("G") is Dictionary and not bool((s.get("G") as Dictionary).get("over", false)):
			_life_start(C4.dist(s.get("G")))
			return


## EXCHFLOW2 (THINKLIFE5 critic, every round: "both men freeze before the exchange ... during IRON IS CHOOSING"; "Run the
## idle from the first frame after an exchange ends. No hold."): the loop starts on the frame after a scene's last picture,
## whatever the screen does next (the bot choosing, a note, the answer) - it runs until the next scene's first picture
func life_now() -> void:
	if pace <= 0.0 or not is_inside_tree() or corner.visible:
		return
	var s := _screen()
	if s == null or not (s.get("G") is Dictionary) or bool((s.get("G") as Dictionary).get("over", false)) or str(s.get("state")) == "end":
		return
	_life_start(clampi(dist, 1, 3))


func _life_start(d: int) -> void:
	life_stop()
	var data: Dictionary = LifeData.rows(Set.women)
	if pace <= 0.0 or data.is_empty() or not is_inside_tree():
		return
	var styles := ["out", "press"]
	var tired := ["", ""]   # THINKLIFE2: "hurt" (head low: he only breathes) | "tired" (stamina low: slow, the lead hand down)
	var G = _game()
	var Sv = _screen().get("S") if _screen() != null else null   # EXCHFLOW2: the bars as the screen shows them now, not the end of the exchange
	if G is Dictionary and G.has("f"):
		for i in 2:
			var f: Dictionary = G.f[i]
			styles[i] = str(f.get("style", styles[i]))
			var head: float = float((Sv[i] as Array)[0]) if Sv is Array and (Sv as Array).size() == 2 else float(f.get("head", 1.0))
			if bool(hurt_now[i]) or head < Life.HURT * maxf(1.0, float(f.get("headMax", 1.0))):
				tired[i] = "hurt"
			elif float(f.get("st", 1.0)) < Life.TIRED * maxf(1.0, float(f.get("stMax", 1.0))):
				tired[i] = "tired"
	var L := Life.new()
	L.setup(data, d, styles, tired, _life_rng.randi())
	if not L.ok():
		return
	life = L
	life_on = true
	_life_loop(life_id, d, data)


func _life_loop(id: int, d: int, data: Dictionary) -> void:
	var sp := Lay.spots(d)
	var shown := ["", ""]
	var t := 0.0
	var step := 1.0 / 30.0
	while id == life_id and is_inside_tree():
		life.fill(t)
		life_t = t
		var pos := {}
		for i in 2:
			pos[["blue", "red"][i]] = _life_draw(i, life.frame_at(i, t), sp, data, shown)
		life_pos = pos
		await get_tree().create_timer(step * pace).timeout
		t += step


## man i in picture f = [row, frame, dx] (Fight4Life); returns where he stands (m). shown: the last key a man drew
func _life_draw(i: int, f: Array, sp: Dictionary, data: Dictionary, shown: Array) -> float:
	var side: String = ["blue", "red"][i]
	var row: String = f[0]
	var r: Array = data[row]
	var spot: float = float(sp.get(side, r[1][0])) + float(f[2])   # THINKLIFE2: + where his steps put him
	var key := "%s_%d" % [row, int(f[1])]
	if key != shown[i]:
		shown[i] = key
		var tr: TextureRect = lb if i == 0 else lr
		tr.texture = load(LifeData.dir(Set.women) + key + ".webp")
		_kit(tr)
		tr.position = Vector2(960 - MEN / 2 - (spot - float(r[1][0])) * PXM, MEN_TOP)
		shadows.put("lb" if i == 0 else "lr", LifeData.dir(Set.women) + key + ".webp", tr.position, tr.size)
		tr.visible = true
		men.visible = false
		life_frames += 1
		life_rows[row] = 1
		life_lands += int(row.contains("_landed"))
		if trace != null:
			trace.append(["life", i, LifeData.dir(Set.women) + key + ".webp", tr.position.x])
	return spot + float(r[1][int(f[1])]) - float(r[1][0])


func _spots() -> Dictionary:
	var sp := Lay.spots(clampi(int(life.d), 1, 3)) if life != null else {}
	return {"blue": sp.get("blue", 0.0), "red": sp.get("red", 0.0)}


func _off_spot() -> bool:   # a man inside a step pair (a feint's lunge is not: it ends on the guard by itself)
	return life_on and life != null and (life.away(0, life_t) or life.away(1, life_t))


## THINKLIFE3 (the step's cut, THINKLIFE2 "a pair run draws both men on their spots - up to a 0.35 m jump"): a man caught in a
## step finishes it home (Fight4Life.settle_path) in SETTLE_S before the beat's first picture; the loop stops drawing first
func _settle() -> void:
	if pace <= 0.0 or not _off_spot():
		return
	life_id += 1
	var data: Dictionary = LifeData.rows(Set.women)
	var sp := Lay.spots(clampi(int(life.d), 1, 3))
	var paths := [life.settle_path(0, life_t), life.settle_path(1, life_t)]
	var n := maxi(1, maxi((paths[0] as Array).size(), (paths[1] as Array).size()))
	var dt := minf(0.12, SETTLE_S / n)   # the step takes' own 0.12 s a picture, faster only to stay inside SETTLE_S
	var shown := ["", ""]
	life_settles += 1
	for j in n:
		for i in 2:
			var p: Array = paths[i]
			if not p.is_empty():
				life_pos[["blue", "red"][i]] = _life_draw(i, p[mini(p.size() - 1, int(floor(float(j) * p.size() / n + 0.999)))], sp, data, shown)
		await _wait(dt * 1000.0)


## the loop stops the instant the ring plays anything: a hard cut (a cross-fade of two poses read as a double exposure to the
## S596 video critic); every wait move is short and starts and ends on the guard, so the cut is mostly guard to guard
func life_stop() -> void:
	life_id += 1
	if not life_on:
		return
	life_on = false
	life_stops += 1
	var sp := Lay.spots(clampi(int(life.d), 1, 3)) if life != null else {}
	life_off_m = 0.0   # THINKLIFE3: a man caught inside a step pair (a feint's own lunge ends on the guard and the plan carries it)
	for i in 2:
		var side: String = ["blue", "red"][i]
		if life_pos.has(side) and life != null and life.away(i, life_t):
			life_off_m = maxf(life_off_m, absf(float(life_pos[side]) - float(sp.get(side, life_pos[side]))))
