extends RefCounted
## MMA Duel rng (MMAPORT1, S606): proto/mmaduel/engine/rng.mjs bit for bit. mulberry32 on the match state's
## st.rng (a uint32 held in a 64-bit int). Every step is masked to 32 bits; Math.imul is done by 16-bit halves.
## Used only for shuffles, the first-activator pick and the dice (randInt 100), like the JS.

const M32 := 0xFFFFFFFF


## Math.imul as uint32: the low 32 bits of a * b (16-bit halves, so the 64-bit product cannot overflow)
static func imul(a: int, b: int) -> int:
	a = a & M32
	b = b & M32
	var al: int = a & 0xFFFF
	var ah: int = (a >> 16) & 0xFFFF
	var bl: int = b & 0xFFFF
	var bh: int = (b >> 16) & 0xFFFF
	return (al * bl + (((ah * bl + al * bh) & 0xFFFF) << 16)) & M32


## nextU32(st): advances st.rng (any Dictionary with an "rng" key)
static func next_u32(st: Dictionary) -> int:
	var s: int = (int(st.rng) + 0x6D2B79F5) & M32
	st.rng = s
	var t: int = imul(s ^ (s >> 15), s | 1)
	t = (t ^ ((t + imul(t ^ (t >> 7), t | 61)) & M32)) & M32
	return (t ^ (t >> 14)) & M32


static func rand_int(st: Dictionary, n: int) -> int:
	return next_u32(st) % n


## Fisher-Yates from the end, in place; returns the same array (the JS returns arr)
static func shuffle(st: Dictionary, arr: Array) -> Array:
	var i: int = arr.size() - 1
	while i > 0:
		var j: int = rand_int(st, i + 1)
		var t = arr[i]
		arr[i] = arr[j]
		arr[j] = t
		i -= 1
	return arr


## A free-standing generator for bots (never the match stream): {rng}; u32 / int_of / float_of read it.
static func make_rng(seed: int) -> Dictionary:
	return {"rng": seed & M32}


static func float_of(r: Dictionary) -> float:
	return float(next_u32(r)) / 4294967296.0


static func int_of(r: Dictionary, n: int) -> int:
	return next_u32(r) % n


## hashSeed(...parts): FNV-1a over String(p) of each part (an integral float prints as an int, like the JS)
static func hash_seed(parts: Array) -> int:
	var h: int = 2166136261
	for p in parts:
		var s: String = js_str(p)
		for i in s.length():
			h = h ^ s.unicode_at(i)
			h = imul(h, 16777619)
	return h & M32


static func js_str(p) -> String:
	if typeof(p) == TYPE_FLOAT and p == floor(p) and absf(p) < 9.0e15:
		return str(int(p))
	if p == null:
		return "null"
	return str(p)
