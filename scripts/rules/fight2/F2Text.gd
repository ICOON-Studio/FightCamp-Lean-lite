extends RefCounted
## FIGHT2PORT3A: the words the page PRINTS - the card words, the perk and attribute lines, the card labels, the hints.
## Ported from proto/mmaduel/fight2/engine/words.mjs (N, LABEL, LABEL_HIS, RANGE, HINT), from
## proto/mmaduel/fight2/engine/cards_text.mjs (TEXT, PERKS, ATTRS) and from proto/mmaduel/fight2/web/hud.mjs line 45 (says).
## The tables are NOT typed by hand here: tools/fight2/dump_fixtures.mjs writes assets/data/fight2_text.json (the pattern of
## F2Cards.meta() and F2Run.data()). Numbers in that JSON arrive as floats: whole ones are turned back to int here.
static var _data: Dictionary = {}


static func data() -> Dictionary:
	if _data.is_empty():
		var file := FileAccess.open("res://assets/data/fight2_text.json", FileAccess.READ)
		if file == null:
			push_error(
				"FIGHT2: assets/data/fight2_text.json is missing (node tools/fight2/dump_fixtures.mjs writes it)"
			)
			return {}
		var parsed = JSON.parse_string(file.get_as_text())
		if typeof(parsed) == TYPE_DICTIONARY:
			_data = parsed
			for id in _data.get("TEXT", {}):
				var row: Dictionary = _data["TEXT"][id]
				for key in row:
					if typeof(row[key]) == TYPE_FLOAT and row[key] == floor(row[key]):
						row[key] = int(row[key])
	return _data


## one card's words ({} when the id is not a card of the page)
static func card(id: String) -> Dictionary:
	return data().get("TEXT", {}).get(id, {})


static func perks() -> Array:
	return data().get("PERKS", [])


static func attrs() -> Array:
	return data().get("ATTRS", [])


## what a label printed on a card means (the tooltip), and the same labels on HIS cards (his hand, shown by Read Him)
static func label(k: String):
	var row: Dictionary = data().get("LABEL", {})
	return row.get(k)


static func label_his(k: String):
	var row: Dictionary = data().get("LABEL_HIS", {})
	return row.get(k)


## what he is going for this turn (the attack box while he decides)
static func hint(k: String):
	var row: Dictionary = data().get("HINT", {})
	return row.get(k)


## words.mjs RANGE: the range a card with `where_text` is played from, in plain words.
static func range_says(where_text: String) -> String:
	if where_text == "clinch":
		return "Only while you hold him in the clinch."
	if where_text == "feet":
		return "Only standing up."
	return "Only from %s range. Step in or back to change it." % where_text.replace(", ", " or ")


## hud.mjs line 45 says(): the words for where he is NOW - on the feet, on top, or underneath.
static func says(t: Dictionary, at: String) -> String:
	if at == "feet":
		return str(t.get("feet", ""))
	if at == "under" and str(t.get("under", "")) != "":
		return str(t.get("under"))
	return str(t.get("ground", ""))


## words.mjs N: a card is called what it IS where the men are (Slip on the feet, Frame on the ground).
## null for an empty id, and the plain name when `at` is "" (or when the card has no such name).
static func name(id, at := ""):
	if id == null or str(id) == "":
		return null
	var row: Dictionary = card(str(id))
	if row.is_empty():
		return null
	var plain = row.get("name")
	if at == "top":
		return row.get("top") if str(row.get("top", "")) != "" else plain
	if at == "under":
		return row.get("un") if str(row.get("un", "")) != "" else plain
	if at == "feet":
		return row.get("ft") if str(row.get("ft", "")) != "" else plain
	return plain
