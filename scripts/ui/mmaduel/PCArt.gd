extends Control
## MMAPORT4 (S607): THE RENDERED MEN on the Puncher's Chance stage, as the page shows them (web/stage_art.mjs, MMAART1): our own
## rendered boxers (assets/fight4/men, the old fight page's img/anim + img/layers) played by the .exe's own ring player (Fight4Ring:
## flipbooks, the one-man layer answers, the walk home, the think loop), in front of our ring picture (ring_bg_c) placed as the page's
## #ringbg. Each card the log resolves plays its clip (scene_for = stage_art.mjs sceneFor, the clip table = clips.mjs CLIPS via
## PCText4); the screen goes on at the clip's contact frame. Standing / clinch / knockdown only: the ground is the mat from above
## (PCMat). GROUNDART1B: the ground is our men too (PCGround, the page's GroundArt), PCMat only its fallback. The ring is scaled 640 / 700 and placed so a picture lands where the page's 640 px #ring box puts it (RX 1318, top 128).
## Nothing is written on or near the men.

const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const T4 := preload("res://scripts/ui/mmaduel/PCText4.gd")
const Ground := preload("res://scripts/ui/mmaduel/PCGround.gd")
const CLEAN := preload("res://scripts/ui/mmaduel/PCClean.gd")   # HUDCLEAN1
const RX := 1318.0                 # the page's ring box: its right edge (frame x), top 128, 640 px for 480 picture units
const TOP := 128.0
const PX := 640.0 / 480.0
const ALT := {"slipped": "missed", "rolled": "missed", "short": "missed", "ko": "landed", "checked": "blocked"}

var ring = null
var ground = null                # PCGround: our men on the ground, the camera inside their frames
var on := true
var want: Dictionary = {}
var kd_run := ""
var clinch_run := ""
var d := 2
var speed := 1.0
var queue: Array = []
var running := false
var job_no := 0
var contact_no := 0
var played: Array = []           # tests: every job asked for, in order


func build(pace: float) -> void:
	name = "Art"
	size = Vector2(1920, 640)
	Set.mma = preload("res://scripts/rules/FightKit.gd").pick({"game": "punchers_chance"}) == "mma"   # MMAGEAR1: the men in the MMA kit
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	var tex: Texture2D = load("res://assets/ui/mmaduel/arena/ring_bg_c.webp")
	var bg := TextureRect.new()
	bg.name = "RingBg"
	bg.texture = tex
	bg.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	bg.stretch_mode = TextureRect.STRETCH_SCALE
	bg.size = Vector2(1920, 1920.0 * tex.get_size().y / tex.get_size().x)
	bg.position = Vector2(0, -75)   # HUDCLEAN1: 60 px lower (was -135)
	bg.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(bg)
	var g := Gradient.new()   # #ringbg::after
	g.offsets = PackedFloat32Array([0.0, 150.0 / 640.0, 260.0 / 640.0, 560.0 / 640.0, 1.0])
	g.colors = PackedColorArray([Color(0.02, 0.03, 0.05, 0.78), Color(0.02, 0.03, 0.05, 0.3), Color(0.02, 0.03, 0.05, 0), Color(0.02, 0.03, 0.05, 0), Color(0.02, 0.03, 0.05, 0.85)])
	var gt := GradientTexture2D.new()
	gt.gradient = g
	gt.fill_from = Vector2(0, 0)
	gt.fill_to = Vector2(0, 1)
	gt.width = 4
	gt.height = 128
	var sh := TextureRect.new()
	sh.name = "Shade"
	sh.texture = gt
	sh.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	sh.stretch_mode = TextureRect.STRETCH_SCALE
	sh.size = Vector2(1920, 640)
	sh.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(sh)
	var cam := Control.new()   # the side view's camera: it tilts away when the fight goes to the ground
	cam.name = "Cam"
	cam.size = Vector2(1920, 640)
	cam.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(cam)
	ring = Ring.new()
	cam.add_child(ring)
	ring.build(700)
	ring.clip_contents = false
	for i in 2:   # its own ring picture and shade: ours stand behind (the page's #ringbg)
		ring.get_child(i).visible = false
	var s: float = 640.0 / Ring.MEN
	ring.scale = Vector2(s, s)
	ring.position = Vector2(RX - 640.0 - (960.0 - Ring.MEN / 2.0) * s, TOP - Ring.MEN_TOP * s)
	ring.pace = pace
	ground = Ground.new()
	add_child(ground)
	ground.setup(self, pace)
	for n in [cam, ground]:   # HUDCLEAN1 (owner: "why the ropes are so high"): the men 10% bigger about their feet (PCClean)
		CLEAN.scale_men(n)


func cam() -> Control:
	return get_node("Cam")


static func col_of(p: int, human: int) -> String:
	return "blue" if p == human else "red"


static func has_run(n: String) -> bool:
	return n != "" and Set.runs().has(n)


## the frame px where a hit lands on the rendered man (stage.mjs contact): his head / body / legs in the guard picture of this range
## or the clinch (clips.mjs FIG); {} when he is not drawn standing
static func contact_at(s: Dictionary, human: int, victim: int, zone: String) -> Vector2:
	var b: Array = T4.FIG[_fig_key(s)]["blue" if victim == human else "red"]
	var h: float = b[3] - b[1]
	var x: float = RX - (b[4] if zone == "HEAD" else (b[0] + b[2]) / 2.0) * PX
	var y: float = TOP + (b[1] + (0.1 if zone == "HEAD" else (0.7 if zone == "LEGS" else 0.36)) * h) * PX
	return CLEAN.to_frame(Vector2(x, y))


static func _fig_key(s: Dictionary) -> String:
	return "clinch" if s.clinch else str(T4.RANGE_D.get(s.range, 2))


## a standing man's box in frame px [x0, y0, x1, y1] (the click zones, the finish's grey)
static func man_box(s: Dictionary, human: int, seat: int) -> Rect2:
	var b: Array = T4.FIG[_fig_key(s)]["blue" if seat == human else "red"]
	var a: Vector2 = CLEAN.to_frame(Vector2(RX - b[2] * PX, TOP + b[1] * PX))
	return Rect2(a, Vector2((b[2] - b[0]) * PX, (b[3] - b[1]) * PX) * CLEAN.SK)


# ---- the waiting picture
func set_state(s: Dictionary, human: int) -> void:
	var w: Dictionary = {"ground": 1} if s.ground != null else ({"kd": 1, "down": col_of(s.kd.down, human)} if s.kd != null else ({"clinch": 1} if s.clinch else {"d": int(T4.RANGE_D.get(s.range, 2))}))
	# GROUNDART1B: going down, moving on the ground, standing up - the run plays in the clip queue (after the clip before it)
	var gj: Dictionary = ground.job_for(ground.last_s, s, human) if ground != null and ground.ok else {}
	if ground != null:
		ground.last_s = s
	if not gj.is_empty():
		want = w
		kd_run = ""
		clinch_run = ""
		enqueue({"ground": gj})
		return
	if w == want:
		return
	var prev: Dictionary = want
	want = w
	if prev.has("kd") and not w.has("kd") and not w.has("ground") and kd_run != "":
		var g: String = getup_of(kd_run)
		kd_run = ""
		if g != "":
			enqueue({"list": [{"r": g, "up": 1}]})
			return
	if not w.has("kd"):
		kd_run = ""
	if not w.has("clinch"):
		clinch_run = ""
	idle()


func idle() -> void:
	if running or not queue.is_empty() or want.is_empty() or want.has("ground"):
		return
	if want.has("kd"):
		var att: String = "red" if str(want.down) == "blue" else "blue"
		var r: String = kd_run if kd_run != "" else _first([att + "_cross_ko", att + "_jab_ko", att + "_lead_hook_ko"])   # no one-man knockdown run exists: the two-man KO run's last frame shows him down
		_hold(r)
	elif want.has("clinch"):
		_hold(clinch_run if clinch_run != "" else "blue_clinch")
	else:
		d = int(want.d)
		ring.idle(d)


## the last frame of a run, held (the clinch, a man down)
func _hold(r: String) -> void:
	if not has_run(r) or ring.pace <= 0.0:
		return
	ring.life_stop()
	var n: int = Set.frames(r).size()
	ring.show_frame(r, n - 1, ring.slide_m(r, 1.0) + _kd_shift(r))


func _kd_shift(r: String) -> float:
	var ks: Dictionary = T4.KD_SHIFT
	return float(ks[r].get(str(d), 0.0)) if ks.has(r) else 0.0


func getup_of(ko: String) -> String:
	var re := RegEx.create_from_string("^(blue|red)_(.+)_ko(_r\\d)?$")
	var m := re.search(ko)
	if m == null:
		return ""
	var gc: String = "blue" if m.get_string(1) == "red" else "red"
	var rg: String = m.get_string(3)
	for x in ([gc + "_getup" + rg] if rg != "" else [gc + "_getup_" + m.get_string(2)]) + [gc + "_getup"]:
		if has_run(x):
			return x
	return ""


# ---- clips: one after the other; job_no counts them, contact_no is the last one whose contact frame has shown
func enqueue(job: Dictionary) -> int:
	job_no += 1
	job.no = job_no
	queue.append(job)
	played.append(job)
	if not running:
		_runner()
	return job_no


func _runner() -> void:
	running = true
	while not queue.is_empty():
		var job: Dictionary = queue.pop_front()
		await _play(job)
		contact_no = maxi(contact_no, int(job.no))
	running = false
	idle()


func _play(job: Dictionary) -> void:
	var no: int = job.no
	var cue := func(): contact_no = maxi(contact_no, no)
	ring.pace = (1.0 / maxf(0.25, speed)) if ring.pace > 0.0 else 0.0
	if job.has("ground"):
		cue.call()
		await ground.play(job.ground)
		return
	if job.has("answer"):
		var P: Dictionary = Lay.answer_plan(job.answer.att, job.answer.def, int(job.answer.d), {})
		if not P.has("miss"):
			ring.cues.append(cue)
			await ring.play_plan(P, str(job.answer.att.side), false)
			return
	var list: Array = []
	for x in job.get("list", []):
		if has_run(str(x.get("r", ""))):
			list.append(x)
	if list.is_empty():
		return
	for x in list:
		var r: String = x.r
		if r.ends_with("_clinch"):
			clinch_run = r
		if RegEx.create_from_string("_ko(_r\\d)?$|_knockdown$").search(r) != null:
			kd_run = r
	ring.cues.append(cue)
	await ring.play_scene(list)
	if want.has("kd") or want.has("clinch"):
		idle()


## the men back in their guard (no clip queued or playing)
func quiet() -> bool:
	return not running and queue.is_empty()


# ---- the log -> a clip (stage_art.mjs sceneFor): at the SLOT event i, read on to the next card and pick the run its outcome shows
static func run_for(color: String, base: String, out: String, dd: int) -> String:
	var tries: Array = []
	for o in [out, ALT.get(out, ""), "landed"]:
		if o == "":
			continue
		var n: String = color + "_" + base + "_" + o
		if out != "short" and dd <= 2:
			tries.append(n + "_r" + str(dd))
		tries.append(n)
	for n in tries:
		if has_run(n):
			return n
	return ""


static func ko_runs(color: String, base: String, dd: int) -> Array:
	var ko: String = run_for(color, base, "ko", dd)
	var m := RegEx.create_from_string("_ko(_r\\d)?$").search(ko)
	if m == null:
		return []
	var ld: String = color + "_" + base + "_landed" + m.get_string(1)
	var out: Array = []
	if has_run(ld) and int(Set.runs()[ld][1]) > 0:
		out.append({"r": ld, "to": int(Set.runs()[ld][1])})
	out.append({"r": ko})
	return out


## a family the game has no rendered men for (the teep: the page's img/anim has it, the game's assets/fight4 does not, and MMAPORT4
## addendum 2 imports no frames) plays no clip: the men keep their guard loop, the show still fires
static func fam_of(card: String, zone) -> String:
	var e: Dictionary = T4.CLIPS.get(card, {})
	if not e.has("strike"):
		return ""
	var fam: String = str(e.strike) if typeof(e.strike) == TYPE_STRING else str(e.strike.get(str(zone), e.strike.get("HEAD", "")))
	return fam if has_run("blue_" + fam + "_landed") else ""


static func answer_kind(card, zone) -> String:
	var e: Dictionary = T4.CLIPS.get(str(card), {})
	if not e.has("answer"):
		return ""
	if e.answer == "zone":
		return "blocklow" if str(zone) == "BODY" else ("check" if str(zone) == "LEGS" else "blockhigh")
	return str(e.answer)


static func _first(names: Array) -> String:
	for n in names:
		if has_run(n):
			return n
	return ""


static func scene_for(log: Array, snaps: Array, i: int, human: int) -> Dictionary:
	if i >= log.size():
		return {}
	var ev: Dictionary = log[i]
	if ev.t == "CONTROL_OK":
		var c: Dictionary = T4.CLIPS.get(str(ev.get("card", "")), {})
		return {"list": [{"r": col_of(ev.p, human) + "_clinch"}]} if c.get("run", "") == "clinch" else {}
	if ev.t != "SLOT":
		return {}
	var e: Dictionary = T4.CLIPS.get(str(ev.card), {})
	var s: Dictionary = snaps[i]
	if e.is_empty() or s.ground != null or e.has("hold") or e.has("ground"):
		return {}
	var att: int = ev.p
	var color: String = col_of(att, human)
	var other: String = "red" if color == "blue" else "blue"
	var dd: int = int(T4.RANGE_D.get(s.range, 2))
	var j: int = i + 1
	var react = null
	var res = null
	var dmg = null
	var miss := false
	var kd := false
	var fizz := false
	while j < log.size():
		var x: Dictionary = log[j]
		if x.t in ["SLOT", "END", "START"]:
			break
		if x.t == "REACT" and x.p != att:
			react = x.card
		elif x.t == "CONTEST":
			res = x.res
		elif x.t == "DMG" and x.p == att and dmg == null:
			dmg = x.d
		elif x.t == "MISS" and x.p == att:
			miss = true
		elif x.t == "KNOCKDOWN":
			kd = x.p == att
		elif x.t == "FIZZLE":
			fizz = true
		j += 1
	if fizz:
		return {}
	var run: String = str(e.get("run", ""))
	var d2: int = int(T4.RANGE_D.get(snaps[j].range, dd)) if j < log.size() and j < snaps.size() else (maxi(1, dd - 1) if run == "step_in" else (mini(3, dd + 1) if run == "back_off" else dd))
	if run != "":
		if run == "clinch":
			return {}
		if run == "step_in" or run == "back_off":
			return {"list": [{"r": _first([color + "_" + run + "_r" + str(d2), color + "_" + run])}]}
		return {"list": [{"r": _first([color + "_" + run + ("_r" + str(dd) if dd <= 2 else ""), color + "_" + run])}]}
	var fam: String = fam_of(str(ev.card), ev.get("zone"))
	if fam == "":
		return {}
	var ak: String = answer_kind(react, ev.get("zone")) if react != null else ""
	var hook: bool = fam.contains("hook") or fam.contains("overhand")
	var out := "landed"
	if miss:
		out = ("rolled" if hook else "slipped") if ak == "slip" else "missed"
	elif res == "FULL":
		out = ("rolled" if hook else "slipped") if ak == "slip" else ("blocked" if ak != "" else "missed")
	elif dmg != null and int(dmg) == 0:
		out = "blocked"
	if kd:
		var ko: Array = ko_runs(color, fam, dd)
		if not ko.is_empty():
			return {"list": ko, "kd": 1}
		return {"list": [{"r": _first([color + "_cross_ko", color + "_jab_ko"]), "kd": 1}], "kd": 1}   # no one-man knockdown run: the cross KO stands in
	var job: Dictionary = {"list": [{"r": run_for(color, fam, out, dd)}]}
	if (out == "blocked" and (ak == "blockhigh" or ak == "blocklow")) or out == "slipped" or out == "rolled":
		job.answer = {"att": {"side": color, "run": run_for(color, fam, "landed", dd)}, "def": {"side": other, "ans": ak if out == "blocked" else ("roll" if out == "rolled" else "slip")}, "d": dd}
	return job
