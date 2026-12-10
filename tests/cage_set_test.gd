extends SceneTree
## CAGE3D1: the arena the 3D fight stands in, headless (no bodies, no render - the set's own geometry).
##  1. THE CAGE (RingSet "cage", what PC3D asks for): no rope anywhere, 8 fence sides whose flats stand where the ropes
##     stood (2.75 m out), 8 padded posts, the fence 1.7-1.85 m over the canvas (ufc.com: 5 ft 9 in), the chain-link
##     see-through (its texture is mostly holes, its material alpha-blended), the canvas top at y = 0, no glow, nothing
##     emissive.
##  2. THE RING (boxing, the default): 3 ropes a side (12), the top one under 1.4 m and over 1.0 m (a man's chest).
##  3. THE FADE: a lens outside the cage (camera B's distance) fades the side between it and the men, whole (panel, rail
##     and foot), and nothing else; the faded fence stays alpha-blended; a lens inside fades nothing.
##  4. FightStage stands in the ring unless asked for the cage; PC3D asks for the cage.
## Prints CAGE_SET failures=<n>.

const RingSet := preload("res://scripts/fight3d/RingSet.gd")
const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")

var failures := 0


func _check(ok: bool, what: String) -> void:
	print(("PASS " if ok else "FAIL ") + what)
	if not ok:
		failures += 1


func _initialize() -> void:
	await process_frame
	_cage()
	_ring()
	_fade()
	_switch()
	print("CAGE_SET failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _make_set(arena: String) -> Node3D:
	var s := RingSet.new()
	root.add_child(s)
	s.build(5.5, 0.6, arena)
	return s


func _all(n: Node, out: Array) -> Array:
	for c in n.get_children():
		out.append(c)
		_all(c, out)
	return out


func _cage() -> void:
	var s := _make_set("cage")
	var nodes := _all(s, [])
	var ropes := nodes.filter(func(n): return n.has_meta("rope"))
	_check(s.ropes == null and ropes.is_empty(), "CAGE no rope in the cage (%d rope pieces)" % ropes.size())
	var cage = s.cage
	_check(cage != null and cage.panels.size() == 8 and cage.posts.size() == 8, "CAGE 8 fence sides and 8 posts")
	if cage == null:
		return
	var far := 0.0
	var near := 99.0
	for p in cage.panels:
		var m: Vector3 = ((p.get_meta("cage_a") as Vector3) + (p.get_meta("cage_b") as Vector3)) * 0.5
		var d := Vector2(m.x, m.z).length()
		far = maxf(far, d)
		near = minf(near, d)
	_check(near > 2.74 and far < 2.76, "CAGE the flats stand where the ropes stood (%.3f..%.3f m out, ropes 2.75)" % [near, far])
	var top := 0.0
	for r in nodes.filter(func(n): return str(n.name).begins_with("Rail")):
		top = maxf(top, (r as Node3D).global_position.y + 0.075)
	_check(top >= 1.7 and top <= 1.85, "CAGE fence top %.2f m over the canvas (1.7-1.85)" % top)
	var panel: MeshInstance3D = cage.panels[0]
	var mat := panel.material_override as StandardMaterial3D
	var img: Image = (mat.albedo_texture as ImageTexture).get_image() if mat.albedo_texture != null else null
	var wire := 0
	if img != null:
		for y in img.get_height():
			for x in img.get_width():
				wire += 1 if img.get_pixel(x, y).a > 0.5 else 0
	var share := float(wire) / float(img.get_width() * img.get_height()) if img != null else 0.0
	_check(mat.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA and share > 0.08 and share < 0.4,
		"CAGE chain-link see-through (alpha-blended, %.0f%% of the tile is wire)" % (share * 100.0))
	var canvas := cage.get_node("Canvas") as MeshInstance3D
	var top_y := canvas.global_position.y + float((canvas.mesh as CylinderMesh).height) * 0.5
	_check(absf(top_y) < 0.005, "CAGE the canvas top at y=0 (%.3f): the men's feet stand on it" % top_y)
	var glow := false
	var glowing := 0
	for n in nodes:
		if n is WorldEnvironment:
			glow = glow or (n as WorldEnvironment).environment.glow_enabled
		if n is MeshInstance3D and (n as MeshInstance3D).material_override is StandardMaterial3D:
			glowing += 1 if ((n as MeshInstance3D).material_override as StandardMaterial3D).emission_enabled else 0
	_check(not glow and glowing == 0, "CAGE no glow (environment glow %s, %d emissive materials)" % [str(glow), glowing])
	s.free()


func _ring() -> void:
	var s := _make_set("ring")
	var hs := {}
	for m in s.ropes.segments:
		hs[snappedf((m as Node3D).position.y, 0.01)] = true
	var top := 0.0
	for h in hs:
		top = maxf(top, float(h))
	_check(hs.size() == 3 and s.ropes.get("_ropes").size() == 12, "RING 3 ropes a side (%d heights, %d ropes)" % [hs.size(), s.ropes.get("_ropes").size()])
	_check(top < 1.4 and top > 1.0, "RING the top rope at a man's chest: %.2f m (1.0-1.4)" % top)
	_check(s.cage == null, "RING no cage around the boxing ring")
	s.free()


func _fade() -> void:
	var s := _make_set("cage")
	var a := Vector3(-0.9, 0, 0)
	var b := Vector3(0.9, 0, 0)
	RopeFade.clear(Vector3(0, 0.95, 5.5), s.ring_side, a, b, 0.0)
	var faded := {}
	var mixed := false
	for n in s.ring_side:
		if not (n as Node).has_meta("cage"):
			continue
		var al := ((n as MeshInstance3D).material_override as StandardMaterial3D).albedo_color.a
		var k := int(n.get_meta("cage"))
		if faded.has(k) and (faded[k] < 0.5) != (al < 0.5):
			mixed = true
		faded[k] = al
	var gone := faded.keys().filter(func(k): return faded[k] < 0.5)
	_check(gone == [1] and not mixed, "FADE from outside (lens 5.5 m out, 0.95 m up) the near side fades whole and only it (faded sides %s)" % str(gone))
	var panel: MeshInstance3D = s.cage.panels[1]
	_check((panel.material_override as StandardMaterial3D).transparency == BaseMaterial3D.TRANSPARENCY_ALPHA, "FADE the faded fence stays alpha-blended")
	RopeFade.clear(Vector3(0, 0.95, 1.5), s.ring_side, a, b, 0.0)
	var any := 0
	for p in s.cage.panels:
		any += 1 if ((p as MeshInstance3D).material_override as StandardMaterial3D).albedo_color.a < 0.5 else 0
	_check(any == 0, "FADE a lens inside the cage fades no side (%d faded)" % any)
	# a padded post right between the lens and the gap between the men (docs/cage3d1 CLOSE first try: it stood solid)
	var post: MeshInstance3D = s.cage.posts[1]
	var gp := Vector3(post.position.x, 0, post.position.z)
	RopeFade.clear(gp.normalized() * 5.5 + Vector3(0, 0.95, 0), s.ring_side, Vector3(-0.5, 0, 0.2), Vector3(0.5, 0, -0.2), 0.0)
	var pa := (post.material_override as StandardMaterial3D).albedo_color.a
	var back := ((s.cage.posts[5] as MeshInstance3D).material_override as StandardMaterial3D).albedo_color.a
	_check(pa < 0.5 and back > 0.99, "FADE a post in front of the pair fades (alpha %.2f), the one behind them stays (%.2f)" % [pa, back])
	var pm := (panel.material_override as StandardMaterial3D)
	_check(pm.transparency == BaseMaterial3D.TRANSPARENCY_ALPHA, "FADE back to solid, the fence keeps its holes (alpha-blended)")
	s.free()


func _switch() -> void:
	var fs: Script = load("res://scripts/fight3d/FightStage.gd")
	var src := fs.source_code
	_check(src.contains("var arena := \"ring\"") and src.contains("ring.build(RING_M, APRON_M, arena)"), "SWITCH FightStage stands in the ring unless asked")
	var pc := (load("res://scripts/ui/mmaduel/PC3D.gd") as Script).source_code
	_check(pc.contains("stage.arena = \"cage\""), "SWITCH PC3D asks for the cage")
