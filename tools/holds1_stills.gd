extends SceneTree
## HOLDS1 (S624), the VISUAL gate: every hold of scripts/fight3d/md/F2Holds.gd on our two men, through the fight's own hands
## (F2Ring / F2Play / PC3DGround) and its own lens: the place held, then the hold on its way, on, and half a second later while the
## Lock stays on. near = a second lens 1.5 m from the holder's hands, from both sides (<key>_near.png), and how far each of his palms is from
## the limb the recording has it on (cm, skin to palm; `nogrip` = without GrappleHands). RED (the other man) puts every hold on. One row of pictures each: <out>/<side>_<place>_<card>.png
##   python ops/Tools/godot_slot.py run --who holds1 -- python tools/hidden_desktop.py run --timeout=1500 <godot.exe> --path . --windowed
##     --resolution 1920x1080 --audio-driver Dummy --script res://tools/holds1_stills.gd -- <out dir> [only=under_side]

const SCENE := "res://scenes/fight2/Fight2.tscn"
const Builds := preload("res://scripts/rules/fight2/F2Builds.gd")
const Beats := preload("res://scripts/fight3d/md/F2Beats.gd")
const Holds := preload("res://scripts/fight3d/md/F2Holds.gd")
const Seat := preload("res://scripts/grapple/GrappleSeat.gd")
const Hands := preload("res://scripts/grapple/GrappleHands.gd")
const CROP := Rect2i(430, 90, 1060, 720)
const CELL := Vector2i(530, 360)

var out := "docs/holds1"
var only := ""
var near := false
var _bone := [{}, {}]         # each man's bones as drawn
var _eye: Camera3D = null
var _ring = null
var _low := [0.0, 0.0]        # each man: the lowest skin of his trunk and legs over the canvas, as drawn (cm)
var _lows := PackedStringArray()
var _seat := [[0.0, 0.0], [0.0, 0.0]]   # ... of his seat and his back


func _initialize() -> void:
	_main()


func _main() -> void:
	for a in OS.get_cmdline_user_args():
		if a.begins_with("only="):
			only = a.substr(5)
		elif a == "near":
			near = true
		elif a == "nogrip":
			pass
		else:
			out = a
	DirAccess.make_dir_recursive_absolute(out)
	root.borderless = true
	root.size = Vector2i(1920, 1080)
	var u = load(SCENE).instantiate()
	u.seed_fix = 5
	u.save_dir = "user://holds1/"
	DirAccess.make_dir_recursive_absolute("user://holds1/")
	root.add_child(u)
	for i in 5:
		await process_frame
	u.start({"me": "wres", "him": "bjj", "build": Builds.data().BUILDS["wres"].duplicate(true), "mind": "amateur"})
	while not u.live:
		await process_frame
	var ring = u.ring
	_ring = ring
	for i in 2:
		var sk: Skeleton3D = ring.pc.stage.boxers[i]["skel"]
		sk.skeleton_updated.connect(func() -> void:
			var lo := INF
			var seat := INF
			var back := INF
			var pts: Dictionary = Seat.skin(sk)
			for b in pts.keys() + ["Neck", "Head", "LeftMiddleProximal", "RightMiddleProximal"]:
				_bone[i][b] = (sk.global_transform * sk.get_bone_global_pose(sk.find_bone(b))).origin
			for b in pts:
				var g: Transform3D = sk.global_transform * sk.get_bone_global_pose(sk.find_bone(b))
				for q in (pts[b] as PackedVector3Array):
					lo = minf(lo, (g * q).y)
					if b == "Hips":
						seat = minf(seat, (g * q).y)
					elif b in ["Chest", "UpperChest"]:
						back = minf(back, (g * q).y)
			_seat[i] = [seat * 100.0, back * 100.0]
			_low[i] = (lo - (ring.pc.stage.boxers[i]["node"] as Node3D).global_position.y) * 100.0)
	for c in u.get_children():
		if c != ring and c is CanvasItem:
			(c as CanvasItem).visible = false
	var n := 0
	for side in ["under", "top"]:
		for place in ["guard", "side", "mount", "back"]:
			for card in Holds.ROWS:
				var key := "%s_%s_%s" % [side, place, card]
				if only != "" and not key.contains(only):
					continue
				var r: Dictionary = Holds.row(card, side, place)
				if r.is_empty():
					continue
				var st := {"range": "close", "ground": {"top": "B" if side == "top" else "A", "place": place}, "clinch": null, "card": card, "by": "B", "grip": ""}
				ring.s.ground = (st.ground as Dictionary).duplicate()
				ring.pc.ground.pos = ""   # laid afresh
				ring._show()
				await _wait(1.6)
				var strip := Image.create(CELL.x * 5, CELL.y, false, Image.FORMAT_RGB8)
				await _shot(strip, 0)
				var close := Image.create(CELL.x * 4, CELL.y * 2, false, Image.FORMAT_RGB8)
				var b: Dictionary = Beats._sub("B", card, st, true, false)
				ring.play.hold(b, ring.snap())
				var p = ring.pc.ground.player
				var secs: float = float(p.length_s()) / maxf(float(p.speed), 0.1)
				for k in 3:
					await _wait(secs / 3.0)
					await _shot(strip, k + 1)
					if near:
						await _near(close, k, key)
				await _wait(0.6)
				await _shot(strip, 4)
				if near:
					await _near(close, 3, key)
					close.save_png(out.path_join(key + "_near.png"))
				strip.save_png(out.path_join(key + ".png"))
				n += 1
				print("HOLD %s: %s, %.1f s at x%.2f  lowest skin blue/red cm: %s" % [key, str(r.name), secs, float(p.speed), " ".join(_lows)])
				_lows.clear()
	print("HOLDS1 STILLS %d" % n)
	quit(0)


func _wait(s: float) -> void:
	await create_timer(s).timeout


func _shot(strip: Image, at: int) -> void:
	await RenderingServer.frame_post_draw
	var img := root.get_texture().get_image()
	img.convert(Image.FORMAT_RGB8)
	var c := img.get_region(CROP)
	c.resize(CELL.x, CELL.y, Image.INTERPOLATE_BILINEAR)
	_lows.append("%.0f/%.0f (seat %.0f/%.0f back %.0f/%.0f)" % [_low[0], _low[1], _seat[0][0], _seat[1][0], _seat[0][1], _seat[1][1]])
	strip.blit_rect(c, Rect2i(Vector2i.ZERO, CELL), Vector2i(CELL.x * at, 0))


## the holder's hands from 1.5 m, from the lens's side and from the other; what the recording has in them, and how far off they are
func _near(to: Image, at: int, key: String) -> void:
	var st: Node3D = _ring.pc.stage
	var g = _ring.pc.ground
	var hands: Array = [_bone[1].LeftHand, _bone[1].RightHand]
	var mid: Vector3 = ((hands[0] as Vector3) + (hands[1] as Vector3)) * 0.5
	var says := PackedStringArray()
	var seat: Dictionary = g.player.get("_seat")
	for s in 2:
		var was: Dictionary = seat.get("grip1%d" % s, {})
		var h: Vector3 = hands[s]
		var palm: Vector3 = h + ((_bone[1][["LeftMiddleProximal", "RightMiddleProximal"][s]] as Vector3) - h).normalized() * Hands.PALM_M
		var best := INF
		var of := ""
		for row in Hands.HOLDS:
			var gap := palm.distance_to(Geometry3D.get_closest_point_to_segment(palm, _bone[0][row[2]], _bone[0][row[3]])) - float(row[4])
			if gap < best:
				best = gap
				of = str(row[0]) + ">" + str(row[1])
		says.append("%s palm %.0f cm off his %s (w%.1f)" % ["LR"[s], best * 100.0, of, float(was.get("w", 0.0))])
	print("   NEAR %s %d: %s" % [key, at, ", ".join(says)])
	if _eye == null:
		_eye = Camera3D.new()
		_eye.fov = 40.0
		st.add_child(_eye)
	var cam: Camera3D = st.camera
	var d := cam.global_position - mid
	d = Vector3(d.x, 0.0, d.z).normalized()
	_ring.pc.process_mode = Node.PROCESS_MODE_DISABLED
	for k in 2:
		_eye.look_at_from_position(mid + d * (1.5 if k == 0 else -1.5) + Vector3.UP * 0.75, mid)
		_eye.make_current()
		await process_frame
		await RenderingServer.frame_post_draw
		var img := root.get_texture().get_image()
		img.convert(Image.FORMAT_RGB8)
		var c := img.get_region(Rect2i(165, 0, 1590, 1080))
		c.resize(CELL.x, CELL.y, Image.INTERPOLATE_BILINEAR)
		to.blit_rect(c, Rect2i(Vector2i.ZERO, CELL), Vector2i(CELL.x * at, CELL.y * k))
	cam.make_current()
	_ring.pc.process_mode = Node.PROCESS_MODE_INHERIT
	await process_frame
