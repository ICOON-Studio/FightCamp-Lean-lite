extends SceneTree
## FLOATFIX1 (S617, his C611: "they still float i can see their shadow"): on the fight screen's ground every man is ON the canvas - his
## skin as drawn (tools/floatfix1_skin.gd), not his joints. Each held position, either man on top: the lowest skin of each man within
## LOW_M of the canvas, his lowest knee / shin too when he kneels over the other, nobody under it by more than SUNK_M. CONTROL: the pair
## lifted as one (`player.seat` off, v0.609.32) must fail it.
##   <godot> --headless --audio-driver Dummy --fixed-fps 60 --path . --script res://tests/md_float_test.gd

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
const MDGround := preload("res://scripts/fight3d/md/MDGround.gd")
const SkinRuler := preload("res://tools/floatfix1_skin.gd")
const LOW_M := 0.045
const SHIN_M := 0.10
const SUNK_M := 0.03

class Host extends RefCounted:
	var human := 0
	var C: Dictionary = {}

var pc: Control
var rulers: Array = []


func _initialize() -> void:
	var h := Host.new()
	var tune = MDContent.load_ruleset("v19t21")
	h.C = MDContent.load_content(tune, str(tune._content), str(tune._decks))
	pc = PC3D.new()
	root.add_child(pc)
	await process_frame
	await pc.build(h)
	pc.on = true
	await _frames(60)
	for i in 2:
		rulers.append(SkinRuler.new(pc.stage.boxers[i]["node"], pc.stage.boxers[i]["skel"]))
	await _read()
	var stand: bool = absf(rulers[0].lowest()) < 0.02 and absf(rulers[1].lowest()) < 0.02
	print(("PASS" if stand else "FAIL"), " the ruler on the men standing: soles at %.3f / %.3f m" % [rulers[0].lowest(), rulers[1].lowest()])
	var bad := {true: 0, false: 0}
	for seat in [true, false]:
		for top in [0, 1]:
			for p in MDGround.POS:
				pc.ground._ensure()
				pc.ground.player.seat = seat
				pc.ground.fire({"kind": "ground", "card": "breathe_basic", "from": p, "to": p, "ids": [], "k": top, "dur": 0.9, "line": -1}, {"ground": {"pos": p, "top": top}})
				await _frames(120)
				await _read()
				for i in 2:
					var r = rulers[i]
					var shin := minf(float(r.low.get("shin", 9.0)), float(r.low.get("thigh", 9.0)))
					var kneels: bool = i == top and p != "BACK_CONTROL"
					var ok: bool = r.lowest() <= LOW_M and r.lowest() >= -SUNK_M and (not kneels or shin <= SHIN_M)
					if not ok:
						bad[seat] += 1
					if seat:
						print(("PASS " if ok else "FAIL "), "%s, man %d %s: lowest %.3f m%s" % [p, i, "on top" if i == top else "under", r.lowest(), ", knee / shin %.2f" % shin if kneels else ""])
			pc.ground.release()
			await _frames(40)
	print(("PASS" if bad[false] >= 8 else "FAIL"), " control (the pair lifted as one): %d of 24 off the canvas" % bad[false])
	var n: int = bad[true] + (0 if bad[false] >= 8 else 1) + (0 if stand else 1)
	print("MD FLOAT: %d failures" % n)
	quit(1 if n > 0 else 0)


func _frames(n: int) -> void:
	for i in n:
		await process_frame


func _read() -> void:
	for r in rulers:
		r.want = true
	var n := 0
	while (rulers[0].want or rulers[1].want) and n < 30:
		await process_frame
		n += 1
