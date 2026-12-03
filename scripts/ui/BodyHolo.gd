extends RefCounted
## S353 (operator on the kit figure: "stop doing tubes and shit", "use a real muscular holo"; "holo looks fine"): every
## boxer's body view is the muscle holo - a bought female ecorche (CGTrader #6489289, royalty-free; the raw model stays outside
## the repo) rendered by tools/holo_render_blender.py and baked by tools/bake_holo_figure.py. No kit, no circles: BodyFigure
## lights each part and hurt place on the muscles. Her face rides along for the HEAD close-up (BodyCallouts), so it stays her.

const Palette := preload("res://scripts/ui/Palette.gd")
const HOLO := "res://assets/ui/body/holo_f"
## S372 (male boxers): the same pack's male ecorche, rendered and baked the same way (holo_render_blender.py / bake_holo_figure.py
## with `m`), for the men's bodies (Faces.MEN_CM).
const HOLO_M := "res://assets/ui/body/holo_m"
const FACES := "res://assets/ui/face"
const Faces := preload("res://scripts/rules/Faces.gd")
const PLATE := Color(Palette.CARD, 0.92)
const PLATE_EDGE := Color(Palette.ACCENT, 0.35)


static func has() -> bool:
	return ResourceLoader.exists(HOLO + ".png") and FileAccess.file_exists(HOLO + ".json")


## The holo for this body: the male figure for a man's body (when baked), else the female one. HOLOHUD1 (S596): a known
## sex ("f" / "m") picks the figure first - a woman never shows the male holo, whatever body stem came with her.
static func holo_for(stem: String, sex: String = "") -> String:
	if sex == "f":
		return HOLO
	if sex == "m" and ResourceLoader.exists(HOLO_M + ".png"):
		return HOLO_M
	return HOLO_M if Faces.MEN_CM.has(stem) and ResourceLoader.exists(HOLO_M + ".png") else HOLO


## {"tex", "anchors", "mask", "holo": true, "face"} for the boxer with this model stem.
static func portrait(stem: String, sex: String = "") -> Dictionary:
	var holo := holo_for(stem, sex)
	var a = JSON.parse_string(FileAccess.get_file_as_string(holo + ".json"))
	var face := FACES.path_join(stem + ".jpg")
	return {"tex": load(holo + ".png"), "anchors": a if a is Dictionary else {}, "holo": true,
		"mask": load(holo + "_mask.png") if ResourceLoader.exists(holo + "_mask.png") else null,
		"face": load(face) if ResourceLoader.exists(face) else null, "face_uv": _face_uv(stem)}


## S380 the promo shot's eyes and nose (tools/bake_promo.gd writes assets/ui/face/promo_face.json).
static func _face_uv(stem: String) -> Dictionary:
	var all = JSON.parse_string(FileAccess.get_file_as_string(FACES.path_join("promo_face.json")))
	return (all.get(stem, {}) as Dictionary) if all is Dictionary else {}


## The dark scanner plate behind the holo, so it reads the same on the white training board and the dark fight panel.
static func plate() -> Panel:
	var p := Panel.new()
	p.name = "Plate"
	p.show_behind_parent = true
	p.mouse_filter = Control.MOUSE_FILTER_IGNORE
	p.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	var sb := StyleBoxFlat.new()
	sb.bg_color = PLATE
	sb.border_color = PLATE_EDGE
	sb.set_border_width_all(1)
	sb.set_corner_radius_all(10)
	p.add_theme_stylebox_override("panel", sb)
	return p
