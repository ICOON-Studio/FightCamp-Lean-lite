extends RefCounted
## ARMSTRAIGHT1 (S615): the per-punch table behind player2_test's ARMSTRAIGHT ruler, filled by the test's own round
## (a `-- arms` print only: no bar, no punch and no rule of the test changes; split out of player2_test.gd, which is at
## the 500-line rule - as player2_match.gd is).
## On the picture the test reads its straightness on (the contact frame itself), each landed jab or cross is recorded with
## the numbers that can bend an elbow:
##   the take's own contact distance (ClipCensus) and the body size the plan scaled it by;
##   the distance the plan brought the pair to, and the pair's REAL distance (their places - hips to hips);
##   the puncher's shoulder-to-target distance against his own arm;
##   the elbow of the RAW take on that frame (the take alone, every layer off) and of the arm as drawn (PunchAim on);
##   how far the plan's step in had got, and how far the pair had really closed, before the contact;
##   whether the other man moved first (an answer of his that started before the contact) and how far he came in.
##   Player2Arms.new(test, player)   note(t, hitter, hand, contact)   frame(now, player)   await report()

const Match := preload("res://tests/player2_match.gd")
const R := preload("res://scripts/fight3d/v2/ChoreoRules.gd")
const Gap := preload("res://scripts/fight3d/v2/ChoreoGap.gd")

var t: SceneTree
var p2: Node
var on := false
var rows: Array = []
var gaps: Dictionary = {}      # frame -> [real gap, places (nodes), plan gap]
var _n := 0


func _init(test: SceneTree, player: Node) -> void:
	t = test
	p2 = player
	on = OS.get_cmdline_user_args().has("arms")   # a run without `-- arms` carries this object and measures nothing


func _w(i: int, bone: String) -> Vector3:
	return t._w(i, bone)


## The arm of boxer i as drawn: [how straight (the test's own 0..1), the elbow's angle in degrees (180 = a straight line)].
func _arm(i: int, hand: String) -> Array:
	var side := hand.trim_suffix("Hand")
	var sh := _w(i, side + "UpperArm")
	var el := _w(i, side + "LowerArm")
	var wr := _w(i, hand)
	var a := sh.distance_to(el)
	var b := el.distance_to(wr)
	if a < 0.001 or b < 0.001:
		return [0.0, 0.0]
	return [sh.distance_to(wr) / (a + b), rad_to_deg((sh - el).angle_to(wr - el))]


## Every frame of the test's own loop (the plan's gap and the pair's real distance, for the step in's reading).
func frame(now: float, player: Node) -> void:
	if not on:
		return
	_n += 1
	p2 = player
	gaps[_n] = [float(p2.pair.gap()), float(p2.pair.node_gap()), float(Gap.at(p2.plan["gap"], now))]


## One landed jab or cross, on the picture the test reads (`contact` is the player's own entry for it).
func note(now: float, hitter: int, hand: String, contact: Dictionary) -> void:
	if not on:
		return
	var take := str(contact.get("take", ""))
	var row: Dictionary = (p2.db["rows"] as Dictionary).get(take, {})
	var who := str(contact.get("who", "a"))
	var beat := _beat(str(contact.get("move", "")), take, float(contact["t"]))
	var sc: float = float(p2.pair.size(hitter))
	var side := hand.trim_suffix("Hand")
	var arm := _arm(hitter, hand)
	var skel: Skeleton3D = t.st.boxers[hitter]["skel"]
	var ap: AnimationPlayer = t.st.boxers[hitter]["ap"]
	var target: Vector3 = p2.target(1 - hitter, R.is_body(str(contact.get("move", ""))))
	var sh := _w(hitter, side + "UpperArm")
	var el := _w(hitter, side + "LowerArm")
	var wr := _w(hitter, hand)
	var held := _take_of(1 - hitter)
	var to_p := _w(hitter, "Hips") - _w(1 - hitter, "Hips")
	to_p = Vector3(to_p.x, 0.0, to_p.z).normalized()
	var at_contact := _n
	var g: Array = gaps.get(at_contact, [float(p2.pair.gap()), float(p2.pair.node_gap()), 0.0])
	var gg: Array = gaps.get(at_contact - 27, g)
	# the arm finish's own two offsets (the predicted one and the one that closes on the drawn target), in the puncher's
	# own frame: forward / to his left / up. The backward one of these is what folds the elbow.
	var nb: Basis = (t.st.boxers[hitter]["node"] as Node3D).global_transform.basis.orthonormalized()
	var sc_w: float = skel.global_transform.basis.get_scale().x
	var closed: Vector3 = skel.global_transform.basis * ((p2._aim[hitter] as Node).get("_closed") as Vector3) * sc_w
	var latched: Vector3 = skel.global_transform.basis * ((p2._aim[hitter] as Node).get("_latched") as Vector3) * sc_w
	var drawn_g: Vector3 = t.st.glove_front(hitter, hand)
	var off_t: Vector3 = target - drawn_g
	rows.append({
		"n": rows.size() + 1, "frame": at_contact, "t": float(contact["t"]), "who": who, "hitter": hitter,
		"move": str(contact.get("move", "")), "take": take, "hand": hand,
		"own": float(row.get("contact_gap_m", 0.0)), "sc": sc, "form": str(row.get("form", "")),
		"beat_gap": float(beat.get("gap", 0.0)), "ik": float(beat.get("ik_m", 0.0)), "from_s": float(beat.get("from_s", 0.0)),
		"real": float(g[0]), "places": float(g[1]), "plan": float(g[2]),
		"real0": float(gg[0]), "plan0": float(gg[2]),
		"hips": _hips(), "sh_target": sh.distance_to(target), "arm_len": sh.distance_to(el) + el.distance_to(wr),
		"raw": [0.0, 0.0], "drawn": arm,
		"aim": float((p2._aim[hitter] as Node).last_m), "left": float((p2._aim[hitter] as Node).left_m),
		"closed": closed.length(), "closed_fsu": [closed.dot(nb.z), closed.dot(nb.x), closed.y],
		"latched_fsu": [latched.dot(nb.z), latched.dot(nb.x), latched.y],
		"glove_off": off_t.length(), "fold": (sh.distance_to(el) + el.distance_to(wr)) - sh.distance_to(wr),
		"chain": (target - closed - sh).length(), "sh_lead": _lead(sh, hitter), "hips_lead": _lead(_w(hitter, "Hips"), hitter),
		"own_head_lead": _lead(_w(hitter, "Head"), hitter), "node_gap": float(_nodes()),
		"tgt_rel": _from_hips(target, hitter), "raw_rel": [0.0, 0.0, 0.0], "geom": _geom(target, closed, hitter, hand),
		"lands": float((p2._lands[hitter] as Dictionary).get(take, -1.0)),
		"face": float(p2._face_now[1 - hitter]), "fit": float(beat.get("gap", 0.0)), "late_s": float(contact.get("late_s", 0.0)),
		"head_lead": _lead(_w(1 - hitter, "Head"), 1 - hitter), "head_fwd": float(row.get("head_fwd_m", 0.0)),
		"hips_travel": float(row.get("hips_at_contact_m", 0.0)),
		"aim_row": [float(row.get("miss_m", 0.0)), float(row.get("side_m", 0.0)), float(row.get("up_m", 0.0))],
		"take_t": float(ap.current_animation_position), "take_frame": int(round(ap.current_animation_position * 60.0)),
		"other_kind": str(held.get("kind", "")), "other_clip": str(held.get("clip", "")),
		"other_at": float(held.get("at", -99.0)), "other_in": float(p2.pair.travel(1 - hitter).dot(to_p)),
		"step_in": float(gg[0]) - float(g[0])})


## The plan's own beat for this punch: what it planned the gap to be, and where the take started in it.
func _beat(move: String, take: String, at: float) -> Dictionary:
	for b0 in (p2.plan["beats"] as Array):
		var b: Dictionary = b0
		if str(b.get("take", "")) == take and absf(float(b.get("contact_t", -9.0)) - at) < 0.02:
			return b
	return {}


func _take_of(i: int) -> Dictionary:
	return p2._take[i] as Dictionary


## THE LINE, in the plan's own terms: the axis runs from the puncher's place to the other man's place (the pair's gap is
## that distance). The take's own glove front, where the punch's target sits, and where each man's hips sit, measured along
## it from the puncher's place: [his glove front, the target, his hips, the other man's hips, the target from the other
## man's place, the gap the take needs to land on the target].
func _geom(target: Vector3, closed: Vector3, i: int, hand: String) -> Array:
	var axis: Vector3 = _w(1 - i, "Hips") - _w(i, "Hips")
	axis = Vector3(axis.x, 0.0, axis.z).normalized()
	var p_stand: Vector3 = p2.pair.stand(i)
	var v_stand: Vector3 = p2.pair.stand(1 - i)
	var glove: Vector3 = target - closed   # the take's own glove front on that picture (the arm finish's own reading)
	var g := (glove - p_stand).dot(axis)
	var t := (target - p_stand).dot(axis)
	var h := (_w(i, "Hips") - p_stand).dot(axis)
	var vh := (_w(1 - i, "Hips") - v_stand).dot(axis)
	var v := (target - v_stand).dot(axis)
	return [g, t, h, vh, v, g + v]


## Where a world point sits from boxer i's hips, in his own frame, as drawn now: [forward, to his left, up].
func _from_hips(p: Vector3, i: int) -> Array:
	var nb: Basis = (t.st.boxers[i]["node"] as Node3D).global_transform.basis.orthonormalized()
	var d: Vector3 = p - _w(i, "Hips")
	return [d.dot(nb.z), d.dot(nb.x), d.y, Vector2(p.x - _w(i, "Hips").x, p.z - _w(i, "Hips").z).length()]


## The distance between the two men's places when they stand (their nodes as drawn).
func _nodes() -> float:
	var a: Vector3 = (t.st.boxers[0]["node"] as Node3D).global_position
	var b: Vector3 = (t.st.boxers[1]["node"] as Node3D).global_position
	return Vector2(a.x - b.x, a.z - b.z).length()


## How far a point of boxer i sits along the line to the other man, from where he stands (his place): m.
func _lead(p: Vector3, i: int) -> float:
	var axis: Vector3 = _w(1 - i, "Hips") - _w(i, "Hips")
	axis = Vector3(axis.x, 0.0, axis.z).normalized()
	return (p - (t.st.boxers[i]["node"] as Node3D).global_position).dot(axis)


## The pair's real hips-to-hips distance (as drawn), the same reading the plan's own gap is meant to be.
func _hips() -> float:
	var a := _w(0, "Hips")
	var b := _w(1, "Hips")
	return Vector2(a.x - b.x, a.z - b.z).length()


## The face the plan has to stand the pair against: how far in front of each man's place it sits over his guard loop
## (min / mean / most), and the same for the two picks' own takes, all read on the live bodies.
func _guard_faces() -> void:
	var clips := ["st_wait", "st_wait_g", "pro_idle"]
	for i in 2:
		var bx: Dictionary = t.st.boxers[i]
		var skel: Skeleton3D = bx["skel"]
		var ap: AnimationPlayer = bx["ap"]
		var node: Node3D = bx["node"]
		var other: Node3D = t.st.boxers[1 - i]["node"]
		var line := Vector3(other.global_position.x - node.global_position.x, 0.0, other.global_position.z - node.global_position.z).normalized()
		var place: Vector3 = node.global_position
		var s: float = node.scale.x
		for c in clips:
			if not ap.has_animation(c):
				continue
			var lo := 999.0
			var hi := -999.0
			var sum := 0.0
			var n := 0
			var ln: float = ap.get_animation(str(c)).length
			var k := 0
			while float(k) / 30.0 < ln:
				ap.play(str(c))
				ap.seek(float(k) / 30.0, true)
				var head: Vector3 = skel.global_transform * skel.get_bone_global_pose(skel.find_bone("Head")).origin
				var face: Vector3 = head + (node.global_transform.basis.z.normalized() * 0.09 + Vector3.UP * 0.02) * s
				var d: float = (face - place).dot(line)
				lo = minf(lo, d)
				hi = maxf(hi, d)
				sum += d
				n += 1
				k += 1
			print("ARM guard boxer %d %-12s the face %.3f..%.3f m in front of his place (mean %.3f, %d pictures)" % [i, str(c), lo, hi, sum / maxf(float(n), 1.0), n])
	p2.guard(0)
	p2.guard(1)
	for f in 4:
		await t.process_frame


## The RAW take on the frame the table names: every pose layer off, the take played alone from its first frame.
func _raw() -> void:
	var want := {}
	for r in rows:
		var k := str(r["take"]) + "#" + str(r["hitter"])
		if not want.has(k) or int(r["take_frame"]) < int((want[k] as Array)[0]):
			want[k] = [int(r["take_frame"]), int(r["hitter"]), str(r["hand"])]
	var save: Array = []
	for i in 2:
		save.append([p2._home[i], p2._take[i]])
	for k in want:
		var w: Array = want[k]
		var i := int(w[1])
		var take := str(k).split("#")[0]
		var skel: Skeleton3D = t.st.boxers[i]["skel"]
		var ap: AnimationPlayer = t.st.boxers[i]["ap"]
		if not ap.has_animation(take):
			continue
		var mods: Array = skel.get_children().filter(func(c): return c is SkeletonModifier3D and (c as SkeletonModifier3D).active)
		for m in mods:
			(m as SkeletonModifier3D).active = false
		ap.stop()
		ap.speed_scale = 1.0
		ap.play(take, 0.0)
		var got := {}
		for f in int(w[0]) + 3:
			await t.process_frame
			if str(ap.current_animation) != take:
				break
			var idx := int(round(ap.current_animation_position * 60.0))
			var a := _arm(i, str(w[2]))
			(t.st.boxers[i]["gloves"] as Node)._follow()
			got[idx] = a + [_from_hips(t.st.glove_front(i, str(w[2])), i)]
		for m in mods:
			(m as SkeletonModifier3D).active = true
		for r in rows:
			if str(r["take"]) == take and int(r["hitter"]) == i:
				r["raw"] = got.get(int(r["take_frame"]), [0.0, 0.0])
				if (got.get(int(r["take_frame"]), []) as Array).size() > 2:
					r["raw_rel"] = got[int(r["take_frame"])][2]   # the take's own glove front from his hips, as the take alone puts it
	for i in 2:
		p2._home[i] = save[i][0]
		p2._take[i] = save[i][1]
		p2.guard(i)
	for f in 4:
		await t.process_frame


## The table, then the summary the four bent ones are read from.
func report() -> void:
	if not on or rows.is_empty():
		return
	await _raw()
	await _guard_faces()
	for r in rows:
		var raw: Array = r["raw"]
		var dr: Array = r["drawn"]
		print("ARM #%d t %6.2f %s %-6s %-22s own take %.2f m x%.2f = %.2f | plan %.2f, real %.2f (places %.2f, hips %.2f)" % [int(r["n"]), float(r["t"]), str(r["who"]), str(r["move"]), str(r["take"]),
			float(r["own"]), float(r["sc"]), float(r["own"]) * float(r["sc"]), float(r["plan"]), float(r["real"]), float(r["places"]), float(r["hips"])])
		var cf: Array = r["closed_fsu"]
		var lf: Array = r["latched_fsu"]
		var ar: Array = r["aim_row"]
		print("ARM #%d    step in: real %.2f -> %.2f (%.2f m), plan %.2f -> %.2f | shoulder->target %.3f m, arm %.3f m | elbow %3.0f deg (%.0f%%) raw -> %3.0f deg (%.0f%%) drawn, %.3f m folded" % [
			int(r["n"]), float(r["real0"]), float(r["real"]), float(r["real0"]) - float(r["real"]), float(r["plan0"]), float(r["plan"]),
			float(r["sh_target"]), float(r["arm_len"]),
			float(raw[1]), float(raw[0]) * 100.0, float(dr[1]), float(dr[0]) * 100.0, float(r["fold"])])
		print("ARM #%d    the finish: the take's own aim is %.0f cm off the zone (%+.0f side, %+.0f up); as drawn the glove is %.3f m from the target | the ask %.2f m (fwd %+.2f side %+.2f up %+.2f) -> closed %.2f m (fwd %+.2f side %+.2f up %+.2f), unclosed %.2f | the other man: %s%s, came in %.2f m" % [
			int(r["n"]), float(ar[0]) * 100.0, float(ar[1]) * 100.0, float(ar[2]) * 100.0, float(r["glove_off"]),
			float(r["aim"]), float(lf[0]), float(lf[1]), float(lf[2]), float(r["closed"]), float(cf[0]), float(cf[1]), float(cf[2]), float(r["left"]),
			str(r["other_kind"]) if str(r["other_kind"]) != "" else "the guard", (" (from %.2f s, before the contact)" % float(r["other_at"])) if float(r["other_at"]) > -90.0 and float(r["other_at"]) < float(r["t"]) else "",
			float(r["other_in"])])
		var rr: Array = r["raw_rel"]
		var tr: Array = r["tgt_rel"]
		var gm: Array = r["geom"]
		var need: float = float(gm[0]) - float(gm[4])   # the take's own reach + how far the other man's face stands in front of his place
		print("ARM #%d    THE LINE (from the puncher's place): his glove front %+.3f, the target %+.3f, his hips %+.3f, the other man's hips %+.3f, the target from the other man's place %+.3f -> this take lands on the target at a gap of %.3f m; the plan stands them at %.3f, so it has them %+.3f m %s" % [
			int(r["n"]), float(gm[0]), float(gm[1]), float(gm[2]), float(gm[3]), float(gm[4]), need,
			float(r["real"]), need - float(r["real"]), "too close" if float(r["real"]) < need else "too far"])
		print("ARM #%d    THE PLAN'S OWN MEASURE (PunchReach.lands / the face): the take's own reach %.3f m on this body + the other man's face %.3f m = %.3f m wanted (the plan's own gap %.3f, the live reading of the same two things %.3f) | the contact picture sat %.3f frames into the take (the census's contact frame is 0)" % [
			int(r["n"]), float(r["lands"]), float(r["face"]), float(r["lands"]) + float(r["face"]), float(r["fit"]), need, float(r["late_s"]) * 60.0])
		print("ARM #%d    geometry: the take's own chain from his shoulder %.3f m (his arm %.3f: the glove front %.3f past the wrist) | shoulder->target %.3f | ahead of his place: his shoulder %+.2f, his hips %+.2f, his head %+.2f; the other man's head %+.2f | places %.2f apart; census: head fwd %+.2f, hips travel %+.2f" % [
			int(r["n"]), float(r["chain"]), float(r["arm_len"]), float(r["chain"]) - float(r["arm_len"]), float(r["sh_target"]),
			float(r["sh_lead"]), float(r["hips_lead"]), float(r["own_head_lead"]), float(r["head_lead"]), float(r["node_gap"]), float(r["head_fwd"]), float(r["hips_travel"])])
		print("ARM #%d    THE TAKE ALONE at that frame puts its glove front at fwd %+.3f side %+.3f up %+.3f from his own hips (%.3f m out); the target sits at fwd %+.3f side %+.3f up %+.3f (%.3f m out) -> the take lands %+.3f m %s (fwd %+.3f, side %+.3f, up %+.3f)" % [
			int(r["n"]), float(rr[0]), float(rr[1]), float(rr[2]), float(rr[3]), float(tr[0]), float(tr[1]), float(tr[2]), float(tr[3]),
			Vector2(float(rr[0]) - float(tr[0]), float(rr[2]) - float(tr[2])).length(), "past the target" if float(rr[0]) > float(tr[0]) else "short of it",
			float(rr[0]) - float(tr[0]), float(rr[1]) - float(tr[1]), float(rr[2]) - float(tr[2])])
	var dr2: Array = rows.map(func(r): return float((r["drawn"] as Array)[0]))
	var ra: Array = rows.map(func(r): return float((r["raw"] as Array)[0]))
	var bent: Array = []
	for r in rows:
		if float((r["drawn"] as Array)[0]) < Match.STRAIGHT_MIN:
			bent.append(r)
	dr2.sort()
	ra.sort()
	print("ARM the %d landed straights: drawn median %.0f%% (least %.0f%%), the raw take median %.0f%% (least %.0f%%)" % [rows.size(),
		float(dr2[dr2.size() / 2]) * 100.0 if not dr2.is_empty() else 0.0, float(dr2[0]) * 100.0 if not dr2.is_empty() else 0.0,
		float(ra[ra.size() / 2]) * 100.0 if not ra.is_empty() else 0.0, float(ra[0]) * 100.0 if not ra.is_empty() else 0.0])
	print("ARM under the %.0f%% bar: %s" % [Match.STRAIGHT_MIN * 100.0, ", ".join(PackedStringArray(bent.map(func(r): return "#%d %s %s %.0f%%" % [int(r["n"]), str(r["move"]), str(r["take"]), float((r["drawn"] as Array)[0]) * 100.0])))])
