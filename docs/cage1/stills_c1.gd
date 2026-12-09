extends "res://scripts/ui/mmaduel/PCStills.gd"
## CAGE1 (S609): the game's stills of TEST 1.9 - the same moments as docs/cage1/shots_web.py: a turn of yours with a man on the cage at
## 1 point, the CAGE status hover; the same at 3 (the pin); the Cage Cut card's hover. Windowed on the hidden desktop only:
##   python tools/hidden_desktop.py run --timeout=600 <godot.exe> --path . --windowed --resolution 1920x1080
##     --script res://docs/cage1/stills_c1.gd -- docs/cage1

const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")


static func _at(q, n: int) -> bool:
	return q.t == "commit" and q.pi == 0 and q.st.ground == null and int(q.st.cage.on) >= 0 and int(q.st.cage.n) >= n


static func _cut(q) -> bool:
	if q.t != "commit" or q.pi != 0 or q.st.ground != null:
		return false
	for iid in q.st.f[0].hand:
		if q.st.inst[iid] == "cage_cut":
			return true
	return false


## the first visible control whose hover text has the words
func _hover(n: Node, words: String) -> bool:
	for c in n.get_children():
		if c is Control and (c as Control).is_visible_in_tree() and Tip.text_of(c).contains(words) and is_instance_valid(Tip.cur):
			Tip.cur.show_for(c)
			print("  tip ", Tip.text_of(c).replace("\n", " / "))
			return true
		if _hover(c, words):
			return true
	return false


func _find(you: String, him: String, seeds: Array, pred: Callable):
	for sd in seeds:
		var u = await _open("v19")
		u.start(you, him, str(sd))
		u.step_until(pred)
		if u.q != null and pred.call(u.q):
			print("  seed ", sd, " ", you, " v ", him, " cage ", u.q.st.cage, " cageBite ", u.q.st.rules.get("cageBite"))
			return u
		u.queue_free()
	return null


func _main() -> void:
	var u = await _find("fighter_pressure_boxer", "fighter_kickboxer", range(9200, 9240), func(q): return _at(q, 1))
	if u != null:
		await _shot(u, "cage1_v19")
		if _hover(u, "CAGE PRESSURE"):
			await _shot(u, "cage1tip_v19")
		u.queue_free()
	var pin = null
	for pair in [["fighter_pressure_boxer", "fighter_bjj_technician"], ["fighter_pressure_boxer", "fighter_kickboxer"], ["fighter_chain_wrestler", "fighter_kickboxer"]]:
		pin = await _find(pair[0], pair[1], range(9300, 9340), func(q): return _at(q, 3))
		if pin != null:
			break
	if pin != null:
		if _hover(pin, "CAGE PRESSURE"):
			await _shot(pin, "cage3tip_v19")
		pin.queue_free()
	else:
		print("NO PIN FOUND")
	var c = await _find("fighter_pressure_boxer", "fighter_kickboxer", range(9400, 9440), func(q): return _cut(q))
	if c != null:
		if _hover(c, "push him on the cage"):
			await _shot(c, "cut_v19")
		c.queue_free()
	var f := FileAccess.open(out.path_join("stills_c1_godot.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, " "))
	f.close()
	print("STILLS DONE ", report.size())
	quit(0)
