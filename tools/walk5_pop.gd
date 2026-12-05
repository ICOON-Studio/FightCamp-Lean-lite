extends SceneTree
## WALK5 step 1 (S599, ops/research/TASK_WALK5.md): WHERE THE POP AT THE START OF A STEP OUT COMES FROM. "Stop, then a step out"
## in FREE PLAY's own chaining (tools/walk_ruler.gd's SetBoxer = FreeBoxer's _next / tick): 2 steps in, the key let go, 0.6 s
## of the bounce (walk_film's in_stop_out plan), then 2 steps out. The drawn pose (skeleton_updated, after every kept layer)
## of the hips, the chest (UpperChest) and the head: world position and yaw, every frame from 3 frames before the step out
## starts. Four runs: as the game plays it; JoinSmoother off; FloorStand off; both off. A run with a layer off is a TOOL
## SWITCH for this measurement only (the modifier's active flag on this tool's own boxer; no game setting changes). The
## control arm: the same take alone (no game: every modifier off, the take seeked frame by frame, its root path placed).
## Prints POPF <mode> <i> tf=<take frame> clip=<c> hips/chest/head (x,y,z) m, chest_yaw deg, d_chest_mm (per frame), d_yaw
## deg, acc_mm (chest, second difference) and POP <mode> max_d_chest_mm / max_d_yaw / max_acc_mm over take frames 0..8.
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk5_pop.gd [-- set=in,out,l,r]
const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const MODES := {"game": [], "nojs": ["JoinSmoother"], "nofs": ["FloorStand"], "none": ["JoinSmoother", "FloorStand"]}

var r
var rec: Array = []
var on := false
var ids := {}
var _pf := -1


func _initialize() -> void:
	await process_frame
	var s := {}
	for a in FreeKeys.MOVES: s[a] = str(FreeKeys.MOVES[a][0])
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var p := str(a).substr(4).split(",")
			for i in mini(p.size(), 4): s[Ruler.DIRS[i]] = p[i]
	r = Ruler.new(self)
	r.use_set(s)
	for k in ["Hips|pelvis", "UpperChest|spine_05", "Head|head"]:
		for n in k.split("|"):
			if r.skel.find_bone(n) >= 0 and not ids.has(k.get_slice("|", 0)): ids[k.get_slice("|", 0)] = r.skel.find_bone(n)
	print("POP bones ", JSON.stringify(ids))
	r.skel.skeleton_updated.connect(_drawn)
	print("POP set ", JSON.stringify(s), " wait ", FreeKeys.WAIT)
	var summary := {}
	for m in MODES:
		for c in r.skel.get_children():
			if c is SkeletonModifier3D and str(c.name) in ["JoinSmoother", "FloorStand"]:
				(c as SkeletonModifier3D).active = not (MODES[m] as Array).has(str(c.name))
		summary[m] = await _run(m)
	for c in r.skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	summary["take"] = await _alone(str(s["fp_back"]))
	for m in summary: print("POP %s %s" % [m, JSON.stringify(summary[m])])
	quit(0)


func _drawn() -> void:
	if not on or Engine.get_process_frames() == _pf: return
	_pf = Engine.get_process_frames()
	rec.append(_pose(str(r.boxer.take.get("clip", "")), str(r.boxer.take.get("kind", "")), (r.ring.boxers[0]["ap"] as AnimationPlayer).current_animation_position))


func _pose(clip: String, kind: String, t: float) -> Dictionary:
	var x: Transform3D = r.skel.global_transform
	var f := {"clip": clip, "kind": kind, "tf": t * 30.0}
	for k in ids:
		var g: Transform3D = x * r.skel.get_bone_global_pose(ids[k])
		f[k] = g.origin
		var z := g.basis.z
		f[k + "_yaw"] = rad_to_deg(atan2(z.x, z.z))
	return f


func _hold(key: String, n: int) -> void:
	r.boxer.hold(key, true)
	var started := 0
	var mine = r.boxer.take
	var g := 0
	while started < n and g < 600:
		await process_frame
		g += 1
		if not is_same(r.boxer.take, mine):
			mine = r.boxer.take
			started += 1 if str(mine.get("kind", "")) == "step" else 0
	r.boxer.hold(key, false)
	while str(r.boxer.take.get("kind", "")) == "step" and g < 900:
		await process_frame
		g += 1


func _run(mode: String) -> Dictionary:
	await r._settle(self)
	r.recording = false
	r.place(Vector3(0.0, 0.0, -0.2))
	r.boxer.wait()
	for i in 12: await process_frame
	await _hold("fp_forward", 2)
	for i in 18: await process_frame
	rec = []
	on = true
	await _hold("fp_back", 2)
	on = false
	var first := -1
	for i in rec.size():
		if str(rec[i]["kind"]) == "step":
			first = i
			break
	return _report(mode, rec, maxi(first - 3, 0), first)


func _alone(clip: String) -> Dictionary:
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	r.boxer.take = {}
	r.boxer.held = {}
	ap.play(clip)
	ap.pause()
	var path := RootPath.of(ap.get_animation(clip))
	var n := int(round(ap.get_animation(clip).length * 30.0)) + 1
	var out: Array = []
	for f in n:
		ap.seek(f / 30.0, true)
		RootPath.place(r.node, r.skel, path, Vector3(0.0, 0.0, -0.2), 0.0, f / 30.0)
		await process_frame
		out.append(_pose(clip, "step", f / 30.0))
	return _report("take", out, 0, 0)


func _report(mode: String, a: Array, from: int, first: int) -> Dictionary:
	var md := 0.0
	var my := 0.0
	var ma := 0.0
	var mh := 0.0
	var at := {}
	for i in range(from, a.size()):
		var f: Dictionary = a[i]
		var d := 0.0
		var dy := 0.0
		var acc := 0.0
		var dh := 0.0
		if i > 0:
			d = (f["UpperChest"] - a[i - 1]["UpperChest"]).length() * 1000.0
			dh = (f["Hips"] - a[i - 1]["Hips"]).length() * 1000.0
			dy = absf(angle_difference(deg_to_rad(a[i - 1]["UpperChest_yaw"]), deg_to_rad(f["UpperChest_yaw"])))
			dy = rad_to_deg(dy)
		if i > 1:
			acc = (f["UpperChest"] - 2.0 * a[i - 1]["UpperChest"] + a[i - 2]["UpperChest"]).length() * 1000.0
		print("POPF %s %d tf=%.1f clip=%s hips=(%.3f,%.3f,%.3f) chest=(%.3f,%.3f,%.3f) head=(%.3f,%.3f,%.3f) chest_yaw=%.2f hips_yaw=%.2f d_chest_mm=%.1f d_hips_mm=%.1f d_yaw=%.2f acc_mm=%.1f dx_chest_mm=%.1f" % [
			mode, i - first, f["tf"], f["clip"], f["Hips"].x, f["Hips"].y, f["Hips"].z, f["UpperChest"].x, f["UpperChest"].y,
			f["UpperChest"].z, f["Head"].x, f["Head"].y, f["Head"].z, f["UpperChest_yaw"], f["Hips_yaw"], d, dh, dy, acc, (f["UpperChest"].x - a[maxi(i - 1, 0)]["UpperChest"].x) * 1000.0])
		if i >= first and i <= first + 8 and str(f["kind"]) == "step":
			if acc > ma: at = {"i": i - first, "tf": snappedf(f["tf"], 0.1)}
			md = maxf(md, d)
			mh = maxf(mh, dh)
			my = maxf(my, dy)
			ma = maxf(ma, acc)
	return {"max_d_chest_mm": snappedf(md, 0.1), "max_d_hips_mm": snappedf(mh, 0.1), "max_d_yaw": snappedf(my, 0.01), "max_acc_mm": snappedf(ma, 0.1), "worst_acc_at": at}
