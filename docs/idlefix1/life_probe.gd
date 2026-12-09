extends SceneTree
## IDLEFIX1 probe: the game's waiting loop (Fight4Life, the men's set, the duel's default styles out / press) sampled at the
## ring's own 30 a second for SECONDS s; one line a sample: LIFE t i row k dx. docs/idlefix1/jump_measure.py reads it.
##   godot --headless --path . --script res://docs/idlefix1/life_probe.gd -- <seconds> <seed> <dist> [styles a,b] [clicks]
## clicks: instead, every 0.5 s a click - the picture shown, the walk home (settle_path, as Fight4Ring._settle plays it), then
## the beat's first picture (the plain guard on his spot): one stream a click and man (i = 1000 * click + man)
const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")


func _init() -> void:
	var a := OS.get_cmdline_user_args()
	var secs := float(a[0]) if a.size() > 0 else 10.0
	var seed_v := int(a[1]) if a.size() > 1 else 7
	var d := int(a[2]) if a.size() > 2 else 2
	var styles: Array = (str(a[3]).split(",") as Array) if a.size() > 3 else ["out", "press"]
	var clicks: bool = a.size() > 4 and str(a[4]) == "clicks"
	preload("res://scripts/ui/fight4/Fight4Set.gd").mma = a.has("mma")   # MMAGEAR1D: the MMA kit's docks table (Fight4LifeDocksMma)
	var L := Life.new()
	L.setup(LifeData.rows(false), d, styles, ["", ""], seed_v)
	var t := 0.0
	while t < secs:
		L.fill(t)
		if not clicks:
			for i in 2:
				var f: Array = L.frame_at(i, t)
				print("LIFE %.4f %d %s %d %.4f" % [t, i, f[0], int(f[1]), float(f[2])])
		elif fmod(t + 1e-6, 0.5) < 1.0 / 30.0:
			var c := int(round(t / 0.5))
			for i in 2:
				var seq: Array = [L.frame_at(i, t)]
				if L.away(i, t):
					seq.append_array(L.settle_path(i, t))
				seq.append(["life_hop_%s" % ["blue", "red"][i], 0, 0.0])
				for j in seq.size():
					print("LIFE %.4f %d %s %d %.4f" % [t + 0.01 * j, 1000 * c + i, seq[j][0], int(seq[j][1]), float(seq[j][2])])
		t += 1.0 / 30.0
	print("PROBE_DONE")
	quit(0)
