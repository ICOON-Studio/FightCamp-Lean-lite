extends Control
## FIGHT2PORT3B: the picture - scene.mjs's six calls (sync, strike, move, place, finished, wait) on OUR 3D CAGE (PC3D, its ground
## PC3DGround, its fence PC3DCage). The two men stand or lie where the rules say: range LONG / MID / CLOSE (the pair's rest distance),
## on the fence, on the ground in guard / side control / mount / back with the right man on top. The 3D decides nothing.
## NOT here (FIGHT2PORT3C): the men PLAYING each exchange - strike() and move() only wait the page's time.
## Headless or instant: no 3D at all, every call returns at once.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const Sound := preload("res://scripts/ui/fight4/Fight4Sound.gd")
const BAND_Y := 12.0      # the 3D band (1920 x 640) under the HUD's top plates, down to the tiles' row at 652
const LOW_FOV := 1.1        # on the ground the lens takes in a little more, so both men fit under the middle panel
const LOW_ROOM := 14.0     # px kept between that panel and the highest head
const STRIKE_MS := 260.0  # scene.mjs: a strike with no film waits this long
## the page's sound names -> the game's kept sounds (SoundBank)
const SOUNDS := {"bellStart": "bell_round_start", "bellEnd": "bell_round_end", "block": "punch_blocked", "big": "punch_big",
	"power": "punch_power_head", "jab": "punch_jab_head", "body": "punch_body", "miss": "punch_miss", "fall": "knockdown_fall",
	"oooh": "crowd_roar", "cheer": "crowd_roar"}

signal frame


## what PC3D and its parts read off the old fight's screen: the fields with nothing behind them
class Host extends Control:
	var instant := false
	var human := 0
	var busy := false
	var arena = null
	var stage := Seat.new()
	var art := Control.new()
	var st = null
	var snaps = null
	var C = null
	var speed := 1.0

	func setting(_key: String, default: Variant) -> Variant:
		return default


class Seat extends Control:
	var armed := false      # the men are not click targets here: the cards are
	var enabled := {}


var s := {"range": "mid", "ground": null, "clinch": null}   # what the picture shows (the log's state, as scene.s)
var fence = null
var speed := 1.0
var clear_y := 150.0        # where the HUD's middle panel ends
var instant := false
var fast := false          # tools: no waits, the 3D stays
var pc = null
var _host: Host = null
var _snd: RefCounted = null
var _dt := 0.0


func build() -> void:
	name = "Ring"
	size = Vector2(1920, 1080)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	process_priority = 11   # after PC3D has placed its lens
	_snd = Sound.new()
	_snd.pace = 0.0 if instant or DisplayServer.get_name() == "headless" else 1.0
	K.box(self, Rect2(0, 0, 1920, 1080), K.GROUND)


func wants_3d() -> bool:
	return not instant and DisplayServer.get_name() != "headless"


## the cage is built once, when the first bout starts
func open() -> void:
	if pc != null or not wants_3d():
		return
	_host = Host.new()
	_host.name = "Host"
	_host.visible = false
	_host.add_child(_host.stage)
	_host.add_child(_host.art)
	add_child(_host)
	pc = PC3D.new()
	add_child(pc)
	pc.position.y = BAND_Y
	pc.build(_host)


func _exit_tree() -> void:
	if _snd != null:
		_snd.stop()


func _process(delta: float) -> void:
	_dt = delta
	_lens(delta)
	frame.emit()


## the men on the ground lie UNDER the middle panel (its Lock rows reach down to y 282): his ground camera, a little wider and
## looking a little higher, so no head is behind the words. Standing: PC3D's lens as it is.
func _lens(delta: float) -> void:
	if pc == null or not pc.ready3d() or pc.stage.camera == null:
		return
	var cam: Camera3D = pc.stage.camera
	if not pc.ground.active:
		cam.v_offset = 0.0
		return
	cam.fov *= LOW_FOV
	var top := INF
	var ppm := 1.0
	for i in 2:
		var m: Dictionary = pc.man(i)
		ppm = maxf(ppm, float(m.ppm))
		top = minf(top, minf((m.head as Vector2).y - 0.2 * float(m.ppm), (m.chest as Vector2).y))
	var short := clear_y + LOW_ROOM - (top + BAND_Y)
	var want := clampf(cam.v_offset + short / maxf(ppm, 100.0), 0.0, 0.5)
	cam.v_offset = lerpf(cam.v_offset, want, 1.0 - exp(-delta / 0.25))


# ---- the page's six calls ----------------------------------------------------------------------------------------------
func wait(ms: float) -> void:
	var left := ms / 1000.0
	while left > 0.0 and not instant and not fast:
		await frame
		left -= _dt * maxf(0.5, speed)


func sync(st: Dictionary) -> void:
	s = {"range": st.range, "ground": (st.ground as Dictionary).duplicate() if st.ground != null else null, "clinch": st.clinch}
	_show()


## the log is played out: the fence as the rules have it now (no event says a man has come off it)
func settle(f: Variant) -> void:
	if str(f) != str(fence):
		fence = f
		_show()


func place(st: Dictionary) -> void:
	var was := s.duplicate(true)
	s.merge(st, true)
	if s.ground != null:
		s.ground = (s.ground as Dictionary).duplicate()
	_show()
	if pc != null and str(was) != str(s):
		await wait(700.0)   # the men walk / settle to the place the rules gave them


## FIGHT2PORT3C plays the exchange here; until then the hit's number, bar, sound and stamp still show on the page's time
func strike(_w: String, _id: Variant, _out: String, _how: Variant = null) -> void:
	await wait(STRIKE_MS)


func move(_w: String, _kind: String) -> void:
	await wait(STRIKE_MS)


func finished() -> void:
	await wait(STRIKE_MS)


func sound(id: String, vol: float = 1.0) -> void:
	_snd.play(str(SOUNDS.get(id, id)), {"power": vol})


func bed(on: bool) -> void:
	if on:
		_snd.start()
	else:
		_snd.stop()


## where a hit lands on the 3D man (his face, ribs, thigh) on the screen; null with no 3D
func spot(w: String, zone: String) -> Variant:
	if pc == null or not pc.ready3d():
		return null
	var p: Vector2 = pc.contact_pt(0 if w == "A" else 1, zone.to_upper())
	return Vector2(clampf(p.x, 480.0, 1300.0), clampf(p.y + BAND_Y, 200.0, 600.0))


# ---- where the rules have them -----------------------------------------------------------------------------------------
## scene.mjs snap(), as PC3D's parts read it
func snap() -> Dictionary:
	var g = null
	if s.ground != null:
		g = {"pos": str(K.data().POS[s.ground.place]), "top": 0 if s.ground.top == "A" else 1}
	return {"range": str(K.data().RANGE[s.range]), "clinch": 1 if s.clinch != null else null, "kd": null, "ground": g, "over": null,
		"cage": {"on": 1 if fence.by == "A" else 0, "n": 1} if fence != null and g == null else null}


func _show() -> void:
	if pc == null or not pc.ready3d():
		return
	var n := snap()
	var gd = pc.ground
	if n.ground != null:
		if not gd.active or gd.pos != n.ground.pos or gd.top != n.ground.top:
			gd.fire({"kind": "ground", "card": "", "from": gd.pos if gd.active else "STANDING", "to": n.ground.pos, "ids": [], "k": n.ground.top, "line": -1}, n)
	else:
		var rest: float = CR.rest_for("CLOSE" if n.clinch != null else n.range)
		var up: bool = gd.active
		pc.sync(n)
		if up:
			pc.cage.back = true   # on their feet again: they walk back to the middle
		if pc.stage.v2 != null and (up or not is_equal_approx(rest, CR.rest_m)):
			CR.rest_m = rest
			pc.stage.v2.queue([], pc.t, pc.t + 2.0)   # no beats: the pair only walks to the range
		return
	pc.sync(n)
