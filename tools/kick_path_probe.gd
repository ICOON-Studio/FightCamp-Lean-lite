extends SceneTree
## S625: where a kick's foot is, picture by picture, and when F2Play says it is on him. Headless, no arguments:
##   python ops/Tools/godot_slot.py run --who <x> -- <godot.exe> --headless --audio-driver Dummy --log-file <log> --path . --script res://tools/kick_path_probe.gd
const Stage := preload("res://scripts/fight3d/FightStage.gd")
const Takes := preload("res://scripts/fight3d/md/MDTakes.gd")
const IdleMatch := preload("res://scripts/fight3d/IdleMatch.gd")
const Play := preload("res://scripts/ui/fight2/F2Play.gd")


func _initialize() -> void:
	var stage: Node3D = Stage.new()
	root.add_child(stage)
	await process_frame
	stage.setup({"glb": "res://assets/models/metahuman/mh_boxer_11.glb", "corner": "red"},
		{"glb": "res://assets/models/metahuman/mh_boxer_10.glb", "corner": "blue"})
	Takes.load_into(stage)
	var play = Play.new()
	play.pc = {"stage": stage}
	for take in Takes.rows:
		var row: Dictionary = Takes.rows[take]
		print("KICKPATH %s start %.3f contact %.3f on HEAD %.3f BODY %.3f" % [take, row.start_s, row.contact_s,
			play._on_him(0, take, "HEAD"), play._on_him(0, take, "BODY")])
		var t: float = float(row.contact_s) - 0.3
		while t < float(row.contact_s) + 0.1:
			var s := "  %.3f" % t
			for bone in Takes.PART[str(Takes.TAKES[take][1])]:
				var p: Vector3 = IdleMatch.pose_point(stage.boxers[0], take, t, bone)
				s += "   %s z %.2f y %.2f" % [bone, p.z, p.y]
			print(s)
			t += 1.0 / 30.0
	quit()
