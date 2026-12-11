extends SceneTree
## ARMSTRAIGHT1 (S615, TASK_ARMSTRAIGHT1's VISUAL gate): Puncher's Chance's own fight camera on the pictures the one red
## test reads - a landed jab or cross whose elbow folded - before and after the fix, 1920x1080 on the never-shown desktop.
## The pair, the seed, the rounds and the plan are the test's own (player2_test: mh_boxer_12 red v mh_boxer_07 blue, seed 7,
## two 30 s rounds through Player2 at 60 Hz), so the four frames are the same run's own four. The lens is the game's
## (PC3DCam.place: the owner's pick B, the ropes faded as the fight fades them), both men head to feet - every still is
## checked (STILL_FRAMING) and one close crop of the punching arm is taken from the same picture.
##   <tag>_<n>_<take>.png        the contact picture (the test's own ARMSTRAIGHT picture)
##   <tag>_<n>_<take>_arm.png    the arm of that picture, close
##   sheet_<tag>_<n>.png         all ten landed straights of the run, for the before/after sheet
##   film/<tag>_NNNN.png         30 a second over FILM_FROM..FILM_TO (a landed jab and a cross in it), for the mp4
##   report.json                 each picture's take, its straightness, where both men are and whether it is inside
##   python tools/hidden_desktop.py run --timeout=2400 --log=<f> <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --fixed-fps 60 --script res://tools/armstraight1_stills.gd -- <out_dir> tag=before|after [targets=...]

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const Player2 := preload("res://scripts/fight3d/v2/Player2.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const RS := preload("res://scripts/rules/RoundScript.gd")
const Match := preload("res://tests/player2_match.gd")
const R := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const PC3DCam := preload("res://scripts/ui/mmaduel/PC3DCam.gd")

const W := 1920
const H := 1080
const HZ := 60.0
const SEED := 7              # player2_test's own seed, rounds and bodies: the same ten landed straights
const ROUNDS := 2
const AT_S := 0.02           # a contact is the one the table names within this
const CROP_M := 0.30         # the arm crop covers this much of the world either side of the arm's line
const FILM_FROM := 2.0       # 10 s of the run (a landed jab at 2.7 s and a cross at 11.4 s)
const FILM_TO := 12.0
const FILM_EVERY := 2        # of the 60 Hz frames: 30 a second
const FILM_W := 960
const FILM_H := 540
const BONES := ["Hips", "Head", "Chest", "UpperChest", "LeftHand", "RightHand", "LeftLowerArm", "RightLowerArm",
	"LeftUpperArm", "RightUpperArm", "LeftToes", "RightToes", "LeftFoot", "RightFoot"]
## The four the table names (player2_test -- arms: the least straight of the ten) - the same four in the after run.
const DEFAULT_TARGETS := ["t=11.38:who=a:take=pro_right_cross_hard_ft", "t=27.87:who=a:take=pro_left_jab_a",
	"t=54.55:who=a:take=pro_left_jab_b", "t=57.87:who=b:take=pro_left_jab_a"]

var out := "docs/armstraight1"
var tag := "before"
var targets: Array = []      # [{t, who, take}]
var st: Node3D
var vp: SubViewport
var shown: Array = [{}, {}]
var rows: Array = []         # every landed straight of the run
var shots: Array = []        # the four, as shot
var hunts: Array = []        # targets still to be shot
var film_n := 0


func _arg(key: String, def: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(key + "="):
			return str(a).substr(key.length() + 1)
	return def


func _w(i: int, bone: String) -> Vector3:
	return (st.boxers[i]["skel"] as Skeleton3D).global_transform * (shown[i].get(bone, Vector3.ZERO) as Vector3)


## One target as "t=11.38:who=a:take=pro_right_cross_hard_ft" -> {t, who, take}.
func _target(s: String) -> Dictionary:
	var out_t := {"t": 0.0, "who": "", "take": ""}
	for part in s.split(":"):
		var kv := part.split("=")
		if kv.size() == 2:
			if kv[0] == "t":
				out_t["t"] = float(kv[1])
			else:
				out_t[str(kv[0])] = str(kv[1])
	return out_t


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	if not args.is_empty() and not str(args[0]).contains("="):
		out = str(args[0])
	tag = _arg("tag", "before")
	var want := _arg("targets", "")
	targets = (Array(want.split(",")) if want != "" else DEFAULT_TARGETS).map(func(s): return _target(str(s)))
	for k in targets.size():      # the same shot names in the before and the after run
		(targets[k] as Dictionary)["n"] = k + 1
	hunts = targets.duplicate(true)
	DirAccess.make_dir_recursive_absolute(out)
	DirAccess.make_dir_recursive_absolute(out.path_join("film"))
	root.size = Vector2i(W, H)
	Player2.force = true
	FightClips.untouched = true
	vp = SubViewport.new()
	vp.size = Vector2i(W, H)
	vp.msaa_3d = Viewport.MSAA_4X
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	st = Stage.new()
	vp.add_child(st)
	await process_frame
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_12.glb", "corner": "red"},
		{"glb": "res://assets/models/metahuman/mh_boxer_07.glb", "corner": "blue"})
	if st.v2 == null:
		print("ARMSTRAIGHT1_STILLS FAIL the v2 player was not built")
		quit(1)
		return
	for i in 2:
		var sk: Skeleton3D = st.boxers[i]["skel"]
		var ids: Array = BONES.map(func(b): return sk.find_bone(str(b)))
		var d: Dictionary = shown[i]
		sk.skeleton_updated.connect(func() -> void:
			for k in BONES.size():
				d[BONES[k]] = sk.get_bone_global_pose(int(ids[k])).origin)
	for f in 40:
		await process_frame
	await _run()
	_report()
	print("ARMSTRAIGHT1_STILLS %s done: %d shot of %d targets, %d landed straights, %d film frames" % [tag, shots.size(), targets.size(), rows.size(), film_n])
	quit(0)


func _run() -> void:
	var p2: Node = st.v2
	for rn in ROUNDS:
		var t0 := float(rn) * 30.0
		var round := {"n": 1, "won": rn % 2 == 0, "mine": 60.0, "theirs": 55.0, "corner": "", "lines": []}
		var beats: Array = RS.build(round, "Slugger", "Boxer", 30.0, SEED + rn)["beats"]
		for b in beats:
			b["t"] = float(b["t"]) + t0
		p2.queue(beats, t0, t0 + 30.0)
		var seen: int = (p2.contacts as Array).size()
		var n := 0
		var t := t0
		while t < t0 + 30.0:
			PC3DCam.place(st, 0, 0.0)     # the game's own lens for the frame about to be processed and drawn
			p2.clock(t, true)
			await process_frame
			n += 1
			while seen < (p2.contacts as Array).size():
				var c: Dictionary = p2.contacts[seen]
				seen += 1
				if str(c["result"]) == "lands" and R.is_straight(str(c["move"])):
					await _straight(p2, c)   # the same picture player2_test reads its straightness on
			if t >= FILM_FROM and t <= FILM_TO and n % FILM_EVERY == 0:
				_film()
			t += 1.0 / HZ
		for f in 20:
			await process_frame


## One landed straight: its straightness (the test's own measure), its picture saved, the arm cropped, the framing read.
## True when it was one of the four the table names.
func _straight(p2: Node, c: Dictionary) -> bool:
	var hitter := 0 if str(c["who"]) == "a" else 1
	var hand: String = st.hand_of(hitter, str((p2.db["rows"].get(str(c["take"]), {}) as Dictionary).get("hand", "LeftHand")))
	var row := {"n": rows.size() + 1, "t": float(c["t"]), "who": str(c["who"]), "move": str(c["move"]), "take": str(c["take"]),
		"straight": Match.straight(self, hitter, hand), "hitter": hitter, "hand": hand}
	rows.append(row)
	var img: Image = vp.get_texture().get_image()
	DirAccess.make_dir_recursive_absolute(out.path_join("sheet"))
	var tile := img.duplicate()
	tile.resize(FILM_W, FILM_H, Image.INTERPOLATE_BILINEAR)
	tile.save_png(out.path_join("sheet/sheet_%s_%02d.png" % [tag, int(row["n"])]))
	var hit := -1
	for k in hunts.size():
		var w: Dictionary = hunts[k]
		if absf(float(w["t"]) - float(c["t"])) <= AT_S and str(w["who"]) == str(c["who"]) and str(w["take"]) == str(c["take"]):
			hit = k
	if hit < 0:
		print("ARMSTRAIGHT1_STILLS straight %d t %.2f %s %s %.0f%% (not a target)" % [int(row["n"]), float(c["t"]), str(c["who"]), str(c["take"]), float(row["straight"]) * 100.0])
		return false
	var w2: Dictionary = hunts[hit]
	var name := "%s_%d_%s" % [tag, int(w2["n"]), str(c["take"])]
	img.save_png(out.path_join(name + ".png"))
	img.get_region(_crop(hitter, hand)).save_png(out.path_join(name + "_arm.png"))
	var framed := _framed()
	row["file"] = name + ".png"
	row["arm_file"] = name + "_arm.png"
	row["framed"] = framed.is_empty()
	row["bad"] = framed
	shots.append(row)
	hunts.remove_at(hit)
	print("ARMSTRAIGHT1_STILLS shot %s t %.2f %s %s %.0f%%%s" % [name, float(c["t"]), str(c["who"]), str(c["take"]), float(row["straight"]) * 100.0,
		"" if framed.is_empty() else " (FRAMING %s)" % "; ".join(PackedStringArray(framed))])
	return true


## The close crop on the punching arm: the shoulder, elbow, wrist and glove front of that picture, from the same image.
func _crop(hitter: int, hand: String) -> Rect2i:
	var side := hand.trim_suffix("Hand")
	var cam: Camera3D = st.camera
	var lo := Vector2(99999.0, 99999.0)
	var hi := Vector2(-99999.0, -99999.0)
	var pts: Array = [_w(hitter, side + "UpperArm"), _w(hitter, side + "LowerArm"), _w(hitter, hand), st.glove_front(hitter, hand)]
	for k in pts.size():
		var p: Vector3 = pts[k]
		for d in 8:
			var a := TAU * float(d) / 8.0
			var s := cam.unproject_position(p + Vector3(cos(a) * CROP_M, 0.0, sin(a) * CROP_M))
			lo = Vector2(minf(lo.x, s.x), minf(lo.y, s.y))
			hi = Vector2(maxf(hi.x, s.x), maxf(hi.y, s.y))
	var r := Rect2i(Vector2i(lo.floor()), Vector2i((hi - lo).ceil()))
	var rx := maxi(r.position.x, 0)
	var ry := maxi(r.position.y, 0)
	var rw := mini(r.size.x, W - rx)
	var rh := mini(r.size.y, H - ry)
	return Rect2i(rx, ry, maxi(rw, 8), maxi(rh, 8))


## Both men head to feet (and their gloves) inside the picture: the empty list, or where a joint fell out.
func _framed() -> Array:
	var bads: Array = []
	for i in 2:
		for p in [["Head", 0.14], ["LeftToes", -0.06], ["RightToes", -0.06], ["LeftHand", 0.0], ["RightHand", 0.0]]:
			var s: Vector2 = (st.camera as Camera3D).unproject_position(_w(i, str(p[0])) + Vector3.UP * float(p[1]))
			if s.x < 4.0 or s.x > W - 4.0 or s.y < 4.0 or s.y > H - 4.0:
				bads.append("%s %s at %s" % [["red", "blue"][i], str(p[0]), str(s.round())])
	return bads


func _film() -> void:
	var img: Image = vp.get_texture().get_image()
	img.resize(FILM_W, FILM_H, Image.INTERPOLATE_BILINEAR)
	img.save_png(out.path_join("film/%s_%04d.png" % [tag, film_n]))
	film_n += 1


func _report() -> void:
	var f := FileAccess.open(out.path_join("report_%s.json" % tag), FileAccess.WRITE)
	var clean: Array = []
	for r in rows:
		var c: Dictionary = r.duplicate()
		c.erase("hitter")
		c.erase("hand")
		clean.append(c)
	f.store_string(JSON.stringify({"tag": tag, "targets": targets, "rounds": ROUNDS, "seed": SEED,
		"straight_min": Match.STRAIGHT_MIN, "shots": shots.size(), "straights": clean}, " "))
	f.close()
