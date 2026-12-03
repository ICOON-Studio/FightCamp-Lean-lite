extends RefCounted
## TIPS1 (S596, the owner, Iron at stamina 1 of 22: "my opponent is exhausted , how i safely finish him"; "how to damage his
## stamina?"): what a state LETS each man do, as Fight4Tip rows - TIRED is not HURT. Every number comes from TUNE (G.T) and
## the cards (F4Data), never typed in. k: whose plate (0 you, 1 him); s: the bars as shown [head, body, stamina, guard].

const D := preload("res://scripts/rules/fight4/F4Data.gd")
const C := preload("res://scripts/rules/fight4/F4Core.gd")


## can k knock the other man down this exchange with what his stamina buys? (a knockdown needs a crit to a hurt head with a
## medium or heavy punch - any punch when TUNE kdLight is on)
static func can_knock_down(G: Dictionary, k: int, st) -> bool:
	var T: Dictionary = G.T
	for id in G.f[k].list:
		var c: Dictionary = D.CARDS[id]
		if c.zone == "head" and int(c.cost) <= int(st) and (T.kdLight or int(c.w) > 1):
			return true
	return false


static func _back(G: Dictionary, k: int, s: Array) -> int:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	return maxi(0, int(T.stBack) - (1 if s[1] <= f.bodyMax * T.hurt else 0))


static func tired_tip(G: Dictionary, k: int, s: Array) -> String:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var me := k == 0
	var st := int(s[2])
	var t := "# Tired - stamina %s of %s\n" % [D.num(st), D.num(f.stMax)]
	t += "%s|-%s%% hit|red\n" % ["YOUR PUNCHES" if me else "HIS PUNCHES", D.num(T.tiredHit)]
	t += "EVERY ANSWER|costs stamina - %s %s\n" % ["you have" if me else "he has", D.num(st)]
	t += "  block, step back|1\n  slip, roll|%s\n  clinch|%s\n" % [D.num(C.slip_cost(T, f)), D.num(T.clinchCost)]
	t += "CAN THROW|only punches costing %s or less\n" % D.num(st)
	t += "BACK|+%s an exchange, +%s if %s a lead with no punch" % [D.num(_back(G, k, s)), D.num(T.breathe), "you rest" if me else "he rests"]
	if not can_knock_down(G, k, st):
		t += "\nCANNOT|knock %s down this exchange|%s" % ["him" if me else "you", "red" if me else "grn"]
	t += "\n- Tired is not hurt: %s goes down only from a hurt head." % ("you" if me else "he")
	return t


static func stamina_tip(G: Dictionary, k: int, s: Array) -> String:
	var T: Dictionary = G.T
	var f: Dictionary = G.f[k]
	var me := k == 0
	var pays := "YOU PAY" if me else "HE PAYS"
	var t := "# Stamina - %s of %s\n" % [D.num(s[2]), D.num(f.stMax)]
	t += "%s|every answer\n  block, step back|1\n  slip, roll|%s\n  a trade|the punch's cost\n  clinch|%s\n" % [pays, D.num(C.slip_cost(T, f)), D.num(T.clinchCost)]
	t += "%s|+%s to press\n" % [pays, D.num(T.pressCost)]
	t += "%s|each blocked punch costs %s %s\n" % ["BLOCKED" if me else "BLOCK HIS PUNCHES", "you" if me else "him", D.num(T.blockTax)]
	t += "BODY HURT|at half: no stamina back\n"
	t += "%s|+%s if %s a lead with no punch\n" % ["RESTS", D.num(T.breathe), "you lead" if me else "he leads"]
	t += "BACK|+%s an exchange, +%s between rounds\n" % [D.num(_back(G, k, s)), D.num(T.stRoundC * f.a.cardio)]
	t += "TIRED AT|%s or less: punches -%s%% hit" % [D.num(T.tired), D.num(T.tiredHit)]
	return t
