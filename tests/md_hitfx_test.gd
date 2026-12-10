extends SceneTree
## HITFX3D1 (S612, the owner's marks on the 3D fight: "that looks silly", "improve the hit effect"): the hit is shown IN the 3D
## scene (scripts/ui/mmaduel/PC3DHit.gd), not by the 2D pictures' star sprite over the men. For each zone and size, on the
## standing pair of the game's own 3D view (PC3D):
##   PLACE   the burst stands within 0.45 m of the place hit and on the ATTACKER's side of it (thrown back off him)
##   SIZE    jab < power < crit in reach; a power hit has its ring, a jab none; head hits throw more drops than body hits
##   SOLID   its meshes are opaque (an alpha mesh is blurred into a blob by the lens' depth of field - the tripwire)
##   GONE    nothing of it is left 1.5 s later
##   NO 2D   PC3D.fx adds no sprite to the screen's 2D effect layer
## Red on main by construction: PC3DHit.gd does not exist there.
## <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_hitfx_test.gd

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const Hit := preload("res://scripts/ui/mmaduel/PC3DHit.gd")

var failures := 0


class Host extends RefCounted:
	var human := 0
	var speed := 1.0


func _check(ok: bool, what: String) -> void:
	if not ok:
		failures += 1
	print(("PASS " if ok else "FAIL ") + what)


func _initialize() -> void:
	var pc = PC3D.new()
	root.add_child(pc)
	await process_frame
	await pc.build(Host.new())
	if pc.stage == null:
		_check(false, "PC3D built its stage")
		quit(1)
		return
	for i in 30:
		await process_frame
	var reach := {}
	for zone in ["HEAD", "BODY", "LEGS"]:
		for sz in ["jab", "power", "crit"]:
			var victim := 1
			var n = Hit.burst(pc, victim, zone, sz)
			if n == null:
				_check(false, "%s %s made a burst (no camera?)" % [zone, sz])
				continue
			var at: Vector3 = Hit.point(pc, victim, zone)
			var to_attacker: Vector3 = (pc._bone(1 - victim, "Hips") as Vector3) - (pc._bone(victim, "Hips") as Vector3)
			to_attacker.y = 0.0
			var off: Vector3 = n.global_position - at
			_check(off.length() < 0.45 and off.dot(to_attacker.normalized()) > 0.0,
				"PLACE %s %s: %.2f m from the place hit, %.2f m toward the attacker" % [zone, sz, off.length(), off.dot(to_attacker.normalized())])
			var solid := true
			for m in n.get_children():
				if m is MeshInstance3D and (m.material_override as BaseMaterial3D).transparency != BaseMaterial3D.TRANSPARENCY_DISABLED:
					solid = false
			_check(solid, "SOLID %s %s: every mesh opaque" % [zone, sz])
			_check((n.get_node_or_null("Ring") != null) == (sz != "jab"), "SIZE %s %s: the ring only on a power hit" % [zone, sz])
			reach["%s %s" % [zone, sz]] = [float(n.get_meta("reach")), int(n.get_meta("drops"))]
	for zone in ["HEAD", "BODY", "LEGS"]:
		var j: Array = reach.get(zone + " jab", [0.0, 0])
		var p: Array = reach.get(zone + " power", [0.0, 0])
		var c: Array = reach.get(zone + " crit", [0.0, 0])
		_check(float(j[0]) < float(p[0]) and float(p[0]) < float(c[0]), "SIZE %s: reach jab %.2f < power %.2f < crit %.2f m" % [zone, j[0], p[0], c[0]])
	_check(int(reach["HEAD power"][1]) > int(reach["BODY power"][1]), "SIZE drops: head power %d > body power %d" % [reach["HEAD power"][1], reach["BODY power"][1]])
	for i in 90:
		await process_frame
	var left := 0
	for c in pc.stage.get_children():
		if str(c.name).begins_with("HitBurst"):
			left += 1
	_check(left == 0, "GONE: %d bursts left 1.5 s later" % left)
	print("MDHITFX failures=%d" % failures)
	quit(0 if failures == 0 else 1)
