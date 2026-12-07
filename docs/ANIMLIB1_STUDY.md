# ANIMLIB1 - the fight's animation piece library (S607, 7 Dec 2026)

Console worker, Opus 5.5. A study: read-only on the rules, the engine and assets; no render, download or purchase.
Files: this page; `docs/animlib/pieces.csv` (one row a piece), `docs/animlib/ANIMLIB1_table.html` (the owner's sortable table,
built by `python docs/animlib/build_table.py`), `docs/animlib/count_usage.mjs` + `usage.json` (200 recorded bouts -> calls a piece).

His ask (S607): "would be good idea to build a library of the animations from all combinations that are possible to happen
depending on the rules of the fight ? how many would that be ? could we find real footage and blend it in real time on our
fighters ?" - and while the brief was written: "the web page is just for me and friends to test you should be focus on building a
AAA ufc6-like quality fight". So every row below is for the GODOT 3D fight on our MetaHuman men; the web page's 2D renders count
as reference only.

## The answer in six lines
1. The live rules (rules_v15 / content_v15: 55 action cards, 16 answer cards, 16 positions) need **140 pieces** - one clip file each,
   strikes carrying start / contact / recover as marked phases. Pre-rendering every whole exchange instead would be **1,100 clips**.
2. We hold **3 owned** (a file AND a film he approved, still in force), **84 partial** (a file exists: not approved, boxing-only,
   Mixamo, or two-body keyframes without motion), **53 missing**.
3. Biggest find: **GrappleMap** (public domain, already in `assets/grapplemap`) has 1,485 two-body transitions - 14 sprawls,
   18 single legs, 28 double legs, 54 passes, 26 triangles, 25 stand-ups. It is the cheapest honest source for 40 ground pieces
   (keyframes -> Cascadeur in-betweens). It is keyframes, not capture: below the UFC 6 bar without a lift or cleanup pass.
4. The first 30 pieces carry **77% of every piece call** in 200 bouts. 2 are owned, 21 partial, 7 missing. Cost: about 17 work
   days, one month of Rokoko Vision Basic ($12) and 6 Cartwheel credits, plus one filming session (his call, below).
5. Real footage: yes, but OFFLINE (film -> Cartwheel / Rokoko Vision -> our rig -> his eye), as the overhand was. Never live.
6. UFC 6 itself captured real fighters on a stage. Our route reaches "real motion, keyed contacts"; the full bar costs a mocap
   studio: roughly $5k-20k for this list (sources below), his call.

## 1. The piece list (from the rules data)
Read: `proto/mmaduel/engine/rules_v15.json`, `content_v15.json` (71 cards: 55 action, 16 answers), `content_v14.json` (same
card ids), the resolver `v12/resolve.mjs` (what each outcome logs: DMG / MISS / CRIT / KNOCKDOWN / CONTEST FULL-PARTIAL-FAIL /
GUARD_SOAK / CONTROL_OK / FAILED / CLINCH_BREAK / REF_STANDUP / KD_RETREAT / OVER).

| kind | pieces | owned | partial | missing | what it covers |
|---|---|---|---|---|---|
| technique | 59 | 3 | 41 | 15 | 11 standing strikes, 3 clinch strikes, 8 ground strikes, 2 feints, 5 steps, 30 two-body grapple moves |
| answer | 21 | 0 | 10 | 11 | the 15 answer cards + Guard, by position (standing, clinch, guard / pinned bottom, downed) |
| outcome | 36 | 0 | 16 | 20 | landed (14), rocked, block impacts (3), parried, misses (4), ground fails (7), knockdowns / KO (4), clinch break |
| idle | 13 | 0 | 12 | 1 | stance + circling + forward/back, cage, clinch, 6 ground holds, the downed pair |
| layer | 4 | 0 | 3 | 1 | tired, hurt, limp, big breath (additive over any position) |
| ref / frame | 7 | 0 | 2 | 5 | round start, bell, referee stand-up, stoppage, tap, win, decision |
| **total** | **140** | **3** | **84** | **53** | |

Not a piece: the 13 setup / special cards (Focus, Study Him, Read the Tape, Perfect Window...) move no body; the position idle
plays and the card shows on the HUD. 273 of 6,539 played slots FIZZLED (a card played where it does nothing) - no piece.
Southpaw = the orthodox clip mirrored; left / right variants (slip, hook reactions, circling) = one clip mirrored.

### Merges (48 rows carry the reason in the csv `merge` column); the ones that save most
- **Range**: a jab / cross / body jab from MID and CLOSE is one clip; the step warp and the aim layer move the reach. REFHIT1's jab
  band (0.3-0.8 head widths) holds both distances. A teep from LONG = the MID teep + a root warp of at most 30 cm.
- **Same body, different card**: High Guard + Guard + Basic Cover = one head cover; Body Shell + body guard = one body cover;
  Step In + Step In (basic) + Close Distance = one forward step; Reset Distance + Step Back + the Step Out answer = one back step;
  Close Guard + hip escape OPEN->CLOSED = one clip; Intercept Teep = the teep piece.
- **Paired deny = answer**: the sprawl answer and "the takedown is stuffed" are ONE paired clip (EA UFC 2 split every ground
  transition into start / success / deny / cancel - J49). Same for the whizzer, the underhook and frame-and-circle.
- **Clinch strikes**: one-hand-tied short punches; head or body by the aim layer, since the partner holds the body. 6 -> 3.
- **Ground posture groups**: open + closed guard top kneel the same (legs by IK); side + mount bottom cover the same flat way;
  stand-ups from open / closed / half guard are one stand-up, from side / mount / back one scramble.
- NOT merged: a cross to the head and to the body (the knee bend IS the tell, REFHIT1); passing an open and a closed guard (the
  closed guard must be opened first); the two armbars (guard v mount are different bodies).

### Position links: every legal from -> to (33 from the cards + 5 by rule), all played by a piece above
Takedowns STANDING/CLINCH -> OPEN_GUARD_TOP (single, double), CLINCH -> HALF_GUARD_TOP (body lock), STANDING -> CLINCH (entry),
STANDING/CLINCH -> CLOSED_GUARD_BOTTOM (pull guard); passes OPEN/CLOSED -> HALF -> SIDE -> MOUNT -> BACK; bottom escapes
HALF->OPEN, SIDE->HALF, MOUNT->HALF, BACK->SIDE, OPEN<->CLOSED, bridge MOUNT_B -> CLOSED_GUARD_TOP, scissor CLOSED_B -> MOUNT_TOP;
stand-ups from KNOCKED_DOWN and all 6 bottoms; stand-away from all 6 tops; follow-down OVER_DOWNED -> OPEN_GUARD_TOP. By rule:
knockdown, get-up, referee stand-up, clinch break, the Ride the Clock advance (reuses the pass pieces). No link needs its own
clip beyond the technique that causes it: the link IS the paired technique piece.

### Claude's two numbers, checked
- **"~1,400 whole clips"**: the rules give **1,100** whole exchanges, counted from the data: every action card x its legal positions
  (293 pairs - that part was right) x its legal ranges and zones x the results (a strike unanswered: land / miss / crit / knockdown;
  each answer that fits it in that position: full / partial / fail; a grapple: works / fails + 3 per fitting answer; a feint:
  bitten / not). STRIKE 590, GRAPPLE 256, SETUP 206, MOVEMENT 32, RECOVERY 16. Wrong by +300 (the guess multiplied answers that do
  not fit, e.g. a slip v a kick). And 206 of the 1,100 are setup cards that move no body: 894 that show motion.
- **"~250 pieces"**: **140 files**. The ~250 counted a technique's start, contact and recovery as three pieces: 59 techniques x 3
  + 81 = 258. As phases that is right; as clips to source it is 140. For AAA variety the 30 most-called pieces want 2-3 takes each
  (Q57: one take repeated reads as a loop), which makes ~200 files in the end.

## 2. What we own (for the 3D game)
OWNED rule: a file on disk AND a still or film of it the owner approved, still in force, fitting the MMA rules.
- **OWNED (3)**: jab, cross to the head, lead hook - the Punch PRO takes (`assets/anim/baked/mc_Box1_M3_*`), the "older stepping
  route" he picked on film (Q-S294-183, S430). Below UFC 6: blind critics scored that route 4/10, for joins and feet, not the takes.
- **Approved but no card**: the overhand lifted from HD film with Cartwheel (Q-419 / Q-420, S603). v15 has no overhand card; it
  stays in the library as the proof of the lift method and the first piece if an overhand card comes back.
- **Approval no longer in force**: the Rokoko takes ("videos are perfect", ROKOKO1 S270) - he turned captured takes off at S430.
  Counted PARTIAL (KO fall, fight idle, winner).

| what | where | count | for which rows | status |
|---|---|---|---|---|
| Punch PRO (MocapOnline, bought) | assets/anim/baked/mc_Box1_M3_*, v2/stance, v2/drive; raw E:/FightCamp/packs/mocaponline_punch_pro (145 FBX) | ~300 baked | strikes, hit reactions, blocks, misses, idles, tired / hurt, KO, win | 3 owned, rest partial |
| Animo Mocap Boxing Additional (bought 27 Nov) | raw FBX in his Downloads; bakes to wt_tmp (ANIMOANS1) | 121 takes (36 knockdowns, 18 staggers, 16 hits, 25 guards) | covers, slip, parry, rocked, knockdowns, get-up | partial (2D page runs only) |
| ActorCore (17 bought S602, $21.60) | E:/FightCamp/packs/actorcore (18 FBX, 4 baked) | 17 | idle, footwork, head sway, step dodges, jab, straight, low kick, teep x2, roundhouse, knees, elbows | partial (not retargeted yet) |
| Mixamo (free) | assets/anim/kicks (14), grapple (7 two-body pairs), mixamo_walk, packs/mixamo_* | ~70 | kicks, double leg, body lock, ground and pound, limp | partial: gamey; S596 pairs align only by hand |
| Own steps / holds | assets/anim/baked/steps (60), holds (9), clinch_att / clinch_vic, react_* | 74 | steps, pivots, check pose, clinch hold, leg hit | partial |
| GrappleMap (public domain) | assets/grapplemap (601 positions, 1,485 transitions, 92 authored) | 1,485 | every ground hold, pass, escape, sub, sprawl, stand-up | partial: two-body keyframes, no timing |
| Cartwheel lifts | E:/FightCamp/packs/cartwheel (overhand: delp, wcb1/2, oh81/272/305) | 6 lifts | the overhand | approved, no card |

## 3. Sources for the 137 that are not owned (cheapest honest first)
| source | pieces | work days | Cartwheel credits | calls in 200 bouts |
|---|---|---|---|---|
| GrappleMap keys -> Cascadeur | 40 | 56.5 | 0 | 3159 |
| Cascadeur key | 31 | 20 | 0 | 1750 |
| Punch PRO (owned) | 16 | 4 | 0 | 2888 |
| Animo pack (owned) | 11 | 3 | 0 | 1562 |
| Lift own film -> Rokoko Vision (solo) | 11 | 5.5 | 0 | 1817 |
| Lift own film -> Cartwheel (2 actors) | 11 | 11 | 66 | 728 |
| ActorCore (bought S602) | 9 | 3.25 | 0 | 5168 |
| Own baked / steps | 6 | 1.75 | 0 | 723 |
| Mixamo (free) | 5 | 3 | 0 | 67 |

Per row in the csv (`source`, `licence`, `credits`, `days`, `ufc6`). Prices read today or on the vendor page before:
- **Owned packs** (Punch PRO, Animo, ActorCore, own steps): $0, ~0.25 day a piece (the Animo bake path, `tools/animo_bake.gd`).
- **Buying more**: ActorCore single motions $1.50-4.50 each (ACTORCORE_S602, vendor page 6 Dec; Standard licence: games yes, AI
  training no). Its store has no head kick from a guard and no paired grappling (S602 search; no paired grappling SKU exists
  anywhere - R144). Mixamo free (royalty-free in games, no redistribution of raw files). Nothing to buy is better than a lift for
  the 53 missing.
- **Lifting from footage we may use**: OUR OWN film (him, a friend, a local gym - side-on, HD, 60 fps) -> Rokoko Vision for one
  performer (rokoko.com/pricing today: Starter free 30 s/month, Basic $12/month 10 min, Plus $28/month 50 min; Vision is one
  performer even with two cameras) or Cartwheel for two (getcartwheel.com/pricing today: 1 credit per person per second; plan
  prices not shown; his trial had ~85 credits left after the overhand). All 11 solo lifts are ~1 min of motion = one Basic month;
  all 11 paired lifts are ~66 credits. Licensed instructional clips only with written permission. **Broadcast fights (UFC, boxing
  TV) are reference only - never the source of the motion** (their footage is not ours to lift; REFHIT1 uses them as a ruler).
- **GrappleMap keys -> Cascadeur** (his Pro): 40 ground pieces, 1-2 days each; contacts are right by construction (two bodies
  posed together), the motion between keys is ours. D44 (approved): solved ground poses made alive by breathing and weight.
- **Hand-keyed in Cascadeur**: 31 small pieces - additive layers (breath, tap, block impacts), clinch short punches, the
  referee, answers no source has (parry to the body, chin tuck).
- **Generated** (Higgsfield / text-to-motion): ruled out. One body per job 8/8, composed takedowns held 0 of 36, prompts for skill
  do not carry (4 of 12 left jabs threw the right hand) - HIGGSFIELD_MMA_PIPELINE_STUDY; Kimodo jabs 47/47 rejected (S128/C221);
  and his S607 rule: no generator for our art.

### Why not live (runtime) lifting from video
There is no film of OUR fight to lift while it plays - the card engine decides it, the 3D only shows it (J49: every studio
keeps a logic layer that decides and a presentation layer that shows). And the lift itself needs a person: OVERHAND5 found
Cartwheel's arm peak 0.1-0.2 s late and the hips moving 4-6 cm where the coach stepped 30-40 cm before cleanup; a join must land
inside 0.25-0.4 s (K34: Unity ~250 ms, Unreal inertialization < 0.4 s), so a raw live lift would show every error on screen. Lift
once, offline, check it against the film, then blend the clean piece live.

## 4. The order: the first 30
Counted, not guessed: `node docs/animlib/count_usage.mjs 200` plays 200 bouts of the live rules (rules_v15.json, LOOKAHEAD v
LOOKAHEAD, the four fighters round-robin incl. mirrors, seeds ANIMLIB1_0..199: 94 KO, 70 decisions, 22 submissions, 14 body TKOs;
3,412 activations, 6,539 slots) and maps every logged event to the piece that shows it (both men: the actor's technique, the
defender's answer, the outcome, the position idle each activation). Total 17,862 calls; the first 30 take 76.6%.

| # | piece | what | calls | we have | source |
|---|---|---|---|---|---|
| 1 | I_loc_side | Circling left / right (mirror) | 1923 | PARTIAL | ActorCore retarget |
| 2 | I_stand | Fight stance idle (southpaw = mirror) | 1923 | PARTIAL | ActorCore Boxing Idle retarget + an MMA stance lift |
| 3 | I_closed_guard | Closed guard hold (paired) | 722 | PARTIAL | GrappleMap -> Cascadeur loop |
| 4 | A_cover_head | High guard / cover, head | 630 | PARTIAL | Punch PRO / Animo retarget |
| 5 | R_round_start | Round start: come out (touch gloves round 1) | 552 | MISSING | Lift: own film -> Rokoko Vision |
| 6 | A_ground_cover_guard | Cover up from guard / half guard bottom | 527 | MISSING | Cascadeur key (upper-body layer) |
| 7 | T_step_back | Step back (one range out) | 521 | PARTIAL | ActorCore / owned steps retarget |
| 8 | L_tired | Tired breathing / low hands layer | 501 | PARTIAL | Punch PRO retarget as additive |
| 9 | O_block_head | Impact on the high guard | 499 | PARTIAL | Punch PRO retarget |
| 10 | T_step_in | Step in (one range closer) | 491 | PARTIAL | ActorCore Footwork Move 02 retarget (bought) |
| 11 | T_gnp_guard | Short punches from inside the guard | 444 | MISSING | Lift: own film of ground and pound -> Cartwheel (2 actors) |
| 12 | L_breath | Big breath / reset (Recover Breath, Second Wind) | 422 | MISSING | Cascadeur additive |
| 13 | O_gnp_hit_guard | Hit from the top while in guard | 413 | MISSING | Lift with the ground strikes (paired) |
| 14 | A_sprawl_deny | Sprawl: the shot is stuffed (paired deny clip) | 387 | PARTIAL | GrappleMap -> Cascadeur |
| 15 | I_open_guard | Open guard hold (paired) | 362 | PARTIAL | GrappleMap pose -> Cascadeur loop |
| 16 | R_bell | Bell: walk to the corner | 352 | PARTIAL | owned walk + turn |
| 17 | L_hurt | Hurt / wobbly layer | 344 | PARTIAL | Punch PRO retarget as additive |
| 18 | O_gnp_blocked | Ground strike lands on the arms | 295 | MISSING | Cascadeur additive |
| 19 | A_cover_body | Elbows down, body cover | 287 | PARTIAL | Animo retarget |
| 20 | T_jab | Jab to the head | 225 | OWNED | owned (retarget done) |
| 21 | I_cage | Back on the cage | 213 | MISSING | Lift: own film -> Rokoko Vision |
| 22 | O_hit_jab | Landed jab: head snaps back, light | 200 | PARTIAL | Punch PRO / Animo retarget |
| 23 | R_win | Winner's celebration | 200 | PARTIAL | Punch PRO retarget |
| 24 | G_single_leg_st | Single leg from range (start + finish to open guard top) | 195 | PARTIAL | GrappleMap keys -> Cascadeur in-between (paired) |
| 25 | T_cross_head | Cross to the head | 195 | OWNED | owned (retarget done) |
| 26 | T_kick_head | Roundhouse to the head | 188 | PARTIAL | Lift: own film of a kickboxer -> Rokoko Vision |
| 27 | I_half | Half guard hold (paired) | 169 | PARTIAL | GrappleMap -> Cascadeur loop |
| 28 | G_standup_guard | Technical stand-up from guard / half guard | 168 | PARTIAL | GrappleMap -> Cascadeur |
| 29 | O_hit_cross | Landed straight: heavy head snap | 166 | PARTIAL | Punch PRO retarget |
| 30 | O_hit_body_straight | Landed straight to the body | 163 | PARTIAL | Punch PRO retarget |

Reading: the bout lives in the stance, the guard and the closed guard. The bots fight much more on the ground than the
boxer-first plan expected (closed guard 722 activations, ground and pound from guard 444, the guard-bottom cover 527).
Batch 2 (ranks 31-70): 40 pieces, 1 owned / 24 partial / 15 missing, 32.5 days, 24 credits. Batch 3 (71-124): 54 pieces,
31 partial / 23 missing, 44 days, 24 credits. Batch 4 - legal but not called once in 200 bouts (16): A_chin_tuck_rnc, A_cover_downed, A_hand_fight_rnc, A_hip_react_pinned, A_parry_body, A_underhook_frame, G_bridge, G_follow_down, G_hip_side, G_rnc, I_loc_back, O_advance_blocked, T_cl_hook, T_gnp_heavy_mount, T_kick_body, T_pivot_cl.
Note the bots never kick to the body (roundhouse always to the head) and never reach the back for the choke: a human will.
Caveats: circling (I_loc_side) is counted once per standing activation (it plays in every wait); range is not tracked per slot
(ranges merge into one clip anyway).

## 5. The gap to UFC 6 (owner section)
What EA does (J49, J_FIGHT_ANIM_TECH_S431): real fighters on a mocap stage; UFC 1 shipped 6-7,000 animation assets with 4 gameplay
animators + 1 presentation animator and over half outsourced; UFC 2 had 1,957 two-player ground animations; UFC 3 moved to a
motion database (Real Player Motion); UFC 6 captured fighters markerless at the UFC Apex in fight week, with "Real-Time Contact".
Their #1 player ask was intent -> screen, #2 fighters that feel distinct.

| route | reaches | money | time |
|---|---|---|---|
| A. What we have + GrappleMap + Cascadeur + our own film lifted | real motion standing (owned mocap + lifts), keyed ground with right contacts. Not UFC 6: one take a piece, keyed in-betweens on the ground | ~$12 (one Rokoko Vision month) + ~66 Cartwheel credits + $0-30 ActorCore + a filming session | ~108 work days for all 140 (17 for the first 30), across seats |
| B. A + a mocap studio day with two real MMA fighters for the ground and the paired pieces | UFC 6's method for the part keys cannot fake (scrambles, weight, grip fights) | studio $1,500-3,000 a day mid-tier, top tier $3,000-5,000+ (MocapOnline 2026 cost guide); a university Vicon volume $3,295 a day (ECU WAAPA rate card); cleanup 2-8x capture time at $75-150 an hour. Estimate for 140 pieces x 2-3 takes: 2-3 days + cleanup + two fighters' fees = **~$5k-20k** | 2-3 capture days + weeks of cleanup |
| C. UFC 6 itself | 5-7k assets, a motion database, a capture team | out of reach for a two-person studio | years |

Claude's read: A for everything, with B only for the ~40 paired ground pieces if A's ground fails his eye - those are where
keys are weakest and the bots spend most of the bout.

## 6. Open choices for the owner (money / taste)
1. A filming session for the lifts: who performs (a local MMA / BJJ gym pair, a friend) and what it may cost. Needed for 22
   pieces (11 solo, 11 paired), side-on HD, 60 fps; the ground ones need two people who really grapple.
2. Rokoko Vision Basic $12 for one month (all solo lifts) - and after the trial, which Cartwheel plan (prices are not on its
   page; ~66 credits needed for the paired lifts).
3. Ground: GrappleMap keys + Cascadeur first (free, contacts right) or straight to a lift / a studio day (real weight).
4. A studio day later (route B, ~$5k-20k) - only if the keyed ground fails his eye.
5. Taste: one stance for all four fighters now, the per-art stances (boxer / kickboxer / wrestler / BJJ) as variants later?

## Prior research used
clips_sources (owned packs, Higgsfield verdicts, CMU / Mixamo terms, "no paired grappling SKU"), playback_blend, K34 (motion
matching ruled out at our scale; join windows), J49 (EA's pipeline and numbers), HIGGSFIELD_MMA_PIPELINE_STUDY, OVERHAND5_RESULT
(the Cartwheel lift), ACTORCORE_S602, ANIMOANS1 / ANIMO_PACK_S570 (the Animo takes), REFHIT1 (real film as the ruler), D44
(approved ground plan: solved poses + breathing).

RESULT: pieces -> 140 total, 3 owned, 84 partial, 53 missing
RESULT: whole combinations -> 1100
RESULT: first batch -> 30 pieces, 2 owned already, est. cost $12 + 6 Cartwheel credits + ~17 work days (+ one filming session)
