extends SceneTree
## WALK2B: frame by frame, where the feet go on our boxer as FREE PLAY draws him (tools/walk_ruler.gd's recorder):
## one take from a settled guard, or the key held for n steps. Prints one PROBE line a frame (clip, take time, lead and
## rear ankle x / y / z in cm, their floor speed in m/s, hips).
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk2b_probe.gd -- <clip> [chain=fp_forward] [set=a,b,c,d]

const Ruler := preload("res://tools/walk_ruler.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")


func _initialize() -> void:
	await process_frame
	var a := OS.get_cmdline_user_args()
	var r = Ruler.new(self)
	var chain := ""
	for x in a:
		if str(x).begins_with("chain="): chain = str(x).substr(6)
		if str(x).begins_with("set="):
			var p := str(x).substr(4).split(",")
			var s := {}
			for i in mini(p.size(), 4): s[Ruler.DIRS[i]] = p[i]
			r.use_set(s)
	await process_frame
	if a.has("raw"):
		await _raw(r, str(a[0]))
		quit(0)
		return
	if chain != "":
		await r.chain(self, chain, 4)
	else:
		await r.take(self, str(a[0]))
	var prev = null
	for f in r.rec:
		var sp := ""
		for k in ["la", "ra"]:
			var v := 0.0 if prev == null else Vector2(f[k].x - prev[k].x, f[k].z - prev[k].z).length() * 30.0
			sp += " %s %5.1f %5.1f %5.1f v%.2f" % [k, f[k].x * 100, f[k].y * 100, f[k].z * 100, v]
		print("PROBE %-10s t%.3f%s hips %5.1f %5.1f %5.1f %s" % [f["clip"], f["t"], sp, f["hips"].x * 100, f["hips"].y * 100, f["hips"].z * 100, "START" if f["start"] else ""])
		prev = f
	quit(0)


## The take alone: every modifier off, seeked frame by frame, its kept root path added back (no player, no layers).
func _raw(r, clip: String) -> void:
	var skel: Skeleton3D = r.skel
	var ap: AnimationPlayer = r.ring.boxers[0]["ap"]
	r.ring.set_process(false)
	r.ring.set_physics_process(false)
	for c in skel.get_children():
		if c is SkeletonModifier3D: (c as SkeletonModifier3D).active = false
	var anim := ap.get_animation(clip)
	var path: PackedVector3Array = RootPath.of(anim)
	ap.play(clip)
	for f in int(round(anim.length * 30.0)) + 1:
		ap.seek(f / 30.0, true)
		var d := RootPath.at(path, f / 30.0)
		var s := ""
		for k in ["la", "ra", "hips"]:
			var p: Vector3 = skel.get_bone_global_pose(r.ids[k]).origin + Vector3(d.x, 0, d.y)
			s += " %s %5.1f %5.1f %5.1f" % [k, p.x * 100, p.y * 100, p.z * 100]
		print("RAW f%02d%s" % [f, s])
