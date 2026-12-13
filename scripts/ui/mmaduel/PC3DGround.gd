extends Node
## GROUND3D1 (S611, FIGHT3D scope phase 4): the fight on the ground in 3D - the two men of PC3D's stage (their MMA kit, in the
## cage) driven by GrappleMap through GrapplePlayer + GrapplePose, as the Grappling theatre plays it (the "pure arm" the owner
## called good: no push-out, no IK). Each ground beat (MDBeatList: takedown / ground / standup, MDGround's sequence ids) is laid
## on the pose on screen (GrappleGraph's yaw fit; the men labelled so the duel's top man is the data's top man), the position
## it lands in appended and held, played to fit the beat's time. A card with no clean sequence shows the position held (its
## gap listed, never faked). Back on the feet the men go back to the standing player (the ground's last frame is a stand-up).
## The 3D decides nothing: every beat is a settled line. The lens: three mock-ups for his pick (A high top-down - his S601
## ask, B low side-on, C three-quarter high); A until he picks (cam_mode).
##   setup(pc3d) / fire(beat, snap) -> contact time / sync(snap) / place_cam(delta) / active

const DB := preload("res://scripts/grapple/GrappleMapDB.gd")
const Graph := preload("res://scripts/grapple/GrappleGraph.gd")
const Pose := preload("res://scripts/grapple/GrapplePose.gd")
const Player := preload("res://scripts/grapple/GrapplePlayer.gd")
const Timing := preload("res://scripts/grapple/GrappleTiming.gd")
const Browser := preload("res://scripts/grapple/GrappleBrowser.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const RopeFade := preload("res://scripts/fight3d/RopeFade.gd")
const Ladder := preload("res://scripts/ui/mmaduel/PCGroundLadder.gd")
const Cage := preload("res://scripts/ui/mmaduel/PC3DCage.gd")
const Join := preload("res://scripts/ui/mmaduel/PC3DJoin.gd")
const FENCE_KEEP_M := 0.2   # CAGEWALK1: a takedown from the fence keeps every joint of its sequence this far in from the wire
const LATER_KEEP_M := 0.3   # FENCE2: a later beat's DATA keeps this much room (the drawn layers - place, floors, limbs - carry a hand up to ~0.22 m off the data: md_fence2_test)
static var replace_off := false   # FENCE2 control arm (tests/md_fence2_test.gd): later ground beats NOT re-checked against the wire (main before FENCE2)

static var cam_mode := "B"   # his pick (Q-S294-459, 10 Dec: "B low side-on"); SETTINGS > Ground camera changes it (his C598: "add option to select camera")
const CAMS := {
	"A": {"fov": 40.0, "up": 2.75, "back": 0.55, "look_y": 0.2},      # high top-down on the mat (S601 "top-down camera on the mat")
	"B": {"fov": 34.0, "up": 1.0, "back": 3.1, "look_y": 0.6},       # low side-on, like the standing lens (S612: back and up a little - a man sitting in the mount had his head out of the band)
	"C": {"fov": 34.0, "up": 2.3, "back": 2.2, "look_y": 0.25},       # three-quarter high
}
const YAW_C_DEG := 35.0
static var fade_span: bool = not OS.get_cmdline_user_args().has("gfade0")   # CAGEWALK1: the fence fade gets the men end to end (false = S612's two points toward the lens: the stills' "before")
const EASE_S := 0.35
const SPEED_MIN := 0.55
const SPEED_MAX := 2.2

var pc = null                 # PC3D
var player: Node = null
var fingers: Array = []       # GrappleGrip on each man: on while the ground has them
var poses: Array = []         # GrapplePose on stage men 0 / 1 (the duel's fighters)
var db: Array = []
var active := false           # GrappleMap drives the men now
var pos := "STANDING"         # the duel position shown (the last beat's end)
var top := 0                  # the duel's top man (stage index)
var shown: Array = []         # the last keyframe laid (raw space, [man0, man1] = stage men)
var _off: Array = []          # [modifier, was active]
var _release := false         # back on the feet when the stand-up is played
var ladder: Control = null    # the top man's road (PCGroundLadder), shown on the ground
var played: Array = []        # every ground beat with what it played (stills, the clip test): {card, from, to, ids, held}


func setup(pc3d) -> void:
	pc = pc3d
	name = "Ground3D"


## PC3D's ground: this node and the ladder strip over the band
static func make(pc3d, host) -> Node:
	var g := new()
	g.setup(pc3d)
	pc3d.add_child(g)
	g.ladder = Ladder.new()
	pc3d.add_child(g.ladder)
	g.ladder.setup(host)
	return g


func _ensure() -> bool:
	if pc == null or pc.stage == null:
		return false
	if not poses.is_empty():
		return true
	if db.is_empty():
		db = DB.load_db()
	var legs: Array = []
	for i in 2:
		var skel: Skeleton3D = pc.stage.boxers[i]["skel"]
		var gp: Node = Pose.attach(skel)
		if gp == null:
			return false
		gp.set("ik", false)
		poses.append(gp)
		Join.under(pc.stage, i, gp)
		var sw := skel.global_transform
		legs.append((sw * skel.get_bone_global_rest(skel.find_bone("LeftUpperLeg")).origin).distance_to(
			sw * skel.get_bone_global_rest(skel.find_bone("LeftFoot")).origin))
	for i in 2:   # the bones as drawn (a read from outside gets the pose before the modifiers: GDSCRIPT_TRAPS S307)
		var sk: Skeleton3D = pc.stage.boxers[i]["skel"]
		sk.skeleton_updated.connect(_drawn.bind(i, sk))
	fingers = Join.fingers(poses)
	player = Player.new()
	player.name = "GrapplePlayer"
	player.set("contact", false)
	player.set("seat", true)   # FLOATFIX1: each man on the canvas by his own skin
	add_child(player)
	player.men = poses
	player.scale = Player.pair_scale(legs)
	return true


## one ground beat: the sequence (or the held position) from the pose on screen; the time its strike lands (ground strikes)
func fire(b: Dictionary, s: Dictionary = {}) -> float:
	if not _ensure():
		return pc.t
	if s.is_empty():
		s = _after(int(b.get("line", -1)))
	var to := str(b.get("to", pos))
	var from := str(b.get("from", pos))
	var g: Variant = s.get("ground") if not s.is_empty() else null
	var new_top: int = int(g.top) if g != null else (top if MDGround.POS.has(from) else int(b.k))
	var ids: Array = b.get("ids", [])
	var on_ground: bool = MDGround.POS.has(from)
	# the chain: each sequence laid on the last one's end (the theatre's join), then the men labelled ONCE - on the ground by
	# who is on top at its first frame (the position it starts from), from the feet by who is on top at its last
	var chain: Array = []
	for id in ids:
		var src: Array = MDGround.frames_of(db, int(id))
		if src.is_empty():
			continue
		if chain.is_empty():
			chain = Graph.steady(src)
		else:
			var placed: Array = Graph.placed(src, Graph.align(chain.back(), src[0]))
			placed.remove_at(0)
			chain.append_array(placed)
	if not chain.is_empty():
		var back_ref: bool = (from if on_ground else to) == "BACK_CONTROL"
		var want: int = top if on_ground else new_top
		if MDGround.top_of(chain[0] if on_ground else chain.back(), back_ref) != want:
			chain = chain.map(func(f): return Graph.relabel(f, true, false))
	if bool(b.get("tight", false)) and active and chain.size() > 3:
		chain = chain.slice(-3)   # HOLDS1: he has it already: he gives a little and pulls it tighter
	var frames: Array = _onto(chain, shown if active else [])
	var hold_pos := to if MDGround.POS.has(to) else ""
	var fin := bool(b.get("fin", false))
	if bool(b.get("sub", false)) or str(b.card) in ["armbar", "triangle_choke", "rear_naked_choke"]:
		hold_pos = "" if fin or bool(b.get("stay", false)) else from   # a tap holds the lock, and so does a Lock that is on (HOLDS1); an escaped sub goes back to its position
	if hold_pos != "":
		var hf: Array = MDGround.frames_of(db, int(MDGround.POS[hold_pos].id))
		if not hf.is_empty():
			var h0: Array = hf[0]
			if MDGround.top_of(h0, hold_pos == "BACK_CONTROL") != new_top:
				h0 = Graph.relabel(h0, true, false)
			var ref: Array = frames.back() if not frames.is_empty() else (shown if active else [])
			frames.append(_onto([h0], ref)[0])
	if frames.is_empty():
		return pc.t
	if frames.size() == 1 and active:   # a hold: the pose on screen (the player's first key) curves into the position
		frames = [frames[0], frames[0]]
	var dur: float = maxf(0.3, float(b.get("dur", _dur(b))))
	# S616 (his C608 on takedown_fence.png: "they are flying ?"): a fall from the feet played the data's even spacing stretched to
	# the beat's 3 s - the thrown man hung in the air ~1.5 s and glided the last 0.17 m onto the mat. It now lands as the
	# Grappling theatre's falls do (GrappleBrowser.move_times: LANDS_S, accelerating into the mat) at real speed; the hold waits.
	var falls: bool = not on_ground and MDGround.POS.has(to) and frames.size() > 1
	var times: PackedFloat32Array = Timing.key_times_shape(frames, Browser.LANDS_S, Browser.LANDS_RELIEF) if falls else PackedFloat32Array()
	_enter(b)
	if not (player.seq.is_empty() or shown.is_empty()) and not replace_off:
		_keep_in(frames)   # FENCE2 part 1: a later ground beat near the fence, re-placed at its cut (never during a hold)
	if player.seq.is_empty() or shown.is_empty():
		player.play({"frames": frames}, poses, player.scale, _inside(frames, _at()), times)
		Join.take(pc.stage, poses)
	else:
		player.blend_frames(frames, times)
	var L: float = float(player.length_s())
	player.speed = 1.0 if falls else (clampf(L / dur, SPEED_MIN, SPEED_MAX) if L > 0.0 else 1.0)
	shown = frames.back()
	pos = to if MDGround.POS.has(to) else pos
	top = new_top
	_release = not MDGround.POS.has(to) and str(b.kind) == "standup"
	played.append({"card": str(b.get("card", "")), "from": from, "to": to, "ids": ids, "held": ids.is_empty(), "t": pc.t, "len": L / player.speed})
	return pc.t + minf(0.4, dur * 0.5)


## the screen's state once the card's lines are read (the next card / turn line): who is on top after it
func _after(line: int) -> Dictionary:
	var snaps = pc.u.get("snaps") if pc.u != null and pc.u is Object else null
	var st = pc.u.get("st") if snaps != null else null
	if snaps == null or st == null or line < 0:
		return {}
	var L: Array = st.log
	var j := line + 1
	while j < mini(L.size(), (snaps as Array).size()) and not (str(L[j].get("t", "")) in ["SLOT", "COMMIT", "END", "START", "ROUND_END", "OVER"]):
		j += 1
	return snaps[mini(j - 1, (snaps as Array).size() - 1)] if not (snaps as Array).is_empty() else {}


func _dur(b: Dictionary) -> float:
	match str(b.kind):
		"takedown":
			return 3.0
		"standup":
			return 2.4
	return 2.6 if not (b.get("ids", []) as Array).is_empty() else 0.9


## frames (the men already labelled) laid on the pose on screen: mirrored or not and turned / moved on the mat to fit `ref`
## (none = where they were recorded, about the mat's middle)
func _onto(frames: Array, ref: Array) -> Array:
	if frames.is_empty() or ref.is_empty():
		return frames
	var best := {"swap": false, "mirror": false, "xform": Transform3D.IDENTITY, "err": INF}
	for mirror in [false, true]:
		var fit: Dictionary = Graph._yaw_fit(Graph.relabel(frames[0], false, mirror), ref)
		if float(fit.err) < float(best.err):
			best = {"swap": false, "mirror": mirror, "xform": fit.xform, "err": fit.err}
	var out: Array = []
	for f in frames:
		out.append(Graph.lay(f, best))
	return out


static func _top_of(frame: Array) -> int:
	return MDGround.top_of(frame)


## where the data's mat lands: the middle between the two men on the canvas, the stage's own floor
func _at() -> Transform3D:
	var a: Vector3 = (pc.stage.boxers[0]["node"] as Node3D).global_position
	var c: Vector3 = (pc.stage.boxers[1]["node"] as Node3D).global_position
	var mid := (a + c) * 0.5
	return Transform3D(Basis.IDENTITY, Vector3(mid.x, a.y, mid.z))


## CAGEWALK1 (task item 5: a takedown from the fence lands where they stand): the data's mat is laid at the pair's middle with
## the data's own facing (_at: no turn), so a throw near the fence laid the men across the wire (docs/cagewalk1 first try:
## legs over the cage's edge). The mat is turned about the pair's middle to the yaw that keeps every joint of the sequence
## FENCE_KEEP_M in from the fence (the nearest yaw to the data's own when several fit); only when none fits is it slid in by
## what is missing. Only the first lay-down from the feet (later beats are laid on the pose on screen).
func _inside(frames: Array, at0: Transform3D) -> Transform3D:
	if str(pc.stage.get("arena")) != "cage" or frames.is_empty():
		return at0
	var f0: Array = (Graph.steady(frames) as Array)[0]   # the centre GrapplePlayer.play takes (its first frame's cores)
	var cc: Vector3 = ((f0[0] as PackedVector3Array)[DB.joint("Core")] + (f0[1] as PackedVector3Array)[DB.joint("Core")]) * 0.5
	var c := Vector3(cc.x, 0.0, cc.z)
	var best := {"room": -INF, "yaw": 0.0}
	for k in 12:
		var yaw: float = (k + 1) / 2 * (PI / 6.0) * (1.0 if k % 2 == 1 else -1.0)   # 0, +30, -30, +60 ... degrees
		var r := _worst(frames, Transform3D(Basis(Vector3.UP, yaw), at0.origin), c)
		if float(r[0]) >= FENCE_KEEP_M:
			return Transform3D(Basis(Vector3.UP, yaw), at0.origin)   # this yaw fits (the nearest to the data's own)
		if float(r[0]) > float(best.room):
			best = {"room": float(r[0]), "yaw": yaw}
	var at := Transform3D(Basis(Vector3.UP, float(best.yaw)), at0.origin)
	for it in 4:
		var w := _worst(frames, at, c)
		if float(w[0]) >= FENCE_KEEP_M:
			break
		var flat := Vector3((w[1] as Vector3).x, 0.0, (w[1] as Vector3).z)
		if flat.length() < 0.01:
			break
		at.origin -= flat.normalized() * (FENCE_KEEP_M - float(w[0]) + 0.01)
	return at


## FENCE2 part 1 (CAGEWALK1's "a later ground move near the fence is not re-checked"): at each ground beat after the first lay-down,
## the beat's frames (laid on the pose on screen) are read against the wire as the player will draw them; if a joint would come
## within FENCE_KEEP_M of it, the mat is turned about the pair's middle to the nearest yaw that keeps them in, slid in only by what
## is missing - the same rule as _inside - choosing the smallest change (turn at ~1 m of body + slide). The change is made at the
## beat's cut: blend_frames carries the men from the pose on screen into the re-placed move, so a held position never slides.
func _keep_in(frames: Array) -> void:
	if str(pc.stage.get("arena")) != "cage" or frames.is_empty():
		return
	var c: Vector3 = player.get("_centre")
	var at0: Transform3D = player.at
	if float(_worst(frames, at0, c)[0]) >= LATER_KEEP_M:
		return
	var core := DB.joint("Core")
	var f0: Array = frames[0]
	var mid_raw: Vector3 = ((f0[0] as PackedVector3Array)[core] + (f0[1] as PackedVector3Array)[core]) * 0.5
	var piv: Vector3 = at0 * ((mid_raw - c) * player.scale)
	piv.y = 0.0
	var best := {"cost": INF, "at": at0, "room": -INF}
	var reach := 0.3   # how far the men lie from the pivot (a turn of the mat moves their far ends by yaw x this)
	for man in f0:
		for v in (man as PackedVector3Array):
			reach = maxf(reach, Vector3((at0 * ((v - c) * player.scale)) - piv).length())
	for k in 12:
		var yaw: float = (k + 1) / 2 * (PI / 6.0) * (1.0 if k % 2 == 1 else -1.0)   # 0, +30, -30, +60 ... degrees
		var at := Transform3D(Basis.IDENTITY, piv) * Transform3D(Basis(Vector3.UP, yaw), Vector3.ZERO) * Transform3D(Basis.IDENTITY, -piv) * at0
		var slid := 0.0
		var w := _worst(frames, at, c)
		for it in 8:
			if float(w[0]) >= LATER_KEEP_M:
				break
			var by := LATER_KEEP_M - float(w[0]) + 0.01
			at.origin += _inward(w[1] as Vector3) * by   # in along the fence side's own normal (the octagon's flat or its corner)
			slid += by
			w = _worst(frames, at, c)
		var cost := absf(yaw) * reach + slid   # what the men are moved by at the cut, in metres
		if float(w[0]) >= LATER_KEEP_M and cost < float(best.cost):
			best = {"cost": cost, "at": at, "room": float(w[0])}
		elif float(best.cost) == INF and float(w[0]) > float(best.room):
			best = {"cost": INF, "at": at, "room": float(w[0])}
	player.at = best.at
	replaced += 1
	var moved := 0.0
	for man in f0:
		for v in (man as PackedVector3Array):
			moved = maxf(moved, ((best.at as Transform3D) * ((v - c) * player.scale)).distance_to(at0 * ((v - c) * player.scale)))
	last_move = moved
	most_move = maxf(most_move, moved)


## FENCE2: the inward normal of the fence face nearest a flat point (Cage.fence_room's: the octagon's axis flats and its diagonal flats)
static func _inward(p: Vector3) -> Vector3:
	var ax := absf(p.x)
	var az := absf(p.z)
	var dg := (ax + az) * 0.70710678
	if dg >= ax and dg >= az:
		return Vector3(-signf(p.x), 0.0, -signf(p.z)).normalized()
	if ax >= az:
		return Vector3(-signf(p.x), 0.0, 0.0)
	return Vector3(0.0, 0.0, -signf(p.z))


var replaced := 0   # FENCE2: ground beats re-placed at their cut (the test, the stills)
var last_move := 0.0   # ... how far the last re-place moved a joint of the men (m; the blend carries them)
var most_move := 0.0


## the least room from the fence of any joint of the frames laid with `at` about the centre `c`: [metres, the joint]
func _worst(frames: Array, at: Transform3D, c: Vector3) -> Array:
	var lo := INF
	var at_p := Vector3.ZERO
	for f in frames:
		for man in f:
			for v in (man as PackedVector3Array):
				var w: Vector3 = at * ((v - c) * player.scale)
				var r := Cage.fence_room(w)
				if r < lo:
					lo = r
					at_p = w
	return [lo, at_p]


## GrappleMap takes the men: the standing layers (reach, clearance, weight ...) off while it drives them
func _enter(_b: Dictionary) -> void:
	if active:
		return
	active = true
	if pc.stage.camera != null:
		pc.stage.camera.remove_meta("pc3d_gcam")   # the lens cuts to the ground on the first frame
	for i in 2:
		var skel: Skeleton3D = pc.stage.boxers[i]["skel"]
		for c in skel.get_children():
			if c is SkeletonModifier3D and c != poses[i] and not str(c.name) in ["MetaHumanTwist", "JoinSmoother"]:
				_off.append([c, (c as SkeletonModifier3D).active])
				(c as SkeletonModifier3D).active = false
	for g in fingers:
		g.active = true
	if pc.stage.v2 != null and pc.stage.v2.has_method("hold_still"):
		pc.stage.v2.hold_still(true)


## back on the feet: the standing player has them again
func release() -> void:
	if not active:
		return
	active = false
	_release = false
	for g in fingers:
		g.active = false
	_shown = [{}, {}]
	for p in poses:
		(p as Node).set("joints", PackedVector3Array())
	for o in _off:
		if is_instance_valid(o[0]):
			(o[0] as SkeletonModifier3D).active = bool(o[1])
	_off.clear()
	if player != null:
		player.seq = {}
	shown = []
	pos = "STANDING"
	for i in 2:
		Join.back(pc.stage, i)
		pc.stage.guard(i)
	if pc.stage.camera != null:
		pc.stage.camera.remove_meta("pc3d_cam")
		pc.stage.camera.remove_meta("pc3d_look")


const SHOWN_BONES := ["Head", "Neck", "Chest", "Hips", "LeftLowerLeg", "RightLowerLeg", "LeftFoot", "RightFoot"]
var _shown: Array = [{}, {}]


func _drawn(i: int, sk: Skeleton3D) -> void:
	if not active:
		return
	var d: Dictionary = _shown[i]
	for n in SHOWN_BONES:
		var id := sk.find_bone(n)
		if id >= 0:
			d[n] = sk.global_transform * sk.get_bone_global_pose(id).origin


## a man's bone in the world as it is drawn (PC3D's click targets and hit points)
func bone(i: int, name_: String) -> Vector3:
	if active and (_shown[i] as Dictionary).has(name_):
		return _shown[i][name_]
	var skel: Skeleton3D = pc.stage.boxers[i]["skel"]
	var id := skel.find_bone(name_)
	if id < 0:
		return (pc.stage.boxers[i]["node"] as Node3D).global_position + Vector3.UP * 1.0
	return skel.global_transform * skel.get_bone_global_pose(id).origin


## the screen's state after a line: standing again (a stand-up played out, the bell, a stand-up by the referee)
func sync(s: Dictionary, settled: bool = true) -> void:
	if ladder != null:
		ladder.show_state(s, int(pc.u.human))
	var art = pc.u.get("art") if pc.u != null else null
	if art != null and art.get("ground") != null:
		art.ground.visible = not pc.on   # the 2D ground pictures stay the PICTURES view's
	# S617 (played through: a takedown put them down and the next line of the same card - its answer, its odds, still "standing" in the
	# rules - stood them up again, the fight going on on the ground with two men on their feet): while the cards play, only a stand-up
	# beat (_release) or a new round gets them up
	if active and s.get("ground") == null and (settled or _release) and (player == null or player.seq.is_empty() or player.done() or not _release):
		release()


func _process(_delta: float) -> void:
	if active and _release and player != null and player.done():
		release()


## the pair's middle and the bottom man's line (head to hips) on the canvas, from the joints on screen
func _pair() -> Dictionary:
	var j0: PackedVector3Array = poses[0].joints
	var j1: PackedVector3Array = poses[1].joints
	if j0.size() != DB.JOINTS.size() or j1.size() != DB.JOINTS.size():
		return {}
	var c := DB.joint("Core")
	var mid := (j0[c] + j1[c]) * 0.5
	var bot: PackedVector3Array = j1 if top == 0 else j0
	var ax := bot[DB.joint("Head")] - bot[c]
	ax.y = 0.0
	if ax.length() < 0.1:
		ax = j1[c] - j0[c]
		ax.y = 0.0
	return {"mid": mid, "ax": ax.normalized() if ax.length() > 0.01 else Vector3.RIGHT}


## the ground lens (cam_mode), eased like the standing one
func place_cam(delta: float, human: int = 0) -> bool:
	if not active:
		return false
	var cam = pc.stage.camera
	var P := _pair()
	if cam == null or P.is_empty():
		return true
	var spec: Dictionary = CAMS.get(cam_mode, CAMS.A)
	var mid: Vector3 = P.mid
	var ax: Vector3 = P.ax
	var side := Vector3.UP.cross(ax).normalized()
	var you: Vector3 = (poses[human].joints as PackedVector3Array)[DB.joint("Core")]
	if side.dot(Vector3(you.x - mid.x, 0.0, you.z - mid.z)) > 0.0:
		side = -side   # the lens on the side away from your man: him nearer the top of the band, you nearer the lens
	var dir := side
	if cam_mode == "C":
		var y := deg_to_rad(YAW_C_DEG)
		dir = (side * cos(y) + ax * sin(y)).normalized()
	# S617 (played through: a stand-up or a shot from the feet had both heads cut off): the taller they stand, the further back and up
	var tall := 0.0
	for gp in poses:
		tall = maxf(tall, (gp.joints as PackedVector3Array)[DB.joint("Head")].y)
	var k_up := smoothstep(0.85, 1.45, tall)
	var want := Vector3(mid.x, 0.0, mid.z) + dir * lerpf(float(spec.back), maxf(float(spec.back), 4.3), k_up) + Vector3.UP * lerpf(float(spec.up), maxf(float(spec.up), 1.3), k_up)
	var look := Vector3(mid.x, lerpf(float(spec.look_y), 0.95, k_up), mid.z)
	var k := 1.0 if delta <= 0.0 or not cam.has_meta("pc3d_gcam") else 1.0 - exp(-delta / lerpf(EASE_S, 0.12, k_up))
	var p: Vector3 = (cam.get_meta("pc3d_gcam", want) as Vector3).lerp(want, k)
	var lk: Vector3 = (cam.get_meta("pc3d_glook", look) as Vector3).lerp(look, k)
	cam.set_meta("pc3d_gcam", p)
	cam.set_meta("pc3d_glook", lk)
	cam.fov = float(spec.fov)
	cam.call("_place_lens", p, lk)
	var ends := _span(ax, mid) if fade_span else [mid + side * 0.4, mid - side * 0.4]
	# CAGEWALK1: the stage's own fade (FightStage: RingCamera.clear_view, every frame BEFORE this) reads the men's standing places,
	# which on the ground are not where they lie - the two pulled a side's alpha opposite ways each frame and it stayed near solid
	# (docs/groundpick/camera_b.jpg). This lens runs after it: its fade steps at twice the rate, so the ground lens's view wins.
	RopeFade.clear(p, pc.stage._ring_side, ends[0], ends[1], delta * 2.0 if fade_span else delta)
	return true


## CAGEWALK1 (owner on camera B, docs/groundpick/camera_b.jpg: the chain-link across the men in side control and on the back): the
## fence fade is handed the men as the lens sees them - both bodies' joints along the bottom man's line, end to end (RopeFade adds
## its CAGE_HALF_M past each end). It was handed two points on the line TOWARD the lens (mid +- side * 0.4), so every line of
## sight ran through the pair's middle and a near side that crossed the men's heads or feet stayed solid.
func _span(ax: Vector3, mid: Vector3) -> Array:
	var lo := 0.0
	var hi := 0.0
	for gp in poses:
		for j in (gp.joints as PackedVector3Array):
			var d: float = (j - mid).dot(ax)
			lo = minf(lo, d)
			hi = maxf(hi, d)
	var half := RopeFade.CAGE_HALF_M
	return [mid + ax * maxf(hi - half, 0.05), mid + ax * minf(lo + half, -0.05)]
