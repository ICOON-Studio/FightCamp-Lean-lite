extends "res://tools/liveguard4_wait.gd"
## LIVEGUARD5 (S602, ops/research/TASK_LIVEGUARD5.md): the waiting men, round 3 - the owner on LIVEGUARD4's film: "Better,
## still stiff" (and on round 1: "Better, add steps"). LIVEGUARD4's waiting take (LIVEGUARD3's chain of owned takes joined by
## the game's own join, the trunk leaned) with, all IN THE TAKES (THINKLIFE3 / S596 - never a layer on the pictures):
##   STEPS IN THE WAIT: the chain may hold windows of the refitted step takes st_in_m / st_out_m (StepPlay's takes), whole or
##     cut at the middle (the lead boot down, the rear not yet off): "st_in_m@0+0.4;st_out_m@0.4+0.4" = the lead foot out and
##     back. A step window is played by the game's own join (Player2._play kind "step", as StepPlay plays it) and the man's
##     BODY is carried by the take's own hip travel (RootPath, as pics2d_anim_more._step_run carries a step) - never a root
##     slide under planted boots (RINGMOVE1's trap). The boots may lift STEP_CAP while a step window plays (the rig pin; LIVEGUARD4's 1.2 cm
##     otherwise). Each man's windows add up to no travel, so the take ends where it began.
##   the step takes carry LIVEGUARD4's bounce (st_bounce's hips, x bounce=) and lean, as liveguard4_moves.gd re-keys them;
##   breath= (reader cm) both clavicles lift the arm roots and back, a breath every 2.1 / 1.8 s (red / blue): the chest rise;
##   nod= (deg) the neck and head ride two slow waves, and dip= (deg) the trunk dips forward-down now and then (DIPS): the head.
##   python tools/hidden_desktop.py run ... --script res://tools/liveguard5_wait.gd -- <out_dir> art=toon set=m south=blue
##     layers=1 solo=1 px=1024 range=2 takes=<name>:<red chain>|<blue chain>/<pictures> lean=10 lean_blue=18 amp=1.25
##     lean_takes=st_bounce,pro_idle_fidget_v8,st_in_m,st_out_m bounce=1.6 breath=3.5 nod=4 dip=7
##   probe=1: prints LG5_PROBE lines (each step take's hip travel share and both ankles, every 1/30 s) and quits.
## Saves each re-keyed take to ops/Tools/cascadeur/liveguard5/<clip>_<red|blue>.res (the record; nothing installed).

const RK5 := preload("res://tools/liveguard5_rekey.gd")
const SAVE5 := "res://ops/Tools/cascadeur/liveguard5/"
const STEP5 := {"st_in_m": [1.0, 0.355], "st_out_m": [-1.0, 0.35]}   # pics2d_anim_more.STEPS: the way along the line, travel m
const STEP_CAP := 0.035   # m a boot may rise over its guard height while a step window plays (the step takes lift ~3 cm)
const BREATH_S := [2.1, 1.8]
const NOD_F := [[0.55, 1.35], [0.7, 1.15]]
var _paths := {}   # "<man><clip>" -> the step take's RootPath (read once)
const DIPS := {"st_bounce": [[1.3, 0.45]], "pro_idle_fidget_v8": [[2.6, 0.5], [6.0, 0.5], [8.3, 0.5]],
	"st_in_m": [], "st_out_m": []}


func _run() -> void:
	if _arg("probe", "0") == "1":
		_probe_steps()
		_probe_chest()
		_finish()
		return
	rekey5()
	await super._run()


func _per_cm(i: int) -> float:
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	var a: Animation = (stage.boxers[i]["ap"] as AnimationPlayer).get_animation("st_in_m")
	var sh := RK.fk(a, skel, skel.find_bone("LeftUpperArm"), 0.0).origin
	var an := RK.fk(a, skel, skel.find_bone("LeftFoot"), 0.0).origin
	return (sh - an).length() / 140.0


## bounce on the step takes, breath and head life on every chain take (the lean comes after, in liveguard4_wait.rekey_trunk)
func rekey5() -> void:
	var bamp := float(_arg("bounce", "0"))
	var breath := float(_arg("breath", "0"))
	var nod := float(_arg("nod", "0"))
	var dip := float(_arg("dip", "0"))
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE5))
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var col: String = ["red", "blue"][i]
		var wave: Animation = ap.get_animation("st_bounce") if ap.has_animation("st_bounce") else null
		for clip in DIPS:
			if not ap.has_animation(str(clip)):
				print("LG5_REKEY no take %s" % clip)
				continue
			var a: Animation = ap.get_animation(str(clip))
			var did := []
			if bamp > 0.0 and STEP5.has(clip) and wave != null:
				a = RK.bounce(a, wave, bamp)
				did.append("bounce x%.2f" % bamp)
			if breath > 0.0:
				a = RK5.breathe(a, skel, breath * _per_cm(i), float(BREATH_S[i]), 0.0)
				did.append("breath %.1f cm / %.1f s" % [breath, BREATH_S[i]])
			if nod > 0.0 or dip > 0.0:
				var dl: Array = (DIPS[clip] as Array).map(func(d): return [d[0], d[1], dip])
				a = RK5.head_life(a, skel, fwd_of(i), nod, NOD_F[i], dl if dip > 0.0 else [])
				did.append("nod %.1f deg, %d dips %.1f deg" % [nod, dl.size() if dip > 0.0 else 0, dip])
			if did.is_empty():
				continue
			a.set_meta("liveguard5", ", ".join(PackedStringArray(did)))
			RK.put(ap, str(clip), a)
			print("LG5_REKEY %s %s: %s saved (err %d)" % [col, clip, a.get_meta("liveguard5"), ResourceSaver.save(a, SAVE5 + "%s_%s.res" % [clip, col])])


## liveguard4_wait.rekey_trunk with the records saved under SAVE5 (LIVEGUARD4's records are left as they are)
func rekey_trunk(clips: Array, deg_red: float, amp: float, deg_blue: float) -> void:
	if absf(deg_red) < 0.01 and absf(deg_blue) < 0.01 and absf(amp - 1.0) < 0.001:
		print("LG4_REKEY none (the takes as they are)")
		return
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE5))
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		for c in clips:
			var clip := str(c)
			if not ap.has_animation(clip):
				print("LG4_REKEY no take %s" % clip)
				continue
			var deg := deg_red if i == 0 else deg_blue
			var a := RK.lean(ap.get_animation(clip), skel, fwd_of(i), deg, amp)
			a.set_meta("liveguard4", {"lean_deg": deg, "amp": amp, "from": clip})
			RK.put(ap, clip, a)
			var p := SAVE5 + "%s_%s.res" % [clip, ["red", "blue"][i]]
			print("LG4_REKEY %s %s lean %.1f deg amp %.2f saved %s (err %d)" % [["red", "blue"][i], clip, deg, amp, p, ResourceSaver.save(a, p)])


## the share of a step take's whole hip travel made by pos (pics2d_anim_more._step_run's carry)
func _frac(path: PackedVector3Array, len_s: float, pos: float) -> float:
	if path.is_empty():
		return smoothstep(0.17 * len_s, 0.82 * len_s, pos)
	var whole := RootPath.at(path, 99.0) - RootPath.at(path, 0.0)
	if whole.length() < 0.01:
		return 0.0
	return clampf((RootPath.at(path, pos) - RootPath.at(path, 0.0)).dot(whole) / whole.length_squared(), 0.0, 1.0)


## m along his line the body has moved by pos into a step take so that the PLANTED boot stays where it is: the lower ankle
## (skeleton space, by FK of the take's own keys) is the planted one, the body moves by minus its travel under the hips (both
## near the floor: shared by how much lower each is). Read once per man and take, 1/60 s apart.
func _held(m: int, clip: String, pos: float) -> float:
	var ck := "%d%s" % [m, clip]
	if not _paths.has(ck):
		var ap: AnimationPlayer = stage.boxers[m]["ap"]
		var skel: Skeleton3D = stage.boxers[m]["skel"]
		var a: Animation = ap.get_animation(clip)
		var f := fwd_of(m)
		var sc := skel.global_transform.basis.get_scale().x
		var lf := skel.find_bone("LeftFoot")
		var rf := skel.find_bone("RightFoot")
		var tab := PackedFloat32Array([0.0])
		var p0 := [RK.fk(a, skel, lf, 0.0).origin, RK.fk(a, skel, rf, 0.0).origin]
		var y0 := [(p0[0] as Vector3).y, (p0[1] as Vector3).y]   # each ankle's own height standing (the rear stands on its ball)
		var k := 1
		while (k - 1) / 60.0 < a.length:
			var tt := minf(k / 60.0, a.length)
			var p1 := [RK.fk(a, skel, lf, tt).origin, RK.fk(a, skel, rf, tt).origin]
			var wl := clampf(0.5 + (((p1[1] as Vector3).y - float(y0[1])) - ((p1[0] as Vector3).y - float(y0[0]))) / 0.02, 0.0, 1.0)   # left planted share
			var d := wl * ((p1[0] as Vector3) - (p0[0] as Vector3)).dot(f) + (1.0 - wl) * ((p1[1] as Vector3) - (p0[1] as Vector3)).dot(f)
			tab.append(tab[tab.size() - 1] - d * sc)
			p0 = p1
			k += 1
		_paths[ck] = tab
	var tab2: PackedFloat32Array = _paths[ck]
	var x := clampf(pos * 60.0, 0.0, tab2.size() - 1.0)
	var i0 := int(floor(x))
	var i1 := mini(i0 + 1, tab2.size() - 1)
	return lerpf(tab2[i0], tab2[i1], x - i0)


## m the man has been carried along his line by his step windows by chain time t (+ = toward the other man);
## step: whether a step window plays at t
func carry(m: int, chain: Array, t: float) -> Array:
	var ap: AnimationPlayer = stage.boxers[m]["ap"]
	var sum := 0.0
	var on := false
	var t0 := 0.0
	for j in chain.size():
		var sg: Array = chain[j]
		var at := 0.0 if j == 0 else PRE_S + t0
		t0 += float(sg[2])
		var clip := str(sg[0])
		if not STEP5.has(clip) or t < at:
			continue
		var from := float(sg[1])
		var pos := from + minf(t - at, float(sg[2]))
		sum += _held(m, clip, pos) - _held(m, clip, from)
		on = on or t < at + float(sg[2]) + 0.1
	return [sum, on]


## liveguard3_takes._lg_run with step windows: every window starts by the game's own join at its time (a step window as
## kind "step"), the body carried by the step windows' own hip travel, the boots' lift cap opened while one plays
func _lg_run(key: String, name: String) -> void:
	if not CHAINS.has(key):
		await super._lg_run(key, name)
		return
	var chains: Array = CHAINS[key]
	for m in 2:
		for sg in chains[m]:
			if not _has(m, str(sg[0])):
				return
	var L: Array = LOOPS_LG[key]
	var span := float(L[2])
	var n := int(L[3])
	var bl := float(L[4])
	var times: Array = []
	for k in n:
		times.append(snappedf(PRE_S + span * k / float(n), 0.001))
	var rest := [0.0, 0.0]
	for m in 2:
		rest[m] = float(carry(m, chains[m], PRE_S + span + 1.0)[0])
		print("LG5_CARRY %s %s: the step windows end %.3f m from where they began (given back over the take, %.1f mm a second)" % [name, ["red", "blue"][m], rest[m], 1000.0 * absf(float(rest[m])) / span])
	var base := [Vector3.ZERO, Vector3.ZERO]
	var build := func() -> Array:
		_life_off()
		for lb in blends:
			lb.w = 0.0
		for pb in plants:
			pb.on = false
		await _home_guard(float(RANGE_LG[RANGE_AT]), 0)
		for m in 2:
			base[m] = _node(m).global_position
		await _pin_on([0.012, false, false, 0.0])
		var ev: Array = []
		for m in 2:
			var t0 := 0.0
			for j in (chains[m] as Array).size():
				var sg: Array = chains[m][j]
				var at := 0.0 if j == 0 else PRE_S + t0
				var from := maxf(float(sg[1]) - PRE_S, 0.0) if j == 0 else float(sg[1])
				var who := m
				var clip := str(sg[0])
				var kind := "step" if STEP5.has(clip) else "fidget"
				ev.append([at, func() -> void: stage.v2._play(who, clip, from, kind, false)])
				t0 += float(sg[2])
		return ev
	var each := func(t: float) -> void:
		var u := (t - PRE_S) / span
		for lb in blends:
			lb.w = smoothstep(1.0 - bl, 1.0, u) if u > 0.0 else 0.0
		for m in 2:
			var c: Array = carry(m, chains[m], t)
			var toward: Vector3 = axis * (1.0 if m == 0 else -1.0)
			# what the windows leave over at the end (a few cm) is given back evenly over the take, so it ends where it began
			var back := float(rest[m]) * clampf((t - PRE_S) / span, 0.0, 1.0) if t > PRE_S else 0.0
			_node(m).global_position = (base[m] as Vector3) + toward * (float(c[0]) - back)
			lifes[m].cap = STEP_CAP if bool(c[1]) else 0.012
	if _arg("feet", "0") == "1":   # the 3D boot check only (headless is fine): no pictures
		await _feet_check(name, build, each, PRE_S + span)
		return
	for lb in blends:
		lb.src = {}
	await _solo_at(build, each, PRE_S)
	for lb in blends:
		lb.capture = true
	_unfreeze()
	await process_frame
	await process_frame
	_freeze(0)
	_freeze(1)
	await _solo(name, str(L[0]), times, build, each)
	_pin_gate(name, STEP_CAP)
	runs[name]["loop"] = span
	runs[name]["window"] = [float(L[1]), span]
	runs[name]["kind"] = "guard_loop"
	runs[name]["chain"] = chains
	_save()
	print("LG_RUN %s = chain red %s | blue %s, %.2f s, %d pictures" % [name, chains[0], chains[1], span, n])


## LG5_FEET: RINGMOVE1's planted-ball measure on one continuous play of the chain (60 a second, the same build and carry as
## the pictures): a ball is DOWN once it has been within 1 cm of its lowest point for 3 frames in a row; a planted spell's
## slide = its floor travel while down. Per man: spells, steps (a ball leaving the floor by over 1.5 cm), worst / median
## slide a spell, spells over the 12 mm bar (RINGMOVE1 / walk_ruler).
func _feet_check(name: String, build: Callable, each: Callable, until: float) -> void:
	var todo: Array = await build.call()
	var rec := [[[], []], [[], []]]   # man -> ball -> [Vector3...]
	var chest := [[], []]   # man -> the live skeleton's shoulder-to-hip length (both UpperArm roots to both UpperLeg roots), m
	var t := 0.0
	while t <= until:
		for e in todo:
			if e.size() == 2 and t >= float(e[0]) - EPS:
				(e[1] as Callable).call()
				e.append(true)
		each.call(t)
		await process_frame
		for m in 2:
			for b in 2:
				(rec[m][b] as Array).append(Gate.world(stage, m, ["LeftToes", "RightToes"][b]))
			var sk: Skeleton3D = stage.boxers[m]["skel"]
			var q: Array = ["LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg"].map(func(n): return sk.get_bone_global_pose(sk.find_bone(str(n))).origin)
			(chest[m] as Array).append(((q[0] as Vector3) + (q[1] as Vector3) - (q[2] as Vector3) - (q[3] as Vector3)).length() * 0.5)
		t += 1.0 / 60.0
	for m in 2:
		var ch: Array = chest[m]
		var wins: Array = []
		var k0 := 0
		while k0 + 120 <= ch.size():
			var sl: Array = ch.slice(k0, k0 + 120)
			wins.append((float(sl.max()) - float(sl.min())) / _per_cm(m))
			k0 += 120
		wins.sort()
		print("LG5_CHEST_LIVE %s %s: shoulder-to-hip range in 2 s, median %.1f reader cm (%d windows)" % [name, ["red", "blue"][m], float(wins[wins.size() / 2]) if not wins.is_empty() else 0.0, wins.size()])
	for m in 2:
		var slides: Array = []
		var steps := 0
		for b in 2:
			var P: Array = rec[m][b]
			var lo := INF
			for p in P:
				lo = minf(lo, (p as Vector3).y)
			var run := 0
			var acc := 0.0
			var up := false
			for k in range(1, P.size()):
				var p: Vector3 = P[k]
				var low := p.y < lo + 0.01
				run = run + 1 if low else 0
				if run >= 3:
					acc += ((p - (P[k - 1] as Vector3)) * Vector3(1, 0, 1)).length()
				elif run == 0 and acc > 0.0:
					slides.append(acc)
					acc = 0.0
				if p.y > lo + 0.015 and not up:
					steps += 1
				up = p.y > lo + 0.015
			if acc > 0.0:
				slides.append(acc)
		slides.sort()
		var over := slides.filter(func(s): return float(s) > 0.012).size()
		print("LG5_FEET %s %s spells=%d steps=%d (%.1f a 10 s) slide worst=%.1f median=%.1f mm, over 12 mm: %d" % [name, ["red", "blue"][m],
			slides.size(), steps, 10.0 * steps / maxf(until, 0.1), 1000.0 * float(slides.back() if not slides.is_empty() else 0.0),
			1000.0 * float(slides[slides.size() / 2] if not slides.is_empty() else 0.0), over])


## the chest (both UpperArm roots to both UpperLeg roots, the reader's shoulder-to-hip) on st_bounce before and after rekey5:
## its range over the take in reader cm (LG5_CHEST)
func _probe_chest() -> void:
	var before := []
	for i in 2:
		before.append((stage.boxers[i]["ap"] as AnimationPlayer).get_animation("st_bounce"))
	rekey5()
	for i in 2:
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var after: Animation = (stage.boxers[i]["ap"] as AnimationPlayer).get_animation("st_bounce")
		var ids := ["LeftUpperArm", "RightUpperArm", "LeftUpperLeg", "RightUpperLeg"].map(func(n): return skel.find_bone(str(n)))
		var rng := []
		for a in [before[i], after]:
			var lo := INF
			var hi := -INF
			var t := 0.0
			while t <= (a as Animation).length:
				var p: Array = ids.map(func(b): return RK.fk(a, skel, int(b), t).origin)
				var c := ((p[0] as Vector3) + (p[1] as Vector3) - (p[2] as Vector3) - (p[3] as Vector3)).length() * 0.5
				lo = minf(lo, c)
				hi = maxf(hi, c)
				t += 1.0 / 30.0
			rng.append((hi - lo) / _per_cm(i))
		print("LG5_CHEST %s st_bounce chest range %.1f -> %.1f reader cm" % [["red", "blue"][i], rng[0], rng[1]])


## each step take of each man: its length, the share of its hip travel and both ankles (skeleton space: along his forward,
## up) every 1/30 s, by FK of the take's keys - where to cut it (the lead boot down, the rear not yet off)
func _probe_steps() -> void:
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var f := fwd_of(i)
		var lead: String = stage.hand_of(i, "LeftHand").trim_suffix("Hand")
		var rear: String = "Right" if lead == "Left" else "Left"
		for clip in STEP5:
			if not ap.has_animation(str(clip)):
				continue
			var a: Animation = ap.get_animation(str(clip))
			var path := RootPath.of(a)
			print("LG5_PROBE %s %s len %.3f s, lead %s, per reader cm %.4f, carried by the planted boot %.3f m (the take's travel %.3f)" % [["red", "blue"][i], clip, a.length, lead, _per_cm(i), _held(i, str(clip), a.length), float(STEP5[clip][1])])
			var t := 0.0
			while t <= a.length + 0.001:
				var la := RK.fk(a, skel, skel.find_bone(lead + "Foot"), t).origin
				var ra := RK.fk(a, skel, skel.find_bone(rear + "Foot"), t).origin
				var hp := RK.fk(a, skel, skel.find_bone("Hips"), t).origin
				print("LG5_PROBE %s %s t %.3f frac %.2f held %.3f | lead fwd %.3f up %.3f | rear fwd %.3f up %.3f | hips fwd %.3f" % [["red", "blue"][i], clip, t,
					_frac(path, a.length, t), _held(i, str(clip), t), la.dot(f), la.y, ra.dot(f), ra.y, hp.dot(f)])
				t += 1.0 / 30.0
