extends RefCounted
## Puncher's Chance screen (MMAPORT3, S607): where the nine HUD pieces sit - the page's hud_layout.json format (web/hudedit.mjs):
## {version 1, frame [1920, 1080], pieces: {id: {x, y, w, h, s, hidden}}, saved}, 1920x1080 frame coordinates (x y w h before the
## scale s). The game reads user://hud_layout.json first (the player's own edits, written at once by EDIT HUD), else the shipped
## res://assets/data/fight_hud_layout.json (kept equal to proto/mmaduel/web/hud_layout.json by tests/mmaduel_data_sync_test.gd).
## A piece the layout does not name sits where the page puts it (DEFAULTS; the v15 rules grow the panels one row).

const TX := preload("res://scripts/ui/mmaduel/PCText.gd")
const SHIPPED := "res://assets/data/fight_hud_layout.json"
const USER := "user://hud_layout.json"
const GRID := 4
const MIN := 40


## the page's own boxes (mmaduel.css), frame coordinates; v15: the panels 162 high, the stage's corner boxes 32 lower.
## MMAPORT4: the look C plates of page v0.607.3 (.pan 720 x 132 at 14 / 10, #mid 400 wide at 760)
static func defaults(v15: bool) -> Dictionary:
	var ph: float = 162.0 if v15 else 132.0
	return {"pYou": Rect2(14, 10, 720, ph), "mid": Rect2(760, 10, 400, ph), "pHim": Rect2(1186, 10, 720, ph),
		"badge": Rect2(24, 190, 900, 34), "flog": Rect2(24, 232, 440, 362),   # HUDCLEAN1: a slim position line; S617 (his "Log always open"): the log stands open at the left of the picture
		"hdr": Rect2(24, 648, 1872, 30), "left": Rect2(20, 686, 560, 384), "rows": Rect2(596, 686, 772, 378), "right": Rect2(1380, 686, 520, 384)}


static func empty() -> Dictionary:
	return {"version": 1, "frame": [1920, 1080], "pieces": {}, "saved": 0}


static func read(path: String) -> Dictionary:
	if not FileAccess.file_exists(path):
		return {}
	var v = JSON.parse_string(FileAccess.get_file_as_string(path))
	if typeof(v) != TYPE_DICTIONARY or typeof(v.get("pieces")) != TYPE_DICTIONARY:
		return {}
	return v


## the layout the game starts with: the player's own file, else the shipped one, else none
static func load_layout(user_path: String = USER, shipped: String = SHIPPED) -> Dictionary:
	var u: Dictionary = read(user_path)
	if not u.is_empty():
		return clean(u)
	var s: Dictionary = read(shipped)
	return clean(s) if not s.is_empty() else empty()


## only the nine known pieces, numbers as numbers
static func clean(L: Dictionary) -> Dictionary:
	var out: Dictionary = empty()
	out.saved = L.get("saved", 0)
	for pc in TX.PIECES:
		var p = L.pieces.get(pc[0])
		if typeof(p) == TYPE_DICTIONARY and p.has("x") and p.has("y"):
			out.pieces[pc[0]] = {"x": float(p.x), "y": float(p.y), "w": float(p.get("w", 100)), "h": float(p.get("h", 100)),
				"s": float(p.get("s", 1.0)), "hidden": bool(p.get("hidden", false))}
	return out


static func save(L: Dictionary, path: String = USER) -> bool:
	L.saved = int(Time.get_unix_time_from_system() * 1000.0)
	var f := FileAccess.open(path, FileAccess.WRITE)
	if f == null:
		return false
	f.store_string(JSON.stringify(L, " "))
	f.close()
	return true


## the box a piece has now: its layout entry, else its default
static func rect_of(L: Dictionary, id: String, v15: bool) -> Rect2:
	var p = L.pieces.get(id)
	if p == null:
		return defaults(v15)[id]
	return Rect2(p.x, p.y, p.w, p.h)


## put every piece where the layout says (position, size, scale, hidden)
static func apply(holders: Dictionary, L: Dictionary, v15: bool) -> void:
	for pc in TX.PIECES:
		var id: String = pc[0]
		var h: Control = holders.get(id)
		if h == null:
			continue
		var r: Rect2 = rect_of(L, id, v15)
		var p = L.pieces.get(id)
		h.position = r.position
		h.size = r.size
		h.scale = Vector2.ONE * (float(p.s) if p != null else 1.0)
		h.visible = not (p != null and p.hidden)


static func snap(v: float, free: bool, on: bool) -> float:
	return float(roundi(v / GRID) * GRID) if on and not free else float(roundi(v))
