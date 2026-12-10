extends SceneTree
## GROUND3D1 (S611): the ground in 3D through the game's own view - PC3D (the fight band, 1920x640, its stage, its men in their
## MMA kit, the cage) with PC3DGround and the ladder strip, the ground beats fired as the fight screen fires them. Windowed on
## the never-shown desktop only, one windowed Godot at a time, through godot_slot:
##   python ops/Tools/godot_slot.py run --who ground3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path . \
##     --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/ground3d1_stills.gd -- <out_dir> [cams=A,B,C] [real=1]
## Moments (each a still per camera): a takedown (mid-shot), open guard, closed guard, half guard, side control, mount, back,
## an armbar, a triangle, the rear naked choke's tap, a stand-up (mid). Every still's report: both heads and the lowest foot (px)
## in the band; the head / trunk distances as drawn. `real=1`: a bout on the real fight screen until it goes to the ground.

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const PC3DGround := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const SCENE := "res://scenes/mmaduel/PunchersChance.tscn"

## [name, beat (card, from, to, ids from MDGround), top after, seconds after the fire to shoot]
const MOMENTS := [
	["takedown", "double_leg", "STANDING", "OPEN_GUARD", 0, 1.6],
	["open_guard", "breathe_basic", "OPEN_GUARD", "OPEN_GUARD", 0, 2.6],
	["closed_guard", "close_guard", "OPEN_GUARD", "CLOSED_GUARD", 0, 2.9],
	["half_guard", "guard_pass", "CLOSED_GUARD", "HALF_GUARD", 0, 2.9],
	["side_control", "half_guard_pass", "HALF_GUARD", "SIDE_CONTROL", 0, 2.9],
	["mount", "side_control_advance", "SIDE_CONTROL", "MOUNT", 0, 2.9],
	["back", "take_the_back", "MOUNT", "BACK_CONTROL", 0, 2.9],
	["rnc_tap", "rear_naked_choke", "BACK_CONTROL", "BACK_CONTROL", 0, 3.1],
	["armbar_guard", "armbar", "CLOSED_GUARD", "CLOSED_GUARD", 1, 1.4],
	["triangle", "triangle_choke", "CLOSED_GUARD", "CLOSED_GUARD", 1, 2.0],
	["standup", "technical_standup_basic", "CLOSED_GUARD", "STANDING", 0, 1.2],
]

class Host extends RefCounted:
	var human := 0
	var C: Dictionary = {}

var out := "docs/ground3d1"
var cams: Array = ["A", "B", "C"]
var real := false
var vp: SubViewport
var pc: Control
var report := {}
var only: Array = []


func _initialize() -> void:
	for a in OS.get_cmdline_user_args():
		if str(a).begins_with("cams="):
			cams = Array(str(a).get_slice("=", 1).split(","))
		elif str(a) == "real=1":
			real = true
		elif str(a).begins_with("only="):   # only=open_guard,mount: just these moments
			only = Array(str(a).get_slice("=", 1).split(","))
		elif not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	vp = SubViewport.new()
	vp.size = Vector2i(1920, 640)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	_main()


func _main() -> void:
	var h := Host.new()
	var tune = MDContent.load_ruleset("v19t21") if MDContent.RULESETS.has("v19t21") else MDContent.load_ruleset(MDContent.RULESETS.keys()[0])
	h.C = MDContent.load_content(tune, str(tune._content), str(tune._decks))
	pc = PC3D.new()
	vp.add_child(pc)
	await process_frame
	await pc.build(h)
	pc.on = true
	pc.visible = true
	for i in 60:
		await process_frame
	var G = pc.ground
	for cam in cams:
		PC3DGround.cam_mode = cam
		G.release()
		await _frames(30)
		var top := 0
		for m in MOMENTS:
			if not only.is_empty() and not only.has(str(m[0])):
				continue
			var from: String = m[2]
			var to: String = m[3]
			var t1: int = m[4]
			# the pair in the position before (held), or standing
			if PC3DGround.MDGround.POS.has(from):
				var t0 := t1 if str(m[1]) != "takedown" else top
				G.fire({"kind": "ground", "card": "breathe_basic", "from": from, "to": from, "ids": [], "k": t0, "dur": 0.9, "line": -1},
					{"ground": {"pos": from, "top": t0}})
				await _frames(80)
			else:
				G.release()
				await _frames(40)
			var sub: bool = str(m[1]) in ["armbar", "triangle_choke", "rear_naked_choke"]
			var row: Dictionary = PC3DGround.MDGround.steps_for(str(m[1]), from, to, true, str(m[0]) == "rnc_tap")
			var kind := "takedown" if from == "STANDING" else ("standup" if to == "STANDING" else "ground")
			var dur := 3.0 if kind == "takedown" else (2.4 if kind == "standup" else (3.0 if sub else (2.6 if not row.ids.is_empty() else 0.9)))
			var b := {"kind": kind, "card": str(m[1]), "from": from, "to": to, "ids": row.ids, "k": t1, "dur": dur, "line": -1,
				"fin": str(m[0]) == "rnc_tap", "sub": sub}
			var snap := {"ground": {"pos": to, "top": t1} if PC3DGround.MDGround.POS.has(to) else null}
			G.fire(b, snap)
			pc.ground.ladder.show_state(snap if snap.ground != null else {"ground": {"pos": from, "top": t1}}, 0)
			await _frames(int(float(m[5]) * 60.0))
			await _shot("%s_%s" % [cam, m[0]])
			top = t1
	G.release()
	if real:
		await _real()
	var f := FileAccess.open(out.path_join("report.json"), FileAccess.WRITE)
	f.store_string(JSON.stringify(report, "  "))
	f.close()
	print("GROUND3D1_STILLS DONE ", report.size())
	quit(0)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _shot(name: String) -> void:
	await RenderingServer.frame_post_draw
	var img: Image = vp.get_texture().get_image()
	img.save_png(out.path_join(name + ".png"))
	var men: Array = []
	for i in 2:
		var m: Dictionary = pc.man(i)
		men.append({"head": [roundi(m.head.x), roundi(m.head.y)], "feet_y": roundi(maxf(m.fl.y, m.fr.y)), "hips": [roundi(m.hips.x), roundi(m.hips.y)]})
	var inb := true
	for m in men:
		for p in [m.head, m.hips]:
			if p[0] < 0 or p[0] > 1920 or p[1] < 0 or p[1] > 640:
				inb = false
	report[name] = {"men": men, "in_band": inb, "played": pc.ground.played.back() if not pc.ground.played.is_empty() else {}}
	print("STILL ", name, " in_band=", inb, " ", JSON.stringify(men))


## a bout on the real fight screen, shot once it is on the ground
func _real() -> void:
	vp.size = Vector2i(1920, 1080)
	pc.queue_free()
	var f := FileAccess.open("user://ground3d1_settings.json", FileAccess.WRITE)
	f.store_string(JSON.stringify({"hints": false, "howto_seen": true, "intro": "off", "view3d": "3d", "sound": "off", "speed": 2, "diff": "fighter"}))
	f.close()
	var u = load(SCENE).instantiate()
	u.settings_path = "user://ground3d1_settings.json"
	u.layout_path = "user://ground3d1_layout.json"
	u.show_front = false
	u.show_help_first = false
	u.auto = true
	vp.add_child(u)
	await _frames(10)
	u.start("fighter_chain_wrestler", "fighter_bjj_technician", "612")
	var t0 := Time.get_ticks_msec()
	var shots := 0
	while Time.get_ticks_msec() - t0 < 240000 and shots < 3:
		await process_frame
		if u.p3d != null and u.p3d.ground != null and u.p3d.ground.active:
			await _frames(150)
			await RenderingServer.frame_post_draw
			vp.get_texture().get_image().save_png(out.path_join("real_screen_%d.png" % shots))
			print("STILL real_screen_%d pos %s" % [shots, str(u.p3d.ground.pos)])
			shots += 1
			await _frames(600)
	print("REAL shots ", shots)
