extends RefCounted
## EXCHFLOW2 (S596): two men in one TRADE scene never walk into each other or swing through a face. The frame critic
## (EXCHFLOW1 film): "00:12.25 Iron's jab ends with his glove behind Silk's head ... the arm has passed through the skull";
## "give each torso and head a solid shape". The trade glove check (tools/exchflow_frames.py trades on every trade the
## screen can compose, tools/exchflow_trades.gd): 536 of 3816 takes had a glove over the other man's head after its contact.
## A trade is two takes made apart - each man stepped in on a man who stood still or pulled away - drawn together.
## - keep_apart: never closer than the closer of the two punches' own pair pictures ever stood them (a miss keeps its gap).
## - give_ground: after each man's contact, the other man (whose head his glove would cross) slides away by the smallest
##   shift that keeps the glove no deeper over his head than at the contact, ramped and kept (EXCHFLOW1's picture fix,
##   tools/exchflow_fix.py heads, done here on the composed steps). Silhouettes at 4 px cells of the 480 px layers.

const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const PX_M := 243.88 / 768.0 * 480.0   # px a metre on the 480 px layers (the ring's AXIS_PX per 768 px of picture)
const HEAD_PX := 40                 # the head: the top 40 px of his silhouette ...
const BAND_PX := 28                 # ... in the columns of its top 28 px (tools/exchflow_frames.py head_box, the same rule)
const MIN_PX := 100                 # under the pixel check's 120 px (a margin)
const MARGIN_PX := 60               # under its 80 px
const CAP_M := 0.7
const RAMP_M := 0.12                # a miss: the pull back before the contact, at most this much a step (~27 px)
static var _g := {}


## a layer as {a: alpha bytes (RGBA8), w, h, head: [top, bottom, left, right) unshifted} (exact pixels, as the check reads them)
static func pic(file: String) -> Dictionary:
	var path := Set.ld_dir() + file
	if _g.has(path):
		return _g[path]
	var out := {}
	var tex = load(path) if ResourceLoader.exists(path) else null
	var img: Image = tex.get_image() if tex != null else null
	if img != null:
		if img.is_compressed():
			img.decompress()
		if img.get_format() != Image.FORMAT_RGBA8:
			img = img.duplicate()
			img.convert(Image.FORMAT_RGBA8)
		if img.get_height() != 480:   # SHARPMEN1: a 1024 px layer is read at the 480 px units every number here is in
			img = img.duplicate()
			img.resize(img.get_width() * 480 / img.get_height(), 480, Image.INTERPOLATE_BILINEAR)
		var w := img.get_width()
		var raw := img.get_data()
		var u := img.get_used_rect()
		var top := -1
		for y in range(u.position.y, u.end.y):   # the used rect counts any alpha: the first row over 128
			for x in range(u.position.x, u.end.x):
				if raw[(y * w + x) * 4 + 3] > 128:
					top = y
					break
			if top >= 0:
				break
		var l := w
		var r := -1
		if top >= 0:
			for y in range(top, mini(img.get_height(), top + BAND_PX)):
				for x in range(u.position.x, u.end.x):
					if raw[(y * w + x) * 4 + 3] > 128:
						l = mini(l, x)
						r = maxi(r, x)
		out = {"a": raw, "w": w, "h": img.get_height(), "head": [top, top + HEAD_PX, l - 4, r + 5] if top >= 0 else []}
	_g[path] = out
	return out


## px of the puncher (a, shifted sa px) over the other man's head (b, shifted sb), his own head left out
static func cover(a: Dictionary, sa: int, b: Dictionary, sb: int) -> int:
	if a.is_empty() or b.is_empty() or (b.head as Array).is_empty():
		return 0
	var w: int = a.w
	var hb: Array = b.head
	var own: Array = a.head
	var A: PackedByteArray = a.a
	var B: PackedByteArray = b.a
	var n := 0
	for y in range(maxi(0, hb[0]), mini(int(a.h), hb[1])):
		for x in range(maxi(0, int(hb[2]) + sb), mini(w, int(hb[3]) + sb)):
			var xa := x - sa
			var xb := x - sb
			if xa < 0 or xa >= w or xb < 0 or xb >= w or A[(y * w + xa) * 4 + 3] <= 128 or B[(y * w + xb) * 4 + 3] <= 128:
				continue
			if not own.is_empty() and y >= int(own[0]) and y < int(own[1]) and x >= int(own[2]) + sa and x < int(own[3]) + sa:
				continue
			n += 1
	return n


static func gap_of(run: String) -> float:
	var p: Array = Set.ld_pos().get(Lay.real(run), [])
	if p.size() < 2:
		return 0.0
	var g := 1e9
	for k in mini((p[0] as Array).size(), (p[1] as Array).size()):
		g = minf(g, float(p[0][k]) - float(p[1][k]))
	return g if g < 1e8 else 0.0


static func _move(s: Dictionary, side: String, m: float) -> void:
	s.pos[side] = float(s.pos[side]) + m
	s[side].dx = float(s[side].dx) + m


static func keep_apart(P: Dictionary, floor_m: float) -> void:
	if floor_m <= 0.0 or not P.has("steps"):
		return
	for s in P.steps:
		var g: float = float(s.pos.blue) - float(s.pos.red)
		if not s.has("tail") and g < floor_m:
			_move(s, "blue", (floor_m - g) / 2.0)
			_move(s, "red", -(floor_m - g) / 2.0)


static func _sh(s: Dictionary, side: String) -> int:
	return int(round(float(s[side].dx) * PX_M))


## A = blue's attack run, B = red's (their layer rows give each contact time). A MISS: the other man is already pulling
## back before the contact (what a miss is) - the ground he needs after it is spread back over the steps before, RAMP_M a
## step. A landed punch: he gives it only from the step after the contact (he was hit there), and keeps it.
static func give_ground(P: Dictionary, runs: Dictionary) -> void:
	if not P.has("steps"):
		return
	for pass_i in 3:   # the pull back moves the contact picture too: judged again on the new spots until nothing moves
		if not _ground_pass(P.steps.filter(func(s): return not s.has("tail")), runs):
			return


static func _ground_pass(S: Array, runs: Dictionary) -> bool:
	var moved := false
	for me in ["blue", "red"]:
		var other := "red" if me == "blue" else "blue"
		var r := Lay.layer_row(str(runs[me]), me)
		if r.is_empty() or int(r.contact) < 0:
			continue
		var tc := float(r.offs[r.contact])
		var k := 0
		for i in S.size():
			if absf(float(S[i].get("t", 99.0)) - tc) < absf(float(S[k].get("t", 99.0)) - tc):
				k = i
		var c0 := cover(pic(str(S[k][me].file)), _sh(S[k], me), pic(str(S[k][other].file)), _sh(S[k], other))
		var away := 1.0 if other == "blue" else -1.0   # blue stands on the + side of the axis, red on the -
		var need: Array = []
		need.resize(S.size())
		need.fill(0.0)
		var kept := 0.0
		for i in range(k + 1, S.size()):
			var s: Dictionary = S[i]
			var a := pic(str(s[me].file))
			var b := pic(str(s[other].file))
			var ok := func(m: float) -> bool:
				var c := cover(a, _sh(s, me), b, _sh(s, other) + int(round(away * m * PX_M)))
				return c < MIN_PX or c <= c0 + MARGIN_PX
			var n := kept
			if not ok.call(n):   # the least ground that clears it, to 1 cm (the cover falls as he moves away)
				var lo := n
				var hi := CAP_M
				while hi - lo > 0.01:
					var mid := (lo + hi) / 2.0
					if ok.call(mid):
						hi = mid
					else:
						lo = mid
				n = hi
			kept = maxf(kept, n)
			need[i] = kept
		if str(runs[me]).contains("_missed"):
			for i in range(S.size() - 1, 0, -1):
				need[i - 1] = maxf(float(need[i - 1]), float(need[i]) - RAMP_M)
		for i in S.size():
			if float(need[i]) > 0.0:
				_move(S[i], other, away * float(need[i]))
				moved = true
	return moved
