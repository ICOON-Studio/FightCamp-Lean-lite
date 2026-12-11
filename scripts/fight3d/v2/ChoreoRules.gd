extends RefCounted
## FIGHTPLAYER2 phase 2 (FP2CHOREO1): constants table and small pure helpers for the choreographer.
## No class_name, no scene preload. Pure module.

const BeatClips := preload("res://scripts/fight3d/BeatClips.gd")
const ClipCensus := preload("res://scripts/fight3d/v2/ClipCensus.gd")

# --- Distance (REFERENCE_DISTANCES_S439, scope 8) ---
## S525 (both blind critics on both v2 films put RANGE first): rest was 1.7 m, heads 1.61 m apart. Their bar: heads
## 1.3-1.6 m, 40-60 cm of air between the lead gloves, lead feet about 1.1 m apart = 1.55 m between the hips here.
## S529 (film 6, both critics' first or fifth item again: "they wait at a distance nobody fights from", lead gloves
## "a full body apart"; the stance ruler: nearest wrists 0.82 m, front feet 1.09 m at 1.55): the edge of range is
## lead gloves 30-50 cm apart, front feet 0.9-1.1 m = 1.32 m here, one 25 cm step from the longest jab.
## S531 FROZEN (the owner: "Yes, that scope"): four films of fresh critics pulled this number both ways (1.55 "nobody
## fights from there", 1.32 "gloves touching; stand 1.4-2.0 m"). It is 1.45 and is not tuned to a round's words again.
const REST_M := 1.75          # rest: out of reach. S611 owner: "you stand the fighters way too close , i do not carte what your research says, fi x the fcking distance for a game" (was 1.45)
const CREEP_M := 1.35         # the step in before an exchange (S611 owner: was 1.2 - too close)
## FIGHT3D2 (S611, TASK_FIGHT3D2 item 1): THE RULES' RANGE ON SCREEN. The MMA duel's settled range (LONG / MID / CLOSE) is where
## the pair rests between exchanges - a GAME distance (the owner: "fix the fcking distance for a game"), three distances a
## viewer tells apart, nobody inside the other man's body at any of them (CLOSE: heads about 1.25 m apart in the guard).
## REST_M is MID; rest_m is the rest the plan being built uses (PC3D sets it to the turn's range before it queues the beats;
## the boxing replay and every test leave it at REST_M).
## LONG 2.0, not 2.1: from 2.1 the walk in before a punch did not fit the beat pace (tests/player2_test.gd -- rest=2.1: feet
## slide 12.6 m a minute over the 12 m guard; at 2.0: 11.7, every ruler held).
const RANGE_REST_M := {"LONG": 2.00, "MID": 1.75, "CLOSE": 1.40}
static var rest_m: float = REST_M


## The rest distance (hips to hips) for a rules range; an unknown range is MID.
static func rest_for(range_name: String) -> float:
	return float(RANGE_REST_M.get(range_name, REST_M))


## The step in before an exchange, never further out than the rest itself (at CLOSE the pair is there already).
static func creep_m() -> float:
	return minf(CREEP_M, rest_m)


const MIN_GAP_M := 0.45       # never closer than this (S611: 0.75 made the plan jump 2-3 m/s between bursts - the clipping he saw was the kick, fixed by PC3D KICK_GAP_M)
const GAP_SPEED_MPS := 2.4    # max gap change rate (S611: 1.6 with the wider rest made the plan jump; a lunge step is 2-3 m/s)
const BURST_GAP_S := 2.2      # contacts closer than this are one burst: the pair stays in range between them
const OWN_GAP_S := 0.12        # one boxer's own contacts are at least this far apart (two hands, one body)
const KNOCK_FREE_S := 0.5      # a reaction travels unless another punch is due within this (S525: was 1.0 - with the step out and the pocket planned, a follow-up half a second later steps back in)
const LEAVE_S := 1.5          # back at rest within this after a burst's last contact

# --- Fit (scope 3c, ClipCensus) ---
const FIT_M := ClipCensus.FIT_M  # 0.15 (half of Undisputed's 0.30 m arm IK budget)
const IK_MAX_M := 0.30        # arm IK budget (Undisputed)
const HOOK_FIT_M := 0.05      # hooks, uppercuts, body shots get no IK

# --- Timing (UNDISPUTED_STUDY_S254) ---
const SLIDE_MAX_S := 0.25     # max contact slide for stun avoidance
const CONTROL_S := 0.13       # control back after contact (Undisputed 0.11-0.17)
## S531 NOBODY PUNCHES FROM OUT OF REACH (the owner on film 13: "restrict the fighters to punch when they are too far
## from each other and there is no chance to reach the opponent"; tools/fight_persist_rulers.py REACH on that film: 22
## of 39 paws and feints thrown with the hips over 1.30 m apart, 6 of 31 punches never within 0.40 m of the man).
## A punch that misses with nobody making it miss is thrown from where it could land and falls MISS_SHORT_M short (was
## 15-30 cm); a paw or a jab feint only from inside BEAT_REACH_M, a cross or body feint only from inside FEINT_REACH_M.
const MISS_SHORT_M := Vector2(0.06, 0.12)
const BEAT_REACH_M := 1.30
const FEINT_REACH_M := 1.18
const DUCKED_OFF_M := 0.16
const SAME_HAND_MAX_S := 0.45  # ... and only when that lands it this much later at most
const SAME_HAND_S := 0.04      # the same hand again starts this long after control is back (S531)
## S531 takes whose FREE hand leaves the chin by 13-21 cm more than the guard holds it (fight_persist_rulers FREE HAND on
## film 9; every film's critics: "the other hand drops to the hip / flies over the head"): they play only when their
## family owns nothing else.
const FREE_HAND_OUT := ["pro_left_hook_hard", "pro_left_jab_hard", "pro_right_cross_ft", "pro_right_uppercut"]
## BODYCROSS4 (S548, owner C505 on the close body hook's film: "this is wrong , there isno punching on this clip").
## tools/bodycross4_ruler.gd, 120 exchanges a pair on the fixed side camera: pro_body_shot's glove gets 0.01-0.08 m
## (men) / 0.12-0.15 m (women) nearer his skin in the last 0.15 s before the touch and touches with the heads 0.46-0.58 m
## apart - a dip and a lean, no arm travelling to the ribs; pro_kidney_shot's gets 0.85-1.07 m nearer, heads 0.62-0.75 m.
## The bar is 0.25 m of glove travel and heads 0.45 m: a take under it is not picked wherever the pair can be set to
## another take's own range first (from rest, or after a wait at the pocket: Choreographer._pick). Inside a burst the
## pick stays by distance: the long take, cut in part-way with its step in lost, stops 16-17 cm short of him there.
const NO_PUNCH_READ := ["pro_body_shot"]
const PULL_ALONE_S := 0.9       # a plain miss is pulled from only when no punch follows inside this (S531)
const WIND_MIN_S := 0.12      # a take never starts later than this before its contact
## ... a hook, an uppercut or a body shot not later than this (S525, film 3 and 4: a hook thrown second in a
## combination started 0.12 s before its contact, so the take's whole hip turn - 80-110 deg - was joined in three
## frames: "blue spins and shows his back"). It cuts the first punch's way home a little sooner instead.
const WIND_TURN_S := 0.26
## S526 a defence starts this long before the punch it answers lands, part-way into its take (its head still off the
## line on the blow). The dodge and weave takes take 0.43-0.93 s to their furthest point: started from their first
## frame the man ducked before the punch was thrown at all, which reads as bobbing, not as a read (both critics on
## film 4: "each starts 4-6 frames before the punch lands"; 10 frames here - the owned takes travel 30-70 cm).
const DEF_LEAD_S := 0.33
## S526 THE ARM COMES HOME (both critics on films 3 and 4: "the glove leaves the target in 1-2 frames and is back at
## the chin by frame 6"; it stayed out 8-15 frames). The bought takes bring the hand back 0.3-0.5 s after the contact
## (a hook 0.6-1.4 s: clip_db home_s). A punch take is handed back to the guard this long after its contact - a
## straight at once, a hook, an uppercut or a body shot after its follow-through - and the join brings the hand home.
## S531 (fight_persist_rulers ARM HOME on film 9: median 6 frames from full reach, worst 11 on the uppercut and the
## hard hook; the critics on every film: 4-6 a jab, 6-8 a hook): 0.07 / 0.14 -> 0.03 / 0.08, and Player2.JOIN_HOME quicker.
const ARM_HOME_S := 0.03
const ARM_HOME_TURN_S := 0.08


static func arm_home_s(move: String) -> float:
	return ARM_HOME_S if is_straight(move) or move.ends_with("uppercut") else ARM_HOME_TURN_S   # S531: the uppercut take holds its fist up 10 frames


# --- Stun durations by reaction size (scope 3d) ---
const STUN_S := {"light": 0.40, "medium": 0.60, "heavy": 0.80}

# --- Head clearance (scope 3d) ---
const HEADS_APART_M := 0.25   # min gap - head_fwd_m - head_from_hips at every contact

# --- Range in HEAD distance (S525, cause a of both v2 films' first fault: "they fight at hugging distance") ---
## The plan's gap is hips to hips from where the puncher STARTS; the heads are closer by the lean of his take
## (clip_db head_fwd_m: 0-0.26 m) and by the other man's own head, which sits this far in front of his hips in the guard.
const VICTIM_HEAD_FWD_M := 0.02
## How far apart the HEADS are at the contact, at least, by the kind of punch (the critics' bars, first film: straights
## 0.8-1.1 m, hooks 0.5-0.85, uppercuts and body hooks 0.55-0.65; under 0.45 = a tie-up, which we own no take for).
const HEAD_FLOOR_M := {"straight": 0.80, "hook": 0.58, "upper": 0.60, "body": 0.58}
## A landed punch may be planned this much further out than its take's own distance to keep that floor: the one arm
## finish (PunchAim, 0.30 m at most) carries the glove the rest of the way. A take that would need more is SHORT: it
## plays only when its family owns nothing longer.
## The body shot reaches furthest: the one fresh take owned dives the puncher's head to the other man's belt (heads
## 0.34-0.47 m apart on the second film); a straighter arm to the ribs from further out is a real punch.
const REACH_M := {"straight": 0.10, "hook": 0.06, "upper": 0.08, "body": 0.14}

# --- Join times (scope 3d) ---
const JOIN_S := {"punch": 0.15, "reaction": 0.05, "defence": 0.15, "block": 0.05, "guard": 0.30}

# --- Pivot and quiet (scope 3d) ---
const PIVOT_EVERY_S := 25.0   # at least one pivot event every this long
const QUIET_MIN_S := 1.2      # minimum quiet spell for a pivot

# --- Body movement (scope 3d) ---
const WHOLE_BODY_HIPS_M := 0.15  # reaction whose hips_max_m >= this is whole-body

# --- Move categories ---
const PUNCH_MOVES := ["jab", "cross", "lead_hook", "rear_hook", "lead_uppercut", "rear_uppercut", "body_hook", "body_cross"]
## BODYCROSS4 (S548): the punches aimed at the trunk. body_cross = the rear straight to the body (pro_body_cross): the
## rear hand (not in LEFT_HAND_MOVES); a body punch in everything else - the rib aim, the range, the hit man's fold.
## It is not a STRAIGHT here: its take turns the hips 70 deg and changes level, so it starts and comes home like a hook.
const BODY_MOVES := ClipCensus.BODY_FAMILIES
## Takes AUTHORED on the fight's bodies to land by their own keys (BODYCROSS3: the glove sinks 6-8 cm into him, the
## elbow bent 129 deg). When the plan has the pair at such a take's own distance the arm finish (PunchAim) is NOT armed:
## armed, it held the glove on the rib aim point 5 cm off his skin while the body came on - on the pictures the arm
## was straight (168 deg) one picture BEFORE the touch and bent after it, the reverse of a punch (bodycross4_ruler).
const OWN_KEYS := ["pro_body_cross"]
## ... and it lands when the body punch the bout settled lands (the same slot of the exchange: no other punch's time moves).
const IMPACT_AS := {"body_cross": "body_hook"}
const STRAIGHTS := ["jab", "cross"]
const LEFT_HAND_MOVES := ["jab", "lead_hook", "lead_uppercut", "body_hook"]
const PASS_MOVES := ["clinch", "count", "tired", "inside"]


static func is_punch(move: String) -> bool:
	return move in PUNCH_MOVES


static func is_straight(move: String) -> bool:
	return move in STRAIGHTS


static func is_left_hand(move: String) -> bool:
	return move in LEFT_HAND_MOVES


static func is_body(move: String) -> bool:
	return move in BODY_MOVES


static func range_kind(move: String) -> String:
	if move in STRAIGHTS:
		return "straight"
	if is_body(move):
		return "body"
	return "upper" if move.ends_with("uppercut") else "hook"


## How much further out than the take's own distance `own_gap` (hips to hips, its miss or block offset in) a punch is
## planned so the heads keep their floor. `lands`: capped by the arm's reach; a miss or a block is not.
static func head_extra(move: String, own_gap: float, head_fwd: float, lands: bool) -> float:
	var k := range_kind(move)
	var short := float(HEAD_FLOOR_M[k]) - (own_gap - head_fwd - VICTIM_HEAD_FWD_M)
	return clampf(short, 0.0, float(REACH_M[k]) if lands else 0.6)


## A take is SHORT for a landed punch when even the full reach leaves the heads under the floor.
static func is_short(move: String, own_gap: float, head_fwd: float) -> bool:
	var k := range_kind(move)
	return own_gap - head_fwd - VICTIM_HEAD_FWD_M + float(REACH_M[k]) < float(HEAD_FLOOR_M[k]) - 0.02


## ARMSTRAIGHT1 (S615, the one red test of the 11 Dec nightly: player2_test ARMSTRAIGHT, 88% v a bar of 90, the arm
## finish folding the elbow on the four bent straights). THE DISTANCE A LANDED STRAIGHT NEEDS ON THE BODIES THAT FIGHT.
## The census's own distance (`contact_gap_m` x the body's arm size, S537 BOUGHTCLIP1) is measured on mh_boxer_10, and for
## a straight its contact frame is "the deepest frame on the line, whatever its height" (tools/clip_census.gd `_land`: a
## straight is finished by the arm IK) - while its defender holds his face 0.113 m in front of his hips
## (clip_db meta face_from_hips_m). Measured on the two bodies that fight here (PunchReach: what the take's own glove
## front reaches in front of the puncher's place on the contact's own picture, and the mean depth of the face the man it is
## thrown at holds in front of his, over the guard he plays), the take's own glove front arrived 3-16 cm PAST the drawn
## face on 7 of the test's 10 landed straights, and the arm finish - which has to keep the glove ON the face - brought the
## wrist back by that much: the elbow folded by 0.85 of it.
## So a landed straight is planned at its take's own measured reach PLUS the other man's face: the step in stops there, the
## glove lands on the face and the arm keeps the length the take gave it. Hooks, uppercuts and body shots are measured on
## their zone (census `_land`), so their own distance already holds and they are left as they were.
static func gap_for_landed(take: String, lands: Dictionary, face: float, census_gap: float) -> float:
	if take == "" or not lands.has(take) or face < 0.03:
		return census_gap
	return float(lands[take]) + face


static func gap_fit_for(move: String) -> float:
	return FIT_M if is_straight(move) else HOOK_FIT_M


static func impact_s_for(move: String) -> float:
	move = str(IMPACT_AS.get(move, move))
	if BeatClips.IMPACT_S.has(move):
		return float(BeatClips.IMPACT_S[move])
	return 0.45


## Reaction size by the punch: jab light; cross/hooks/uppercuts medium; big head shots heavy; body_hook medium (gutshot).
## S513 (the first v2 film, both blind critics: "the man who is hit barely moves"; the rulers: the head's furthest
## point 15+ frames after the contact): a bought reaction takes 0.2-1.3 s to reach its furthest point. It starts
## part-way in, so the head is furthest REACT_PEAK_S after the glove lands (the join smoother makes the snap).
## S529: 0.13 -> 0.10 - the reaction now starts one picture after the contact (Player2._late) and joins a little slower:
## the head is still furthest 3 pictures after the glove lands (0.10 read 4 on the 30-a-second film).
const REACT_PEAK_S := 0.08
## S530: a body shot FOLDS a man over 5-6 pictures (30-50 cm: at the head's 3 pictures that is 20 cm in one).
const REACT_FOLD_S := 0.17
## S530 NO HEAD OVER THE BAR IN ONE PICTURE (ChoreoReact.start_s): the most a hit head may go over the hips in one film
## picture (the critics' bar is 10 cm with the body's own step back in it), and how much of the way the join has
## gone after 1, 2, 3 ... pictures, 30 pictures a second: "quick" = Player2.JOIN "reaction" 0.04 / 0.12, "snap" = JOIN_SOFT
## 0.025 / 0.20, "fold" = JOIN_FOLD 0.05 / 0.22, "defence" = JOIN "defence" 0.05 / 0.15 (change a join and its way together).
## S531 (film 14: 14 head jumps over 12 cm, though no take moves a head over 5.5 cm a picture - the join's share is
## sized from head_g, which is read against the still Pro guard; the man now comes out of the bouncing wait, 3-5 cm
## from it, and the body's step back rode on top in the same pictures): 0.085 -> 0.065, the margin for both (14 jumps -> 7; the head is furthest 5 pictures after the blow, was 4; 0.075 read 9 and 4.5).
const HEAD_STEP_MAX_M := 0.065
const FILM_HZ := 30.0
const JOIN_WAY := {"quick": [0.26, 0.76, 1.0], "snap": [0.26, 0.65, 0.88, 0.98], "fold": [0.10, 0.36, 0.65, 0.86, 0.97],
	"defence": [0.15, 0.54, 0.875, 1.0], "punch": [0.15, 0.54, 0.875, 1.0]}
const CUT_STEP_MAX_M := 0.06      # a punch started part-way in (a combination's next): its head's step a picture, at most
const CUT_SLIDE_S := 0.10         # ... it lands this much later at most to start earlier in its take
const WEAVE_STRAIGHT := "pro_quick_weave"   # the weave under a jab or a cross (ChoreoReact.defence)
## S530: a weave or a slip that does not step is a U of 8-12 pictures (the coach's bar; the bought takes come up over
## 12-14 more): he is handed back to the guard this long after his head's lowest point and the guard's join brings him up.
const DEF_UP_S := 0.20
const DEF_EARLY_S := 0.15         # a defence may start this much sooner than DEF_LEAD_S to play more of its take
const KNOCK_MIN_S := 0.30   # S531: a hit man gives his ground over this long at least (was 0.18: 6 cm a picture under the head's own snap)
const REACT_VARY_SCORE := 0.30
## S526 SIZED TO THE PUNCH (four films, both critics, item 1 every time): how far the hit head should travel against
## his own body, by the punch (their asks: jab 10-12 cm, cross 20-25, hook 25-30, uppercut 15-20, a body shot a fold
## of 30-50). The reaction take whose own head travel (clip_db head_rel_m) is nearest plays; a big shot asks more.
## (The film's ruler reads about 0.8 of a take's head_rel_m, so the asks sit a little over the critics' numbers.)
const REACT_HEAD_M := {"jab": 0.11,   # S531: 0.15 read 16 cm on films 9 and 10 (bar 8-12; "a jab knocks the head back further than a cross")
	 "cross": 0.24, "lead_hook": 0.24, "rear_hook": 0.24, "lead_uppercut": 0.18,
	"rear_uppercut": 0.18, "body_hook": 0.30, "body_cross": 0.30}
const REACT_BIG := 1.4
const REACT_FRESH_M := 0.12       # a reaction not yet shown in this exchange may be this much further from the fit (S531)
const REACT_VARY_M := 0.045       # takes this near the best fit share the punch (variety)
## The census drops a reaction whose face tips up over 15 deg ("face to the lights", r14). A head snapped back by a
## cross, a hook or an uppercut tips up by its nature: for those punches a take dropped ONLY for that, up to this, plays.
const REACT_FACE_UP_OK_DEG := 30.0
## Takes that build too slowly to read as a hit: the head is furthest 9 frames after the blow wherever the take is
## started from (measured on the bout, s525/h; the critics' bar is 2-3). They play only when nothing else fits.
const REACT_SLOW := ["pro_hit_by_jab_v1"]
## S529: 0.45 -> 0.32 (film 6, both critics: after the hit both gloves "drop and splay to his chest and hip for 6
## frames" - the reaction takes' own tails; their bar: the guard back up in 6-10 pictures).
const REACT_TAIL_S := 0.32        # a reaction hands back to the guard this long after its head's furthest point
const REACT_STAGGER_S := 1.0      # ... a body shot's after its stagger, this long at most


static func react_peak_s(move: String) -> float:
	return REACT_FOLD_S if is_body(move) else REACT_PEAK_S


static func react_head_m(move: String, big: bool) -> float:
	return float(REACT_HEAD_M.get(move, 0.15)) * (REACT_BIG if big else 1.0)


static func react_size_for(move: String, big: bool) -> String:
	if big and not is_body(move):
		return "heavy"
	if move == "jab":
		return "light"
	return "medium"


static func stun_for(size: String) -> float:
	return float(STUN_S.get(size, 0.40))


static func join_for(kind: String) -> float:
	return float(JOIN_S.get(kind, 0.15))
