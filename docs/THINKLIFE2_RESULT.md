# THINKLIFE2 - the waiting fighters, round 2 (S596)

Task: ops/research/TASK_THINKLIFE2.md (console worker, ops/research/WORKER_S566.md). The owner: "the fighters do need to be
alive when player thinks"; "ok but make it look real , the fighters as i asked can hop while player thinks etc". Round 1
(THINKLIFE1) scored 4/10 for idle life from the Gemini critic: feet bolted, no small steps, no reaction when the other man
paws, no contact shadows.

## What now plays (Fight4Life plans, Fight4Ring draws)
- **Steps.** Each man steps and steps back, so he always ends on his range's spot (the test checks drift=0.000). Pictures:
  the game's own step takes (st_in_m / st_out_m, the pics2d_anim_more carry), done by both men at once and cut one man to
  a layer (tools/pics2d_life.gd STEPRUNS: in3 in2 in1 out4 out3 out2). By style:
  the **out-fighter** drifts out a step and comes back in, at any range, every 4-7.5 s;
  the **pressure fighter** stalks a step in and back, **from Long only** (the first film had his step in at Mid put his
  glove in the other man's face, so at Mid and Close he holds his ground);
  the **counter-puncher** drifts out and back now and then (every 7-12 s).
  No step in the first 3.5 s of a wait (the beat most often starts from the spot), none while tired or hurt. A step
  blocked by the other man's move tries again 0.4 s later. The man is carried by the step's own track (the layer roots);
  what the two tracks miss is spread over the step back, so he lands on the spot exactly.
  These are full steps (0.355 m), not half steps: a half step would need the take's feet carried half way, which makes the
  standing foot slide on the canvas.
- **Reactions.** A paw or feint on its own (outside a shadow exchange) makes the other man react 0.1 s later in 7 cases of
  10: he **covers up** (pro_idle_to_block, 3 pictures out and home) after a paw, a jab feint or a body feint, or **pulls his
  head back** (pro_back_dodge) after a cross feint. Never while he is stepping, in a move, tired or hurt.
- **Contact shadows.** No shadow existed before: no oval under the hips in Fight4Ring, ring_bg.webp or the pictures' alpha
  (checked). Now a soft shadow sits under each boot (scripts/ui/fight4/Fight4Shadows.gd, a layer under the men, above the
  ring and the effects) for every picture the ring draws: the pair runs, the one-man layers of the exchange and the wait
  loop, so the shadows do not pop when the beat starts. Where each boot meets the canvas comes from the pictures
  themselves (tools/pics2d_life_feet.py -> Fight4FeetData.gd, GENERATED: per column the lowest opaque pixel, runs of columns
  cut where that bottom jumps, the low runs are the soles). A boot that rises against the run's first picture (heels up in
  the hop, a foot in the air in a step) keeps its shadow on the canvas where it stood, smaller and fainter. Men 475 runs /
  5,074 pictures, women 451 / 4,859. Knockdown and get-up pictures (a man on the canvas) get none.
- **Tempo.** Hurt (head under 40%): he only breathes (as before). Tired (stamina under 30%, was 34%): new slow loops
  life_hopt / life_stalkt / life_sitt, ~1.2 bounces a second (hop cycle 0.83 s), breathing deeper, the **lead hand hangs
  lower** (the lead upper arm turned 0.28 rad toward straight down, about 10 cm lower at the glove). A tired man makes no
  wait moves, steps or reactions.

## Pictures (our rig, MetaHuman pair, the fight's camera, rendered on the hidden desktop through godot_slot)
22 new rows a set (11 runs x 2 men): flinch, pull, in3, in2, in1, out4, out3, out2, hopt, stalkt, sitt. Render 2 min a
set, PICS2D_ANIM runs=11 frames=103 refused=0 gate_failed=0 both sets; LIFE_GATE hopt / stalkt / sitt PASS (toes within
2.5 cm, head within 9 cm). Checked by eye on strips (one man a layer): ops/previews/s596_thinklife2/step_layers_strip.jpg,
react_tired_strip.jpg, tired_lead_hand.jpg. Life folders now 48 rows / 500 pictures a set, 5.6 MB each on disk (+2 MB).
Glove tap: no clip of one on disk (searched C:\Users\user\Downloads: blocks, steps, side steps, a bouncing idle; no tap
or touch) - not made.

## Pass lines
- `LIFE frames=102 lands=0 rows=5 both=1 started=1 stopped=1 off=0.029 clean=1 steps=26 reacts=12 shadows=1 drift=0.000 first_step=5.8 tired=1 ...`
- `LIFE women frames=102 lands=0 rows=4 both=1 started=1 stopped=1 off=0.000 clean=1 steps=26 reacts=12 shadows=1 drift=0.000 first_step=5.8 tired=1 ...`
  (steps / reacts / drift / first_step / tired: 60 s of the plan alone at Long and Mid, then two tired men -
  tests/fight4_life_check.gd, which now holds THINKLIFE1's check too; the screen test calls it in one line.)
- `PASS fight4_she_test`, `PASS fight4_career_test`, `PASS fight4_rules_match_test`.
- Films: men `frames=363 lands=0`, women `frames=359 lands=0` loop pictures in the 15 s wait.
- **FIGHT4_SCREEN failures=7 - NOT from this task, the same on main:** the bout stops at the bot's third decision
  ("state think after 4000 steps", `bot decisions=2`, then exit 139 when the test quits with the bot thread still
  running). I ran the same test in a clean worktree of HEAD 655bb688b with none of my changes: identical 7 failures, same
  bot decisions=2. Also with my life check removed: the same. Nothing here touches the bot or the rules. For the main
  session: the bot's lead for Iron after exchange 1 (seed of the screen test) never returns, or takes longer than 4000
  frames (THINKLIFE1 saw worst_ms=268547 once). The BOUNDS line also reads a 2194 px wide frame at 945.

## Video critic - BLOCKED this session (no score)
Neither route to the Gemini critic works on this PC tonight: **agy.exe is gone** (%LOCALAPPDATA%\agy no longer exists; only
antigravity-updater\pending is left - an update in progress, not something to run from a worker), and
**ops/Tools/video_critic.py gets HTTP 402 "Your prepayment credits are depleted"** from the Gemini API (the owner's key).
So the bar (idle life 7/10) was **not measured**. The films are ready for the critic the moment either comes back:
ops/previews/s596_thinklife2/think2_men.mp4 and think2_women.mp4 (20 s, 1280x720, the same film as THINKLIFE1's:
tools/pics2d_life_film.gd, 15 s wait then the lead), with
`python ops/Tools/video_critic.py ops/previews/s596_thinklife2/think2_men.mp4 --model gemini-4-neon-high --brief "<DEFAULT_BRIEF +
judge IDLE LIFE 0:00-0:15 separately, a score out of 10 and the changes to 10/10>"`.
My own look at the films frame by frame (not a score - a maker's check): first film, Iron's step in at Mid put his glove
in Silk's face -> the pressure fighter steps in from Long only; first shadows (alpha 0.42) were lost on the light canvas
-> 0.62 and wider; the women's film had no step in 15 s (each blocked step waited a whole cycle) -> retry after 0.4 s.
Third films: both men step and come back, reactions read (flinch / pull), shadows under every boot, no glove reaches a
face, nothing lands. Sheets: think2_men_sheet.jpg, think2_women_sheet.jpg, shadows_men.png, feet_table_check.jpg.

## Not done / next
1. The critic round (above) - the films and the command are ready.
2. The bot stall in fight4_screen_test (above) - not this task's files.
3. A step's cut: when the player clicks mid-step, a plan carries in from where the men stood (last_pos), but a pair run
   draws both men on their spots - up to a 0.35 m jump, only when the click lands inside a step (~1.4 s of every 5-8 s).
4. Circling (the out-fighter "circles"): needs a one-man side-step layer (Boxing_Side_Step_Walk / Medium_*_Side_Step are in
   Downloads, not yet on our rig). Glove tap: no clip.
5. THINKLIFE1's item 4 (the women's pre-bout picture for one frame) is still open.

## Files
scripts/ui/fight4/Fight4Ring.gd (shadow layer, step offsets, tired / hurt states; 485 lines), Fight4Life.gd (steps,
reactions, tired rows; 315), Fight4LifeData.gd (regenerated), Fight4Shadows.gd (new), Fight4FeetData.gd (new, generated),
tools/pics2d_life.gd (STEPRUNS, flinch / pull, tired loops with the lead hand drop), tools/pics2d_life_feet.py (new),
assets/fight4/men/life/ + assets/fight4/women/life/ (new rows only), tests/fight4_life_check.gd (new),
tests/fight4_screen_test.gd (_life_check is one call now). Previews: ops/previews/s596_thinklife2/ (git-ignored).
No change to the beats, the HUD or the cards.

THINKLIFE2 DONE
