extends SceneTree
## FLOATFIX1 (S617, his C611: "they still float i can see their shadow"): how far the DRAWN bodies are from the canvas on the
## ground. Each man's own skin mesh is skinned here by the bones as drawn (read inside skeleton_updated, after every modifier:
## GDSCRIPT_TRAPS S307) and its lowest points are read against the canvas top (CageSet: y = 0). The control is the same ruler on
## the men standing: their soles must read ~0 - a ruler that says otherwise is broken.
##   python ops/Tools/godot_slot.py run --who floatfix1 -- <godot.exe> --headless --path . --audio-driver Dummy --fixed-fps 60 \
##     --script res://tools/floatfix1_probe.gd [-- a=fighter_x b=fighter_y]

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const PC3DGround := preload("res://scripts/ui/mmaduel/PC3DGround.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const SkinRuler := preload("res://tools/floatfix1_skin.gd")

class Host extends RefCounted:
	var human := 0
	var C: Dictionary = {}

var pc: Control
var rulers: Array = []
var rows: Array = []


func _initialize() -> void:
	_main()


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _main() -> void:
	var h := Host.new()
	var tune = MDContent.load_ruleset("v19t21") if MDContent.RULESETS.has("v19t21") else MDContent.load_ruleset(MDContent.RULESETS.keys()[0])
	h.C = MDContent.load_content(tune, str(tune._content), str(tune._decks))
	pc = PC3D.new()
	root.add_child(pc)
	await process_frame
	await pc.build(h)
	pc.on = true
	pc.visible = true
	await _frames(60)
	for i in 2:
		rulers.append(SkinRuler.new(pc.stage.boxers[i]["node"], pc.stage.boxers[i]["skel"]))
		print("FLOATFIX1 man%d meshes %s verts %d" % [i, str(rulers[i].names), rulers[i].count()])
	await _read("standing (control)")
	var G = pc.ground
	for top in [0, 1]:
		for p in MDGround.POS:
			G.fire({"kind": "ground", "card": "breathe_basic", "from": p, "to": p, "ids": [], "k": top, "dur": 0.9, "line": -1}, {"ground": {"pos": p, "top": top}})
			await _frames(150)
			await _read("%s top%d" % [p, top])
		G.release()
		await _frames(60)
	for c in [["double_leg", "OPEN_GUARD"], ["bodylock_throw", "SIDE_CONTROL"], ["pull_guard", "CLOSED_GUARD"]]:
		var row: Dictionary = MDGround.steps_for(c[0], "STANDING", c[1], true, false)
		G.fire({"kind": "takedown", "card": c[0], "from": "STANDING", "to": c[1], "ids": row.ids, "k": 0, "dur": 3.0, "line": -1}, {"ground": {"pos": c[1], "top": 0}})
		for s in 10:
			await _frames(24)
			await _read("%s t=%.1f" % [c[0], (s + 1) * 0.4])
		G.release()
		await _frames(60)
	var row2: Dictionary = MDGround.steps_for("technical_standup_basic", "CLOSED_GUARD", "STANDING", true, false)
	G.fire({"kind": "ground", "card": "breathe_basic", "from": "CLOSED_GUARD", "to": "CLOSED_GUARD", "ids": [], "k": 0, "dur": 0.9, "line": -1}, {"ground": {"pos": "CLOSED_GUARD", "top": 0}})
	await _frames(120)
	G.fire({"kind": "standup", "card": "technical_standup_basic", "from": "CLOSED_GUARD", "to": "STANDING", "ids": row2.ids, "k": 0, "dur": 2.4, "line": -1}, {"ground": null})
	for s in 8:
		await _frames(18)
		await _read("standup t=%.1f" % ((s + 1) * 0.3))
	print("FLOATFIX1 DONE ", rows.size())
	quit(0)


func _read(name: String) -> void:
	for r in rulers:
		r.want = true
	var n := 0
	while (rulers[0].want or rulers[1].want) and n < 30:
		await process_frame
		n += 1
	var line := "FLOAT %-24s" % name
	for i in 2:
		line += " | man%d %s" % [i, rulers[i].words()]
	if pc.ground.player != null:
		var gp = pc.ground.player
		line += " | shift %s %s" % [str((gp.men[0].world_shift as Vector3).snappedf(0.01)), str((gp.men[1].world_shift as Vector3).snappedf(0.01))]
	print(line)
	rows.append(name)
