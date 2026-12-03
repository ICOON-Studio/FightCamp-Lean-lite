extends SceneTree
## EXCHFLOW2 (S596): every TRADE scene the screen can compose (Fight4Show._trade -> Fight4Layers.trade_plan), dumped for the
## glove check (tools/exchflow_frames.py trades). Each punch family x landed / missed for blue, the same for red, at Long, Mid
## and Close, both sets. Per plan: the steps' two layer files and dx (m, the page's axis), the step times, each man's contact time.
##   Godot --headless --audio-driver Dummy --path . --script res://tools/exchflow_trades.gd -- <out.json> [raw]

const Ring := preload("res://scripts/ui/fight4/Fight4Ring.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")
const S := preload("res://scripts/ui/fight4/Fight4Set.gd")
const Apart := preload("res://scripts/ui/fight4/Fight4RingApart.gd")


func _initialize() -> void:
	var args := OS.get_cmdline_user_args()
	var out_path: String = args[0] if not args.is_empty() else "user://trades.json"
	var fams: Array = []
	for f in Ring.FAM.values():
		if not fams.has(f):
			fams.append(f)
	var out := {}
	var made := 0
	var missed := 0
	for w in [false, true]:
		S.women = w   # the set switch itself (force_women only takes at a bout's start)
		var plans: Array = []
		for d in [1, 2, 3]:
			for fa in fams:
				for fb in fams:
					for oa in ["landed", "missed"]:
						for ob in ["landed", "missed"]:
							var A := {"side": "blue", "run": Ring.run_for("blue", fa, oa, d)}
							var B := {"side": "red", "run": Ring.run_for("red", fb, ob, d)}
							if str(A.run) == "" or str(B.run) == "":
								continue
							if oa == "landed":
								B.react = Ring.run_for("blue", fa, "landed", d)
							if ob == "landed":
								A.react = Ring.run_for("red", fb, "landed", d)
							var P := Lay.trade_plan([A, B], d, {})
							if P.has("miss"):
								missed += 1
								continue
							if not args.has("raw"):   # as the screen plays it (Fight4Show._trade); raw = the plan before EXCHFLOW2
								Apart.keep_apart(P, maxf(Apart.gap_of(str(A.run)), Apart.gap_of(str(B.run))))
								Apart.give_ground(P, {"blue": A.run, "red": B.run})
							var ca := Lay.layer_row(str(A.run), "blue")
							var cb := Lay.layer_row(str(B.run), "red")
							var steps: Array = []
							for s in P.steps:
								steps.append([str(s.blue.file), float(s.blue.dx), str(s.red.file), float(s.red.dx), float(s.get("t", 99.0)), s.has("tail")])
							plans.append({"d": d, "a": A.run, "b": B.run, "ta": float(ca.offs[ca.contact]), "tb": float(cb.offs[cb.contact]),
								"steps": steps})
							made += 1
		out["women" if w else "men"] = plans
	S.women = false
	var f := FileAccess.open(out_path, FileAccess.WRITE)
	f.store_string(JSON.stringify(out))
	f.close()
	print("TRADES plans=%d missing=%d -> %s" % [made, missed, out_path])
	quit(0)
