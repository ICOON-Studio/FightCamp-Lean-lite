extends SceneTree
## WALK2 phase 1 (S598): the walking ruler (tools/walk_ruler.gd) on our boxer as FREE PLAY draws him.
## Always: the ruler must read WORSE on a take broken on purpose (st_in_s with its root path x2.5: the feet stay where the
## take puts them while the body travels 2.5x, so a planted foot slides) and must count a 4-step W run as 4 steps.
## `-- table` also prints the census on the rig (every step / walk / pivot take, one TAKE row each) and the chained runs
## (4 steps each way) for the current set and `set=fwd,back,left,right` (takes), and writes docs/walk2/ruler.json.
## Prints WALKRULER failures=N.
##   Godot --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/walk_ruler_test.gd [-- table [set=...]]

const Ruler := preload("res://tools/walk_ruler.gd")

var failures := 0


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _arg(k: String, d: String) -> String:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with(k + "="):
			return str(a).substr(k.length() + 1)
	return d


func _initialize() -> void:
	await process_frame
	var r = Ruler.new(self)
	await process_frame
	# the proof: the ruler reads a broken take worse
	var clean: Dictionary = await r.take(self, "st_in_s")
	var bad_name: String = r.broken("st_in_s", 2.5)
	var bad: Dictionary = await r.take(self, bad_name)
	print("PROOF clean ", JSON.stringify(_short(clean)))
	print("PROOF broken ", JSON.stringify(_short(bad)))
	if clean.get("missing", false) or clean.get("empty", false):
		_fail("st_in_s not measured")
	elif float(bad["slide_m"]) < float(clean["slide_m"]) + 0.05:
		_fail("broken take slide %.3f not worse than clean %.3f" % [bad["slide_m"], clean["slide_m"]])
	elif float(bad["travel_m"]) < float(clean["travel_m"]) * 1.8:
		_fail("broken take travel %.3f not ~2.5x clean %.3f" % [bad["travel_m"], clean["travel_m"]])
	var run: Dictionary = await r.chain(self, "fp_forward", 4)
	print("PROOF chain ", JSON.stringify(_short(run)))
	if (run.get("step_s", []) as Array).size() < 3:
		_fail("a 4-step W run counted %d step joins" % (run.get("step_s", []) as Array).size())
	if float(run.get("travel_fwd_side", [0, 0])[0]) < 0.3:
		_fail("4 steps in travelled %.3f m forward" % float(run.get("travel_fwd_side", [0, 0])[0]))
	if OS.get_cmdline_user_args().has("table"):
		await _table(r)
	print("WALKRULER failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _short(d: Dictionary) -> Dictionary:
	var o := {}
	for k in ["clip", "slide_m", "slide_p95_mps", "travel_m", "rise_m", "step_s", "first_move_s", "speed_mps"]:
		if d.has(k):
			o[k] = d[k]
	return o


## Where a standing foot skates: take-time windows (s, from the take's own 0 = recorded frame `first`) in which a foot
## within PLANT_M of its lowest point moves faster than the open U185 gate (0.287 m/s). "la"/"ra" = left (lead) / right (rear).
func _skate(rec: Array, first: int) -> Dictionary:
	var out := {}
	for key in ["la", "ra"]:
		var low := INF
		for f in rec:
			low = minf(low, (f[key] as Vector3).y)
		var spans: Array = []
		for i in range(1, rec.size()):
			var a: Vector3 = rec[i - 1][key]
			var b: Vector3 = rec[i][key]
			var fast := a.y - low < Ruler.PLANT_M and b.y - low < Ruler.PLANT_M and Vector2(b.x - a.x, b.z - a.z).length() / Ruler.DT > 0.287
			var t := snappedf((i - first) / 30.0, 0.01)
			if fast and not spans.is_empty() and absf(float(spans[-1][1]) - (t - 1.0 / 30.0)) < 0.02:
				spans[-1][1] = t
			elif fast:
				spans.append([t, t])
		out[key] = spans
	return out


func _movers(r) -> Array:
	var out: Array = []
	for a in (r.ring.boxers[0]["ap"] as AnimationPlayer).get_animation_list():
		var s := str(a).to_lower()
		if s.begins_with("st_") or s.contains("walk") or s.contains("step") or s.contains("pivot"):
			out.append(str(a))
	return out


func _table(r) -> void:
	var out := {"takes": {}, "chains": {}}
	for clip in ([] if OS.get_cmdline_user_args().has("notakes") else _movers(r)):
		if str(clip).ends_with("_broken"):
			continue
		var row: Dictionary = await r.take(self, str(clip))
		row["skate_windows"] = _skate(r.rec, 3)
		out["takes"][clip] = row
		print("TAKE ", clip, " ", JSON.stringify(row))
	var sets := {"current": Ruler.CURRENT}
	var want := _arg("set", "")
	if want != "":
		var parts := want.split(",")
		var s := {}
		for i in mini(parts.size(), 4):
			s[Ruler.DIRS[i]] = parts[i]
		sets["candidate"] = s
	for name in sets:
		r.use_set(sets[name])
		out["chains"][name] = {}
		for d in Ruler.DIRS:
			var row: Dictionary = await r.chain(self, d, 4)
			out["chains"][name][d] = row
			print("CHAIN ", name, " ", d, " ", JSON.stringify(row))
	var f := FileAccess.open(_arg("out", "res://docs/walk2/ruler.json"), FileAccess.WRITE)
	if f != null:
		f.store_string(JSON.stringify(out, "  "))
		f.close()
