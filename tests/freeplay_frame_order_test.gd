extends SceneTree
## WALK3 (S599, ops/research/TASK_WALK3.md item 2): FREE PLAY places the body from the pose of the SAME frame it draws.
## Over a 4-step walk each way (the key held, FREE PLAY's chaining, the WALK2B takes st_in_c / st_out_c / st_l_c / st_r_c),
## read inside skel.skeleton_updated (the pose as DRAWN):
##   LAG  - where the body stands v where the drawn frame's own root path puts it (home + RootPath.at(t) - at(from_s), t =
##          the AnimationPlayer's position of that drawn frame); p95 metres. Placed from the frame before (the order on main),
##          it is the hips' travel in one frame (~1 cm); placed from the same frame it is 0.
##   SLIDE - the standing foot's world speed inside the steps (tools/walk_split.gd "steps", p95 m/s): gate 0.287 (WALK2).
## Prints ORDER <dir> lag_p95=<m> lag_max=<m> slide_steps_p95=<m/s> and FRAMEORDER failures=N, quits 1 on a failure.
##   python ops/Tools/godot_slot.py run --who WALK3 -- <godot> --headless --audio-driver Dummy --fixed-fps 30 --path . --script res://tests/freeplay_frame_order_test.gd
## FIXED_FPS 30 (tools/run_tests.sh reads this)
## (--fixed-fps 30: the ruler pairs frames 1/30 s apart; a free-running clock would read no slide at all)

const Ruler := preload("res://tools/walk_ruler.gd")
const RootPath := preload("res://scripts/fight3d/v2/RootPath.gd")
const SET := {"fp_forward": "st_in_c", "fp_back": "st_out_c", "fp_left": "st_l_c", "fp_right": "st_r_c"}
const LAG_GATE_M := 0.003
const SLIDE_GATE := 0.287

var failures := 0
var ruler
var lags: Array = []
var _frame := -1


func _fail(msg: String) -> void:
	failures += 1
	print("FAIL ", msg)


func _initialize() -> void:
	await process_frame   # the root in the tree before the ring is built (else !is_inside_tree on its first transforms)
	ruler = Ruler.new(self)
	ruler.use_set(SET)
	ruler.boxer.walks = false     # S626: the single step takes (a punch's step in still plays them); the walk: tests/practice3_walk_test.gd
	ruler.boxer.anchored = false  # the order alone: since S604 the planted ball moves the body off the root path on purpose
	ruler.skel.skeleton_updated.connect(_drawn)
	print("ORDER ring process_priority=%d" % ruler.ring.process_priority)
	for dir in SET:
		if not ruler.boxer.has(str(SET[dir])):
			_fail("take missing " + str(SET[dir]))
			continue
		lags = []
		var r: Dictionary = await ruler.chain(self, dir, 4)
		var s: Array = r.get("slide_steps", [0.0, 0.0])
		var lp := Ruler._p(lags, 0.95)
		var lm := Ruler._p(lags, 1.0)
		print("ORDER %s lag_p95=%.4f lag_max=%.4f frames=%d slide_steps_p95=%.3f travel=%s" % [dir, lp, lm, lags.size(), float(s[1]), str(r.get("travel_fwd_side", []))])
		if lags.size() < 50 or lags.size() > 100: _fail("%s: %d step frames read for 4 steps (run with --fixed-fps 30)" % [dir, lags.size()])
		if lp > LAG_GATE_M: _fail("%s: the body stands %.4f m off the drawn frame's root path (gate %.3f)" % [dir, lp, LAG_GATE_M])
		if float(s[1]) > SLIDE_GATE: _fail("%s: standing foot slides %.3f m/s inside the steps (gate %.3f)" % [dir, float(s[1]), SLIDE_GATE])
	print("FRAMEORDER failures=%d" % failures)
	quit(1 if failures > 0 else 0)


## Each drawn frame of a step: the body against the root path at the drawn frame's own clip time.
func _drawn() -> void:
	if not ruler.recording or Engine.get_process_frames() == _frame: return
	_frame = Engine.get_process_frames()
	var b = ruler.boxer
	if str(b.take.get("kind", "")) != "step": return
	var path: PackedVector3Array = b.take.get("path", PackedVector3Array())
	if path.is_empty(): return
	var ap: AnimationPlayer = ruler.ring.boxers[0]["ap"]
	var d := RootPath.at(path, ap.current_animation_position) - RootPath.at(path, float(b.take.get("from_s", 0.0)))
	var want: Vector3 = b.home + RootPath.world(ruler.skel.global_transform.basis, d)
	var at: Vector3 = ruler.node.global_position
	lags.append(Vector2(at.x - want.x, at.z - want.z).length())
