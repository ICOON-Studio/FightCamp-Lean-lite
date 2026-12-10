extends SceneTree
## GROUND3D1: each keyframe of GrappleMap sequences, in the data's own space: the closest head middle to the other man's
## trunk line (hips middle -> core -> neck) and the trunks' closest approach. Picks the cleanest sequence per card.
##   godot --headless --path . --script res://tools/ground3d1_probe.gd -- 693 1458 1059 ...
const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")


func _initialize() -> void:
	var db := DB.load_db()
	var ids: Array = []
	for a in OS.get_cmdline_user_args():
		ids.append(int(a))
	if ids.is_empty():
		for c in MDGround.MOVES:
			for f in MDGround.MOVES[c]:
				for id in MDGround.MOVES[c][f]:
					if not ids.has(int(id)):
						ids.append(int(id))
		for p in MDGround.POS:
			ids.append(int(MDGround.POS[p].id))
	for id in ids:
		var fr: Array = MDGround.frames_of(db, id)
		var worst := INF
		var at := -1
		var tw := INF
		for k in fr.size():
			var d := _head(fr[k])
			if d < worst:
				worst = d
				at = k
			tw = minf(tw, _trunks(fr[k]))
		var c := DB.joint("Core")
		print("PROBE %d %s keys %d authored %s: head-trunk min %.3f at key %d, trunks min %.3f; top first %d (core %.2f/%.2f) last %d (core %.2f/%.2f)" % [id, str(db[id].title).left(28), fr.size(), MDGround.authored(id), worst, at, tw,
			MDGround.top_of(fr[0]), fr[0][0][c].y, fr[0][1][c].y, MDGround.top_of(fr.back()), fr.back()[0][c].y, fr.back()[1][c].y])
	quit(0)


static func _line(m: PackedVector3Array) -> Array:
	var hips := (m[DB.joint("LeftHip")] + m[DB.joint("RightHip")]) * 0.5
	return [hips, m[DB.joint("Core")], m[DB.joint("Neck")]]


static func _head(f: Array) -> float:
	var best := INF
	for k in 2:
		var me: PackedVector3Array = f[k]
		var h := me[DB.joint("Head")]
		var L := _line(f[1 - k])
		best = minf(best, minf(_seg(h, L[0], L[1]), _seg(h, L[1], L[2])))
	return best


static func _trunks(f: Array) -> float:
	var a := _line(f[0])
	var b := _line(f[1])
	var best := INF
	for s in 9:
		best = minf(best, _seg(a[0].lerp(a[2], s / 8.0), b[0], b[2]))
		best = minf(best, _seg(b[0].lerp(b[2], s / 8.0), a[0], a[2]))
	return best


static func _seg(p: Vector3, a: Vector3, b: Vector3) -> float:
	var ab := b - a
	var t := clampf((p - a).dot(ab) / maxf(ab.length_squared(), 1e-6), 0.0, 1.0)
	return p.distance_to(a + ab * t)
