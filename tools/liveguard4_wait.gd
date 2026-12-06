extends "res://tools/liveguard3_takes.gd"
## LIVEGUARD4 (S602, ops/research/TASK_LIVEGUARD4.md): LIVEGUARD3's waiting take (chain2: st_bounce + pro_idle_fidget_v8
## windows joined by the game's own join, liveguard3_takes.gd) with its TAKES re-keyed before it is played
## (tools/liveguard4_rekey.gd): the trunk pitched forward and its own sway widened. Everything else is LIVEGUARD3's run,
## call for call. lean=0 amp=1 = LIVEGUARD3's take as it was (the "before").
##   python tools/hidden_desktop.py run ... --script res://tools/liveguard4_wait.gd -- <out_dir> art=toon set=m south=blue
##     layers=1 solo=1 px=1024 range=2 takes=<chain2 spec> lean=<deg> [lean_blue=<deg>] amp=<k> [lean_takes=st_bounce,pro_idle_fidget_v8]
## Saves each re-keyed take to ops/Tools/cascadeur/liveguard4/<clip>_<red|blue>.res (the record; nothing installed).

const RK := preload("res://tools/liveguard4_rekey.gd")
const SAVE_DIR := "res://ops/Tools/cascadeur/liveguard4/"


func _run() -> void:
	rekey_trunk(_arg("lean_takes", "st_bounce,pro_idle_fidget_v8").split(","), float(_arg("lean", "0")), float(_arg("amp", "1")), float(_arg("lean_blue", _arg("lean", "0"))))
	await super._run()


## the body's forward (toward the other man) in boxer i's skeleton space
func fwd_of(i: int) -> Vector3:
	var skel: Skeleton3D = stage.boxers[i]["skel"]
	return (skel.global_transform.basis.orthonormalized().inverse() * _node(i).global_transform.basis.z).normalized()


## lean_blue: blue's own lean when it differs (each man's take leans its own way: LIVEGUARD4 read blue 5 deg back, red 2 forward)
func rekey_trunk(clips: Array, deg_red: float, amp: float, deg_blue: float) -> void:
	if absf(deg_red) < 0.01 and absf(deg_blue) < 0.01 and absf(amp - 1.0) < 0.001:
		print("LG4_REKEY none (the takes as they are)")
		return
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(SAVE_DIR))
	for i in 2:
		var ap: AnimationPlayer = stage.boxers[i]["ap"]
		var skel: Skeleton3D = stage.boxers[i]["skel"]
		for c in clips:
			var clip := str(c)
			if not ap.has_animation(clip):
				print("LG4_REKEY no take %s" % clip)
				continue
			var deg := deg_red if i == 0 else deg_blue
			var a := RK.lean(ap.get_animation(clip), skel, fwd_of(i), deg, amp)
			a.set_meta("liveguard4", {"lean_deg": deg, "amp": amp, "from": clip})
			RK.put(ap, clip, a)
			var p := SAVE_DIR + "%s_%s.res" % [clip, ["red", "blue"][i]]
			print("LG4_REKEY %s %s lean %.1f deg amp %.2f saved %s (err %d)" % [["red", "blue"][i], clip, deg, amp, p, ResourceSaver.save(a, p)])
