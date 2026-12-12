extends RefCounted
## Action, attack resolution and choice flow; mirrors fight.mjs act/play/offer/answer/stopped/land/pick.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")
const F2Cards = preload("res://scripts/rules/fight2/F2Cards.gd")
const WRESTLE := {"shot":["Resist","Resist hard","Go down","to stay on your feet"],"clinch":["Push him off","Push him hard","Let him hold you","to stay free"],"grip":["Fight his grip","Fight it hard","Let him lock his hands","to break his grip"],"escape":["Hold him down","Hold him hard","Let him up","to keep him down"],"pass":["Block him","Block him hard","Let him past","to keep him there"],"sweep":["Keep your balance","Fight the roll","Let him roll you","to stay on top"]}
const HINT := {"punch":"head","kick":"legs","knee":"body","elbow":"head","shot":"shot","clinch":"clinch","hold":"hold","pass":"pass","sweep":"sweep","escape":"escape","feint":"feint"}

static func options(s: Dictionary) -> Array:
	if s.phase == "over":
		return []
	var w: String = F2Fight.actor(s)
	var f: Dictionary = s.f[w]
	var out: Array = []
	if s.phase == "pick":
		for u in s.pend.from:
			out.append({"k":"pick","u":u})
		if s.pend.done:
			out.append({"k":"done"})
		return out
	if s.phase == "answer":
		var p: Dictionary = s.pend
		if p.kind == "feint":
			if int(f.breath) >= int(p.pay):
				out.append({"k":"pay"})
			out.append({"k":"take"})
			return out
		if not p.get("sure", false):
			for c in f.hand:
				if F2Fight.answer_why(s, w, c) == null:
					out.append({"k":"answer","u":c.u})
			if F2Fight.cover_cost(s) <= int(f.breath):
				out.append({"k":"cover"})
			if F2Fight.wrestled(p) and int(s.R.hardCost) <= int(f.breath):
				out.append({"k":"hard"})
		out.append({"k":"take"})
		return out
	for c in f.hand:
		if F2Fight.blocked(s, w, c) == null:
			out.append({"k":"card","u":c.u})
	if int(f.t.get("cradle", 0)) != 0:
		if int(f.breath) >= int(f.t.cradle):
			out.append({"k":"uncradle"})
	elif s.ground == null:
		if s.clinch != null and int(f.breath) >= 2 + int(f.dead):
			out.append({"k":"break"})
		if s.clinch == null and int(f.breath) >= F2Fight.step_cost(s, w):
			if s.range != "close" and f.t.get("step") != "out":
				out.append({"k":"in"})
			if s.range != "long" and f.t.get("step") != "in" and not (s.fence != null and s.fence.by != w):
				out.append({"k":"out"})
	elif F2Fight.top(s, w):
		if int(f.breath) >= F2Fight.letup_cost(s, w):
			out.append({"k":"letup"})
	elif int(f.breath) >= F2Fight.getup_cost(s, w):
		out.append({"k":"getup"})
	out.append({"k":"end"})
	return out

static func act(s: Dictionary, o: Dictionary) -> Dictionary:
	var w: String = F2Fight.actor(s)
	var f: Dictionary = s.f[w]
	if s.phase == "over":
		return s
	var legal: bool = false
	for option in options(s):
		if option.get("k") == o.get("k") and option.get("u") == o.get("u"):
			legal = true
			break
	if not legal:
		return s
	if s.phase == "pick":
		return pick(s, w, o)
	if s.phase == "answer":
		return answer(s, w, o)
	if o.k == "end":
		F2Fight.end_turn(s, "stop")
		return s
	if o.k == "card":
		var c: Dictionary = _find_uid(f.hand, int(o.u))
		play(s, w, c)
		return s
	if o.k == "in" or o.k == "out":
		var ranges: Array = ["close", "mid", "long"]
		var index: int = ranges.find(s.range) + (-1 if o.k == "in" else 1)
		F2Fight.gain(s, w, -F2Fight.step_cost(s, w), "step")
		s.range = ranges[index]
		f.t.step = o.k
		F2Fight.logev(s, {"t":"step","w":w,"d":o.k,"range":s.range})
	elif o.k == "break":
		F2Fight.gain(s, w, -2 - int(f.dead), "break")
		s.clinch = null
		s.range = "mid"
		F2Fight.logev(s, {"t":"free","w":w})
	elif o.k == "uncradle":
		F2Fight.gain(s, w, -F2Fight.num(f.t, "cradle"), "cradle")
		f.t.cradle = 0
		F2Fight.logev(s, {"t":"uncradle","w":w})
	elif o.k == "letup":
		var let_cost: int = F2Fight.letup_cost(s, w)
		if let_cost:
			F2Fight.gain(s, w, -let_cost, "letup")
			F2Fight.logev(s, {"t":"tear","w":w,"cost":let_cost})
		F2Fight.stand(s, "mid", "tear" if let_cost else "letup", w)
	elif o.k == "getup":
		var get_cost: int = F2Fight.getup_cost(s, w)
		F2Fight.gain(s, w, -get_cost, "getup")
		F2Fight.logev(s, {"t":"try","w":w,"cost":get_cost})
		var sure: bool = bool(f.t.get("buck", false))
		f.t.buck = false
		f.t.room = 0
		offer(s, w, {"kind":"escape","card":null,"paid":get_cost,"sure":sure})
	return s

static func play(s: Dictionary, w: String, c: Dictionary) -> void:
	var f: Dictionary = s.f[w]
	var d: Dictionary = F2Cards.card_data(c.id)
	var paid: int = F2Fight.cost(s, w, c)
	var kind: String = F2Fight.kind_of(s, w, c)
	f.hand.remove_at(f.hand.find(c))
	f.breath -= paid
	var played: Dictionary = {"t":"play","w":w,"id":c.id,"u":c.u,"cost":paid,"breath":f.breath,"where":F2Fight.where(s, w)}
	if kind != "":
		played.kind = kind   # the page's log has no kind for a card that is not an attack
	F2Fight.logev(s, played)
	f.t.cards = F2Fight.num(f.t, "cards") + 1
	f.t.calm = false
	f.t.step = null
	if d.art != f.art and d.art != "any":
		f.t.second = true
	if d.type == "Attack":
		if kind == "punch" and int(f.t.get("free", 0)) != 0:
			f.t.free -= 1
		if kind == "kick":
			f.t.kickFree = false
		if int(s.R.dearOnce) != 0:
			f.t.dear = 0
	if d.get("once", false) or d.type == "Power":
		f.gone.append(c)
	else:
		f.disc.append(c)
	c.erase("off")
	if d.type == "Attack":
		offer(s, w, F2Cards.attack(c.id, s, w, c), c, paid)
	else:
		F2Cards.use(c.id, s, w, c)

static func offer(s: Dictionary, w: String, p: Dictionary, c: Dictionary = {}, paid: int = 0) -> void:
	var f: Dictionary = s.f[w]
	var other: String = F2Fight.other(w)
	p.by = w
	p.card = c.id if not c.is_empty() else null
	p.u = c.u if not c.is_empty() else 0
	p.up = c.get("up", false) if not c.is_empty() else false
	if not p.has("paid") or p.paid == null:
		p.paid = paid
	if p.get("hint", "") == null or p.get("hint", "") == "":
		if p.get("zone", "") != null and p.get("zone", "") != "":
			p.hint = p.zone
		elif p.kind == "clinch" and s.clinch == w:
			p.hint = "grip"
		else:
			p.hint = HINT.get(p.kind, "")
	if p.has("dmg"):
		if f.t.get("level", false) and p.kind == "punch":
			p.dmg += 2
			f.t.level = false
			f.t.shotOff = maxi(0, int(f.t.get("shotOff", 0)) - 1)
		if not c.is_empty() and int(F2Cards.card_data(c.id).cost) >= 3:
			p.dmg += maxi(0, floori(float(F2Fight.attr(f, "power") - 4) / float(s.R.pow)))
		if F2Fight.top(s, w):
			p.dmg += mini(2, F2Fight.place(s)) + (1 if int(f.powers.get("hips", 0)) != 0 else 0)
		if F2Fight.under(s, other) and int(s.f[other].powers.get("rubber", 0)) != 0:
			p.dmg = maxi(0, int(p.dmg) - 1)
		if F2Fight.under(s, w) and not p.get("below", false) and int(p.dmg) > 1:
			p.dmg = maxi(1, int(p.dmg) - int(s.R.underHit))
	if (p.kind == "punch" or (s.ground != null and F2Fight.is_strike(p))) and f.t.get("feint", false):
		p.sure = true
		f.t.feint = false
	if p.kind == "kick" and F2Fight.has(f, "Sniper") and s.range == "long" and not f.t.get("sniped", false):
		p.sure = true
		f.t.sniped = true
	if p.kind == "shot":
		f.t.shot = true
		if not c.is_empty():
			if f.t.get("level", false):
				f.t.level = false
			f.t.shotOff = 0
		if s.clinch == w and f.get("bodyLock", false):
			p.sure = true
			f.bodyLock = false
	if p.kind == "hold" and int(f.t.get("angle", 0)) != 0:
		p.dearDef = int(p.get("dearDef", 0)) + int(f.t.angle)
		f.t.angle = 0
	if p.hint != "feint" and p.get("sure", false):
		F2Fight.logev(s, {"t":"sure","w":w,"kind":p.kind})
	s.pend = p
	s.phase = "answer"
	if p.get("sure", false):
		s.phase = "main"
		s.pend = null
		land(s, p)

static func answer(s: Dictionary, w: String, o: Dictionary) -> Dictionary:
	var p: Dictionary = s.pend
	var f: Dictionary = s.f[w]
	var attacker: String = F2Fight.other(w)
	s.phase = "main"
	s.pend = null
	if p.kind == "feint":
		if o.k == "pay":
			F2Fight.gain(s, w, -int(p.pay), "feint")
			F2Fight.logev(s, {"t":"feint","w":w,"paid":true,"buck":bool(p.get("buck", false))})
		else:
			s.f[attacker].t["buck" if p.get("buck", false) else "feint"] = true
			F2Fight.logev(s, {"t":"feint","w":w,"paid":false,"buck":bool(p.get("buck", false))})
		return s
	if o.k == "cover" or o.k == "hard":
		var hard: bool = o.k == "hard"
		var cover: int = int(s.R.hardCost) if hard else F2Fight.cover_cost(s, p)
		f.breath -= cover
		F2Fight.logev(s, {"t":"cover","w":w,"kind":p.kind,"cost":cover,"hard":hard})
		if F2Fight.is_strike(p):
			p.less = int(s.R.guard)
			land(s, p)
		elif p.kind == "hold" or F2Fight.rand_int(s, 100) < F2Fight.hold_pct(s, hard, p):
			stopped(s, p, {}, false)
		else:
			land(s, p)
		return s
	if o.k == "answer":
		var c: Dictionary = _find_uid(f.hand, int(o.u))
		var d: Dictionary = F2Cards.card_data(c.id)
		var paid: int = F2Fight.cost(s, w, c)
		f.hand.remove_at(f.hand.find(c))
		f.disc.append(c)
		f.breath -= paid
		F2Fight.logev(s, {"t":"answer","w":w,"id":c.id,"u":c.u,"cost":paid,"at":F2Fight.where(s, w)})
		if not F2Cards.stops(c.id, s, w, p, c):
			if p.get("trick", false):
				p.crit = true
			F2Fight.logev(s, {"t":"fooled","w":w,"id":c.id,"trick":bool(p.get("trick", false))})
			land(s, p)
			return s
		if F2Cards.has_hook(c.id, "soft") and F2Cards.soft(c.id, s, w, p, c) != false:
			p.soft = true
			if s.over == null:
				land(s, p)
			return s
		var pct: int = 100 if d.get("sure", false) else F2Fight.stop_pct(s, w)
		var ok: bool = F2Fight.rand_int(s, 100) < pct
		if not ok:
			F2Fight.logev(s, {"t":"late","w":w,"id":c.id,"at":F2Fight.where(s, w)})
			land(s, p)
			return s
		stopped(s, p, c, not p.get("chain", false))
		return s
	F2Fight.logev(s, {"t":"take","w":w})
	land(s, p)
	return s

static func stopped(s: Dictionary, p: Dictionary, c: Dictionary, clean: bool) -> void:
	var attacker: String = p.by
	var defender: String = F2Fight.other(attacker)
	var f: Dictionary = s.f[attacker]
	F2Fight.logev(s, {"t":"stop","w":defender,"by":c.id if not c.is_empty() else null,"card":p.card,"kind":p.kind,"clean":clean,"at":F2Fight.where(s, attacker)})
	if p.kind == "punch":
		f.rhythm = 0
	if int(f.powers.get("trick", 0)) != 0 and f.t.get("trick") != s.n:
		f.t.trick = s.n
		F2Fight.draw(s, attacker, int(f.powers.trick))
		F2Fight.gain(s, attacker, 1, "trick")
	if p.kind == "shot" and F2Fight.has(f, "Chain Wrestler") and not f.t.get("chainW", false):
		f.t.chainW = true
		F2Fight.gain(s, attacker, 2, "chain")
		clean = false
	if p.kind == "escape" and int(s.f[defender].powers.get("hips", 0)) != 0:
		F2Fight.gain(s, defender, 1, "hips")
	if p.get("card") != null and F2Cards.has_hook(str(p.card), "on_stop"):
		F2Cards.on_stop(str(p.card), s, attacker, p)
	if not c.is_empty() and F2Cards.has_hook(c.id, "clean") and (clean or F2Cards.card_data(c.id).get("always", false)):
		F2Cards.clean(c.id, s, defender, p, c)
	if clean and s.over == null:
		F2Fight.end_turn(s, "stopped")

static func land(s: Dictionary, p: Dictionary) -> void:
	var attacker: String = p.by
	var defender: String = F2Fight.other(attacker)
	var f: Dictionary = s.f[attacker]
	var victim: Dictionary = s.f[defender]
	var card_id: String = str(p.get("card", ""))
	if p.has("dmg"):
		var n: int = int(p.dmg)
		var crit: bool = F2Fight.rand_int(s, 100) < F2Fight.crit_pct(s, p)
		if crit:
			n = ceili(float(n) * 1.5)
		var less: int = int(p.get("less", 0))
		n = maxi(0, n - less)
		F2Fight.logev(s, {"t":"hit","w":attacker,"card":p.get("card"),"dmg":n,"zone":p.zone,"crit":crit and n > 0,"less":less,"kind":p.kind,"at":F2Fight.where(s, attacker)})
		if n <= 0 and p.get("soft", false):
			f.t.last = p.get("card")
			f.rhythm = 0
			return
		if n > 0:
			f.dmg += n
			F2Fight.hurt(s, defender, n, str(p.zone), "hit")
			if s.over != null:
				return
		f.t.landed = F2Fight.num(f.t, "landed") + 1
		if p.kind == "punch" and (s.clinch == null or f.t.get("dirty", false) or p.get("card") == "dirty-boxing"):
			f.rhythm += 1
		if p.kind == "kick":
			f.t.kicked = true
		if f.get("pour", false) and p.kind == "punch":
			F2Fight.gain(s, attacker, 1, "pour")
		if p.zone == "body" and F2Fight.has(f, "Body Snatcher"):
			F2Fight.gain(s, defender, -1, "snatch")
			F2Fight.gain(s, attacker, 1, "snatch")
		if F2Fight.under(s, defender) and int(victim.powers.get("rubber", 0)) != 0:
			F2Fight.add_lock(s, attacker, 1, "rubber")
		if crit and s.ground == null and F2Fight.attr(f, "power") >= 10 and s.range != "long":
			s.range = "mid" if s.range == "close" else "long"
			F2Fight.logev(s, {"t":"step","w":defender,"d":"knocked","range":s.range})
		if p.zone == "head":
			f.t.head = F2Fight.num(f.t, "head") + n
			if s.ground == null and int(f.t.head) >= int(s.R.kd) and not f.t.get("kd", false):
				F2Fight._knock(s, attacker)
	f.t.last = p.get("card")
	if p.kind == "escape" and p.get("card") == null:
		F2Fight.get_up(s, attacker)
		return
	if not card_id.is_empty() and F2Cards.has_hook(card_id, "land") and not s.over:
		F2Cards.land(card_id, s, attacker, p)

static func pick(s: Dictionary, w: String, o: Dictionary) -> Dictionary:
	var p: Dictionary = s.pend
	var f: Dictionary = s.f[w]
	if p.kind == "throw":
		if o.k == "done":
			s.phase = "main"
			s.pend = null
			F2Fight.draw(s, w, int(p.n) + (1 if p.get("up", false) else 0))
			return s
		var thrown: Dictionary = _find_uid(f.hand, int(o.u))
		f.hand.remove_at(f.hand.find(thrown))
		f.disc.append(thrown)
		p.n += 1
		F2Fight.logev(s, {"t":"throw","w":w,"id":thrown.id})
		p.from = []
		for card in f.hand:
			p.from.append(card.u)
		if p.from.is_empty():
			return pick(s, w, {"k":"done"})
		return s
	var src: Array = []
	var from_pile: bool = false
	for pile in [f.pile, f.disc]:
		for item in pile:
			if int(item.u) == int(o.u):
				src = pile
				from_pile = pile == f.pile
				break
		if not src.is_empty():
			break
	var card: Dictionary = _find_uid(src, int(o.u))
	src.remove_at(src.find(card))
	if int(p.get("off", 0)) != 0:
		card.off = -int(p.off)
	elif p.get("up", false):
		card.off = -1
	f.hand.append(card)
	F2Fight.logev(s, {"t":"fetch","w":w,"id":card.id,"from":"pile" if from_pile else "disc"})
	s.phase = "main"
	s.pend = null
	return s

static func _find_uid(cards: Array, uid: int) -> Dictionary:
	for card in cards:
		if int(card.u) == uid:
			return card
	return {}
