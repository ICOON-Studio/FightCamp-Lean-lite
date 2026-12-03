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
	if said_men:
		return
	if st == "lead" and int(scr.exchanges) != last_ex:
		last_ex = int(scr.exchanges)
		checks += 1
		bad += _numbers()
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
