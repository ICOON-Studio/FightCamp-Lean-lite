extends RefCounted
## HOLDS1 (S624, the owner on the .exe: "why the animation of the red player do not show any of the locking attempts ?he is just laying on
## his back and moving", then "doesnt glapplemap has that animation???" - it has): every hold card, from every place the fight has, on top
## and underneath -> the GrappleMap transitions that show it (ids of assets/grapplemap/GrappleMap.txt, one after the other), and what that
## hold is. Found on GrappleMap's own graph (the shortest way from the place to the hold); looked at one by one on our two men
## (tools/holds1_stills.gd, docs/holds1). While the Lock is on, the men STAY in it.
## GrappleMap does not say who puts a hold on: seven of the first picks were the OTHER man's (916 919 679, 1220 1016, 1508 and every 1005:
## the man underneath came up and was caught himself). From under side control and mount he first wins his guard back (988 990), as a
## real one does. A new row is never filed before its picture has been looked at.
##   row(card, side "top" | "under", place "guard" | "side" | "mount" | "back") -> {ids, name} ({} = GrappleMap has none)

const ROWS := {
	"armbar": {
		"top": {"guard": [[1492], "he stacks him and falls back on the arm"], "side": [[1059], "knee on the belly, then the armbar"], "mount": [[1059], "a knee up, then the armbar (1298 767 never takes the arm in its hands)"]},
		"under": {"guard": [[693], "the armbar from his guard"], "side": [[988, 990, 693], "he gets his guard back and swings onto the arm"], "mount": [[988, 990, 693], "he shrimps out to his guard and swings onto the arm"]}},
	"triangle": {
		"top": {"side": [[701], "the triangle from mount"], "mount": [[720], "the triangle from mount"]},
		"under": {"guard": [[1032], "the triangle from his guard"], "side": [[988, 990, 1032], "he gets his guard back and locks the legs"], "mount": [[988, 990, 1032], "he shrimps out to his guard and locks the legs"]}},
	"choke": {
		"top": {"guard": [[1450], "the arm triangle from half guard"], "side": [[1434], "the arm triangle"], "mount": [[1383], "the arm triangle from mount"], "back": [[1237], "the rear naked choke"]},
		"under": {"guard": [[1441], "the guillotine"], "side": [[988, 990, 1441], "he gets his guard back and takes the neck"], "mount": [[988, 990, 1441], "he shrimps out to his guard and takes the neck"]}},
	"squeeze": {
		"top": {"guard": [[1450], "the arm triangle from half guard"], "side": [[1781], "the kimura"], "mount": [[1383], "the arm triangle from mount"], "back": [[1237], "the rear naked choke"]},
		"under": {"guard": [[1455, 703], "the kimura from his guard"], "side": [[988, 990, 1455, 703], "he gets his guard back and takes the kimura"], "mount": [[988, 990, 1455, 703], "he shrimps out to his guard and takes the kimura"]}},
}
const ANY := {"top": ["choke", "armbar"], "under": ["armbar", "triangle"]}   # a Lock another card finished: the hold that place has


static func row(card: String, side: String, place: String) -> Dictionary:
	var r: Array = ((ROWS.get(card, {}) as Dictionary).get(side, {}) as Dictionary).get(place, [])
	return {"ids": (r[0] as Array).duplicate(), "name": str(r[1])} if not r.is_empty() else {}


static func any(side: String, place: String) -> String:
	for c in ANY[side]:
		if not row(c, side, place).is_empty():
			return c
	return ""
