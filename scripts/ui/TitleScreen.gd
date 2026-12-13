extends Control
## The title. S408 operator: "wtf is this screen", "make the fucking game look like a game not a website form", "do not make the
## gym like an old garage": a painted modern club fills the screen, sun and dust move in it, the name lands, the menu arrives
## on slanted plates that answer the mouse. No save: New career leads. With a save: Resume leads. The note on an item shows on hover.

const Palette := preload("res://scripts/ui/Palette.gd")
const UI := preload("res://scripts/ui/UI.gd")
const SaveGame := preload("res://scripts/state/SaveGame.gd")
const MenuFx := preload("res://scripts/ui/MenuFx.gd")

const ITEM := Vector2(520, 54)   # S597: 12 rows with a save were ~1181 px of 1080 (FREEPLAY1) - shorter plates, one row less
const NAVY := Color(Palette.CARD, 0.86)
const SLANT := 26.0


func build(main: Node) -> void:
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(MenuFx.art("res://assets/ui/art/title_ring.jpg"))
	add_child(MenuFx.rays(0.2))
	add_child(MenuFx.dust())
	var col := UI.vbox(6)
	col.name = "TitleMenu"
	col.set_anchors_and_offsets_preset(Control.PRESET_CENTER_LEFT)
	col.offset_left = 96
	col.grow_vertical = Control.GROW_DIRECTION_BOTH
	add_child(col)
	# S603: the game is PUNCHER'S CHANCE (his ruling S565; the window title already said so) and the card fight leads; the old
	# gym career is shelved (his "we put those on a shelf for now") - it sits below, dimmed, until the redesign (Q-417).
	var logo := UI.display("PUNCHER'S CHANCE", 104, UI.GOLD)
	logo.name = "Logo"
	logo.add_theme_color_override("font_outline_color", Palette.TEXT)
	logo.add_theme_constant_override("outline_size", 14)
	logo.add_theme_color_override("font_shadow_color", Color(Palette.CARD, 0.55))
	logo.add_theme_constant_override("shadow_offset_x", 6)
	logo.add_theme_constant_override("shadow_offset_y", 8)
	col.add_child(logo)
	var line := UI.label("PLAY YOUR CARDS.  READ HIS.  WIN THE FIGHT.", 24, UI.FG, "bold")
	line.name = "Tagline"
	col.add_child(line)
	var gap := Control.new()
	gap.custom_minimum_size = Vector2(0, 22)
	col.add_child(gap)
	var saved := SaveGame.summary(main.save_path)
	var items: Array = [line]
	items.append(_item("Fight2", "PUNCHER'S CHANCE - THE NEW FIGHT", "four styles, a run of four bouts: breath, answers, the Lock", true, func(): main.add_child(load("res://scenes/fight2/Fight2.tscn").instantiate()), 1120.0))   # FIGHT2PORT3B (S621): the web page's TEST 3.4 in the game; Back on its fighter screen frees it
	items.append(_item("PunchersChance", "PUNCHER'S CHANCE", "the fight: read him, answer him, land the one that counts", true, func(): main.add_child(load("res://scenes/mmaduel/PunchersChance.tscn").instantiate())))   # MMAPORT4: opens its front end (intro, menu, settings, the Gauntlet); MMAPORT3: the page in the game; BACK on its pick screen frees it
	items.append(_item("FreePlay", "FREE PLAY", "the practice room: a sparring dummy, every punch and slip on a key", false, func(): load("res://scripts/freeplay/FreePlay.gd").open(main, {"room": "practice"})))   # FREEPLAY1: ESC frees it; PRACTICE1: the practice room
	var shelf := UI.label("SHELVED - THE OLD CARD FIGHT AND THE GYM CAREER", 18, UI.FG, "bold")   # S607 owner: "we stick to the latest design" - Puncher's Chance is the fight
	shelf.name = "Shelved"
	shelf.modulate.a = 0.7
	items.append(shelf)
	items.append(_dim(_item("NewFight", "OLD CARD FIGHT", "the earlier card fight", false, func(): main.add_child(load("res://scenes/fight4/Fight4.tscn").instantiate()))))   # GODOTFIGHT1B: BACK frees it
	items.append(_dim(_item("Decks", "DECKS", "every deck: boxing to MMA", false, func(): main.add_child(load("res://scripts/ui/decks/DecksScreen.gd").new()))))   # DECKS1
	items.append(_dim(_item("WatchFight", "WATCH A FIGHT", "a bout played online", false, func(): main.add_child(load("res://scripts/ui/fight4/Fight4WatchPick.gd").new()))))   # FIGHTNET2
	items.append(_dim(_item("ReplayFight", "REPLAY A FIGHT", "a card fight in the 3D ring", false, func(): main.add_child(load("res://scripts/fight4replay/ReplayPick.gd").new()))))   # REPLAY3D1
	if saved != "":
		items.append(_dim(_item("Resume", "RESUME CAREER", saved, false, main.act.bind("load", ""))))
	items.append(_dim(_item("NewCareer", "NEW CAREER", "your past, then your gym", false, main.act.bind("newcareer", ""))))
	items.append(_dim(_item("QuickStart", "QUICK START", "a ready gym in London", false, main.act.bind("quick", ""))))
	items.append(_item("Settings", "SETTINGS", "", false, main.act.bind("settings", "")))
	items.append(_item("Credits", "CREDITS", "", false, main.act.bind("credits", "")))
	items.append(_item("Quit", "QUIT", "", false, main.act.bind("quit", "")))
	for it in items.slice(1):
		col.add_child(it)
	var tag := UI.label("EARLY ACCESS", 18, UI.FG, "bold")
	tag.set_anchors_and_offsets_preset(Control.PRESET_BOTTOM_LEFT)
	tag.offset_left = 96
	tag.offset_top = -48
	add_child(tag)
	MenuFx.slam(logo)
	MenuFx.arrive(items, 0.42, 0.06)
	load("res://scripts/ui/fight4/Fight4WatchPick.gd").from_args(main)   # FIGHTNET2: watch=<link> on the command line
	if opens_on_fight(OS.get_cmdline_user_args(), DisplayServer.get_name()):
		_booted = true
		_open_pc.call_deferred(main)


## REVIEWFIX1 D9 (Ziva, REVIEW608: "the build opens on the shelved old game's title (12 items, 9 dimmed)"): the game opens
## straight on Puncher's Chance's own front end (intro -> its menu); this title stays under it and comes back from that menu's
## last line, GYM CAREER, or Esc. Once a run only; never for a headless test, a test jump, a watch link or `-- oldtitle`.
static var _booted := false


static func opens_on_fight(args: PackedStringArray, display: String) -> bool:
	if _booted or display == "headless":
		return false
	for a in args:
		if a == "oldtitle" or a.begins_with("jump=") or a.begins_with("watch=") or a.begins_with("click="):
			return false
	return true


static func _open_pc(main: Node) -> void:
	if is_instance_valid(main):
		main.add_child(load("res://scenes/fight2/Fight2.tscn").instantiate())   # S622: the game opens on THE NEW FIGHT (the men play it in 3D since FIGHT2PORT3C); the earlier fight stays on the title under it


## A shelved line: the same plate, faded (S603).
func _dim(b: Button) -> Button:
	# the plate and the words themselves (MenuFx.arrive tweens the button's own modulate back to 1)
	for c in b.get_children():
		if c is Polygon2D and (c as Polygon2D).scale.x > 0.5:
			(c as Polygon2D).color = Color(Palette.CARD, 0.55)
		elif c is Label:
			(c as Label).self_modulate = Color(Palette.FULL, 0.6)
	return b


## One menu line: a slanted plate; under the mouse a red plate sweeps across it, the words step right and the note fades in.
func _item(id: String, big: String, note: String, lead: bool, cb: Callable, wide: float = ITEM.x) -> Button:
	var b := UI.button("", "", cb)
	b.name = id
	b.custom_minimum_size = Vector2(wide, ITEM.y)
	b.size_flags_horizontal = Control.SIZE_SHRINK_BEGIN
	var none := StyleBoxEmpty.new()
	for s in ["normal", "hover", "pressed", "focus", "disabled"]:
		b.add_theme_stylebox_override(s, none)
	var points := PackedVector2Array([Vector2.ZERO, Vector2(wide, 0), Vector2(wide - SLANT, ITEM.y), Vector2(0, ITEM.y)])
	var plate := Polygon2D.new()
	plate.polygon = points
	plate.color = UI.RED if lead else NAVY
	b.add_child(plate)
	var hot := Polygon2D.new()
	hot.polygon = points
	hot.color = UI.GOLD if lead else UI.RED
	hot.scale = Vector2(0.0, 1.0)
	b.add_child(hot)
	var words := UI.label(big, 30, Palette.TEXT, "bold")
	words.position = Vector2(26, 7)
	words.mouse_filter = Control.MOUSE_FILTER_IGNORE
	b.add_child(words)
	var small := UI.label(note, 19, Palette.TEXT, "semi")
	small.set_anchors_and_offsets_preset(Control.PRESET_CENTER_RIGHT)
	small.offset_left = -300 - (wide - ITEM.x) / 2.0
	small.offset_right = -44
	small.grow_vertical = Control.GROW_DIRECTION_BOTH
	small.horizontal_alignment = HORIZONTAL_ALIGNMENT_RIGHT
	small.mouse_filter = Control.MOUSE_FILTER_IGNORE
	small.modulate.a = 0.0
	b.add_child(small)
	var go := func(on: bool):
		var t := b.create_tween().set_parallel().set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		t.tween_property(hot, "scale:x", 1.0 if on else 0.0, 0.16)
		t.tween_property(words, "position:x", 44.0 if on else 26.0, 0.16)
		t.tween_property(small, "modulate:a", 1.0 if on else 0.0, 0.16)
	b.mouse_entered.connect(go.bind(true))
	b.mouse_exited.connect(go.bind(false))
	return b
