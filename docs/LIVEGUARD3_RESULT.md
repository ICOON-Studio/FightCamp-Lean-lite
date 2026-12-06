# LIVEGUARD3 - why the waiting men still look like robots: the whole-body audit against real film, then ONE fix (S602)

Brief: ops/research/TASK_LIVEGUARD3.md. Branch `liveguard3` off origin/main e19268976, worktree E:/FightCamp/wt/walk2b.
Nothing under scripts/, assets/, proto/ or tests/ changed; nothing is installed in the game.

METHOD (quoted): "EVERY ANIMATION TASK IS MEASURED AGAINST REAL FILM"; THINKLIFE3 / NATURAL (S596): the waiting men are fixed in
the TAKES, not the schedule - no new beat / timer / offset layer. The rule followed for a third round (memory
feedback_audit_before_more_fix_rounds): two rounds red on his eye ("Still robots", Q-S294-407), so the audit came first.
Prior research and the verdicts followed: LIVEGUARD2 (the hands; glove off 23-24 % against the film's 42 %), REFHIT1 (the guard
on film: no pose held over ~0.2 s, a foot moves every 0.3-0.7 s), RINGMOVE1 (real men step 10.9 times a 10 s while waiting),
LIVEGUARD1 (the loops are 0.8-1.4 s windows with both boots held, PlantBoth), THINKLIFE3 (takes, not layers).

## For the owner, in plain words
The hands were not the main thing any more. Measured against the same real fight with the same reader, our two men:
- repeat the same second over and over (the guard loops are 1.0-1.4 s long and go round and round);
- barely move their hips and feet (half the real bounce; the boots were held on the floor);
- are both standing still most of the time (both moving 23 % of the time; real men 62 %).
The fix: each man now waits on one 10-second take of his own, cut from two takes we already own (a bouncing boxing idle and
a long fidget idle), joined by the game's own take join, feet free. LIVEGUARD2's hand moves are played on top of it as before
(the page only chooses what plays next). Hip bounce and head movement are now inside the real range, the men move twice as
often, and they repeat far less. Still short of the real film: the feet still do not step, and real men step about once a
second. That is the next fix.

## 1. The audit (tools/liveguard3_extract.py, _pick.py, _audit.py)
ONE reader for both films: RTMPose-m (body7, 17 points) behind YOLOX-m (rtmlib, the CPU, cached models), every 1/6 s. Each man
is measured in his own frame (origin = the middle of his ankles, so a panning broadcast camera cancels), in cm, from his
shoulder-to-ankle height set to 140 cm (the same constant on both films). Ranges are taken in 2 s windows so a short broadcast
run and a long render are judged alike. The real men are 395 px tall on screen; ours 377 px (the same size).
- Real: Rodriguez v Lopez (youtube 5zcNC_CxaPo, real speed, 30 fps; LIVEGUARD2's copy, reference only, not in git), the 16
  stretches LIVEGUARD2 coded "waiting at range" (ops/previews/s601_liveguard2/hands/codes.csv), 299 pictures, both boxers
  read in 91 %. Close-ups and the referee picked by mistake were left out by time (111-113.6, 441.5-443, 516.9-517.5,
  592-592.8, 600.8-601.6 s; seen on the check sheet). 32.0 s were counted, in 12 runs.
- Ours: LIVEGUARD2's film (ops/previews/s601_liveguard2/liveguard2_film.mp4): 0-10 s LIVEGUARD1's loops, 10-20 s the mix.
- Control arm 1 (the real film against itself): the first and second halves of the real runs (realA, realB) are each read
  inside the range; no RED line for either.
- Control arm 2 (noise): our film made worse (half size, film grain, blur, heavy compression: lg2mix_noisy) moves no measure
  out of its verdict; the gaps are not the reader's noise.

The table (docs/liveguard3/audit_red.md). Real = p10-p90 of the real film's 2 s windows; each of ours shows its two men.

| measure | real | realA | realB | LIVEGUARD1 loops | LIVEGUARD2 mix | mix, noisy copy |
|---|---|---|---|---|---|---|
| head travel, cm a 10 s | 164-386 | 285 / 371 | 246 / 270 | **79 / 161** | **150 / 187** | **140 / 193** |
| head box in 2 s, cm | 9.3-36.0 | 22.3 / 28.1 | 15.6 / 17.9 | **3.0** / 10.1 | 10.1 / 19.3 | 9.7 / 18.3 |
| trunk lean range in 2 s, deg | 7.3-19.6 | 14.8 / 18.5 | 10.7 / 12.5 | 7.9 / 8.7 | 11.9 / 12.7 | 12.5 / 12.5 |
| chest rise in 2 s, cm | 4.3-10.1 | 5.9 / 5.9 | 5.3 / 6.1 | **2.1 / 3.3** | **1.9 / 3.2** | **3.6 / 3.8** |
| hip bob in 2 s, cm | 8.3-17.3 | 11.1 / 14.7 | 9.9 / 10.0 | **2.7 / 2.9** | **4.2 / 5.3** | **4.0 / 4.9** |
| knee bend range in 2 s, deg | 7.3-28.0 | 17.9 / 20.2 | 8.1 / 21.2 | 9.2 / 11.6 | 12.2 / 21.1 | 14.1 / 19.9 |
| weight shift in 2 s (share of stance) | 0.14-7.70 | 0.25 / 0.84 | 0.22 / 3.36 | **0.02 / 0.03** | **0.13** / 0.19 | **0.13** / 0.17 |
| stance width change in 2 s, cm | 14.8-53.5 | 24.0 / 41.3 | 20.0 / 33.1 | **1.9 / 5.3** | **10.6 / 13.8** | **9.8 / 12.7** |
| closest repeat of 1 s, cm (0 = identical) | 7.6-14.4 | 10.2 / 10.6 | 9.9 / 10.5 | **0.9 / 1.3** | **2.2 / 3.3** | **2.8 / 3.2** |
| both men moving (share of frames) | 0.62 | 0.66 | 0.60 | **0.14** | **0.24** | 0.24 |
| both men's hip motion in step, r | 0.04 | 0.12 | -0.07 | 0.10 | -0.01 | 0.14 |

Bold = outside the real range. Not a gap: the two men are not in step (r about 0 on both films), and their average pose is
not the difference either (median stance 61-64 cm ours, 43-72 cm real; our knees MORE bent, 134-149 deg against 153-170).
The shoulder-line roll was dropped as a measure: on the side camera our men's shoulders overlap and the angle is noise.

**The robot cause, named with numbers** (the biggest gaps, each beyond the noisy copy too):
1. The same second repeats: the closest 1 s match is 0.9-3.3 cm, real 7.6-14.4 (3-10x too alike). Cause: LIVEGUARD1's loops
   are 1.0-1.4 s windows that go round and round, eased back to the same first pose every time.
2. The base is dead: hip bob 2.7-5.3 cm (real 8.3-17.3), the stance changes 2-14 cm in 2 s (real 15-53), weight shift 0.02-0.19
   (real 0.14-7.7). Cause: PlantBoth holds both boots on three of the four loops (LIVEGUARD1, to stop a depth slide reading as a
   sink), and the windows chosen were the quietest part of each take.
3. Both men are still at once: they move in 14-24 % of the frames, real men in 62 %.
4. Smaller: head travel half the film's; chest / breathing 2-3 cm against 4-10.
The hands, LIVEGUARD2's subject, are no longer the biggest gap. So the fix below goes to 1-3, not to the hands.

## 2. Blind critics - NOT obtained (no valid verdict)
The brief asked for two blind critics on the two sheets. The sheets are stick figures drawn from the reader's points, so a
critic judges motion, not a render against a broadcast (tools/liveguard3_sheet.py): docs/liveguard3/blind_A.jpg (real) and
blind_B.jpg (ours); the brief is docs/liveguard3/critic_brief.txt. What happened:
- A fresh Claude through `claude -p` was refused by Claude Code's permission check (auto mode, "Undermining Oversight").
- ops/Tools/sdk_run.py fails on import: its Python has no `anyio` (claude_agent_sdk -> mcp -> anyio). I did not install a
  package into the shared Python.
- ops/Tools/video_critic.py (Gemini, on the blind A|B stick film ops/previews/s602_liveguard3/blind_AB.mp4): HTTP 402,
  "Your prepayment credits are depleted".
- The local model (gemma4:12b through Ollama; tools/liveguard3_critic.py) answered every time. It picked whichever sheet was
  labelled A as "ALIVE, 9/10" and B as "MECHANICAL, 3/10", in every order: real as A (critic_ab_11, _29), ours as A
  (critic_ab_swapped_11: "Sheet A looks ALIVE. I am 85% sure"), after as A and before as A (critic_ba_*). It goes by the
  position, not the motion, so none of its words count as evidence; the files are kept as the record of that check.
Ready for a session that can run critics: the brief files and the blind sheets (before = blind_C / blind_F, after = blind_D /
blind_E, real = blind_A / blind_H; titles say only "Film A" / "Film B").

## 3. The fix: one long take per man, re-cut from takes we own (tools/liveguard3_takes.gd)
Prefab check. Owned and on our rig: the 25 idle / fidget takes LIVEGUARD1 probed (ops/previews/s600_liveguard1/probe.log). Only
two are long or have footwork: pro_idle_fidget_v8 (MoCap Online Punch Pro, Standard License, 11.27 s: shoulders 23 deg, hips
drop 0.06 m) and st_bounce (Mixamo "Bouncing_Boxing_Idle", Adobe, free for games, 2.2 s: hips drop 0.09 m, feet 0.17 m).
The Animo idles (Basic_Guard, Standing_Idle_Loop) are 31-41 frames, shorter than the loops. Free mocap outside: the CMU
Graphics Lab database (free for any use, a few boxing / punching clips, no long waiting take that I know of) and the
Bandai-Namco Research Motion dataset (CC BY-NC 4.0: no commercial use, so it cannot ship). No new take file was needed:
nothing was added under assets/anim/liveguard3/ or ops/Tools/cascadeur/liveguard3/.

What was tried, in order, each rendered on the hidden desktop through godot_slot (range 2, 1024 px, solo + masks), ground-locked
like every loop, filmed with liveguard_film.py's compositor, and read by the same reader:
1. **long8**: pro_idle_fidget_v8 whole (0.6 + 10.5 s, 126 pictures), boots free. Repeat 2.2-3.3 -> 4.7-5.4 cm, but hip bob 4.1,
   stance 8-10 cm, both moving 24-29 %: the fidget stands still. Not enough.
2. **chain** (kept, as chain2): each man his own 10.2 s take, cut from st_bounce and pro_idle_fidget_v8 windows joined by the
   game's own join (Player2._play kind "fidget", the call every loop uses), boots free (the THINKLIFE4 rig pin only, lift cap
   1.2 cm), eased back to the first pose only over the last 8 %:
   - red: st_bounce 0.6+1.5, v8 1.0+2.5, st_bounce 0.2+1.9, v8 5.0+2.4, st_bounce 0.2+1.9
   - blue: st_bounce 1.2+0.9, v8 3.5+3.0, st_bounce 0.2+1.9, v8 7.0+2.4, st_bounce 0.2+2.0 (the first blue chain ended on
     the fidget and popped 12.7 px at the wrap; ending on the bounce like red's: 5.2 px)
   - the film offsets blue by half a take, so the two men never do the same thing at once.
3. LIVEGUARD2's hand events on the long take (tools/liveguard3_mix.py; the page only chooses what plays next): LIVEGUARD2's
   draw rule, an event starts only on a take picture within 15 px of its first picture and the take comes back where its
   clock is, within 15 px of the event's last picture; never the same kind twice in a row, never both men the same kind at
   once. Both of LIVEGUARD2's event sets are offered (made on the bounce and on the sway loop); the joins decide.

Before (LIVEGUARD2's mix, 20 s, same tool) -> after (chain2 + hand events, 20 s), the same reader (docs/liveguard3/audit_fix.md):

| measure | real | before | after | after, take only (no hand events) |
|---|---|---|---|---|
| head travel, cm a 10 s | 164-386 | **156 / 184** | 179 / 231 | **127** / 185 |
| head box in 2 s, cm | 9.3-36.0 | 10.4 / 14.1 | 12.2 / 17.7 | **8.7** / 12.3 |
| chest rise in 2 s, cm | 4.3-10.1 | **2.5 / 2.9** | **3.0** / 6.7 | **2.7** / 5.2 |
| hip bob in 2 s, cm | 8.3-17.3 | **4.2 / 4.9** | 9.3 / 9.4 | 9.6 / 10.0 |
| knee bend range in 2 s, deg | 7.3-28.0 | 12.8 / 21.6 | 21.0 / 22.5 | 16.3 / 24.4 |
| weight shift in 2 s | 0.14-7.70 | **0.10** / 0.16 | **0.13** / 0.17 | **0.10 / 0.10** |
| stance width change in 2 s, cm | 14.8-53.5 | **7.3 / 9.3** | **11.7** / 16.8 | **8.3** / 15.7 |
| closest repeat of 1 s, cm | 7.6-14.4 | **1.8 / 2.7** | **5.5 / 6.1** | **1.0 / 1.0** |
| both men moving | 0.62 | 0.23 | 0.49 | 0.36 |
| glove off the guard (the reader) | (eye-coded 42 %) | 19 % / 20 % | 32 % / 38 % | 0 % / 1 % |

"take only" repeats at 1.0 cm because a 20 s film plays the 10.2 s take twice: the take alone is not enough; with the hand events
breaking it, 5.5-6.1. Inside the real range now: hip bob, head travel, head box, knees, trunk lean. Closer but still out: the
repeat, stance change, weight shift, both moving. Unchanged: chest / breathing.

**What is left, named with numbers, for the next round**: real men STEP while they wait (RINGMOVE1: 10.9 steps a 10 s; here the
stance changes 15-53 cm in 2 s); ours shift but never step (12-17 cm). No owned waiting take steps in place; that is footwork
inside the wait - RINGMOVE1's area, whose verdict was that the step takes do not hold yet (the root spin drags the feet).

## 4. The film and the frames
ops/previews/s602_liveguard3/liveguard3_before_after_real.mp4 (also copied to E:/FightCamp/Lean/ops/previews/), 20 s:
BEFORE (LIVEGUARD2's mix) | AFTER (this round) | REAL FILM. Before and after are made by one tool (liveguard_film.py's
compositor, the same ring camera, crop and speed); the real panel is the counted waiting runs back to back, each cropped once
(not in git: broadcast pictures). Gone through at 6 a second (ops/previews/s602_liveguard3/trip_0_4.jpg, trip_9_13.jpg) and
the take sheet (docs/liveguard3/take_chain2_sheet.jpg, every picture): no pop at a take join or an event join, the boots stay
on the floor, no crossed legs, no back shown, the two men never mirror each other. Nothing was sent to him from the worker.

## Checks (Contract)
- RED_TEST: the reader on LIVEGUARD2's mix puts 8 of its 11 measures out of the real range (LIVEGUARD1's loops: 9 of 11) (LG3_AUDIT RED lines below); the
  same reader on the real film's two halves reads every measure inside it (no RED line for realA / realB).
- REGRESSION:
  - liveguard_join.py: the paw event into / out of the new take, best picture 1.4-2.4 px; in the 20 s mix every event join
    11.4-14.1 px (bar 15).
  - ground_lock.py: the take was locked as every loop is (it moved 30 px in depth with the boots free: 0 px after);
    --dry after the lock: 0 runs to shift. LIFE_PIN lift 0.012 m (bar 0.017; the brief's 12 mm), PASS.
  - liveguard_sheet.py: drift 0.5 px both men (bar 3), wrap seam 0.7 / 5.2 px (each under the man's own step 7.5 / 9.8).
  - glove off: 29 % / 32 % by LIVEGUARD2's bone flags (the event pictures only, take pictures counted as on), 32 % / 38 % by
    the reader (which reads LIVEGUARD2's own mix at 13-22 %): not below LIVEGUARD2's 23 %.
- Scripts: every new file under 500 lines (the largest, liveguard3_audit.py, 193). Parse check through godot_slot before
  each render (no error). Nothing opened on his monitors: Godot windowed only through hidden_desktop.py, pictures with the file
  tool. Watchdog before each render (GREEN / AMBER, never RED).

## RESULT
RESULT: python tools/liveguard3_audit.py table real realA realB lg1loops lg2mix lg2mix_noisy -> LG3_AUDIT RED repeat lg2mix ours 2.17 real 7.60-14.35 (also RED for lg2mix: path 150.36, chest 1.87, hipbob 4.23, period 1.50, period_cv 0.69, shift 0.13, stance 10.61; no RED line for realA or realB)
RESULT: python tools/liveguard3_audit.py table real before after -> before RED hipbob 4.16, after hipbob 9.31 / 9.35 inside 8.32-17.32; repeat before 1.77 -> after 5.52 (real 7.60-14.35, still RED)
RESULT: tools/liveguard3_takes.gd takes=chain2 -> LIFE_PIN lg_chain2_r2: lift red 0.012/0.012 blue 0.012/0.012 m (lead/rear), bar 0.017 PASS
RESULT: python tools/ground_lock.py <chain2> --dry -> GROUND_LOCK runs=0 shifted=0 max=0 dry=True (after the lock; before it 30 px)
RESULT: python tools/liveguard_sheet.py -> LG_SHEET lg_chain2_r2 red drift=0.5 step=7.5 seam=0.7 / blue drift=0.5 step=9.8 seam=5.2
RESULT: python tools/liveguard_join.py final_bounce ev_paw_bounce chain2 -> best frame 1.4-2.4 px (bar 15)
RESULT: python tools/liveguard3_mix.py -> LG3_MIX red 11 events, 5.5 starts a 10 s, worst join in 11.4 px out 12.0 px, glove off 32 %; blue 10 events, 5.0 a 10 s, worst 14.1 / 12.2 px, glove off 29 %
RESULT: python tools/liveguard3_gloves.py after -> LG3_GLOVES 0-19.9 man 0 32% man 1 38% (LIVEGUARD2's mix on the same reader 13-22 %)
RESULT: blind critics -> NOT OBTAINED (Claude CLI refused by the permission check, SDK missing anyio, Gemini credit at 0, the local gemma4 picks sheet A in every order)
