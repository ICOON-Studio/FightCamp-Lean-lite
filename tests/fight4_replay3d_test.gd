extends SceneTree
## REPLAY3D1 (S597): a finished card fight replays in the 3D ring (scripts/fight4replay). Checks:
##  1. JS: a bout saved by fight4_dump.mjs (set=boutfile -> tests/data/silk_iron_30.fcbout.json) re-runs whole through the
##     GDScript rules (every log line, the result) and gives the SAME beat list as the JS log -> diff=0.
##  2. NET: an online bout log (tests/data/fightnet1_bout.json, FIGHTNET1) converts to the same shape and re-runs.
##  3. TAMPERED: another seed / a pick dropped / a changed line do not re-run (the reason in words).
##  4. FILE: save -> load gives the same bout and beats; a house bout made on the spot re-runs too.
##  5. BEATS: one punch beat per punch line (crit = big, blocked = blocked, the rest misses with a defence), a count beat per
##     knockdown, a bell per round, the end last, times never go back; stand-in clips listed.
##  6. SCREEN (headless, no ring): plays every beat in order to the end panel, names the winner; a tampered bout plays nothing.
##  7. TITLE: REPLAY A FIGHT is on the title menu; its pick screen lists the house bout and refuses a bad file.
## Prints REPLAY3D ok beats=<n> diff=0 (or REPLAY3D FAIL ...) and quits 1 on a failure.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_replay3d_test.gd

const Bout := preload("res://scripts/fight4replay/F4Bout.gd")
const Beats := preload("res://scripts/fight4replay/F4BeatList.gd")
const Replay3D := preload("res://scripts/fight4replay/Replay3D.gd")
const Pick := preload("res://scripts/fight4replay/ReplayPick.gd")
const Title := preload("res://scripts/ui/TitleScreen.gd")
const JS_FILE := "res://tests/data/silk_iron_30.fcbout.json"
const NET_FILE := "res://tests/data/fightnet1_bout.json"
const MOVES := ["jab", "cross", "lead_hook", "rear_hook", "body_hook", "rear_uppercut", "step_in", "step_out", "clinch", "count", "bell", "end"]

var failures := 0


class StubMain extends Node:
	var save_path := "user://replay3d_test_no_save.json"
	func act(_a: String, _b: String) -> void:
		pass


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	root.size = Vector2i(1920, 1080)
	# 1. the JS bout
	var B: Dictionary = Bout.load_file(JS_FILE)
	if B.is_empty():
		_fail("no JS bout file: node proto/twohands/tools/fight4_dump.mjs set=boutfile a=silk b=iron seed=30")
		_done(0, -1)
		return
	var rr: Dictionary = Bout.rerun(B)
	if str(rr.why) != "":
		_fail("the JS bout does not re-run: %s (remake it with the dump if the rules changed)" % rr.why)
		_done(0, -1)
		return
	var js: Dictionary = Beats.build(B.log, B.names)
	var gd: Dictionary = Beats.build(rr.G.log, B.names)
	var df: Dictionary = Beats.diff(js.beats, gd.beats)
	print("JS lines=%d picks=%d winner=%d how=%s beats=%d rounds=%d seconds=%.1f stand_in=%s" % [B.log.size(), B.picks.size(),
		int(rr.G.winner), str(rr.G.how), js.beats.size(), js.rounds.size(), float(js.seconds), JSON.stringify(js.stand_in)])
	if int(df.n) != 0:
		_fail("the JS log and the GDScript re-run give other beats: " + str(df.first))
	_beats_ok(B.log, js, "js")
	# 2. an online bout log
	var N: Dictionary = Bout.load_file(NET_FILE)
	var stale: Array = preload("res://scripts/ui/fight4/Fight4Watch.gd").tune_diff(N.get("tune", {})) if N.size() else []
	var nr: Dictionary = Bout.rerun(N) if N.size() else {"why": "no file"}
	print("NET made=%s names=%s why='%s'" % [str(N.get("made", "")), str(N.get("names", [])), str(nr.why)])
	if stale.size():   # the saved log is older than today's rules (as fight4_watch_test: remake it, do not fail the replay)
		print("NET SKIP: the log was made with other rules (%s differ): node proto/twohands/tools/f4_two_bots.mjs base=spawn seed=4242 save=tests/data" % ", ".join(stale.slice(0, 4)))
	elif str(nr.why) != "":
		_fail("the online bout log does not re-run: " + str(nr.why))
	else:
		_beats_ok(N.log, Beats.build(nr.G.log, N.names), "net")
	# 3. tampered
	var t1: Dictionary = B.duplicate(true)
	t1.seed = int(B.seed) + 1
	var t2: Dictionary = B.duplicate(true)
	(t2.picks as Array).remove_at(int(t2.picks.size() / 2))
	var t3: Dictionary = B.duplicate(true)
	for e in t3.log:
		if int(e.get("p", 0)) == 1 and int(e.get("dmg", 0)) > 0:
			e.dmg = int(e.dmg) + 1
			break
	var whys: Array = []
	for t in [t1, t2, t3]:
		var w := str(Bout.rerun(t).why)
		whys.append(w)
		if w == "":
			_fail("a tampered bout re-ran as if it were the file's")
	print("TAMPERED seed='%s' | pick='%s' | line='%s'" % whys)
	# 4. save / load, a house bout
	var path := Bout.save(B, "user://replay3d_test" + Bout.EXT)
	var L: Dictionary = Bout.load_file(path)
	if L.is_empty() or Beats.diff(Beats.build(L.log, L.names).beats, js.beats).n != 0 or str(Bout.rerun(L).why) != "":
		_fail("a saved bout does not load back the same")
	DirAccess.remove_absolute(path)
	var H: Dictionary = Bout.house("silk", "iron", 30)
	var hw := str(Bout.rerun(H).why)
	var hb: Dictionary = Beats.build(H.log, H.names)
	print("HOUSE picks=%d lines=%d beats=%d winner=%d why='%s'" % [H.picks.size(), H.log.size(), hb.beats.size(), int(H.result.winner), hw])
	if hw != "" or hb.beats.size() < 20:
		_fail("the house bout does not re-run or is empty")
	# LOCK2 item E (cup598 r2, John): a rolled punch's log line reads ROLLED, not SLIPPED - in a GDScript house bout and in the JS file
	var rolled := 0
	for sd in range(30, 46):
		var HR: Dictionary = Bout.house("iron", "ghost", sd) if sd > 30 else H
		for e in HR.log + B.log:
			if int(e.get("p", 0)) == 1 and str(e.get("res", "")) == "slipped" and str(e.get("id", "")) in ["hook", "rhook", "check", "over", "bhook", "headk"]:
				rolled += 1
				if str(e.get("t", "")).find(": ROLLED (") < 0:
					_fail("a rolled punch is logged as: " + str(e.get("t", "")))
		if rolled >= 3:
			break
	print("ROLLED lines=%d" % rolled)
	if rolled == 0:
		_fail("no rolled punch found in 16 house bouts (the check read nothing)")
	# 6. the screen, headless
	var seen: Dictionary = await _screen(B)
	var bad: Dictionary = await _screen(t1)
	if not bad.stopped or bad.fired != 0:
		_fail("a tampered bout was played (fired %d)" % bad.fired)
	# 7. the title menu and the pick screen
	await _title()
	_done(js.beats.size() if seen.ok else 0, int(df.n))


## the beat list against its log
func _beats_ok(log: Array, list: Dictionary, tag: String) -> void:
	var beats: Array = list.beats
	var punches := 0
	var kds := 0
	var bells := 0
	for e in log:
		punches += 1 if int(e.get("p", 0)) == 1 else 0
		kds += 1 if int(e.get("kd", 0)) == 1 else 0
		bells += 1 if int(e.get("round", 0)) == 1 else 0
	var bp := 0
	var bc := 0
	var bb := 0
	var last := -1.0
	for b in beats:
		if not str(b.move) in MOVES:
			_fail("%s: a beat the ring cannot play: %s" % [tag, str(b.move)])
		if float(b.t) < last - 0.0001 and str(b.move) != "count":
			_fail("%s: time goes back at line %d (%.2f < %.2f)" % [tag, int(b.line), float(b.t), last])
		last = maxf(last, float(b.t))
		if b.has("card"):
			bp += 1
			var res := str(b.res)
			var want := "lands" if res in ["hit", "crit"] else ("blocked" if res == "blocked" else "misses")
			if str(b.result) != want or bool(b.big) != (res == "crit") or (want == "misses" and str(b.def) == ""):
				_fail("%s: line %d %s shown as %s big=%s def=%s" % [tag, int(b.line), res, str(b.result), str(b.big), str(b.def)])
		bc += 1 if str(b.move) == "count" else 0
		bb += 1 if str(b.move) == "bell" else 0
	if bp != punches or bb != bells or bc < kds or str(beats[beats.size() - 1].move) != "end":
		_fail("%s: punches %d/%d bells %d/%d counts %d (knockdowns %d) last %s" % [tag, bp, punches, bb, bells, bc, kds, str(beats[beats.size() - 1].move)])
	print("BEATS %s punches=%d counts=%d bells=%d rounds=%d end=%s" % [tag, bp, bc, bb, list.rounds.size(), str(beats[beats.size() - 1].move)])


func _screen(B: Dictionary) -> Dictionary:
	var v = Replay3D.new()
	root.add_child(v)
	await process_frame
	v.start(B)
	Engine.time_scale = 40.0
	var t0 := Time.get_ticks_msec()
	while v.playing and Time.get_ticks_msec() - t0 < 60000:
		await process_frame
	Engine.time_scale = 1.0
	var out := {"ok": false, "stopped": str(v.stopped) != "", "fired": v.fired.size()}
	if str(v.stopped) == "":
		var w := int(B.result.winner)
		var won: bool = str(v._banner.text).contains(str(B.names[w]).to_upper()) if w >= 0 else true
		var again: Node = v.find_child("WatchAgain", true, false)
		out.ok = v.done and v.fired.size() == v.beats.size() and won and again != null and (v.find_child("ReplayEnd", true, false) as Control).visible
		print("SCREEN fired=%d of %d done=%s banner='%s' end_panel=%s 3d=%s" % [v.fired.size(), v.beats.size(), v.done, v._banner.text,
			again != null, v.with_3d])
		if not out.ok:
			_fail("the replay screen did not play the bout to its end panel")
	else:
		print("SCREEN stopped='%s'" % v.stopped)
	v.close()
	await process_frame
	return out


func _title() -> void:
	var m := StubMain.new()
	root.add_child(m)
	var ts = Title.new()
	m.add_child(ts)
	ts.build(m)
	await process_frame
	await process_frame
	var item: Control = ts.find_child("ReplayFight", true, false)
	var menu: Control = ts.find_child("TitleMenu", true, false)
	var r: Rect2 = menu.get_global_rect() if menu != null else Rect2()
	# with a save the menu has one more line (RESUME; S597 dropped LOAD CAREER, the same action): one row + 6 apart
	var worst := r.size.y + (item.size.y + 6.0 if item != null else 60.0)
	print("TITLE replay_item=%s menu=%s worst_case_h=%.0f" % [item != null, str(r), worst])
	if item == null:
		_fail("REPLAY A FIGHT is not on the title menu")
	if worst > 1080.0:
		_fail("the title menu would not fit 1080 with a save (%.0f px)" % worst)
	var p = Pick.new()
	m.add_child(p)
	await process_frame
	var rows: Array = p.list.get_children()
	p.play_file("res://tests/data/fightnet1_live.json")   # a live (unfinished) log: no seed yet, nothing to play
	print("PICK rows=%d first='%s' note='%s'" % [rows.size(), (rows[0] as Button).text if rows.size() else "", p.note.text])
	if rows.is_empty() or not (rows[0] as Button).text.begins_with("A HOUSE BOUT") or p.note.text == "" or not is_instance_valid(p):
		_fail("the pick screen: no house bout row, or a bad file was not refused")
	m.queue_free()
	await process_frame


func _done(beats: int, diff: int) -> void:
	if failures == 0 and diff == 0:
		print("REPLAY3D ok beats=%d diff=%d" % [beats, diff])
	else:
		print("REPLAY3D FAIL failures=%d beats=%d diff=%d" % [failures, beats, diff])
	quit(1 if failures > 0 or diff != 0 else 0)
