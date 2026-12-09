extends "res://scripts/ui/mmaduel/PCStills.gd"
## HUDTOP2 (S609): the game's stills of the profile card - the fight screen with no attribute meters (both corners, 2x crops), your
## card open, a hover on POWER in it, his card open; the same moments as docs/hudtop2/shots_hudtop2.py takes on the page. Prints the
## card's rect (beside the men, inside the screen) and any label past the card. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://docs/hudtop2/stills_hudtop2.gd -- docs/hudtop2

const PROF := preload("res://scripts/ui/mmaduel/PCProfile.gd")


func _crops(name: String) -> void:
	var img := Image.load_from_file(out.path_join(name + "_godot.png"))
	for side in [["you", Rect2i(0, 0, 740, 200)], ["him", Rect2i(1180, 0, 740, 200)]]:
		var c: Image = img.get_region(side[1])
		c.resize(1480, 400, Image.INTERPOLATE_LANCZOS)
		c.save_png(out.path_join(name + "_crop_" + side[0] + "_godot.png"))


func _card(u, name: String) -> void:
	await _shot(u, name)
	var n = u.get_node_or_null("Profile")
	if n == null or n.card == null:
		print("  ", name, " no card")
		return
	var cr: Rect2 = n.card.get_global_rect()
	var past: Array = []
	for l in n.card.find_children("*", "Control", true, false):
		if l.is_visible_in_tree() and l.size.x > 0 and not cr.grow(1).encloses(l.get_global_rect()):
			past.append(str(l.name) + " " + str(l.get_global_rect()))
	print("  ", name, " card ", cr, " beside the men: ", cr.end.x <= 600.0 or cr.position.x >= 1320.0, " past the card: ", past)


func _main() -> void:
	var u = await _open("v19")
	u.start("fighter_kickboxer", "fighter_chain_wrestler", "101")
	u.step_until(func(q): return q.t == "commit")
	await _shot(u, "A_fight")
	_crops("A_fight")
	var meters: int = 0
	for side in ["pYou", "pHim"]:
		for k in ["POWER", "SPEED", "ACCURACY", "DEFENSE", "CARDIO", "WRESTLING", "GRAPPLING", "COMPOSURE"]:
			if u.holders[side].find_child("attr_" + k, true, false) != null:
				meters += 1
	print("  attribute meters on the fight screen: ", meters)
	PROF.open(u, u.human)
	await _card(u, "P_you_card")
	var cell: Control = u.get_node("Profile").find_child("pattr_POWER", true, false)
	cell.mouse_entered.emit()
	for i in 40:
		await process_frame
	await _card(u, "P_you_hover_power")
	cell.mouse_exited.emit()
	PROF.open(u, 1 - u.human)
	for i in 10:
		await process_frame
	await _card(u, "P_him_card")
	u.queue_free()
	var f := FileAccess.open(out.path_join("stills_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	quit(0)
