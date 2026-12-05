extends SceneTree
## S600 (owner on the lead ribbon's hover, which only said "Your lead": "the tooltip describes what it is but not how it is
## earned and what it does"): Fight4Watch.lead_help says what the lead DOES first, then how it is kept and how it changes
## hands - for his own lead, the other man's lead, a watched bout and a kickboxing bout (the Teep line).
## Prints FIGHT4_LEAD_HELP failures=N.   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_lead_help_test.gd

const W := preload("res://scripts/ui/fight4/Fight4Watch.gd")

var failures := 0


func _check(ok: bool, msg: String) -> void:
	if not ok:
		failures += 1
		print("FAIL ", msg)
	else:
		print("ok ", msg)


func _has(t: String, parts: Array) -> bool:
	var at := 0
	for p in parts:   # in this order: what it does, then keep, then lose / take
		at = t.find(str(p), at)
		if at < 0:
			return false
	return true


func _initialize() -> void:
	var G := {"f": [{"n": "You"}, {"n": "Iron"}]}
	var was := W.on
	W.on = false
	var mine := W.lead_help(G, 0)
	_check(_has(mine, ["# YOUR LEAD", "You attack", "he can only answer", "Keep it:", "clean punch", "Lose it:", "crit or a knockdown"]), "your lead: does, keep, lose, crit / knockdown")
	var his := W.lead_help(G, 1)
	_check(_has(his, ["# IRON LEADS", "Iron attacks", "you can only answer", "He keeps it:", "Take it:", "stop every punch", "crit or a knockdown"]), "his lead: does, he keeps, how you take it")
	_check(not mine.contains("Teep") and not his.contains("Teep"), "a boxing bout never names the Teep")
	var K := {"f": [{"n": "You", "legsMax": 60}, {"n": "Iron", "legsMax": 60}]}
	_check(W.lead_help(K, 0).contains("a landed Teep hands it over"), "a kickboxing bout: the Teep hands the lead over")
	W.on = true
	var seen := W.lead_help(G, 0)
	_check(_has(seen, ["# YOU LEADS", "the other man can only answer", "Keeps it:", "Loses it:"]) and not seen.contains("you can only"), "a watched bout names the men, never 'you'")
	W.on = was
	for t in [mine, his, seen]:
		for line in t.split("\n"):
			_check(line.length() <= 130, "a line fits the panel (%d): %s" % [line.length(), line.left(40)])
	print("FIGHT4_LEAD_HELP failures=%d" % failures)
	quit(1 if failures else 0)
