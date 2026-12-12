extends RefCounted
## FIGHT2 rounds and turns: the bell, the start of a turn, the end of a turn (split out of F2Fight.gd in S620: it was at the
## 500-line limit). Called through F2Fight._bell / start_turn / end_turn; the state is the same plain Dictionary.
const F2Fight = preload("res://scripts/rules/fight2/F2Fight.gd")

static func bell(s: Dictionary) -> void:
	if s.round > 0:
		var a: int = int(s.f.A.dmg) + int(s.f.A.ctrl) + 6 * int(s.f.A.downs)
		var b: int = int(s.f.B.dmg) + int(s.f.B.ctrl) + 6 * int(s.f.B.downs)
		var gap: int = 8 if absi(a - b) >= 16 else 9
		if a == b:
			s.score.append([10, 10])
		elif a > b:
			s.score.append([10, gap])
		else:
			s.score.append([gap, 10])
		F2Fight.logev(s, {"t":"bell","score":s.score.back(),"dmg":[s.f.A.dmg,s.f.B.dmg]})
		if s.round >= s.R.rounds:
			var ta: int = 0
			var tb: int = 0
			for row in s.score:
				ta += int(row[0])
				tb += int(row[1])
			if ta == tb:
				s.over = {"w":null,"how":"draw","round":s.round,"total":[ta,tb]}
				s.phase = "over"
				F2Fight.logev(s, {"t":"over","w":null,"how":"draw","total":[ta,tb]})
				return
			F2Fight.finish(s, "A" if ta > tb else "B", "points")
			s.over.total = [ta, tb]
			return
	s.round += 1
	s.n = 0
	s.ground = null
	s.clinch = null
	s.fence = null
	s.range = "mid"
	if s.round > 1:
		s.first = F2Fight.other(s.first)
	for w in ["A", "B"]:
		var f: Dictionary = s.f[w]
		var opponent: Dictionary = s.f[F2Fight.other(w)]
		if not F2Fight.has(opponent, "Chopping Wood"):
			f.dead = 0
		f.wind = 0
		f.lock = 0
		f.rhythm = 0
		f.dmg = 0
		f.ctrl = 0
		f.downs = 0
		f.chin = false
		f.shotLast = false
		f.next = {}
		f.t = {}
		f.breath = mini(int(f.max), maxi(int(f.breath), int(s.R.start)) + (2 if F2Fight.attr(f, "cond") >= 10 else 0))
		var combined: Array = []
		combined.append_array(f.pile)
		combined.append_array(f.hand)
		combined.append_array(f.disc)
		f.pile = F2Fight.shuffle(s, combined)
		f.hand = []
		f.disc = []
		for card in f.pile:
			card.erase("off")
	F2Fight.logev(s, {"t":"round","n":s.round,"first":s.first})
	F2Fight.draw(s, F2Fight.other(s.first), F2Fight.hand_max(s, s.f[F2Fight.other(s.first)]))
	start_turn(s, s.first)

static func start_turn(s: Dictionary, w: String) -> void:
	var f: Dictionary = s.f[w]
	var opponent: Dictionary = s.f[F2Fight.other(w)]
	var nx: Dictionary = f.next
	s.turn = w
	s.phase = "main"
	s.pend = null
	f.next = {}
	s.n += 1
	f.t = {"cards":0,"landed":0,"head":0,"last":null,"kicked":false,"shot":false,"free":int(nx.get("freePunch", 0)),"slipCrit":bool(nx.get("slipCrit", false)),"cradle":int(nx.get("cradle", 0)),"dear":int(nx.get("dear", 0))}
	f.matReturn = false
	f.reading = false
	F2Fight.logev(s, {"t":"turn","w":w,"n":s.n})
	if int(f.cut) != 0:
		F2Fight.hurt(s, w, int(f.cut), "head", "cut")
		if s.over != null:
			return
	var keep: int = 2 if F2Fight.has(f, "In the Pocket") else 0
	if f.rhythm > keep:
		f.rhythm = keep
	if opponent.lock > 0 and not F2Fight.has(f, "Spider"):
		F2Fight.add_lock(s, F2Fight.other(w), -1, "slack")
	if s.n > 1 or int(s.R.slowStart) == 0:
		var breath: int = int(s.R.back) + F2Fight.step2(F2Fight.attr(f, "cond")) - int(f.wind) - int(nx.get("lessBreath", 0)) - (int(s.R.under) if F2Fight.under(s, w) else 0) + (2 if F2Fight.under(s, w) and F2Fight.has(f, "Comfortable Down There") else 0) + (1 if F2Fight.top(s, w) and int(f.powers.get("hips", 0)) != 0 else 0)
		F2Fight.gain(s, w, maxi(0, breath), "turn")
	var want: int = F2Fight.hand_max(s, f) + (1 if F2Fight.top(s, w) and F2Fight.has(f, "Mat Boss") else 0) + int(nx.get("cards", 0))
	var fresh_cards: int = 0
	for held in f.hand:
		if F2Fight._cards().card_data(held.id).type != "Answer":
			fresh_cards += 1
	F2Fight.draw(s, w, maxi(want - f.hand.size(), mini(int(s.R.get("minNew", 0)), want) - fresh_cards), true)

static func end_turn(s: Dictionary, why: String) -> void:
	var w: String = s.turn
	var f: Dictionary = s.f[w]
	if s.over != null:
		return
	for c in f.hand:
		c.erase("off")
	if int(s.R.fresh) != 0:
		var kept: Array = []
		var discarded: Array = []
		for c in f.hand:
			if F2Fight._cards().card_data(c.id).type == "Answer":
				kept.append(c)
			else:
				discarded.append(c)
		f.hand = kept
		f.disc.append_array(discarded)
	if F2Fight.num(f.t, "cards") >= 6 and F2Fight.has(f, "Crowd Favourite"):
		f.next.cards = 2
	if f.t.get("empty", false):
		f.breath = 0
	if s.fence != null and s.fence.by == w:
		var old_turns: int = int(s.fence.turns)
		s.fence.turns = old_turns - 1
		if old_turns <= 0:
			s.fence = null
	if F2Fight.top(s, w):
		f.ctrl += int(s.R.ctrl)
	elif s.clinch == w:
		f.ctrl += 1
	f.shotLast = bool(f.t.get("shot", false))
	f.pour = false
	F2Fight.logev(s, {"t":"end","w":w,"why":why,"cards":f.t.get("cards"),"breath":f.breath})
	if s.n >= int(s.R.turns) * 2:
		bell(s)
	else:
		start_turn(s, F2Fight.other(w))
