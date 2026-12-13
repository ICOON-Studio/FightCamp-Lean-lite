extends SceneTree
## PRACTICE3 (S626): the walk on film, the room's own lens, the keys held as a player holds them.
##   hidden_desktop run <godot> --path . --windowed --resolution 1920x1080 --fixed-fps 30 --write-movie <x.avi> --script res://tools/practice3_film.gd -- A|B [old]

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const PLAN := [["", 0.8], ["fp_forward", 1.5], ["", 0.7], ["fp_back", 1.4], ["", 0.7], ["fp_left", 2.4], ["", 0.6], ["fp_right", 2.4], ["", 0.6],
	["fp_forward fp_quick", 0.8], ["fp_back fp_quick", 0.8], ["fp_left fp_quick", 1.2], ["", 0.6], ["fp_forward fp_left", 1.0], ["fp_back fp_right", 1.0], ["", 0.5],
	["fp_forward", 0.9], ["!fp_jab", 0.5], ["!fp_cross", 0.7], ["fp_back", 0.8], ["!fp_jab", 0.8], ["fp_left", 0.9], ["!fp_lead_hook", 1.0], ["", 0.6]]


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	var args := OS.get_cmdline_user_args()
	var fp = FreePlay.open(root, {"room": "practice", "settings_path": "user://walk_film.cfg"})
	for i in 25:
		await process_frame
	var b = fp.ring.boxer
	fp.scripted = true
	if args.has("old"):
		b.walks = false
	fp.ring.lens.mode = str(args[0]) if args.size() > 0 else "A"
	fp.ring.dummy.set_switch("jabs", false)
	fp.ring.dummy.set_switch("moves", false)
	(fp.ring.boxers[0]["node"] as Node3D).position.z -= 0.7
	for c in fp.find_children("KeyCard", "", true, false):
		c.visible = false
	var f := 25
	for p in PLAN:
		var keys := str(p[0]).split(" ", false)
		print("WALKFILM %.2f %s" % [f / 30.0, p[0]])
		for k in keys:
			if k.begins_with("!"):
				b.press(k.substr(1))
			else:
				b.hold(k, true)
		for i in int(float(p[1]) * 30.0):
			await process_frame
			f += 1
		for k in keys:
			if not k.begins_with("!"):
				b.hold(k, false)
	quit()
