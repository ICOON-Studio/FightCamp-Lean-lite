extends RefCounted
## Wrestling card hooks.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
static func has_hook(id: String, hook: String) -> bool:
	match hook:
		"can": return ["double-leg","single-leg","ground-and-pound","grind","level-change","pass","body-lock","mat-return","cage-pressure","cradle"].has(id)
		"price": return ["ground-and-pound"].has(id)
		"attack": return ["double-leg","single-leg","ground-and-pound","pass","body-lock","mat-return","cradle"].has(id)
		"use": return ["grind","level-change","cage-pressure","heavy-hips"].has(id)
		"stops": return ["sprawl","underhook"].has(id)
		"clean": return ["sprawl","underhook"].has(id)
		"land": return ["double-leg","single-leg","ground-and-pound","pass","body-lock","mat-return","cradle"].has(id)
		"on_stop": return ["single-leg"].has(id)
	return false
static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	if id == "ground-and-pound": return "" if s.ground != null else F2Cards.near(s,["close"])
	if id in ["double-leg","single-leg"]: return "" if s.ground != null else F2Cards.near(s,["mid","close"])
	if id == "pass": return "" if s.ground != null else F2Cards.near(s,["close"])
	if id == "body-lock":
		if s.ground != null:
			if not F2Fight.top(s,w): return F2Cards.on_top(s,w)
			if F2Fight.place(s) < 1: return "You need side control or better."
			if s.ground.place == "back": return "You already have his back."
			return ""
		return F2Cards.near(s,["close"])
	if id == "mat-return": return F2Cards.on_top(s,w) if s.ground != null else F2Cards.near(s,["close"])
	if id == "cradle": return F2Cards.on_top(s,w) if s.ground != null else F2Cards.near(s,["mid","close"])
	if id == "grind": return "" if s.ground != null else F2Cards.near(s,["close"])
	if id == "level-change": return F2Cards.feet_only(s)
	if id == "cage-pressure":
		if s.ground != null: return F2Cards.on_top(s,w)
		return "Too far away: step in first." if s.range == "long" else ""
	return ""
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	return F2Cards.low_cost(s,w,n,c) if id == "ground-and-pound" else n
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	var g: bool = s.ground != null
	match id:
		"double-leg","single-leg":
			if not g: return "shot"
			if F2Fight.under(s,w): return "sweep"
			return "elbow" if F2Fight.place(s) >= 2 else "pass"
		"ground-and-pound":
			if F2Fight.under(s,w): return "elbow"
			return "punch" if g else "knee"
		"pass":
			if F2Fight.under(s,w): return "escape"
			if not g: return "clinch"
			return "elbow" if F2Fight.place(s) >= 2 else "pass"
		"body-lock": return "pass" if g else "clinch"
		"mat-return": return "set" if g else "shot"
		"cradle": return "pass" if g else "shot"
	return ""
static func _shot(extra: Dictionary = {}) -> Dictionary:
	var p: Dictionary = {"kind":"shot","hint":"shot"}
	for key in extra: p[key] = extra[key]
	return p
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var g: bool = s.ground != null
	var under: bool = F2Fight.under(s,w)
	var climbed: bool = g and F2Fight.place(s) >= 2
	match id:
		"double-leg":
			if under: return {"kind":"sweep"}
			if g: return {"kind":"elbow","zone":"head","dmg":2} if climbed else {"kind":"pass"}
			return _shot()
		"single-leg":
			if under: return {"kind":"sweep"}
			if g: return {"kind":"elbow","zone":"head","dmg":1} if climbed else {"kind":"pass"}
			return _shot({"chain":bool(c.up) or not s.f[w].t.get("single",false)})
		"ground-and-pound":
			if under: return F2Cards.below(s,w)
			return {"kind":"punch","zone":"head","dmg":5 if c.up else 4} if g else {"kind":"knee","zone":"body","dmg":2}
		"pass":
			if under: return {"kind":"escape","hint":"shrimp"}
			if g: return {"kind":"elbow","zone":"head","dmg":1} if climbed else {"kind":"pass"}
			return {"kind":"clinch"}
		"body-lock": return {"kind":"pass"} if g else {"kind":"clinch","sure":true}
		"mat-return": return {"kind":"set","sure":true,"hint":"set"} if g else _shot({"slam":5 if s.clinch == w else 3})
		"cradle": return {"kind":"pass"} if g else _shot()
	return {}
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	match id:
		"grind":
			if s.ground == null: F2Fight.gain(s,w,1,"card"); return
			if F2Fight.under(s,w):
				F2Fight.gain(s,w,1,"card"); F2Fight.gain(s,F2Fight.other(w),-2 if c.up else -1,"grind"); return
			F2Fight.gain(s,w,2,"card"); F2Fight.draw(s,w,1); F2Fight.gain(s,F2Fight.other(w),-2 if c.up else -1,"grind")
		"level-change":
			f.t.level = true; f.t.shotOff = int(f.t.get("shotOff",0))+1
			F2Fight.draw(s,w,2 if c.up else 1)
		"cage-pressure":
			s.fence = {"by":w,"turns":1}; F2Fight.logev(s,{"t":"fence","w":w}); F2Fight.draw(s,w,1)
			if c.up: F2Fight.gain(s,w,1,"card")
		"heavy-hips": f.powers.hips = 1
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool:
	if id == "sprawl": return p.kind == "shot" or (p.kind == "escape" and F2Fight.top(s,w))
	if id == "underhook": return ((p.kind == "clinch" or p.kind == "knee") and s.ground == null) or p.kind == "sweep"
	return false
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	if id == "sprawl" and p.kind == "shot": F2Fight.down(s,w,"side" if c.up else "guard","sprawl")
	elif id == "underhook":
		if p.kind != "sweep": F2Fight.tie(s,w)
		if c.up: F2Fight.gain(s,w,1,"card")
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	var other: String = F2Fight.other(w)
	match id:
		"double-leg":
			if p.kind == "sweep": F2Fight.down(s,w,"guard","sweep")
			if p.kind == "pass": F2Fight.up(s,w)
			if p.kind != "shot": return
			F2Fight.down(s,w,"side" if p.get("up",false) else "guard","shot"); _bump(s,w,3)
		"single-leg":
			if p.kind == "pass": F2Fight.up(s,w)
			elif p.kind == "sweep": F2Fight.down(s,w,"guard","sweep")
			elif p.kind == "shot": F2Fight.down(s,w,"guard","shot"); _bump(s,w,1)
		"ground-and-pound":
			if p.get("below",false): F2Cards.room(s,w,1)
		"pass":
			if p.kind == "escape":
				var i: int = F2Fight.place(s)
				if i == 0: F2Cards.room(s,w,2)
				else:
					s.ground.place = "mount" if i == 3 else "side" if i == 2 else "guard"
					F2Fight.logev(s,{"t":"ground","w":other,"place":s.ground.place,"why":"shrimp"})
				return
			if p.kind == "pass": F2Fight.up(s,w)
			if p.kind != "clinch": F2Fight.draw(s,w,1); return
			var answers: Array = []
			for card in s.f[other].hand:
				if F2Cards.card_data(card.id).type == "Answer": answers.append(card)
			if answers.is_empty(): F2Fight.logev(s,{"t":"snap","w":other,"id":null}); return
			var index: int = F2Fight.rand_int(s,answers.size())
			var card: Dictionary = answers[index]
			s.f[other].hand.remove_at(s.f[other].hand.find(card)); s.f[other].disc.append(card)
			F2Fight.logev(s,{"t":"snap","w":other,"id":card.id})
		"body-lock":
			if p.kind == "pass": F2Fight.down(s,w,"back","back"); return
			F2Fight.tie(s,w); s.f[w].bodyLock = true; s.f[w].t.shotOff = int(s.f[w].t.get("shotOff",0))+1
		"mat-return":
			if p.kind == "set": s.f[w].matReturn = true; F2Fight.logev(s,{"t":"wait","w":w}); return
			F2Fight.down(s,w,"side","slam"); _bump(s,w,int(p.slam)+(1 if p.get("up",false) else 0))
		"cradle":
			if p.kind == "shot": F2Fight.down(s,w,"side","shot"); F2Fight.draw(s,w,1); return
			if F2Fight.place(s) < 1: F2Fight.up(s,w); F2Fight.draw(s,w,1); return
			var n: int = 4 if p.get("up",false) else 3
			s.f[other].next.cradle = n; F2Fight.logev(s,{"t":"cradle","w":other,"n":n})
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	if id != "single-leg" or p.kind != "shot" or not p.get("chain",false): return
	var f: Dictionary = s.f[w]
	for i in f.disc.size():
		if int(f.disc[i].u) == int(p.u):
			var c: Dictionary = f.disc[i]; f.disc.remove_at(i); c.off = 0; f.hand.append(c); f.t.single = true
			F2Fight.logev(s,{"t":"return","w":w,"id":c.id}); return
static func _bump(s: Dictionary, w: String, n: int) -> void:
	s.f[w].dmg += n
	F2Fight.hurt(s,F2Fight.other(w),n,"body","slam")
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary): return false
