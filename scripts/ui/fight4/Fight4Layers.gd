extends RefCounted
## GODOTFIGHT2 (S596): port of proto/twohands/fight4_layers.js (tradePlan, answerPlan and their shared helpers) - a TRADE (both
## men punch at once) and an ANSWER (a slip / block / roll of a punch at any range) as ONE scene drawn from the one-man layers.
## Each step is {blue: {file, dx}, red: {file, dx}, pos: {blue, red}, hold?, contact?}: dx in metres on the page's axis (the
## ring flips it). A plan with a missing row returns {miss: [...]}: the screen then plays the run of the punch alone, as the page.

const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")   # WOMENART1: the men's or the women's tables

## how far a BLOCKED punch stops short of the face at the contact, metres [Long, Mid, Close] (fight4_layers.js STOP)
const STOP := {"blockhigh": {"jab": [0.13, 0.19, 0.24], "cross": [0.14, 0.30, 0.34]},
	"blocklow": {"body_jab": [0.20, 0.20, 0.30], "body_cross": [0.20, 0.24, 0.36]}}


static func real(run: String) -> String:   # the overhand plays the rear hook's frames: its layers are the rear hook's
	return str(Set.runs()[run][0]) if Set.runs().has(run) else run


## a layer row as {files, offs, root, contact} or {}
static func row(name: String) -> Dictionary:
	if not Set.ld_runs().has(name):
		return {}
	var x: Array = Set.ld_runs()[name]
	var files: Array = []
	for i in (x[1] as Array).size():
		files.append("%s_%d.webp" % [name, i])
	return {"files": files, "offs": x[1], "root": x[2], "contact": int(x[0])}


static func layer_row(run: String, side: String) -> Dictionary:
	return row(real(run) + "_" + side) if run != "" else {}


static func sfx(d: int) -> String:
	return "" if d >= 3 else "_r%d" % d


static func spots(d: int) -> Dictionary:
	var b := row("blue_guard_bob%s_blue" % sfx(d))
	var r := row("blue_guard_bob%s_red" % sfx(d))
	if b.is_empty() or r.is_empty():
		return {}
	return {"blue": float(b.root[0]), "red": float(r.root[0])}


## where each man stood in a pair picture (run, frame k) slid by m (posIn), or {}
static func pos_in(run: String, k: int, m: float) -> Dictionary:
	if not Set.ld_pos().has(run):
		return {}
	var p: Array = Set.ld_pos()[run]
	var out := {}
	for i in 2:
		var roots: Array = p[i]
		out["blue" if i == 0 else "red"] = float(roots[mini(k, roots.size() - 1)]) + m
	return out


## who is in front in this layer frame: "blue" | "red" | "" (frontOf)
static func front_of(file: String) -> String:
	var m := RegEx.create_from_string("^(.*)_(?:blue|red)_(\\d+)\\.webp$").search(file)
	if m == null or not Set.ld_front().has(m.get_string(1)):
		return ""
	var s: String = Set.ld_front()[m.get_string(1)]
	var i := int(m.get_string(2))
	var c := s[i] if i < s.length() else ""
	return "blue" if c == "b" else "red" if c == "r" else ""


static func _carry_of(last: Dictionary, sp: Dictionary, sides: Array) -> Dictionary:
	var c := {}
	for s in sides:
		c[s] = float(last[s]) - float(sp[s]) if last.has(s) and absf(float(last[s]) - float(sp[s])) < 0.3 else 0.0
	return c


static func _put(st: Dictionary, side: String, file: String, root: float, want: float, carry: Dictionary) -> float:
	want += float(carry.get(side, 0.0))
	carry[side] = float(carry.get(side, 0.0)) * 0.45
	st[side] = {"file": file, "dx": want - root}
	st.pos[side] = want
	return want


## the way back to the guard: the last picture holds, then 3 frames of the range's guard carry the gap out (x0.45 a frame)
static func _done(steps: Array, d: int, sp: Dictionary, last: Dictionary, sides: Array) -> Dictionary:
	if not steps.is_empty():
		steps[-1].hold = 260
		var g := {"blue": row("blue_guard_bob%s_blue" % sfx(d)), "red": row("blue_guard_bob%s_red" % sfx(d))}
		var end: Dictionary = steps[-1].pos
		var c := {"blue": float(end.blue) - float(sp.blue), "red": float(end.red) - float(sp.red)}
		for k in 3:
			var st := {"tail": 1, "pos": {}}
			for side in ["blue", "red"]:
				var r: Dictionary = g[side]
				var i := mini(k, r.files.size() - 1)
				c[side] *= 0.45
				var want: float = float(sp[side]) + (float(r.root[i]) - float(r.root[0])) + c[side]
				st[side] = {"file": r.files[i], "dx": want - float(r.root[i])}
				st.pos[side] = want
			steps.append(st)
	var files := {}
	for s in steps:
		files[s.blue.file] = 1
		files[s.red.file] = 1
	return {"steps": steps, "files": files.keys()}


static func _near(offs: Array, t: float, from: int) -> int:
	var j := from
	for i in range(from, offs.size()):
		if absf(float(offs[i]) - t) < absf(float(offs[j]) - t):
			j = i
	return j


static func _at(offs: Array, t: float) -> int:
	var i := 0
	for k in offs.size():
		if float(offs[k]) <= t + 1e-6:
			i = k
	return i


## men: [{side, run, react}] - run = his own attack run, react = the other man's landed run when he was hit (tradePlan)
static func trade_plan(men: Array, d: int, last: Dictionary) -> Dictionary:
	var sp := spots(d)
	var miss: Array = []
	if sp.is_empty():
		miss.append("blue_guard_bob" + sfx(d))
	var M: Array = []
	for x in men:
		var att := layer_row(str(x.run), str(x.side))
		var re := layer_row(str(x.get("react", "")), str(x.side)) if str(x.get("react", "")) != "" else {}
		if att.is_empty():
			miss.append("%s_%s" % [x.run, x.side])
		elif int(att.contact) < 0:
			miss.append("%s_%s has no contact frame" % [x.run, x.side])
		if str(x.get("react", "")) != "" and re.is_empty():
			miss.append("%s_%s" % [x.react, x.side])
		M.append({"side": str(x.side), "att": att, "re": re, "hit": false})
	if not miss.is_empty():
		return {"miss": miss}
	var tset := {}
	for x in M:
		for t in x.att.offs:
			tset[int(round(float(t) * 1000.0))] = 1
	var times: Array = tset.keys()
	times.sort()
	# his own movement toward the other man only; both step in at once, so the two steps are scaled to close the longer gap
	for x in M:
		var a: Dictionary = x.att
		var reach := 0.0
		for i in int(a.contact) + 1:
			reach = maxf(reach, _tow(x, i))
		x.reach = reach
	var sum := 0.0
	var big := 0.0
	for x in M:
		sum += float(x.reach)
		big = maxf(big, float(x.reach))
	var sc := big / sum if sum > 0.02 else 1.0
	var carry := _carry_of(last, sp, M.map(func(x): return x.side))
	var prev := {}
	var steps: Array = []
	for ti in times:
		var t: float = float(ti) / 1000.0
		var st := {"t": t, "pos": {}}
		for x in M:
			var a: Dictionary = x.att
			var file: String
			var want: float
			var root: float
			if not x.re.is_empty() and t > 0:
				var r: Dictionary = x.re
				var j := _near(r.offs, t, int(r.contact))
				file = r.files[j]
				root = float(r.root[j])
				want = float(sp[x.side]) + (float(r.root[j]) - float(r.root[0]))
				if not x.hit:
					x.hit = true
					carry[x.side] = float(prev.get(x.side, want)) - want
			else:
				var i := _at(a.offs, t)
				file = a.files[i]
				root = float(a.root[i])
				want = float(sp[x.side]) + _tow(x, i) * sc * (-1.0 if x.side == "blue" else 1.0)
			prev[x.side] = _put(st, x.side, file, root, want, carry)
		steps.append(st)
	return _done(steps, d, sp, last, M.map(func(x): return x.side))


static func _tow(x: Dictionary, i: int) -> float:
	var dd: float = float(x.att.root[i]) - float(x.att.root[0])
	return maxf(0.0, -dd if x.side == "blue" else dd)


## att = {side, run} (his LANDED run), def = {side, ans: slip | roll | blockhigh | blocklow} (answerPlan)
static func answer_plan(att: Dictionary, def: Dictionary, d: int, last: Dictionary) -> Dictionary:
	var sp := spots(d)
	var miss: Array = []
	var dn := "%s_ans_%s%s" % [def.side, def.ans, sfx(d)]
	var a := layer_row(str(att.run), str(att.side))
	var r := row(dn + "_" + str(def.side))
	var fam := RegEx.create_from_string("_landed(_r\\d)?$").sub(RegEx.create_from_string("^(blue|red)_").sub(str(att.run), ""), "")
	var B = null
	if def.ans == "slip" or def.ans == "roll":
		B = 0.0
	elif STOP.has(def.ans) and STOP[def.ans].has(fam):
		B = float(STOP[def.ans][fam][0 if d >= 3 else 1 if d == 2 else 2])
	if B == null:
		miss.append("no stop measured for %s v %s" % [fam, def.ans])
	if sp.is_empty():
		miss.append("blue_guard_bob" + sfx(d))
	if a.is_empty() or int(a.contact) < 0:
		miss.append("%s_%s%s" % [att.run, att.side, " has no contact frame" if not a.is_empty() else ""])
	if r.is_empty() or int(r.contact) < 0:
		miss.append(dn + "_" + str(def.side))
	if not miss.is_empty():
		return {"miss": miss}
	var sh: float = float(a.offs[a.contact]) - float(r.offs[r.contact])
	var all: Array = []
	for t in a.offs:
		all.append(float(t))
	for t in r.offs:
		all.append(float(t) + sh)
	all.sort()
	var times: Array = []
	for k in all.size():   # the two clocks merged; steps closer than 0.03 s to the one before are one
		if k == 0 or float(all[k]) - float(all[k - 1]) > 0.03:
			times.append(float(all[k]))
	var tc: float = float(a.offs[a.contact])
	var sg := -1.0 if att.side == "blue" else 1.0
	var carry := _carry_of(last, sp, ["blue", "red"])
	var t0: float = float(a.offs[0])
	var tA: float = float(a.offs[-1])
	var tE: float = float(times[-1])
	var steps: Array = []
	for t in times:
		var st := {"t": t, "pos": {}}
		var i := _at(a.offs, t)
		var j := _at(r.offs, t - sh)
		if absf(t - tc) < 0.016:
			st.contact = 1
		var back := 0.0
		if t <= tc:
			back = float(B) * maxf(0.0, (t - t0) / (tc - t0 if tc != t0 else 1.0))
		elif t <= tA:
			back = float(B)
		else:
			back = float(B) * maxf(0.0, 1.0 - (t - tA) / (tE - tA if tE != tA else 1.0))
		_put(st, att.side, a.files[i], float(a.root[i]), float(sp[att.side]) + sg * (maxf(0.0, sg * (float(a.root[i]) - float(a.root[0]))) - back), carry)
		_put(st, def.side, r.files[j], float(r.root[j]), float(sp[def.side]) + (float(r.root[j]) - float(r.root[0])), carry)
		steps.append(st)
	var has_c := false
	for s in steps:
		has_c = has_c or s.has("contact")
	if not has_c:
		steps[_near(steps.map(func(s): return s.t), tc, 0)].contact = 1
	var out := _done(steps, d, sp, last, ["blue", "red"])
	out.run = dn
	return out
