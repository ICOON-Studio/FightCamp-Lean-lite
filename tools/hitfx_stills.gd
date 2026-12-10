extends SceneTree
## HITFX3D1 (S612): the 3D hit effect alone, through the game's own 3D view (PC3D: its stage, men, cage, camera B), no bout:
## each case fires PC3DHit.burst on the standing pair and is shot 2, 5 and 9 frames later. Windowed on the hidden desktop:
##   python ops/Tools/godot_slot.py run --who hitfx -- python tools/hidden_desktop.py run --timeout=300 --log=<dir>/godot.log \
##     <godot.exe> --path . --windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/hitfx_stills.gd -- <out_dir>
## Writes <case>_<frames>.png (the 1920x640 band).

const PC3D := preload("res://scripts/ui/mmaduel/PC3D.gd")
const Hit := preload("res://scripts/ui/mmaduel/PC3DHit.gd")
const MDContent := preload("res://scripts/rules/mmaduel/MDContent.gd")
## [name, victim, zone, size]
const CASES := [["head_jab", 0, "HEAD", "jab"], ["head_power", 1, "HEAD", "power"], ["head_crit", 0, "HEAD", "crit"],
	["body_power", 1, "BODY", "power"], ["legs_jab", 1, "LEGS", "jab"]]


class Host extends RefCounted:
	var human := 0
	var C = null
	var speed := 1.0


func _initialize() -> void:
	var out := "E:/FightCamp/tmp/hitfx/cases"
	for a in OS.get_cmdline_user_args():
		if not str(a).contains("="):
			out = str(a)
	DirAccess.make_dir_recursive_absolute(out)
	var vp := SubViewport.new()
	vp.size = Vector2i(1920, 640)
	vp.render_target_update_mode = SubViewport.UPDATE_ALWAYS
	root.add_child(vp)
	var h := Host.new()
	var tune = MDContent.load_ruleset("v19t21") if MDContent.RULESETS.has("v19t21") else MDContent.load_ruleset(MDContent.RULESETS.keys()[0])
	h.C = MDContent.load_content(tune, str(tune._content), str(tune._decks))
	var pc = PC3D.new()
	vp.add_child(pc)
	await process_frame
	await pc.build(h)
	pc.on = true
	pc.visible = true
	for i in 90:
		await process_frame
	for c in CASES:
		var n = Hit.burst(pc, int(c[1]), str(c[2]), str(c[3]))
		print("HITFX ", c[0], " node=", n != null, " drops=", n.get_meta("drops") if n != null else -1)
		var f := 0
		for at in [2, 5, 9]:
			while f < at:
				await process_frame
				f += 1
			await RenderingServer.frame_post_draw
			vp.get_texture().get_image().save_png(out.path_join("%s_%d.png" % [c[0], at]))
		for i in 60:
			await process_frame
	print("HITFX DONE")
	quit(0)
