# FENCE2 part 2 - sources first: what we OWN for the lean, the push and more steps (S616)

Census of owned takes, each frozen at its telling frame on the right man with the pair on the fence, through the GAME's camera
(the real fight screen, 1920x1080, hidden desktop, `tools/fence2_stills.gd mode=census` / `mode=census2` for the push at contact
range). Every still below was opened before the pick. Stills: `docs/fence2/census/<take>_<frame x100>.jpg` (and `close<gap cm>_<take>_<frame>.jpg` for the push at contact range).

Where we looked: the clip table (`assets/data/clip_db.json`, 186 rows), `assets/anim/baked` (Punch PRO `mc_Box1_M3_*` = `pro_*`,
ActionForge `af_*`, the Cascadeur clinch pair, owned Mixamo `ow_*`), `assets/anim/baked/steps` (Mixamo boxing footwork set, 55 takes),
`animo_boxing`, `rokoko_combat`, `kicks`, `grapple` (Mixamo takedown pairs), the ActorCore buys (ops/research/ACTORCORE_S602.md; the
baked ones sit outside the repo in E:/FightCamp/packs/actorcore/baked: two head-sway dodges, two large-step dodges, ducking, footwork
move, idle, lowcut - no push, no fence lean), and GrappleMap's standing positions (scripts/grapple: data for the GrapplePlayer on the
mat, not a standing take the v2 player can play).

## THE LEAN (the man with his back near the wire: covering up, weight back, hands high)
| candidate | file / clip | frames | licence | what the still shows |
|---|---|---|---|---|
| **pro_block_loop** (PICK) | assets/anim/baked/mc_Box1_M3_Block_Loop.res, clip-table row `pro_block_loop` (kind block, 4.23 s) | 0.73 s, 2.2 s | MoCap Online Punch PRO (bought, game use) | a real shell: both gloves at the temples, forearms in front of the face, chin down; upright, a little weight back |
| pro_back_weave | mc_Box1_M3_Back_Weave.res, row `pro_back_weave` (defence, 1.17 s) | 0.47 s | Punch PRO | the best "back on the wire" shape - trunk laid back, gloves high - but a one-second defence, not a hold |
| pro_back_dodge | mc_Box1_M3_Back_Dodge.res, row `pro_back_dodge` (defence, 1.77 s) | 0.93 s | Punch PRO | weight back, gloves high, a lean-away; again a defence that returns |
| (seen, dropped) ow_side_lean, pro_idle_hurt_v1/v3, pro_idle_really_tired_v1 | owned Mixamo / Punch PRO idles | 0.5-1.5 s | - | hands at the chin or forward and low, standing as in the middle: "moved", not "on the wire" |

**Pick: pro_block_loop.** It is the only owned take that HOLDS a cover-up for seconds (a loop, its own captured motion), it has a
clip-table row (no stray GuardHold hand, memory S612) and it reads as the shell a man shows with his back on the fence. Its weight is
less "laid back on the wire" than pro_back_weave's - that take is a 1 s dodge and would have to be frozen (a bent take) to hold.

## THE PUSH (the pusher's hands / forearm on the other man's chest or shoulders, driving him back a step)
| candidate | file / clip | frames | licence | what the still shows |
|---|---|---|---|---|
| af_push | assets/anim/baked/af_push.res (ActionForge / Quaternius, CC0; the referee's "break" shove) | 0.3-0.85 s, at 0.75 / 0.95 / 1.1 m | CC0 | a deep waist-bend with both arms out at hip height; at contact range his head goes into the other man's belly and the hands wrap the hips - a shot, not a push |
| clinch_att | assets/anim/baked/clinch_att.res (Cascadeur pair, ours) | 0.4-1.2 s | ours | a collar tie: head to head, hands at the neck - THE CLINCH, which this task must not show (owner Q-S294-465: the clinch is cards only) |
| pro_block_straight_hit_v1 | Punch PRO | 0.6 s | Punch PRO | a high block, arms up - no contact |
| GrappleMap standing body-lock | scripts/grapple (public domain) | - | PD | GrapplePlayer data for the men on the mat; no standing take for the v2 player, and a body lock is a clinch position |

**Pick: none - a GAP.** Nothing we own puts the pusher's hands on the chest with a fighter's posture. The Cage Cut stays CAGEWALK1's
step in (tests/md_fence2_test.gd prints SKIP PUSH with this reason). Three things to get (NOT bought, NOT downloaded):
1. **Mixamo "Shoving"** (and "Pushing" for a second look) - mixamo.com, Adobe Mixamo licence (royalty-free in games, same as our
   step set), free with his Adobe login. A standing two-hand shove; retarget through tools/step_bake.gd's path.
2. **ActorCore single "push" / "shove" motions** - actorcore.reallusion.com (search "push"), Standard License (games yes), the store's
   single motions ran $1.50-4.50 (ACTORCORE_S602.md); preview each before buying (the "Hand to Hand Combat" pack's were street stunts).
3. **A captured fence-push / cage-wrestling clip** - Mocap Online's MMA packs (mocaponline.com, the Punch PRO seller; game licence) or
   Rokoko Motion Library (rokoko.com, its own game licence, per-clip pricing): look for "cage push", "pressure walk", "wall push".
   Names to search, not verified to exist.

## PART 4 - more steps (his C609: "more variations of that and add leaning in and head movement simultaneously")
(a) step variations, all Mixamo boxing footwork (assets/anim/baked/steps, foot_db.json travel; Mixamo licence, his downloads):
| take | travel fwd / side (m) | still | verdict |
|---|---|---|---|
| st_in_c / st_out_c | +0.20 / -0.20 | st_in_c_035 | a HALF step, guard tight - PICK (the walk's short steps) |
| st_advancing | +0.48 / -0.10 | st_advancing_050 | a longer step in, guard up - PICK (the longer lunge in) |
| st_pivot_l_d / st_pivot_r_d | turn, 0.15 m | st_pivot_l_d_040 | a pivot step, guard up - PICK for the walk back to the middle (an angle off) |
| st_pivot_right_lo | +0.62 / -0.32 | st_pivot_right_lo_050 | a low step out on the angle, head dipped - PICK (step out on the angle) |
| st_fwd_m (as bought) | +0.88 | st_fwd_m_045 | the actor's own long lunge (S529's "fencing lunge" stance) - dropped, longer than any walk step |
| st_pivot_left_hi | +0.10 / +0.64 | st_pivot_left_hi_060 | a big lateral pivot - dropped (the walk goes along the pair's line) |
(b) steps that CARRY a lean in and head movement in the same take:
| take | travel | still | verdict |
|---|---|---|---|
| st_dodge_adv (Mixamo "Boxing Dodge Advance") | +0.62 / -0.56 | st_dodge_adv_090 / _130 | step in behind a bob: trunk dips and turns, head off the line - PICK. Its hands drop to chest height mid-move (the take's own) |
| st_dodge_ret (Mixamo "Boxing Dodge Retreat") | -0.35 / +0.30 | st_dodge_ret_080 / _140 | step back with the head laid back, then a duck - PICK |
| pro_back_weave / pro_left_weave / pro_quick_weave | on the spot | _047 / _043 / _053 | head movement WITHOUT a step (defences): not steps - dropped |
| ActorCore "Head Sway and Leftward/Rightward Dodge", "Large Step Left/Right Dodge", "Right Ducking" | outside the repo | not rendered | owned (bought S602) but not installed: each needs the Animo retarget + LIVEGUARD measure first - a named next source, not wired |
Both (b) takes travel ~40 degrees off the straight line, so they are played as steps that go THEIR way (the pair's step vector is the
take's own travel), never driven along a line their feet do not walk.
