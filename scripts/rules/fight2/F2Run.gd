extends RefCounted
## Fight2 run port (FIGHT2PORT2): proto/mmaduel/fight2/engine/run.mjs, function for function.
## Four bouts against better and better men; after every win one move on the deck, 2 points, a perk at level 3.
## Every table is read from assets/data/fight2_run.json (written by tools/fight2/dump_fixtures.mjs); nothing is typed by hand here.
## The run is a plain Dictionary with the same keys as the JS; reason texts are identical.
const MDRng = preload("res://scripts/rules/mmaduel/MDRng.gd")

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


## run.mjs mix(r, a): Fisher-Yates from the end with the bot generator, in place.
static func mix(r: Dictionary, a: Array) -> Array:
	var i: int = a.size() - 1
	while i > 0:
		var j: int = MDRng.int_of(r, i + 1)
		var t = a[i]
		a[i] = a[j]
		a[j] = t
		i -= 1
	return a


static func _step(k: String) -> int:
	return 3 if k == "power" else 4 if k == "iq" else 2


## run.mjs rung(art, i): a man of this art after i wins, grown the way the test fighter was.
static func rung(art: String, i: int) -> Dictionary:
	var builds: Dictionary = data().get("BUILDS", {})
	var b: Dictionary = builds.get(art, {})
	var stats: Array = data().get("STATS", [])
	var maxpt: int = int(data().get("MAXPT", 6))
	var pts: int = int(data().get("PTS", 2))
	var perk_at: int = int(data().get("PERK_AT", 3))
	var seq: Array = []
	var battrs: Dictionary = b.get("attrs", {})
	# S622: points pay in steps (power every 3, fight IQ every 4, the others every 2): whole steps first, the cheapest first, then the rest
	for pass_n in maxpt:
		for z in [2, 3, 4]:
			for k in stats:
				if _step(k) == z and int(battrs.get(k, 0)) / z > pass_n:
					for j in z: seq.append(k)
	for k in stats:
		for j in int(battrs.get(k, 0)) % _step(k): seq.append(k)
	var attrs: Dictionary = {}
	for k in seq.slice(0, pts * i):
		attrs[k] = int(attrs.get(k, 0)) + 1
	var extra: Array = (b.get("extra", []) as Array).slice(0, i)
	var perk = b.get("perk") if i >= perk_at - 1 else null
	return {"extra": extra, "attrs": attrs, "perk": perk}


static func new_run(me: String, seed: int) -> Dictionary:
	var r: Dictionary = MDRng.make_rng(seed)
	var arts: Array = data().get("ARTS", [])
	var others: Array = []
	for a in arts:
		if str(a) != me:
			others.append(a)
	mix(r, others)
	var names: Array = (data().get("NAMES", []) as Array).duplicate()
	mix(r, names)
	var start: Dictionary = data().get("START", {})
	var deck_ids: Array = []
	deck_ids.append_array(start.get(me, []))
	deck_ids.append_array(start.get("any", []))
	var deck: Array = []
	for id in deck_ids:
		deck.append({"id": str(id), "up": false})
	var foe_arts: Array = others.duplicate()
	foe_arts.append(others[MDRng.int_of(r, 2)])
	var foes: Array = []
	for idx in foe_arts.size():
		foes.append({"art": str(foe_arts[idx]), "name": str(names[idx])})
	return {
		"me": me,
		"seed": seed,
		"bout": 0,
		"level": 1,
		"deck": deck,
		"attrs": {},
		"perks": [],
		"points": 0,
		"owe": null,
		"lost": 0,
		"done": false,
		"cut": false,
		"foes": foes
	}


static func foe(run: Dictionary, i: int = -1) -> Dictionary:
	if i < 0:
		i = int(run.bout)
	var f: Dictionary = run.foes[i]
	var rank: Array = data().get("RANK", [])
	var mind: Array = data().get("MIND", [])
	var says: Array = data().get("RANKSAYS", [])
	return {
		"art": f.get("art"),
		"name": f.get("name"),
		"rank": rank[i],
		"mind": mind[i],
		"says": says[i],
		"build": rung(str(f.get("art", "")), i)
	}


static func man(run: Dictionary) -> Dictionary:
	var stats: Array = data().get("STATS", [])
	var deck: Array = []
	for c in run.deck:
		deck.append((c as Dictionary).duplicate())
	var attrs: Dictionary = {}
	var rattrs: Dictionary = run.get("attrs", {})
	for k in stats:
		attrs[k] = 4 + int(rattrs.get(k, 0))
	return {
		"name": "You",
		"art": run.get("me"),
		"deck": deck,
		"attrs": attrs,
		"perks": (run.get("perks", []) as Array).duplicate()
	}


## Three cards to choose from, out of the ones that are a gain for his style and that he does not hold yet.
static func offer(run: Dictionary) -> Array:
	var seed_val: int = (int(run.seed) ^ (int(run.level) * 0x9e3779b1)) & 0xFFFFFFFF
	var r: Dictionary = MDRng.make_rng(seed_val)
	var have: Dictionary = {}
	for c in run.deck:
		have[str(c.get("id", ""))] = true
	var good: Dictionary = data().get("GOOD", {})
	var pool_src: Array = good.get(str(run.get("me", "")), [])
	var text_ids: Array = data().get("TEXT", [])
	var filtered: Array = []
	for id in pool_src:
		var sid: String = str(id)
		if text_ids.has(sid) and not have.has(sid):
			filtered.append(sid)
	mix(r, filtered)
	return filtered.slice(0, 3)


## The bout is over: a win moves him up and owes him his rewards; a loss or a draw is fought again.
static func result(run: Dictionary, won: bool) -> Dictionary:
	if not won:
		run.lost = int(run.lost) + 1
		return run
	run.bout = int(run.bout) + 1
	if int(run.bout) >= int(data().get("BOUTS", 4)):
		run.done = true
		return run
	run.level = int(run.level) + 1
	run.points = int(run.points) + int(data().get("PTS", 2))
	run.owe = {
		"offer": offer(run), "card": true, "perk": int(run.level) == int(data().get("PERK_AT", 3))
	}
	return run


## The one move on his deck: { k: 'card', id } | { k: 'up', i } | { k: 'cut', i } | { k: 'skip' }. Returns why not, or null.
static func take(run: Dictionary, c: Dictionary):
	var o = run.get("owe")
	if o == null or not bool((o as Dictionary).get("card", false)):
		return "Nothing to pick now."
	var k: String = str(c.get("k", ""))
	if k == "card":
		var cid = c.get("id")
		var offer_arr: Array = (o as Dictionary).get("offer", [])
		if cid == null or not offer_arr.has(cid):
			return "That card is not offered."
		(run.deck as Array).append({"id": cid, "up": false})
	elif k == "up":
		var idx = c.get("i")
		if idx == null or int(idx) < 0 or int(idx) >= (run.deck as Array).size():
			return "No such card."
		var d: Dictionary = (run.deck as Array)[int(idx)]
		if bool(d.get("up", false)):
			return "That card is already stronger."
		d.up = true
	elif k == "cut":
		var idx2 = c.get("i")
		if idx2 == null or int(idx2) < 0 or int(idx2) >= (run.deck as Array).size():
			return "No such card."
		var no = cut_why(run)
		if no != null:
			return no
		(run.deck as Array).remove_at(int(idx2))
		run.cut = true
	elif k != "skip":
		return "No such move."
	(o as Dictionary).card = false
	return null


static func cut_why(run: Dictionary):
	if bool(run.get("cut", false)):
		return "You have thrown a card out already in this run."
	if (run.deck as Array).size() <= int(data().get("MINDECK", 9)):
		return "A deck needs %d cards." % int(data().get("MINDECK", 9))
	return null


static func spend(run: Dictionary, k: String, n: int = 1):
	var stats: Array = data().get("STATS", [])
	if not stats.has(k):
		return "No such number."
	var attrs: Dictionary = run.attrs
	var now: int = int(attrs.get(k, 0))
	if n > 0 and (int(run.points) < n or now + n > int(data().get("MAXPT", 6))):
		return "No points left." if int(run.points) < n else "That number is as high as it goes."
	if n < 0 and now + n < 0:
		return "Nothing to take back."
	attrs[k] = now + n
	run.points = int(run.points) - n
	return null


static func perk(run: Dictionary, name: String):
	var o = run.get("owe")
	if o == null or not bool((o as Dictionary).get("perk", false)):
		return "No perk to pick now."
	run.perks = [name]
	(o as Dictionary).perk = false
	return null


static func ready(run: Dictionary) -> bool:
	var o = run.get("owe")
	if o == null:
		return true
	var od: Dictionary = o
	return not bool(od.get("card", false)) and not bool(od.get("perk", false))


static func next(run: Dictionary) -> Dictionary:
	if ready(run):
		run.owe = null
	return run
