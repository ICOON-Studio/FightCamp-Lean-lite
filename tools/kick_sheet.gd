extends SceneTree
## KICKCLIPS2 (S596): every kick / knee / elbow / takedown clip he already owned (ops/research/KICKCLIPS1_BATCH.md) played on
## OUR boxer by the game's own retarget (RkRetarget, the route the kick pictures use), raw: no modifiers, no turn, no mirror.
## For each take: 8 moments from a fixed side camera saved as PNGs (python tools/kick_sheet.py joins them into one sheet), and
## the kick_probe numbers (which foot rises, how high, the standing foot's slide, the hips' travel) printed as KSHEET lines.
## A PAIR take (name ends _attacker) puts its _victim take on the second boxer, placed where the attacker stands (Mixamo pairs
## share one origin). The other takes leave the second boxer standing in his guard as a target.
##   python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . --windowed --resolution 960x540 \
##       --script res://tools/kick_sheet.gd -- out=E:/FightCamp/tmp/kickclips2 [takes=kicks/body_kick,grapple/throw_attacker]

const Stage := preload("res://scripts/fight3d/FightStage.gd")
const FightClips := preload("res://scripts/fight3d/FightClips.gd")
const RkRetarget := preload("res://scripts/fight3d/RkRetarget.gd")
const Orbit := preload("res://tools/clip_orbit.gd")
const ALL := ["kicks/body_kick", "kicks/roundhouse", "kicks/roundhouse_rear", "kicks/head_kick", "kicks/spin_back_kick",
	"kicks/side_kick", "kicks/knee", "kicks/knee_short", "kicks/flying_knee_punch", "kicks/elbow", "kicks/elbow_cross",
	"kicks/mma_idle", "kicks/low_kick", "kicks/teep", "grapple/takedown_gnp_attacker", "grapple/takedown_stand_attacker",
	"grapple/throw_attacker", "grapple/grab_slam"]
const MOMENTS := 8

var st: Node3D
var cam: Camera3D


func _arg(key: String, def: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(key + "="):
			return str(a).substr(key.length() + 1)
	return def


func _w(skel: Skeleton3D, bone: String) -> Vector3:
	return skel.global_transform * skel.get_bone_global_pose(skel.find_bone(bone)).origin


func _clip(bx: Dictionary, path: String, nm: String) -> Animation:
	var skel: Skeleton3D = bx["skel"]
	var ap: AnimationPlayer = bx["ap"]
	var anim := RkRetarget.build(skel, path, 0.0, 999.0, true)
	if anim == null:
		return null
	var prefix := str(ap.get_node(ap.root_node).get_path_to(skel))
	for t in anim.get_track_count():
		anim.track_set_path(t, NodePath("%s:%s" % [prefix, str(anim.track_get_path(t))]))
	var lib: AnimationLibrary = ap.get_animation_library("")
	if lib.has_animation(nm):
		lib.remove_animation(nm)
	lib.add_animation(nm, anim)
	return anim


func _seek(bx: Dictionary, nm: String, t: float) -> void:
	var ap: AnimationPlayer = bx["ap"]
	ap.play(nm)
	ap.seek(t, true)


func _initialize() -> void:
	FightClips.untouched = true
	var out := _arg("out", "E:/FightCamp/tmp/kickclips2")
	DirAccess.make_dir_recursive_absolute(out)
	var takes: Array = Array(_arg("takes", ",".join(ALL)).split(","))
	st = Stage.new()
	root.add_child(st)
	await process_frame
	st.setup({"glb": "res://assets/models/metahuman/mh_boxer_02.glb", "corner": "red", "stance": "orthodox"},
		{"glb": "res://assets/models/metahuman/mh_boxer_01.glb", "corner": "blue", "stance": "orthodox"})
	await process_frame
	st.set_process(false)
	var a: Dictionary = st.boxers[0]
	var b: Dictionary = st.boxers[1]
	for bx in [a, b]:
		Orbit.strip_modifiers(bx["skel"])
	var node_a: Node3D = a["node"]
	var node_b: Node3D = b["node"]
	var fwd := (node_a.global_transform.basis.z * Vector3(1, 0, 1)).normalized()
	var side := fwd.cross(Vector3.UP).normalized()
	# the target man stands at kicking range (1.25 m from the kicker's hips line), facing him; the stage's own spacing is a
	# punching range and every kick passed through him
	var b_home := node_b.global_transform
	b_home.origin = node_a.global_position + fwd * float(_arg("range", "1.25"))
	cam = Camera3D.new()
	cam.fov = 40.0
	root.add_child(cam)
	cam.current = true
	for take in takes:
		var nm := str(take).get_file()
		var path := "res://assets/anim/%s_mixamo.fbx" % take
		var anim: Animation = null
		if str(take).ends_with(".res"):   # a baked take on our rig (takes=E:/.../animo_lowcut-r.res), added the game's way
			nm = nm.get_basename().replace("animo_", "").replace("-", "_")
			var ap_a: AnimationPlayer = a["ap"]
			if FightClips._add_baked(ap_a.get_animation_library(""), a["skel"], str(ap_a.get_node(ap_a.root_node).get_path_to(a["skel"])), "ks_" + nm, str(take)):
				anim = ap_a.get_animation("ks_" + nm)
		else:
			anim = _clip(a, path, "ks_" + nm)
		if anim == null:
			print("KSHEET MISSING ", take)
			continue
		var pair := nm.ends_with("_attacker")
		var vic: Animation = null
		if pair:
			# vflip=1: the victim's root turned half round about the shared origin (S596: as authored-same-facing the attacker
			# shot away from him)
			node_b.global_transform = node_a.global_transform
			if _arg("vflip", "0") == "1":
				node_b.rotate_y(PI)
			vic = _clip(b, path.replace("_attacker", "_victim"), "ks_vic")
			if vic != null and _arg("align", "0") == "1":
				# align=1: at the contact moment (contact= share of the take, default 0.4) move the victim flat so his hips
				# sit between the attacker's hands - the pair takes do not share an origin on our rig
				var tc := anim.length * float(_arg("contact", "0.4"))
				_seek(a, "ks_" + nm, tc)
				_seek(b, "ks_vic", minf(tc, vic.length))
				var sa: Skeleton3D = a["skel"]
				var hands := (_w(sa, "LeftHand") + _w(sa, "RightHand")) * 0.5
				var vh0 := _w(b["skel"], "Hips")
				node_b.global_position += Vector3(hands.x - vh0.x, 0.0, hands.z - vh0.z)
				print("KSHEET %s aligned: victim moved %.2f m at %.2f s" % [nm, Vector2(hands.x - vh0.x, hands.z - vh0.z).length(), tc])
		else:
			node_b.global_transform = b_home
			(b["ap"] as AnimationPlayer).stop()
			(b["skel"] as Skeleton3D).reset_bone_poses()   # the last pair's victim must not stay lying in the next take
		var skel: Skeleton3D = a["skel"]
		_seek(a, "ks_" + nm, 0.0)
		var hips0 := _w(skel, "Hips")
		var f0 := {"Left": _w(skel, "LeftFoot"), "Right": _w(skel, "RightFoot")}
		var n := int(anim.length * 30.0)
		var hi := {"Left": -1.0, "Right": -1.0}
		var hi_t := {"Left": 0.0, "Right": 0.0}
		var hips_far := 0.0
		var mid := Vector3.ZERO
		for k in n + 1:
			_seek(a, "ks_" + nm, float(k) / 30.0)
			for s in ["Left", "Right"]:
				var y := _w(skel, s + "Foot").y - (f0[s] as Vector3).y
				if y > float(hi[s]):
					hi[s] = y
					hi_t[s] = float(k) / 30.0
			var h := _w(skel, "Hips")
			mid += h
			hips_far = maxf(hips_far, Vector2(h.x - hips0.x, h.z - hips0.z).length())
		mid /= float(n + 1)
		var kick := "Left" if float(hi["Left"]) > float(hi["Right"]) else "Right"
		var stand := "Right" if kick == "Left" else "Left"
		var slide := 0.0
		for k in n + 1:
			_seek(a, "ks_" + nm, float(k) / 30.0)
			var fs := _w(skel, stand + "Foot") - (f0[stand] as Vector3)
			slide = maxf(slide, Vector2(fs.x, fs.z).length())
		print("KSHEET %s len %.2f s | %s foot up %.2f m at %.2f s | standing foot slides %.2f m | hips travel %.2f m%s" % [nm,
			anim.length, kick, hi[kick], hi_t[kick], slide, hips_far, " | PAIR" if pair else ""])
		var centre := Vector3(mid.x, 1.0, mid.z)
		if pair:   # frame both men: the attacker's mean hips and the victim's at the take's middle
			_seek(b, "ks_vic", vic.length * 0.5)
			var vh := _w(b["skel"], "Hips")
			centre = (centre + Vector3(vh.x, 1.0, vh.z)) * 0.5
		if not pair:
			centre = (Vector3(mid.x, 1.0, mid.z) + Vector3(node_b.global_position.x, 1.0, node_b.global_position.z)) * 0.5
		# the kicker's open side (his chest to the camera), close enough to stay inside the ropes (the crowd blocked 5 m)
		# flip=1: the camera on the kicker's OTHER side (his back in a rear-leg round kick: what the game camera sees of YOUR man)
		cam.global_position = centre - side * 3.9 * (-1.0 if _arg("flip", "0") == "1" else 1.0) + Vector3.UP * 0.95   # above the top rope (S596: at 1.2 m the rope hid every head)
		cam.look_at(centre, Vector3.UP)
		for m in MOMENTS:
			# from= / to= (shares of the take, default the whole take): the 8 moments inside one window, to see a fast part
			var t := anim.length * lerpf(float(_arg("from", "0")), float(_arg("to", "1")), float(m) / float(MOMENTS - 1))
			_seek(a, "ks_" + nm, t)
			if vic != null:
				_seek(b, "ks_vic", minf(t, vic.length))
			await process_frame
			await RenderingServer.frame_post_draw
			root.get_viewport().get_texture().get_image().save_png(out.path_join("%s_%d.png" % [nm, m]))
	print("KSHEET done")
	quit(0)
