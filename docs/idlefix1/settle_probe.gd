extends SceneTree
## IDLEFIX1 debug probe: where a click's walk home (settle_path) does not end on the spot (fight4_life_check's settle_end)
const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")


func _init() -> void:
	var data: Dictionary = LifeData.rows(false)
	var bad := 0
	for d in [3, 2]:
		var L := Life.new()
		L.setup(data, d, ["out", "press"], ["", ""], 11 + d)
		var t := 0.0
		while t < 60.0:
			L.fill(t)
			for i in 2:
				if L.away(i, t):
					var p: Array = L.settle_path(i, t)
					var g: Array = p[-1] if not p.is_empty() else L.frame_at(i, t)
					var rr: Array = data[str(g[0])][1]
					var e: float = float(g[2]) + float(rr[int(g[1])]) - float(rr[0])
					if absf(e) > 0.02 and bad < 12:
						bad += 1
						var seg: Dictionary = {}
						for s in L.men[i].q:
							if float(s.t0) <= t:
								seg = s
						print("BAD d=%d t=%.2f i=%d e=%.3f n=%d last=%s now=%s seg=%s kind=%s pair=%s o=%.3f v=%.3f gd=%s g0=%s" % [d, t, i, e, p.size(), str(g), str(L.frame_at(i, t)), seg.row, seg.kind, seg.pair, float(seg.o), float(seg.get("v", 0.0)), str(seg.get("gd", "-")), str(seg.get("g0", "-"))])
			t += 1.0 / 30.0
	print("SETTLE_PROBE bad=%d" % bad)
	quit(0)
