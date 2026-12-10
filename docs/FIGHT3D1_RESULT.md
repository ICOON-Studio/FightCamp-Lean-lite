# FIGHT3D1 - Puncher's Chance's fight shown in our 3D ring (scope phases 1 + 2, S611)

Brief: ops/research/TASK_FIGHT3D1.md. Plan: ops/research/FIGHT3D_SCOPE_S611.md (METHOD: no new 2D fight art; nothing new in
scripts/fight3d outside md/). Branch `fight3d1` (worktree E:/FightCamp/wt/kd20), not merged. Prior research read: the scope,
REPLAY3D1/2, FIGHTPLAYER2 (the v2 player), HUDCLEAN1, MMAGEAR1D, memory feedback_fix_the_source_no_copy_view_s611.

## For the owner, in plain words
- The .exe's card fight now plays in our 3D ring: the two men (the same two men the 2D pictures were made from, barefoot, MMA
  gloves, short trunks) throw the punches and kicks the cards decided, get hit, block, step, fall on a knockdown (with its slow
  replay), get back up. The HUD is untouched; the hit stars, numbers and banners land on the 3D men.
- You click HIS head / body / legs, yourself or the floor on the 3D men, as before; the gold tint sits on what you point at.
- SETTINGS > View and sound > Fight view: **3D** (default) or **PICTURES** (the old 2D stage).
- Still 2D or missing (listed below, nothing faked): the ground (takedowns, ground positions, subs) shows the 2D ground pictures
  until scope phase 4; a ring, not a cage (phase 3); the camera is the far broadcast one (men ~25-30% of the screen height;
  phase 5 is your camera pick); the clinch, feints, the cage push, the shin check and a leg-kick reaction have no take yet.
- **Your eye is the gate** (scope): if this 3D exchange does not beat the page's pictures, we stop before phase 3.

## RESULT
RESULT: tests/md_beatlist_test.gd -> MD BEATLIST: 64 bouts, 15414 lines, 3165 beats, 0 failures (red on main: the module and test are new)
RESULT: tests/md_beatlist_test.gd -> MD CARDS 75 cards, 34 with a stand-in or no take (listed)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 1024 bouts, 222992 lines, 0 failures (19779 plan lists checked)
RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=0 exchanges=23 rounds=3 (rc 0)
RESULT: tools/fight3d1_stills.gd (hidden desktop, seeds 616 / 611 / 612) -> 7 stills, every one in_band (both men head to feet
inside the 640 px stage band), hover_head: hover=head, the click there picks "head"; film 199 frames (20 s)

Beat kinds over the 64 bouts: punch 474, kick 218, step 295, breath 351, setup 223, feint 25, cage 128, clinch 35, count 27,
rise 12, bell 107, end 64, ground 1025, takedown 162, standup 19.
Gaps counted (standing): cage 128, single_leg 67, pull_guard 57, double_leg 38, clinch_entry 35, long_jab_w 32, body_jab 29,
cage_cut 28, pivot_out 27, parry answer 26, shoulder_feint 25; on the ground (2D mat) 1025 beats.

## Stills and film (game camera, hidden desktop, opened)
docs/fight3d1/: long.png, mid.png, close.png (the rules' range at that moment), head_hit.png (a landed jab, the star on his
head), kick_blocked.png (a low kick on his guard leg), knockdown.png (the man down after a roundhouse crit), hover_head.png (the
gold tint on his head at your turn), film_two_turns_20s.mp4 (the first 20 s of play: guard, a read cross, a roundhouse crit,
the knockdown, its slow REPLAY, the man down). report.json: each still's projected heads / feet (px).
Command: `python ops/Tools/godot_slot.py run --who fight3d1 -- python tools/hidden_desktop.py run --timeout=900 <godot.exe> --path .
--windowed --resolution 1920x1080 --audio-driver Dummy --script res://tools/fight3d1_stills.gd -- <out> film=20 seeds=616,611,612`

## How it works (decided)
- **MDBeatList** (scripts/fight3d/md/MDBeatList.gd, pure): the settled log between two lines -> beats (BeatFire's keys + kind,
  card, zone, gap) and a time for EVERY line (`at`). Every one of the 36 log events is classed (beat / part of a card's beat /
  quiet HUD line / gap); the test fails on an unclassed one. A strike reads its answer, contest, miss, crit and damage lines:
  lands / blocked / misses with the answer's defence (block, slip, pull); a FULL answer that hits back adds his counter.
  Pace (REPLAY3D1): 0.48 s a punch, 0.95 s a kick, +0.9 s a crit, 1.3 s an exchange, 6.5 s a knockdown (fall + replay).
- **MDTakes** (scripts/fight3d/md/MDTakes.gd): teep, low kick, roundhouse (body), head kick, spinning back kick, short knee -
  the Mixamo takes the 2D kick pictures came from (assets/anim/kicks), put on each man with RkRetarget (reused, unchanged); the
  contact is FOUND on the take (striking toe / knee furthest forward of the hips): head kick 0.73 s, roundhouse 0.77, low kick
  0.60, teep 1.27, spinning back kick 0.97, knee 0.87. Played through the v2 player's own _play; the answer at the contact.
- **PC3D** (scripts/ui/mmaduel/PC3D.gd): the SubViewport over the ring painting's place (1920x640, under every HUD part), our
  FightStage with the v2 player switched on for this view (Player2.force + FightClips.untouched while it builds, then restored),
  the men in the MMA kit (spec game=punchers_chance -> FightKit), KnockdownReplay. Its run() is PCPlay.run's steps with the
  clip queue replaced by the beats on the 3D clock: each line waits for its `at`, the strike's hit show (PCHitFx parts) fires
  on the take's own contact at the 3D man's projected spot, the round slam / round card / finish hold the clock, SPEED (1x/2x/4x)
  is Engine.time_scale while a turn plays (reset after; 0 under PAUSE), and the next turn's choices open when the beats end.
  A knockdown falls on the knocker's own contact (after the hit reaction starts). The click targets: Head / Neck / Chest / Hips
  / knees / feet bones -> Camera3D.unproject_position every frame -> PCStage's own shapes and hit test.
- **The switch** (PunchersChance.gd): 3D when the game has a picture and SETTINGS says 3D; headless runs and PICTURES keep the
  2D stage (the control arm - every screen test runs it). The ring is built when the first bout starts. On the ground the 3D
  view hides and the 2D ground pictures / mat show, as before.
- The brief named PCOptions.gd for the switch; that file is the plan-options module. The SETTINGS screen lives in
  PCFrontParts.gd (one row) + PCFront.gd (one key) - edited there. No PCText words changed (the row's line is game-only), so no
  regeneration.

## Card -> take (the GAP list)
| card | kind | 3D take | missing (listed, not faked) |
|---|---|---|---|
| jab | punch | jab |  |
| basic_jab | punch | jab |  |
| long_jab_w | punch | jab | no long-jab take: a plain jab |
| cross | punch | HEAD: cross, BODY: body_hook | no body-cross take: to the body the lead body hook |
| hook | punch | HEAD: lead_hook, BODY: body_hook |  |
| body_jab | punch | jab | no body-jab take: a jab (to the head) |
| teep | kick | md_teep |  |
| low_kick | kick | md_low_kick |  |
| roundhouse | kick | HEAD: md_head_kick, BODY: md_roundhouse |  |
| spinning_back_kick | kick | md_spin_back_kick |  |
| short_knee | kick | md_knee_short |  |
| ground_pound | ground | - | a ground strike: the 2D mat (scope phase 4) |
| ground_strike_basic | ground | - | a ground strike: the 2D mat (scope phase 4) |
| basic_upkick | ground | - | a ground strike: the 2D mat (scope phase 4) |
| shoulder_feint | feint | - | no feint take: caption only |
| focus | setup | - |  |
| study_him | setup | - |  |
| recover_breath | breath | tired |  |
| breathe_basic | breath | tired |  |
| second_wind | breath | tired |  |
| step_in | step | step_in |  |
| step_in_basic | step | step_in |  |
| close_distance | step | step_in |  |
| step_back | step | step_out |  |
| reset_distance | step | step_out |  |
| pivot_out | step | step_out | no pivot take: a step out |
| cage_cut | step | step_in | no cage in the ring yet (scope phase 3): a step in |
| clinch_entry | clinch | clinch | the v2 player holds no two-man take (FIGHTPLAYER2 8.8): they stay at range |
| single_leg | takedown | - | no shot take: the 2D mat (scope phase 4) |
| double_leg | takedown | - | no shot take: the 2D mat (scope phase 4) |
| bodylock_throw | takedown | - | no throw take: the 2D mat (scope phase 4) |
| pull_guard | takedown | - | no guard-pull take: the 2D mat (scope phase 4) |
| follow_down_basic | ground | - | a ground move: the 2D mat (scope phase 4) |
| technical_standup | standup | - | a stand-up from the ground: the 2D mat (scope phase 4) |
| technical_standup_basic | standup | - | a stand-up from the ground: the 2D mat (scope phase 4) |
| stand_away | standup | - | a stand-up from the ground: the 2D mat (scope phase 4) |
| pressure_burst | setup | - |  |
| chain_drive | setup | - |  |
| any other GRAPPLE / ESCAPE / SUB card | ground | - | a ground move: the 2D mat (scope phase 4) |
| specials (second_wind etc.) | setup | - | caption only (nothing is thrown) |

Answers: guard / basic_cover / high_guard / body_shell / ground_cover -> the guard catch; slip -> slip; step_out -> a step back;
parry -> the guard (no parry take); check_kick -> the guard (no shin-check take in the ring); frame_and_circle -> a step back.
Events with no take: CAGE (no cage yet - phase 3), LIMPING (no limping walk), RIDE_ADVANCE (ground). Leg kicks that land have
no leg-hit reaction take (the sound only).

## Open (for the next phases, not patched here - METHOD)
- The rules' range (LONG / MID / CLOSE) is not yet the 3D distance: the v2 player keeps its own spacing (compare long.png /
  close.png). The fix belongs in the v2 player's queue (a range per beat), next task.
- The clinch: the v2 player holds no two-man take (FIGHTPLAYER2 8.8) - the men stay at range on a clinch beat.
- The kick takes are Mixamo, not census-measured or REFHIT1-ruled (scope phase 6).
- The camera (phase 5) and the cage (phase 3); the ground in 3D (phase 4).
- The 3D ring is built when the first bout starts (the kick retargets run then): a short pause on FIGHT, not measured.
- The stills tool's Godot exits with a crash code (139) after it has written everything (engine shutdown with the nested
  viewports); freeing the fight screen mid-run (between its bouts) did not crash. Worth a look on the .exe's quit.

FIGHT3D1 DONE
