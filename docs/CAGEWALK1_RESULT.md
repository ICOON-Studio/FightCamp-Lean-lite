# CAGEWALK1 - the man on the fence stands on the fence: the 3D pair walks there (S612, 10 Dec): result

**For the owner, in one line:** when the rules put a man on the fence, the two fighters now walk there in the 3D fight (the
pusher steps him back to the wire), fight there, and walk back to the middle when he gets off it; a takedown there lands
inside the cage; and from your ground camera B the fence no longer covers the men in side control or on the back.

Task: ops/research/TASK_CAGEWALK1.md, plus the launch prompt's item (PC3DGround.place_cam, the ground lens's fence fade).
Branch cagewalk1 (not merged). Prior research followed: docs/CAGE3D1_RESULT.md ("a cage beat can walk the pair to the
fence"), docs/FIGHT3D2_RESULT.md (the rules' ranges, the pair's hold), METHOD FIGHTPLAYER2 (no correction layer on the takes:
the walk moves the pair's PLACES and plays the player's own step takes; no take is changed).

## What was built
1. **Where they stand - scripts/ui/mmaduel/PC3DCage.gd (new).** From the screen's snapshot (PC3D.sync -> `see`): while
   `st.cage.on` = i with 1+ points (and not on the ground, not in a knockdown), man i's place is 0.55 m in from the fence
   side behind him ALONG THE PAIR'S OWN LINE (no turn of the pair), on the octagon's flat - kept 0.55 m from its posts by
   sliding along that side. The other man stays in front at the rules' range. At 0 (Pivot Out, a step away to 0, the bell, a
   knockdown, the ground) the pair walks back to the middle. Two guards keep every joint off the wire: the takes the plan
   has him start in the next 0.5 s (a back dodge, a reaction) and his take under way are read for how far they will carry
   him back, and his place stands that much further in, in time; a spinning kick of his gives 0.2 m more room.
2. **How they get there - scripts/fight3d/v2/PairPlace.gd (walk_to / drift / _step).** Walked, never slid: a chain of
   StepPlay ring steps - the captured step takes (st_in / st_out, played 2.3x: a man driven back), the pusher stepping in, the
   man on the fence stepping back; either man's take carries the pair (the pusher first; if he is in a punch, the man
   walked back leads). While a punch / reaction / defence take has the leader, the pair drifts at up to 0.95 m/s and the
   leg layer's own "step under a take" (FootTake.kick, StepPlay's S529 rule) steps the feet. A walk that cannot finish
   before the next beat goes on under it (never a jump); a step that heads against a turned-round walk is cut by the next.
   While the pair is walked or pinned: no ring step of the plan's and no side-on turn (StepPlay._ring - two lines, below),
   and the distance plan backs the man on the fence no closer to the wire than his place there.
3. **The camera.** PC3DCam unchanged: it already follows the pair's middle (his camera B) and the near fence fades
   (CAGE3D1). In every still and the film both men stay in the band and no post fills a frame edge (the posts that show sit
   beside the man's back); so no lens move was needed.
4. **The words.** MDBeatList: the cage rows' gap lines ("the pair does not walk to the fence yet") are gone; the caption "X
   IS ON THE FENCE" stays; the Cage Cut is the pusher's step in, the CAGE line walks the pair.
5. **The ground on the fence - scripts/ui/mmaduel/PC3DGround.gd.** The first lay-down from the feet is placed at the pair's
   middle (where they stand). Near the fence the data's own facing laid the men across the wire (first still: legs over the
   cage edge), so the mat is turned to the yaw that keeps every joint 0.2 m inside (the nearest to the data's own), slid in
   only by what is missing. In takedown_fence.png the mat ended about 0.5 m in from where they stood (at the cut into the
   ground, which was a cut already: the data's facing is not the men's).
6. **Launch-prompt item: ground camera B through the fence.** Two causes, both fixed in PC3DGround.place_cam: the fade was
   handed two points on the line TOWARD the lens (mid +- side*0.4), now the men end to end along the bottom man's line
   (their drawn joints); and the stage's own fade (FightStage -> RingCamera.clear_view, every frame before PC3D) reads the
   men's standing places, which on the ground are not where they lie - the two pulled a side's alpha opposite ways each
   frame and it stayed near solid (probe: side 2 at alpha 0.92). The ground lens's fade now steps at twice the rate after it,
   so its view wins (probe: 0.04). `-- gfade0` gives the S612 behaviour for the before stills.

Files outside the brief's OWNS list, and why: scripts/fight3d/v2/StepPlay.gd (+3 lines in _ring: while the pair is walked,
a ring step gets only the walk's own vector - the plan's ring steps headed back to the middle and fought the walk) and
scripts/ui/mmaduel/PC3DGround.gd beyond place_cam (item 5 above names it). PC3D.gd: 5 hand-off lines (480 lines).

## Visual gate (game camera: the real fight screen, 1920x1080, hidden desktop) - docs/cagewalk1/, all opened
- red_main.png - RED FIRST: the walk off (main's behaviour): the HUD says YOU ARE ON THE CAGE, the pair stands mid-canvas.
- cage_cut.png - the Cage Cut: his step in, the walk starting. walk_half.png - half-way. on_fence.png - you on the fence
  (hips 0.57 m off the wire), both men head to feet in the band.
- punch_on_fence.png - his cross landing on you at the fence. back_middle.png - 3 s after Pivot Out, back near the middle.
- before_takedown.png, takedown_fence_mid.png, takedown_fence.png - a double leg from the fence, inside the cage.
- walk.mp4 - 12 s of one walk (20 fps frames -> mp4, no drawtext): in, a cross landed, on the fence, back out.
  film_sheet.png - one frame a second of it.
- ground_before/B_side_control.png, B_back.png (S612 fade: chain-link across the men) -> ground_after/ (clear).
- cagewalk1_report.json - per still: each man's head and feet px in the band, the hips' room from the wire, the fence parts
  still solid.

## RESULT lines
RESULT: tests/md_cagewalk_test.gd -> MDCAGEWALK failures=0 (316 CAGE events in 266 episodes of the 64 fixture bouts: PASS CONTROL the walk off fails FENCE (0 of 31); PASS FENCE 185/185 - 179 inside 3 s on the clock, 6 longer walks (reversals across the cage) judged at 0.5 m/s; PASS MIDDLE 115/115; PASS WIRE 0 of 144613 frames; PASS GROUND 40 takedowns from the fence, 0 of 6409 frames; PASS SLIDE the walk adds +0.47 m per 30 s over the walk-off control on the same 40 episodes)
RESULT: tests/md_cagewalk_test.gd on main -> red: the pair never leaves the middle (its control arm, PC3DCage.off = main's behaviour: 0 of 31 CAGE events within 0.7 m of the fence)
RESULT: tests/md_clip_test.gd -> MDCLIP failures=0 (PASS CLIP 0 frames inside on 75 kicks LONG/MID/CLOSE; PASS CLIP GROUND 0 frames inside on 50 ground beats; both controls read inside)
RESULT: tests/md_beatlist_test.gd -> MD BEATLIST: 128 bouts, 31892 lines, 6776 beats, 0 failures
RESULT: tests/md_kickarm_test.gd -> MDKICKARM failures=0
RESULT: tests/md_ground3d_test.gd -> MD GROUND3D: 0 failures
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 3894 checks, 0 failures
RESULT: tests/cage_set_test.gd -> CAGE_SET failures=0
RESULT: tests/player2_test.gd -> PLAYER2 failures=1 (FAIL ARMSTRAIGHT 88%, least 80%) - PRE-EXISTING: the same test with main's PairPlace.gd and StepPlay.gd swapped in gives the identical numbers (landed 14, misses 11, head jumps 5, slide 9.47 / 10.88 m, ARMSTRAIGHT 88%); nothing of this task runs on the boxing ring (no cage state: no walk, no pin).

## Measured, honestly
- The walk's pace: 179 of 185 men reach the fence inside 3 s; the other 6 are reversals (the pressure goes straight from one
  man to the other, so the pair crosses the cage, up to 2.5 m) and arrive at >= 0.5 m/s.
- Foot slide: the fight itself slides ~1 m per 30 s on these windows with the walk off (player2_test's own fight ~5 m, its
  DEBT); the walk adds 0.47 m. Most of that is the drift under punch takes; the stepped walk alone (no takes) added none
  that the ruler could see in the first runs.
- The test's first full runs were wrong in a way that flattered the walk: re-timed beats used Dictionary.merged without
  overwrite, so every beat fired at the start of its window and the walks ran with no punches. Fixed (merged(.., true)) before
  any number above; the stills tool had the same bug (its cross used the fixture's man and time) - fixed and re-rendered.

## Not shown yet / next
- The Cage Cut is still a plain step in by the pusher (no clinch-push take: none is owned; FIGHTPLAYER2 8.8).
- The man on the fence has no "back on the wire" pose of his own (no fence lean, the wire does not give) - takes only.
- The takedown from the fence is turned/slid to stay inside: at its cut the men move up to ~0.5 m (the cut was already there).
- Ground: GrappleMap positions still lie wherever the first lay-down put them; a later ground move near the fence is not
  re-checked against the wire (only the first lay-down from the feet is).
- His eye on the stills and the film closes the visual gate.

CAGEWALK1 DONE
