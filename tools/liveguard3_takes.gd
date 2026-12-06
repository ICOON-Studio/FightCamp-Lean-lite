extends "res://tools/liveguard_loops.gd"
## LIVEGUARD3 (S602, ops/research/TASK_LIVEGUARD3.md): the ONE fix the whole-body audit named (docs/LIVEGUARD3_RESULT.md).
## The waiting men repeat the same 1.0-1.4 s window with both boots held (PlantBoth): on the reader their closest 1 s
## repeat is 0.9-3.3 cm (real film 7.6-14.4), the stance changes 2-14 cm in 2 s (real 15-53) and both men move in 14-24 %
## of the frames (real 62 %). So the loop is RE-CUT from the takes, not layered: one LONG take per man (never a 1 s cycle),
## either one take's whole length or a CHAIN of owned takes joined by the game's own take join (Player2._play, kind
## "fidget", the same call every loop uses), each man his own chain (so the two men are never twins), the boots free (the
## THINKLIFE4 rig pin only, lift cap 1.2 cm, as every loop has), the ease back to the first pose only over the last BLEND
## share. Nothing here is installed; it writes pictures into <out_dir> only.
##   render: python tools/hidden_desktop.py run ... --script res://tools/liveguard3_takes.gd -- <out_dir> art=toon set=m
##     south=blue layers=1 solo=1 px=1024 range=2 takes=<name>:<red chain>|<blue chain>/<pictures>[,...] [blend=0.08]
##     chain = clip@from+secs[;clip@from+secs...]   (a single clip@from+secs is one take's window, both men)
## Writes lg_<name>_r2_<k>.png (+ solo / mask) and frames.json exactly as liveguard_loops.gd does, so liveguard_film.py,
## liveguard_join.py, liveguard_sheet.py and ground_lock.py read it unchanged.

var CHAINS := {}   # name -> [[ [clip, from, secs], ... ] red, [...] blue]


func _run() -> void:
	if _arg("takes", "") != "":
		LOOPS_LG = {}
		var bl := float(_arg("blend", "0.08"))
		for spec in _arg("takes", "").split(","):
			var kv := spec.split(":")
			var c_n := kv[1].split("/")
			var men := c_n[0].split("|")
			var chains: Array = []
			for m in 2:
				var segs: Array = []
				for s in men[mini(m, men.size() - 1)].split(";"):
					var c_at := s.split("@")
					var a_l := c_at[1].split("+")
					segs.append([c_at[0], float(a_l[0]), float(a_l[1])])
				chains.append(segs)
			var span := 0.0
			for sg in chains[0]:
				span += float(sg[2])
			CHAINS[kv[0]] = chains
			LOOPS_LG[kv[0]] = [str(chains[0][0][0]), float(chains[0][0][1]), span, int(c_n[1]), bl, false]
		print("LG3_TAKES ", CHAINS)
	await super._run()


## liveguard_loops._lg_run with the take chain: every segment starts by the game's own join at its time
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
	var build := func() -> Array:
		_life_off()
		for lb in blends:
			lb.w = 0.0
		for pb in plants:
			pb.on = false
		await _home_guard(float(RANGE_LG[RANGE_AT]), 0)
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
				ev.append([at, func() -> void: stage.v2._play(who, clip, from, "fidget", false)])
				t0 += float(sg[2])
		return ev
	var each := func(t: float) -> void:
		var u := (t - PRE_S) / span
		for lb in blends:
			lb.w = smoothstep(1.0 - bl, 1.0, u) if u > 0.0 else 0.0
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
	_pin_gate(name, 0.012)
	runs[name]["loop"] = span
	runs[name]["window"] = [float(L[1]), span]
	runs[name]["kind"] = "guard_loop"
	runs[name]["chain"] = chains
	_save()
	print("LG_RUN %s = chain red %s | blue %s, %.2f s, %d pictures" % [name, chains[0], chains[1], span, n])
