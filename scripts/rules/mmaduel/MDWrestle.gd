extends RefCounted
## WRESTLE0 / WRESTLE0B (S616, his "yes put the grip rule on TEST", Q-S294-469): the guard pull needs a grip - the port of
## proto/mmaduel/engine/wrestle0/wr.mjs. Three keys, all off unless the rule set carries them (TEST 2.1 does):
##   wr_pullNeedsGrip - Pull Guard from standing only at CLOSE (the clinch stays legal)
##   wr_pullAnswered  - a Sprawl answers a guard pull
##   wr_pullPrice     - a stopped / failed pull: 2 = the puller is off balance on the other man's next turn; 1 = he sits
## Every hook is a no-op with its key off, so the other rule sets play as before.

const S := preload("res://scripts/rules/mmaduel/MDState.gd")

const GRIP_WHY := "needs a hand on him: step in first"


static func grip_blocked(st: Dictionary, pi: int, c: Dictionary) -> bool:
	return bool(st.rules.get("wr_pullNeedsGrip", 0)) and c.kind == "PULL_GUARD" and S.pos_of(st, pi) == "STANDING" and str(st.range) != "CLOSE"


static func sprawl_fits_pull(st: Dictionary, rc: Dictionary, c: Dictionary) -> bool:
	return bool(st.rules.get("wr_pullAnswered", 0)) and c.kind == "PULL_GUARD" and rc.id == "sprawl"


static func pull_failed(st: Dictionary, a: int, c: Dictionary) -> void:
	if not st.rules.get("wr_pullPrice", 0) or c.kind != "PULL_GUARD" or st.over != null:
		return
	var d: int = 1 - a
	if int(st.rules.wr_pullPrice) == 2:
		st.f[a].offBal = true
		S.log_ev(st, "PULL_OFFBAL", {"p": a})
		return
	# size 1: the puller sits (the knockdown position, the other man over him) through the other man's turn
	st.kd = {"down": a, "by": d, "pullSit": true}
	st.clinch = false
	st.sub = null
	st.cage = {"on": -1, "n": 0}
	st.ground = null
	S.log_ev(st, "PULL_SIT", {"p": a, "by": d})
