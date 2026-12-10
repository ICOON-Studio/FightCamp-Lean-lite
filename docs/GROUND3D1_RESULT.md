# GROUND3D1 - the ground fight in 3D inside the fight screen (S611, FIGHT3D scope phase 4; branch `ground3d1`)

Brief: `ops/research/TASK_GROUND3D1.md`. Worktree E:/FightCamp/wt/cage3d1, cut from origin/main 327ee5b15. Pushed, not merged.

## In plain words
- **The 2D mat is gone from the 3D fight.** Takedowns, guard pulls, every ground position, passes, sweeps, escapes, the back
  take, the submissions (with the tap or the escape after them) and the stand-ups now play on **our two 3D men in the cage, in
  their MMA kit**. The motion is GrappleMap, played the way the Grappling theatre plays it (the "pure arm" you called good).
  The 2D ground pictures are still used for the PICTURES view and for headless runs (the control arm).
- **Nothing is faked.** A card with no clean GrappleMap sequence (ground strikes, upkicks, the follow-down, a stopped pass or
  shot) is shown by the position held, and it is **listed** below. Stand-ins (a move of the same family) are listed too.
- **Nobody inside the other.** `tests/md_clip_test.gd` now plays every distinct ground beat of the 64 fixture bouts (49 of them,
  each position held with either man on top) and reads every drawn frame: **0 frames** with a head or trunk inside the other
  man. Its control (both men drawn on one man's joints) reads inside, so the ruler can see the fault.
- **Three ground cameras for your pick** are on the board (**Q-S294-459**, sheet attached). Until you pick, the game uses **A, high
  top-down** (your S601 ask).
- **The ladder** (GROUNDLADDER1 step 1, display only): on the ground, a slim strip at the bottom of the band shows the top man's road
  GUARD -> HALF GUARD -> SIDE CONTROL -> MOUNT -> BACK. The current place is lit, each arrow shows the move that climbs it, and the
  finishes are red tags. Everything is read from the content. There is no rule change. The STRIKE / PASS / SUBMIT word is not in
  this task.

## What changed (files)
| file | what |
|---|---|
| `scripts/fight3d/md/MDGround.gd` (new, pure) | duel position -> the GrappleMap position held; card -> GrappleMap transition ids (per start position); GAPS; STAND_IN; TRIM; `frames_of` (GROUNDFIX's cleaned copy `assets/grapplemap/authored/` where one was filed, else the map's recording); `top_of` (Core height, or who is behind for the back); `ladder(cards)` from the content |
| `scripts/fight3d/md/MDBeatList.gd` | ground rows: `_ground()` makes one beat per ground card (kind takedown / ground / standup, `from`, `to`, `ok`, `fin`, `ids`, `dur`), the referee's stand-up too; no "2D mat" gap is left. **The clinch now stands**: cards played from the clinch are punches / steps (before, the clinch fell into the old ground branch and showed nothing) |
| `scripts/ui/mmaduel/PC3DGround.gd` (new) | GrapplePlayer + GrapplePose on the stage's two men: each sequence is laid on the last one's end (the theatre's join), the men are labelled once by who is on top (on the ground: at the first frame; from the feet: at the last), the sequence is fitted onto the pose on screen, the landing position is appended and held, and it is played to fit the beat. The standing modifiers are switched off while it drives the men. After a stand-up the men go back to the standing player. Also the three lenses, and the bones as drawn for the click targets |
| `scripts/ui/mmaduel/PCGroundLadder.gd` (new) | the ladder strip (starts right of the LOG line) |
| `scripts/ui/mmaduel/PC3D.gd` (ground switch only, 500 -> 496 lines) | 3D stays on through the ground; `_fire` hands takedown / ground / standup beats to PC3DGround; the ground lens replaces PC3DCam while grounded; a ground strike shows its hit flash; the 2D ground pictures' 2.2 s wait is gone; `_bone` reads bones as drawn (`PC3DGround.bone`: a read from outside gets the pose before the modifiers, which put the click targets 0.4-0.9 m off on the ground). The header was shortened to stay under 500 lines |
| `tests/md_ground3d_test.gd` (new, RED_TEST) | every ground event of the 64 bouts -> a sequence (ids real, keyframes loadable) or a listed gap; no "2D mat" beat; every position a GrappleMap position; the ladder's places / arrows / finishes from the content. Red on main by construction: `MDGround.gd` does not exist there, so the preload fails (not run on main) |
| `tests/md_clip_test.gd` | + the ground section (ruler, control, `ground` / `only=<card>` args) |
| `tests/md_beatlist_test.gd` | its own strike count now includes the clinch (one line, the deliberate change above) |
| `tools/ground3d1_stills.gd`, `tools/ground3d1_probe.gd` | the game-view stills (A/B/C, `real=1` the real fight screen); per-keyframe head / trunk distances in the data |
| `docs/ground3d1/` | stills, `cams_sheet.jpg`, `report.json` |
| `ops/AgentComms/questions.json` | **Q-S294-459** (the camera pick). `agent_comms.py ask` wrote it into this worktree, not the live board in E:/FightCamp/Lean: it reaches his board when this branch is merged (or re-ask from Lean) |

`scripts/grapple/` is untouched.

## Card -> GrappleMap sequence table
**S612 change (GROUNDPICK1):** the open guard is now held on **591** combat base vs flat butterfly (188 is tagged top_airborne in
GrappleMap: the top man read as diving head-first) and the mount on **352** strike threat from mount (150 lies chest to chest, a
low mount; 352 sits up on him). Both are the map's own recordings (no cleaned copy needed): md_clip_test ground 0 frames inside on
49 beats, md_ground3d_test 0 failures. Candidates compared: docs/groundpick/candidates.jpg; the new look: docs/groundpick/after.jpg.
The line below still names the first picks.

Positions held: CLOSED_GUARD **376** closed guard w/ 100% (cleaned copy) · OPEN_GUARD **188** butterflies engaged (cleaned) ·
HALF_GUARD **548** half guard w/ underhook (cleaned) · SIDE_CONTROL **225** side control w/ head&arm (cleaned) · MOUNT **150** mount
(cleaned) · BACK_CONTROL **244** straight back w/ seatbelt (cleaned). (110, posture broken full guard, was the first pick for
the closed guard: on our men the top man's head sat 6 cm inside the guard player's trunk, so it was replaced.)

| card | from | GrappleMap | note |
|---|---|---|---|
| double_leg | feet | 2016 to double + 1038 takedown | the theatre's double-leg chain |
| single_leg | feet | 2016 + 1038 | **stand-in**: the double-leg (no clean single-leg finish to a guard) |
| bodylock_throw | feet | 1751 throw | |
| pull_guard | feet | 1293 pull guard | |
| guard_pass | open / closed guard | 976 pass successful | from the closed guard: **stand-in** (the butterfly pass) |
| half_guard_pass | half | 1008 knee cut | the theatre's knee-cut chain |
| side_control_advance | side | 735 tip toe mount | |
| take_the_back | mount | 634 top gets seatbelt | |
| close_guard | open guard | 624 bottom closes guard | |
| scissor_sweep | closed guard | 1359 sweep (cleaned) | |
| bridge_escape | mount | 623 upa escape (cleaned) | |
| hip_escape(_basic) | open guard | 624 | **stand-in**: the bottom man closing his guard (the rules land it in the closed guard) |
| hip_escape(_basic) | half | 1277 shrimp escape (cleaned) | |
| hip_escape(_basic) | back | 915 escape (cleaned) | |
| hip_escape(_basic) | side / mount / closed guard | 989 shrimp escape (cleaned) | mount, closed guard: **stand-in** |
| technical_standup(_basic), ref stand-up | any | 940 stand up | **stand-in**: one stand-up for every position |
| stand_away | any | 718 stand up | |
| armbar | closed guard | 693 (first 2 keys trimmed) | the first keys put the top man's head in the guard player's belly on our men |
| armbar | mount | 1059 arm bar | **stand-in**: the knee-on-belly armbar (GrappleMap has no armbar from mount) |
| triangle_choke | closed guard | 1032 tap-through triangle | |
| rear_naked_choke | back | 1237 trap arm and choke | |
| a submission | | | a tap (OVER by SUBMISSION) holds the lock; an escaped one goes back to its position |
| **GAP** ground_pound, ground_strike_basic | | none | the position held, the hit flash on the man |
| **GAP** basic_upkick | | none | the position held, the hit flash |
| **GAP** follow_down_basic | | none | a cut to the position |
| **GAP** a stopped pass / sweep / stand-up | | none | the position held |
| **GAP** a stopped shot | | none | they stay standing (no sprawl sequence) |
| breath, study, focus (on the ground) | | none | the position held, breathing (nothing to move) |

Over the 64 bouts: **1,116 ground beats; 321 play a GrappleMap sequence and 795 hold the position** (mostly breaths / reads, then
ground strikes, upkicks and stopped moves). The beat list's gap counts: ground_strike_basic 132, a stopped stand-up 62, upkick 55,
hip escape stopped 36; stand-ins: technical stand-up 66, hip escape 45, single leg 44.

## The cameras (his pick: Q-S294-459)
`docs/ground3d1/cams_sheet.jpg`: the same 11 moments through A (high top-down, 40 deg lens 2.75 m up), B (low side-on, 0.9 m,
like the standing lens) and C (three-quarter high). The lens sits on the side away from your man and eases like the standing one.
B looks through the fence on several moments, and C has a post in the way on side control and armbar (the fence fade only half
clears them). If you pick B or C, those need fixing first. A is clean on all 11.

## Stills (opened by me, file tool only)
- `docs/ground3d1/A_*.png` (the game's camera until his pick): takedown, open guard, closed guard, half guard, side control, mount,
  back, armbar, triangle, the choke's tap, stand-up, each with the ladder. Both men are in the band on every still (report.json
  `in_band` true for all 11: heads and hips projected from the bones as drawn).
- `docs/ground3d1/B_*.jpg`, `C_*.jpg`: the other two lenses.
- `docs/ground3d1/real_screen_*.png`: **the real fight screen** (chain wrestler v BJJ technician, seed 612, auto): the ground in
  3D under the HUD, the ladder lit on GUARD / CLOSED GUARD, "YOU ON TOP".
- What I see and you should judge: the open-guard hold (188, butterfly with double unders) reads as the top man lying flat between
  the legs. In mount (150) the top man lies low and from above hides the bottom man's head. Mid-move stills (takedown, stand-up)
  are the blend in motion. These are GrappleMap's own poses: change a pose by picking another position id in MDGround.POS.

## RESULT lines
- RESULT: tests/md_ground3d_test.gd -> `MD GROUND3D 64 bouts, 1116 ground beats: 321 play a GrappleMap sequence, 795 hold the position (listed / a breath)` ... `MD GROUND3D: 0 failures` (rc 0)
- RESULT: tests/md_clip_test.gd -> `PASS CLIP no body inside the other on 63 kicks fired from LONG/MID/CLOSE (0 frames inside)`, `PASS CONTROL GROUND both men on one man's joints read inside (20 frames)`, `PASS CLIP GROUND no head or trunk inside the other on 49 ground beats (0 frames inside)`, `MDCLIP failures=0` (rc 0)
- RESULT: tests/md_beatlist_test.gd -> `MD BEATLIST: 64 bouts, 15414 lines, 3167 beats, 0 failures` (rc 0)
- RESULT: tests/mmaduel_screen_test.gd -> `MMADUEL SCREEN: 3894 checks, 0 failures` (rc 0)
- RESULT: tests/cage_set_test.gd -> `CAGE_SET failures=0` (rc 0)

## Left for later (not faked, not in this task)
- Ground strikes / upkicks have no motion: a strike sequence on our men (a posture-up + punch layered on the held position) is the
  next ground take (scope phase 6 style: lift from film).
- The click targets on the ground use the standing shapes (head / body / legs from the bones as drawn). They land on the men, but
  their sizes were tuned for standing.
- GROUNDLADDER1 step 2 (the STRIKE / PASS / SUBMIT word) needs its balance measurement first.

GROUND3D1 DONE
