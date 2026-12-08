extends RefCounted
## ANSWER2 / ANSWER3 (S607-S608): the second answer on his turn - the port of proto/mmaduel/engine/answer2/a2.mjs. Off unless
## rules.answersPerTurn > 1, so every default bout plays as before. Keys (absent = off): answersPerTurn N (answer tokens on each
## of his turns), answer2Read 1 (a second answer only once a Read was spent this turn: the owner's "Read earns a second",
## Q-S294-438), answer2Chain 1 / 2 (the Boxer fix: no second answer on a chained punch / on any attack while his Combo chain holds
## a link), answer2Feed 1 (a Read against a Combo-chain fighter adds a link), answer2Cost B, answer2Basic 1 (measured, not ruled).
## Hooks: MDTurn.start_activation (turn_start), MDSlot.apply_read (read_spent), MDSlot.react_window (filter), MDSlot.apply_react
## (answered + REACT n / sta), MDBotDef (spare token, the Read's value, laterW, tell_react's N attacks).

const SIG := preload("res://scripts/rules/mmaduel/MDSig.gd")
const S := preload("res://scripts/rules/mmaduel/MDState.gd")


static func on(st: Dictionary) -> bool:
	return int(st.rules.get("answersPerTurn", 0)) > 1


static func turn_start(st: Dictionary, o: Dictionary) -> void:
	o.token = int(st.rules.answersPerTurn)
	o.a2n = 0
	o.a2read = false


## answers already given this turn
static func used(st: Dictionary, d: int) -> int:
	return int(st.f[d].get("a2n", 0))


## c is a chained punch (answer2Chain 2: any card) of attacker a while his Combo chain holds a link
static func chained(st: Dictionary, a: int, c) -> bool:
	if c == null:
		return false
	if not (int(st.rules.get("answer2Chain", 0)) == 2 or c.get("family") == "PUNCH"):
		return false
	return SIG.kind_of(st, a) == "COMBO" and SIG.meter(st, a) >= 1


## the options for his next answer (the first answer of a turn is today's, untouched)
static func filter(st: Dictionary, d: int, opts: Array, c) -> Array:
	var o: Dictionary = st.f[d]
	var R: Dictionary = st.rules
	if not int(o.get("a2n", 0)):
		return opts
	if R.get("answer2Read", 0) and not o.get("a2read", false):
		return []
	if R.get("answer2Chain", 0) and chained(st, 1 - d, c):
		return []
	if R.get("answer2Cost", 0) and o.sta < R.answer2Cost:
		return []
	if R.get("answer2Basic", 0):
		var out: Array = []
		for i in opts:
			if st.inst[i] == "basic_cover":
				out.append(i)
		return out
	return opts


static func read_spent(st: Dictionary, d: int) -> void:
	st.f[d].a2read = true
	var a: int = 1 - d
	var R: Dictionary = st.rules
	if R.get("answer2Feed", 0) and SIG.kind_of(st, a) == "COMBO" and SIG.meter(st, a) < int(R.comboMax):
		st.f[a].sigV = SIG.meter(st, a) + 1
		S.log_ev(st, "METER", {"p": a, "kind": "COMBO", "v": st.f[a].sigV, "why": "read"})


static func answered(st: Dictionary, d: int) -> void:
	var o: Dictionary = st.f[d]
	var R: Dictionary = st.rules
	if int(o.get("a2n", 0)) >= 1 and R.get("answer2Cost", 0):
		o.sta = maxi(0, o.sta - int(R.answer2Cost))
	o.a2n = int(o.get("a2n", 0)) + 1


## the bot's breath price of the answer he would give now (0.5 a point)
static func price(st: Dictionary, d: int) -> float:
	return 0.5 * float(st.rules.answer2Cost) if used(st, d) >= 1 and st.rules.get("answer2Cost", 0) else 0.0


## the options a later (restricted) answer could still use, if he answers now with a spare token
static func later_opts(st: Dictionary, d: int, opts: Array) -> Array:
	var R: Dictionary = st.rules
	var o: Dictionary = st.f[d]
	if R.get("answer2Read", 0) and not o.get("a2read", false) and o.reads <= 0:
		return []
	if R.get("answer2Cost", 0) and o.sta < int(R.answer2Cost) + 1:
		return []
	if R.get("answer2Basic", 0):
		var out: Array = []
		for i in opts:
			if st.inst[i] == "basic_cover":
				out.append(i)
		return out
	return opts


## the bot's weight on a later attack slot s for a second answer under the chain rule (a2.mjs laterW)
static func later_w(st: Dictionary, d: int, s: Dictionary) -> float:
	if not st.rules.get("answer2Chain", 0):
		return 1.0
	var a: int = 1 - d
	if SIG.kind_of(st, a) != "COMBO":
		return 1.0
	if int(st.rules.answer2Chain) == 2:
		return 0.0 if SIG.meter(st, a) >= 1 else 0.5
	if s.card == null:
		return 0.5
	return 0.0 if st.C[s.card].get("family") == "PUNCH" else 1.0
