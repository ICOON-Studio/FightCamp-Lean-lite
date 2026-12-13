extends Control
## FIGHT2PORT3B: the picture - scene.mjs's six calls (sync, strike, move, place, finished, wait) on OUR 3D CAGE (PC3D, its ground
## PC3DGround, its fence PC3DCage). The two men stand or lie where the rules say: range LONG / MID / CLOSE (the pair's rest distance),
## on the fence, on the ground in guard / side control / mount / back with the right man on top. The 3D decides nothing.
## FIGHT2PORT3C: and they PLAY each exchange. F2Show tells every event first (see); scripts/fight3d/md/F2Beats.gd turns it into
## beats, and strike / move / place / finished play them - punches and steps by the v2 player, kicks by MDTakes, the ground by
## PC3DGround - and return at the CONTACT, so the number, the bar and the sound land with the glove. SPEED is the 3D's too.
## Headless or instant: no 3D at all, every call returns at once. fast (the stills tool): no beats, only where they are.

const K := preload("res://scripts/ui/fight2/F2Kit.gd")
const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const CR := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const Sound := preload("res://scripts/ui/fight4/Fight4Sound.gd")
const Beats := preload("res://scripts/fight3d/md/F2Beats.gd")
const Play := preload("res://scripts/ui/fight2/F2Play.gd")
const FULL := Vector2(1920, 1080)   # F2LAYOUT2: the cage is the whole screen, behind everything (the lens keeps the men in the clear part: F2Play)
const STRIKE_MS := 260.0  # scene.mjs: a strike with no film waits this long
const STRIKE_SOUNDS := ["miss", "block", "big", "power", "jab", "body", "oooh"]   # the 3D players sound their own strikes, on the contact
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
var roof := 94.0             # where the HUD's panels over the men end
var instant := false
var fast := false          # tools: no waits, the 3D stays
var pc = null
var _host: Host = null
var _snd: RefCounted = null
var _dt := 0.0
var _st := Beats.fresh()    # where the told events have the men
var _now := {}              # the event being shown, and its beats
var _beats: Array = []
var _own: Array = []        # sounds the 3D makes itself during this event
var play = Play.new()       # the hands: the beats on the men (F2Play)
var _done := false          # the bout's last word has been shown: the end screen is up
var _land := -1.0           # the fall's sound, kept for the landing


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
	pc.build(_host)
	for c in [pc, pc.get_node("View"), pc.get_node("Tint")]:   # built as a band 640 high
		(c as Control).size = FULL
	play.ring = self
	play.pc = pc


func _exit_tree() -> void:
	Engine.time_scale = 1.0
	if _snd != null:
		_snd.stop()


func _process(delta: float) -> void:
	_dt = delta if _pace() else delta * maxf(0.5, speed)
	if pc != null and pc.ready3d():
		play.frame(delta)
	frame.emit()


## SPEED: while an exchange is shown the 3D's own clock runs at it; while he thinks the men wait at real time
func _pace() -> bool:
	var scr := get_parent()
	var on: bool = plays() and scr != null and scr.get("s") != null and scr.get("live") == false and not _done
	if pc != null:
		Engine.time_scale = speed if on else 1.0
	return on


func plays() -> bool:
	return pc != null and pc.ready3d() and not fast


# ---- the page's six calls ----------------------------------------------------------------------------------------------
func wait(ms: float) -> void:
	var left := ms / 1000.0
	while left > 0.0 and not instant and not fast:
		await frame
		left -= _dt


func sync(st: Dictionary) -> void:
	s = {"range": st.range, "ground": (st.ground as Dictionary).duplicate() if st.ground != null else null, "clinch": st.clinch}
	_st = Beats.fresh()
	_beats = []
	_own = []
	_done = false
	if pc != null and pc.ready3d():
		for i in 2:
			pc.stage.guard(i)   # a new bout: the man knocked out in the last one is on his feet
		pc.stage.v2.queue([], pc.t, pc.t + 2.0)   # the player always has a plan (a bout whose first card walks him to the fence had none)
	_show()


## the log is played out: the fence as the rules have it now (no event says a man has come off it)
func settle(f: Variant) -> void:
	if str(f) != str(fence):
		fence = f
		_show()


## F2Show tells every event before it shows it. The ones it has no call for (a hold, a counter, the bell, a stopped attempt) play here.
func see(e: Dictionary, near: Array) -> void:
	if pc == null or not pc.ready3d():
		return
	_now = e
	_beats = Beats.beat(e, near, _st)
	_st = Beats.after(_st, e)
	_own = []
	_land = -1.0
	if fast or _beats.is_empty():
		_own = ["fall", "oooh"] if e.t == "down" and not fast else []   # the fall was played on the punch, with its sound
		return
	var b: Dictionary = _beats[0]
	if e.t in ["hit", "stop", "hurt"] and str(b.kind) in ["punch", "kick"]:
		_own = STRIKE_SOUNDS
	match str(e.t):
		"hurt":
			await _exchange()
		"lock":
			_beats = []
			await play.hold(b, snap())
		"stop":
			if str(b.kind) == "ground" and bool(b.sub):
				_beats = []
				await play.hold(b, snap())
			elif not Beats.STRIKES.has(str(e.kind)):
				play.note(b)
		"bell":
			if str(b.kind) == "standup":
				s.ground = null
				await _up(b)
			else:
				for i in 2:
					pc.stage.guard(i)
		"play", "stumble":
			play.note(b)


func place(st: Dictionary) -> void:
	var was := s.duplicate(true)
	s.merge(st, true)
	if s.ground != null:
		s.ground = (s.ground as Dictionary).duplicate()
	var b: Dictionary = _beats[0] if plays() and not _beats.is_empty() else {}
	_beats = []
	match str(b.get("kind", "")):
		"takedown", "ground":
			await _down(b)
			return
		"standup":
			await _up(b)
			return
		"step", "clinch", "cage":
			pc.fire(b)
	_show()
	if pc != null and str(was) != str(s):
		await wait(700.0)   # the men walk / settle to the place the rules gave them


## the strike as the rules settled it, up to its contact
func strike(_w: String, _id: Variant, _out: String, _how: Variant = null) -> void:
	if plays() and not _beats.is_empty():
		await _exchange()
	else:
		await wait(STRIKE_MS)


func move(_w: String, kind: String) -> void:
	if plays() and kind in ["step_in", "back_off"]:
		if not _beats.is_empty():
			pc.fire(_beats[0])
		_beats = []
		_show()
		await wait(450.0)
		return
	await wait(STRIKE_MS)


## a knockdown has come to rest, or the winner has his moment
func finished() -> void:
	if plays() and _now.get("t") == "down":
		await play.fallen(0 if _now.w == "A" else 1)
	elif plays() and not _beats.is_empty() and str(_beats[0].kind) == "end":
		if str(_now.how) in ["ko", "body", "legs"]:
			await play.fallen(1 - int(_beats[0].k))
		if plays():
			await play.win(_beats[0])
	else:
		await wait(STRIKE_MS)
	_done = _now.get("t") == "over"


func _exchange() -> void:
	var b := _beats
	_beats = []
	await play.exchange(b)


## a takedown or a move on the ground; the fall sounds when they land
func _down(b: Dictionary) -> void:
	await play.down(b, snap(), func() -> void:
		if _land >= 0.0:
			_snd.play(str(SOUNDS.fall), {"power": _land})
		_land = -1.0)


## back to the feet, then the standing player walks them to the rules' range
func _up(b: Dictionary) -> void:
	_beats = []
	_host.busy = true   # PC3DGround lets them go when the stand-up is played, not on the first line that says "standing"
	await play.up(b, snap())
	_host.busy = false
	_show(true)
	await wait(300.0)


func sound(id: String, vol: float = 1.0) -> void:
	if _own.has(id):
		return
	if id == "fall" and plays() and not _beats.is_empty() and str(_beats[0].kind) == "takedown":
		_land = vol   # it sounds when they land
		return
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
	return Vector2(clampf(p.x, 500.0, 1420.0), clampf(p.y, 190.0, 760.0))


# ---- where the rules have them -----------------------------------------------------------------------------------------
## scene.mjs snap(), as PC3D's parts read it
func snap() -> Dictionary:
	var g = null
	if s.ground != null:
		g = {"pos": str(K.data().POS[s.ground.place]), "top": 0 if s.ground.top == "A" else 1}
	return {"range": str(K.data().RANGE[s.range]), "clinch": 1 if s.clinch != null else null, "kd": null, "ground": g, "over": null,
		"cage": {"on": 1 if fence.by == "A" else 0, "n": 1} if fence != null and g == null else null}


func _show(risen: bool = false) -> void:
	if pc == null or not pc.ready3d():
		return
	var n := snap()
	var gd = pc.ground
	if n.ground != null:
		if not gd.active or gd.pos != n.ground.pos or gd.top != n.ground.top:
			gd.fire({"kind": "ground", "card": "", "from": gd.pos if gd.active else "STANDING", "to": n.ground.pos, "ids": [], "k": n.ground.top, "line": -1}, n)
	else:
		var rest: float = CR.rest_for("CLOSE" if n.clinch != null else n.range)
		var up: bool = gd.active or risen
		pc.sync(n)
		if up:
			pc.cage.back = true   # on their feet again: they walk back to the middle
		if pc.stage.v2 != null and (up or not is_equal_approx(rest, CR.rest_m)):
			CR.rest_m = rest
			pc.stage.v2.queue([], pc.t, pc.t + 2.0)   # no beats: the pair only walks to the range
		return
	pc.sync(n)
