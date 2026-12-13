extends RefCounted
## Parts of tests/fight2_screen_test.gd (FIGHT2PORT3B) kept apart for the 500-line rule: the keys, the title's item. t = the test.

const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const SCENE := "res://scenes/fight2/Fight2.tscn"


## 1-9 play a card, Space ends the turn
static func keys(t, u: Control) -> void:
	var rng := MDRng.make_rng(7)
	var card := false
	var space := false
	for i in 40:
		if u.s == null or u.s.over != null or (card and space):
			break
		var s: Dictionary = u.s
		var n: int = s.log.size()
		if s.phase == "main" and not card:
			for k in s.f.A.hand.size():
				var can := Fight.options(s).any(func(o): return str(o.k) == "card" and int(o.u) == int(s.f.A.hand[k].u))
				if can and k < 9:
					var id := str(s.f.A.hand[k].id)
					_key(u, KEY_1 + k)
					card = s.log.size() > n and str(s.log[n].t) == "play" and str(s.log[n].id) == id
					t.ok(card, "key %d plays card %d (%s)" % [k + 1, k + 1, id])
					break
			if card:
				continue
		if s.phase == "main":
			_key(u, KEY_SPACE)
			space = s.log.size() > n and str(s.log[n].t) == "end" and str(s.log[n].w) == "A"
			t.ok(space, "Space ends the turn")
			continue
		u.choose(Bots.think(s, rng, 2))
	t.ok(card and space, "the keys were tried")


static func _key(u: Control, code: int) -> void:
	var e := InputEventKey.new()
	e.keycode = code as Key
	e.pressed = true
	u._unhandled_key_input(e)


static func title(t) -> void:
	var stub := GDScript.new()
	stub.source_code = "extends Node\nvar save_path := \"user://fight2_no_save.json\"\nfunc act(_a, _b):\n\tpass\n"
	stub.reload()
	var main: Node = stub.new()
	t.root.add_child(main)
	var page: Control = load("res://scripts/ui/TitleScreen.gd").new()
	main.add_child(page)
	page.build(main)
	for i in 5:
		await t.process_frame
	var col := page.find_child("TitleMenu", true, false)
	var first: Button = null
	for c in col.get_children():
		if c is Button:
			first = c
			break
	t.ok(first != null and first.name == "Fight2" and t.said(first).contains("PUNCHER'S CHANCE - THE NEW FIGHT"), "the new fight is the title's first item")
	t.ok(page.find_child("PunchersChance", true, false) != null, "the present item stays")
	t.ok((col as Control).get_combined_minimum_size().y <= 1080.0, "the title's menu fits the screen (%.0f px)" % (col as Control).get_combined_minimum_size().y)
	if first != null and first.name == "Fight2":
		first.pressed.emit()
		await t.process_frame
		var u := main.get_child(main.get_child_count() - 1)
		t.ok(u.scene_file_path == SCENE, "and it opens the new fight's scene")
		if u.scene_file_path == SCENE:
			t.ok(t.at(u, "Back") != null and t.press(u, "Back"), "its first page leaves to the title")
			await t.process_frame
			t.ok(not is_instance_valid(u) or u.is_queued_for_deletion(), "back on the title")
	main.queue_free()
