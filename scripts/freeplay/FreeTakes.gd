extends RefCounted
## PRACTICE1 (S604, his first ask: "a platform where i can move the player and test the animations"): every take the room can
## play. The game's own clips are in each boxer's AnimationPlayer already (FightClips.load_into: the Punch PRO pack, the
## step takes, the reactions, LIVEGUARD's waiting takes ...). The takes we own that live OUTSIDE the repo (the bought packs
## are not committed) are read from their folders on this PC when the panel lists them and added to a boxer only when picked,
## the way the game adds a baked take (FightClips._add_baked: this body's hip height, the floor travel kept beside the clip):
## ActorCore (ACTORCORE1), the Cartwheel lifts (OVERHAND5), the Animo answers the picture runs were made from (pics2d).
##   sources() -> [[label, dir, prefix]]   external() -> [{name, path, source}]   add(bx, name, path) -> bool

const FightClips := preload("res://scripts/fight3d/FightClips.gd")

const SOURCES := [["ActorCore", "E:/FightCamp/packs/actorcore/baked", "ac_"], ["Cartwheel", "E:/FightCamp/packs/cartwheel", "cw_"],
	["Picture runs (Animo)", "E:/FightCamp/wt_tmp/animo_baked", "an_"], ["Picture holds", "res://assets/anim/baked/holds", "hd_"]]
## the overhand his Q-419/420 put in the game's pictures: the World Class Boxing lift (OVERHAND5, "wcb2")
const OVERHAND_RES := "E:/FightCamp/packs/cartwheel/wcb2/oh/animo_Overhand.res"
const OVERHAND := "x_overhand"
const MAX_FILES := 400

static var _cache: Array = []


static func external() -> Array:
	if not _cache.is_empty():
		return _cache
	for s in SOURCES:
		var found: Array = []
		_scan(str(s[1]), "", found)
		for rel in found:
			var stem := str(rel).trim_suffix(".res").replace("/", "_").replace("animo_", "").to_lower()
			_cache.append({"name": str(s[2]) + stem, "path": str(s[1]).path_join(str(rel)), "source": str(s[0])})
	return _cache


static func _scan(dir: String, rel: String, out: Array) -> void:
	var here := dir.path_join(rel) if rel != "" else dir
	if not DirAccess.dir_exists_absolute(here) or out.size() >= MAX_FILES:
		return
	for f in DirAccess.get_files_at(here):
		if str(f).ends_with(".res"):
			out.append(rel.path_join(str(f)) if rel != "" else str(f))
	for d in DirAccess.get_directories_at(here):
		_scan(dir, rel.path_join(str(d)) if rel != "" else str(d), out)


## The take on this boxer (once); false when its file is not on this PC.
static func add(bx: Dictionary, name: String, path: String) -> bool:
	var ap: AnimationPlayer = bx["ap"]
	if ap.has_animation(name):
		return true
	if not FileAccess.file_exists(path):
		return false
	var skel: Skeleton3D = bx["skel"]
	var prefix := str(ap.get_node(ap.root_node).get_path_to(skel))
	return FightClips._add_baked(ap.get_animation_library(""), skel, prefix, name, path)


static func path_of(name: String) -> String:
	if name == OVERHAND:
		return OVERHAND_RES
	for e in external():
		if str(e["name"]) == name:
			return str(e["path"])
	return ""
