extends RefCounted
## REVIEWFIX2 (S610, docs/review609/fable/REVIEW609_FABLE.md section 2): the page's web/reviewfix2.mjs in the game - a knockout
## says KNOCKOUT, the YOUR TURN line says what a click does where you are (no floor step on the ground), a click adds (a strip
## card selected swaps), a new bout draws a new No., the Gauntlet plays LIVE unless picked for the run, the Settings Rules row
## in a few words. No rule here: every list is the engine's own (plan_options, pos_of, the log).

const S := preload("res://scripts/rules/mmaduel/MDState.gd")

const SWAP_LINE := "This card is on your strip: click a card below to SWAP it, TAKE IT OFF, or BACK to add more cards."
const RULES_ROW := "LIVE is the game as it plays now; TEST is the next rules being tried; OLD sets are kept to compare. Hover a set for what it changes."


## 3. a KNOCKDOWN the bout ends on (OVER with a KO / TKO method next) is a knockout
static func is_ko(log: Array, i: int) -> bool:
	if i < 0 or i + 1 >= log.size():
		return false
	var n: Dictionary = log[i + 1]
	return str(n.get("t", "")) == "OVER" and (str(n.get("method", "")).begins_with("KO") or str(n.get("method", "")).begins_with("TKO"))


static func kd_words(log: Array, i: int, H: int) -> Dictionary:
	var ko: bool = is_ko(log, i)
	var him: bool = int(log[i].p) == H
	return {"title": "KNOCKOUT" if ko else "KNOCKDOWN", "sub": ("he is out" if him else "you are out") if ko else ("he is down" if him else "you are down")}


## 4. the YOUR TURN line: what a click does where you are (targets = the click targets that have a card now)
static func turn_hint(st: Dictionary, pi: int, targets: Array) -> String:
	var at: String = S.pos_of(st, pi)
	if at == "KNOCKED_DOWN":
		return "you are down · click yourself to get up or breathe"
	if at == "OVER_DOWNED":
		return "he is down · click his body to follow him down · yourself to breathe"
	if st.ground != null:
		var top: bool = int(st.ground.top) == pi
		return "on the ground · click his head, body or legs to " + ("strike, pass or submit" if top else "strike, sweep or submit") \
			+ (" · the floor to stand away" if targets.has("floor") else "") + " · yourself to " + ("set up or breathe" if top else "escape, get up or breathe")
	return "click his head, body or legs · the floor to step · yourself to set up"


## 10. the number a new bout plays: a typed one, else never the bout just fought
static func bout_number(shown: String, typed: String, fought: String) -> String:
	var t: String = typed.strip_edges()
	if t != "" and t != shown:
		return t
	if shown == fought or shown == "":
		return str(randi_range(100000, 999999))
	return shown


static func pick_number(seed_s: String, fought: String) -> String:
	return str(randi_range(100000, 999999)) if seed_s == fought or seed_s == "" else seed_s
