extends "res://tools/foot_candidates.gd"
## PRACTICE3 (S626): the made walk takes read back through the game's own loader (foot_candidates' numbers on mv_*).


func _initialize() -> void:
	for w in ["in", "inl", "l", "outl", "out", "outr", "r", "inr"]:
		for s in ["", "_go", "_el", "_er"]:
			DEFAULT_WALK["mv_" + w + s] = "res://assets/anim/baked/walk/mv_" + w + s + ".res"
	await _run(DEFAULT_WALK)


var DEFAULT_WALK := {}
