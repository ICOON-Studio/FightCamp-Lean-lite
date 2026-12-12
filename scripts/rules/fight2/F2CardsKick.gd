extends RefCounted
## Kickboxing card hooks.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
static func has_hook(id: String, hook: String) -> bool:
	match hook:
		"can": return ["low-kick","teep","roundhouse","head-kick","switch-stance","short-knee","elbow","question-mark-kick","thai-clinch","kick-off-the-jab"].has(id)
		"price": return ["head-kick","elbow"].has(id)
		"attack": return ["low-kick","teep","roundhouse","head-kick","short-knee","elbow","question-mark-kick"].has(id)
		"use": return ["switch-stance","thai-clinch","kick-off-the-jab","conditioned-shins"].has(id)
		"stops": return ["check","lean-back"].has(id)
		"clean": return ["check","lean-back"].has(id)
		"land": return ["low-kick","teep","roundhouse","elbow"].has(id)
	return false
static func can(id: String, s: Dictionary, w: String, c: Dictionary):
	if id == "switch-stance": return F2Cards.feet_only(s)
	if id in ["head-kick","question-mark-kick"] and s.ground != null: return "Only on the feet."
	if id == "elbow": return "" if s.ground != null else F2Cards.near(s, ["close"])
	if id == "short-knee":
		if s.ground != null: return "" if F2Fight.top(s,w) and F2Fight.place(s) >= 1 else "On the ground it needs side control."
		return F2Cards.near(s, ["close"])
	if id == "thai-clinch":
		if s.ground != null: return "Only on the feet."
		return F2Cards.near(s, ["mid","close"])
	if id == "kick-off-the-jab":
		if s.ground != null: return "Only on the feet."
		for pile in [s.f[w].pile,s.f[w].disc]:
			for card in pile:
				if F2Cards.card_data(card.id).get("kind", "") == "kick": return ""
		return "No kick left in your piles."
	if id == "teep" and s.ground != null:
		return "" if F2Fight.under(s,w) else "From on top there is nobody to push off."
	if id == "roundhouse" and s.ground != null: return F2Cards.on_top(s,w)
	if id == "low-kick": return F2Cards.near(s,["mid"])
	if id in ["teep"]: return F2Cards.near(s,["long","mid"])
	if id in ["roundhouse","head-kick","question-mark-kick"]: return F2Cards.near(s,["mid"])
	return ""
static func price(id: String, s: Dictionary, w: String, n: int, c: Dictionary) -> int:
	if id == "head-kick": return n - int(s.f[F2Fight.other(w)].dead)
	if id == "elbow": return F2Cards.low_cost(s,w,n,c)
	return n
static func kind(id: String, s: Dictionary, w: String, c: Dictionary) -> String:
	return str(F2Cards.card_data(id).get("kind", ""))
static func attack(id: String, s: Dictionary, w: String, c: Dictionary) -> Dictionary:
	var g: bool = s.ground != null
	var f: Dictionary = s.f[w]
	var v: Dictionary = s.f[F2Fight.other(w)]
	match id:
		"low-kick": return {"kind":"kick","zone":"legs","dmg":1} if g else {"kind":"kick","zone":"legs","dmg":int(s.R.lowKick)}
		"teep": return {"kind":"escape"} if g else {"kind":"kick","zone":"body","dmg":1}
		"roundhouse": return {"kind":"knee","zone":"body","dmg":3} if g else {"kind":"kick","zone":"body","dmg":4 if c.up else 3}
		"head-kick": return {"kind":"kick","zone":"head","dmg":7 if c.up else 6}
		"short-knee": return {"kind":"knee","zone":"body","dmg":3 if g else (4 if s.clinch != null else 2) + (1 if c.up else 0)}
		"elbow": return F2Cards.below(s,w) if F2Fight.under(s,w) else {"kind":"elbow","zone":"head","dmg":3}
		"question-mark-kick": return {"kind":"kick","zone":"head","hint":"legs","trick":true,"dmg":6 if c.up else 5}
	return {}
static func use(id: String, s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	match id:
		"switch-stance":
			f.t.kickFree = true
			if c.up: F2Fight.draw(s,w,1)
		"thai-clinch":
			F2Fight.tie(s,w)
			f.thai = true
			for source in ["pile","disc"]:
				var pile: Array = f[source]
				var i: int = -1
				for j in pile.size():
					if pile[j].id == "short-knee": i = j; break
				if i >= 0:
					var card: Dictionary = pile[i]; pile.remove_at(i); card.off = 0; f.hand.append(card)
					F2Fight.logev(s,{"t":"fetch","w":w,"id":card.id,"from":source}); break
			F2Fight.gain(s,F2Fight.other(w),-1,"squeeze")
			if c.up: F2Fight.gain(s,w,1,"card")
		"kick-off-the-jab":
			var ids: Array = []
			for pile in [f.pile,f.disc]:
				for card in pile:
					if F2Cards.card_data(card.id).get("kind", "") == "kick": ids.append(card.u)
			F2Fight.ask(s,w,"kick",ids)
			if s.pend != null: s.pend.off = 2 if c.up else 1
		"conditioned-shins": f.powers.shins = 1
static func stops(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> bool:
	var strike: bool = F2Cards.is_strike(p)
	if id == "check":
		return (p.kind == "kick" and p.get("zone") != "head") or (int(s.R.kickUnder) != 0 and F2Fight.under(s,w) and (p.kind == "pass" or (strike and p.get("zone") == "body")))
	if id == "lean-back":
		return (s.ground == null and p.kind in ["punch","kick"] and p.get("zone") == "head") or (int(s.R.kickUnder) != 0 and F2Fight.under(s,w) and strike and p.get("zone") == "head")
	return false
static func clean(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary) -> void:
	if id == "check":
		if p.kind != "kick": return
		var n: int = F2Fight.mark(s,str(p.by),"dead",2 if c.up else 1)
		if int(s.f[w].powers.get("shins",0)) != 0 and n != 0: F2Fight.gain(s,w,n,"shins")
	elif id == "lean-back":
		if s.ground == null and s.clinch == null and s.range != "long":
			s.range = "long"; F2Fight.logev(s,{"t":"step","w":w,"d":"lean","range":"long"})
		if c.up: F2Fight.draw(s,w,1)
static func land(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	var v: Dictionary = s.f[F2Fight.other(w)]
	match id:
		"low-kick":
			var n: int = F2Fight.mark(s,F2Fight.other(w),"dead",2 if p.get("up",false) else 1)
			if int(s.f[w].powers.get("shins",0)) != 0: F2Fight.gain(s,w,maxi(1,n),"shins")
		"teep":
			if s.ground != null: F2Fight.get_up(s,w); return
			s.range = "mid" if s.range == "close" else "long"
			v.next.dear = 1
			F2Fight.logev(s,{"t":"push","w":F2Fight.other(w),"range":s.range})
			if p.get("up",false): F2Fight.draw(s,w,1)
		"roundhouse":
			if s.ground == null: F2Fight.mark(s,F2Fight.other(w),"wind",1)
		"elbow":
			if p.get("below",false): F2Cards.room(s,w,1); return
			v.cut = int(v.cut)+1 if p.get("up",false) else 1
			F2Fight.logev(s,{"t":"cut","w":F2Fight.other(w),"n":v.cut})
			if s.ground == null and s.clinch == null and s.over == null:
				s.range = "mid"; F2Fight.logev(s,{"t":"push","w":F2Fight.other(w),"range":"mid","why":"elbow"})
static func on_stop(id: String, s: Dictionary, w: String, p: Dictionary) -> void:
	return
static func soft(id: String, s: Dictionary, w: String, p: Dictionary, c: Dictionary): return false
