extends SceneTree
## PRACTICE3 (S626): what every footwork take we own really does, read off the take alone (no layers, no mover): its length,
## how far and which way it carries him, how often each foot lifts, how much a planted ball slides under its own hip path.
## The walk is built from the takes that travel with their feet planted; nothing is keyed here.
##   Godot --headless --audio-driver Dummy --path . --script res://tools/foot_candidates.gd -- [name=res path ...] [every]
## forward = +z of the man (toward his opponent), left = +x. Metres, seconds.

const FreePlay := preload("res://scripts/freeplay/FreePlay.gd")
const FreeTakes := preload("res://scripts/freeplay/FreeTakes.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const DT := 1.0 / 60.0
const UP_M := 0.012
const DEFAULT := {
	"st_advancing": "res://assets/anim/baked/steps/st_advancing.res", "st_bounce": "res://assets/anim/baked/steps/st_bounce.res",
	"st_bounce_guard": "res://assets/anim/baked/steps/st_bounce_guard.res", "loc_advance": "res://assets/anim/baked/loc_advance.res",
	"loc_retreat": "res://assets/anim/baked/loc_retreat.res", "loc_strafe_left": "res://assets/anim/baked/loc_strafe_left.res",
	"loc_strafe_right": "res://assets/anim/baked/loc_strafe_right.res", "ow_walk": "res://assets/anim/baked/ow_walk.res",
	"ow_bounce_idle": "res://assets/anim/baked/ow_bounce_idle.res", "mc_footwork": "res://assets/anim/baked/ailive_trial/mc_Boxing_Footwork.res",
	"ac_footworkmove02": "E:/FightCamp/packs/actorcore/baked/animo_footworkmove02.res", "ac_boxingidle": "E:/FightCamp/packs/actorcore/baked/animo_BoxingIdle.res"}


func _initialize() -> void:
	await _run({})


func _run(takes: Dictionary) -> void:
	root.size = Vector2i(640, 360)
	var fp = FreePlay.open(root, {"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "room": "free"})
	for i in 20:
		await process_frame
	var bx: Dictionary = fp.ring.boxers[0]
	var ap: AnimationPlayer = bx["ap"]
	var skel: Skeleton3D = bx["skel"]
	fp.ring.set_process(false)
	var want := {}
	var every := false
	for a in OS.get_cmdline_user_args():
		if a == "every":
			every = true
		elif a.contains("="):
			want[a.get_slice("=", 0)] = a.get_slice("=", 1)
	if want.is_empty():
		want = DEFAULT if takes.is_empty() else takes
	for name in want:
		if not ap.has_animation(name) and not FreeTakes.add(bx, name, str(want[name])):
			print("TAKE %-20s not on this PC: %s" % [name, want[name]])
			continue
		_read(ap, skel, name, every)
	quit()


func _ball(skel: Skeleton3D, names: String) -> int:
	for n in names.split("|"):
		if skel.find_bone(n) >= 0:
			return skel.find_bone(n)
	return -1


func _read(ap: AnimationPlayer, skel: Skeleton3D, name: String, every: bool) -> void:
	var an := ap.get_animation(name)
	var path := RootPath.of(an)
	var ids := [_ball(skel, "LeftToes|ball_l"), _ball(skel, "RightToes|ball_r")]
	var hip := _ball(skel, "Hips|pelvis")
	var rows: Array = []
	ap.play(name)
	var t := 0.0
	while t <= an.length + 0.0001:
		ap.seek(minf(t, an.length), true)
		var o := RootPath.at(path, t)
		var r := {"t": t, "h": skel.get_bone_global_pose(hip).origin.y, "o": o, "b": []}
		for id in ids:
			var p := skel.get_bone_global_pose(id).origin
			r["b"].append(Vector3(p.x + o.x, p.y, p.z + o.y))
		rows.append(r)
		t += DT
	var low := [INF, INF]
	for r in rows:
		for k in 2:
			low[k] = minf(low[k], r["b"][k].y)
	var lifts := [0, 0]
	var slide := [0.0, 0.0]
	var down_s := [0.0, 0.0]
	for k in 2:
		var was := true
		for i in range(1, rows.size()):
			var dn: bool = rows[i]["b"][k].y - low[k] < UP_M
			if dn and was:
				var d: Vector3 = rows[i]["b"][k] - rows[i - 1]["b"][k]
				slide[k] += Vector2(d.x, d.z).length()
				down_s[k] += DT
			if was and not dn:
				lifts[k] += 1
			was = dn
	var e: Vector2 = rows[-1]["o"]
	var far := RootPath.reach(path).x
	var hs: Array = rows.map(func(x): return x["h"])
	print("TAKE %-20s %.2fs  travel fwd %+.2f left %+.2f (most %.2f) = %.2f m/s | lifts L%d R%d | planted slide L %.2f R %.2f m/s | hips %.3f..%.3f | stance %.2f..%.2f" % [
		name, an.length, e.y, e.x, far, e.length() / maxf(0.01, an.length), lifts[0], lifts[1], slide[0] / maxf(0.01, down_s[0]), slide[1] / maxf(0.01, down_s[1]),
		hs.min(), hs.max(), rows.map(func(x): return _gap(x)).min(), rows.map(func(x): return _gap(x)).max()])
	if every:
		var line := ""
		for i in range(0, rows.size(), 6):
			var r: Dictionary = rows[i]
			line += "\n   %.2f  o(%+.2f fwd %+.2f left)  L %.3f%s R %.3f%s" % [r["t"], r["o"].y, r["o"].x, r["b"][0].y - low[0], "_" if r["b"][0].y - low[0] < UP_M else "^", r["b"][1].y - low[1], "_" if r["b"][1].y - low[1] < UP_M else "^"]
		print(line)


func _gap(r: Dictionary) -> float:
	var d: Vector3 = r["b"][0] - r["b"][1]
	return Vector2(d.x, d.z).length()
