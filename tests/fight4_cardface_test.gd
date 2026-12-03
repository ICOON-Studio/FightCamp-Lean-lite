extends SceneTree
## CARDFACE2 / CARDFACE3 (S597): the small ink figure of every card (scripts/ui/fight4/Fight4CardFace.gd). Every punch lights the part it
## hits (head straights the face, hooks a temple, the overhand the top, the uppercut the chin, body straights the gut, body hooks
## the ribs) in its power colour (one scale from the printed damage) with its speed as 1-3 chevrons (no word: CARDFACE3), every
## defence / step / the feint has its figure and no chevrons,
## and each figure draws without an error. Prints CARDFACE figures=N failures=0.
##   Godot --headless --audio-driver Dummy --path . --script res://tests/fight4_cardface_test.gd

const F := preload("res://scripts/ui/fight4/Fight4CardFace.gd")
const D := preload("res://scripts/rules/fight4/F4Data.gd")

const ZONES := {"jab": "face", "stiff": "face", "cross": "face", "bjab": "gut", "bcross": "gut", "hook": "templeL", "check": "templeL",
	"rhook": "templeR", "over": "topR", "upper": "chin", "bhook": "ribsL"}
const OTHERS := ["guard", "blockhigh", "blocklow", "slip", "roll", "clinch", "takeit", "feint", "in", "stepin", "back", "circle"]
const SPEED := {1: 3, 2: 2, 3: 1}   # weight -> chevrons: light fast 3, medium 2, heavy slow 1

var failures := 0


func _fail(m: String) -> void:
	failures += 1
	print("FAIL ", m)


func _initialize() -> void:
	var n := 0
	for id in D.CARDS:
		if not ZONES.has(id):
			_fail("no expected zone for punch " + str(id))
			continue
		var r: Array = F.make(id)
		if r[0] == null:
			_fail("no figure for " + str(id))
			continue
		if str(r[0].get_meta("cf_zone")) != ZONES[id]:
			_fail("%s lights %s, expected %s" % [id, r[0].get_meta("cf_zone"), ZONES[id]])
		var dmg := int(D.CARDS[id].dmg)
		var want: Color = F.POWER[0][2] if dmg <= 3 else (F.POWER[1][2] if dmg <= 7 else F.POWER[2][2])
		if r[2] != want:
			_fail("%s power colour %s, expected %s (damage %d)" % [id, r[2], want, dmg])
		if not (r[1] is int) or int(r[1]) != SPEED[int(D.CARDS[id].w)]:
			_fail("%s speed %s, expected %d chevrons" % [id, r[1], SPEED[int(D.CARDS[id].w)]])
		root.add_child(r[0])
		n += 1
	for id in OTHERS:
		var r: Array = F.make(id)
		if r[0] == null or int(r[1]) != 0:
			_fail("%s: figure %s chevrons %s" % [id, r[0], r[1]])
			continue
		root.add_child(r[0])
		n += 1
	for n_ in [1, 2, 3]:
		var ch: Control = F.chevrons(n_)
		root.add_child(ch)
	if F.make("nothing")[0] != null:
		_fail("an unknown id got a figure")
	await process_frame
	await process_frame
	print("CARDFACE figures=%d failures=%d" % [n, failures])
	quit(1 if failures else 0)
