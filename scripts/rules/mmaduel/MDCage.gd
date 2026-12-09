extends RefCounted
## CAGE1 (S609): cage pressure that bites from the first push - proto/mmaduel/engine/cage1/bite.mjs, line for line. rules.cageBite =
## {hit, rec, esc, ans, ansAt, cut, land, w} (each optional, 0 off; no key = TEST 1.8 as it was). The counter is unchanged: 0-3 on the
## man whose back is to the cage, the pin at 3, reset by Pivot Out / a knockdown / the ground / the bell; a step AWAY takes 1 off.
##   hit  +hit to hit on the pressured man a point        rec  -rec breath back at his turn start a point
##   esc  +esc breath for his step back / reset and his retreating answers a point (never Pivot Out)
##   ans  +ans breath for every answer from ansAt (2) points      cut  a won Cage Cut adds 1 + cut
##   cramp -cramp to hit for HIS strikes a point (no room to throw; costs no breath)
##   land a clean strike at CLOSE / in the clinch walks him onto the cage (+land)      w  the bots' value of a point (0.6)


static func on(st: Dictionary) -> bool:
	return bool(st.rules.get("cage", false)) and st.rules.get("cageBite") != null


static func pts(st: Dictionary, pi: int) -> int:
	return int(st.cage.n) if st.rules.get("cage", false) and st.cage.on == pi else 0


static func k(st: Dictionary, key: String):
	var b = st.rules.get("cageBite")
	return b.get(key, 0) if b != null and b.get(key) != null else 0


static func hit_plus(st: Dictionary, di: int) -> int:
	return int(k(st, "hit")) * pts(st, di) if on(st) else 0


static func cramp_minus(st: Dictionary, pi: int) -> int:
	return int(k(st, "cramp")) * pts(st, pi) if on(st) else 0


static func rec_minus(st: Dictionary, pi: int) -> int:
	return int(k(st, "rec")) * pts(st, pi) if on(st) else 0


static func esc_plus(st: Dictionary, pi: int, c: Dictionary) -> int:
	if on(st) and c.get("retreat", false) and c.kind != "REACTION" and c.get("effect_id") != "PIVOT_OUT":
		return int(k(st, "esc")) * pts(st, pi)
	return 0


static func rx_plus(st: Dictionary, di: int, rc) -> int:
	if not on(st) or rc == null:
		return 0
	var n: int = pts(st, di)
	if n == 0:
		return 0
	var s: int = int(k(st, "esc")) * n if rc.get("retreat", false) else 0
	var at: int = int(k(st, "ansAt")) if int(k(st, "ansAt")) else 2
	if int(k(st, "ans")) and n >= at:
		s += int(k(st, "ans"))
	return s


static func cut_pts(st: Dictionary) -> int:
	return 1 + (int(k(st, "cut")) if on(st) else 0)


static func land_push(st: Dictionary, rc, res, dmg: int) -> bool:
	return on(st) and int(k(st, "land")) > 0 and st.over == null and st.kd == null and st.ground == null and dmg > 0 \
		and (rc == null or res == "FAIL") and (st.clinch or st.range == "CLOSE")


static func land_pts(st: Dictionary) -> int:
	return int(k(st, "land"))


static func weight(st: Dictionary) -> float:
	var b = st.rules.get("cageBite")
	return float(b.w) if b != null and b.get("w") != null else 0.6


## ---- the words (web/words.mjs cageBits / cageCard / cageTip, word for word). words_r = the rule set being played
## (MDContent.load_content sets it, as loader.mjs calls setCageRules), read by PCWords.does and PCTips for the CAGE status.
static var words_r = null
const HIT_PCT := 7   # MDOdds.hit_chance: 7% a point of attack


static func bits(R) -> Array:
	var out: Array = []
	if R == null or R.get("cage", true) == false or R.get("cageBite") == null:
		return out
	var b: Dictionary = R.cageBite
	if b.get("hit", 0):
		out.append("he is " + str(HIT_PCT * int(b.hit)) + "% easier to hit")
	if b.get("cramp", 0):
		out.append("his punches and kicks are " + str(HIT_PCT * int(b.cramp)) + "% less likely to land")
	if b.get("rec", 0):
		out.append(str(int(b.rec)) + " less breath back each turn")
	if b.get("esc", 0):
		out.append("stepping back costs him +" + str(int(b.esc)) + " breath")
	if b.get("ans", 0):
		out.append("at " + str(int(b.get("ansAt", 0)) if b.get("ansAt", 0) else 2) + "+ every answer costs him +" + str(int(b.ans)) + " breath")
	return out


static func _cut_n(R) -> int:
	return 1 + (int(R.cageBite.get("cut", 0)) if R != null and R.get("cageBite") != null else 0)


static func card_words(R) -> String:
	if R != null and R.get("cage", true) == false:
		return "step in: mid to close (a contest)"
	var b: Array = bits(R)
	return "push him on the cage: cage pressure +" + str(_cut_n(R)) + (" - each point: " + ", ".join(b) if not b.is_empty() else "")


static func tip_words(R) -> Dictionary:
	var b: Array = bits(R)
	if b.is_empty():
		return {"name": "CAGE PRESSURE", "does": "The man with his back on the cage, 0 to 3. It does nothing until 3: at 3 he cannot step back. Pivot Out (only on the cage) takes it all off.", "get": "Cage Cut and a clean Teep add 1. Stepping back takes 1 off; Pivot Out, a knockdown, the ground and the bell clear it."}
	var land: int = int(R.cageBite.get("land", 0))
	return {"name": "CAGE PRESSURE", "does": "The man with his back on the cage, 0 to 3. Each point: " + ", ".join(b) + ". At 3 he cannot step back. Pivot Out (only on the cage) takes it all off.",
		"get": "Cage Cut adds " + str(_cut_n(R)) + ", a clean Teep 1" + (", a clean shot up close " + str(land) if land else "") + ". Stepping back takes 1 off; Pivot Out, a knockdown, the ground and the bell clear it."}
