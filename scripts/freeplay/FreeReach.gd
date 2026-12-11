extends RefCounted
## PRACTICE2 (S615, Part 1): WHAT A PUNCH TAKE REACHES IN THE PRACTICE ROOM, AND THE STEP IN THAT CLOSES THE REST.
## The method is ARMSTRAIGHT1's scripts/fight3d/v2/PunchReach.gd, lifted onto the practice room's own data: a take's reach
## is its own glove path at its contact, on the body that plays it, with every pose layer off (the room plays the takes
## raw) and the take's own hip travel added - nothing about the distance is typed, it is measured on the men standing there.
## Measured further than the fight plan measured it: the whole of the room's own touch window (FreeBoxer._contact reads
## the glove every frame from K.TOUCH_PRE_S before the contact to K.TOUCH_POST_S after), and the target's body as it stands
## (FreeTarget.touch_off - the room's own landing test), so what comes out is the BAND of gaps in which that take lands,
## not one distance:
##   measure(box, target, rows) -> {clip: {"hand", "contact_s", "path": [glove - his place, a window frame],
##                                        "near", "far", "lands"}}
##   step_for(gap, band, ...)   -> the step in that puts the gap inside the band, or {} (the punch is thrown in the air)
##   keep_from(reach)           -> FreeTarget.keep_m: the middle of the SHORTEST take's band, so the closest the two men
##                                 may stand is where the least-reaching punch (the uppercut) still lands
## Nothing here edits a take: no take is bent, no position is slid (the step in is one of the room's own step takes).

const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")

const FRAME_S := 1.0 / 30.0
const SCAN_LO_M := 0.40
const SCAN_HI_M := 2.20
const SCAN_STEP_M := 0.01
const MARGIN_M := 0.06        # a declared far edge keeps this much inside what was measured
const LIMIT_M := 0.45         # the most a punch's step in may close (the brief's start value)


## Every punch take the keys can ask for, measured on the pair standing in the ring. `rows` = [{"clip", "hand",
## "contact_s"}] (FreeKeys.punch_rows). Synchronous (the room's own seek, PunchReach's PICTURE): it runs at room open and
## leaves the animation player as it found it.
static func measure(box, target, rows: Array) -> Dictionary:
	var skel: Skeleton3D = box.skel
	var ap: AnimationPlayer = box.ap
	var node: Node3D = box.node
	var out: Dictionary = {}
	var place: Vector3 = node.global_position
	var tp := Vector3(target.global_position.x, 0.0, target.global_position.z)
	var dir := Vector3(tp.x - place.x, 0.0, tp.z - place.z)
	dir = dir.normalized() if dir.length() > 0.05 else Vector3(0.0, 0.0, 1.0)
	var playing: String = str(ap.current_animation)
	var at0: float = ap.current_animation_position
	# every pose layer off while a take is sampled (PunchAim and the arm correctives are driven by the LAST frame's target
	# and would fold or open the arm toward a stale contact: PunchReach measured 9 cm on pro_left_jab)
	var mods: Array = []
	for c in skel.get_children():
		if c is SkeletonModifier3D:
			mods.append([c, (c as SkeletonModifier3D).active])
			(c as SkeletonModifier3D).active = false
	var gl: Node = box.bx.get("gloves")
	for row in rows:
		var clip := str(row["clip"])
		if clip == "" or not ap.has_animation(clip) or out.has(clip):
			continue
		var brow: Dictionary = box.rows.get(clip, {})
		var hand := str(row.get("hand", brow.get("hand", "LeftHand")))
		var contact := float(row.get("contact_s", brow.get("contact_s", 0.3)))
		var length: float = ap.get_animation(clip).length
		var path: PackedVector3Array = RootPath.of(ap.get_animation(clip))
		var rels: Array = []
		var t := maxf(contact - float(box.TOUCH_PRE_S), 0.0)
		while t <= minf(contact + float(box.TOUCH_POST_S), length):
			ap.play(clip)
			if t > 0.0:
				ap.seek(t, true)
			if gl != null:
				gl.call("_follow")   # the glove onto the sampled hand (it follows the skeleton a frame later otherwise)
			var travel: Vector3 = RootPath.world(skel.global_transform.basis, RootPath.at(path, t) - RootPath.at(path, 0.0))
			rels.append(box.glove(hand) - place + travel)
			t += FRAME_S
		out[clip] = {"hand": hand, "contact_s": contact, "path": rels}
	for m in mods:
		((m as Array)[0] as SkeletonModifier3D).active = bool((m as Array)[1])
	if ap.has_animation(playing):
		ap.play(playing)
		ap.seek(at0, true)
	# the band: slide the pair along the line between them and ask the room's own landing test at every gap
	for clip in out:
		var rels: Array = out[clip]["path"]
		var near := INF
		var far := -INF
		var g := SCAN_LO_M
		while g <= SCAN_HI_M + 0.001:
			var off := 9.0
			for rel in rels:
				off = minf(off, target.touch_off(tp - dir * g + rel))
			if off <= float(box.LAND_SLACK_M):
				near = minf(near, g)
				far = maxf(far, g)
			g += SCAN_STEP_M
		out[clip]["lands"] = near != INF
		out[clip]["near"] = 0.0 if near == INF else near
		out[clip]["far"] = 0.0 if far == -INF else far
	return out


## FreeTarget.keep_m from the measurement: the middle of the band of the take that reaches least (the shortest punch). Every
## punch that reaches further covers that gap too, so at the closest distance the room allows each punch still lands.
static func keep_from(reach: Dictionary) -> float:
	var shortest := INF
	for clip in reach:
		if bool((reach[clip] as Dictionary).get("lands", false)):
			shortest = minf(shortest, float(reach[clip]["far"]))
	if shortest == INF:
		return 0.62
	for clip in reach:
		var r: Dictionary = reach[clip]
		if bool(r.get("lands", false)) and absf(float(r["far"]) - shortest) < 0.005:
			return (float(r["near"]) + float(r["far"])) * 0.5
	return shortest


## The most a step in may close on this body: the inward travel of the longest of the room's own step takes (measured in
## foot_db, played at this body's leg length exactly as the room plays them) - the far edge a punch can reach.
static func max_step_m(scale_k: float, steps: Dictionary, moves: Array) -> float:
	var most := 0.0
	for clip in moves:
		most = maxf(most, travel_of(str(clip), steps) * scale_k)
	return minf(most, LIMIT_M)


## The inward travel of a step take (foot_db `travel` is [forward, side] in the take's own frame).
static func travel_of(clip: String, steps: Dictionary) -> float:
	var t: Array = steps.get(clip, {}).get("travel", [0.0, 0.0])
	return maxf(float(t[0]), 0.0)


## The step a punch takes to close a gap it cannot reach from where it stands: one of the room's own step takes, chosen as
## the one whose landing is deepest inside the take's own band (so the step is never a slide and never overruns the man).
## {} = no step lands it: the punch is thrown in the air (or, too close for it, where he stands).
static func step_for(gap: float, band: Array, scale_k: float, steps: Dictionary, moves: Array) -> Dictionary:
	if band.size() < 2:
		return {}
	var near := float(band[0])
	var far := float(band[1])
	var best: Dictionary = {}
	var best_margin := -9.0
	for clip in moves:
		var c := str(clip)
		var t := travel_of(c, steps) * scale_k
		if t <= 0.0 or t > LIMIT_M or not steps.has(c):
			continue
		var g := gap - t
		var margin := minf(g - near, far - g)
		if margin > best_margin:
			best_margin = margin
			best = {"clip": c, "travel": t, "from_s": maxf(0.0, float(((steps[c] as Dictionary).get("move_s", [0.0, 0.0]) as Array)[0]) - 0.05)}
	if best.is_empty() or best_margin < -0.02:
		return {}
	best["land_margin"] = best_margin
	return best
