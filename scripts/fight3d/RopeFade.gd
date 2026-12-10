extends RefCounted
## The ring's ropes and posts made see-through where they stand in the lens's way (split from RingCamera, CAMLINE2):
## RingCamera.clear_view hands the lens and the ring side (FightStage._ring_side) here every frame.
##   clear(lens, ring_side, a, b, delta)
## CAMLINE2 (operator S429: "the fading effect you have on the background ropes looks weird when fighters head are at
## the same drawing height"; the probe on main: in every read a rope faded that was not between the lens and a boxer,
## and one rope showed two alphas). The rule is per ROPE and by the side of that rope the lens stands on:
##  - a rope can only be in the way of a lens that stands OUTSIDE its side of the ring (the count's lens, a film shot).
##    The live lens stands inside the ropes (S347), so in a round no rope fades: not the one a boxer leans on (it was
##    flagged by the 0.3 m margin round her body), not the ones behind the heads, not the near ones in the corner of
##    the picture (the S320 ramp by distance, which also left one rope with two alphas);
##  - from outside, a rope fades when the line from the lens to a boxer (her middle and BODY_HALF_M to each side)
##    crosses it at least BODY_SHORT_M before it reaches her - and then it fades WHOLE (S320: faded piece by piece it
##    broke into floating stubs). A post goes by the same rule with the S311 margin.

## S311 clear view: a post within this of the line from the lens to a boxer (stopped SIGHT_SHORT_M short of her).
const SIGHT_MARGIN_M := 0.3
const SIGHT_SHORT_M := 0.25
const BODY_HALF_M := 0.2
const BODY_SHORT_M := 0.2
## S311 (operator: "make the ropes transparent when they block in the view"): a blocking rope or post fades to SEE_ALPHA
## over FADE_S instead of vanishing, and back to solid when the view clears.
const SEE_ALPHA := 0.18
const FADE_S := 0.2


static func clear(lens: Vector3, ring_side: Array, a: Vector3, b: Vector3, delta: float = 0.0) -> void:
	var cam := Vector2(lens.x, lens.z)
	var gone := {}    # rope id -> true: it stands between the lens and a boxer
	var posts := {}   # post -> true
	var sides := {}   # CAGE3D1: cage side id -> true: its panel stands between the lens and a boxer
	for n in ring_side:
		var node := n as Node3D
		var c := Vector2(node.global_position.x, node.global_position.z)
		if node.has_meta("cage"):
			if not sides.has(node.get_meta("cage")) and _cage_between(cam, node, a, b):
				sides[node.get_meta("cage")] = true
			continue
		if node.has_meta("cage_post"):
			if _cage_post_between(cam, c, a, b):
				posts[node] = true
			continue
		if not node.has_meta("rope"):
			if absf(cam.x) > absf(c.x) or absf(cam.y) > absf(c.y):   # the lens stands outside one of the post's two sides
				for p in [a, b]:
					var to := Vector2(p.x, p.z)
					var end := to + (cam - to).normalized() * SIGHT_SHORT_M
					if Geometry2D.get_closest_point_to_segment(c, cam, end).distance_to(c) < SIGHT_MARGIN_M:
						posts[node] = true
			continue
		var id: Variant = node.get_meta("rope")
		if gone.has(id):
			continue
		# The piece lies along its rope: the rope's side of the ring is the other axis (x for an east or west rope).
		var along := node.global_transform.basis.y
		var half := Vector2(along.x, along.z) * float(((node as MeshInstance3D).mesh as CylinderMesh).height) * 0.5
		var ax := 0 if absf(half.y) > absf(half.x) else 1
		if cam[ax] * signf(c[ax]) <= absf(c[ax]):
			continue   # the lens stands on the ring's side of this rope: it is behind or beside the boxers, never between
		for p in [a, b]:
			var foot := Vector2(p.x, p.z)
			var across := (foot - cam).normalized().orthogonal() * BODY_HALF_M
			for off in [Vector2.ZERO, across, -across]:
				var to: Vector2 = foot + (off as Vector2)
				var end: Vector2 = to + (cam - to).normalized() * BODY_SHORT_M
				if end[ax] * signf(c[ax]) < absf(c[ax]) and Geometry2D.segment_intersects_segment(cam, end, c - half, c + half) != null:
					gone[id] = true
	for n in ring_side:
		var hide: bool = gone.has((n as Node).get_meta("rope")) if (n as Node).has_meta("rope") else posts.has(n)
		if (n as Node).has_meta("cage"):
			hide = sides.has((n as Node).get_meta("cage"))
		var see := CAGE_SEE_ALPHA if ((n as Node).has_meta("cage") or (n as Node).has_meta("cage_post")) else SEE_ALPHA
		_fade(n as MeshInstance3D, see if hide else 1.0, delta)


## Eases a ring piece's own material toward `want` alpha (delta 0 = at once); solid pieces stay opaque.
static func _fade(m: MeshInstance3D, want: float, delta: float) -> void:
	var mat := m.material_override as StandardMaterial3D
	var c := mat.albedo_color
	c.a = want if delta <= 0.0 else move_toward(c.a, want, delta / FADE_S)
	mat.albedo_color = c
	if mat.has_meta("see_through"):
		return   # the cage's chain-link is always alpha-blended (its texture's holes)
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA if c.a < 0.999 else BaseMaterial3D.TRANSPARENCY_DISABLED


## CAGE3D1: a cage side (its panel, rail and foot pad: meta "cage", ends "cage_a" / "cage_b" local to the cage) stands in
## the way when the lens is outside that side and the line from the lens to a boxer (her middle and BODY_HALF_M to each
## side, stopped BODY_SHORT_M short of her) crosses it - the same rule as a rope, on the octagon's own side line. A panel
## is a wall the whole pair stands behind: it is read along the line from one man to the other and CAGE_HALF_M past
## each (0.2 round each man left a faded panel's edge cutting across a shoulder, and a padded post standing solid in the
## gap between them: docs/cage3d1 first tries).
const CAGE_HALF_M := 0.5
const PAIR_SAMPLES := 9
## A near cage side at SEE_ALPHA still drew its diamonds over the men (docs/cage3d1 CLOSE second try): the cage goes nearly away.
const CAGE_SEE_ALPHA := 0.04
const PAIR_IN_M := 2.55      # a pair point stays this near the middle (the cage's flats stand 2.75 out)
const POST_CLEAR_M := 0.25   # a post this near a line of sight (its padding 0.085 + room) fades


## Points across the pair as the lens sees it: from CAGE_HALF_M beyond one man to CAGE_HALF_M beyond the other (flat).
static func _pair_points(cam: Vector2, a: Vector3, b: Vector3) -> Array:
	var pa := Vector2(a.x, a.z)
	var pb := Vector2(b.x, b.z)
	var across := (pa - pb).normalized() if pa.distance_to(pb) > 0.01 else (pa - cam).normalized().orthogonal()
	var s := pa + across * CAGE_HALF_M
	var e := pb - across * CAGE_HALF_M
	var out: Array = []
	for k in PAIR_SAMPLES:
		var p := s.lerp(e, float(k) / (PAIR_SAMPLES - 1))
		out.append(p.limit_length(PAIR_IN_M))   # never past the fence: a man backed onto it keeps the side behind him
	return out


## A cage post stands in front of the pair: near a line from the lens to a point of the pair, before it gets there.
static func _cage_post_between(cam: Vector2, c: Vector2, a: Vector3, b: Vector3) -> bool:
	for to in _pair_points(cam, a, b):
		var end: Vector2 = to + (cam - to).normalized() * BODY_SHORT_M
		if Geometry2D.get_closest_point_to_segment(c, cam, end).distance_to(c) < POST_CLEAR_M:
			return true
	return false


## A cage side stands between the lens and the pair (the rule above).
static func _cage_between(cam: Vector2, node: Node3D, a: Vector3, b: Vector3) -> bool:
	var host := node.get_parent() as Node3D
	var p0: Vector3 = host.global_transform * (node.get_meta("cage_a") as Vector3)
	var p1: Vector3 = host.global_transform * (node.get_meta("cage_b") as Vector3)
	var s0 := Vector2(p0.x, p0.z)
	var s1 := Vector2(p1.x, p1.z)
	var mid := (s0 + s1) * 0.5
	var centre := Vector2(host.global_position.x, host.global_position.z)
	if (cam - mid).dot(mid - centre) <= 0.0:
		return false   # the lens stands inside this side
	for to in _pair_points(cam, a, b):
		var end: Vector2 = to + (cam - to).normalized() * BODY_SHORT_M
		if Geometry2D.segment_intersects_segment(cam, end, s0, s1) != null:
			return true
	return false
