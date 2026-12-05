extends RefCounted
## GODOTFIGHT2 (S596): what the ring plays for each line of the bout (fight4.html playNew / playTrade / playAnswer / koRuns /
## myReact's effects). A punch: a TRADE as one scene of the two layers, a slip / block / roll as one ANSWER scene, a knockdown
## as the fall + the count + the get-up (or the knockout), anything else as its own run; a step, a clinch: their runs. The
## moments (crit, knockdown, feint, the referee, the lead changing hands, the reaction windows) go to Fight4Fx.

const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const Fx := preload("res://scripts/ui/fight4/Fight4Fx.gd")
const Beats := preload("res://scripts/ui/fight4/Fight4Beats.gd")
const Apart := preload("res://scripts/ui/fight4/Fight4RingApart.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

var scr
var ring
var fx
var skip_pic := -1
var crit_shown := false   # the punch's CRITICAL has played: the reaction window that follows does not play it again
var stats := {"trades": 0, "answers": 0, "fallbacks": 0, "knockdowns": 0, "runs": 0}
const BIG := 10   # EXCHFLOW2: a shot this hard (or a crit) leaves him hurt in the wait (the critic's "heavy >= 10")
var why: Array = []   # why a scene fell back to the run alone (the page's window.f4Trades / f4Answers fallback)


func _init(screen) -> void:
	scr = screen
	ring = screen.ring
	fx = Fx.new(screen.ring, screen.hud)


func set_pace(p: float) -> void:
	ring.pace = p
	scr.sound.pace = p
	fx.pace = p
	skip_pic = -1


static func col(k: int) -> String:
	return "blue" if k == 0 else "red"


static func out_of(e: Dictionary, nx: Dictionary) -> String:
	if e.res == "hit" or e.res == "crit":
		return "ko" if Beats.has(nx, "kd") or Beats.has(nx, "end") else "landed"
	if e.res == "slipped":
		return "rolled" if D.CARDS[e.id].line == "hook" else "slipped"
	if e.res == "miss":
		return "missed"
	return str(e.res)


## GROUNDLOCK1 (S596; CASCREFINE1's lookup): the reaction picture by the damage - a crit plays the stagger run, a shot of BIG
## or more the heavy run, the rest the light one (Fight4RingRuns.ALT falls back crit -> heavy -> landed)
static func tier(e: Dictionary, out: String) -> String:
	if out != "landed":
		return out
	return "landed_crit" if e.res == "crit" else "landed_heavy" if int(e.get("dmg", 0)) >= BIG else "landed"


## a trade in the log: his punch, then the punch of the man who answered "Trade" (fight4.html isTrade)
static func is_trade(L: Array, i: int) -> bool:
	var e: Dictionary = L[i]
	if i + 1 >= L.size():
		return false
	var nx: Dictionary = L[i + 1]
	if not Beats.has(e, "p") or not Beats.has(nx, "p") or nx.k == e.k or nx.r != e.r or nx.x != e.x:
		return false
	if out_of(nx, L[i + 2] if i + 2 < L.size() else {}) == "ko":
		return false
	for j in range(i - 1, -1, -1):
		var l: Dictionary = L[j]
		if l.r != e.r or l.x != e.x:
			return false
		if Beats.has(l, "note") and l.get("k", -1) == nx.k and str(l.t).contains(" answers: Trade"):
			return true
		if Beats.has(l, "start"):
			return false
	return false


## EXCHFLOW1: punch line i is the next punch of ONE combination - the punch before it in the same exchange is the same man's,
## with only notes (a feint, "covers up") between them. Such a punch starts at its run's frame 1 and nothing waits before it.
static func chained(L: Array, i: int) -> bool:
	var e: Dictionary = L[i]
	for j in range(i - 1, -1, -1):
		var l: Dictionary = L[j]
		if l.r != e.r or l.x != e.x:
			return false
		if Beats.has(l, "p"):
			return l.k == e.k
		if not Beats.has(l, "note") or l.has("step") or l.has("lead") or Beats.has(l, "clinch") or Beats.has(l, "kd"):
			return false
	return false


## EXCHFLOW1: after line i the combination goes on - the next punch (only notes between) is chained
static func chain_next(L: Array, i: int) -> bool:
	for j in range(i + 1, L.size()):
		if Beats.has(L[j], "p"):
			return chained(L, j)
		if not Beats.has(L[j], "note"):
			return false
	return false


## the moments a line carries before its picture (feint, the referee)
func line_fx(e: Dictionary) -> void:
	if Beats.has(e, "feint") and Beats.has(e, "note"):
		fx.moment("feint", {"word": "FEINT - HE BIT" if Beats.has(e, "bit") else "FEINT - NO BITE"})
	if Beats.has(e, "warn"):
		fx.moment("point" if int(e.warn) > 1 else "warn")


func lead_fx(e: Dictionary) -> void:
	fx.moment("leadme" if e.lead == 0 else "leadhe", {"word": preload("res://scripts/ui/fight4/Fight4Watch.gd").lead_word(scr.G, int(e.lead))})


## the picture of a punch line, then its moment
func punch(e: Dictionary, nx: Dictionary, L: Array, i: int) -> void:
	var d := mini(3, int(e.d))
	var out := out_of(e, nx)
	stats.runs += 1
	var cin: bool = chained(L, i) and not bool(ring.life_on)   # EXCHFLOW1: one combination plays as one flowing action
	# EXCHFLOW2: ... unless a reaction window split it (the next punch was not in the log yet): the punch before walked home
	# and the men are in their wait, so this one starts from their guard like any first punch
	var cout := chain_next(L, i)
	ring.dist = d
	if ring.trace != null:
		ring.trace.append(["beat", i, cin, str(e.id)])
	var done := false
	if not Ring.FAM.has(str(e.id)):   # KICKFIGHT1: a kick has no ring run yet (TASK_KICKFIGHT1 part C) - its card art over the ring
		await _stand_in(e, out)
		return
	if skip_pic == i:   # the trade's second punch was drawn inside the scene of the punch before it
		skip_pic = -1
		done = true
		if not cout:
			await ring._wait(120)
	if not done and out != "ko" and is_trade(L, i) and Ring.FAM.has(str(L[i + 1].get("id", ""))):
		done = await _trade(e, nx, d, L[i + 2] if i + 2 < L.size() else {}, cin, chain_next(L, i + 1))
		if done:
			skip_pic = i + 1
	if not done and (out in ["blocked", "rolled"] or (out == "slipped" and D.CARDS[e.id].line == "straight" and D.CARDS[e.id].zone == "head")):
		done = await _answer(e, d, out, cin, cout)
	if not done and out == "ko":
		done = true
		await _knockdown(e, d, not (Beats.has(nx, "end") or (i + 2 < L.size() and Beats.has(L[i + 2], "end"))), cin)
	if not done:
		ring.cues.append(cue(e, out))   # GODOTFIGHT3: the punch sounds at its contact frame
		await ring.play_scene([{"r": Ring.run_for(col(e.k), Ring.FAM[e.id], tier(e, out), d)}], cin, cout)
	crit_shown = e.res == "crit" and out != "ko"
	if (e.res == "hit" or e.res == "crit") and (e.res == "crit" or int(e.get("dmg", 0)) >= BIG):
		ring.hurt_now[1 - int(e.k)] = true   # EXCHFLOW2: the man hit by a big shot waits hurt


## KICKFIGHT1: a kick (no run yet) - when it lands, its painting large over the ring for 0.7 s; always the punch's sound and row
func _stand_in(e: Dictionary, out: String) -> void:
	stats.standins = int(stats.get("standins", 0)) + 1
	cue(e, out).call()
	var t: Texture2D = preload("res://scripts/ui/fight4/Fight4CardArt.gd").tex(str(e.id))
	var host: Control = ring.fx_layer if ring.fx_layer != null else ring
	if t == null or host == null or not (e.res in ["hit", "crit"]):   # the paintings show a kick LANDING: a jammed / checked / blocked / missed kick shows none (part C renders those)
		await ring._wait(400)
		return
	var a := TextureRect.new()
	a.texture = t
	a.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	a.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	a.mouse_filter = Control.MOUSE_FILTER_IGNORE
	a.size = host.size * Vector2(0.4, 0.7)
	a.position = (host.size - a.size) / 2
	a.z_index = 100   # over the ring men (the fx layer sits under them)
	host.add_child(a)
	await ring._wait(700)
	a.queue_free()


## THINKLIFE4 (the frame critic, THINKLIFE3 films: "a hit burst at ~17.0 s ... a second after the last punch while both stand
## still in guard"): the CRITICAL moment played after the scene had ended, over the men already back in their wait. It now
## goes with the punch's own sound, on the frame the punch lands (Fight4Ring.cues).
func cue(e: Dictionary, out: String, tr := false) -> Callable:
	var cb: Callable = scr.sound.punch_cb(e, out)
	var crit: bool = e.res == "crit" and out != "ko"
	return func() -> void:
		cb.call()
		_row_now(e, tr)
		if crit:   # HUDC1 (look C, the C mock's frame c): the CRIT! slab from his edge says what and how much
			var c4: Dictionary = D.CARDS[e.id]
			fx.moment("crit", {"slab": "%s  -%d %s" % [str(c4.n).to_upper(), int(e.get("dmg", 0)), str(c4.zone).to_upper()], "k": int(e.k)})
			scr.sound.crit()


## EXCHFLOW2 (critic: "the HUD says -4 at 00:13.25, no still shows it" - the punch had played at 00:12.25): the exchange
## row turns from "..." to LANDS / STOPPED on the contact frame, not after the walk home. tr: a trade's second punch
func _row_now(e: Dictionary, tr: bool) -> void:
	if tr:
		scr._ex_add(e, true)
	elif scr.ex_on is Dictionary and is_same(scr.ex_on, e):
		scr.ex_on = null
	scr._draw_lanes()


func _trade(e: Dictionary, nx: Dictionary, d: int, nn: Dictionary, cin := false, cout := false) -> bool:
	var out_a := out_of(e, nx)
	var out_b := out_of(nx, nn)
	var A := {"side": col(e.k), "run": Ring.run_for(col(e.k), Ring.FAM[e.id], out_a, d)}
	var B := {"side": col(nx.k), "run": Ring.run_for(col(nx.k), Ring.FAM[nx.id], out_b, d)}
	if out_a == "landed":
		B.react = Ring.run_for(A.side, Ring.FAM[e.id], "landed", d)
	if out_b == "landed":
		A.react = Ring.run_for(B.side, Ring.FAM[nx.id], "landed", d)
	var P := Lay.trade_plan([A, B], d, ring.last_pos())
	if not P.has("miss"):   # EXCHFLOW2: the two men never walk into each other (Fight4RingTail.keep_apart)
		Apart.keep_apart(P, maxf(Apart.gap_of(str(A.run)), Apart.gap_of(str(B.run))))
		Apart.give_ground(P, {A.side: A.run, B.side: B.run})
	if P.has("miss"):
		stats.fallbacks += 1
		why.append("trade %s + %s: %s" % [A.run, B.run, P.miss])
		return false
	stats.trades += 1
	ring.cues.append(cue(e, out_a))
	ring.cues.append(cue(nx, out_b, true))
	await ring.play_plan(P, str(B.side if (A.has("react") and not B.has("react")) else A.side), true, cin, cout)   # who landed is in front
	return true


func _answer(e: Dictionary, d: int, out: String, cin := false, cout := false) -> bool:
	var ans := ("blocklow" if D.CARDS[e.id].zone == "body" else "blockhigh") if out == "blocked" else "roll" if out == "rolled" else "slip"
	var att := {"side": col(e.k), "run": Ring.run_for(col(e.k), Ring.FAM[e.id], "landed", d)}
	var P := Lay.answer_plan(att, {"side": col(1 - int(e.k)), "ans": ans}, d, ring.last_pos())
	if P.has("miss"):
		stats.fallbacks += 1
		why.append("%s v %s: %s" % [att.run, ans, P.miss])
		return false
	stats.answers += 1
	ring.cues.append(cue(e, out))
	await ring.play_plan(P, str(att.side), false, cin, cout)
	return true


## the knockdown: his punch to the contact, DOWN, the fall, the count, then the get-up - or the count to 10 and he stays down
func _knockdown(e: Dictionary, d: int, up: bool, cin := false) -> void:
	stats.knockdowns += 1
	var list := Ring.ko_runs(col(e.k), Ring.FAM[e.id], d, up)
	var getup: Array = []
	if not list.is_empty() and list[-1].has("up"):
		getup = [list.pop_back()]
	ring.cues.append(scr.sound.punch_cb(e, "ko"))
	if list.size() > 1:
		await ring.play_scene([list[0]], cin)
		list = list.slice(1)
	fx.moment("kd")
	scr.sound.knockdown(not up)
	await ring.play_scene(list)
	await ring.count(8 if up else 10)
	if not getup.is_empty():
		await ring.play_scene(getup)


func step(e: Dictionary) -> void:
	scr.sound.step()
	ring.dist = clampi(int(e.get("d", ring.dist)), 1, 3)
	await ring.play_scene([{"r": Ring.step_run(col(e.k), str(e.step), int(e.d))}])


func clinch(e: Dictionary) -> void:
	scr.sound.clinch()
	await ring.play_scene([{"r": col(e.k) + "_clinch"}])


## your reaction window opens with its moment (fight4.html myReact): he missed / you are hurt / he is open
func react_fx(G: Dictionary) -> void:
	var w: Dictionary = G.win
	var cu: Dictionary = G.cur if G.cur is Dictionary else {}
	if w.kind == "counter":
		fx.moment("missed", {"word": "YOU READ IT" if cu.get("feintPunish", false) else "HE FELL SHORT" if str(cu.get("lastLead", "")) == "short" else "HE MISSED"})
	elif w.kind == "hurt":
		fx.moment("hurt")
	else:
		var kind := "crit" if str(cu.get("lastLead", "")) == "crit" else "broken" if cu.get("broke", false) else "open"
		if kind == "crit" and crit_shown:
			crit_shown = false
			return
		fx.moment(kind, {"word": {"crit": "CRITICAL", "broken": "GUARD BROKEN", "open": "HE IS HURT"}[kind]})
