extends RefCounted
## FIGHT4 rng (GODOTFIGHT1A, S596): rngOf of proto/twohands/core/fight4_rules.mjs, bit for bit.
## JS works in uint32 / int32; GDScript ints are 64-bit, so every step is masked to 32 bits and the
## signed shift (s >> 17 on an int32) is sign-extended by hand. next() = r() in the JS.

const M32 := 0xFFFFFFFF

var s: int = 1


func _init(seed = 1) -> void:
	var sd: int = int(seed) & M32
	var t: int = imul(sd ^ 0x9e3779b9, 2654435761)
	if t == 0:
		t = 1
	t = t ^ (t >> 15)
	t = imul(t, 0x85ebca6b)
	if t == 0:
		t = 1
	s = t


## Math.imul as uint32: the low 32 bits of a * b (16-bit halves, so the 64-bit product cannot overflow)
static func imul(a: int, b: int) -> int:
	a = a & M32
	b = b & M32
	var al: int = a & 0xFFFF
	var ah: int = (a >> 16) & 0xFFFF
	var bl: int = b & 0xFFFF
	var bh: int = (b >> 16) & 0xFFFF
	return (al * bl + (((ah * bl + al * bh) & 0xFFFF) << 16)) & M32


func next() -> float:
	s = (s ^ (s << 13)) & M32
	var sh: int = s >> 17
	if s & 0x80000000:
		sh = sh | 0xFFFF8000
	s = (s ^ sh) & M32
	s = (s ^ (s << 5)) & M32
	return float(s) / 4294967296.0
