extends SceneTree
## CARDFACE2 (S597): every card's small holo body in a row, 2x, saved to a png (run on the hidden desktop, windowed).
##   python tools/hidden_desktop.py run --timeout=120 <godot.exe> --path . --windowed --resolution 1800x260 --script res://tools/cardface_sheet.gd -- <out.png>

const F := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const IDS := ["jab", "stiff", "bjab", "cross", "bcross", "check", "hook", "rhook", "bhook", "over", "upper", "guard", "blockhigh",
	"blocklow", "slip", "roll", "clinch", "takeit", "feint", "in", "back", "circle"]


func _initialize() -> void:
	var out := "user://cardface_sheet.png"
	var a := OS.get_cmdline_user_args()
	if a.size():
		out = a[0]
	root.size = Vector2i(1800, 260)
	var bg := ColorRect.new()
	bg.color = Color("#05070c")
	bg.size = Vector2(1800, 260)
	root.add_child(bg)
	var x := 10.0
	for id in IDS:
		var r: Array = F.make(id, Vector2(76, 110))
		r[0].position = Vector2(x, 20)
		root.add_child(r[0])
		var l := Label.new()
		l.text = "%s\n%s" % [id, r[1]]
		l.add_theme_color_override("font_color", r[2])
		l.position = Vector2(x, 140)
		l.size = Vector2(80, 60)
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		root.add_child(l)
		x += 81.0
	for i in 6:
		await process_frame
	await RenderingServer.frame_post_draw
	root.get_texture().get_image().save_png(out)
	print("CARDFACE_SHEET ", out)
	quit(0)
