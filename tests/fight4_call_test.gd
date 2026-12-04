extends SceneTree
## S597 Fight4Call: the replay words read as a ringside call (owner: "hits him with the jab for ##").

const Call := preload("res://scripts/ui/fight4/Fight4Call.gd")

var _fails := 0


func _initialize() -> void:
	_check(Call.rows("YOU", ["Jab"], 3, 0, false) == ["YOU HIT HIM WITH", "THE JAB", "FOR 3 TO THE HEAD"], "one jab, you")
	_check(Call.rows("IRON", ["Left Body Hook"], 0, 13, true) == ["IRON ROCKS YOU WITH", "THE LEFT BODY HOOK", "FOR 13 TO THE BODY"], "his crit")
	_check(Call.rows("YOU", ["Jab", "Cross"], 8, 0, false)[1] == "THE JAB AND THE CROSS", "two punches")
	_check(Call.rows("YOU", ["Jab", "Cross", "Hook"], 8, 4, false) == ["YOU HIT HIM WITH", "JAB, CROSS AND HOOK", "FOR 12, HEAD AND BODY"], "three, both zones")
	_check(Call.rows("YOU", ["Left Uppercut", "Body Cross", "Left Body Hook"], 9, 9, false)[1] == "3 PUNCHES", "long list shortens")
	_check(Call.fit("THE JAB", 500.0, 96, 46) == 96 and Call.fit("THE LEFT BODY HOOK AND MORE", 500.0, 96, 46) == 46, "fit clamps")
	_check(Call.num_row("FOR 7 TO THE HEAD") == ["FOR", "7", "TO THE HEAD"] and Call.num_row("FOR 12, HEAD AND BODY") == ["FOR", "12", "HEAD AND BODY"], "HUDC6: the number row")
	print("FIGHT4_CALL %s fails=%d" % ["PASS" if _fails == 0 else "FAIL", _fails])
	quit(1 if _fails > 0 else 0)


func _check(ok: bool, what: String) -> void:
	if not ok:
		_fails += 1
		print("FAIL ", what)
