extends SceneTree
## FIGHT3D1 probe (headless): one fixture bout's first lines as beats on PC3D's stage with the v2 player - what the plan
## holds and what it plays (Player2.contacts). Godot --headless --path . --script res://docs/fight3d1/probe.gd -- fp2log

const MDBeatList := preload("res://scripts/fight3d/md/MDBeatList.gd")


func _initialize() -> void:
	_run()


func _run() -> void:
	var fx = JSON.parse_string(FileAccess.get_file_as_string("res://tests/fixtures/mmaduel/v19t21_p05.json"))
	var L: Array = fx.bouts[1].log
	var p = load("res://scripts/ui/mmaduel/PC3D.gd").new()
	root.add_child(p)
	await process_frame
	await p.build(self)
	print("PROBE takes ", JSON.stringify(load("res://scripts/fight3d/md/MDTakes.gd").rows))
	var B: Dictionary = MDBeatList.build(L, 0, 100, ["A", "B"], p.t + 0.15)
	p.stage.v2.queue(B.beats.filter(func(b): return str(b.kind) in ["punch", "step"]), p.t, float(B.seconds))
	print("PROBE plan counts ", JSON.stringify(p.stage.v2.plan.get("counts", {})))
	for b in B.beats:
		while p.t < float(b.t):
			await process_frame
		var ct: float = p.fire(b)
		var ap0: AnimationPlayer = p.stage.boxers[0]["ap"]
		var ap1: AnimationPlayer = p.stage.boxers[1]["ap"]
		print("PROBE beat t=%.2f %s %s %s %s ct=%.2f | a=%s b=%s" % [float(b.t), b.who, b.kind, b.move, b.result, ct, ap0.current_animation, ap1.current_animation])
	var t_end: float = p.t + 2.0
	while p.t < t_end:
		await process_frame
	print("PROBE contacts ", p.stage.v2.contacts.size(), " ", JSON.stringify(p.stage.v2.contacts.map(func(c): return [snappedf(c.t, 0.01), c.who, c.move, c.result, c.take])))
	quit(0)
