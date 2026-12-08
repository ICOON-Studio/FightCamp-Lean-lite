extends RefCounted
## COMEBACK2 (S608): "knockdowns worth more" on the Godot screen (TEST 1.5kd) - the port of proto/mmaduel/web/kdcost.mjs.
## The rule is MDKd2.gd; this file only says it: the places a fighter has this turn and the banner line of a KD_COST.

const KD := preload("res://scripts/rules/mmaduel/MDKd2.gd")


static func places_of(st: Dictionary, pi: int) -> int:
	return KD.slots_of(st, pi) if KD.on(st) else int(st.rules.slots)


## {title, line}: what the knockdown cost the man who went down, and what the other man gained (H = the human seat)
static func cost_line(ev: Dictionary, H: int) -> Dictionary:
	var you: bool = ev.p == H
	var out: Array = []
	if ev.get("sta", 0):
		out.append(str(ev.sta) + " BREATH")
	if ev.get("places", 0):
		out.append(str(ev.places) + " PLACES")
	if ev.get("rattle", 0):
		out.append("HEAD +" + str(ev.rattle) + " A HIT")
	if ev.get("reads", 0):
		out.append(str(ev.reads) + " READ")
	if ev.get("momWipe", 0):
		out.append("MOMENTUM GONE")
	var them: Array = []
	if ev.get("mom", 0):
		them.append("+" + str(ev.mom) + " MOMENTUM")
	if ev.get("readGain", 0):
		them.append("+" + str(ev.readGain) + " READ")
	var line: String = " · ".join(out)
	if not them.is_empty():
		line += (" · HE " if you else " · YOU ") + " ".join(them)
	return {"title": "THE COUNT COSTS YOU" if you else "THE COUNT COSTS HIM", "line": line}
