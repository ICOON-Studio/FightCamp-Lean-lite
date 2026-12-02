extends RefCounted
## GODOTFIGHT3 (S596): the fight screen's sound - each punch at the frame it lands (by kind and result), the steps, the clinch
## and its break, the knockdown fall, the bells, the crowd bed that roars on a crit / knockdown / knockout, the corner between
## rounds. Only through scripts/audio (Sfx + SoundBank): EAR RULE - only events the owner heard and kept have files; an id
## asked for with no kept file is counted in missing (the test wants 0) and never reaches a speaker.
## pace 0 (the tests): every sound is counted, none is played - nothing waits, no audio node is made.

const SoundBank := preload("res://scripts/audio/SoundBank.gd")
const Sfx := preload("res://scripts/audio/Sfx.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Beats := preload("res://scripts/ui/fight4/Fight4Beats.gd")

const BED := "crowd_arena_loop"
const POWER := [0.35, 0.35, 0.6, 0.85]   # by the punch's weight (light / medium / heavy); a crit plays at 1.0

var pace := 1.0
var enabled := true       # the test's control arm: the same bout with the sound off plays the same exchanges
var played := {}          # id -> times asked this bout
var missing: Array = []   # ids asked for that have no kept file
var total := 0
var _round := 0
var _rang_end := {}
var _bed := false


func reset_counts() -> void:
	played = {}
	missing = []
	total = 0


func play(id: String, opts: Dictionary = {}) -> void:
	if not enabled:
		return
	total += 1
	played[id] = int(played.get(id, 0)) + 1
	if SoundBank.files(id).is_empty():
		if not missing.has(id):
			missing.append(id)
		return
	if pace <= 0.0:
		return
	var o := opts.duplicate()
	if o.has("delay"):
		o.delay = float(o.delay) * pace
	Sfx.play(id, o)


## which punch sound: a miss / slip / roll / fall short whooshes, a block thuds on the gloves, a landed punch by zone and weight
static func punch_id(e: Dictionary, out: String) -> String:
	var c: Dictionary = D.CARDS.get(e.get("id", ""), {})
	if out == "ko":
		return "punch_big"
	if out in ["missed", "slipped", "rolled", "short"] or e.res in ["miss", "short", "slipped"]:
		return "punch_miss"
	if out == "blocked" or e.res == "blocked":
		return "punch_blocked"
	if e.res == "crit":
		return "punch_big"
	if str(c.get("zone", "head")) == "body":
		return "punch_body"
	return "punch_power_head" if int(c.get("w", 1)) >= 2 else "punch_jab_head"


func punch(e: Dictionary, out: String) -> void:
	var c: Dictionary = D.CARDS.get(e.get("id", ""), {})
	var pw: float = 1.0 if (e.res == "crit" or out == "ko") else POWER[clampi(int(c.get("w", 1)), 0, 3)]
	play(punch_id(e, out), {"power": pw})


## a sound for the ring's next contact frame (Fight4Ring.cues)
func punch_cb(e: Dictionary, out: String) -> Callable:
	return func() -> void: punch(e, out)


func step() -> void:
	play("footwork_canvas")


func clinch() -> void:
	play("clinch_grapple")
	play("clinch_break", {"delay": 0.7})


func knockdown(stays_down: bool) -> void:
	play("knockdown_fall", {"delay": 0.2})
	play("crowd_roar")
	if stays_down:
		play("crowd_roar", {"delay": 2.5})


func crit() -> void:
	play("crowd_roar")


func corner() -> void:
	play("corner_stool")
	play("corner_water_spray", {"delay": 0.9})
	play("corner_towel", {"delay": 1.8})


## the bout begins: the crowd bed and the first bell
func start() -> void:
	reset_counts()
	_round = 1
	_rang_end = {}
	if enabled:
		total += 1
		played[BED] = int(played.get(BED, 0)) + 1
		if SoundBank.files(BED).is_empty():
			missing.append(BED)
		elif pace > 0.0:
			Sfx.loop(BED)
			_bed = true
	play("bell_round_start")


## the bells from the log: END OF ROUND / the end ring the bell once a round; a new round's first line rings it in
func line(e: Dictionary) -> void:
	var r := int(e.get("r", 0))
	if Beats.has(e, "round") or Beats.has(e, "end"):
		if not _rang_end.has(r):
			_rang_end[r] = 1
			play("bell_round_end")
		return
	if r > _round:
		_round = r
		play("bell_round_start")


func end(G: Dictionary) -> void:
	if str(G.get("how", "")).to_lower().contains("knock") or str(G.get("how", "")).to_lower().contains("stop"):
		play("crowd_roar", {"delay": 0.4})
	if _bed:
		Sfx.stop_after(BED, 4.0)
		_bed = false


func stop() -> void:
	if _bed:
		Sfx.stop(BED, 0.3)
		_bed = false
