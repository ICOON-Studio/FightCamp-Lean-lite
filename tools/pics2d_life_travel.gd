extends RefCounted
## THINKLIFE5 (S596, ops/research/TASK_THINKLIFE5.md): FEET THAT TRAVEL. THINKLIFE4's frame critic, every round: "from 00:00
## to 00:08 neither man's feet leave their marks", "Silk's boots don't move for ten seconds"; heel work is 2-4 px at the men's
## ~200 px on the fight screen and cannot carry the feet. So some loops now MOVE the feet along the ring line (the rig adds
## each foot's offset to its ankle and ball; the hips follow the stance centre), each foot lifted at most LIFT_MAX while it
## moves (a glide, never a hop):
##   hop2 - the out-fighter's second take: an IN-PLACE SHUFFLE on his toes - the lead foot out 5 cm, the rear follows; on the
##     second bounce the rear foot back first, the lead after: home by the seam (the row's root ends where it began).
##   stalk2 - the pressure fighter's second take: a CREEP-AND-DRAG - the lead foot slides 6.5 cm forward flat, then the rear
##     drags after it. ONE WAY: he ends 6.5 cm nearer (a new mark; scripts/ui/fight4/Fight4Life.gd moves his mark with it).
##   stalkb - the drag back (rear foot first, lead after), one way: the pressure / counter man gives a mark back.
##   hopf / hopb - the out-fighter's bounce step in / out (6 cm, the lead first in, the rear first out), one way.
## Round 2 (S596, the frame critic on round 1: the men "stay on the same spot" while the 6 cm marks moved them ~6 px on the
## fight screen - under what a still shows): the mark rows travel 10 cm (the creep at the top of a real inch-forward), the
## shuffle 6 cm.
## spec: [[foot 0 lead / 1 rear, metres (+ = toward the other man), u0, u1 (share of the loop), lift m], ...]
## [base loop (tools/pics2d_life.gd LOOPS), jitter key ("" none, else the key in JITTER / BASE_JITTER: "2" = JITTER), spec]

const LIFT_MAX := 0.01
const TRAVEL := {
	"hop2": ["hop", "2", [[0, 0.06, 0.04, 0.20, 0.008], [1, 0.06, 0.12, 0.28, 0.008], [1, -0.06, 0.54, 0.70, 0.008], [0, -0.06, 0.62, 0.78, 0.008]]],
	"stalk2": ["stalk", "2", [[0, 0.10, 0.06, 0.40, 0.004], [1, 0.10, 0.42, 0.80, 0.003]]],
	"stalkb": ["stalk", "1", [[1, -0.10, 0.06, 0.40, 0.004], [0, -0.10, 0.42, 0.80, 0.004]]],
	"hopf": ["hop", "1", [[0, 0.10, 0.04, 0.22, 0.01], [1, 0.10, 0.13, 0.32, 0.01]]],
	"hopb": ["hop", "1", [[1, -0.10, 0.04, 0.22, 0.01], [0, -0.10, 0.13, 0.32, 0.01]]],
}


## at share u of the loop: [lead along m, rear along m, lead lift m, rear lift m]
static func feet(spec: Array, u: float) -> Array:
	var out := [0.0, 0.0, 0.0, 0.0]
	for mv in spec:
		var f: int = int(mv[0])
		var k := smoothstep(float(mv[2]), float(mv[3]), u)
		out[f] = float(out[f]) + float(mv[1]) * k
		if u > float(mv[2]) and u < float(mv[3]):
			out[2 + f] = maxf(float(out[2 + f]), minf(float(mv[4]), LIFT_MAX) * sin(PI * (u - float(mv[2])) / (float(mv[3]) - float(mv[2]))))
	return out


## the most a foot is off its guard mark in the spec (the loop gate's allowance)
static func reach(spec: Array) -> float:
	var worst := 0.0
	for k in 41:
		var f := feet(spec, k / 40.0)
		worst = maxf(worst, maxf(absf(float(f[0])), absf(float(f[1]))))
	return worst
