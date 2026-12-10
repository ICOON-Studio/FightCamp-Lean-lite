extends Control
## Puncher's Chance screen (MMAPORT3, S607): web/fx.mjs - a moment gets its own shape (a word that drops, a slam from the side, a
## lock that closes, a gold bell bar), damage numbers that float off the panel bars. No glow anywhere; every ribbon sits above the men.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")

var speed := 1.0
var freeze := false
var ribbons: Array = []   # {node, t, ms, kind}
var nums: Array = []      # {node, t, y0}


func _ready() -> void:
	mouse_filter = Control.MOUSE_FILTER_IGNORE


func ribbon(text: String, kind: String = "flat", side: int = -1, sub: String = "", ms: int = 1400, top: float = 160.0) -> Control:
	var r := Control.new()
	r.position = Vector2(560, top)
	r.size = Vector2(800, 88)
	r.pivot_offset = Vector2(400, 44)
	r.mouse_filter = Control.MOUSE_FILTER_IGNORE
	add_child(r)
	var bell: bool = kind == "bell"
	var edge: Color = K.YOU if side == 0 else (K.HIM if side == 1 else K.GOLD)
	K.box(r, Rect2(0, 0, 800, 88), K.GOLD if bell else K.DARK, edge, [0, 3, 0, 3])
	var col: Color = Color("#111111") if bell else (K.YOU_T if side == 0 else (K.HIM_T if side == 1 else K.TXT))
	var word: String = text
	if kind == "lock":
		word = "[ " + text + " ]"
	K.lab(r, word, Vector2(0, 6 if sub != "" else 16), Vector2(800, 56), "b", 52, col, 1)
	if sub != "":
		K.lab(r, sub, Vector2(0, 62), Vector2(800, 20), "r", 15, Color("#3a2e00") if bell else K.MUT, 1)
	ribbons.append({"top": top, "node": r, "t": _now(), "ms": maxf(250.0, ms / speed), "kind": kind})
	return r


func float_num(at: Vector2, text: String, col: Color) -> void:
	var l := K.lab(self, text, at, Vector2(80, 40), "b", 34, col)
	nums.append({"node": l, "t": _now(), "y0": at.y})


func clear_ribbons() -> void:
	for r in ribbons:
		if is_instance_valid(r.node):
			r.node.queue_free()
	ribbons = []


static func _now() -> float:
	return Time.get_ticks_msec()


func _process(_d: float) -> void:
	var t: float = _now()
	var keep: Array = []
	for r in ribbons:
		var n: Control = r.node
		if not is_instance_valid(n):
			continue
		var age: float = t - r.t
		match r.kind:
			"drop":
				n.position.y = float(r.get("top", 160.0)) - 80.0 * maxf(0.0, 1.0 - age / 600.0)   # S611: its own height (under the 3D men)
			"slam":
				n.position.x = 560.0 - 420.0 * maxf(0.0, 1.0 - age / 320.0)
			"bell":
				n.scale.x = minf(1.0, 0.2 + 0.8 * age / 400.0)
		if not freeze and age > r.ms:
			n.modulate.a = maxf(0.0, 1.0 - (age - r.ms) / 350.0)
		if not freeze and age > r.ms + 400.0:
			n.queue_free()
			continue
		keep.append(r)
	ribbons = keep
	var kn: Array = []
	for f in nums:
		var l: Control = f.node
		if not is_instance_valid(l):
			continue
		var a: float = (t - f.t) / maxf(400.0, 1100.0 / speed)
		if not freeze and a >= 1.0:
			l.queue_free()
			continue
		l.position.y = f.y0 - 34.0 * minf(a, 1.0)
		l.modulate.a = 1.0 - minf(a, 1.0)
		kn.append(f)
	nums = kn
