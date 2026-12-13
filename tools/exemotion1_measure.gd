extends "res://tools/fight2_film.gd"
## EXEMOTION1 (S624, the owner on .exe v0.622.3: "the camera shakes sometimes and it looks terrible , also there is no blending
## between animations, it just play a clip with no continuity"). The film of a whole bout (tools/fight2_film.gd: same seed, same
## picks) with, for EVERY picture, what the numbers need: the lens (place, direction, fov, the hit nudge) and both men's bones AS
## DRAWN, the take each plays and who drives them (the standing player or GrappleMap). tools/exemotion1_read.py turns the rows into
## the camera's shake and the jump at every seam between two takes.
##   python tools/hidden_desktop.py run --timeout=1800 <godot.exe> --path . --windowed --resolution 1920x1080 --fixed-fps 30
##     --write-movie <out.avi> --script res://tools/exemotion1_measure.gd -- <marks.json> me=kick him=wres seed=21 secs=150
## rows land beside the marks: <marks.json>.rows.csv

const BONES := ["Head", "Hips", "LeftHand", "RightHand", "LeftFoot", "RightFoot"]

var rows := PackedStringArray()
var _hooked := false
var _seen := [{}, {}]


func _hook(pc) -> void:
	_hooked = true
	for i in 2:
		var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
		sk.skeleton_updated.connect(func() -> void:
			for b in BONES:
				_seen[i][b] = sk.global_transform * sk.get_bone_global_pose(sk.find_bone(b)).origin)


func _tick() -> void:
	super._tick()
	if u == null or u.ring == null or u.ring.pc == null or not u.ring.pc.ready3d():
		return
	var pc = u.ring.pc
	if not _hooked:
		_hook(pc)
		return
	if (_seen[0] as Dictionary).is_empty() or (_seen[1] as Dictionary).is_empty():
		return
	var cam: Camera3D = pc.stage.camera
	var f := -cam.global_transform.basis.z
	var r: Array = [pic, snappedf(pc.t, 0.001), cam.global_position.x, cam.global_position.y, cam.global_position.z, f.x, f.y, f.z, cam.fov, cam.h_offset, cam.v_offset]
	var v: Node = pc.get_node("View")
	r += [v.position.x, v.position.y, 1 if pc.ground.active else 0, 1 if u.live else 0]
	for i in 2:
		r.append(str((pc.stage.boxers[i]["ap"] as AnimationPlayer).current_animation) if not pc.ground.active else "ground")
		for b in BONES:
			var p: Vector3 = _seen[i][b]
			r += [p.x, p.y, p.z]
	rows.append(",".join(r.map(func(x): return "%.5f" % x if x is float else str(x))))
	if rows.size() % 150 == 0:   # a film cut short keeps its numbers
		_save()


func _save() -> void:
	var h := ["pic", "t", "cx", "cy", "cz", "fx", "fy", "fz", "fov", "ho", "vo", "vx", "vy", "ground", "live"]
	for i in 2:
		h.append("clip%d" % i)
		for b in BONES:
			for a in ["x", "y", "z"]:
				h.append("%s%d%s" % [b, i, a])
	var o := FileAccess.open(out + ".rows.csv", FileAccess.WRITE)
	o.store_string(",".join(h) + "\n" + "\n".join(rows) + "\n")
	o.close()


func _finalize() -> void:
	_save()
