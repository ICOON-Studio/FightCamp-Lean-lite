extends RefCounted
## EXCHFLOW1 (S596): the exchange's way back to the stance, split out of Fight4Ring.gd (500-line rule). The critics, every
## round: "after the exchange the men snap back to the stance" - the last picture held, then frame 0 of the guard at the
## man's spot in one frame (~45 px at the cut, a missed punch at the wrong range ~120 px). Now each man walks home over the
## range's guard bob, starting on the guard picture NEAREST his end pose (the two silhouettes compared, aligned on the man),
## the gap to his spot carried out x0.5 a frame; the last step is the guard at the spot, where the wait loop starts.

const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const MIN_STEPS := 4
const MW := 24              # the silhouette compared: 24 x 48 cells of the man's own 240 x 480 px column
const MH := 48
static var _masks := {}


## the man's silhouette, aligned on himself (the middle of his used rect), MW x MH cells of 0 / 1 (both: a pair picture's two
## men, the whole frame)
static func mask(path: String, both := false) -> PackedByteArray:
	var key := path + ("#2" if both else "")
	if _masks.has(key):
		return _masks[key]
	var out := PackedByteArray()
	var tex = load(path) if ResourceLoader.exists(path) else null
	var img: Image = tex.get_image() if tex != null else null
	if img != null:
		if img.is_compressed():
			img.decompress()
		var u := img.get_used_rect()
		var w := img.get_width() / (1 if both else 2)
		var cx := u.position.x + u.size.x / 2 if not both else w / 2
		var reg := Image.create(w, img.get_height(), false, Image.FORMAT_RGBA8)
		reg.blit_rect(img, Rect2i(cx - w / 2, 0, w, img.get_height()), Vector2i.ZERO)
		reg.resize(MW, MH, Image.INTERPOLATE_NEAREST)
		out.resize(MW * MH)
		for y in MH:
			for x in MW:
				out[y * MW + x] = 1 if reg.get_pixel(x, y).a > 0.5 else 0
	_masks[key] = out
	return out


static func diff(a: PackedByteArray, b: PackedByteArray) -> int:
	if a.is_empty() or a.size() != b.size():
		return 1 << 20
	var dd := 0
	for i in a.size():
		dd += int(a[i] != b[i])
	return dd


static func guard_row(side: String, d: int) -> Dictionary:
	return Lay.row("blue_guard_bob%s_%s" % [Lay.sfx(d), side])


## how far a one-man layer picture is from the guard: cells apart from the nearest frame of the range's guard bob
static func gap(path: String, side: String, d: int) -> int:
	var key := "%s|%s|%d" % [path, side, d]
	if _masks.has(key):
		return _masks[key]
	var r := guard_row(side, d)
	var best := 1 << 20
	for f in r.get("files", []):
		best = mini(best, diff(mask(path), mask(Set.ld_dir() + str(f))))
	_masks[key] = best
	return best


## cout: a pair run is played up to the frame (two or more after its contact) nearest the guard of both men - the next punch
## of the combination starts from there; returns the frame count to play
static func cut_pair(run: String, contact: int, n: int, d: int) -> int:
	var key := "cut|%s|%d|%d" % [run, n, d]
	if _masks.has(key):
		return _masks[key]
	var g := "blue_guard_bob" + Lay.sfx(d)
	var gs: Array = Set.frames(g) if Set.runs().has(g) else []
	var fs: Array = Set.frames(run)
	var best := n
	var bd := 1 << 20
	for j in range(maxi(1, contact + 2), mini(n, fs.size())):
		var dj := 1 << 20
		for f in gs:
			dj = mini(dj, diff(mask(Set.dir() + str(fs[j]), true), mask(Set.dir() + str(f), true)))
		if dj <= bd:   # ties: the later frame (more of the reaction)
			bd = dj
			best = j + 1
	_masks[key] = best
	return best


## cout: the same for a plan - the step count to play (the steps after the contact, nearest the guard)
static func cut_plan(S: Array, d: int) -> int:
	var c := -1
	for k in S.size():
		if S[k].has("contact") or (c < 0 and S[k].has("t") and float(S[k].t) >= 0.0):
			c = k
	if c < 0:
		return S.size()
	var best := S.size()
	var bd := 1 << 20
	for k in range(c + 2, S.size()):
		var dk := gap(Set.ld_dir() + str(S[k].blue.file), "blue", d) + gap(Set.ld_dir() + str(S[k].red.file), "red", d)
		if dk <= bd:
			bd = dk
			best = k + 1
	return best


## the man hit walks back through his own reaction, played backward to his contact pose while it brings him no farther from
## the guard (a body shot's fold unfolds instead of swapping to the guard in one frame, ~65 px): [[file, root delta]]
static func back_path(file: String, side: String, d: int) -> Array:
	var m := RegEx.create_from_string("^(.*)_(\\d+)\\.webp$").search(file)
	if m == null:
		return []
	var r := Lay.row(m.get_string(1))
	var k := int(m.get_string(2))
	if r.is_empty() or k >= r.files.size():
		return []
	var out: Array = []
	var g := gap(Set.ld_dir() + file, side, d)
	var j := k - 1
	while j >= int(r.contact) and out.size() < 4:   # a frame farther from the guard (the fold's peak) is stepped over
		var gj := gap(Set.ld_dir() + str(r.files[j]), side, d)
		if gj <= g + 2:
			out.append([str(r.files[j]), float(r.root[j]) - float(r.root[k])])
			g = gj
		j -= 1
	return out


static func nearest(path: String, files: Array) -> int:
	var a := mask(path)
	var best := 0
	var bd := 1 << 30
	for k in files.size():
		var b := mask(Set.ld_dir() + str(files[k]))
		if a.is_empty() or a.size() != b.size():
			continue
		var dd := 0
		for i in a.size():
			dd += int(a[i] != b[i])
		if dd < bd:
			bd = dd
			best = k
	return best


## last: the exchange's last picture as a plan step {blue: {file, dx}, red: {file, dx}, pos: {blue, red}} (files in
## Set.ld_dir()); d: the range the men wait at. Returns the steps home ({tail: 1}), [] when a row is missing.
static func steps(last: Dictionary, d: int) -> Array:
	var sp := Lay.spots(d)
	if sp.is_empty() or not last.has("pos"):
		return []
	var m := MIN_STEPS
	var seq := {}   # side -> [[file, pos]]: his reaction played back, then the guard bob from its nearest frame to frame 0
	for side in ["blue", "red"]:
		var r := guard_row(side, d)
		if r.is_empty() or not last.has(side):
			return []
		var s: Array = []
		var at: float = float(last.pos[side])
		var from := str(last[side].file)
		for b in back_path(from, side, d):
			s.append([b[0], at + float(b[1]), 1])
			from = b[0]
		var a0: float = at + (float(s[-1][1]) - at if not s.is_empty() else 0.0)
		var n: int = r.files.size()
		var k0 := nearest(Set.ld_dir() + from, r.files)
		var p: Array = [k0]
		var down := k0 <= n - k0   # the short way round the bob to its frame 0
		var k := k0
		while k != 0:
			k = k - 1 if down else (k + 1) % n
			p.append(k)
		while p.size() < 3:
			p.append(0)
		var c: float = a0 - (float(sp[side]) + float(r.root[k0]) - float(r.root[0]))
		for j in p.size():
			var i: int = p[j]
			var carry: float = 0.0 if j == p.size() - 1 else c * pow(0.5, j + 1)
			s.append([r.files[i], float(sp[side]) + float(r.root[i]) - float(r.root[0]) + carry, 0, float(r.root[i])])
		seq[side] = s
		m = maxi(m, s.size())
	var out: Array = []
	for j in m:
		var st := {"tail": 1, "pos": {}}
		for side in ["blue", "red"]:
			var s: Array = seq[side]
			var e: Array = s[j - (m - s.size())] if j >= m - s.size() else s[0]   # the shorter walk waits at its start
			var root: float = float(e[3]) if e.size() > 3 else _root_of(str(e[0]))
			st[side] = {"file": e[0], "dx": float(e[1]) - root}
			st.pos[side] = float(e[1])
		out.append(st)
	return out


static func _root_of(file: String) -> float:
	var m := RegEx.create_from_string("^(.*)_(\\d+)\\.webp$").search(file)
	var r := Lay.row(m.get_string(1)) if m != null else {}
	return float(r.root[int(m.get_string(2))]) if not r.is_empty() else 0.0


## who is in front in a plan step (the take's own order), "" when the two takes disagree or say nothing
static func front(s: Dictionary) -> String:
	var fa := Lay.front_of(s.blue.file)
	var fb := Lay.front_of(s.red.file)
	return "" if (fa != "" and fb != "" and fa != fb) else (fa if fa != "" else fb)


static func files(T: Array) -> Array:
	return T.map(func(s): return s.blue.file) + T.map(func(s): return s.red.file)


## the pair guard bob's frames from the one nearest this pair picture (both men) to frame 0, at least 2
static func pair_path(path: String, g: String) -> Array:
	var fs: Array = Set.frames(g)
	var k0 := 0
	var bd := 1 << 20
	for k in fs.size():
		var dk := diff(mask(path, true), mask(Set.dir() + str(fs[k]), true))
		if dk < bd:
			bd = dk
			k0 = k
	var p: Array = [k0]
	var down := k0 <= fs.size() - k0
	while p[-1] != 0:
		p.append(p[-1] - 1 if down else (p[-1] + 1) % fs.size())
	if p.size() < 2:
		p.append(0)
	return p


## a pair run's picture (run, frame k, slid m) as a plan step from its one-man layers, or {}
static func from_pair(run: String, k: int, m: float) -> Dictionary:
	var pos := Lay.pos_in(run, k, m)
	if pos.is_empty():
		return {}
	var st := {"pos": pos}
	for side in ["blue", "red"]:
		var r := Lay.row(run + "_" + side)
		if r.is_empty():
			return {}
		var i := mini(k, r.files.size() - 1)
		st[side] = {"file": r.files[i], "dx": float(pos[side]) - float(r.root[i])}
	return st
