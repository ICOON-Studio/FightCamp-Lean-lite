extends SceneTree
## GODOTFIGHT4 (S596) feedback-loop trial: career-mapped boxers bot v bot (house bot level 1 both corners), 10 bouts at
## equal stats and 10 at a 20-point gap (the stronger man in each corner half the time). Two styles differ in every bout
## (never identical fighters). Prints TRIAL lines: wins each way, how the bouts ended.
##   Godot --headless --audio-driver Dummy --path . --script res://tools/fight4_career_trial.gd

const F4C := preload("res://scripts/rules/fight4/F4Career.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Bot := preload("res://scripts/rules/fight4/F4Bot.gd")
const STY := [["Out-boxer", "Pressure fighter"], ["Pressure fighter", "Counter-puncher"], ["Counter-puncher", "Out-boxer"]]


static func stats(v: float) -> Dictionary:
	return {"power": v, "speed": v, "technique": v, "defense": v, "conditioning": v, "fight_iq": v, "chin": v}


func _run_set(label: String, gap: float, n: int = 10) -> void:
	var w := [0, 0, 0]   # stronger (or side 0 at equal) / weaker / draw
	var how := {}
	var t0 := Time.get_ticks_msec()
	for i in n:
		var strong_side: int = i % 2 if gap > 0.0 else 0
		var s: Array = STY[i % 3]
		var va := 60.0 + (gap / 2.0 if strong_side == 0 else -gap / 2.0)
		var vb := 60.0 + (gap / 2.0 if strong_side == 1 else -gap / 2.0)
		var G := F4C.new_bout(F4C.fighter_of(stats(va), "A", 0, s[0]), F4C.fighter_of(stats(vb), "B", 1, s[1]), 3, 5000 + i * 131 + int(gap))
		F4C.auto_bout(G, [Bot.new(1), Bot.new(1)], D.rng_of(i * 17 + 3))
		var res := F4C.rounds_of(G.log, 3, int(G.winner), str(G.how))
		var win_side: int = 0 if res.outcome == "win" else (1 if res.outcome == "loss" else -1)
		if win_side < 0:
			w[2] += 1
		elif win_side == strong_side:
			w[0] += 1
		else:
			w[1] += 1
		var k := str(res.stopped) if res.stopped != "" else "points"
		how[k] = int(how.get(k, 0)) + 1
	print("TRIAL %s (n=%d): %s %d - %s %d - draws %d; ended %s (%d ms)" % [label, n, "stronger" if gap > 0 else "side A", w[0], "weaker" if gap > 0 else "side B", w[1], w[2], JSON.stringify(how), Time.get_ticks_msec() - t0])


func _initialize() -> void:
	var n := 10
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("n="):
			n = int(str(a).substr(2))
	_run_set("equal 60 v 60", 0.0, n)
	_run_set("gap 70 v 50", 20.0, n)
	if n > 10:
		_run_set("gap 80 v 40", 40.0, n)
	quit(0)
