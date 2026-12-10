# FIGHT3D_SCOPE_S611 - Puncher's Chance's fight is shown in 3D: the plan (S611, 10 Dec)

## METHOD (owner Q-S294-456 "Yes, go 3D", 10 Dec)
The .exe's card fight is shown by our 3D scene playing each exchange the rules already decided; NO new 2D fight art (no new
renders, re-renders or 2D stage art). The web page stays a rules test bench with the pictures it has. Every look fix goes into
the 3D source. His words: "somehow you managed to make the 2d fight look even worse than the 3d fight , i do not see any
reason to continue with 2d" and, on why the 2D pictures carry the 3D faults, "why did you design it like that ? it so stupid to
me to inherit the same errors in a new design" (the 2D view was rendered FROM our 3D men in S539 - memory
feedback_fix_the_source_no_copy_view_s611).

## What exists (read, not guessed)
- REPLAY3D1 / REPLAY3D2 (docs/REPLAY3D1_RESULT.md): a finished BOXING card fight (fight4 rules) replayed in our 3D ring from
  TITLE > REPLAY A FIGHT: the settled log -> beats (scripts/fight4replay/F4BeatList.gd) -> BeatFire -> FightStage, the broadcast
  camera, a 1.5 s close-up on a crit, the knockdown fall + slow replay. Nothing decides in 3D. With `-- fightplayer2` the v2
  player (scripts/fight3d/v2: Choreographer, Player2, PunchAim, FootTake, StepPlay, ...) takes the beats.
- FIGHTPLAYER2 (ops/research/FIGHTPLAYER2_SCOPE_S510.md): phases 0-1 done S512 (the layers buy nothing; clip census), phases 2-4
  built in part (v2 folder); its rulers and the S600 quality bar (project_reference_video_quality_bar_s600: guard never still,
  the hit man moves before contact, whole-body punches, a low close 3/4 camera).
- The ground in 3D: scripts/grapple (GrapplePlayer, GrappleMapDB, GrappleTheatre - GrappleMap moves), GROUNDFIX1-7, GROUNDLOCK1.
- MMA kit on the 3D men: scripts/fight3d/BoxerBuild.gd + scripts/rules/FightKit.gd (MMAGEAR1A-D rendered from it).
- Motion sources: the Animo pack, 17 ActorCore moves (S602), the overhand lifted from HD film (Cartwheel, S603).

## The gap
Puncher's Chance's fight is the MMA card fight (rules scripts/rules/mmaduel, screen scripts/ui/mmaduel/PunchersChance.gd), not
fight4. Its stage (PCStage + the 2D pictures) has no 3D path, and its cards include kicks, takedowns, the cage and the ground.

## The phases (each a task; each closes on game-camera stills + his eye, never a test alone)
| # | delivers | who | judged by |
|---|---|---|---|
| 1 | MDBeatList: the MMA duel's settled log -> 3D beats (strikes by zone, answers, steps, cage, takedown, ground position, sub, KD, stand-up), a card -> take table with the GAPS listed | Claude worker | unit test: every log event of 64 fixture bouts maps to a beat or a listed gap |
| 2 | the 3D view INSIDE the fight screen: PunchersChance's stage band shows a SubViewport with FightStage (v2 player), the MMA kit, the click targets (head / body / legs) projected from the 3D men, the HUD as HUDCLEAN1 left it; the 2D stage stays only as the fallback when 3D cannot run (headless tests) | Claude worker (PC, hidden desktop) | stills at LONG / MID / CLOSE + a played exchange film; mmaduel_screen_test green |
| 3 | the arena: a CAGE for MMA (fence ~1.8 m, mesh, posts, padded top), a ring with 3 lower ropes for boxing, men on the canvas (CAGEART1, retargeted to 3D) | Claude worker | stills from the game camera, his eye |
| 4 | the ground in 3D for the duel's ground positions (open / closed / half guard, side, mount, back) from GrappleMap / GROUNDFIX work, top-down or low camera as he asked (S601) | Claude worker / Ziva | films, his eye |
| 5 | the camera: three low, close 3/4 mock-ups for HIS pick (S600 bar: men 55-80% of the frame) | Claude | his pick on the board |
| 6 | kicks and the takes the census lists empty (ActorCore, Cartwheel lifts from HD film) | Claude + PC seat | REFHIT1 real-film rulers |
GATE after phase 2: the 3D exchange must beat the 2D page on his eye; if it does not, we stop and say why before phase 3.

## Kept and cut
- KEPT: the rules, the HUD (HUDCLEAN1), the card hovers, the profile, TEST 2.1, the page as a rules bench (its pictures frozen).
- CUT from the queue: CAGEART1 as 2D (rewritten for 3D), any 2D picture re-render, MENUBG pictures work (MENUFILM1 is 3D - kept).
- Animation follows FIGHTPLAYER2's METHOD: no new correction layer in scripts/fight3d; fixes go into takes and the v2 player.

## Feedback loops
None in the rules: 3D only shows settled exchanges. Performance loop: a beat queue that falls behind the turn clock - cap: the
replay pace (0.48 s a punch, 1.3 s an exchange) and SPEED 1x / 2x already in the HUD.

## First task
FIGHT3D1 = phases 1 + 2 (the beat list and the 3D view inside the fight screen, boxing and striking cards first, the ground
shown by its 2D mat until phase 4). Brief: ops/research/TASK_FIGHT3D1.md.
