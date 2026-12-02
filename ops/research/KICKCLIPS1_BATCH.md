# KICKCLIPS1 - the motion clips the fight needs before kicks, wrestling and submissions can be SEEN (S595)

Owner, 2 Dec: "fight is not that bad , but i want to see it with kicks and wrestle and submisions"; then "have we added the
kicks yet ?". The rules exist as a test (`proto/twohands/core/fight4m_*.mjs`, map `ops/research/FIGHT4MMA_MAP_S591.md`,
being revised by Arena, then two fresh critics). A page also needs PICTURES of every move, and those come from motion clips on
our own fighter (the same route as the boxing pictures: clip -> our rig -> rendered frames -> layers).

## What we own today
| Move in the map | Clip | Pictures on the page |
|---|---|---|
| Low Kick | `assets/anim/kicks/low_kick_mixamo.fbx` | landed, blocked, missed - both men, two ranges |
| Teep | `assets/anim/kicks/teep_mixamo.fbx` | landed, blocked, missed - both men, two ranges |
| Check (the leg block) | from the low kick runs | both men |
| Clinch (the hold) | boxing clinch run | one run |

## What is missing (no clip, so no picture)
Standing: Body Kick, Head Kick, Knee, Knee to the Head, Catch (a caught body kick), Takedown (the shot) with the man taken
down, Sprawl (the takedown stopped), Tie Up, Pull Guard.
On the ground: the two men in guard and in mount (top and bottom), strikes from the top, a sweep / stand up, and the holds the
map uses (an armbar, a choke from the back, a triangle), each with the man caught in it.

## The batch (free, Mixamo, your Adobe sign-in in Chrome)
Mixamo clips are free to use in a sold game. One search and download per move, FBX Binary, With Skin, 30 fps, as the two kick
clips above were taken. Search words, to be checked by eye on Mixamo's own preview before each download (a clip that aims at
the sky or is plainly a dance is skipped and listed):
1. roundhouse kick (body height), high / head kick, knee strike - the three that complete KICKS.
2. takedown, double leg (attacker and victim), sprawl - WRESTLING standing.
3. ground: mount, guard, ground and pound, armbar, rear naked choke, triangle - whatever Mixamo has of them; the ones it does
   not have are named in the result so we know what must be bought or made.
About 10-15 files, a few MB each, into `assets/anim/kicks/` and a new `assets/anim/grapple/`, with a CREDITS.md line each.
Nothing is bought. Nothing goes into the game until the rules pass the critics at 8 / 8; the clips only make the page possible
the day they do.

## What it does not decide
The order stays: kicks first on a page, then the clinch and takedowns, then the ground. If Mixamo lacks the ground holds, the
next question to you is a paid pack - not asked here.

## RESULT (S595, 2 Dec) - his board answer Q-S294-368: "Yes, download it" - NOTHING HAD TO BE DOWNLOADED
Checked the disk first (owner S215): `C:\Users\user\Downloads` already holds 487 Mixamo FBX from 28 Sep. The batch was in it.
Copied under clear names to `E:\FightCamp\downloads\mixamo_s595\` (19 files, 11 MB; OUTSIDE the Godot project until the picture
worker FIGHT4PIC5 has landed, so no import runs under its renders; then `assets/anim/kicks/` and `assets/anim/grapple/`):

| our name | Mixamo file | for |
|---|---|---|
| kicks/body_kick_mixamo.fbx | Mma_Kick__Mma_Medium_Kick | Body Kick |
| kicks/roundhouse_mixamo.fbx, roundhouse_rear_mixamo.fbx | Mma_Kick__Mma_Roundhouse_Kick, Kicking__Roundhouse_Kick_With_The_Rear_Foot | Body Kick, second takes |
| kicks/head_kick_mixamo.fbx | Mma_Kick__Mma_High_Kick | Head Kick |
| kicks/spin_back_kick_mixamo.fbx | Mma_Kick__Mma_Spinning_Back_Kick | Spinning Back Kick (KICKSPEC1) |
| kicks/side_kick_mixamo.fbx | Mma_Kick__Mma_Side_Kick | spare |
| kicks/knee_mixamo.fbx, knee_short_mixamo.fbx | Illegal_Knee__Muay_Thai_Illegal_Knee, Illegal_Knee__Boxing_Illegal_Knee | Knee, Knee to the Head |
| kicks/flying_knee_punch_mixamo.fbx | Flying_Knee_Punch_Combo__Jumping_Knee_Followed_By_A_Punch | the nearest thing to a Superman Punch |
| kicks/elbow_mixamo.fbx, elbow_cross_mixamo.fbx | Illegal_Elbow_Punch__Illegal_Elbow_To_The_Head, __Illegal_Cross_Elbow | Elbow |
| kicks/mma_idle_mixamo.fbx | Mma_Idle__Mma_Standing_Idle | a kicker's stance |
| grapple/takedown_gnp_attacker / _victim | Double_Leg_Takedown_*__Mma_Takedown_To_Ground_And_Pound | Takedown + strikes from the top (a PAIR) |
| grapple/takedown_stand_attacker / _victim | Double_Leg_Takedown_*__Mma_Takedown_To_Standing_Mma_Idle | Takedown, both get up (a PAIR) |
| grapple/throw_attacker / _victim | Shoulder_Throw_Aggressor / _Victim | Trip / throw from the clinch (a PAIR) |
| grapple/grab_slam_mixamo.fbx | Grab_And_Slam | spare |

NOT LOOKED AT YET: none of these has been played on our fighter (owner S566: watch a clip before recommending it). First job
once the GPU is free: `tools/kick_probe.gd` / the pics2d kick route on each, stills opened, the bad ones named.

Mixamo searched in Chrome (own window, not signed in - search and preview need no sign-in), 24 words: it has NO sprawl, armbar,
choke hold, triangle, mount, guard, clinch or superman punch. "Smash" is a rifle butt and "Getting Smashed" a knockdown by a large object (both
previewed); "Strangling / Being Strangled" and "Hold Off / Knock Off Assailant" were NOT previewed. So: kicks, knees, elbows and the takedown are covered by what he owns; the SPRAWL and
every GROUND HOLD have no Mixamo clip. Known wall (ops/research/topics/ground.md, BJJ_SOURCES_S334.md: the BJJ Blender set and
GrappleMap are on disk under E:\FightCamp\downloads). That is the next question when the ground reaches a page - not before.

## KICKCLIPS2 (S596) - each clip PLAYED ON OUR BOXER and looked at (his game closed)
`tools/kick_sheet.gd` (RkRetarget, raw, side camera, 8 moments; the target at 1.25 m for kicks, 0.6 m for knees / elbows) +
`tools/kick_sheet.py` -> sheets in E:/FightCamp/tmp/kickclips2/sheets (four on the review board, S596).
| take | on our rig | verdict |
|---|---|---|
| body_kick | rear shin to the ribs, foot 0.95 m, slide 0.17 m | KEEP - the Body Kick |
| head_kick | rear leg to the shoulder / head, 1.27 m | KEEP - the Head Kick |
| roundhouse | belly height, then he turns his back (overcommits) | KEEP - the MISSED body kick |
| roundhouse_rear | thigh height, standing foot planted (0.02 m) | KEEP - a second low kick |
| spin_back_kick | the spin reads, heel at shoulder height; ends inside his guard (hips 0.67 m) | KEEP - KICKSPEC's spin card |
| side_kick | lead leg, back to the camera, slide 0.54 m | spare |
| knee, knee_short | at Close the knee drives into the belly | KEEP - the Knee |
| elbow, elbow_cross | at Close a short swing at head height | KEEP - the Elbow (small on a picture) |
| mma_idle | a kicker's stance, still | KEEP |
| flying_knee_punch | the take carries him 3.8 m, out of the ring | NOT KEPT |
| takedown_gnp / takedown_stand / throw (PAIRS) | the attacker and the victim do not meet on our rig - as authored the shot goes AWAY from him, turned half round (vflip) it goes past him; the throw flies off the camera | clips fine, PLACEMENT NOT SOLVED: a pair-alignment step (victim's hips to the attacker's hands at contact) is the job the day the ground reaches a page; left untracked |
| grab_slam | a solo slam of an empty floor (no victim take) | NOT KEPT |
Committed: the 11 KEEP files + CREDITS.md lines. Nothing in the game loads them yet (the page's picture runs come first).
PAIRS SOLVED (S596, later the same day): `tools/kick_sheet.gd vflip=1 align=1` (victim turned half round, then moved flat so
his hips sit between the attacker's hands at 40% of the take) - all three pairs meet: takedown_stand (shot, down, he stands),
takedown_gnp (down, on top, punches), throw (over and down; the take travels 4.5 m, so start it mid-ring). Committed with
assets/anim/grapple/CREDITS.md; grab_slam stays out. Sheets: E:/FightCamp/tmp/kickalign_v1/sheets/.
