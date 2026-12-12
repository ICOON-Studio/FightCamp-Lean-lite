extends RefCounted
## Fight2 build tables port (FIGHT2PORT2): proto/mmaduel/fight2/engine/builds.mjs and decks.mjs.
## Every table is read from assets/data/fight2_run.json (written by tools/fight2/dump_fixtures.mjs); nothing is typed by hand here.
static var _data: Dictionary = {}


static func data() -> Dictionary:
	if _data.is_empty():
		var file := FileAccess.open("res://assets/data/fight2_run.json", FileAccess.READ)
		if file != null:
			var parsed = JSON.parse_string(file.get_as_text())
			if typeof(parsed) == TYPE_DICTIONARY:
				_data = _int_tree(parsed)
	return _data


static func _int_tree(value):
	if typeof(value) == TYPE_DICTIONARY:
		var out: Dictionary = {}
		for key in value:
			out[key] = _int_tree(value[key])
		return out
	if typeof(value) == TYPE_ARRAY:
		var out_array: Array = []
		for item in value:
			out_array.append(_int_tree(item))
		return out_array
	if typeof(value) == TYPE_FLOAT and value == floor(value):
		return int(value)
	return value


## decks.mjs deckOf(art): the art's starting cards plus the glue cards every style starts with.
static func deck_of(art: String) -> Array:
	var start: Dictionary = data().get("START", {})
	var out: Array = []
	out.append_array(start.get(art, []))
	out.append_array(start.get("any", []))
	return out


## builds.mjs fighter(art) with the default build: starting deck + the three won cards, 4 + attrs, the perk.
static func fighter(art: String, build_override: Dictionary = {}, name: String = "") -> Dictionary:
	var builds: Dictionary = data().get("BUILDS", {})
	var b: Dictionary = build_override if not build_override.is_empty() else builds.get(art, {})
	var stats: Array = data().get("STATS", [])
	var deck: Array = []
	if b.has("deck"):
		deck.append_array(b.deck)
	else:
		deck.append_array(deck_of(art))
		deck.append_array(b.get("extra", []))
	var attrs: Dictionary = {}
	var battrs: Dictionary = b.get("attrs", {})
	for k in stats:
		attrs[k] = 4 + int(battrs.get(k, 0))
	var perks: Array = []
	if b.has("perk") and b.perk != null and str(b.perk) != "":
		perks.append(b.perk)
	return {
		"name": art if name.is_empty() else name,
		"art": art,
		"deck": deck,
		"attrs": attrs,
		"perks": perks
	}
