extends Control
## DECKS1 (S597, owner: "a page with some simple panels like attached picture that will have the decks for boxing, kickbox,
## karate, bjj, wrestling etc use images from each one with our art"): TITLE > DECKS. One panel a discipline (DeckPanel), four
## a row on the 1920x1080 stage so all seven show at once (his 1920x945 window too); the fan of a panel opens every card of its
## deck (BROWSE, the fight's card face); PLAY on a ready deck opens the fight screen (boxing: Fight4, the house bout). The decks
## come from DecksData.gd, written from the rules by node proto/twohands/decks_data.mjs - the web page decks.html is the twin.
##   Test: tests/decks_screen_test.gd. Still: tools/decks_still.gd on the hidden desktop.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Tip := preload("res://scripts/ui/fight4/Fight4Tip.gd")
const Data := preload("res://scripts/ui/decks/DecksData.gd")
const Panel_ := preload("res://scripts/ui/decks/DeckPanel.gd")
const Cards := preload("res://scripts/ui/decks/DeckCards.gd")
const FIGHT := "res://scenes/fight4/Fight4.tscn"

const COLS := 4
const GAP := 24.0
const X0 := 36.0
const Y0 := 118.0
const CARD := Vector2(170, 236)

var stage: Control
var panels: Array = []
var browse_layer: Control
var tip


func _ready() -> void:
	name = "DecksScreen"
	set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_STOP
	var bg := ColorRect.new()
	bg.color = Kit.BG
	bg.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	add_child(bg)
	stage = Control.new()
	stage.name = "Stage"
	stage.size = Vector2(1920, 1080)
	stage.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(stage)
	Kit.put(stage, "DECKS", 64, Kit.GOLD, Rect2(X0, 18, 400, 84), HORIZONTAL_ALIGNMENT_LEFT, "display")
	var back := Kit.button("BACK", 20, Palette.F4_232B3F, Kit.TXT, queue_free, "# Back\nTo the title.")
	back.name = "Back"
	back.position = Vector2(1920 - X0 - 180, 34)
	back.size = Vector2(180, 52)
	stage.add_child(back)
	var w := (1920.0 - 2.0 * X0 - GAP * (COLS - 1)) / COLS
	var decks: Array = Data.DATA.decks
	for i in decks.size():
		var p := Panel_.new()
		stage.add_child(p)
		p.setup(decks[i], Data.DATA.status, Data.DATA.noplay, w)
		p.position = Vector2(X0 + (i % COLS) * (w + GAP), Y0 + (i / COLS) * (p.size.y + GAP + 6.0))
		p.play.connect(play_deck)
		p.browse.connect(open_browse)
		panels.append(p)
	browse_layer = Control.new()
	browse_layer.name = "Browse"
	browse_layer.size = stage.size
	browse_layer.visible = false
	browse_layer.z_index = 10   # above the fans' raised cards (DeckPanel z 1-3)
	browse_layer.mouse_filter = Control.MOUSE_FILTER_STOP
	stage.add_child(browse_layer)
	tip = Tip.new()
	stage.add_child(tip)
	tip.build()
	tip.z_index = 20   # the hover panel above BROWSE too
	get_viewport().size_changed.connect(_fit)
	_fit()


## the 1920-wide stage centred in the window, as the fight screen does (Fight4Screen); the panels end at y 904, inside his
## 1920x945 window too (BOUNDS in the test)
func _fit() -> void:
	stage.position.x = maxf(0.0, floorf((get_viewport_rect().size.x - 1920.0) / 2.0))


func deck_of(id: String) -> Dictionary:
	for d in Data.DATA.decks:
		if str(d.id) == id:
			return d
	return {}


## PLAY: a ready deck opens its fight (boxing: the house bout); the decks screen goes, BACK in the fight returns to the title
func play_deck(id: String) -> void:
	if str(deck_of(id).get("st", "")) != "ready":
		return
	var f: Node = load(FIGHT).instantiate()
	# KICKFIGHT1: the house bout is fought with this deck (F4Rules.deck_pick) until that fight screen closes
	var KB = preload("res://scripts/rules/fight4/F4Kick.gd")
	KB.deck_pick = null if id == "boxing" else id
	f.tree_exited.connect(KB.clear_deck_pick)
	get_parent().add_child(f)
	queue_free()


## BROWSE: every card of the deck in the fight's card face, by kind, on a scrolling sheet; CLOSE (or Esc) goes back
func open_browse(id: String) -> void:
	var d := deck_of(id)
	for ch in browse_layer.get_children():
		ch.queue_free()
	Kit.box(browse_layer, Rect2(Vector2.ZERO, browse_layer.size), Palette.F4_05070C, Kit.CLEAR, 0)
	Kit.box(browse_layer, Rect2(0, 104, 1920, 4), Color(str(d.col)), Kit.CLEAR, 0)
	Kit.put(browse_layer, "%s - %d CARDS" % [str(d.n), d.cards.size()], 52, Kit.TXT, Rect2(X0, 20, 1200, 76), HORIZONTAL_ALIGNMENT_LEFT, "display").name = "BrowseTitle"
	var close := Kit.button("CLOSE", 22, Palette.F4_232B3F, Kit.TXT, close_browse, "# Close\nBack to the decks.")
	close.name = "Close"
	close.position = Vector2(1920 - X0 - 180, 34)
	close.size = Vector2(180, 52)
	browse_layer.add_child(close)
	var sc := ScrollContainer.new()
	sc.name = "Scroll"
	sc.position = Vector2(X0, 124)
	sc.size = Vector2(1920 - 2 * X0, 1080 - 124 - 16)
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	browse_layer.add_child(sc)
	var flow := HFlowContainer.new()
	flow.name = "Cards"
	flow.custom_minimum_size = Vector2(sc.size.x - 24, 0)
	flow.add_theme_constant_override("h_separation", 16)
	flow.add_theme_constant_override("v_separation", 16)
	sc.add_child(flow)
	var kinds: Array = []
	for c in d.cards:
		if not kinds.has(str(c.kind)):
			kinds.append(str(c.kind))
	for k in kinds:
		var head := Kit.label(str(Cards.KIND.get(k, k)) + ("ES" if k == "punch" else "S"), 28, Kit.DIM, "display")
		head.custom_minimum_size = Vector2(flow.custom_minimum_size.x, 40)
		flow.add_child(head)
		for c in d.cards:
			if str(c.kind) == k:
				flow.add_child(Cards.card(c, CARD))
	browse_layer.visible = true


func close_browse() -> void:
	browse_layer.visible = false


func _unhandled_input(e: InputEvent) -> void:
	if e is InputEventKey and e.pressed and e.keycode == KEY_ESCAPE and browse_layer.visible:
		close_browse()
		get_viewport().set_input_as_handled()
