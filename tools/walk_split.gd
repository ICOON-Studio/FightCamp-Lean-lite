extends RefCounted
## WALK2B (phase 2): the walking ruler's slide SPLIT by where it happens in a recorded run (tools/walk_ruler.gd records):
## inside the step takes ("steps": not within 7 frames of a take's start), the join out of the wait into the first step
## ("start"), the joins between steps ("joins"), the join back into the wait ("stop"), and the wait after it ("wait").
## So a slide is put on the take that makes it: the step takes, or the bounce (st_wait) they start from and end in.

const PLANT_M := 0.03
const DT := 1.0 / 30.0
const JOIN_FRAMES := 7   # FreeBoxer's step join is 0.22 s


## measure()'s slide_<part> entries ([m, p95 m/s] each) for a run recorded from frame `key`.
static func all(r: Array, key: int) -> Dictionary:
	var p := parts(r, key)
	var o := {}
	for k in p: o["slide_" + k] = slide(p[k])
	return o


static func parts(r: Array, key: int) -> Dictionary:
	var out := {"steps": [], "start": [], "joins": [], "stop": [], "wait": []}
	var since := 99
	var jk := "start"
	var prev := "wait"
	for i in range(key, r.size()):
		if r[i]["start"]:
			jk = "stop" if str(r[i]["kind"]) != "step" else ("joins" if prev == "step" else "start")
			since = 0
			prev = str(r[i]["kind"])
		else:
			since += 1
		(out[jk if since < JOIN_FRAMES else ("steps" if str(r[i]["kind"]) == "step" else "wait")] as Array).append(r[i])
	return out


## Planted slide of both ankles in one part: [m, p95 m/s]; down = within PLANT_M of the foot's lowest point in the part;
## frames that are not consecutive are not paired.
static func slide(fr: Array) -> Array:
	if fr.size() < 2: return [0.0, 0.0]
	var m := 0.0
	var v: Array = []
	for k in ["la", "ra"]:
		var low := INF
		for f in fr: low = minf(low, (f[k] as Vector3).y)
		for i in range(1, fr.size()):
			if absf(float(fr[i]["t"]) - float(fr[i - 1]["t"]) - DT) > 0.004: continue
			var a: Vector3 = fr[i - 1][k]
			var b: Vector3 = fr[i][k]
			if a.y - low < PLANT_M and b.y - low < PLANT_M:
				var d := Vector2(b.x - a.x, b.z - a.z).length()
				m += d
				v.append(d / DT)
	v.sort()
	return [snappedf(m, 0.001), snappedf(0.0 if v.is_empty() else float(v[int(0.95 * (v.size() - 1))]), 0.001)]
