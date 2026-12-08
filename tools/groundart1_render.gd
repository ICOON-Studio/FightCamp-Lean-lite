extends "res://tools/pics2d_set.gd"
## GROUNDART1 (S608, ops/research/TASK_GROUNDART1.md) - THE GROUND ON OUR MEN for the fight page: the holds and runs of
## tools/groundart1_runs.gd (the cleaned GrappleMap data) played on the page's own two men (pics2d_set.gd: the game's
## FightStage, set m, the toon look, the same kit, light and orthographic camera size as the standing frames), each frame a
## transparent render_px square like theirs, and the camera MOVES in the frames (owner S608: "i want smooth transition of the
## camera when the fight goes to the ground from top down and the same smoothness when they stand up"):
##   a way down: the standing camera (the saved side camera on the ring spot) until the last MOVE_S, then one eased move to
##     straight above the pair (TOP), landing as they land in the hold;
##   on the ground: straight above, the camera easing from the start position's framing to the end's (no cut);
##   a way up: the reverse - from straight above back to the standing camera over the first MOVE_S, the men ending where the
##     standing pictures stand them.
## Straight above, the man underneath lies along the picture with his head to his own corner's side (blue to the left of the
## page, red to the right). The floor of each frame (where the canvas lies in that camera: the page draws its mat there) and
## the camera's progress (the page slides the arena picture by it) go into <out>/ground_raw.json; a shadow catcher on the
## canvas gives each man his shadow. Nothing in scripts/ is changed.
##   python tools/hidden_desktop.py run --timeout=1800 --log=<f> <godot.exe> --path . --windowed --resolution 1920x1080 \
##       --audio-driver Dummy --fixed-fps 60 --script res://tools/groundart1_render.gd -- <out_dir> art=toon set=m south=blue px=1024 [only=<name>,...]
## Prints GROUNDART1_RENDER wrote=<frames> runs=<n> out_of_frame=<n>.

const Runs := preload("res://tools/groundart1_runs.gd")
const GPose := preload("res://scripts/grapple/GrapplePose.gd")
const GPlayer := preload("res://scripts/grapple/GrapplePlayer.gd")
const GDB := preload("res://scripts/grapple/GrappleMapDB.gd")
const FPS_G := 15.0
const MOVE_S := 1.1          # the camera's move down / up (task: 0.8-1.2 s, eased)
const TOP_LOOK_Y := 0.25
const CAM_OFF := 8.0
const HOLD_N := 7            # a hold's breath: this many frames in, played forth and back by the page
const HOLD_S := 0.8
const BREATH := {"Core": 0.006, "Neck": 0.013, "Head": 0.010, "LeftShoulder": 0.012, "RightShoulder": 0.012}
const MAT_M := 6.6           # the canvas picture: this many metres square, straight above the ring's middle
const CATCHER := """shader_type spatial;
render_mode shadow_to_opacity, cull_disabled, depth_draw_opaque;
void fragment() { ALBEDO = vec3(0.05, 0.06, 0.09); }
"""

var gposes: Array = []       # by stage boxer: 0 red, 1 blue
var glegs: Array = []
var gplayer: Node
var gdb: Array = []
var side_xf := Transform3D.IDENTITY
var side_look := Vector3.ZERO
var raw := {"runs": {}}
var gwrote := 0
var gout := 0


func _run() -> void:
	await _home_guard()
	_aim([0, 1])
	side_xf = cam.global_transform
	side_look = side_xf.origin + -side_xf.basis.z * CAM_OFF
	for i in 2:
		var ap := stage.boxers[i]["ap"] as AnimationPlayer
		ap.speed_scale = 0.0
		var skel := stage.boxers[i]["skel"] as Skeleton3D
		for m in skel.get_children():
			if m is SkeletonModifier3D:
				(m as SkeletonModifier3D).active = false
		var pose: Node = GPose.attach(skel)
		pose.set("ik", false)
		pose.set("step_dt", 1.0 / FPS_G)
		gposes.append(pose)
		var sw := skel.global_transform
		glegs.append((sw * skel.get_bone_global_rest(skel.find_bone("LeftUpperLeg")).origin).distance_to(
			sw * skel.get_bone_global_rest(skel.find_bone("LeftFoot")).origin))
	if stage.v2 != null:
		stage.v2.set_process(false)
		stage.v2.set_physics_process(false)
	gplayer = GPlayer.new()
	gplayer.set("contact", false)
	gplayer.set("paused", true)
	gplayer.set("_place_on", false)
	gplayer.set("_limbs_on", false)
	gplayer.set("step_dt", 1.0 / FPS_G)
	root.add_child(gplayer)
	gdb = Runs.load_db()
	var sh := Shader.new()
	sh.code = CATCHER
	var cm := ShaderMaterial.new()
	cm.shader = sh
	var plane := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(14, 14)
	plane.mesh = pm
	plane.material_override = cm
	plane.position = Vector3(0, 0.002, 0)
	stage.add_child(plane)
	raw["render_px"] = SIZE
	raw["fps"] = FPS_G
	raw["ppm"] = float(SIZE) / cam.size
	var only := _arg("only", "")
	var names: Array = []
	for p in Runs.HOLD:
		names.append("hold_" + str(p))
	names.append_array(Runs.RUNS.keys())
	for name in names:
		if only != "" and not Array(only.split(",")).has(name):
			continue
		for col in ["blue", "red"]:
			await _render(str(name), col)
	if only == "" or only.contains("mat"):
		plane.visible = false
		await _mat()
	var fh := FileAccess.open(out_dir.path_join("ground_raw.json"), FileAccess.WRITE)
	fh.store_string(JSON.stringify(raw))
	fh.close()
	print("GROUNDART1_RENDER wrote=%d runs=%d out_of_frame=%d" % [gwrote, (raw["runs"] as Dictionary).size(), gout])
	quit(0)


## One hold or run with our `col` man on top (at the end of a way down, at the start of the rest).
func _render(name: String, col: String) -> void:
	var is_hold := name.begins_with("hold_")
	var b: Dictionary = Runs.hold(gdb, name.substr(5)) if is_hold else Runs.build(gdb, name)
	var r: Dictionary = {} if is_hold else Runs.RUNS[name]
	var kind := "hold" if is_hold else ("down" if str(r["from"]) == "STAND" else ("up" if str(r["to"]) == "STAND" else "ground"))
	var frames: Array = b["frames"]
	var times: PackedFloat32Array = b["times"]
	if is_hold:
		frames = [frames[0], _breathe(frames[0])]
		times = PackedFloat32Array([0.0, HOLD_S])
	var top: int = int(b["top1"]) if kind == "down" else int(b["top0"])
	var body := [0, 0]   # data man -> stage boxer (0 red, 1 blue)
	body[top] = 1 if col == "blue" else 0
	body[1 - top] = 1 - int(body[top])
	var poses := [gposes[body[0]], gposes[body[1]]]
	for p in gposes:
		p.set("_mem", {})
	gplayer.reset_layers()
	var scale: float = GPlayer.pair_scale(glegs)
	gplayer.play({"frames": frames}, poses, scale, Transform3D.IDENTITY)
	gplayer.play_frames(frames, times)
	var length: float = gplayer.length_s()
	var place := Transform3D.IDENTITY
	if kind == "down":
		place = _stand_place(gplayer.joints_at(0.0), body)
	elif kind == "up":
		place = _stand_place(gplayer.joints_at(length), body)
	if place != Transform3D.IDENTITY:
		gplayer.play({"frames": frames}, poses, scale, place)
		gplayer.play_frames(frames, times)
	var js0: Array = gplayer.joints_at(0.0)
	var js1: Array = gplayer.joints_at(length)
	var top0 := _top_cam(js0, body)
	var top1 := _top_cam(js1, body)
	var n := HOLD_N if is_hold else maxi(2, int(ceil(length * FPS_G)) + 1)
	var rows: Array = []
	for f in n:
		var t := minf(length * f / float(n - 1), length) if is_hold else minf(f / FPS_G, length)
		var e := 1.0
		var tc: Dictionary = top1
		if kind == "down":
			e = _ease(clampf((t - (length - minf(MOVE_S, length))) / minf(MOVE_S, length), 0.0, 1.0))
		elif kind == "up":
			e = 1.0 - _ease(clampf(t / minf(MOVE_S, length), 0.0, 1.0))
			tc = top0
		elif kind == "ground":
			tc = _lerp_cam(top0, top1, _ease(t / maxf(length, 0.001)))
		else:
			tc = top0
		gplayer.seek(t)
		_place_cam(tc, e)
		for w in 3:
			await process_frame
		await RenderingServer.frame_post_draw
		var file := "%s_%s_%02d.png" % [name, col, f]
		sv.get_texture().get_image().save_png(out_dir.path_join(file))
		gwrote += 1
		var js: Array = gplayer.joints_at(t)
		gout += 1 if _outside(js) else 0
		var ms := 0.0
		if is_hold:
			ms = HOLD_S / float(n - 1) * 1000.0
		else:
			ms = (minf((f + 1) / FPS_G, length) - t) * 1000.0 if f + 1 < n else 0.0
		rows.append([file, int(round(maxf(ms, 1.0)))] + _floor(tc) + [snappedf(e, 0.001)])
	var v := {"fr": rows}
	if is_hold:
		var z := {}
		for m in 2:
			z["blue" if int(body[m]) == 1 else "red"] = _joints_px(js0[m])
		v["zones"] = z
	var entry: Dictionary = (raw["runs"] as Dictionary).get(name, {"kind": kind, "from": str(r.get("from", name.substr(5))),
		"to": str(r.get("to", name.substr(5))), "flip": bool(r.get("flip", false)), "what": str(r.get("what", "hold"))})
	entry[col] = v
	raw["runs"][name] = entry
	print("GA_RENDER %s %s frames=%d length=%.2f top=%d body=%s" % [name, col, n, length, top, body])


static func _ease(x: float) -> float:
	return x * x * x * (x * (x * 6.0 - 15.0) + 10.0)   # smootherstep: no jerk at either end


## The hold's breath: the chest, neck and head of both men a centimetre up (the page plays the frames forth and back).
func _breathe(f: Array) -> Array:
	var out: Array = []
	for m in 2:
		var p: PackedVector3Array = (f[m] as PackedVector3Array).duplicate()
		for k in BREATH:
			var j := GDB.joint(k)
			p[j] = p[j] + Vector3(0, float(BREATH[k]) * (1.0 if m == 0 else 0.8), 0)
		out.append(p)
	return out


## The pair on its feet where the standing pictures stand it: its middle on the ring spot, red -> blue along the ring line.
func _stand_place(js: Array, body: Array) -> Transform3D:
	var core := GDB.joint("Core")
	var red: Vector3 = (js[body.find(0)] as PackedVector3Array)[core]
	var blue: Vector3 = (js[body.find(1)] as PackedVector3Array)[core]
	var d := Vector3(blue.x - red.x, 0.0, blue.z - red.z)
	var ang := d.signed_angle_to(Vector3(axis.x, 0.0, axis.z), Vector3.UP)
	var bas := Basis(Vector3.UP, ang)
	var mid := Vector3((red.x + blue.x) * 0.5, 0.0, (red.z + blue.z) * 0.5)
	var at: Vector3 = camv["ring_at"]
	return Transform3D(bas, Vector3(at.x, 0.0, at.z) - bas * mid)


## Straight above the pair: its middle; the man underneath along the picture, his head to his corner's side.
func _top_cam(js: Array, body: Array) -> Dictionary:
	var core := GDB.joint("Core")
	var head := GDB.joint("Head")
	var a: PackedVector3Array = js[0]
	var b: PackedVector3Array = js[1]
	var low := 0 if a[core].y <= b[core].y else 1
	var lo: PackedVector3Array = js[low]
	var ax := Vector3(lo[head].x - lo[core].x, 0.0, lo[head].z - lo[core].z)
	if ax.length() < 0.05:
		ax = Vector3(axis.x, 0.0, axis.z)
	ax = ax.normalized()
	# render right = page left (the page mirrors the pictures): blue underneath -> head to render right
	var right := ax if int(body[low]) == 1 else -ax
	var mid := Vector3((a[core].x + b[core].x) * 0.5, 0.0, (a[core].z + b[core].z) * 0.5)
	return {"mid": mid, "right": right}


func _lerp_cam(c0: Dictionary, c1: Dictionary, e: float) -> Dictionary:
	var r0: Vector3 = c0["right"]
	var ang := r0.signed_angle_to(c1["right"], Vector3.UP) * e
	return {"mid": (c0["mid"] as Vector3).lerp(c1["mid"], e), "right": r0.rotated(Vector3.UP, ang)}


func _top_basis(tc: Dictionary) -> Basis:
	var right: Vector3 = tc["right"]
	return Basis(right, Vector3.UP.cross(right), Vector3.UP)


## The camera at progress e (0 the standing camera, 1 straight above): one eased turn, its aim gliding from the standing
## aim to the pair's middle, the same orthographic size all the way.
func _place_cam(tc: Dictionary, e: float) -> void:
	var qs := side_xf.basis.get_rotation_quaternion()
	var qt := _top_basis(tc).get_rotation_quaternion()
	var q := qs.slerp(qt, e)
	var look: Vector3 = side_look.lerp((tc["mid"] as Vector3) + Vector3.UP * TOP_LOOK_Y, e)
	var bas := Basis(q)
	cam.global_transform = Transform3D(bas, look + bas.z * CAM_OFF)


## Where the floor lies in this frame: floor metres (x along the top view's right, z down its picture, from the pair's
## middle) -> render px: [a0, a1, a2, a3, a4, a5] with u = a0 x + a1 z + a2, v = a3 x + a4 z + a5.
func _floor(tc: Dictionary) -> Array:
	var right: Vector3 = tc["right"]
	var down := -Vector3.UP.cross(right)
	var o: Vector3 = tc["mid"]
	var p0 := cam.unproject_position(o)
	var px := cam.unproject_position(o + right)
	var pz := cam.unproject_position(o + down)
	return [snappedf(px.x - p0.x, 0.001), snappedf(pz.x - p0.x, 0.001), snappedf(p0.x, 0.01),
		snappedf(px.y - p0.y, 0.001), snappedf(pz.y - p0.y, 0.001), snappedf(p0.y, 0.01)]


func _outside(js: Array) -> bool:
	for p in js:
		for w in (p as PackedVector3Array):
			var s := cam.unproject_position(w)
			if s.x < 0 or s.y < 0 or s.x > SIZE or s.y > SIZE:
				return true
	return false


func _joints_px(p: PackedVector3Array) -> Dictionary:
	var out := {}
	for kv in [["h", "Head"], ["n", "Neck"], ["p", "Core"], ["hl", "LeftHip"], ["hr", "RightHip"], ["kl", "LeftKnee"],
			["kr", "RightKnee"], ["fl", "LeftAnkle"], ["fr", "RightAnkle"]]:
		var s := cam.unproject_position(p[GDB.joint(kv[1])])
		out[kv[0]] = [snappedf(s.x, 0.1), snappedf(s.y, 0.1)]
	return out


## The canvas straight above the ring's middle (the men hidden, the crowd and the lamps out), MAT_M square at the men's
## pixels per metre: the page's floor under every ground frame.
func _mat() -> void:
	for b in [_node(0), _node(1)]:
		(b as Node3D).visible = false
	var ring: Node = stage.find_child("RingSet", true, false)
	if ring != null:
		for nd in ring.find_children("*", "VisualInstance3D", true, false):
			var vi := nd as VisualInstance3D
			vi.visible = not (nd is MultiMeshInstance3D) and not str(vi.get_path()).contains("CrowdFlashes") \
				and not (vi.get_aabb().size.length() < 20.0 and (vi.global_transform * vi.get_aabb().get_center()).y > 1.6)
	var px := int(round(MAT_M * float(raw["ppm"])))
	sv.size = Vector2i(px, px)
	sv.transparent_bg = false
	var size0 := cam.size
	cam.size = MAT_M
	cam.global_transform = Transform3D(Basis(Vector3.RIGHT, Vector3.UP.cross(Vector3.RIGHT), Vector3.UP), Vector3(0, CAM_OFF, 0))
	for f in 8:
		await process_frame
	await RenderingServer.frame_post_draw
	sv.get_texture().get_image().save_png(out_dir.path_join("mat.png"))
	raw["mat"] = {"file": "mat.png", "px": px, "metres": MAT_M}
	cam.size = size0
	print("GA_MAT wrote %dx%d" % [px, px])
