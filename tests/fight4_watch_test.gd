extends SceneTree
## FIGHTNET2 (S597): the .exe WATCHES an online card-fight bout (Fight4Watch) - from a saved FIGHTNET1 log
## (tests/data/fightnet1_bout.json: two bot clients, a local f4_server, seed 4242; tests/data/fightnet1_live.json: the same
## bout polled live after round 1). Checks:
##  1. RERUN: seed + sheets + picks re-run through scripts/rules/fight4 give the server's log line for line and its result.
##  2. TAMPERED: another seed / a pick dropped / a changed TUNE do NOT re-run (the reason in words).
##  3. REPLAY: the fight screen plays the finished bout headless, inputs off, to the end panel; every line drawn, same result.
##  4. LIVE: the screen plays the live log, polls, gets the finished bout, checks it, draws the rest, same result.
##  5. STOP: a tampered bout stops the screen with the reason and draws nothing.
## Prints FIGHT4_WATCH ok beats=<n> same_result=true (or FIGHT4_WATCH FAIL ...) and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_watch_test.gd

const SCENE := "res://scenes/fight4/Fight4.tscn"
const D := preload("res://scripts/rules/fight4/F4Data.gd")
const W := preload("res://scripts/ui/fight4/Fight4Watch.gd")
const Net := preload("res://scripts/ui/fight4/Fight4WatchNet.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


static func load_json(p: String) -> Dictionary:
	var v = JSON.parse_string(FileAccess.get_file_as_string(p))
	return D.norm(v) if typeof(v) == TYPE_DICTIONARY else {}


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	var b := load_json("res://tests/data/fightnet1_bout.json")
	var lv := load_json("res://tests/data/fightnet1_live.json")
	if b.is_empty() or lv.is_empty():
		_fail("no saved FIGHTNET1 log in tests/data")
		_done(0, false)
		return
	# 0. a rules change since the saved log was made: remake it (both homes changed together, the server runs the new JS)
	var stale := W.tune_diff(b.get("tune", {}))
	if stale.size():
		_fail("tests/data was made with other rules (%s differ): node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data" % ", ".join(stale))
		_done(0, false)
		return
	# 1. the whole bout re-runs
	var rr := W.rerun(b)
	if str(rr.why) != "":
		_fail("the saved bout does not re-run: " + str(rr.why))
	print("RERUN lines=%d picks=%d winner=%d how=%s why='%s'" % [b.log.size(), b.picks.size(), int(rr.G.get("winner", -9)), str(rr.G.get("how", "")), str(rr.why)])
	# 2. tampered bouts do not
	var t1: Dictionary = b.duplicate(true)
	t1.seed = int(b.seed) + 1
	var t2: Dictionary = b.duplicate(true)
	(t2.picks as Array).remove_at(int(t2.picks.size() / 2))
	var t3: Dictionary = b.duplicate(true)
	t3.tune["exch"] = int(t3.tune.get("exch", 10)) + 1
	var whys: Array = []
	for t in [t1, t2, t3]:
		var w := str(W.rerun(t).why)
		whys.append(w)
		if w == "":
			_fail("a tampered bout re-ran as if it were the server's")
	print("TAMPERED seed='%s' | pick='%s' | tune='%s'" % whys)
	# 2b. the link parser
	var pl: Dictionary = Net.parse_link("https://punchers-chance-test.onrender.com/watch4.html?bout=b7")
	if pl.host != "https://punchers-chance-test.onrender.com" or pl.id != "b7" or Net.parse_link(" b12 ").id != "b12":
		_fail("the watch link parser: " + str(pl))
	# 3. replay on the screen
	var rep: Dictionary = await _watch([b])
	# 4. live: the log after round 1, then the same live log again (nothing new), then the finished bout
	var liv: Dictionary = await _watch([lv, lv, b])
	# 5. a tampered bout stops the screen, nothing drawn
	var st: Dictionary = await _watch([t1])
	if not st.stopped or st.seen != 0:
		_fail("a tampered bout was drawn (seen %d, stopped '%s')" % [st.seen, st.why])
	print("STOP why='%s' seen=%d" % [st.why, st.seen])
	var same: bool = rep.same and liv.same
	_done(rep.beats, same)


## the screen in watch mode on these server answers; waits for the end panel (wall clock, not frames)
func _watch(answers: Array) -> Dictionary:
	var scr = load(SCENE).instantiate()
	scr.beat_s = 0.0
	var wm = W.new(scr, null, str(answers[0].id))
	wm.queue = answers.duplicate()
	wm.hold_s = 0.0
	wm.poll_s = 0.0
	scr.wm = wm
	root.add_child(scr)
	var t0 := Time.get_ticks_msec()
	var states := {}
	var paused_once := false
	while not wm.done and wm.stopped == "" and Time.get_ticks_msec() - t0 < 240000:
		states[scr.state] = true
		if not paused_once and wm.beats > 30 and wm.mode == "replay":   # PAUSE holds the screen; NEXT EXCHANGE plays one more
			paused_once = true
			wm.toggle_pause()
			var at: int = wm.beats
			for i in 30:
				await process_frame
			var held: bool = wm.beats - at <= 12
			wm.next_exchange()
			for i in 60:
				await process_frame
			var one: int = wm.beats
			wm.toggle_pause()
			print("PAUSE held=%s next_exchange_lines=%d" % [held, one - at])
			if not held:
				_fail("PAUSE did not hold the screen")
		await process_frame
	var b: Dictionary = answers[answers.size() - 1]
	var res: Dictionary = b.get("result", {}) if typeof(b.get("result")) == TYPE_DICTIONARY else {}
	var G: Dictionary = scr.G
	var out := {"beats": wm.beats, "seen": scr.seen, "stopped": wm.stopped != "", "why": wm.stopped, "same": false}
	if wm.stopped == "":
		var lines_ok: bool = scr.seen == b.log.size() and W.compare_log(G.log, b.log) == ""
		out.same = lines_ok and res.size() and int(G.winner) == int(res.winner) and W.same(G.score, res.score) and bool(G.over)
		var bar: Node = scr.stage.find_child("WatchBar", true, false)
		var inputs_off: bool = not states.has("lead") and not states.has("answer") and not states.has("react") and not states.has("corner")
		print("WATCH mode=%s beats=%d seen=%d of %d state=%s winner=%d/%d score=%s/%s bar=%s inputs_off=%s states=%s" % [wm.mode, wm.beats, scr.seen,
			b.log.size(), scr.state, int(G.winner), int(res.get("winner", -9)), str(G.score), str(res.get("score")), bar != null, inputs_off, str(states.keys())])
		if not wm.done or scr.state != "end":
			_fail("%s: the screen did not reach the end (state %s, %d of %d lines)" % [wm.mode, scr.state, scr.seen, b.log.size()])
		if not out.same:
			_fail("%s: the screen's bout is not the server's" % wm.mode)
		if not inputs_off:
			_fail("%s: the screen asked for a pick" % wm.mode)
		if scr.over_layer.find_child("WatchAgain", true, false) == null:
			_fail("%s: no WATCH AGAIN on the end panel" % wm.mode)
		_bounds(scr, wm.mode)
		if bar != null:   # the bar sits in the ring corner: clear of the tiles, the big line and the plates
			var br: Rect2 = (bar as Control).get_global_rect()
			var Kit = preload("res://scripts/ui/fight4/Fight4Kit.gd")
			for r in [Kit.TILE_R, Kit.BIG_R, Rect2(0, 0, 600, 200)]:
				if br.intersects(r):
					_fail("%s: the watch bar %s covers %s" % [wm.mode, str(br), str(r)])
	scr.queue_free()
	await process_frame
	return out


## every visible Control of the watch screen inside 1920x1080
func _bounds(scr: Control, tag: String) -> void:
	var bad: Array = []
	for n in scr.find_children("*", "Control", true, false):
		var c: Control = n
		if not c.is_visible_in_tree() or c.size.x < 2 or c.size.y < 2:
			continue
		var r := c.get_global_rect()
		if r.position.x < -1 or r.position.y < -1 or r.end.x > 1921 or r.end.y > 1081:
			if str(c.get_path()).contains("WatchBar") or str(c.get_path()).contains("over_layer") or c is Button:
				bad.append("%s %s" % [c.name, str(r)])
	print("BOUNDS %s outside=%d %s" % [tag, bad.size(), ", ".join(bad.slice(0, 4))])
	if bad.size():
		_fail("%s: watch controls outside the screen" % tag)


func _done(beats: int, same: bool) -> void:
	if failures == 0 and same:
		print("FIGHT4_WATCH ok beats=%d same_result=true" % beats)
	else:
		print("FIGHT4_WATCH FAIL failures=%d beats=%d same_result=%s" % [failures, beats, same])
	quit(1 if failures > 0 or not same else 0)
