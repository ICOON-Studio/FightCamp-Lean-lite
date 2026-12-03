extends "res://tools/pics2d_anim.gd"
## FILMANIM1 (S596, ops/research/TASK_FILMANIM1.md): A LANDED PUNCH THAT IS SEEN TO LAND. The video critic (Gemini, S596:
## "landed punches do not read as landed ... near-zero physical reaction", the body jab "produces no doubling-over") was
## right on the frames: the landed runs play the v2 library's short reactions (pics2d_set.REACT), entered part-way, so the
## four frames after the contact show a small tilt. This is pics2d_anim.gd with ONE change: the hit man plays a reaction
## from the bought Animo pack (baked onto our boxer by tools/animo_bake.gd, outside the repo), timed by the same rule
## (the head furthest ChoreoRules.react_peak_s after the contact). Same camera, offsets, gate, masks and solo layers, so
## the run's frames keep their names and times and replace the old ones one for one.
##   ... --script res://tools/pics2d_anim_react.gd -- <out_dir> art=toon set=m south=blue layers=1 solo=1 range=<1|2|3>
##       only=<runs> [react=<fam>:<Take>@<peak_s>,...] [animo=<dir>]
## <peak_s> = when the take's head is furthest back (pics2d_anim_ans.gd cand= prints it as the contact).

const ANIMO_DIR := "E:/FightCamp/wt_tmp/animo_baked"
## Chosen on the candidate sheets (docs/FILMANIM1_RESULT.md step 1): a straight snaps the head back, a hook turns it, a
## body shot folds the man forward.
const REACT_DEF := {
	"jab": ["Get_Hit_Type02_Head", 0.25], "cross": ["Get_Hit_Type03_Head", 0.40],
	"lead_hook": ["Get_Hit_Type04_Head_R", 0.28], "rear_hook": ["Get_Hit_Type06_Head_L", 0.32],
	"lead_uppercut": ["Get_Hit_Type03_Head", 0.40], "rear_uppercut": ["Get_Hit_Type03_Head", 0.40],
	"body_jab": ["Get_Hit_Type11_Upperbody", 0.35], "body_cross": ["Get_Hit_Type11_Upperbody", 0.35],
	"body_hook": ["Get_Hit_Type11_Upperbody", 0.35]}


func _react_of(fam: String) -> Array:
	for spec in _arg("react", "").split(",", false):
		if str(spec).get_slice(":", 0) == fam:
			var rest := str(spec).get_slice(":", 1)
			return [rest.get_slice("@", 0), float(rest.get_slice("@", 1)) if rest.contains("@") else 0.3]
	return REACT_DEF.get(fam, [])


func _plan(who: int, b: Dictionary, fam: String, res: String) -> Dictionary:
	var pl: Dictionary = super(who, b, fam, res)
	if res != "landed":
		return pl
	var re := _react_of(fam)
	if re.is_empty():
		return pl
	var clip := _load_take(1 - who, str(re[0]))
	if clip == "":
		return pl
	var sp := float(_arg("speed", "1"))   # the run ends 0.30 s after the contact: a faster take is back near guard by then
	if sp > 1.01:
		clip = _fast(1 - who, clip, sp)
	pl["ans"] = clip
	pl["ans_t"] = 1.0 / 60.0
	pl["ans_from"] = maxf(0.0, float(re[1]) / sp - R.react_peak_s(fam))
	pl["t0"] = minf(float(pl["punch_t"]), float(pl["ans_t"]))
	print("REACT %s %s -> %s from %.2f s" % [["red", "blue"][who], fam, clip, float(pl["ans_from"])])
	return pl


## A copy of the take played sp times faster (every key time / sp): the after-film critic (S596) saw the hit man held
## leaning back on the run's last frame, then snapping to guard - the run's frames end 0.30 s after the contact.
func _fast(who: int, clip: String, sp: float) -> String:
	var name := "%s_x%d" % [clip, int(round(sp * 10.0))]
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var lib: AnimationLibrary = ap.get_animation_library("")
	if not lib.has_animation(name):
		var a: Animation = lib.get_animation(clip).duplicate(true)
		for t in a.get_track_count():
			for k in a.track_get_key_count(t):
				a.track_set_key_time(t, k, a.track_get_key_time(t, k) / sp)
		a.length = a.length / sp
		lib.add_animation(name, a)
	return name


## The baked take on one boxer's player (a mirrored man gets it mirrored, as pics2d_anim_ans._add_animo does).
func _load_take(who: int, take: String) -> String:
	var clip := "animo_" + take
	var ap: AnimationPlayer = stage.boxers[who]["ap"]
	var skel: Skeleton3D = stage.boxers[who]["skel"]
	if ap.has_animation(clip):
		return clip
	var path := _arg("animo", ANIMO_DIR).path_join(clip + ".res")
	if not FileAccess.file_exists(path):
		print("REACT no baked take %s (tools/animo_bake.gd takes=%s)" % [path, take])
		return ""
	FightClips._add_baked(ap.get_animation_library(""), skel, str(ap.get_node(ap.root_node).get_path_to(skel)), clip, path)
	if ap.has_animation(clip) and bool(stage.boxers[who].get("south", false)):
		var lib: AnimationLibrary = ap.get_animation_library("")
		var m: Animation = MirrorClip.mirror(lib.get_animation(clip), skel, MirrorClip._plane(skel))
		if m != null:
			lib.remove_animation(clip)
			lib.add_animation(clip, m)
	return clip if ap.has_animation(clip) else ""
