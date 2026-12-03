extends SceneTree
## THINKLIFE5: the wait's plan alone (Fight4Life, no pictures drawn) - prints each man's timeline of rows, marks and returns,
## to check the marks / answers / timing on numbers before a film. --script res://tools/pics2d_life_probe.gd -- [m|w] [d] [seed] [secs]
const Life := preload("res://scripts/ui/fight4/Fight4Life.gd")
const LifeData := preload("res://scripts/ui/fight4/Fight4LifeData.gd")


func _initialize() -> void:
	var a := OS.get_cmdline_user_args()
	var women: bool = a.size() > 0 and a[0] == "w"
	var d: int = int(a[1]) if a.size() > 1 else 3
	var sd: int = int(a[2]) if a.size() > 2 else 7
	var secs: float = float(a[3]) if a.size() > 3 else 30.0
	var L := Life.new()
	L.setup(LifeData.rows(women), d, ["out", "press"], ["", ""], sd)
	var t := 0.0
	var last := ["", ""]
	var log_lines: Array = []
	while t < secs:
		L.fill(t)
		for i in 2:
			var f: Array = L.frame_at(i, t)
			var r: String = str(f[0]).trim_prefix("life_").trim_suffix("_blue").trim_suffix("_red")
			if r != last[i] and not (r in ["hop", "hop2", "stalk", "sit"] and last[i] in ["hop", "hop2", "stalk", "sit"]):
				log_lines.append("%5.2f %s %-8s dx=%+.3f n=%d" % [t, ["B", "R"][i], r, float(f[2]), Life.Marks.n_at(L.men[i], t)])
			last[i] = r
		t += 1.0 / 30.0
	for l in log_lines:
		print(l)
	print("PROBE marks=%d answers=%d lone=%d hands=%d steps=%d follows=%d reacts=%d shadows=%d hist_b=%s hist_r=%s" % [L.marks, L.mark_answers, L.lone, L.lone_hands, L.steps, L.follows, L.reacts, L.shadows, str(L.men[0].hist), str(L.men[1].hist)])
	quit(0)
