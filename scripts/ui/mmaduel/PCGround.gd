extends Control
## GROUNDART1B (S608): THE GROUND ON OUR MEN in the game, as the page v0.608.1 plays it (web/stage_mat.mjs GroundArt, ported line for
## line where it is logic). The frames (assets/ui/mmaduel/ground/, the page's img/ground/ with its frames.json) are our two rendered men
## on the ground, and the camera is inside them: a way down plays in the side view and turns to straight above in its last 1.1 s, a
## way up turns back; holds breathe (forth and back); moves on the ground play between holds. The floor under the men is the canvas
## picture drawn in each frame's own camera, cut at the arena picture's floor line, which slides up as the camera tips down. No cut, no
## fade. The mat from above (PCMat) and the stick men stay only as the fallback when a picture fails.
## Manifest: runs[name] = {from, to, flip, kind, blue: V, red: V}; V.fr = [[file, ms, x, y, w, h, a0..a5, k], ...] (a picture cropped
## out of the render_px square at x y w h, shown for ms; a* = the floor in that frame's camera, floor metres x z -> render px u v; k =
## the camera's progress from the side view (0) to straight above (1)); V.zones (holds) = each man's joints in render px.

const DIR := "res://assets/ui/mmaduel/ground/"
const RUN_DOWN := {"OPEN_GUARD": "td_open", "HALF_GUARD": "throw_half", "CLOSED_GUARD": "pull_closed"}
const RUN_UP := {"OPEN_GUARD": "up_open", "CLOSED_GUARD": "up_closed", "HALF_GUARD": "up_half", "SIDE_CONTROL": "up_side", "MOUNT": "up_mount", "BACK_CONTROL": "up_back"}
## the page's #ring box in frame px (PCArt: right edge x 1318, top 128, 640 px), the arena picture's floor line (frame px), its rise
const RX := 1318.0
const TOP := 128.0
const STAGE_TOP := 150.0
const PAINT_FLOOR := 522.0
const RISE := 900.0

var art = null                   # PCArt: the standing men's camera (hidden while the ground shows), the ring picture (slides up)
var M: Dictionary = {}
var ok := false
var pace := 1.0                  # 0 = headless: no waits, no pictures loaded (the frames shown are still recorded)
var cur: Dictionary = {}         # the hold shown: {pos, col}
var gen := 0
var last_s = null                # the last snapshot set_state saw (the page's StageArt.lastS)
var fr: Array = []               # the frame shown
var tex: Texture2D = null
var mat_tex: Texture2D = null
var bg_col := Color("#b4b2b4")
var floor_node: Control = null
var cache: Dictionary = {}
var shown: Array = []            # tests and stills: [file, k] of every frame shown, in order
var runs_played: Array = []      # tests: "run:col" of every run played


func setup(a, p: float) -> void:
	name = "Ground"
	art = a
	pace = p
	size = Vector2(1920, 640)
	clip_contents = true
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	visible = false
	floor_node = Control.new()
	floor_node.name = "Floor"
	floor_node.clip_contents = true
	floor_node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	floor_node.draw.connect(_draw_floor)
	add_child(floor_node)
	var men := Control.new()   # the men over the floor
	men.name = "Men"
	men.mouse_filter = Control.MOUSE_FILTER_IGNORE
	men.size = size
	men.draw.connect(_draw_men)
	add_child(men)
	_load()


func _load() -> void:
	var raw: String = FileAccess.get_file_as_string(DIR + "frames.json")
	var j = JSON.parse_string(raw) if raw != "" else null
	if typeof(j) != TYPE_DICTIONARY or not j.has("runs") or not j.has("mat"):
		push_warning("GROUNDART1B: no rendered ground, the mat from above stays")
		return
	M = j
	bg_col = Color(str(M.mat.get("bg", "#b4b2b4")))
	if pace > 0.0:
		mat_tex = _tex(str(M.mat.file))
		if mat_tex == null:
			return
	ok = true


func fail() -> void:
	ok = false
	off()


## what the stage plays when the fight goes from p to s (p = the last snapshot, null at the start): a run and the hold it lands in,
## a hold alone (no run for that change, or the fast speeds), a way up (the standing pictures then take over), or {}
func job_for(p, s: Dictionary, human: int) -> Dictionary:
	var g0 = p.ground if p != null else null
	var g1 = s.ground
	var fast: bool = art != null and float(art.speed) >= 8.0
	if g0 == null and g1 == null:
		return {}
	if g1 != null and g0 != null and g0.pos == g1.pos and int(g0.top) == int(g1.top):
		return {}
	if g0 == null:
		return {"run": "" if fast else str(RUN_DOWN.get(g1.pos, "")), "col": _col(int(g1.top), human), "hold": str(g1.pos), "hcol": _col(int(g1.top), human)}
	if g1 == null:
		return {"run": "" if fast else str(RUN_UP.get(g0.pos, "")), "col": _col(int(g0.top), human), "up": 1}
	var flip: bool = int(g0.top) != int(g1.top)
	var name_: String = run_between(str(g0.pos), str(g1.pos), flip)
	return {"run": "" if fast else name_, "col": _col(int(g0.top), human), "hold": str(g1.pos), "hcol": _col(int(g1.top), human)}


func run_between(from: String, to: String, flip: bool) -> String:
	for n in M.get("runs", {}):
		var r: Dictionary = M.runs[n]
		if str(r.from) == from and str(r.to) == to and bool(r.get("flip", false)) == flip:
			return n
	return ""


static func _col(seat: int, human: int) -> String:
	return "blue" if seat == human else "red"


func variant(n: String, col: String) -> Dictionary:
	var r: Dictionary = M.get("runs", {}).get(n, {})
	if r.is_empty():
		return {}
	return r.get(col, r.get("red" if col == "blue" else "blue", {}))


# ---- pictures
func _tex(file: String) -> Texture2D:
	if cache.has(file):
		var c = cache[file]
		if c is Texture2D:
			return c
		var t2 = ResourceLoader.load_threaded_get(DIR + file)
		cache[file] = t2
		return t2
	var t: Texture2D = load(DIR + file) if ResourceLoader.exists(DIR + file) else null
	if t == null:
		push_warning("GROUNDART1B: picture missing, the mat stands in: " + file)
	cache[file] = t
	return t


func warm(v: Dictionary) -> void:
	if pace <= 0.0:
		return
	for f in v.fr:
		var file: String = f[0]
		if not cache.has(file) and ResourceLoader.exists(DIR + file):
			if ResourceLoader.load_threaded_request(DIR + file) == OK:
				cache[file] = "pending"


## one frame: the picture, the floor under it in the same camera, the arena picture slid up as far as the floor line rose
func frame(f: Array) -> void:
	fr = f
	shown.append([str(f[0]), float(f[12])])
	if shown.size() > 4000:
		shown = shown.slice(2000)
	if pace > 0.0:
		tex = _tex(str(f[0]))
		if tex == null:
			fail()
			return
	var rise: float = float(f[12]) * RISE
	var clip_y: float = PAINT_FLOOR - rise          # frame px: the floor drawn below the arena picture's floor line
	floor_node.visible = float(f[12]) > 0.0         # the painted floor until the camera moves
	floor_node.position = Vector2(0, clip_y)
	floor_node.size = Vector2(1920, maxf(0.0, 640.0 - clip_y))
	if art != null:
		for nm in ["RingBg", "Shade"]:
			var n: Control = art.get_node_or_null(nm)
			if n != null:
				n.position.y = (-135.0 if nm == "RingBg" else 0.0) - rise
	floor_node.queue_redraw()
	get_node("Men").queue_redraw()


func _draw_floor() -> void:
	floor_node.draw_rect(Rect2(Vector2.ZERO, floor_node.size), bg_col)
	if fr.is_empty() or mat_tex == null:
		return
	var s: float = 640.0 / float(M.render_px)
	var m: Dictionary = M.mat
	var q: float = 1.0 / float(m.ppm)
	var a: Array = fr.slice(6, 12)
	var cx: float = m.cx
	var cy: float = m.cy
	# mat px (mx, my) -> floor metres ((mx - cx) q, (my - cy) q) -> render px (u, v) -> frame px (RX - s u, TOP + s v), mirrored as #ring
	var xa := Vector2(-s * a[0] * q, s * a[3] * q)
	var ya := Vector2(-s * a[1] * q, s * a[4] * q)
	var o := Vector2(RX - s * (a[2] - (a[0] * cx + a[1] * cy) * q), TOP + s * (a[5] - (a[3] * cx + a[4] * cy) * q) - floor_node.position.y)
	floor_node.draw_set_transform_matrix(Transform2D(xa, ya, o))
	floor_node.draw_texture(mat_tex, Vector2.ZERO)
	floor_node.draw_set_transform_matrix(Transform2D.IDENTITY)


func _draw_men() -> void:
	if fr.is_empty() or tex == null:
		return
	var men: Control = get_node("Men")
	var s: float = 640.0 / float(M.render_px)
	men.draw_set_transform(Vector2(RX - float(fr[2]) * s, TOP + float(fr[3]) * s), 0.0, Vector2(-s, s))
	men.draw_texture_rect(tex, Rect2(0, 0, float(fr[4]), float(fr[5])), false)
	men.draw_set_transform_matrix(Transform2D.IDENTITY)


func on() -> void:
	visible = true
	if art != null:
		art.cam().modulate.a = 0.0   # the page's hideStand: the standing men are not shown on the ground


func off() -> void:
	stop_loop()
	visible = false
	cur = {}
	fr = []
	if art != null:
		art.cam().modulate.a = 1.0
		for nm in ["RingBg", "Shade"]:
			var n: Control = art.get_node_or_null(nm)
			if n != null:
				n.position.y = -135.0 if nm == "RingBg" else 0.0


func stop_loop() -> void:
	gen += 1


## the frames keep the clock (the page's setTimeout chain): wait until the run's own time for the next frame; a frame whose time has
## already passed is skipped, so a slow frame never makes the run late
func _until(t_ms: float) -> void:
	while is_inside_tree() and Time.get_ticks_msec() < t_ms:
		await get_tree().process_frame


func _ms(f: Array) -> float:
	return float(f[1]) / maxf(0.25, float(art.speed) if art != null else 1.0) * pace


## a run, then the hold it lands in (a way up ends the ground: the standing pictures take over)
func play(job: Dictionary) -> void:
	if not ok:
		return
	stop_loop()
	var v: Dictionary = variant(str(job.get("run", "")), str(job.col)) if str(job.get("run", "")) != "" else {}
	if not v.is_empty():
		warm(v)
		on()
		cur = {}
		runs_played.append(str(job.run) + ":" + str(job.col))
		var g: int = gen
		var t: float = Time.get_ticks_msec()
		var last: int = v.fr.size() - 1
		for i in v.fr.size():
			var f: Array = v.fr[i]
			var end: float = t + _ms(f)
			if pace > 0.0 and i < last and Time.get_ticks_msec() >= end:
				t = end   # behind the clock: this frame's time is over, on to the next
				continue
			frame(f)
			if not ok:
				return
			if pace > 0.0 and is_inside_tree():
				await _until(end)
			t = end
			if g != gen:
				return
	if job.has("up"):
		off()
		return
	hold(str(job.hold), str(job.hcol))


## the hold: both men breathing (its frames forth and back), until the next job
func hold(pos: String, col: String) -> void:
	var v: Dictionary = variant("hold_" + pos, col)
	if v.is_empty():
		return
	stop_loop()
	on()
	cur = {"pos": pos, "col": col}
	var g: int = gen
	var n: int = v.fr.size()
	var seq: Array = range(n)
	if n > 2:
		for i in n - 2:
			seq.append(n - 2 - i)
	warm(v)
	frame(v.fr[0])
	if pace <= 0.0 or not is_inside_tree():
		return
	var i := 0
	var t: float = Time.get_ticks_msec()
	while g == gen and ok and is_inside_tree():
		var f: Array = v.fr[seq[i]]
		frame(f)
		i = (i + 1) % seq.size()
		t = maxf(t + _ms(f), Time.get_ticks_msec() - 250.0)
		await _until(t)


## a hold's click zones in stage px (the stage sits at frame y 150): {blue, red} joints with the mat's names (h n p hl hr kl kr fl fr kf)
func zones_for(pos: String, col: String) -> Dictionary:
	var v: Dictionary = variant("hold_" + pos, col) if ok else {}
	if v.is_empty() or not v.has("zones"):
		return {}
	var kk: float = 640.0 / float(M.render_px)
	var out: Dictionary = {}
	for c in ["blue", "red"]:
		var z: Dictionary = v.zones[c]
		var o: Dictionary = {}
		for k in z:
			o[k] = Vector2(RX - float(z[k][0]) * kk, TOP - STAGE_TOP + float(z[k][1]) * kk)
		o.kf = o.kl
		out[c] = o
	return out
