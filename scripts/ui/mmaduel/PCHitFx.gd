extends RefCounted
## MMAPORT4 (S607): hits you feel (web/hitfx.mjs, MMAART2). At the clip's contact (or the DMG event when no clip plays): an impact
## sprite by size at the contact point (jab 90 px / power 140 / crit 190, our own SVGs in assets/ui/mmaduel/fx), sweat spray on a big
## head shot (14 drops away from the thrower), a short flat white frame over the stage on power (.42) and crit (.62), the ring, the
## arena and the men shaken by the damage (2 + 1.6 x d, +4 on a crit, at most 14 px, 0.3 s), a big CRIT -n in the hurt man's corner
## (x 90 or 1490, never near the men), and a knockdown: the clip at 0.3x for 0.6 s and a push-in to 1.14 on the contact (0.26 s,
## held 1.5 s). No glow. u = the screen (PunchersChance): u.fxl (the layer over the stage), u.art, u.stage, u.mat, u.arena, u.speed.

const K := preload("res://scripts/ui/mmaduel/PCKit.gd")
const ART := preload("res://scripts/ui/mmaduel/PCArt.gd")
const FX := "res://assets/ui/mmaduel/fx/"


static func spd(u) -> float:
	return maxf(1.0, float(u.speed))


static func size_of(d: int, crit: bool) -> String:
	return "crit" if crit else ("power" if d >= 3 else "jab")


static func _sprite(u, file: String, c: Vector2, px: float) -> TextureRect:
	var t := TextureRect.new()
	t.texture = load(FX + file + ".svg")
	t.expand_mode = TextureRect.EXPAND_IGNORE_SIZE
	t.stretch_mode = TextureRect.STRETCH_SCALE
	t.size = Vector2(px, px)
	t.position = c - t.size / 2.0
	t.pivot_offset = t.size / 2.0
	t.mouse_filter = Control.MOUSE_FILTER_IGNORE
	u.fxl.add_child(t)
	return t


## the contact point in frame px for the man hit and the zone (the rendered man standing, the stick men on the mat)
static func contact(u, s: Dictionary, victim: int, zone: String) -> Vector2:
	if s.ground != null:
		return u.mat.contact(victim, zone) + Vector2(0, 150)
	if s.kd != null:
		return Vector2(960, 420)
	return ART.contact_at(s, u.human, victim, zone)


## the first damage the card resolving at log event i does to the man hit; with its crit / knockdown (hitfx.mjs slotHit)
static func slot_hit(log: Array, i: int) -> Dictionary:
	var p: int = log[i].p
	var crit := false
	for j in range(i + 1, log.size()):
		var e: Dictionary = log[j]
		if e.t in ["SLOT", "END", "ROUND_END", "OVER"]:
			return {}
		if e.t == "CRIT":
			crit = true
		if e.t == "DMG" and e.p == p:
			if not int(e.d) > 0:
				return {}
			var kd := false
			for k in range(j + 1, log.size()):
				if log[k].t in ["SLOT", "END", "ROUND_END"]:
					break
				if log[k].t == "KNOCKDOWN":
					kd = true
			return {"j": j, "victim": 1 - p, "zone": str(e.z), "d": int(e.d), "crit": crit, "kd": kd}
	return {}


static func impact(u, s: Dictionary, victim: int, zone: String, d: int, crit: bool) -> Vector2:
	var pt: Vector2 = contact(u, s, victim, zone)
	var sz: String = size_of(d, crit)
	var px: float = {"jab": 90.0, "power": 140.0, "crit": 190.0}[sz]
	var im := _sprite(u, "impact_" + sz, pt, px)
	im.rotation = deg_to_rad(randf_range(-30.0, 30.0))
	im.scale = Vector2(0.35, 0.35)
	var dur: float = (0.22 if sz == "jab" else 0.32) / spd(u)
	var tw: Tween = im.create_tween()
	tw.tween_property(im, "scale", Vector2(1.08, 1.08), dur * 0.45)
	tw.tween_property(im, "scale", Vector2(1.2, 1.2), dur * 0.55)
	tw.parallel().tween_property(im, "modulate:a", 0.0, dur * 0.55)
	tw.tween_callback(im.queue_free)
	if zone == "HEAD" and sz != "jab":
		sweat(u, pt, victim)
	if sz != "jab":
		frame(u, 0.62 if crit else 0.42)
	shake(u, minf(14.0, 2.0 + d * 1.6 + (4.0 if crit else 0.0)))
	if crit:
		crit_number(u, victim, d)
	return pt


static func sweat(u, pt: Vector2, victim: int) -> void:
	var away: float = -1.0 if victim == u.human else 1.0
	for i in 14:
		var a: float = deg_to_rad(randf_range(-60.0, 40.0))
		var r: float = randf_range(60.0, 170.0)
		var dr := _sprite(u, "sweat_drop", pt, 21)
		dr.size = Vector2(16, 21)
		dr.position = pt - Vector2(8, 10)
		var s: float = randf_range(0.5, 1.2)
		dr.scale = Vector2(s, s)
		var to: Vector2 = dr.position + Vector2(away * cos(a) * r, sin(a) * r - 20 + 40)
		var tw: Tween = dr.create_tween().set_parallel(true)
		var dur: float = randf_range(0.42, 0.58) / spd(u)
		tw.tween_property(dr, "position", to, dur).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		tw.tween_property(dr, "modulate:a", 0.0, dur)
		tw.chain().tween_callback(dr.queue_free)


## the flat white impact frame over the stage
static func frame(u, op: float) -> void:
	var f := ColorRect.new()
	f.color = Color(1, 1, 1, op)
	f.position = Vector2(0, 150)
	f.size = Vector2(1920, 490)
	f.mouse_filter = Control.MOUSE_FILTER_IGNORE
	u.fxl.add_child(f)
	var tw: Tween = f.create_tween()
	tw.tween_interval(0.055 / spd(u))
	tw.tween_property(f, "color:a", 0.0, 0.18)
	tw.tween_callback(f.queue_free)


static func layers(u) -> Array:
	var out: Array = []
	for n in [u.art, u.arena, u.stage, u.mat]:
		if n != null and is_instance_valid(n):
			out.append(n)
	return out


static func shake(u, amp: float) -> void:
	if u.reduced_motion():
		return
	for n in layers(u):
		var base: Vector2 = n.get_meta("base", n.position)
		n.set_meta("base", base)
		var tw: Tween = n.create_tween()
		var dur: float = 0.3 / spd(u)
		for k in [[0.15, Vector2(amp, -amp * 0.5)], [0.2, Vector2(-amp * 0.8, amp * 0.4)], [0.2, Vector2(amp * 0.5, amp * 0.3)], [0.2, Vector2(-amp * 0.3, 0)], [0.25, Vector2.ZERO]]:
			tw.tween_property(n, "position", base + k[1], dur * k[0])


static func crit_number(u, victim: int, d: int) -> void:
	var left: bool = victim == u.human
	var c := Control.new()
	c.position = Vector2(90 if left else 1490, 480)
	c.size = Vector2(340, 180)
	c.pivot_offset = c.size / 2.0
	c.rotation = deg_to_rad(-6)
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	u.fxl.add_child(c)
	var sm := K.lab(c, "CRIT", Vector2(0, 0), Vector2(340, 44), "b", 44, Color.WHITE, 1)
	var big := K.lab(c, "-" + str(d), Vector2(0, 36), Vector2(340, 140), "b", 150, Color("#ffd33d"), 1)
	for l in [sm, big]:
		l.add_theme_constant_override("outline_size", 10)
		l.add_theme_color_override("font_outline_color", Color("#0b0f17"))
	c.scale = Vector2(2.4, 2.4)
	c.modulate.a = 0.0
	var dur: float = 1.0 / spd(u)
	var tw: Tween = c.create_tween()
	tw.tween_property(c, "scale", Vector2(0.92, 0.92), dur * 0.14)
	tw.parallel().tween_property(c, "modulate:a", 1.0, dur * 0.14)
	tw.tween_property(c, "scale", Vector2.ONE, dur * 0.08)
	tw.tween_interval(dur * 0.58)
	tw.tween_property(c, "position:y", c.position.y - 26, dur * 0.2)
	tw.parallel().tween_property(c, "modulate:a", 0.0, dur * 0.2)
	tw.tween_callback(c.queue_free)


## a knockdown: the clip slows to 0.3x for 0.6 s and the camera pushes in on the contact, then eases back
static func knockdown_moment(u, pt: Vector2) -> void:
	if u.reduced_motion():
		return
	var ring = u.art.ring
	if ring != null and ring.pace > 0.0:
		var was: float = ring.pace
		ring.pace = was / 0.3
		u.get_tree().create_timer(0.6).timeout.connect(func(): if is_instance_valid(ring): ring.pace = was)
	push(u, pt, 1.14, 0.26, 1.5 / spd(u))


## a slow camera move: scale k toward pt over s seconds, hold, return (hold 0 = until release)
static func push(u, pt: Vector2, k: float, s: float, hold: float) -> void:
	for n in layers(u):
		n.pivot_offset = pt - n.position
		var tw: Tween = n.create_tween()
		tw.tween_property(n, "scale", Vector2(k, k), s).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		if hold > 0.0:
			tw.tween_interval(hold)
			tw.tween_property(n, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)


static func release(u) -> void:
	for n in layers(u):
		var tw: Tween = n.create_tween()
		tw.tween_property(n, "scale", Vector2.ONE, 0.5).set_trans(Tween.TRANS_SINE).set_ease(Tween.EASE_IN_OUT)


## one hit's effects (play.mjs fireHit)
static func fire(u, s: Dictionary, hj: Dictionary) -> void:
	var pt: Vector2 = impact(u, s, int(hj.victim), str(hj.zone), int(hj.d), bool(hj.crit))
	if hj.kd:
		u.decor.kdFx = true
		knockdown_moment(u, pt)
		u.arena.flash_crowd(10, 0.9)
	elif hj.crit:
		u.arena.flash_crowd(4, 0.5)
