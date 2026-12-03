extends SceneTree
## S596: a women's bout says she / her (the GODOTFIGHT5 still of Lucy v Maria read "makes him pay", "his weapon the left
## hook"). Fight4Kit.say turns he / him / his into she / her when Kit.she is on; a man's bout is left as it is; words that
## only contain the letters (the, then, this, hiss, shell) never change. Fight4Screen sets Kit.she from the career boxer.
## Prints FIGHT4_SHE failures=N.   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_she_test.gd

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")

var failures := 0


func _check(ok: bool, msg: String) -> void:
	if not ok:
		failures += 1
		print("FAIL ", msg)
	else:
		print("ok ", msg)


func _initialize() -> void:
	var cases := [
		["Maria slips the body jab and makes him pay! Now it is Maria's lead.", "Maria slips the body jab and makes her pay! Now it is Maria's lead."],
		["From the tape: pressure fighter, southpaw, his weapon the left hook to the body.", "From the tape: pressure fighter, southpaw, her weapon the left hook to the body."],
		["He threw nothing", "She threw nothing"],
		["HIS SLIP", "HER SLIP"],
		["he hurt himself", "she hurt herself"],
		["the theme then this shell, hiss", "the theme then this shell, hiss"],
		["", ""],
	]
	Kit.she = false
	for c in cases:
		_check(Kit.say(c[0]) == c[0], "a man's bout keeps: %s" % c[0])
	Kit.she = true
	for c in cases:
		var got := Kit.say(c[0])
		_check(got == c[1], "a women's bout: '%s' -> '%s'" % [c[0], got])
	_check(Kit.label("makes him pay", 16).text == "makes her pay", "every label goes through say()")
	var b: Button = Kit.button("Make him miss", 16, Color.BLACK, Color.WHITE, func(): pass, "his guard")
	# TIPS1: the help is Fight4Tip's (no tooltip_text); it reads through say() when it opens
	var help := preload("res://scripts/ui/fight4/Fight4Tip.gd").text_of(b)
	_check(b.text == "Make her miss" and help == "her guard" and b.tooltip_text == "", "buttons and their help go through say()")
	b.free()
	Kit.she = false
	var src := FileAccess.get_file_as_string("res://scripts/ui/fight4/Fight4Screen.gd")
	_check(src.contains("Kit.she = cm != null and cm.women()"), "Fight4Screen sets she from the career boxer at every bout start")
	print("FIGHT4_SHE failures=%d" % failures)
	quit(1 if failures else 0)
