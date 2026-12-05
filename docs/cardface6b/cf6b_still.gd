extends SceneTree
## CARDFACE6B (S600): the .exe stills of the holo sheet he approved (Q-S294-395) - the defence cards (the covered part blue on a
## dimmed holo) and the punch cards at hand size and 2x, the SMALL faces (Fight4CardArt.compact, 150 x 106, our holo 22 x 33) for the
## boxing and the kickboxing deck, the hands laid out by Fight4HandLay, and the fight screen's lead and answer at 1920 x 1080 and in
## his 1920 x 945 window. Made from tools/cardface5_still.gd. Run ONLY on the never-shown desktop:
##   python tools/hidden_desktop.py run --timeout=300 <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --script res://docs/cardface6b/cf6b_still.gd -- <out_dir>

const C := preload("res://scripts/rules/fight4/F4Core.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4HandLay.gd")

var out_dir := "user://cardface6b"
var n := 0


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty():
		out_dir = args[0]
	DirAccess.make_dir_recursive_absolute(out_dir)
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
		DisplayServer.window_set_mode(DisplayServer.WINDOW_MODE_WINDOWED)
		DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	for i in 3:
		await process_frame
	await _cards()
	await _defs()
	await _small()
	await _hands()
	await _screen(Vector2i(1920, 1080), "exe_fight_1080")
	await _screen(Vector2i(1920, 945), "exe_fight_945")
	print("CF6B_STILL saved=%d" % n)
	quit(0 if n >= 6 else 1)


func _shot(name: String) -> void:
	for i in 4:
		await process_frame
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	var path := out_dir.path_join(name + ".png")
	img.save_png(path)
	n += 1
	print("CF6B_STILL ", path, " ", img.get_size())


func _bg() -> Control:
	var bg := ColorRect.new()
	bg.color = Color("#0a0e18")
	bg.size = Vector2(1920, 1080)
	root.add_child(bg)
	return bg


func _rows(id: String) -> Array:
	var c: Dictionary = D.CARDS[id]
	var dmg := int(c.get("dmg", c.get("d", 6)))
	return [["HIT", "%d%%" % (78 - int(c.cost) * 6), Color("#f4f1e8")], ["DAMAGE", str(dmg), Color("#ff5a4f")], ["CRIT", "%d%%" % (10 + int(c.cost) * 4), Color("#ffc83a")], ["CRIT DMG", str(dmg * 2), Color("#ff5a4f")]]


func _card(id: String, extra: Dictionary = {}) -> Dictionary:
	var o := {"id": id, "art": id, "name": D.CARDS[id].n if D.CARDS.has(id) else id.capitalize(), "cost": int(D.CARDS[id].cost) if D.CARDS.has(id) else 1,
		"rows": _rows(id) if D.CARDS.has(id) else [], "line": "+ head crit +10" if D.CARDS.has(id) else "", "tip": "x", "cb": func() -> void: pass}
	if not D.CARDS.has(id):
		o.big = "60%"
		o.big_col = Kit.GRN
		o.big_word = "STOPS"
		o.small = "stops his punch"
	o.merge(extra, true)
	return o


## every boxing punch at hand size (row 1-2), the variants (slot, off, a choice card, guard, feint), then six at 2x
func _cards() -> void:
	var bg := _bg()
	var x := 20.0
	var y := 20.0
	for id in D.CARDS:
		var b := Art.card(_card(str(id)), Vector2(150, 236))
		b.position = Vector2(x, y)
		bg.add_child(b)
		x += 160
		if x > 1700:
			x = 20
			y += 250
	var vs := [_card("jab", {"used": "IN SLOT 1", "used_n": 1}), _card("cross", {"off": true, "line": "too far from here"}),
		_card("blockhigh", {"name": "Block", "subs": [["Block high", true, "", func() -> void: pass], ["Block low", false, "", func() -> void: pass]], "small": ""}),
		_card("guard", {"name": "Guard"}), _card("feint", {"name": "Feint", "art": "feint", "glyph": "?!", "big": "-40%", "big_col": Kit.PUR, "big_word": "HIS SLIP", "small": "his slip / roll, if he bites", "line": "click a punch"})]
	for o in vs:
		var b := Art.card(o, Vector2(150, 236))
		b.position = Vector2(x, y)
		bg.add_child(b)
		x += 160
		if x > 1700:
			x = 20
			y += 250
	await _shot("exe_cards_hand_size")
	bg.queue_free()
	bg = _bg()
	x = 20.0
	var ids := ["jab", "cross", "hook", "upper", "bhook", "over"]
	for i in ids.size():
		var b := Art.card(_card(ids[i]), Vector2(150, 236))
		b.scale = Vector2(2, 2)
		b.position = Vector2(20 + (i % 6) * 315, 20)
		bg.add_child(b)
	await _shot("exe_cards_2x")
	bg.queue_free()


func _hands() -> void:
	var box: Array = []
	for id in D.CARDS:
		box.append(_card(str(id), {"zone": Lay.zone_key(D.CARDS[id]), "far": D.CARDS[id].reach.size() == 1, "needs": "Close"}))
	var kb: Array = box.duplicate() + [_card("jab", {"id": "lowk", "name": "Low Kick", "zone": "legs"}), _card("bjab", {"id": "teep", "name": "Teep", "zone": "body"}), _card("cross", {"id": "headk", "name": "Head Kick", "zone": "head"})]
	var mma: Array = box.duplicate()
	for i in 20:
		mma.append(_card("hook", {"id": "g%d" % i, "art": "", "name": ["Takedown", "Arm Lock", "Rear Choke", "Knee in the Clinch", "Ground Punch"][i % 5], "zone": "clinch" if i % 2 == 0 else "ground", "far": false}))
	for hand in [["boxing", box], ["kickboxing", kb], ["mma", mma]]:
		var list: Array = hand[1].duplicate()
		list.append(_card("feint", {"id": "feint", "name": "Feint", "art": "feint", "big": "-40%", "big_word": "HIS SLIP"}))
		list.append(_card("guard", {"id": "guard", "name": "Guard"}))
		var bg := _bg()
		var h := Control.new()
		h.position = Kit.HAND_R.position
		h.size = Kit.HAND_R.size
		bg.add_child(h)
		Lay.lit = ""
		Lay.lay(h, list)
		print("CF6B_STILL hand %s mode=%s" % [hand[0], h.get_meta("hand_mode")])
		await _shot("exe_hand_" + str(hand[0]))
		bg.queue_free()


func _screen(sz: Vector2i, name: String) -> void:
	if DisplayServer.get_name() != "headless":
		DisplayServer.window_set_size(sz)
	root.size = sz
	var scr = load("res://scenes/fight4/Fight4.tscn").instantiate()
	root.add_child(scr)
	await process_frame
	scr.beat_s = 0.004
	scr.seed_override = 4242
	scr.start_bout()
	var k := 0
	var got := {}
	while got.size() < 2 and k < 6000:
		k += 1
		await process_frame
		if scr.state == "answer":
			if not got.has("answer"):
				got["answer"] = true
				scr.show.set_pace(1.0)
				for i in 30:
					await process_frame
				await _shot(name + "_answer")
			scr.answer_done(C.answers(scr.G)[0])
		elif scr.state == "continue":
			scr.go_on()
		elif scr.state == "lead":
			var h = scr.lead_ui
			h.calc()
			for id in scr.G.f[0].list:
				var c: Dictionary = D.CARDS[id]
				if C.reaches(scr.G.f[0], c, h.st.d) and h.st.cost + int(c.cost) <= scr.G.f[0].st:
					h.click_card(id)
					break
			if not got.has("lead"):
				got["lead"] = true
				scr.show.set_pace(1.0)
				for i in 30:
					await process_frame
				await _shot(name + "_lead")
			h.throw()
			for i in 3:
				await process_frame
	if got.size() < 2:
		print("CF6B_STILL screen %s got only %s (state %s)" % [name, got.keys(), scr.state])
	scr.queue_free()
	await process_frame

const DEFS := ["blockhigh", "blocklow", "guard", "slip", "roll", "clinch", "takeit"]
const NAMES := {"blockhigh": "Block", "blocklow": "Block low", "guard": "Guard", "slip": "Slip", "roll": "Roll", "clinch": "Clinch", "takeit": "Take it"}


## the defence cards at hand size, then at 2x (the covered part lit blue on a dimmed holo)
func _defs() -> void:
	var bg := _bg()
	for i in DEFS.size():
		var b := Art.card(_card(DEFS[i], {"name": NAMES[DEFS[i]]}), Vector2(150, 236))
		b.position = Vector2(20 + i * 160, 20)
		bg.add_child(b)
	for i in 6:
		var b := Art.card(_card(DEFS[i], {"name": NAMES[DEFS[i]]}), Vector2(150, 236))
		b.scale = Vector2(2, 2)
		b.position = Vector2(20 + i * 315, 280)
		bg.add_child(b)
	await _shot("exe_defence_cards")
	bg.queue_free()


## the small faces of every boxing punch and kick at 1x, then eight at 2x
func _small() -> void:
	var bg := _bg()
	var ids: Array = D.CARDS.keys()
	for i in ids.size():
		var b := Art.compact(_card(str(ids[i])), Vector2(150, 106))
		b.position = Vector2(20 + (i % 11) * 160, 20 + int(i / 11) * 116)
		bg.add_child(b)
	for i in 8:
		var b := Art.compact(_card(str(ids[i])), Vector2(150, 106))
		b.scale = Vector2(2, 2)
		b.position = Vector2(20 + (i % 6) * 315, 280 + int(i / 6) * 225)
		bg.add_child(b)
	await _shot("exe_small_faces")
	bg.queue_free()
