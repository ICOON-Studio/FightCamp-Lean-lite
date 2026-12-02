extends SceneTree
## GODOTFIGHT3 (S596): Fight4Ringside.line gives the page's words - the expected lines are what proto/twohands/fight4_hud.js
## ringside() says for the same log lines (names Silk / Iron), run in node when this test was written. And the exchange-start
## rule (fight4.html playNew st / pendSt). Prints FIGHT4_RINGSIDE failures=N cases=M.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_ringside_test.gd

const Rs := preload("res://scripts/ui/fight4/Fight4Ringside.gd")

const CASES := [[],[{"p":1,"k":0,"id":"cross","res":"crit","t":"x"},{"kd":1,"k":0,"t":"down"},{"lead":0,"lk":0,"why":"knockdown","t":"l"}],[{"p":1,"k":0,"id":"cross","res":"crit","t":"x"},{"lead":0,"lk":0,"was":0,"why":"kept","t":"l"}],[{"p":1,"k":0,"id":"jab","res":"slipped","t":"x"},{"p":1,"k":1,"id":"hook","res":"hit","t":"x"},{"lead":1,"was":0,"lk":0,"why":"made him miss and countered","t":"l"}],[{"p":1,"k":1,"id":"rhook","res":"miss","t":"x"},{"lead":0,"was":1,"lk":1,"why":"he made him miss","t":"l"}],[{"lead":1,"lk":0,"why":"threw nothing","t":"l"}],[{"p":1,"k":0,"id":"jab","res":"hit","t":"x"},{"clinch":1,"k":1,"t":"c"},{"warn":2,"k":1,"t":"w"},{"lead":0,"lk":0,"was":0,"why":"kept","t":"l"}],[{"feint":1,"note":1,"bit":1,"k":0,"t":"f"},{"p":1,"k":0,"id":"bhook","res":"hit","t":"Iron is HURT 3"},{"lead":0,"lk":0,"why":"kept 12","t":"l"}],[{"feint":1,"note":1,"k":1,"t":"f"},{"p":1,"k":1,"id":"over","res":"blocked","t":"x"},{"p":1,"k":1,"id":"upper","res":"blocked","t":"x"},{"lead":0,"was":1,"lk":1,"why":"every punch was stopped","t":"l"}]]
const WANT := ["","Silk drops Iron with the cross!","Silk lands a crushing cross on Iron!","Iron slips the jab and makes him pay! Now it is Iron's lead.","Silk slips the hook and makes him pay! Now it is Silk's lead.","Silk takes a breath.","Iron ties him up to survive. The referee takes a point from Iron.","Silk sells the feint and Iron bites. Iron is hurt!","Silk blocks everything Iron throws. Silk does not bite on the feint."]

var failures := 0


func _initialize() -> void:
	for i in CASES.size():
		var got := Rs.line(CASES[i], ["Silk", "Iron"])
		if got != WANT[i]:
			failures += 1
			print("FAIL case %d: got \"%s\" want \"%s\"" % [i, got, WANT[i]])
		elif got.split(" ", false).size() > 16:
			failures += 1
			print("FAIL case %d: more than 16 words" % i)
	# the start rule: a plain start opens; END OF ROUND (start + round) waits for the next round's first line
	var st := {"pend": false}
	var seq := [[{"start": 1, "r": 1, "x": 1}, true], [{"t": "a", "r": 1}, false], [{"start": 1, "round": 1, "r": 1}, false],
		[{"t": "corner", "end": 0, "r": 2}, true], [{"t": "b", "r": 2}, false]]
	for j in seq.size():
		if Rs.opens(seq[j][0], st) != seq[j][1]:
			failures += 1
			print("FAIL opens step %d" % j)
	print("FIGHT4_RINGSIDE failures=%d cases=%d" % [failures, CASES.size()])
	quit(1 if failures else 0)
