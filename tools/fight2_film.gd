extends SceneTree
## FIGHT2PORT3C (S621), the VISUAL gate: a WHOLE BOUT of the new fight's real screen (scenes/fight2/Fight2.tscn), played by itself
## (your side picks by Bots.think, the same picks as tools/fight2_stills.gd), filmed by Godot's movie writer from the game's own
## camera. Beside the film a JSON of marks - every beat the 3D was handed, the film's picture it started on and the picture of its
## contact, and every change of place - which tools/fight2_film.gd's sheets are cut from (cut= below prints the ffmpeg frames).
## On the never-shown desktop only, through godot_slot.py:
##   python tools/hidden_desktop.py run --timeout=1800 <godot.exe> --path . --windowed --resolution 1920x1080 --fixed-fps 30
##     --write-movie <out.avi> --script res://tools/fight2_film.gd -- <marks.json> me=kick him=wres seed=21 [secs=600] [mind=amateur] [speed=1]

const SCENE := "res://scenes/fight2/Fight2.tscn"
const Bots := preload("res://scripts/rules/fight2/F2Bots.gd")
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const MDRng := preload("res://scripts/rules/mmaduel/MDRng.gd")
const DIR := "user://fight2_film/"
const PICK_S := 0.6      # your pick, after the buttons open: long enough to see the men wait

var me := "kick"
var him := "wres"
var seed_n := 21
var secs := 600.0
var mind := "amateur"
var speed := 1.0         # SPEED on the screen: the film's own, never the one last saved
var out := "fight2_film.json"
var pic := -2            # the last picture on the film, from 0: this runs before the frame is drawn, on what the one before it showed
var marks: Array = []
var u: Control = null
var _told := 0           # pc.fired read so far
var _wait: Array = []    # marks whose contact is still to come
var _place := ""
var _logged := 0


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("me="):
			me = a.substr(3)
		elif a.begins_with("him="):
			him = a.substr(4)
		elif a.begins_with("seed="):
			seed_n = int(a.substr(5))
		elif a.begins_with("secs="):
			secs = float(a.substr(5))
		elif a.begins_with("speed="):
			speed = float(a.substr(6))
		elif a.begins_with("mind="):
			mind = a.substr(5)
		else:
			out = a
	if DisplayServer.get_name() == "headless":
		print("needs a picture: run it on the hidden desktop")
		quit(1)
		return
	DisplayServer.window_set_flag(DisplayServer.WINDOW_FLAG_BORDERLESS, true)
	DisplayServer.window_set_size(Vector2i(1920, 1080))
	root.size = Vector2i(1920, 1080)
	DirAccess.make_dir_recursive_absolute(DIR)
	process_frame.connect(_tick)
	_main()


func _main() -> void:
	u = load(SCENE).instantiate()
	u.seed_fix = seed_n
	u.save_dir = DIR
	root.add_child(u)
	for i in 5:
		await process_frame
	u.set_speed(speed)
	u.start({"me": me, "him": him, "build": Builds.data().BUILDS[me].duplicate(true), "mind": mind})
	var rng: Dictionary = MDRng.make_rng(seed_n * 31 + 7)
	var n := 0
	while u.s.over == null and pic < secs * 30.0:
		if not u.live:
			await process_frame
			continue
		for i in int(PICK_S * 30.0):
			await process_frame
		u.choose(Bots.think(u.s, rng))
		n += 1
	for i in 30 * 9:   # the last exchange is still being shown when the rules are done
		await process_frame
	var f := FileAccess.open(out, FileAccess.WRITE)
	f.store_string(JSON.stringify({"me": me, "him": him, "seed": seed_n, "picks": n, "pictures": pic, "over": u.s.over, "marks": marks}, " "))
	f.close()
	print("FIGHT2 FILM %s v %s seed %d: %d picks, %d pictures, round %d, over %s, %d marks" % [me, him, seed_n, n, pic, int(u.s.round), str(u.s.over), marks.size()])
	quit(0)


func _tick() -> void:
	pic += 1
	if u == null or u.ring == null or u.ring.pc == null or not u.ring.pc.ready3d():
		return
	var pc = u.ring.pc
	while _told < pc.fired.size():
		var b: Dictionary = pc.fired[_told]
		_told += 1
		var m := {"pic": pic, "kind": b.kind, "who": b.who, "move": b.move, "card": b.get("card", ""), "result": b.result, "def": b.def,
			"big": b.big, "from": b.get("from", ""), "to": b.get("to", ""), "ids": b.get("ids", []), "gap": b.get("gap", ""), "ct": b.ct, "t": pc.t, "hit": -1}
		marks.append(m)
		_wait.append(m)
	for m in _wait.duplicate():
		if pc.t >= float(m.ct) - 0.001:
			m.hit = pic
			m.hips = _hips(pc)
			_wait.erase(m)
	var g = u.ring.s.ground
	var now := "%s %s" % [g.place, g.top] if g != null else ("clinch" if u.ring.s.clinch != null else str(u.ring.s.range)) + (" fence" if u.ring.fence != null else "")
	if now != _place:
		marks.append({"pic": pic, "kind": "place", "from": _place, "to": now, "hit": pic, "t": pc.t})
		_place = now


## hips to hips on the canvas (m)
static func _hips(pc) -> float:
	var a: Vector3 = pc._bone(0, "Hips")
	var b: Vector3 = pc._bone(1, "Hips")
	return snappedf(Vector2(a.x - b.x, a.z - b.z).length(), 0.01)
