extends "res://scripts/ui/mmaduel/PCStills.gd"
## HUDTOP1 (S609): the game's stills of the two fighter panels - standing at long range, on the ground, a fighter RATTLED + WINDED,
## low breath, the hover on an attribute meter - each with a 2x crop of both corners; the same kinds of moment as
## docs/hudtop1/shots_hudtop1.py takes on the page. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://docs/hudtop1/stills_hudtop1.gd -- docs/hudtop1


func _find(you: String, him: String, pred: Callable, seeds: Array = range(100, 220)):
	for sd in seeds:
		var u = await _open("v16")
		u.start(you, him, str(sd))
		u.step_until(pred)
		if u.q != null and pred.call(u.q):
			print("  seed ", you, " ", him, " ", sd)
			return u
		u.queue_free()
	print("  NOT FOUND ", you, " ", him)
	return null


func _crops(name: String) -> void:
	var img := Image.load_from_file(out.path_join(name + "_godot.png"))
	for side in [["you", Rect2i(0, 0, 740, 200)], ["him", Rect2i(1180, 0, 740, 200)]]:
		var c: Image = img.get_region(side[1])
		c.resize(1480, 400, Image.INTERPOLATE_LANCZOS)
		c.save_png(out.path_join(name + "_crop_" + side[0] + "_godot.png"))


func _snap(u, name: String) -> void:
	await _shot(u, name)
	_crops(name)
	for side in ["pYou", "pHim"]:
		var h: Control = u.holders[side]
		var wide: Array = []
		for l in h.find_children("*", "Label", true, false):
			var r: Rect2 = l.get_global_rect()
			if r.end.x > h.get_global_rect().end.x + 1 or r.position.x < h.get_global_rect().position.x - 1:
				wide.append(str(l.text) + " " + str(r))
		print("  ", name, " ", side, " labels past the panel: ", wide)


func _main() -> void:
	var u = await _open("v16")
	u.start("fighter_kickboxer", "fighter_chain_wrestler", "101")
	await _snap(u, "A_long_range")
	var cell: Control = u.holders.pYou.find_child("attr_POWER", true, false)
	var al: Label = cell.find_children("*", "Label", true, false)[0]
	print("  attr label ", al.text, " size ", al.size, " min ", al.get_combined_minimum_size(), " font ", al.get_theme_font("font").resource_path)
	cell.mouse_entered.emit()
	for i in 40:
		await process_frame
	await _snap(u, "E_tip_attr")
	u.queue_free()
	u = await _find("fighter_bjj_technician", "fighter_chain_wrestler", func(q): return q.st.get("ground") != null)
	if u != null:
		for i in 90:
			await process_frame
		await _snap(u, "B_ground")
		u.queue_free()
	u = await _find("fighter_kickboxer", "fighter_pressure_boxer", func(q): return int(q.st.f[0].head) <= 6 and int(q.st.f[0].body) <= 10)
	if u != null:
		await _snap(u, "C_rattled_winded")
		u.queue_free()
	u = await _find("fighter_pressure_boxer", "fighter_kickboxer", func(q): return float(q.st.f[0].sta) <= float(q.st.rules.maxSta) * 0.25)
	if u != null:
		await _snap(u, "D_low_breath")
		u.queue_free()
	var f := FileAccess.open(out.path_join("stills_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	quit(0)
