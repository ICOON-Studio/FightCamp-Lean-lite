extends RefCounted
## ANSWER3 (S608, owner Q-S294-438 "Read earns a second"): what the screen shows of the answers on his turn - web/answer3.mjs,
## word for word. The rule is the engine's (scripts/rules/mmaduel/MDAnswer2.gd, keys from assets/data/mmaduel_rulings.json).
## Works on the live fighter (st.f[d]) and on PCDecor.snap's copy (a2n / a2read).

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")


## {on, max (1, or 2 once a Read earned it), used, left, earned, readEarns}
static func ans_state(R: Dictionary, f: Dictionary) -> Dictionary:
	var on: bool = int(R.get("answersPerTurn", 0)) > 1
	var tok: int = int(f.token)
	if not on:
		return {"on": false, "max": 1, "used": 0 if tok > 0 else 1, "left": 1 if tok > 0 else 0, "earned": false, "readEarns": false}
	var used: int = int(f.get("a2n", 0))
	var earned: bool = not R.get("answer2Read", 0) or bool(f.get("a2read", false))
	var mx: int = int(R.answersPerTurn) if earned else 1
	return {"on": true, "max": mx, "used": used, "left": maxi(0, mini(tok, mx - used)), "earned": earned, "readEarns": bool(R.get("answer2Read", 0))}


## why no answer is open at this slot after the first, or ""
static func second_why(R: Dictionary, f: Dictionary, chained: bool) -> String:
	var a: Dictionary = ans_state(R, f)
	if not a.on or a.used < 1:
		return ""
	if not a.earned:
		return "ANSWER USED · Read one of his ? to earn a second answer this turn" if int(f.reads) > 0 else "ANSWER USED this turn · no Read left to earn a second"
	if a.left <= 0:
		return "BOTH ANSWERS USED this turn"
	if chained:
		return "NO SECOND ANSWER while his Combo chain holds a link - only your first answer stops him" if int(R.get("answer2Chain", 0)) == 2 else "NO SECOND ANSWER on a chained punch (his Combo chain holds a link) - only your first answer stops it"
	return ""


## the right panel's counter: ANSWERS n + the READ: +1 ANSWER tag + n LEFT (BBCode for K.rt)
static func counter_text(R: Dictionary, f: Dictionary) -> String:
	var a: Dictionary = ans_state(R, f)
	if not a.on:
		return "YOUR ANSWER " + K.bb("READY" if int(f.token) > 0 else "USED", 30, K.GOLD)
	var tag: String = ("  " + K.bb("[ READ: +1 ANSWER ]", 18, K.GOLD)) if a.earned and a.readEarns else ""
	return "ANSWERS " + K.bb(str(a.max), 30, K.GOLD) + K.cl("  " + str(a.left) + " LEFT", K.MUT, 14) + tag


## the ANSWER hover text under these rules, or null (the plain one)
static func answer_tip(R: Dictionary):
	if int(R.get("answersPerTurn", 0)) <= 1:
		return null
	var ch: String = ""
	if int(R.get("answer2Chain", 0)) == 2:
		ch = " Not while the Boxer's Combo chain holds a link: then only your first answer can stop him."
	elif R.get("answer2Chain", 0):
		ch = " The second answer cannot stop a chained punch (the Boxer's Combo chain holds a link)."
	return {"name": "ANSWER", "does": "One answer a turn of his: an answer card (or Basic Cover) against one of his attacks. Read one of his ? this turn and you earn a SECOND answer for a later attack of the same turn." + ch, "get": "Back at the start of each of his turns. 2 at most."}
