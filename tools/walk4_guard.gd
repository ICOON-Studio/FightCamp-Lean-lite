extends SceneTree
## WALK4 (S599): tools/walk3_guard.gd on a set given as set=in,out,l,r (default: the shipped FreeKeys set; the bounce is FreeKeys.WAIT).
## WALK3 (S599): THE GUARD HELD while he walks and bounces as FREE PLAY plays him (tools/walk_ruler.gd records the drawn
## pose): every frame of a 4-step walk each way (st_in_c / st_out_c / st_l_c / st_r_c) and 3 s of the bounce (st_wait_c),
## the lead glove's middle (FreeBoxer.glove, the glove node) against the Head bone (the joint under the skull; the body has
## no jaw bone, so the chin itself is not measured) and against the same gap in the guard itself (st_wait frame 0, the
## pose every step starts and ends in). Prints GUARD <run> frames=<n> glove_over_head_min=<m> max=<m> drop_from_guard=<m>
## and WALK3_GUARD failures=N (a run whose glove drops more than DROP_M under the guard's own gap is a failure).
##   <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tools/walk4_guard.gd [-- set=a,b,c,d]

const Ruler := preload("res://tools/walk_ruler.gd")
const FreeKeys := preload("res://scripts/freeplay/FreeKeys.gd")
var SET := {}
const DROP_M := 0.02

var failures := 0
var guard_gap := 0.0
var ruler
var gaps: Array = []
var heads: Array = []   # the head's height every frame (the bounce must be seen: its bob, m)
var _frame := -1


func _initialize() -> void:
	await process_frame
	for a in FreeKeys.MOVES: SET[a] = str(FreeKeys.MOVES[a][0])
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("set="):
			var p := str(a).substr(4).split(",")
			for i in mini(p.size(), 4): SET[SET.keys()[i]] = p[i]
	ruler = Ruler.new(self)
	ruler.use_set(SET)
	print("GUARD set ", JSON.stringify(SET))
	ruler.skel.skeleton_updated.connect(_drawn)
	await ruler._settle(self)   # the guard itself: st_wait_c at its frame 0
	var ap: AnimationPlayer = ruler.ring.boxers[0]["ap"]
	ap.seek(0.0, true)
	gaps = []
	await process_frame
	await process_frame
	ruler.recording = false
	guard_gap = gaps[0] if not gaps.is_empty() else 0.0
	print("GUARD frame0 clip=%s glove_over_head=%.3f" % [str(ap.current_animation), guard_gap])
	for dir in SET:
		gaps = []
		await ruler.chain(self, dir, 4)
		_report(dir)
	gaps = []
	await ruler._settle(self)
	heads = []
	for i in 90: await process_frame
	ruler.recording = false
	_report("bounce")
	print("WALK4_GUARD failures=%d" % failures)
	quit(1 if failures > 0 else 0)


func _drawn() -> void:
	if not ruler.recording or Engine.get_process_frames() == _frame: return
	_frame = Engine.get_process_frames()
	var x: Transform3D = ruler.skel.global_transform
	var g: Vector3 = ruler.boxer.glove("LeftHand")
	var c: Vector3 = x * ruler.skel.get_bone_global_pose(ruler.ids["head"]).origin
	gaps.append(g.y - c.y)
	heads.append(c.y)


func _report(run: String) -> void:
	var lo := INF
	var hi := -INF
	for g in gaps:
		lo = minf(lo, g)
		hi = maxf(hi, g)
	var hl := INF
	var hh := -INF
	for h in heads:
		hl = minf(hl, h)
		hh = maxf(hh, h)
	print("GUARD %s frames=%d glove_over_head_min=%.3f max=%.3f drop_from_guard=%.3f head_bob=%.3f" % [run, gaps.size(), lo, hi, guard_gap - lo, hh - hl if hh > hl else 0.0])
	heads = []
	if gaps.size() < 20 or guard_gap - lo > DROP_M:
		failures += 1
		print("FAIL %s: the lead glove drops %.3f m under the guard (gate %.2f) or too few frames" % [run, guard_gap - lo, DROP_M])
