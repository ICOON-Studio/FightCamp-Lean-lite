extends "res://tools/groundfix1_check.gd"
## GROUNDFIX4 (S602) - the ground INSTRUMENT, and the tail test it was written for. ops/research/TASK_GROUNDFIX4.md, whose
## METHOD line this file follows: "ground truth work measures the DATA, not the drawn pair: GrapplePlayer's carried placement
## (`_place`) and GrappleLimbs are on inside the tool's 'pure' arm, they are frame-rate dependent, and they decide the
## numbers - fix the instrument before authoring another key."
## THE TAIL TEST: the authored butterfly sweep 1359 (assets/grapplemap/authored/1359.json) played WHOLE, and its last
## keyframes (u 12.75 to 13) played ALONE, both through tools/groundfix1_check.gd's path. The two END poses must agree on
## torso-in-torso (BAR_TAIL_CM), the roll must not gain a snap (BAR_POP_M), and the numbers must NOT depend on the frame time
## (TIME_SCALES) - that is what GROUNDFIX3 measured: the arm's placement ran at `get_process_delta_time()`, so pos_99's
## parked limb read 1.7 / 1.8 / 2.7 / 5.2 cm at fixed 30 / 60 / 120 / 240 fps, and the whole 1359's end read 13.2 v the
## tail's 4.0 (the pair drawn 9.2 cm from where the pose puts it).
## ON MAIN'S OLD INSTRUMENT this test is RED (13.2 v 4.0). On GROUNDFIX4's pure arm (both display layers OFF, the step
## pinned: groundview1_film._setup) it is GREEN - the end pose is the pose, whole and alone alike - and the CONTROL below
## prints the drawn arm's numbers for the record (the game arm keeps both layers; that is the pair as drawn).
## "Alone" = a recording measured on its own: the player's carried layers reset and GrapplePose's `_mem` emptied (the tool's
## own `_fresh()` does both now), with the tail's key times rebased to 0 (a move alone starts at t = 0).
## The numbers are frame-rate independent by construction; three runs of this file (--fixed-fps 30 / 60 / 120) print the same
## GF4_JSON line (docs/GROUNDFIX4_RESULT.md). The ground work runs it as
##   TESTS="grapple_roll_memory_test bjj_match_test bjj_mat_test file_limits_test" JOBS=1 sh tools/run_tests.sh

const MOVE_ID := 1359
const AUTHORED := "res://assets/grapplemap/authored/1359.json"
const TAIL_U := 12.75       # the tail cut: the last two authored keyframes of the sweep
const BAR_TAIL_CM := 1.0    # how far the two end poses may disagree, torso-in-torso (main's old arm: 13.2 v 4.0)
const BAR_POP_M := 0.03     # GRAPPLEFIX1's one-frame pop bar, kept on this roll too
const BAR_TIME_CM := 0.1    # the same play at another frame delta must read the same number
const TIME_SCALES := [1.0, 4.0]

var failures := 0


func _initialize() -> void:
	gf_id = MOVE_ID
	nofilm = true
	await _setup()
	_check(not bool(gv_player.get("_place_on")) and not bool(gv_player.get("_limbs_on")),
		"the arm lays no display layer on (place/limbs OFF)")
	_check(float(gv_player.get("step_dt")) >= 0.0, "the arm's step is pinned (%.5f s), not the frame's own delta" % float(gv_player.get("step_dt")))
	var arm := "pure place=%s limbs=%s step=%.5f" % ["on" if gv_player.get("_place_on") else "OFF",
		"on" if gv_player.get("_limbs_on") else "OFF", float(gv_player.get("step_dt"))]
	var orig: Array = (gv_db[MOVE_ID] as Dictionary)["frames"]
	var err := use_authored(gv_db, MOVE_ID, AUTHORED)
	if err != "":
		_check(false, err)
		quit(1)
		return
	var us: Array = authored_u(AUTHORED)
	var frames: Array = (gv_db[MOVE_ID] as Dictionary)["frames"]
	var kt := Timing.key_times(orig)   # the recording's own key times; the authored u map onto them (groundfix1_check.timed)
	var cut := _first_at(us, TAIL_U)
	var tail_frames: Array = frames.slice(cut)
	var whole_times := timed(kt, us)
	var tail_times := _from_zero(timed(kt, us.slice(cut)))
	var whole: Dictionary = await _play(frames, whole_times)
	var w_end := _end_cm()
	var w_pop := float(whole["pop_m"])
	var tail: Dictionary = await _play(tail_frames, tail_times)
	var t_end := _end_cm()
	# The frame-time guard runs on the arm that WAS broken (the drawn pair, whose placement ran at the frame's own delta):
	# a 4x delta must not move the number. A pure arm cannot show this (its step was always pinned), so it is no guard.
	var scaled: Array = []
	var drawn_peak := 0.0
	for ts in TIME_SCALES:
		Engine.time_scale = ts
		var dr: Dictionary = await _play(frames, whole_times, true)
		scaled.append(_end_cm())
		if is_equal_approx(ts, 1.0):
			drawn_peak = float(dr["torso_in_m"]) * 100.0
	Engine.time_scale = 1.0
	var d_end := float(scaled[0])
	var d_cm := absf(w_end - t_end)
	var ts_cm := absf(float(scaled[0]) - float(scaled[1]))
	print("GF3_TAIL whole %.1f alone %.1f" % [w_end, t_end])
	print("GF4_JSON " + JSON.stringify({"move": MOVE_ID, "arm": arm,
		"whole_end_cm": snappedf(w_end, 0.1), "alone_end_cm": snappedf(t_end, 0.1), "diff_cm": snappedf(d_cm, 0.1),
		"whole_peak_cm": snappedf(float(whole["torso_in_m"]) * 100.0, 0.1), "alone_peak_cm": snappedf(float(tail["torso_in_m"]) * 100.0, 0.1),
		"whole_park_cm": snappedf(float(whole["limb_park_m"]) * 100.0, 0.1), "whole_pop_cm": snappedf(w_pop * 100.0, 0.1),
		"drawn_time_scale_ends_cm": scaled.map(func(x): return snappedf(float(x), 0.1)),
		"drawn_time_scale_diff_cm": snappedf(ts_cm, 0.1), "drawn_whole_peak_cm": snappedf(drawn_peak, 0.1),
		"time_scales": TIME_SCALES}))
	_check(d_cm <= BAR_TAIL_CM, "the end pose is the pose: whole %.1f cm v alone %.1f cm torso-in-torso at the end (bar %.1f cm)" % [
		w_end, t_end, BAR_TAIL_CM])
	_check(w_pop <= BAR_POP_M, "the roll does not snap: whole pop %.1f cm (bar %.1f)" % [w_pop * 100.0, BAR_POP_M * 100.0])
	_check(ts_cm <= BAR_TIME_CM, "no arm's number depends on the frame time: the drawn pair's end reads %.1f cm at time_scale %.1f v %.1f cm at %.1f (bar %.1f cm)" % [
		float(scaled[0]), TIME_SCALES[0], float(scaled[1]), TIME_SCALES[1], BAR_TIME_CM])
	print("GF4_DRAWN (the game arm's look, for the record) end %.1f cm" % d_end)
	print("GROUNDFIX4 failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## One play of these keyframes at these times, from a fresh state (the tool does this itself: `_fresh()`), as the tool measures
## it. `layers` on = the drawn arm (the CONTROL): the carried whole-body placement and GrappleLimbs' offsets are laid on.
func _play(frames: Array, times: PackedFloat32Array, layers: bool = false) -> Dictionary:
	gv_player.set("_place_on", layers)
	gv_player.set("_limbs_on", layers)
	gf_times = times
	return await _measure({"frames": frames, "title": "1359"})


## The deepest torso-in-torso on the frame just measured (the play's last frame is still in the tool's bone cache).
func _end_cm() -> float:
	if _cache[0].size() < GD.BONES.size() or _cache[1].size() < GD.BONES.size():
		return -1.0
	return GD.deepest(GD.parts(_cache[0])["torso"], GD.parts(_cache[1])["torso"]) * 100.0


## One authored keyframe at or after `u` (the tail cut).
func _first_at(us: Array, u: float) -> int:
	for i in us.size():
		if float(us[i]) >= u - 1e-6:
			return i
	return maxi(0, us.size() - 2)


## A tail played alone starts at t = 0 (the tool's times are the whole move's clock).
static func _from_zero(times: PackedFloat32Array) -> PackedFloat32Array:
	var t := times.duplicate()
	var base := t[0] if t.size() > 0 else 0.0
	for i in t.size():
		t[i] -= base
	return t


func _check(ok: bool, what: String) -> void:
	print(("  ok   " if ok else "  FAIL ") + what)
	if not ok:
		failures += 1
