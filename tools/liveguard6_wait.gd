extends "res://tools/liveguard5_wait.gd"
## LIVEGUARD6 (S603, ops/research/TASK_LIVEGUARD6.md): the waiting men, round 4. The owner on round 3 (6 Dec): "more hopping
## and a bit more lateral movement with hoping and feint ins and feint outs" (round 1: "hoping while moving, hands slighting
## droping during fake and slips"). LIVEGUARD5's take (steps in the wait, carried by the planted boot; breath, head) with:
##   SIDE STEPS: windows of the v2 side-step takes st_l_m / st_r_m (StepClips REFIT, Mixamo side steps on our stance; what
##     pics2d_life SIDERUNS renders) in the chain, played by the game's own join as kind "step" and carried ACROSS the ring
##     line by the planted boot (LIVEGUARD5's _held, along his side axis) - a step and a drag, never a root slide.
##   FEINT IN / FEINT OUT: copies of the step takes under their own names (fi_in_m / fi_out_m: the lead foot half in and back;
##     fo_out_m / fo_in_m: the rear foot half back and in), carried as steps; while one plays the rig (pics2d_life_rig) turns
##     the chest a little (the shoulder twitch: in toward him, out away), drops both upper arms a little (the hands dip) and
##     sways the hips with the feet - in on the feint in, back on the feint out.
##   HOPS: now and then (hop= times, each man his own) the man goes up on the balls of his feet: the rig's heels roll both
##     feet about the ball (the toe stays) and the hips rise with them; on an air= hop both boots leave the canvas a little
##     (feet carried up) - a short beat, then down with the knees giving (the rig's dip).
## Everything else is LIVEGUARD5's run call for call (the same build, the same pin, the same pictures and frames.json).
##   python tools/hidden_desktop.py run ... --script res://tools/liveguard6_wait.gd -- <out_dir> art=toon set=m south=blue
##     layers=1 solo=1 px=1024 range=2 takes=<name>:<red chain>|<blue chain>/<pictures> lean=10 lean_blue=18 amp=1.25
##     lean_takes=st_bounce,pro_idle_fidget_v8,st_in_m,st_out_m,st_l_m,st_r_m,fi_in_m,fi_out_m,fo_out_m,fo_in_m bounce=1.6
##     breath=5.5 nod=4 dip=7 hop=<red t,t..>|<blue t,t..> hop_cm=<heel cm> air_cm=<cm> air=<every n-th hop leaves the floor>
##   feet=1 (headless): LIVEGUARD5's 3D boot check (LG5_FEET) and LG6_CHAIN: side windows, feints, hops a 10 s in the chain.
##     The film read (hops, side steps, feints counted as on the real fight) is tools/liveguard6_measure.py.

const RK6 := preload("res://tools/liveguard6_rekey.gd")
const SAVE6 := "res://ops/Tools/cascadeur/liveguard6/"
const SIDE6 := ["st_l_m", "st_r_m"]
const FEINT6 := {"fi_in_m": ["st_in_m", 1.0], "fi_out_m": ["st_out_m", 1.0], "fo_out_m": ["st_out_m", -1.0], "fo_in_m": ["st_in_m", -1.0]}
const HOP_W := 0.32        # s a hop lasts (up and down)
const TWITCH_DEG := 9.0    # chest turn on a feint
const DIP_RAD := 0.16      # upper arms down on a feint (the hands dip)
const SWAY_M := 0.05       # hips with the feint
var _hops := [[], []]


func _run() -> void:
	var hs := _arg("hop", "").split("|")
	for m in 2:
		if hs.size() > m and hs[m] != "":
			for x in hs[m].split(","):
				_hops[m].append(float(x))
	await super._run()


## LIVEGUARD5's re-keys, then the side takes get the same (bounce, breath, head) and the feint copies are made from the
## re-keyed step takes (so they carry all of it); the lean comes after, on every clip named in lean_takes
func rekey5() -> void:
	super.rekey5()
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE6))
	var bamp := float(_arg("bounce", "0"))
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		var col: String = ["red", "blue"][i]
		for clip in SIDE6:
			if not ap.has_animation(clip):
				print("LG6_REKEY no take %s" % clip)
				continue
			var a: Animation = ap.get_animation(clip)
			if bamp > 0.0 and ap.has_animation("st_bounce"):
				a = RK.bounce(a, ap.get_animation("st_bounce"), bamp)
			a = RK5.breathe(a, skel, float(_arg("breath", "0")) * _per_cm(i), float(BREATH_S[i]), 0.0)
			a = RK5.head_life(a, skel, fwd_of(i), float(_arg("nod", "0")), NOD_F[i], [])
			a.set_meta("liveguard6", "side take: bounce x%.2f, breath, nod" % bamp)
			print("LG6_SIDE %s %s len %.3f s, carried across %.3f m (planted boot)" % [col, clip, a.length, RK6.held_table(a, skel, Vector3.UP.cross(fwd_of(i)).normalized())[-1]])
			RK.put(ap, clip, a)
			print("LG6_REKEY %s %s: side take saved (err %d)" % [col, clip, ResourceSaver.save(a, SAVE6 + "%s_%s.res" % [clip, col])])
		for nm in FEINT6:
			var src := str(FEINT6[nm][0])
			if not ap.has_animation(src):
				continue
			var c := (ap.get_animation(src) as Animation).duplicate(true) as Animation
			c.set_meta("liveguard6", "feint copy of %s" % src)
			RK.put(ap, str(nm), c)


## liveguard5_wait.rekey_trunk with the records under SAVE6 (LIVEGUARD5's records are left as they are)
func rekey_trunk(clips: Array, deg_red: float, amp: float, deg_blue: float) -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE6))
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		for c in clips:
			if not ap.has_animation(str(c)):
				continue
			var deg := deg_red if i == 0 else deg_blue
			var a := RK.lean(ap.get_animation(str(c)), skel, fwd_of(i), deg, amp)
			a.set_meta("liveguard4", {"lean_deg": deg, "amp": amp, "from": str(c)})
			RK.put(ap, str(c), a)
			print("LG6_LEAN %s %s %.1f deg saved (err %d)" % [["red", "blue"][i], c, deg, ResourceSaver.save(a, SAVE6 + "%s_%s.res" % [c, ["red", "blue"][i]])])


func _is_step(clip: String) -> bool:
	return STEP5.has(clip) or FEINT6.has(clip) or clip in SIDE6


func _src(clip: String) -> String:
	return str(FEINT6[clip][0]) if FEINT6.has(clip) else clip


## LIVEGUARD5's _held along his side axis (UP x forward) for a side take, along his forward for the others
func _held6(m: int, clip: String, pos: float) -> float:
	if not clip in SIDE6:
		return _held(m, _src(clip), pos)
	var ck := "side%d%s" % [m, clip]
	if not _paths.has(ck):
		_paths[ck] = RK6.held_table(stage.boxers[m]["ap"].get_animation(clip), stage.boxers[m]["skel"], Vector3.UP.cross(fwd_of(m)).normalized())
	var tab: PackedFloat32Array = _paths[ck]
	var x := clampf(pos * 60.0, 0.0, tab.size() - 1.0)
	var i0 := int(floor(x))
	return lerpf(tab[i0], tab[mini(i0 + 1, tab.size() - 1)], x - i0)


## [world offset of the man at chain time t, a step window plays, the feint playing ("" / "in" / "out") and its share]
func carry6(m: int, chain: Array, t: float) -> Array:
	var toward: Vector3 = axis * (1.0 if m == 0 else -1.0)
	var side := Vector3.UP.cross(toward).normalized()
	var sum := Vector3.ZERO
	var on := false
	var feint := ""
	var share := 0.0
	var t0 := 0.0
	for j in chain.size():
		var sg: Array = chain[j]
		var at := 0.0 if j == 0 else PRE_S + t0
		t0 += float(sg[2])
		var clip := str(sg[0])
		if not _is_step(clip) or t < at:
			continue
		var from := float(sg[1])
		var pos := from + minf(t - at, float(sg[2]))
		sum += (side if clip in SIDE6 else toward) * (_held6(m, clip, pos) - _held6(m, clip, from))
		var inside := t < at + float(sg[2]) + 0.1
		on = on or inside
		if FEINT6.has(clip) and t < at + float(sg[2]):
			feint = "in" if float(FEINT6[clip][1]) > 0.0 else "out"
			# the twitch rises over the first window of the pair and falls over the second
			share = (t - at) / maxf(float(sg[2]), 0.01)
			share = share if clip in ["fi_in_m", "fo_out_m"] else 1.0 - share
	return [sum, on, feint, share]


## the rig on man m at chain time t: hops (heels, hips up, a little air) and the feint's twitch, sway and hand dip
func rig6(m: int, t: float, step_on: bool, feint: String, share: float) -> void:
	var b = lifes[m]
	var hl := 0.0
	var air := 0.0
	if not step_on:
		var k := 0
		for h in _hops[m]:
			var x := (t - float(h)) / (HOP_W * 0.5)
			if absf(x) < 1.0:
				var bell := 0.5 * (1.0 + cos(PI * x))
				hl = float(_arg("hop_cm", "3")) * 0.01 * bell
				var every := int(_arg("air", "0"))
				if every > 0 and k % every == every - 1:
					air = float(_arg("air_cm", "0")) * 0.01 * bell
			k += 1
	b.heels = [hl, hl]
	b.feet = [Vector3.UP * air, Vector3.UP * air] if air > 0.0 else [Vector3.ZERO, Vector3.ZERO]
	var w := sin(PI * clampf(share, 0.0, 1.0)) if feint != "" else 0.0
	var toward: Vector3 = axis * (1.0 if m == 0 else -1.0)
	b.fwd = toward
	b.roll = deg_to_rad(TWITCH_DEG) * w * (1.0 if feint == "in" else -0.6) * (1.0 if m == 0 else -1.0)
	b.drop = [DIP_RAD * w, DIP_RAD * 0.7 * w]
	b.sway = toward * SWAY_M * w * (1.0 if feint == "in" else -1.0)
	b.dip = -(hl + air)
	b.cap = (STEP_CAP if step_on else 0.012) + air


## LIVEGUARD5's _lg_run with the side and feint windows and the rig's hop / feint (carry6 / rig6 in place of carry)
func _lg_run(key: String, name: String) -> void:
	if not CHAINS.has(key):
		await super._lg_run(key, name)
		return
	var chains: Array = CHAINS[key]
	for m in 2:
		for sg in chains[m]:
			if not _has(m, str(sg[0])):
				print("LG6_RUN no take %s" % sg[0])
				return
	var L: Array = LOOPS_LG[key]
	var span := float(L[2])
	var n := int(L[3])
	var bl := float(L[4])
	var times: Array = []
	for k in n:
		times.append(snappedf(PRE_S + span * k / float(n), 0.001))
	var rest := [Vector3.ZERO, Vector3.ZERO]
	for m in 2:
		rest[m] = carry6(m, chains[m], PRE_S + span + 1.0)[0]
		print("LG6_CARRY %s %s: the step windows end %.3f m from where they began (along %.3f, across %.3f; given back over the take)" % [name,
			["red", "blue"][m], (rest[m] as Vector3).length(), (rest[m] as Vector3).dot(axis), (rest[m] as Vector3).dot(Vector3.UP.cross(axis))])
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
				var kind := "step" if _is_step(clip) else "fidget"
				ev.append([at, func() -> void: stage.v2._play(who, clip, from, kind, false)])
				t0 += float(sg[2])
		return ev
	var each := func(t: float) -> void:
		var u := (t - PRE_S) / span
		for lb in blends:
			lb.w = smoothstep(1.0 - bl, 1.0, u) if u > 0.0 else 0.0
		for m in 2:
			var c: Array = carry6(m, chains[m], t)
			var back: Vector3 = (rest[m] as Vector3) * (clampf((t - PRE_S) / span, 0.0, 1.0) if t > PRE_S else 0.0)
			_node(m).global_position = (base[m] as Vector3) + (c[0] as Vector3) - back
			rig6(m, t - PRE_S, bool(c[1]), str(c[2]), float(c[3]))
	if _arg("feet", "0") == "1":
		await _feet_check6(name, build, each, PRE_S + span)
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
	_pin_gate(name, STEP_CAP + (float(_arg("hop_cm", "3")) + float(_arg("air_cm", "0"))) * 0.01)   # a hop lifts the ankle by design
	runs[name]["loop"] = span
	runs[name]["window"] = [float(L[1]), span]
	runs[name]["kind"] = "guard_loop"
	runs[name]["chain"] = chains
	runs[name]["hops"] = _hops
	_save()
	print("LG_RUN %s = chain red %s | blue %s, %.2f s, %d pictures" % [name, chains[0], chains[1], span, n])


## LG5_FEET (LIVEGUARD5's 3D boot check, the same build / carry / rig as the pictures) and what the chain holds a 10 s:
## side windows, feint pairs, hops. The film count (hops, side steps, feints as the real film is read) is liveguard6_measure.py's.
func _feet_check6(name: String, build: Callable, each: Callable, until: float) -> void:
	await _feet_check(name, build, each, until)
	var chains: Array = CHAINS[name.trim_prefix("lg_").trim_suffix("_r2")] if CHAINS.has(name.trim_prefix("lg_").trim_suffix("_r2")) else []
	for m in chains.size():
		var side := 0
		var feints := 0
		for sg in chains[m]:
			side += 1 if str(sg[0]) in SIDE6 else 0
			feints += 1 if str(sg[0]) in ["fi_in_m", "fo_out_m"] else 0
		var per10 := 10.0 / maxf(until - PRE_S, 0.1)
		print("LG6_CHAIN %s %s side windows %d (%.1f a 10 s), feints %d (%.1f), hops %d (%.1f)" % [name, ["red", "blue"][m], side, side * per10,
			feints, feints * per10, (_hops[m] as Array).size(), (_hops[m] as Array).size() * per10])
