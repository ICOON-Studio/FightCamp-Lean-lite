extends RefCounted
## DECKS1 (S597): a deck card in the fight's own face (Fight4CardArt, look B): the painting, the frame in its family colour, the
## stamina gem, HIT (or a grapple's chance), the name with DAMAGE and CRIT. The fight's paintings live in assets/fight4/cards_b;
## the other decks' own paintings (DECKS2: each sport's gear and place, kb_ / mt_ / wr_ / bjj_ / mma_<id>, our rig repainted) live in
## assets/decks/cards - put in the card's window here; they win over the fight's boxer painting of the same card id.
## c: one card of DecksData ({id, n, cost, kind, art, hit, dmg, crit, base, where}).
const Palette := preload("res://scripts/ui/Palette.gd")   # NIGHTRED598: the card fight's colours live in the one palette

const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Art := preload("res://scripts/ui/fight4/Fight4CardArt.gd")
const Pics := preload("res://scripts/ui/decks/DeckPics.gd")
const OWN := "res://assets/decks/cards/"
const FAM := {"punch": "punch", "kick": "punch", "knee": "punch", "elbow": "punch", "trick": "trick", "defence": "defence",
	"answer": "defence", "move": "move", "grapple": "move", "submission": "trick"}
const KIND := {"punch": "PUNCH", "kick": "KICK", "knee": "KNEE", "elbow": "ELBOW", "trick": "TRICK", "defence": "DEFENCE",
	"move": "MOVE", "grapple": "GRAPPLE", "submission": "SUBMISSION", "answer": "ANSWER"}


static func card(c: Dictionary, sz: Vector2) -> Button:
	var kind := str(c.get("kind", "punch"))
	var art := str(c.get("art", ""))
	var own_deck := art.contains("_")   # DECKS2: a deck's own painting (kb_jab) - never the boxer's Jab in a kickboxing deck
	var fight_art := str(c.id) if not own_deck and Art.key(str(c.id)) != "" else ""   # the fight paints it (Fight4Kit.ART by card id)
	var o := {"id": str(c.id), "art": fight_art if fight_art != "" else "~", "name": str(c.n), "kind": KIND.get(kind, kind.to_upper()),
		"fam": FAM.get(kind, "defence"), "tip": tip(c)}
	if c.has("cost"):
		o.cost = int(c.cost)
	if c.has("hit"):
		o.rows = [["HIT", "%d%%" % int(c.hit), Kit.TXT], ["DAMAGE", str(int(c.dmg)), Kit.ORG], ["CRIT", "%d%%" % int(c.crit), Kit.GOLD]]
	elif c.has("base"):
		o.big = "%d%%" % int(c.base)
		o.big_word = "CHANCE"
		o.big_col = Kit.GOLD
	var b: Button = Art.card(o, sz)
	b.name = "Card_" + str(c.id)
	var own: Texture2D = Pics.tex(OWN + art + ".webp") if fight_art == "" and art != "" else null
	if own != null:
		_own_painting(b, own, art)
	return b


## our own painting into the card's window, under the name strip (the fight's painter left its empty plate there)
static func _own_painting(b: Button, t: Texture2D, art: String) -> void:
	var body: Control = b.get_child(0)
	var win: Control = body.get_child(0)
	for i in 2:   # the empty plate and its glyph (Fight4CardArt.card, no painting)
		var ch := win.get_child(0)
		win.remove_child(ch)
		ch.free()
	var tr: TextureRect = Art.paint(win, win.size, t, art, false)
	win.move_child(tr, 0)
	b.set_meta("painted", t.resource_path)


## DECKS5 (critic DECKS4C S4: "the fan cards carry their full HUD text at ~6 px - unreadable noise"): a FAN card is the painting
## alone in its family frame with the green stamina dot; the numbers belong in the browse. Meta painted as card() sets it.
static func fan_face(c: Dictionary, sz: Vector2) -> Control:
	var kind := str(c.get("kind", "punch"))
	var art := str(c.get("art", ""))
	var t: Texture2D = null
	if art.contains("_"):
		t = Pics.tex(OWN + art + ".webp")
	elif Art.key(str(c.id)) != "":
		t = Art.tex(str(c.id))
	var p := Control.new()
	p.size = sz
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.name = "Card_" + str(c.id)
	var win := Art.mask(p, Rect2(Vector2.ZERO, sz), 12)
	win.add_theme_stylebox_override("panel", Kit.style(Art.CARD_BG, Kit.CLEAR, 12, 0))
	if t != null:
		Art.paint(win, sz, t, art if art != "" else str(c.id), false)
		p.set_meta("painted", t.resource_path)
	Kit.box(p, Rect2(Vector2.ZERO, sz), Kit.CLEAR, Art.FAM_COL.get(FAM.get(kind, "defence"), Kit.GOLD), 12, 7)
	if c.has("cost"):
		var dot := Kit.box(p, Rect2(10, 10, 66, 66), Kit.GRN, Palette.F4_RGBA_0_0_0_75, 33, 4)
		Kit.put(dot, str(int(c.cost)), 50, Kit.INK, Rect2(0, 2, 66, 66), HORIZONTAL_ALIGNMENT_CENTER, "display")
	quiet(p)
	return p


## a card in a fan: no hover of its own (the fan is the button)
static func quiet(c: Control) -> void:
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	if c is Button:
		(c as Button).disabled = false
	for ch in c.find_children("*", "Control", true, false):
		(ch as Control).mouse_filter = Control.MOUSE_FILTER_IGNORE


## a card back: a deck with no cards yet
static func back(sz: Vector2) -> Control:
	var p := Panel.new()
	p.add_theme_stylebox_override("panel", Kit.style(Palette.F4_1A2238, Palette.F4_3A4560, 12, 3))
	p.size = sz
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	Kit.put(p, "?", 72, Palette.F4_3A4560, Rect2(Vector2.ZERO, sz), HORIZONTAL_ALIGNMENT_CENTER, "display")
	return p


static func tip(c: Dictionary) -> String:
	var k := str(c.get("kind", ""))
	var t := "# %s\nKIND|%s" % [str(c.n), KIND.get(k, k).to_lower()]
	if c.has("cost"):
		t += "\nSTAMINA|%d" % int(c.cost)
	if c.has("hit"):
		t += "\nHIT|%d%%\nDAMAGE|%d\nCRIT|%d%%" % [int(c.hit), int(c.dmg), int(c.crit)]
	elif c.has("base"):
		t += "\nWORKS|%d%% before skills" % int(c.base)
	if str(c.get("where", "")) != "":
		t += "\nPlayed " + str(c.where)
	return t
