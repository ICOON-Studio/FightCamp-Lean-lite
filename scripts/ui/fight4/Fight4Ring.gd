extends Control
## GODOTFIGHT1B (S596): the ring picture and the two men (fight4.html runFor / idle / slideM): the painted ring fills the top of
## the screen; the men are one picture of a run (its contact frame, assets/fight4/men) - you in blue on the left. Nothing is
## written on or near them.

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Pics := preload("res://scripts/ui/fight4/Fight4Pics.gd")

const FAM := {"stiff": "jab", "jab": "jab", "cross": "cross", "bjab": "body_jab", "hook": "lead_hook", "check": "lead_hook", "rhook": "rear_hook",
	"bhook": "body_hook", "upper": "rear_uppercut", "over": "overhand", "bcross": "body_cross"}
const ALT := {"slipped": "missed", "rolled": "missed", "short": "missed", "ko": "landed"}
const RANGE_M := {3: 0.0, 2: 0.355, 1: 0.55}
const MEN := 700.0          # the men's picture, square
const MEN_TOP := 6.0
const AXIS_PX := 243.88     # frames.json camera.axis_px[0], per render_px 768

var men: TextureRect
var shown := ""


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
	men = TextureRect.new()
	men.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	men.stretch_mode = TextureRect.STRETCH_SCALE
	men.flip_h = true   # the frames have blue on the right: flipped, you are on the left as in the mock-up
	men.size = Vector2(MEN, MEN)
	men.position = Vector2(960 - MEN / 2, MEN_TOP)
	men.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(men)


## the run's name for this colour, punch family, outcome and distance (fight4.html runFor), or ""
static func run_for(color: String, id: String, out: String, d: int) -> String:
	var fam: String = FAM.get(id, "jab")
	var tries: Array = []
	for o in [out, ALT.get(out, ""), "landed"]:
		if o == "":
			continue
		var n := "%s_%s_%s" % [color, fam, o]
		if out != "short" and d <= 2:
			tries.append("%s_r%d" % [n, d])
		tries.append(n)
	for n in tries:
		if Pics.RUNS.has(n):
			return n
	return ""


func show_run(run: String) -> void:
	if run == "" or not Pics.RUNS.has(run):
		return
	shown = run
	var tx: Texture2D = load(Pics.DIR + str(Pics.RUNS[run]))
	# slideM: a blue run is drawn from a camera on its own man; the picture slides so the men stand where the range says
	var dx := 0.0
	if run.begins_with("blue_"):
		var m := RegEx.new()
		m.compile("_r(\\d)$")
		var r := m.search(run)
		var rg: int = int(r.get_string(1)) if r else 3
		dx = RANGE_M.get(rg, 0.0) * AXIS_PX / 768.0 * MEN
	# a knockout / get-up run is a frame twice as wide (fight4.html "wide"): drawn twice as wide, centred
	var wide := RegEx.create_from_string("_ko(_r\\d)?$|_getup|_knockdown$").search(run) != null
	men.texture = tx
	men.size = Vector2(MEN * (2.0 if wide else 1.0), MEN)
	men.position = Vector2(960 - men.size.x / 2 + (0.0 if wide else dx), MEN_TOP)


func idle(d: int) -> void:
	var dd := clampi(d, 1, 3)
	for n in ["blue_guard_bob_r%d" % dd if dd <= 2 else "blue_guard_bob", "blue_guard_bob", "blue_guard"]:
		if Pics.RUNS.has(n):
			show_run(n)
			return


func punch(k: int, id: String, out: String, d: int) -> void:
	show_run(run_for("blue" if k == 0 else "red", id, out, mini(3, d)))
