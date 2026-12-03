extends SceneTree
## EXCHFLOW1: print the walk home of one end picture (debug): Godot --headless --path . --script res://tools/exchflow_tail_probe.gd -- <layer file> <side> <d>
const Tail := preload("res://scripts/ui/fight4/Fight4RingTail.gd")
const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")
const Lay := preload("res://scripts/ui/fight4/Fight4Layers.gd")


func _initialize() -> void:
	var a := OS.get_cmdline_user_args()
	var f: String = a[0]
	var side: String = a[1]
	var d := int(a[2])
	var m := RegEx.create_from_string("^(.*)_(\\d+)\\.webp$").search(f)
	var r := Lay.row(m.get_string(1))
	print("ROW ", m.get_string(1), " contact=", r.get("contact"), " n=", r.get("files", []).size())
	for k in r.get("files", []).size():
		print("GAP ", k, " ", Tail.gap(Set.ld_dir() + str(r.files[k]), side, d), " mask=", Tail.mask(Set.ld_dir() + str(r.files[k])).count(1))
	print("BACK ", Tail.back_path(f, side, d))
	quit(0)
