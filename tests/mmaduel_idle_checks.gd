extends RefCounted
## IDLEFIX1 (S608): the waiting men of the duel screen (Fight4Ring's think loop, Fight4Life) - the owner on the .exe: "bothe
## fighters start to have shaky legs and their movement becomes erratic". The men's waiting take (life_lg, life_lg2 .. life_lg6:
## one LIVEGUARD6 take cut in pieces, each piece's last picture the next one's first) must play IN ORDER, never a piece picked
## out of turn (the cause: 3-5 jumps between stances every 10 s), never re-anchored at a piece's seam (a 2-3 cm slide), and a
## move, step or mark cuts in where the man stands, not 0.3-0.5 m away on his spot. Plan only (no picture): 30 s at the
## ring's 30 a second, three ranges, two seeds, the duel's styles out / press. The pictures themselves are measured by
## docs/idlefix1/jump_measure.py (the instrument; IDLEFIX1_RESULT.md).

const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")
const PIECES := ["lg", "lg2", "lg3", "lg4", "lg5", "lg6"]
const SEAM_M := 0.01      # a seam inside the take may move him no more than the take itself does, +- this
const WRAP_M := 0.015     # the take looped (its last picture back to its first): the render's own closure (blue 1.3 cm)
const CUT_M := 0.06       # a move / step / mark cut in (or the take back after it): his place changes by at most this


static func run(t) -> void:
	var data: Dictionary = LifeData.rows(false)
	var skips := 0
	var reanchor := 0
	var cuts := 0
	var pics := 0
	var worst := ""
	for d in [3, 2, 1]:
		for seed_v in [7, 11]:
			var L := Life.new()
			L.setup(data, d, ["out", "press"], ["", ""], seed_v)
			var prev := [[], []]
			var tt := 0.0
			while tt < 30.0:
				L.fill(tt)
				for i in 2:
					var f: Array = L.frame_at(i, tt)
					var p: Array = prev[i]
					prev[i] = f
					if p.is_empty() or (p[0] == f[0] and int(p[1]) == int(f[1]) and absf(float(p[2]) - float(f[2])) < 1e-6):
						continue
					pics += 1
					var side: String = ["blue", "red"][i]
					var ta := _piece(str(p[0]), side)
					var tb := _piece(str(f[0]), side)
					var pa := _place(data, p)
					var pb := _place(data, f)
					if ta >= 0 and tb >= 0:
						var nxt := _next(data, side, ta, int(p[1]), tb, int(f[1]))
						if nxt < 0:
							skips += 1
							worst = "%s_%d -> %s_%d (d %d seed %d t %.2f)" % [p[0], p[1], f[0], f[1], d, seed_v, tt]
						elif absf((pb - pa) - _take_step(data, side, str(p[0]), int(p[1]), str(f[0]), int(f[1]))) > (WRAP_M if tb < ta else SEAM_M):
							reanchor += 1
							print("IDLEFIX1 SEAM %s_%d -> %s_%d moved %.3f take %.3f" % [p[0], p[1], f[0], f[1], pb - pa, _take_step(data, side, str(p[0]), int(p[1]), str(f[0]), int(f[1]))])
					elif (ta >= 0) != (tb >= 0) and absf(pb - pa) > CUT_M:
						cuts += 1
				tt += 1.0 / 30.0
	print("IDLEFIX1 WAIT pictures=%d take_skips=%d reanchors=%d cut_jumps=%d %s" % [pics, skips, reanchor, cuts, worst])
	t.ok(pics > 300, "IDLEFIX1: the waiting men change picture (%d)" % pics)
	t.ok(skips == 0, "IDLEFIX1: the waiting take plays in order, no piece out of turn (%d skips, e.g. %s)" % [skips, worst])
	t.ok(reanchor == 0, "IDLEFIX1: no slide at a seam of the take (%d)" % reanchor)
	t.ok(cuts == 0, "IDLEFIX1: a move, step or mark cuts in where he stands (%d jumps over %.2f m)" % [cuts, CUT_M])


## the piece index of a take row (life_lg<n>_<side>), or -1
static func _piece(row: String, side: String) -> int:
	for j in PIECES.size():
		if row == "life_%s_%s" % [PIECES[j], side]:
			return j
	return -1


## where the man stands in picture f = [row, k, dx] (m, from his spot), as Fight4Ring._life_draw places it
static func _place(data: Dictionary, f: Array) -> float:
	var rr: Array = data[str(f[0])][1]
	return float(f[2]) + float(rr[int(f[1])]) - float(rr[0])


## 0 when (b, kb) follows (a, ka) in the take (the same piece on, or the next piece's start, or the take looped), else -1
static func _next(data: Dictionary, side: String, a: int, ka: int, b: int, kb: int) -> int:
	if a == b and kb > ka and kb - ka <= 2:
		return 0
	var last: int = (data["life_%s_%s" % [PIECES[a], side]][0] as Array).size() - 1
	if ka >= last - 1 and b == (a + 1) % PIECES.size() and kb <= 1:
		return 0
	return -1


## how far the take itself moves him between the two pictures (its own root track, across a seam: piece to piece)
static func _take_step(data: Dictionary, side: String, ra: String, ka: int, rb: String, kb: int) -> float:
	var A: Array = data[ra][1]
	var B: Array = data[rb][1]
	if ra == rb:
		return float(B[kb]) - float(A[ka])
	return (float(A[-1]) - float(A[ka])) + (float(B[kb]) - float(B[0]))

