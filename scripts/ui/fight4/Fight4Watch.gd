extends RefCounted
## FIGHTNET2 (S597, owner: "...play vs your figther and we can watch it happen in the hud"): the fight screen WATCHES a bout
## played on the card-fight server (FIGHTNET1: proto/twohands/site/f4_server.mjs, GET /api/f4/bout?id=). Nothing is picked
## here: all inputs are off, both sheets show in the watch bar (bottom left), and the screen draws exactly what the server's
## rules played - the same look C ring, plates, tiles, narrator and big moments as a bout he plays.
## - A FINISHED bout (seed + sheets + picks): first re-run whole through scripts/rules/fight4 (the GDScript port, 0-diff with
##   the JS); every log line and the result must match the server's, else the screen says so and draws nothing. Then it plays
##   pick by pick through the same rules, as a replay: PAUSE / PLAY, NEXT EXCHANGE.
## - A LIVE bout (the seed stays secret until the end - FIGHTNET1's no-cheating rule): the server's own log lines, one
##   exchange at a time, polled every 2 s; the moment the bout ends, the whole bout is re-run as above - a log that does not
##   re-run stops the screen with the reason.
## Fight4WatchNet does the HTTP (sign-in cookie in user://, never the code); Fight4WatchPick is TITLE > WATCH A FIGHT.

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const R := preload("res://scripts/rules/fight4/F4Rules.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")
const Kit := preload("res://scripts/ui/fight4/Fight4Kit.gd")
const Set4 := preload("res://scripts/ui/fight4/Fight4Set.gd")
const STYLE_N := {"out": "out-fighter", "press": "pressure fighter", "counter": "counter-puncher"}
const BAR_R := Rect2(24, 244, 400, 292)   # the watch bar: in the blue ring corner, clear of the men, the plates and the tiles

static var on := false   # a watched bout is on screen: the HUD names both men (no "YOUR LEAD" / "YOU WIN")
static var names := ["", ""]

var scr
var net = null           # Fight4WatchNet; null in tests (the bouts come from queue)
var bout_id := ""
var queue: Array = []    # tests: the server's answers, one per poll
var B: Dictionary = {}
var mode := ""           # replay | live
var drawn := 0           # server lines handed to the screen (live)
var verified := false
var paused := false
var nudge := false
var stopped := ""        # why the screen stopped (a log that does not re-run, no bout)
var done := false
var beats := 0           # log lines the screen played
var hold_s := 1.6        # the pause after an exchange
var poll_s := 2.0
var shots := ""          # user arg shots=<dir>: three stills of the watched bout (acceptance, on the hidden desktop)
var shot_n := 0
var bar: Control
var status: Label
var pause_b: Button


func _init(screen, net_node = null, id: String = "") -> void:
	scr = screen
	net = net_node
	bout_id = id


# ---- the pure part (tests/fight4_watch_test.gd) ----
static func fighter_of(s: Dictionary) -> Dictionary:
	var a: Dictionary = (s.get("a", {}) as Dictionary).duplicate()
	a["reach"] = int(s.get("reach", 0))
	return {"id": str(s.get("name", "")), "n": str(s.get("name", "")), "style": str(s.get("style", "")), "a": a}


static func same(a, b) -> bool:
	if typeof(a) == TYPE_ARRAY or typeof(b) == TYPE_ARRAY:
		if typeof(a) != TYPE_ARRAY or typeof(b) != TYPE_ARRAY or a.size() != b.size():
			return false
		for i in a.size():
			if not same(a[i], b[i]):
				return false
		return true
	if typeof(a) == TYPE_DICTIONARY or typeof(b) == TYPE_DICTIONARY:
		if typeof(a) != TYPE_DICTIONARY or typeof(b) != TYPE_DICTIONARY or a.size() != b.size():
			return false
		for k in a:
			if not b.has(k) or not same(a[k], b[k]):
				return false
		return true
	if (typeof(a) == TYPE_INT or typeof(a) == TYPE_FLOAT) and (typeof(b) == TYPE_INT or typeof(b) == TYPE_FLOAT):
		return absf(float(a) - float(b)) < 1e-9
	return a == b


## the TUNE keys where the server's rules and ours differ (a rules change on one side breaks every replay)
static func tune_diff(t: Dictionary) -> Array:
	var out: Array = []
	for k in t:
		if not D.TUNE.has(k) or not same(t[k], D.TUNE[k]):
			out.append(str(k))
	for k in D.TUNE:
		if not t.has(k):
			out.append(str(k))
	return out


static func new_watch_game(b: Dictionary) -> Dictionary:
	var sh: Array = b.get("sheets", [])
	var G: Dictionary = R.new_game(fighter_of(sh[0]), fighter_of(sh[1]), int(b.get("seed", 1)))
	G.askCorner = (b.get("askCorner", [1, 1]) as Array).duplicate()
	return G


## one recorded pick through the rules ('' = played, else why it cannot be)
static func apply_pick(G: Dictionary, p: Dictionary) -> String:
	var kind := str(p.get("p", ""))
	if kind == "retire":
		G.over = true
		G.winner = 1 - int(p.get("k", 0))
		G.how = "retirement"
		return ""
	if G.over:
		return "a %s pick after the end" % kind
	if kind != str(G.phase):
		return "the server played %s while the rules wait for %s" % [kind, G.phase]
	match kind:
		"lead":
			if not C.plan_legal(G, p.get("plan", {})):
				return "the rules do not allow that lead (%s)" % JSON.stringify(p.get("plan", {}))
			R.set_lead(G, p.get("plan", {}))
		"answer":
			R.set_answer(G, p.get("ans", {}))
		"react":
			R.react(G, p.get("ch", {}))
		"corner":
			R.set_corner(G, int(p.get("k", 0)), str(p.get("pick", "")))
		_:
			return "an unknown pick " + kind
	return ""


## the first line where the rules' log and the server's differ ('' = none); upto < 0: the whole log, same length too
static func compare_log(mine: Array, theirs: Array, upto: int = -1) -> String:
	var n: int = theirs.size() if upto < 0 else mini(upto, theirs.size())
	for i in n:
		if i >= mine.size():
			return "line %d: the server says '%s', the rules stop before it" % [i + 1, str(theirs[i].get("t", ""))]
		var e: Dictionary = mine[i]
		var j: Dictionary = theirs[i]
		if str(e.get("t", "")) != str(j.get("t", "")) or not same(e.get("s"), j.get("s")) or not same(e.get("v"), j.get("v")) \
				or not same(e.get("r"), j.get("r")) or not same(e.get("x"), j.get("x")) or not same(e.get("d"), j.get("d")):
			return "line %d: the server says '%s', the rules say '%s'" % [i + 1, str(j.get("t", "")), str(e.get("t", ""))]
	if upto < 0 and mine.size() != theirs.size():
		return "the rules wrote %d lines, the server %d" % [mine.size(), theirs.size()]
	return ""


## the whole bout re-run: {"G": the game, "why": '' when seed + sheets + picks give the server's log and result}
static func rerun(b: Dictionary) -> Dictionary:
	if not b.has("seed") or not b.has("picks"):
		return {"G": {}, "why": "the bout is not over: the server has not shown the seed yet"}
	if b.has("tune"):
		var td := tune_diff(b.tune)
		if td.size():
			return {"G": {}, "why": "the server plays other rules (%s differ): update the game" % ", ".join(td.slice(0, 4))}
	var G := new_watch_game(b)
	var picks: Array = b.picks
	for i in picks.size():
		var why := apply_pick(G, picks[i])
		if why != "":
			return {"G": G, "why": "pick %d: %s" % [i + 1, why]}
		if str(picks[i].get("p", "")) == "retire":
			break
	var bad := compare_log(G.log, b.get("log", []))
	if bad != "":
		return {"G": G, "why": bad}
	var res = b.get("result", null)
	if typeof(res) == TYPE_DICTIONARY:
		if int(res.get("winner", -1)) != int(G.winner):
			return {"G": G, "why": "the rules give the bout to %s, the server to %s" % [_who(b, int(G.winner)), _who(b, int(res.get("winner", -1)))]}
		if res.has("score") and not same(res.score, G.score) and str(G.how) != "retirement":
			return {"G": G, "why": "the rules score it %s, the server %s" % [str(G.score), str(res.score)]}
	if not G.over:
		return {"G": G, "why": "the picks end before the bout does"}
	return {"G": G, "why": ""}


static func _who(b: Dictionary, k: int) -> String:
	return "nobody (a draw)" if k < 0 else str(b.sheets[k].get("name", "?"))


## the end of the next exchange in the server's log (as f4_server's cutOf: a lead change, a round, a corner, the end)
static func next_cut(L: Array, from: int) -> int:
	for i in range(from, L.size()):
		var e: Dictionary = L[i]
		if e.get("lead", null) != null or e.get("round", false) or e.get("corner", null) != null or e.get("end", false):
			return i + 1
	return L.size()


## a live bout's game is the server's lines: the bars, the round, the lead and the distance as the last line says
static func patch(G: Dictionary, e: Dictionary) -> void:
	if e.has("s"):
		for k in [0, 1]:
			var s: Array = e.s[k]
			G.f[k].head = s[0]
			G.f[k].body = s[1]
			G.f[k].st = s[2]
			G.f[k].gm = s[3]
	G.round = int(e.get("r", G.round))
	G.ex = int(e.get("x", G.ex + 1)) - 1
	if e.has("v"):
		G.lead = int(e.v.get("lead", G.lead))
		G.score = (e.v.get("score", G.score) as Array).duplicate()
		G.kds = (e.v.get("kds", G.kds) as Array).duplicate()
		G.roundDealt = (e.v.get("rd", G.roundDealt) as Array).duplicate()
	if e.has("d"):
		G.x = [int(G.x[0]), int(G.x[0]) + int(e.d)]


## the HUD's words while a bout is watched: the men by name
static func lead_word(G: Dictionary, k: int) -> String:
	return "YOUR LEAD" if k == 0 and not on else str(G.f[k].n).to_upper() + " LEADS"


## a tile's head ("YOU - 1" in a bout he plays, the man's name when watched)
static func side_word(side: String, him: String) -> String:
	return (str(names[0]).to_upper() if on else "YOU") if side == "me" else him.to_upper()


static func win_word(G: Dictionary, w: int) -> String:
	return "YOU WIN" if w == 0 and not on else str(G.f[w].n).to_upper() + " WINS"


# ---- the flow on the screen (Fight4Screen.build calls begin() instead of the pick) ----
func begin() -> void:
	on = true
	scr.tree_exiting.connect(func(): on = false)
	scr.auto_me = true
	scr.use_thread = false
	scr.G = R.new_game(scr.pick_ids[0], scr.pick_ids[1], 1)   # a game to read until the bout comes; the HUD stays hidden till then
	scr.hud.visible = false
	scr.panels.visible = false
	for a in OS.get_cmdline_user_args():
		if a.begins_with("shots="):
			shots = a.substr(6)
	_build_bar()
	_go(scr.run_id)


func _go(id: int) -> void:
	_say("FETCHING THE BOUT ...")
	var b: Dictionary = await _fetch()
	if id != scr.run_id:
		return
	if b.is_empty():
		_stop("NO BOUT TO SHOW", _net_error())
		return
	B = b
	_open()
	if not bool(B.get("live", false)):
		mode = "replay"
		var rr := rerun(B)
		if str(rr.why) != "":
			_stop("THIS BOUT DOES NOT RE-RUN", "The server's log and our rules disagree - nothing is drawn. " + str(rr.why))
			return
		verified = true
		await _replay(id)
	else:
		mode = "live"
		await _live(id)
	if id != scr.run_id or stopped != "":
		return
	_end()


func _fetch() -> Dictionary:
	if net == null:
		return queue.pop_front() if queue.size() else (B if B.size() else {})
	var r: Dictionary = await net.get_json("/api/f4/bout?id=" + bout_id.uri_encode())
	return r.get("json", {}) if int(r.get("code", 0)) == 200 and typeof(r.get("json")) == TYPE_DICTIONARY and r.json.has("log") else {}


func _net_error() -> String:
	return "Bout %s was not found." % bout_id if net == null else str(net.last_error)


func _open() -> void:
	var sh: Array = B.sheets
	names = [str(sh[0].get("name", "")), str(sh[1].get("name", ""))]
	Kit.she = str(sh[0].get("sex", "m")) == "f"
	Set4.career(false, Kit.she)
	scr.G = new_watch_game(B)   # live: the seed is secret - the lines carry every number, the sheets give the names
	scr.show.set_pace(scr.beat_s / 0.4)
	scr._reset_show()
	scr.hud.visible = true
	scr.panels.visible = true
	scr.sound.start()
	scr._clear(scr.over_layer)
	_fill_bar()


## a finished bout: pick by pick through the rules, the screen playing each pick's lines
func _replay(id: int) -> void:
	for p in B.picks:
		if id != scr.run_id:
			return
		apply_pick(scr.G, p)
		if str(p.get("p", "")) == "retire":
			scr.G.how = str((B.get("result", {}) as Dictionary).get("how", "retirement"))
			break
		await _play(id)


## a live bout: the server's lines, one exchange at a time; when it ends, the whole bout must re-run before the rest is drawn
func _live(id: int) -> void:
	while id == scr.run_id and stopped == "":
		var L: Array = B.log
		if not bool(B.get("live", false)) and not verified:
			var rr := rerun(B)
			if str(rr.why) != "" or compare_log(rr.G.get("log", []), scr.G.log, drawn) != "":
				_stop("THIS BOUT DOES NOT RE-RUN", "The server's log and our rules disagree - the screen stops here. " + str(rr.why))
				return
			verified = true
		if drawn < L.size():
			var cut := next_cut(L, drawn)
			for i in range(drawn, cut):
				scr.G.log.append(L[i])
			patch(scr.G, L[cut - 1])
			drawn = cut
			await _play(id)
			continue
		if verified:
			var G2: Dictionary = rerun(B).G
			G2.log = scr.G.log   # the very lines drawn (equal, checked): the end panel reads the rules' game
			if str((B.get("result", {}) as Dictionary).get("how", "")).begins_with("retirement"):
				G2.how = str(B.result.how)
			scr.G = G2
			return
		_say("LIVE - WAITING FOR THE NEXT EXCHANGE")
		await _sleep(poll_s, id)
		var nb: Dictionary = await _fetch()
		if nb.has("log"):
			B = nb


func _play(id: int) -> void:
	var before: int = scr.seen
	_say(("LIVE" if mode == "live" else "REPLAY") + " - ROUND %d" % int(scr.G.round))
	await scr._play_new(id)
	beats += scr.seen - before
	if id != scr.run_id:
		return
	var L: Array = scr.G.log
	if scr.seen and next_cut(L, scr.seen - 1) == scr.seen:   # an exchange ended: hold, pause or the next one
		await _shot("exchange")
		await _between(id)


func _between(id: int) -> void:
	var t0 := Time.get_ticks_msec()
	while id == scr.run_id:
		if nudge:
			nudge = false
			return
		if not paused and Time.get_ticks_msec() - t0 >= hold_s * 1000.0:
			return
		_say("PAUSED - NEXT EXCHANGE OR PLAY" if paused else ("LIVE" if mode == "live" else "REPLAY") + " - ROUND %d" % int(scr.G.round))
		await scr.get_tree().process_frame


func _sleep(s: float, id: int) -> void:
	var t0 := Time.get_ticks_msec()
	while id == scr.run_id and Time.get_ticks_msec() - t0 < s * 1000.0:
		await scr.get_tree().process_frame


func _end() -> void:
	done = true
	var G: Dictionary = scr.G
	scr.state = "end"
	scr.sound.end(G)
	scr.redraw()
	scr.over_ui.end(scr.over_layer)
	_say("RESULT - CHECKED" if verified else "RESULT")
	for b in ["Pause", "NextExchange"]:
		var n: Node = bar.find_child(b, false, false)
		if n:
			n.visible = false
	await _shot("end")


## the end panel's line and buttons (Fight4Over.end hands them here)
func end_buttons(p: Control) -> void:
	Kit.put(p, "Bout %s, played online. Re-run through our rules: the same %s." % [str(B.get("id", bout_id)), "fight, line for line" if verified else "result"],
		16, Kit.DIM, Rect2(40, 290, 880, 28), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	var again := Kit.button("WATCH AGAIN", 26, Kit.GOLD, Kit.INK, watch_again, "The whole bout again, from the first bell.")
	again.name = "WatchAgain"
	again.position = Vector2(500, 360)
	again.size = Vector2(360, 72)
	p.add_child(again)
	var bk := Kit.button("BACK", 20, Color("#232b3f"), Kit.TXT, scr.leave, "Back to the title.")
	bk.name = "Back"
	bk.position = Vector2(100, 366)
	bk.size = Vector2(220, 60)
	p.add_child(bk)


func watch_again() -> void:
	scr.run_id += 1
	done = false
	paused = false
	drawn = 0
	beats = 0
	stopped = ""
	queue = [B]
	var keep = net
	net = null   # the bout is over and checked: no need to ask the server again
	_go(scr.run_id)
	net = keep


func _stop(head: String, why: String) -> void:
	stopped = why
	scr.run_id += 1
	scr.sound.stop()
	scr.state = "end"
	scr._clear(scr.over_layer)
	var p: Panel = scr.over_ui._panel(scr.over_layer, 300)
	p.name = "WatchStopped"
	Kit.put(p, head, 44, Kit.HIM, Rect2(0, 30, 960, 64), HORIZONTAL_ALIGNMENT_CENTER, "slant")
	var l := Kit.put(p, why, 18, Kit.TXT, Rect2(60, 104, 840, 90), HORIZONTAL_ALIGNMENT_CENTER, "semi")
	l.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	var bk := Kit.button("BACK", 22, Kit.GOLD, Kit.INK, scr.leave, "Back to the title.")
	bk.name = "Back"
	bk.position = Vector2(370, 210)
	bk.size = Vector2(220, 60)
	p.add_child(bk)
	_say("STOPPED")


# ---- the watch bar: what is watched, both sheets, PAUSE / NEXT EXCHANGE / BACK ----
func _build_bar() -> void:
	bar = Kit.box(scr.stage, BAR_R, Color(0.02, 0.03, 0.05, 0.9), Kit.GOLD, 10, 2)
	bar.name = "WatchBar"
	bar.mouse_filter = Control.MOUSE_FILTER_STOP
	status = Kit.put(bar, "", 18, Kit.GOLD, Rect2(14, 8, 372, 28), HORIZONTAL_ALIGNMENT_LEFT, "slant")
	status.clip_text = true
	status.name = "WatchStatus"
	pause_b = _btn("PAUSE", Rect2(14, 232, 108, 46), toggle_pause, "Stop after this exchange (PLAY goes on).")
	pause_b.name = "Pause"
	var nx := _btn("NEXT EXCHANGE", Rect2(130, 232, 170, 46), next_exchange, "Play one more exchange, then wait.")
	nx.name = "NextExchange"
	var bk := _btn("BACK", Rect2(308, 232, 78, 46), scr.leave, "Back to the title.")
	bk.name = "WatchBack"


func _btn(t: String, r: Rect2, cb: Callable, tip: String) -> Button:
	var b := Kit.button(t, 16, Color("#232b3f"), Kit.TXT, cb, tip)
	b.position = r.position
	b.size = r.size
	bar.add_child(b)
	return b


func _fill_bar() -> void:
	for c in bar.get_children():
		if c.name.begins_with("Sheet"):
			c.queue_free()
	var sh: Array = B.sheets
	for k in [0, 1]:
		var s: Dictionary = sh[k]
		var a: Dictionary = s.get("a", {})
		var y: float = 40.0 + k * 94.0
		var nm := Kit.put(bar, "%s - %s%s" % [str(s.name).to_upper(), STYLE_N.get(str(s.style), str(s.style)), ", long arms" if int(s.get("reach", 0)) else ""],
			18, Kit.ME if k == 0 else Kit.HIM, Rect2(14, y, 372, 26))
		nm.name = "Sheet%dName" % k
		var nums := "POW %d  SPD %d  TIM %d  DEF %d\nCHIN %d  BODY %d  CARDIO %d  -  corner %s" % [int(a.get("power", 0)), int(a.get("speed", 0)),
			int(a.get("timing", 0)), int(a.get("defence", 0)), int(a.get("chin", 0)), int(a.get("body", 0)), int(a.get("cardio", 0)), _corner_word(s.get("corner", "ask"))]
		var l := Kit.put(bar, nums, 15, Kit.TXT, Rect2(14, y + 26, 372, 60))
		l.name = "Sheet%dNums" % k


static func _corner_word(c) -> String:
	if typeof(c) == TYPE_ARRAY:
		return " then ".join(PackedStringArray(c))
	return "asks" if str(c) == "ask" else str(c)


func _say(t: String) -> void:
	if is_instance_valid(status):
		status.text = ("BOUT %s - " % str(B.get("id", bout_id)) if B.size() or bout_id != "" else "") + t


func toggle_pause() -> void:
	paused = not paused
	if is_instance_valid(pause_b):
		pause_b.text = "PLAY" if paused else "PAUSE"


func next_exchange() -> void:
	paused = true
	nudge = true
	if is_instance_valid(pause_b):
		pause_b.text = "PLAY"


## user arg shots=<dir>: a still after the second exchange, one in round 2, one at the end; then the game quits
func _shot(kind: String) -> void:
	if shots == "":
		return
	var want := (kind == "exchange" and (shot_n == 0 and beats > 20 or shot_n == 1 and int(scr.G.round) >= 2)) or kind == "end"
	if not want:
		return
	await scr.get_tree().create_timer(0.8).timeout
	await RenderingServer.frame_post_draw
	DirAccess.make_dir_recursive_absolute(shots)
	var img: Image = scr.get_viewport().get_texture().get_image()
	img.save_png(shots.path_join("fightnet2_%d_%s.png" % [shot_n + 1, kind]))
	print("FIGHTNET2_SHOT %d %s round=%d beats=%d mode=%s" % [shot_n + 1, kind, int(scr.G.round), beats, mode])
	shot_n += 1
	if kind == "end":
		scr.get_tree().quit(0)
