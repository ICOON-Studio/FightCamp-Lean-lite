extends RefCounted
## THINKLIFE1 (S596): the men are ALIVE while the player thinks. Owner, 3 Dec, playing the .exe: "the fighters do need to be
## alive when player things maybe let exchange some punches"; on the 2D route: "ok but make it look real, the fighters as i
## asked can hop while player thinks etc". Before: one held guard frame (Fight4Ring.idle), two statues.
## WHAT EACH MAN DOES (his own clock, by his style; never in step with the other):
##   a RHYTHM loop under everything (tools/pics2d_life.gd LOOPS): the out-fighter HOPS on his toes (~2.2 a second), the
##   pressure fighter STALKS flat-footed (the weight rocking front foot to back, the shoulders rolling), the counter-puncher
##   SITS still and breathes. Tired (stamina under a third): everyone sits and breathes, slower.
##   every 1.2-4 s a WAIT MOVE between two rhythm cycles: the game's own wait vocabulary from the 3D fight (ChoreoWait /
##   GuardLife, tuned with the critics S503-S531: "a pawing lead hand every 1.5-3 s, a feint every 2-4 s", each style its
##   mix): the paw (lead hand half out and back), jab / cross / body feints, a level change, a fidget.
##   (fidget7 is rendered but not used: it drops into a deep crouch mid-clip - the 3D critics' "a duck under a punch nobody
##   threw reads as a glitch", S530, the reason GuardLife dropped fidget_v6.)
##   now and then a SHADOW EXCHANGE: one man paws or feints, the other dips under it, then the other way - two or three
##   punches that FALL SHORT. Nothing lands: the ring never shows a hit the rules did not make (the paw is shown only at Long,
##   the feints at Long and Mid; at Close only the rhythm, the level change and the fidgets).
## Every move starts and ends on the plain guard picture (the rhythm loop's first picture), so a move never pops in or out.
## Pure: no node, no picture; Fight4Ring draws what frame_at() says.

const STYLE := {
	"out": {"base": "hop", "every": Vector2(1.2, 2.6), "mix": {"paw": 3, "jabfeint": 2, "crossfeint": 2, "bodyfeint": 1, "level": 1, "fidget2": 1}},
	"press": {"base": "stalk", "every": Vector2(1.6, 3.0), "mix": {"bodyfeint": 3, "crossfeint": 3, "paw": 2, "level": 1, "fidget2": 1}},
	"counter": {"base": "sit", "every": Vector2(2.2, 4.0), "mix": {"crossfeint": 3, "jabfeint": 2, "paw": 1, "level": 1, "fidget3": 1}},
}
## S596 video critic on the first film: "the exact same lead-glove flick twice in 1.2 s", "the same guard-lift 3 times",
## "both fighters trigger fidgets simultaneously", "folds nearly 90 deg at the waist, eyes to the canvas" (the weave): a move
## waits COOLDOWN_S before it comes back (the paw and the jab feint are one family: both read as a lead flick), a man does not
## start a move within APART_S of the other's (but in a shadow exchange, where one answers the other), and the weaves are out.
const COOLDOWN_S := 6.0
const FAMILY := {"paw": "lead", "jabfeint": "lead"}
const FAMILY_S := 3.0
const APART_S := 0.6
const TEMPO := [0.93, 1.08]            # GuardLife.TEMPO: each man his own rate (blue, red)
## the closest range (3 Long, 2 Mid, 1 Close) a hand move is shown at. S596 critic, second film: the body feint's lunge at Mid
## "drives his lead glove right into the other man's face" - Long only.
const NEAREST := {"paw": 3, "jabfeint": 2, "crossfeint": 2, "bodyfeint": 3}
const SPEED := {"jabfeint": 1.2, "crossfeint": 1.15, "bodyfeint": 1.3, "level": 1.2}   # GuardLife.KINDS speeds
const SHADOW_EVERY := Vector2(5.0, 9.0)
const TIRED := 0.34                    # stamina share under which a man only breathes
const HURT := 0.4                      # head share under which he only breathes too (S596 critic: "took a -26 crit, half a second later bounces with the same fresh, carefree tempo")
const BASE := ["life_hop", "life_stalk", "life_sit"]

var rows: Dictionary = {}              # row -> [offs, root] (Fight4LifeData)
var d := 3
var men: Array = []                    # [blue, red]: {side, style, tired, q: [{row, offs, t0}], end, next_move, last}
var rng := RandomNumberGenerator.new()
var shadow_at := 0.0
var shadows := 0


func setup(data: Dictionary, dist: int, styles: Array, tired: Array, seed_v: int) -> void:
	rows = data
	d = clampi(dist, 1, 3)
	rng.seed = seed_v
	men = []
	for i in 2:
		var side: String = ["blue", "red"][i]
		var st: String = str(styles[i]) if STYLE.has(str(styles[i])) else ["out", "press"][i]
		var m := {"side": side, "style": st, "tired": bool(tired[i]), "q": [], "end": 0.0, "last": "", "used": {}, "starts": []}
		m.next_move = _r(STYLE[st].every) * (0.5 if i == 0 else 0.8)
		_hold(m, rng.randf_range(0.0, 0.12) + 0.07 * i)   # never in step: each starts his rhythm at his own moment
		men.append(m)
	shadow_at = _r(SHADOW_EVERY) * 0.6


func ok() -> bool:
	for i in 2:
		if not rows.has(_base_row(men[i])):
			return false
	return true


func _r(v: Vector2) -> float:
	return rng.randf_range(v.x, v.y)


func _base_row(m: Dictionary) -> String:
	var b: String = "life_sit" if m.tired else "life_" + str(STYLE[m.style].base)
	return b + "_" + str(m.side)


func _push(m: Dictionary, row: String, speed: float) -> void:
	var offs: Array = []
	for t in rows[row][0]:
		offs.append(float(t) / speed)
	m.q.append({"row": row, "offs": offs, "t0": float(m.end)})
	var last: float = float(offs[-1]) + (float(offs[-1]) - float(offs[-2]) if offs.size() > 1 else 0.1)
	m.end = float(m.end) + last


## the plain guard held (the rhythm loop's first picture)
func _hold(m: Dictionary, s: float) -> void:
	m.q.append({"row": _base_row(m), "offs": [0.0], "t0": float(m.end), "hold": s})
	m.end = float(m.end) + s


func _move_ok(mv: String) -> bool:
	return d >= int(NEAREST.get(mv, 1))


func _free(m: Dictionary, k: String, at: float) -> bool:
	if not _move_ok(k) or k == m.last or not rows.has("life_%s_%s" % [k, m.side]):
		return false
	if m.used.has(k) and at - float(m.used[k]) < COOLDOWN_S:
		return false
	var fam: String = FAMILY.get(k, "")
	if fam != "" and m.used.has("fam_" + fam) and at - float(m.used["fam_" + fam]) < FAMILY_S:
		return false
	return true


func _pick(m: Dictionary) -> String:
	var mix: Dictionary = STYLE[m.style].mix
	var at: float = float(m.end)
	var tot := 0.0
	for k in mix:
		if _free(m, k, at):
			tot += float(mix[k])
	var x := rng.randf() * tot
	for k in mix:
		if _free(m, k, at):
			x -= float(mix[k])
			if x <= 0.0:
				return k
	return ""


func _do(m: Dictionary, mv: String) -> void:
	m.last = mv
	m.used[mv] = float(m.end)
	if FAMILY.has(mv):
		m.used["fam_" + str(FAMILY[mv])] = float(m.end)
	(m.starts as Array).append(float(m.end))
	if (m.starts as Array).size() > 6:
		(m.starts as Array).pop_front()
	_push(m, "life_%s_%s" % [mv, m.side], float(SPEED.get(mv, 1.0)) * (0.85 if m.tired else 1.0))


## fills both men's queues to time t
func fill(t: float) -> void:
	if not ok():
		return
	if t + 1.0 >= shadow_at and d >= 2 and not men[0].tired and not men[1].tired:
		_shadow()
	for m in men:
		while float(m.end) < t + 1.0:
			var due: bool = float(m.end) >= float(m.next_move) + (2.0 if m.tired else 0.0)
			if due and _near_other(m):   # the other man is starting something: one more cycle of rhythm first
				due = false
				m.next_move = float(m.end) + 0.3
			if due:
				var mv := _pick(m)
				if mv != "":
					_do(m, mv)
					_hold(m, rng.randf_range(0.05, 0.2))
				m.next_move = float(m.end) + _r(STYLE[m.style].every) * (1.6 if m.tired else 1.0)
			else:
				var tempo: float = float(TEMPO[0 if m.side == "blue" else 1]) * (0.8 if m.tired else 1.0)
				_push(m, _base_row(m), tempo)
	# drop what is long past
	for m in men:
		while (m.q as Array).size() > 2 and float(m.q[1].t0) < t - 2.0:
			m.q.pop_front()


func _near_other(m: Dictionary) -> bool:
	for o in men:
		if o == m:
			continue
		for s in o.starts:
			if absf(float(s) - float(m.end)) < APART_S:
				return true
	return false


## one man paws (or feints, at Mid), the other dips under it; then the other way. Both wait for the later of the two.
func _shadow() -> void:
	var t0: float = maxf(float(men[0].end), float(men[1].end))
	for m in men:
		if float(m.end) < t0:
			_hold(m, t0 - float(m.end))
	var a: int = rng.randi_range(0, 1)
	var hand := "paw" if d >= 3 else "jabfeint"
	for turn in 2:
		var A: Dictionary = men[a if turn == 0 else 1 - a]
		var B: Dictionary = men[1 - a if turn == 0 else a]
		if not rows.has("life_%s_%s" % [hand, A.side]) or not rows.has("life_level_" + str(B.side)):
			return
		_do(A, hand if turn == 0 or rng.randf() < 0.5 else "crossfeint" if rows.has("life_crossfeint_" + str(A.side)) else hand)
		_hold(B, 0.08)
		_do(B, "level")
		var e: float = maxf(float(A.end), float(B.end)) + 0.1
		for m in [A, B]:
			_hold(m, e - float(m.end))
		if turn == 1 and rng.randf() < 0.4:
			break
	shadows += 1
	shadow_at = maxf(float(men[0].end), float(men[1].end)) + _r(SHADOW_EVERY)
	for m in men:
		m.next_move = float(m.end) + _r(STYLE[m.style].every) * 0.7


## what man i shows at time t: [row, frame] (fill(t) first)
func frame_at(i: int, t: float) -> Array:
	var q: Array = men[i].q
	var seg: Dictionary = q[0]
	for s in q:
		if float(s.t0) <= t:
			seg = s
		else:
			break
	var k := 0
	for j in (seg.offs as Array).size():
		if float(seg.offs[j]) <= t - float(seg.t0) + 1e-6:
			k = j
	return [str(seg.row), k]


## true when man i stands on his plain guard at t (between two things)
func at_guard(i: int, t: float) -> bool:
	var f := frame_at(i, t)
	return int(f[1]) == 0
