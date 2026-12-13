extends RefCounted
## F2LAYOUT2 (S622): the words the new layout says that are WORKED OUT, not read (hud.mjs answerSays, lands, stepSays, nomove, holds;
## app.mjs aimCard, aimSays): what an answer card does against THIS attack, where he is if it lands, why a step is grey, why nothing
## can be played, and what the card he points at would do. Each is tried on a copy of the fight; nothing here changes it.

const Fight := preload("res://scripts/rules/fight2/F2Fight.gd")
const Cards := preload("res://scripts/rules/fight2/F2Cards.gd")
const Peek := preload("res://scripts/rules/fight2/F2Peek.gd")
const Text := preload("res://scripts/rules/fight2/F2Text.gd")
const UNDER := {"guard": "under him, in guard", "side": "under him, side control", "mount": "under him, in mount", "back": "he has your back"}
const ROOMS := ["close", "mid", "long"]


static func cap(t: String) -> String:
	return t.left(1).to_upper() + t.substr(1)


static func find(f: Dictionary, u: int) -> Dictionary:
	for k in ["hand", "disc", "pile"]:
		for c in f[k]:
			if int(c.u) == u:
				return c
	return {}


## the page names his card before it lands
static func knows(s: Dictionary) -> bool:
	return Fight.has(s.f.A, "Film Study") or Fight.attr(s.f.A, "iq") >= 10


## a soft answer takes something off the hit and his turn goes on
static func softens(s: Dictionary, c: Dictionary) -> bool:
	var x: Dictionary = Fight.clone(s)
	var got = Cards.soft(str(c.id), x, "A", x.pend, find(x.f.A, int(c.u)))
	return got != null and got != false


## a kick that starts low may go high: which of the two is this answer card for? "" = both, or it is no such kick
static func kick_for(s: Dictionary, c: Dictionary) -> String:
	var p: Dictionary = s.pend
	if str(p.kind) != "kick" or str(p.hint) != "legs":
		return ""
	var got: Array = []
	for zone in ["legs", "head"]:
		var q: Dictionary = p.duplicate(true)
		q.zone = zone
		got.append(Cards.stops(str(c.id), s, "A", q, c))
	return "" if got[0] == got[1] else ("low" if got[0] else "high")


## what one of his answer cards does against this attack, on the card: {why | warn | good: words}
static func answer(s: Dictionary, c: Dictionary) -> Dictionary:
	var why = Fight.answer_why(s, "A", c)
	if why != null:
		return {"why": str(why)}
	var left: int = int(s.f.A.breath) - Fight.cost(s, "A", c)
	if kick_for(s, c) == "high":
		return {"warn": "Only if the kick goes high: no use against a low one. Leaves you %d breath." % left}
	if softens(s, c):
		return {"good": "Softens it, his turn goes on. Leaves you %d breath." % left}
	var pct: int = 100 if Cards.card_data(str(c.id)).get("sure", false) else Fight.stop_pct(s, "A")
	return {"good": "%d%% stops it%s. Leaves you %d breath." % [pct, "" if s.pend.get("chain", false) else " and ends his turn", left]}


## where he is if it lands, worked out by letting it land on a copy. Only the place and the Lock: how hard the hit is stays hidden
## until it lands, unless the page already names his card. {at: words, hit: damage or 0}
static func lands(s: Dictionary) -> Dictionary:
	var c: Dictionary = Fight.clone(s)
	var p: Dictionary = s.pend
	var most := int(s.R.lock)
	c.R["crit"] = -9999
	c.R["kd"] = 9999
	for w in ["A", "B"]:
		c.f[w].hp = int(c.f[w].hp) + 500
	Fight.act(c, {"k": "take"})
	var hit: int = int(s.f.A.hp) + 500 - int(c.f.A.hp) if knows(s) and p.card != null else 0
	var lock := int(c.f.A.lock)
	var at := "still on your feet"
	if str(p.kind) == "hold":
		at = "Lock %d to %d: you TAP" % [int(s.f.A.lock), lock] if lock >= most else "the Lock goes %d to %d of %d" % [int(s.f.A.lock), lock, most]
	elif str(p.kind) == "escape":
		at = "he is up, %s range%s" % [str(c.range), ", your Lock is gone" if int(s.f.B.lock) else ""]
	elif c.ground != null:
		at = "you stay on top" if c.ground.top == "A" else str(UNDER[str(c.ground.place)])
	elif c.clinch == "B":
		at = "he holds you in the clinch"
	return {"at": at, "hit": hit}


## a step button: where it takes him, or why it is grey
static func step(s: Dictionary, k: String) -> String:
	var f: Dictionary = s.f.A
	var i := ROOMS.find(str(s.range))
	if (k == "in" and i == 0) or (k == "out" and i == 2):
		return "already " + str(s.range)
	if f.t.get("step") != null and str(f.t.step) == ("out" if k == "in" else "in"):
		return "play a card first"
	if k == "out" and s.fence != null and s.fence.by != "A":
		return "the fence is behind you"
	if int(f.breath) < Fight.step_cost(s, "A"):
		return "not enough breath"
	return "to %s range" % ROOMS[i - 1 if k == "in" else i + 1]


## his chance to hold you down, on the Get up button
static func getup(s: Dictionary) -> String:
	if s.f.A.t.get("buck", false):
		return "he cannot stop it"
	var b := int(s.f.B.breath)
	if b < 1:
		return "he has no breath to hold you"
	return "he can hold you: %d%% at most" % (mini(95, int(s.R.hang) + int(s.R.hard)) if b >= int(s.R.hardCost) else int(s.R.hang))


## a turn with nothing left to play says so, and why (owner S619: "i can't play anything here")
static func no_move(s: Dictionary, opts: Array) -> String:
	var f: Dictionary = s.f.A
	var at: String = Fight.where(s, "A")
	var can := func(k: String) -> bool: return opts.any(func(o): return str(o.k) == k)
	var att: Array = f.hand.filter(func(c): return str(Text.card(c.id).type) != "Answer")
	var all: Array = f.hand.filter(func(c): return str(Text.card(c.id).type) == "Answer")
	var ans: int = all.filter(func(c): return Text.says(Text.card(c.id), at) != "-").size()
	var dead: int = all.size() - ans
	var needs: PackedStringArray = []
	for c in att:
		var n: int = Fight.cost(s, "A", c)
		var t := "%s needs %d breath" % [str(Text.name(c.id, at)), n]
		if n > int(f.breath) and not needs.has(t):
			needs.append(t)
	var bits: PackedStringArray = []
	if not att.is_empty() and f.t.get("calm", false):
		bits.append("you are catching your breath after Deep Breath, so your attacks wait until next turn")
	elif not needs.is_empty():
		bits.append(", ".join(needs) + " and you have %d" % int(f.breath))
	elif not att.is_empty():
		bits.append("the cards you hold do not work from here (point at one to see why)")
	if ans > 0:
		bits.append("your %s for his turn" % ("answer card is" if ans == 1 else "%d answer cards are" % ans))
	if dead > 0:
		bits.append("%s nothing %s" % ["one answer card does" if dead == 1 else "%d answer cards do" % dead, "on the ground" if s.ground != null else "on the feet"])
	var end := "End your turn."
	if can.call("getup"):
		end = "Get up for %d breath, or end your turn." % Fight.getup_cost(s, "A")
	elif can.call("break"):
		end = "Break free, or end your turn."
	elif can.call("in") or can.call("out"):
		end = "Step %s, or end your turn." % " or ".join(PackedStringArray(["in", "out"].filter(can)))
	return "No card to play now%s. %s" % [": " + "; ".join(bits) if not bits.is_empty() else "", end]


## a man who can put a Lock on: one of his cards speaks of it, or Rubber Guard is on
static func holds(f: Dictionary) -> bool:
	for k in ["hand", "pile", "disc"]:
		for c in f[k]:
			var t: Dictionary = Text.card(c.id)
			if (str(t.feet) + str(t.ground) + str(t.get("under", ""))).contains("Lock"):
				return true
	return Fight.num(f.powers, "rubber") != 0


# ---- what the card he points at would do: the stripes on the bars, and the same in words ----------------------------------
static func aim(s: Dictionary, card: Dictionary) -> Dictionary:
	if s.phase != "main" or s.turn != "A" or Fight.blocked(s, "A", card) != null:
		return {}
	var r: Dictionary = Peek.play_out(s, "A", int(card.u))
	var dmg := 0
	var head := 0
	var lock := 0
	for e in r.log:
		var w = e.get("w")
		if e.t == "hit" and w == "A":
			dmg += int(e.dmg)
			head += int(e.dmg) if str(e.zone) == "head" else 0
		elif e.t == "hurt" and w == "B" and str(e.why) == "slam":
			dmg += int(e.n)
		elif e.t == "lock" and w == "B" and int(e.n) > 0:
			lock += int(e.n)
	var left: int = int(r.c.f.A.breath) if r.c.turn == "A" else int(s.f.A.breath) - Fight.cost(s, "A", card)
	return {"me": {"breath": left}, "him": {"dmg": dmg, "head": head}, "lock": lock}


static func aim_says(s: Dictionary, v: Dictionary, a: Dictionary) -> String:
	if a.is_empty():
		return ""
	var b: Dictionary = v.B
	var kd := int(s.R.kd)
	var most := int(s.R.lock)
	var t: PackedStringArray = []
	if int(a.him.dmg):
		t.append("If it lands: %d damage, he drops to %d" % [int(a.him.dmg), maxi(0, int(b.hp) - int(a.him.dmg))])
	if int(a.him.head) and s.ground == null:
		var to: int = int(b.head) + int(a.him.head)
		t.append("Head %d of %d: HE GOES DOWN" % [to, kd] if to >= kd else "Head %d to %d of %d" % [int(b.head), to, kd])
	if int(a.lock):
		t.append("Lock %d to %d of %d" % [int(b.lock), mini(most, int(b.lock) + int(a.lock)), most])
	t.append("Leaves you %d breath" % int(a.me.breath))
	return ". ".join(t) + "."


## how long to the bell, in YOUR turns (hud.mjs where; S623: "i still do not know how long bvefore the end of the round")
static func clock(turns: int, n: int, first: String) -> String:
	var now := maxi(1, n)
	var left := 0
	for i in range(now, turns * 2 + 1):
		if (i % 2 == 1) == (first == "A"):
			left += 1
	if left == 0:
		return "HIS LAST TURN"
	if left == 1 and (now % 2 == 1) == (first == "A"):
		return "LAST TURN"
	return "%d TURN%s LEFT" % [left, "" if left == 1 else "S"]


## what ending the turn leaves you, and on the last one what the bell brings (why.mjs endSays)
static func end_says(s: Dictionary) -> String:
	var f: Dictionary = s.f.A
	var b := int(f.breath)
	var most := int(s.R.turns) * 2
	var last: bool = int(s.round) >= int(s.R.rounds)
	if int(s.n) >= most:
		if last:
			return "the last bell: the judges decide"
		return "the bell: %d breath, then you go again" % mini(int(f.max), maxi(b, int(s.R.start)) + (2 if Fight.attr(f, "cond") >= 10 else 0))
	var keep := "keep %d breath to defend with" % b if b > 0 else "0 breath: nothing to defend with"
	return keep + ", he goes TWICE" if int(s.n) == most - 1 and not last else keep
