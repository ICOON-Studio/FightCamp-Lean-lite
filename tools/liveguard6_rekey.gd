extends RefCounted
## LIVEGUARD6 (S603): the helpers of tools/liveguard6_wait.gd (the 500-line rule).
##   held_table(anim, skel, dir_s): LIVEGUARD5's planted-boot carry (liveguard5_wait._held) along any skeleton-space way
##     (his side axis for a side-step take): m the body has moved by each 1/60 s so the boot that is down stays where it is.

const RK := preload("res://tools/liveguard4_rekey.gd")


static func held_table(a: Animation, skel: Skeleton3D, f: Vector3) -> PackedFloat32Array:
	var sc := skel.global_transform.basis.get_scale().x
	var lf := skel.find_bone("LeftFoot")
	var rf := skel.find_bone("RightFoot")
	var tab := PackedFloat32Array([0.0])
	var p0 := [RK.fk(a, skel, lf, 0.0).origin, RK.fk(a, skel, rf, 0.0).origin]
	var y0 := [(p0[0] as Vector3).y, (p0[1] as Vector3).y]
	var k := 1
	while (k - 1) / 60.0 < a.length:
		var tt := minf(k / 60.0, a.length)
		var p1 := [RK.fk(a, skel, lf, tt).origin, RK.fk(a, skel, rf, tt).origin]
		var wl := clampf(0.5 + (((p1[1] as Vector3).y - float(y0[1])) - ((p1[0] as Vector3).y - float(y0[0]))) / 0.02, 0.0, 1.0)
		var d := wl * ((p1[0] as Vector3) - (p0[0] as Vector3)).dot(f) + (1.0 - wl) * ((p1[1] as Vector3) - (p0[1] as Vector3)).dot(f)
		tab.append(tab[tab.size() - 1] - d * sc)
		p0 = p1
		k += 1
	return tab


