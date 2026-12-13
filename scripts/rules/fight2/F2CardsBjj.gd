extends RefCounted
## Brazilian jiu-jitsu card hooks.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
static func has_hook(id: String, hook: String) -> bool:
	match hook:
		"can": return ["trip","armbar","triangle","squeeze","rubber-guard","back-take","choke","switch-the-attack"].has(id)
		"price": return ["armbar","triangle"].has(id)
		"attack": return ["trip","armbar","triangle","squeeze","back-take","choke"].has(id)
		"use": return ["angle","patience","switch-the-attack","rubber-guard"].has(id)
		"stops": return ["pull-guard","hip-escape","post-and-frame"].has(id)
		"soft": return ["post-and-frame"].has(id)
		"clean": return ["pull-guard","hip-escape"].has(id)
		"land": return ["trip","armbar","triangle","squeeze","back-take","choke"].has(id)
		"on_stop": return ["trip","armbar","triangle"].has(id)
	return false
static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	var other: Dictionary = s.f[F2Fight.other(w)]
	if id == "trip":
		if s.ground != null: return "" if F2Fight.under(s,w) else "A sweep only works from underneath."
		return F2Cards.near(s,["close"])
	if id == "armbar": return F2Cards.near(s,["close"])
	if id == "triangle":
		if s.ground != null:
			if F2Fight.under(s,w) or (int(s.R.topTri) != 0 and F2Fight.place(s) >= 1): return ""
			return "From on top you need side control or better." if int(s.R.topTri) != 0 else "Only from underneath."
		var distance: String = F2Cards.near(s,["close"])
		if distance != "": return distance
		if other.shotLast or s.clinch == w: return ""
		return "Only when he shot at you on his last turn, or when you hold him in the clinch."
	if id == "squeeze": return "" if s.ground != null else F2Cards.near(s,["close"])
	if id == "rubber-guard": return "" if s.ground != null else "Only on the ground."
	if id == "back-take":
		if s.ground != null: return "You already have his back." if F2Fight.top(s,w) and s.ground.place == "back" else ""
		return F2Cards.near(s,["close"])
	if id == "choke": return F2Cards.near(s,["close"])
	if id == "switch-the-attack":
		if s.f[w].t.get("switched",false): return "Once a turn."
		return "" if not s.f[w].disc.is_empty() else "Your discard pile is empty."
	return ""
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	if id == "armbar" and s.ground != null and s.f[w].t.get("free_armbar",false): return 0
	if id == "triangle" and s.ground != null and s.f[w].t.get("free_triangle",false): return 0
	return n
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	var g: bool = s.ground != null
	match id:
		"trip": return "sweep" if g else "shot"
		"armbar","squeeze": return "hold" if g else "clinch"
		"triangle","choke": return "hold"
		"back-take":
			if not g: return "clinch"
			return "sweep" if F2Fight.under(s,w) else "pass"
	return ""
static func _hold(n: int, chain: bool = false) -> Dictionary:
	var p: Dictionary = {"kind":"hold","hint":"hold","lock":n}
	if chain: p.chain = true
	return p
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var g: bool = s.ground != null
	var under: bool = F2Fight.under(s,w)
	var v: Dictionary = s.f[F2Fight.other(w)]
	match id:
		"trip": return {"kind":"sweep"} if g else {"kind":"shot","hint":"shot"}
		"armbar": return _hold(3 if c.up else 2,true) if g else {"kind":"clinch"}
		"triangle":
			var lock_n: int = (3 if c.up else 2) if g else 1
			return _hold(lock_n,g)
		"squeeze": return _hold(1 + (1 if v.breath <= 3 else 0) + (2 if c.up else 0)) if g else {"kind":"clinch"}
		"back-take":
			if not g: return {"kind":"clinch"}
			return {"kind":"sweep"} if under else {"kind":"pass"}
		"choke":
			var lock: int = (5 if c.up else 4) if g and s.ground.place == "back" and F2Fight.top(s,w) else 2 + (1 if v.lock >= 3 else 0)
			return _hold(lock)
	return {}
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	match id:
		"angle":
			if s.ground != null:
				F2Fight.add_lock(s,F2Fight.other(w),2 if c.up else 1,"angle"); f.t.angle = 1; return
			if s.clinch == null and s.range != "close":
				s.range = "mid" if s.range == "long" else "close"
				F2Fight.logev(s,{"t":"step","w":w,"d":"in","range":s.range})
			F2Fight.draw(s,w,1)
		"patience":
			if F2Fight.under(s,w): F2Fight.gain(s,w,1,"card")
			var ids: Array = []
			for card in f.hand: ids.append(card.u)
			F2Fight.ask(s,w,"throw",ids,true)
			if s.pend != null: s.pend.up = c.up
		"rubber-guard": f.powers.rubber = 1
		"switch-the-attack":
			f.t.switched = true
			var ids2: Array = []
			for card in f.disc:
				if card.id != "switch-the-attack": ids2.append(card.u)
			F2Fight.ask(s,w,"disc",ids2)
			if s.pend != null: s.pend.off = 2 if c.up else 1
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool:
	match id:
		"pull-guard": return (p.kind == "shot" or p.kind == "clinch") and s.ground == null
		"hip-escape":
			if s.ground != null: return F2Fight.under(s,w) and p.kind in ["pass","punch","elbow"]
			return p.kind == "kick" and (p.get("zone") == "legs" or (int(s.R.catch) != 0 and p.get("zone") == "body"))
		"post-and-frame": return F2Fight.is_strike(p)
	return false
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary):
	if id == "post-and-frame":
		p.less = 3 if c.up else 2
		if F2Fight.under(s,w): F2Fight.add_lock(s,str(p.by),1,"frame")
		return true
	return false
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	if id == "pull-guard":
		F2Fight.down(s,str(p.by),"guard","pull")
		F2Fight.add_lock(s,str(p.by),3 if c.up else 2,"pull")
		if s.over == null: F2Fight.draw(s,w,2)
	elif id == "hip-escape":
		if s.ground == null and int(s.R.catch) != 0:
			F2Fight.down(s,w,"guard","catch"); return
		if s.ground != null and s.ground.place != "guard":
			s.ground.place = "guard"
			F2Fight.logev(s,{"t":"ground","w":str(p.by),"place":"guard","why":"hips"})
		if c.up and s.ground != null: F2Fight.add_lock(s,str(p.by),1,"card")
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	var other: String = F2Fight.other(w)
	match id:
		"trip":
			F2Fight.down(s,w,"side" if p.kind == "sweep" or int(s.R.tripSide) != 0 else "guard","sweep" if p.kind == "sweep" else "trip")
			if p.get("up",false): F2Fight.add_lock(s,other,1,"card")
		"armbar":
			if p.kind == "hold": F2Fight.add_lock(s,other,int(p.lock),"hold"); return
			F2Fight.draw(s,w,1); s.f[w].t.shotOff = int(s.f[w].t.get("shotOff",0))+1
		"triangle": F2Fight.add_lock(s,other,int(p.lock),"hold")
		"squeeze":
			if p.kind == "hold": F2Fight.add_lock(s,other,int(p.lock),"hold"); return
			if s.clinch != w: F2Fight.tie(s,w)
			F2Fight.gain(s,other,-2,"squeeze")
		"back-take":
			if p.kind in ["pass","sweep"]: F2Fight.down(s,w,"back","back"); F2Fight.add_lock(s,other,2,"hold"); return
			F2Fight.tie(s,w); _bump(s,w,1); s.f[w].bodyLock = true
		"choke": F2Fight.add_lock(s,other,int(p.lock),"hold")
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	if id == "trip":
		if int(s.R.tripPull) == 0 or p.kind != "shot" or s.ground != null: return
		var f: Dictionary = s.f[w]
		for i in f.hand.size():
			if f.hand[i].id == "pull-guard":
				var pay: int = F2Fight.num(s.R, "pullCost")   # S622: the pulled guard is paid for, and starts at pullLock
				if int(f.breath) < pay: return
				if pay != 0: F2Fight.gain(s,w,-pay,"card")
				var c: Dictionary = f.hand[i]; f.hand.remove_at(i); f.disc.append(c)
				F2Fight.logev(s,{"t":"pull","w":w}); F2Fight.down(s,F2Fight.other(w),"guard","pull")
				F2Fight.add_lock(s,F2Fight.other(w),F2Fight.num(s.R, "pullLock") + (1 if c.up else 0),"pull")
				if s.over == null: F2Fight.draw(s,w,2)
				return
	elif id == "armbar" and p.kind == "hold": s.f[w].t.free_triangle = true
	elif id == "triangle" and p.kind == "hold": s.f[w].t.free_armbar = true
static func _bump(s: Dictionary, w: String, n: int) -> void:
	s.f[w].dmg += n; F2Fight.hurt(s,F2Fight.other(w),n,"body","slam")
