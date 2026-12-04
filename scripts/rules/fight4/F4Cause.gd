extends RefCounted
## NARRATE7 (S597, METHOD: "the WHY comes from the rules, not from the log"): what decided a punch and an exchange, written where
## the rolls are made - factOf / causeOf of proto/twohands/core/fight4_rules.mjs, line for line. Every punch line carries c (what its
## dice met); every exchange's lead line carries cause (the top record, the first failure before it or the next, one more). The
## narrators (narrate7.js, F4NarrateCause.gd) only word them. It changes no roll: tests/fight4_rules_match_test.gd compares c and cause.

const D := preload("res://scripts/rules/fight4/F4Data.gd")

const RANK := {"def": 1, "wrong": 1, "open": 1, "counter": 2, "trade": 2, "feint": 3, "range": 4, "tired": 5, "hurt": 6, "tie": 6, "odds": 7, "crit": 7, "quiet": 8}
const DEFS := ["slip", "roll", "block_head", "block_body", "back", "in", "cover"]


static func def_name(a) -> String:
	if a == null or not (a is Dictionary):
		return ""
	if a.t == "block":
		return "block_" + str(a.zone)
	if a.t == "cover":
		return "guard" if a.get("lead", 0) else "cover"
	if a.t == "none":
		if a.get("failed", null):
			return "caught_" + str(a.failed)
		return "bit" if a.get("bit", null) else "none"
	return str(a.t)


## the punch's own record; s = the state its dice were rolled in ({st, ost, broken} + hu / gb set by punch())
static func fact_of(G: Dictionary, k: int, c: Dictionary, od: Dictionary, a, ctx: Dictionary, res: String, s: Dictionary) -> Dictionary:
	var T: Dictionary = G.T
	var x: Dictionary = {"a": "counter" if ctx.get("counter", 0) else def_name(a), "h": od.hit}
	if od.stop:
		x.p = od.stop
	if res == "crit":
		x.cr = od.crit
		var t: String = ""
		var v = 0
		for p in od.parts.crit:
			if p[1] > v and p[0] != c.n and p[0] != "Timing" and p[0] != "his Chin":
				t = p[0]
				v = p[1]
		if t != "":
			x.top = t
	var has_tired: bool = false
	var has_sm: bool = false
	for p in od.parts.hit:
		if p[0] == "tired":
			has_tired = true
		if p[0] == "smothered at Close":
			has_sm = true
	if has_tired:
		x.t1 = 1
	if od.stop and T.tiredDef and s.ost <= T.tired and (res == "hit" or res == "crit"):
		x.t2 = 1
	if has_sm:
		x.sm = 1
	if G.cur.get("feintPen", 0) and k == G.cur.k and od.how == "slipped":
		x.fp = 1
	if ctx.get("press", 0):
		x.pr = 1
	if s.broken and a is Dictionary and (a.t == "block" or a.t == "cover"):
		x.bk = 1
	if s.get("hu", 0):
		x.hu = 1
	if s.get("gb", 0):
		x.gb = 1
	return x


static func _add(C: Array, tired: Array, F: Array, kind: String, o: Dictionary, i: int) -> void:
	if kind == "tired":
		if tired[o.w]:
			return
		tired[o.w] = 1
		o.st = F[o.w].st
	if kind == "def" or kind == "wrong":
		for m in C:
			if m.k == kind and m.get("d") == o.get("d") and m.get("a") == o.get("a"):
				m.n = m.get("n", 1) + 1
				if o.get("gb", 0):
					m.gb = 1
				return
	var r: Dictionary = {"k": kind}
	for key in o:
		r[key] = o[key]
	r.i = i
	C.append(r)


static func _with(b: Dictionary, more: Dictionary) -> Dictionary:
	var r: Dictionary = b.duplicate()
	for key in more:
		r[key] = more[key]
	return r


static func _land(res) -> bool:
	return res == "hit" or res == "crit"


## the exchange: candidates in the order they happened, ranked; the top, the first failure before it (else the next), one more
static func cause_of(G: Dictionary, cur: Dictionary) -> Array:
	var T: Dictionary = G.T
	var k: int = cur.k
	var F: Array = G.f
	var C: Array = []
	var tired: Array = [0, 0]
	var i: int = 0
	for e in cur.get("ev", []):
		i += 1
		if e.t == "feint":
			_add(C, tired, F, "feint", {"by": k, "id": e.id, "bit": e.bit, "a": def_name(cur.ans)}, i)
		elif e.t == "tie":
			_add(C, tired, F, "tie", {"w": e.w, "held": e.held}, i)
		elif e.t == "kd":
			_add(C, tired, F, "hurt", {"w": 1 - e.k, "kd": 1}, i)
		elif e.t == "cut":
			_add(C, tired, F, "tired", {"w": e.k, "cut": 1}, i)
		elif e.t == "p":
			var A: int = e.k
			var Dd: int = 1 - A
			var c: Dictionary = e.c
			var lnd: bool = _land(e.res)
			var b: Dictionary = {"by": A, "id": e.id, "res": e.res, "dmg": e.dmg}
			if c.a == "counter":
				_add(C, tired, F, "counter", b, i)
			elif A != k:
				if e.res == "blocked":
					_add(C, tired, F, "def", _with(b, {"d": k, "a": "guard"}), i)
				elif lnd:
					_add(C, tired, F, "trade", b, i)
				else:
					_add(C, tired, F, "odds", _with(b, {"h": c.h}), i)
			elif not c.get("pr", 0):
				if e.res == "blocked" or e.res == "checked" or e.res == "slipped":
					var dd: Dictionary = {"d": Dd, "a": c.a}
					if c.get("gb", 0):
						dd.gb = 1
					_add(C, tired, F, "def", _with(b, dd), i)
				elif e.res == "short":
					if c.a == "back":
						_add(C, tired, F, "def", _with(b, {"d": Dd, "a": "back"}), i)
					else:
						_add(C, tired, F, "range", _with(b, {"how": "short"}), i)
				elif e.res == "jammed":
					_add(C, tired, F, "range", _with(b, {"how": "jam"}), i)
				elif lnd:
					if c.get("p", 0):
						_add(C, tired, F, "odds", _with(b, {"d": Dd, "a": c.a, "p": c.p}), i)
					elif c.a == "trade":
						_add(C, tired, F, "trade", _with(b, {"d": Dd, "into": 1}), i)
					elif DEFS.has(c.a) and not c.get("bk", 0):
						_add(C, tired, F, "wrong", _with(b, {"d": Dd, "a": c.a}), i)
					else:
						_add(C, tired, F, "open", _with(b, {"d": Dd, "a": "broken" if c.get("bk", 0) else (c.a if c.a != "" else "none")}), i)
				elif c.get("t1", 0):
					_add(C, tired, F, "tired", {"w": A, "by": A, "id": e.id}, i)
				elif c.get("sm", 0):
					_add(C, tired, F, "range", _with(b, {"how": "smother"}), i)
				else:
					_add(C, tired, F, "odds", _with(b, {"h": c.h}), i)
			if lnd and c.get("t2", 0):
				_add(C, tired, F, "tired", {"w": Dd, "def": 1}, i)
			if e.res == "crit":
				_add(C, tired, F, "crit", _with(b, {"cr": c.cr, "top": c.get("top", "")}), i)
			if c.get("hu", 0):
				_add(C, tired, F, "hurt", {"w": Dd, "z": D.CARDS[e.id].zone}, i)
	if cur.combo.is_empty():
		_add(C, tired, F, "quiet", {"by": k}, i)
	for w in [0, 1]:
		if F[w].st <= T.tired:
			_add(C, tired, F, "tired", {"w": w, "end": 1}, i)
	if C.is_empty():
		return []
	var S: Array = []
	for j in C.size():
		S.append([RANK[C[j].k] * 1000 + j, C[j]])
	S.sort_custom(func(x, y): return x[0] < y[0])
	var top: Dictionary = S[0][1]
	var rest: Array = []
	for j in range(1, S.size()):
		var x: Dictionary = S[j][1]
		if not (x.k == "crit" and x.get("by") == top.get("by") and x.get("id") == top.get("id") and x.i == top.i):
			rest.append(x)
	var two = null
	if top.k == "def":
		for x in rest:
			if x.k == "counter" and x.get("by") == top.get("d"):
				two = x
				break
	if two == null:
		for x in rest:
			if x.i < top.i and RANK[x.k] <= 7:
				two = x
				break
	if two == null and not rest.is_empty():
		two = rest[0]
	var out: Array = [top]
	if two != null:
		out.append(two)
		for x in rest:
			if not is_same(x, two):
				out.append(x)
				break
	var res: Array = []
	for x in out:
		var y: Dictionary = x.duplicate()
		y.erase("i")
		res.append(y)
	return res


## cur.ev grows only in the real game (a look-ahead copy shares cur shallowly: a new array each time)
static func ev(G: Dictionary, x: Dictionary) -> void:
	if not G.sim:
		G.cur.ev = G.cur.get("ev", []) + [x]


## a punch line's meta with its record (none in a look-ahead)
static func meta(m: Dictionary, fc) -> Dictionary:
	if fc != null:
		m.c = fc
	return m


## punch()'s one call: the record (null in a look-ahead) and its place in cur.ev
static func punch_fact(G: Dictionary, k: int, id: String, c: Dictionary, od: Dictionary, a, ctx: Dictionary, res: String, s, dealt):
	if s == null:
		return null
	var fc: Dictionary = fact_of(G, k, c, od, a, ctx, res, s)
	ev(G, {"t": "p", "k": k, "id": id, "res": res, "dmg": dealt, "c": fc})
	return fc
