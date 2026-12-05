extends RefCounted
## Fight4Ring's "which run" helpers (fight4.html runFor / koRuns / the steps / slideM), split out of Fight4Ring.gd in THINKLIFE3
## (S596) to keep the ring under the 500-line rule. Pure statics; Fight4Ring delegates to them (Ring.run_for etc. still work).

const Set := preload("res://scripts/ui/fight4/Fight4Set.gd")

const FAM := {"stiff": "jab", "jab": "jab", "cross": "cross", "bjab": "body_jab", "hook": "lead_hook", "check": "lead_hook", "rhook": "rear_hook",
	"bhook": "body_hook", "upper": "rear_uppercut", "over": "overhand", "bcross": "body_cross"}
const ALT := {"slipped": "missed", "rolled": "missed", "short": "missed", "ko": "landed", "landed_heavy": "landed", "landed_crit": "landed_heavy"}
const RANGE_M := {3: 0.0, 2: 0.355, 1: 0.55}


# ---- which run (fight4.html runFor / koRuns / the steps) ----
## the run's name for this colour, punch family, outcome and distance, or ""
## EXCHFLOW1 (S596): the nearest range first, across the outcomes that read the same - a slipped jab at Close has no Close
## picture: the missed jab at Mid (0.2 m off), not at Long (0.55 m off: the men jumped ~125 px at both cuts)
static func run_for(color: String, fam: String, out: String, d: int) -> String:
	var sfx: Array = [""] if out == "short" or d >= 3 else ["_r1", "_r2", ""] if d <= 1 else ["_r2", "_r1", ""]
	for outs in ([["ko"], ["landed"]] if out == "ko" else [[out, ALT.get(out, "")], ["landed"]]):   # a knockdown needs its fall
		for s in sfx:
			for o in outs:
				if o != "" and Set.runs().has("%s_%s_%s%s" % [color, fam, o, s]):
					return "%s_%s_%s%s" % [color, fam, o, s]
	return ""


## the knockdown: his landed run to the contact, the fall, then the get-up of the man down when the bout goes on
static func ko_runs(color: String, fam: String, d: int, up: bool) -> Array:
	var ko := run_for(color, fam, "ko", d)
	var m := RegEx.create_from_string("_ko(_r\\d)?$").search(ko)
	if m == null:
		return [{"r": ko}]
	var rg := m.get_string(1)
	var out: Array = []
	var ld := "%s_%s_landed%s" % [color, fam, rg]
	if Set.runs().has(ld) and int(Set.runs()[ld][1]) > 0:
		out.append({"r": ld, "to": int(Set.runs()[ld][1])})
	out.append({"r": ko})
	if up:
		var gc := "blue" if color == "red" else "red"
		for g in ([gc + "_getup" + rg] if rg != "" else [gc + "_getup_" + fam, gc + "_getup"]):
			if Set.runs().has(g):
				out.append({"r": g, "up": 1})
				break
	return out


static func step_run(color: String, step: String, d: int) -> String:
	var n := color + "_" + ("step_in" if step == "in" else "back_off" if step == "back" else "circle_out")
	for x in ["%s_r%d" % [n, mini(3, d)], n]:
		if Set.runs().has(x):
			return x
	return ""


## the slide of a pair picture, metres (slideM): blue runs are drawn from a camera on their own man
static func slide_m(r: String, t: float) -> float:
	if r.begins_with("red_") == r.contains("_getup"):
		return 0.0
	var m := RegEx.create_from_string("_r(\\d)$").search(r)
	var rg := int(m.get_string(1)) if m else 3
	var st := RegEx.create_from_string("^red_(step_in|back_off)").search(r)
	if st == null:
		return -float(RANGE_M[rg])
	var to := rg if m else (2 if st.get_string(1) == "step_in" else 3)
	var from := mini(3, to + 1) if st.get_string(1) == "step_in" else maxi(1, to - 1)
	return -(float(RANGE_M[from]) + (float(RANGE_M[to]) - float(RANGE_M[from])) * t)


static func is_wide(r: String) -> bool:
	return RegEx.create_from_string("_ko(_r\\d)?$|_getup|_knockdown$").search(r) != null
