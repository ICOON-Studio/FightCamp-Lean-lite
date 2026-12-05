# REFHIT1 - our fight pictures beside real boxing film: hit reactions, the guard, the whole-body punch (S600, 5 Dec 2026)

Brief: ops/research/TASK_REFHIT1.md. Branch `refhit1` (docs + tools only, not merged). The owner's words: "try to find real
footqage from youtube,pinterest or whaver source ... and compare your animations with the videos"; "fix all those to match
their level you have footage to compare and reference now".

Prior research followed: FIGHT_VIDEO_DATASET_S495 (free list: newsreels, no slow-motion pro hits in it; so this study used
public YouTube highlight clips as REFERENCE ONLY), K57_WATCH_LIST_3 and K60_WATCH_LIST_5 (Kalli's slow-motion lists: most clips
below come from them), K51_THE_HIT_RESPONSE (head first, trunk follows), S310_REAL_FIGHT_GAPS (the hit man answers in
0.1-0.3 s, never freezes), REFVIDEO1 (guard never still, the hit man moves before contact, whole-body punches), CASCREFINE1
and GROUNDLOCK1 (the three-strength takes, rolled back for the twist), G86 (physics owns the KO), R121 (Undisputed).
METHOD lines followed: takes, not timers; poses to the owner's eye before anything is installed. Nothing was installed.

## The answer in short
- **Every family has one gap in common: the man hit is frozen before the punch lands.** Our head moves 0.00-0.11 head widths in
  the 420 ms before contact. In all 22 film clips he is already moving (stepping, lifting a glove, dipping) when the glove arrives.
  This is MOVEPUNCH's first job, as the program says.
- **Our straights hit far too hard and too fast.** A jab throws the head 1.3 head widths and the trunk 33 degrees in one 60 ms
  frame; on film a jab moves the head 0.3-0.8 head widths and the trunk under 15 degrees, peaking at 100-170 ms. The cross and the
  rear uppercut are worse (2.0 head widths, 68 degrees): the man curls up and turns away.
- **The rear uppercut plays the cross take** (same numbers to the hundredth): his head goes DOWN and away. On film an uppercut
  lifts the head up and back, the man stays upright.
- **Hooks and the lead uppercut are in the film's range** (0.58-0.75 head widths). The lead hook throws both gloves above the head,
  which no film clip shows.
- **The KO is a stiff backward plank**; in all four film knockdowns the knees go first and the man drops down, not back.
- **The guard is one still picture or a 5-frame bob**; on film the feet move every 0.3-0.7 s.
- **The bought takes on disk do not fix the straights as they are**: the CASCREFINE1 light / heavy takes are closer in head
  travel (0.30 / 0.52 head widths on the jab), but they turn the whole man to face the camera, the twist the owner rejected
  ("wtf are this twisting !!!"). So the straights are RE-AUTHOR, with the film's numbers below.

## Footage (reference only)
Downloaded once with yt-dlp, 720p video only, no sign-in, no bot check met; 16 files, 457 MB in total (under the 1.5 GB cap),
read as frames with OpenCV, deleted after the frames were sampled. Frames and sheets stay in `ops/previews/s600_refhit1/`
(git-ignored, not in docs, not on the public copy). Licence of every clip: the standard YouTube licence (no reuse right) -
used for measurement only, nothing of theirs is copied into the game or into this repo. All adult professional bouts.
Slow-motion clips: the slow factor is MY estimate from the punch's own extension time (a straight takes ~0.10-0.15 s to reach),
so their ms are approximate; the real-speed clip (Rodriguez-Lopez, 30 fps) anchors the timing.

| id | clip (URL) | time used | rate in file | slow factor (est.) | size | family |
|---|---|---|---|---|---|---|
| R1 / G1 / W1 / W2 | youtube.com/watch?v=5zcNC_CxaPo (Rodriguez v Lopez, 4K highlights, real speed) | 539.6, 540.3, 200.3, 204.0, 228, 470 s | 30 | 1 | 90 MB | jab, guard, whole body |
| R2 / H1 / H3 | youtube.com/watch?v=TimEDZJ2zh8 (Golovkin slow-motion highlights) | 152.4, 307.4, 184.6 s | 60 | ~2.5 | 117 MB | jab, hook |
| R3 / R4 / H2 / H4 / C3 | youtube.com/watch?v=6E-JTXpyGAg (TNT super slow motion compilation) | 212.3, 217.6, 252.5, 40.1, 116.6 s | 25 | ~3 | 40 MB | jab, hook, cross |
| C1 | youtube.com/watch?v=2m1Ftv_l_Xc (Canelo v Golovkin, slow motion) | 7.6 s | 25 | ~5 | 4 MB | cross |
| C2 | youtube.com/watch?v=jU4inwkIymE (Jacobs v Arias, slow motion close-up) | 3.53 s | 30 | ~3 | 4 MB | cross |
| U1 / W3 | youtube.com/watch?v=owolgikN5og (Joshua v Klitschko uppercut) | 6.52 s | 25 | ~2 | 3 MB | uppercut, whole body |
| U2 / K4 | youtube.com/watch?v=6fz094_TmCY (Davis v Santa Cruz) | 5.95 s | 50 | ~2 | 5 MB | uppercut, knockdown |
| U3 | youtube.com/watch?v=VAToqrT-yTk (Davis knockouts, super slow motion) | 104.3 s | 30 | ~8 | 48 MB | uppercut |
| B1 | youtube.com/watch?v=vOFmsN3JROs (K. Davis body shot) | 27.65 s | 60 | 1? | 37 MB | body |
| B2 / B3 | youtube.com/watch?v=USA710Spx9A (Garcia v Campbell body shot) | 21.0, 4.8 s | 30 | ~3 | 8 MB | body |
| K1 / W4 | youtube.com/watch?v=isLkzN3d7rA (Frazier v Ali, the knockdown) | 14.45 s | 60 | ~2 | 8 MB | knockdown, whole body |
| K2 | youtube.com/watch?v=KaLJ5ptxRVU (Wilder v Fury round 12, angle 3) | 62.3 s | 30 | ~3 | 18 MB | knockdown |
| K3 | youtube.com/watch?v=wiEPFcBk4q8 (Canelo v Khan, side view) | 10.5 s | 60 | ~4 | 12 MB | knockdown |
| - | TeWh4dyR4CU, bq_869UCaxE, sl32L44HohU | scanned, not used | | | 62 MB | - |

## Method
1. Overview contact sheets of each video (tools/refhit_scan.py), then every frame around a landing (tools/refhit_frames.py) to
   find contact: the first frame where the glove touches the head or body.
2. One sheet per family (tools/refhit_sheet.py): the film rows on top, our installed runs below
   (`proto/twohands/img/anim/frames.json` `landed` runs on main 5422f64b2, red punches, as the page draws them: red on the
   left, no flip needed), every column at the same ms from contact. The film tile shows its frame offset in the clip's own
   frames and the real ms; our tile shows our nearest frame and its own ms (our runs have 11 frames at -420 ... +300 ms).
3. Numbers for OUR runs are measured from the runs' own part masks (tools/refhit_measure.py: label 9 = the hit man's head,
   3 = his legs; head travel in head widths, trunk lean from pelvis to head, the lowest foot pixels). Film numbers are by eye
   on the sheets (head width = the hit man's head on that frame).
4. One-rep trial first: the jab sheet alone, opened, before the rest (it worked; the method was kept).

Sheets (not in git): ops/previews/s600_refhit1/scan/jab_try1.jpg, fam_cross / fam_hook / fam_uppercut / fam_body /
fam_knockdown / fam_guard / fam_wholebody .jpg, repick_straights.jpg, repick_straights_heavy.jpg, repick_hooks_body.jpg.
Our frames alone (in git): docs/refhit1/ours_*.jpg; the drawn chart: docs/refhit1/chart_head_travel.jpg.

## The numbers table (the man hit, 0-300 ms after contact)
"hw" = head widths. Film = the range over the family's clips. Ours = shipped run (range 2 unless named), measured from masks.

| family (clips) | | head starts moving | peak head travel | peak at | trunk lean change | feet | back to guard | before contact |
|---|---|---|---|---|---|---|---|---|
| jab (R1-R4) | film | +33-67 ms (f+1-f+2) | 0.3-0.8 hw | 100-170 ms | under 15 deg | planted; R2 one short step back | 170-300 ms, gloves never leave the face | moving in all 4 |
| | ours | first frame (+60 ms) at 85% of peak | 1.30 hw | 120 ms | +33 deg | front foot slides 0.44 hw | 300 ms | still (0.06 hw max in 420 ms) |
| cross (C1-C3) | film | +33-70 ms | 0.5-1.0 hw (C2 sideways snap) | 100-170 ms | 10-20 deg | planted | 250-400 ms | moving |
| | ours | +60 ms at 90% | 2.01 hw | 120 ms | +68 deg, curls and turns away | slides 0.52 hw | not back at 300 ms (0.70 hw) | still |
| hook (H1-H4) | film | +33-70 ms | 0.5-1.0 hw, the face turns 30-60 deg | 100-200 ms | 10-20 deg turn | planted (H3 a step) | ~300 ms, gloves stay at guard height | moving |
| | ours lead / rear | +60 ms at 90% | 0.75 / 0.69 hw | 120 ms | +14 / -17 deg | 0.37-0.54 hw slide | 300 ms | still |
| uppercut (U1-U3) | film | +40-70 ms | 0.5-1.0 hw UP and back | 100-200 ms | leans back 10-15 deg, upright | planted (U2, U3 then go down: KOs) | U1 ~300 ms | moving |
| | ours lead / rear | +60 ms | 0.58 hw up / 1.94 hw DOWN and away | 120 ms | -3 / +66 deg | 0.05 / 0.51 hw | lead never fully back; rear 0.68 hw off at 300 | still |
| body (B2 only readable: THIN) | film | head under 0.3 hw at contact | - | fold starts +150-300 ms | 10-20 deg forward, late | one step back; down seconds later | - | moving |
| | ours hook / cross / jab | +60 ms | 1.47 / 1.55 / 1.53 hw | 200 ms | 36-41 deg fold by 200 ms, plus a 12 deg jump ON the contact frame | 0.9-1.3 hw slide | not back at 300 | still |
| knockdown (K1-K4) | film | head turns +30-70 ms | - | - | knees start to bend +150-300 ms; hips drop straight down | sits / kneels by +500-900 ms (K1, K2); K3 topples forward over 1-2 s | - | - |
| | ours (cross_ko, lead_hook_ko) | +60 ms | 5.8 hw by 900 ms, falling BACK | - | 74 deg back, knees straight (a plank) | feet stay put until he lands flat at ~1120 ms | - | - |

The guard (G1-G3, real speed): on film no pose is held for more than about 0.2 s; the feet shift every 0.3-0.7 s; the head is off
the centre line by 0.3-0.5 hw and comes back; the gloves drift. G2 and G3 are wide shots with the men small and at the frame
edge (G1 is the clear one). Ours: `guard` is one picture; `guard_bob` is 5 frames over 0.4 s with the feet fixed.

The puncher (whole-body punch; W3 and W4 readable, W1/W2 too small for the heel): film trunk turn 30-60 deg on power shots, rear
heel up at contact, a step in, knees bent (W4 drops low). Ours (tools/refhit_measure.py, PUNCHER=1): cross trunk 31-34 deg into
the punch and a 1 hw step in and out - inside the film's range; rear hook 15-17 deg, lead hook 9-14 deg - under it, and the rear
heel never lifts on the hooks (by eye).

## Verdicts
| family | verdict | why, and what the take needs (numbers from the film) |
|---|---|---|
| jab | RE-AUTHOR | Shipped Get_Hit_Type02 at 2x: 1.3 hw, 33 deg, peak in one frame. The disk's closer takes (CASCREFINE1 light 0.30 hw, heavy 0.52 hw) turn the man to the camera (repick_straights_heavy.jpg), the rejected twist. Needs: head 0.3-0.8 hw straight back, trunk under 15 deg, no trunk yaw, onset +33-67 ms, peak 100-170 ms, back 170-300 ms, gloves stay at the face, feet planted (a short step back on a hard one). The shipped take, facing kept, at about 0.4-0.5 amplitude and about 1.3x instead of 2x may be enough - to prove on poses first. |
| cross | RE-AUTHOR | Shipped Get_Hit_Type03: 2.0 hw, 68 deg, he curls up. CASCREFINE1 heavy is 1.05 hw but twists and slides the feet 0.6-1.0 hw. Needs: head 0.5-1.0 hw back or sideways, trunk 10-20 deg, upright, peak 100-170 ms, back 250-400 ms, feet planted. |
| hook | rear: KEEP / lead: RE-AUTHOR | Rear hook (Get_Hit_Type06_Head_L): 0.69 hw, upright, gloves at the face - reads like H2 / H4. Lead hook (Type04_Head_R): travel right (0.75 hw) but both gloves go above the head. Needs the gloves to stay at guard height and the face to turn 30-60 deg. Both lack the visible head turn of H1. |
| uppercut | lead: KEEP / rear: RE-PICK | Lead uppercut: 0.58 hw UP, upright - like U1. Its pictures are older (S572 LAYERS1, git log), drawn with the v2 library's short reaction (pics2d_set.REACT), not an Animo take: FILMANIM1 did not re-render it. Rear uppercut was re-rendered by FILMANIM1 with Get_Hit_Type03 (the cross take; restored by HITBACK1 today): head down, 66 deg. RE-PICK: give the rear uppercut the same v2 reaction the lead uppercut ships with (on disk, already drawn on our boxer). The CASCREFINE1 light uppercut (l65_uc_6_10.jpg in ops/previews/s596_cascrefine1) also goes up and back, but it has the same trunk turn as the other CASCREFINE1 takes. |
| body | THIN - not judged | Only B2 is readable (B1 and B3: the man hit is hidden or has his back to the lens). What B2 and the shipped numbers say, to check with more film: ours folds 36-41 deg by 200 ms and slides 0.9-1.3 hw; on B2 the fold is late (+150-300 ms) and 10-20 deg. A measured defect, not a film question: the body runs JUMP 12 deg on the contact frame itself (lean +2.7 -> -9.6 deg between -40 ms and 0 ms). |
| knockdown | RE-AUTHOR | The stiff backward plank is in none of the four. Needs: head turn on contact, knees bending from +150-300 ms, the hips dropping straight down, sitting or on hands and knees by +500-900 ms, or a slow forward topple over 1-2 s; the head stays above the hips until the knees go. Candidates to watch before any pick (not watched here, so not a RE-PICK): Mixamo "Dying_Front_Head_Impact_To_Two_Knees" and "Dying_With_Front_Hit_To_The_Head_And_Fall_On_One_Knee" (his Downloads); FILMANIM1's m17 knockdown-forward clip (owned suit route). |
| guard | RE-AUTHOR | LIVEGUARD1 phase A is the route. Numbers to meet: no pose held over ~0.2 s, a foot moves every 0.3-0.7 s, head off-centre 0.3-0.5 hw and back, gloves drift. |
| whole-body punch | cross: KEEP / hooks: RE-AUTHOR | Cross: trunk 31-34 deg and a step - in range. Hooks: trunk 9-17 deg, rear heel flat; film 30-60 deg with the heel up and the knees bent. |

What the bought pack covers and what it does not. Covered (Animo, 28 of 121 takes baked on our boxer): head snaps for straights
and hooks from both sides (Get_Hit_Type01-06), chest and upper-body hits (Type08-13), staggers, guards, lay-back / parry / blocks.
Not covered by anything on disk in a usable form: (1) the man hit moving BEFORE contact - no take has an anticipation part, it
has to be authored or blended in; (2) small, fast light-hit snaps of 0.3-0.8 hw - the pack's takes are big, and scaling them
through the CASCREFINE1 route brought a trunk turn; (3) a knees-first KO crumple (none of the 28 baked takes; Mixamo has candidates
to watch); (4) a live guard with footwork. The puncher's punches are MoCap Online pro_* clips, not Animo: the cross is in range,
the hooks lack trunk turn and heel.

## What this feeds: MOVEPUNCH, in this order
1. **The man hit moves before contact** (every family): 3-5 frames (100-170 ms) before the glove lands he is already doing
   something - a step, a glove coming up, a dip - so the hit lands on a moving man. Biggest common gap; one change for all runs.
2. **Straights scaled to the film**: jab 0.3-0.8 hw, cross 0.5-1.0 hw, trunk under 15-20 deg, no trunk yaw, peak 100-170 ms
   (not the first frame). Poses to his eye first.
3. **Rear uppercut gets an uppercut reaction** (head up and back) - the cheapest fix with the largest wrong-direction gap.
4. **Lead hook keeps the gloves at guard height and turns the face** 30-60 deg.
5. **Hooks thrown with the whole body**: puncher trunk 30-60 deg, rear heel up, knees bent.
6. **Body shots**: first more film (two readable side-on clips), then the late fold; fix the 12 deg jump on the contact frame
   whatever the film says.
7. Then the program's own order: camera mock-ups (lower, closer), then the KO crumple (numbers above).

## Checks
- `git status` on the branch: only docs/REFHIT1_RESULT.md, docs/refhit1/*.jpg (our frames and a drawn chart, each under 150 KB)
  and tools/refhit_*.py. Nothing under proto/, assets/, scripts/ or tests/ changed. No Godot was run; no picture was installed.
- Every sheet listed above was opened and read by me; nothing opened on the monitors.
- The downloaded videos were deleted after the sheets were made; the sheets stay in ops/previews/s600_refhit1/.
