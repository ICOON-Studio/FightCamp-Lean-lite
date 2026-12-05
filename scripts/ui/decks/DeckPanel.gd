extends Control
## DECKS1 (S597): ONE PANEL of the DECKS screen (decks.html .deck): the deck's colour band with its name, our painting of the
## discipline (assets/decks/<id>.webp), a fan of three of its real cards (the fight's own face, Fight4CardArt) over a BROWSE
## plate, and the status bar: "<n> CARDS" + READY / IN TESTING / COMING SOON + PLAY (grey with the plain reason on hover).
## DecksScreen builds seven; signals carry the clicks. Metas the test reads: deck_id, st, n_cards.
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

signal play(deck_id: String)
signal browse(deck_id: String)

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Cards := preload("res://scripts/ui/decks/DeckCards.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")

const BAND_H := 50.0
const PIC_H := 270.0
const BAR_H := 58.0
const FAN_CARD := Vector2(170, 236)
const FAN_SCALE := 0.27   # DECKS4: the fan about 22% of the tile (critic DECKS3C: it covered a fighter on 6 of 7 tiles)
const FAN_SIZE := Vector2(96, 86)

var deck: Dictionary = {}
var play_btn: Button
var fan: Control


func setup(d: Dictionary, status: Dictionary, noplay: Dictionary, w: float) -> void:
	deck = d
	name = "Deck_" + str(d.id)
	size = Vector2(w, BAND_H + PIC_H + BAR_H)
	custom_minimum_size = size
	var col := Color(str(d.col))
	var st := str(d.st)
	var cards: Array = d.cards
	set_meta("deck_id", str(d.id))
	set_meta("st", st)
	set_meta("n_cards", cards.size())
	Kit.box(self, Rect2(Vector2(-3, -3), size + Vector2(6, 6)), Palette.F4_RGBA_0_0_0_60, Kit.CLEAR, 4)
	Kit.box(self, Rect2(0, 0, w, BAND_H), col, Kit.CLEAR, 0)
	Kit.outline(Kit.put(self, str(d.n), 36, Palette.F4_WHITE, Rect2(16, 0, w - 32, BAND_H), HORIZONTAL_ALIGNMENT_LEFT, "display"))
	var pic := Kit.picture(self, Rect2(0, BAND_H, w, PIC_H), Pics.tex("res://assets/decks/%s.webp" % str(d.id)))
	pic.name = "Painting"
	pic.get_parent().name = "PicClip"
	pic.get_parent().mouse_filter = Control.MOUSE_FILTER_PASS
	Kit.help(pic.get_parent(), "# %s\n%s" % [str(d.n), str(d.tip)], "up")
	_fan(cards, st, noplay)
	var bar := Kit.box(self, Rect2(0, BAND_H + PIC_H, w, BAR_H), Palette.F4_1B2234, Kit.CLEAR, 0)
	var x := 16.0
	if cards.size():
		var nl := Kit.put(bar, str(cards.size()), 30, Kit.GOLD, Rect2(x, 0, 60, BAR_H), HORIZONTAL_ALIGNMENT_LEFT, "display")
		x += nl.get_theme_font("font").get_string_size(nl.text, HORIZONTAL_ALIGNMENT_LEFT, -1, 30).x + 8.0
		Kit.put(bar, "CARDS", 26, Kit.TXT, Rect2(x, 0, 80, BAR_H), HORIZONTAL_ALIGNMENT_LEFT, "display")
		x += 70.0
	var st_col: Color = {"ready": Kit.GRN, "test": Palette.F4_FFB547, "soon": Kit.DIM}[st]
	Kit.put(bar, str(status[st]), 24, st_col, Rect2(x, 0, 190, BAR_H), HORIZONTAL_ALIGNMENT_LEFT, "display").name = "Status"
	var ok := st == "ready"
	play_btn = Kit.big_button("PLAY", "", func(): play.emit(str(d.id)), "# Play\nFight with this deck." if ok else "# Not yet\n" + str(noplay.get(st, "")), Kit.GRN if ok else Palette.F4_3A4560)
	play_btn.name = "Play"
	play_btn.position = Vector2(w - 170, BAND_H + PIC_H + 7)
	play_btn.size = Vector2(156, BAR_H - 14)
	play_btn.disabled = not ok
	if not ok:   # a grey PLAY still says why on hover: a disabled button gets no mouse, so a plate over it carries the help
		var why := Control.new()
		why.name = "PlayWhy"
		why.position = play_btn.position
		why.size = play_btn.size
		why.mouse_filter = Control.MOUSE_FILTER_PASS
		Kit.help(why, "# Not yet\n" + str(noplay.get(st, "")), "up")
		add_child(play_btn)
		add_child(why)
	else:
		add_child(play_btn)


## the fan: three cards of the deck, the middle one on top, over a green BROWSE plate (a deck with no cards: three backs).
## DECKS4: 96 x 86 in the corner the painting leaves empty (deck.fan_at: tl / tr / bl / br, from decks_data.mjs FAN_AT); the
## test checks it touches none of the deck's men boxes (deck.men).
func _fan(cards: Array, st: String, noplay: Dictionary) -> void:
	var w := size.x
	fan = Button.new()
	fan.name = "Fan"
	fan.focus_mode = Control.FOCUS_NONE
	for s in ["normal", "hover", "pressed", "focus", "disabled"]:
		fan.add_theme_stylebox_override(s, StyleBoxEmpty.new())
	fan.size = FAN_SIZE
	var at := str(deck.get("fan_at", "br"))
	fan.position.x = 8.0 if at.ends_with("l") else w - fan.size.x - 8.0
	fan.position.y = BAND_H + (12.0 if at.begins_with("t") else PIC_H - fan.size.y - 14.0)
	fan.set_meta("fan_at", at)
	add_child(fan)
	var ids: Array = deck.fan
	var cw := FAN_CARD * FAN_SCALE
	for i in 3:
		var c: Control
		if ids.size() > i:
			c = Cards.fan_face(_find(cards, str(ids[i])), FAN_CARD)   # DECKS5: art-only, the green stamina dot (critic S4)
			c.scale = Vector2.ONE * FAN_SCALE
		else:
			c = Cards.back(FAN_CARD)
			c.scale = Vector2.ONE * FAN_SCALE
		c.pivot_offset = Vector2(FAN_CARD.x / 2.0, FAN_CARD.y * 1.15)
		c.position = Vector2(fan.size.x / 2.0 - FAN_CARD.x / 2.0, fan.size.y - 2.0 + (FAN_CARD.y * 1.15 - FAN_CARD.y) * FAN_SCALE - FAN_CARD.y * 1.15)   # the scaled card ends 2 px above the fan bottom
		c.rotation_degrees = [-9.0, 0.0, 9.0][i]
		c.position.x += [-10.0, 0.0, 10.0][i]
		c.position.y += [0.0, -4.0, 0.0][i]
		c.z_index = 2 if i == 1 else 1
		c.name = "FanCard%d" % i
		fan.add_child(c)
	var has := cards.size() > 0
	var lbl := Kit.box(fan, Rect2(fan.size.x / 2.0 - 46, fan.size.y - 18, 92, 20), Kit.GRN if has else Palette.F4_3A4560, Kit.CLEAR, 3)
	lbl.z_index = 3
	Kit.put(lbl, ("BROWSE %d" % cards.size()) if has else "NO CARDS YET", 13, Kit.INK if has else Palette.F4_AEB8CC, Rect2(0, 0, 92, 20), HORIZONTAL_ALIGNMENT_CENTER, "display")
	if has:
		fan.pressed.connect(func(): browse.emit(str(deck.id)))
		fan.pressed.connect(Kit.click)
		Kit.help(fan, "# Browse\nEvery card of the %s deck." % str(deck.n).to_lower(), "up")
	else:
		Kit.help(fan, "# No cards yet\n" + str(noplay.get(st, "")), "up")


static func _find(cards: Array, id: String) -> Dictionary:
	for c in cards:
		if str(c.id) == id:
			return c
	return {"id": id, "n": id, "kind": "punch", "art": ""}
