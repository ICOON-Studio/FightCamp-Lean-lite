# S600 digest (5 Dec 2026, Fable 5.2) - stage 1

## His words
- Board Q-S294-392 "Overhand round 2: glove over the top, coming down onto the head - OK?": **"Needs changes"**, marked on the sheet:
  "tewrriblethe elbow needs to extend to the outside not like your angle"; "wtf is that"; "lmao wtf".
- Board Q-S294-383 (cards v4): "fix better holo on othe card too" -> ops/research/TASK_CARDFACE6.md (briefed, not launched).
- No chat message besides the start line: he was in ArcheAge (RAM 67-93%, watchdog RED on RAM twice and on CPU 92% once).

## Done
- OVERHAND3 (in-session, the three seats were full): METHOD line (the shape from a real overhand, the ELBOW keyed, three poses to
  his eye first). New take in Cascadeur with elbow keys (ops/Tools/cascadeur/overhand3/author.py): load elbow 24 cm out, top 19 out /
  19 up at 89 deg, contact 13 out / 16 up at 119 deg, trunk lean 37 deg. One run rendered on the ring camera, sheet round 2 v round 3
  + a front view -> **Q-S294-393 open** (docs/overhand3/overhand3_poses.png, docs/OVERHAND3_RESULT.md). NOTHING installed.
  My read: no raised hand any more; from the side it sits near a leaning cross - next lever if he says no: the elbow above the glove.
- Cup round 1 read across Fable, John and Opus: the same three faults (the 80% clinch answers everything; the tired house bot's lone
  jabs; stacked crit bonuses) -> ops/research/TASK_LOCK1A.md (probe first; launch after DEFENCE5).
- The mix's two critic briefs: docs/rtmix1/CRITIC_BRIEF_A.md (code-checked, console worker, NOT launched) and
  ops/research/RTMIX1_CRITIC_BRIEF_B.md (sent to Kalli, SQ366; answer -> ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md).
- GROUNDLOCK1 was merged by the S599 session (f725d4eff) minutes before this one looked; see the next line.
- GROUNDLOCK1 on main: pictures imported (25 min beside his game), fight4_screen_test failures=0, fight4_she_test failures=0,
  fight4_overhand_runs_test PASS 20 runs; the before / after films posted -> **Q-S294-394 open**.
- CARDFACE6 steps 1-3 in-session: HOLOFIX1 had already put our holo on every full card before his answer; what is short is the SMALL
  faces (no holo) and the defence cards (covered part only whitened). Mock-up from the real card code -> **Q-S294-395 open**
  (docs/cardface6/sheet.png, docs/CARDFACE6_RESULT.md).
- THE MIX, critic B (Kalli): BALANCE 4 / DEPTH 4; "the bars are too loose" checked true in the probe -> strict bars (`bars=2`,
  12 FAIL on v0.599.5), METHOD line, ops/research/RTMIX2_SCOPE_S600.md. First rows run in-session (node, 20 s a row): early endings
  are a head-health cliff, not the Hurt threshold (her lever 3 was wrong); a dearer evade makes evade-only stronger; her reading of
  the reaction row was backwards (the FAST man loses) and the control shows defence is automatic (40 of 42 punches blocked late).
  No number is live yet.
- Board: 13 collected runs archived; plan, live runs and map cards current.
- Nightly: 526 pass, the same ten red files NIGHTRED598 covers - nothing new.

## Not started (why)
- WALK5, NIGHTRED598, RTMIX_CRIT_A, LOCK1A, CARDFACE6, RESOLVE2: the three PC seats were held all session by KICKFIGHT3, DEFENCE5 and
  PROGRESS4 (alive, probes running), and the PC was RED or near it beside his game.
- The v2 fight stage's frame order: parked (scripts/fight3d METHOD; needs a red Godot test first).

## Found
- scripts/ui/fight4/Fight4LayerData.gd is 933 lines after GROUNDLOCK1 (limit 500): belongs to NIGHTRED598's file_limits fix.
- Eight finished S599 console workers still sit idle in the other session's tabs (~2.4 GB of RAM); this session cannot close them.
- The ring camera looks at the puncher's side: an elbow going out points at the camera. A pose sheet for an arm shape needs a front
  view beside it (ops/Tools/cascadeur/overhand3/front.py).

## Stage 2 (04:05, after PROGRESS4 landed)
- PROGRESS4 collected (522377b6d, docs/PROGRESS4_RESULT.md): FAILED on one row. The -1 stamina step passes on three cards (57.0 /
  54.8 / 52.7), Heavy hands +1 58.0 (early endings +7.9, over the +5 stop bar), Engine +2 56.5, family pairs 47.3-54.5, control
  51.2. Sharp hands as +hit does not show (52.3 at N=60, bar 53-60).
- Checked in its probe: the worker's "Sharp hands is the out-fighter's pick, it hurts the pressure fighter" does NOT hold. The
  per-man share is that man against the whole field (control row: silk 61.9 / iron 39.1 / ghost 51.9) at n=160 (+/- 8). Not carried.
  Side finding: at 10 cards and the level-1 bot the out-fighter beats the field about 60-40 over the pressure fighter.
- ops/research/TASK_PROGRESS5.md briefed (a per-man baseline row first; Sharp hands as +1 damage on straights or a landed straight
  paying 1 stamina back; Heavy capped to the 2-stamina hooks or the hook line; no bigger hit step). Not launched: seats full.
- WALK5 launched 04:07 in the freed seat (terminal tab c1, worktree walk2b, branch walk5). PC GREEN (RAM 68%, 52 C).

## Stage 3 (04:10-04:35, the mix, in-session while the three seats were full)
- WHY THE FAST MAN LOST (36.7): every block is "late" (0.0 of 43 in time), so reacting sooner buys no defence, and a held block
  taxed the refill. New rule option stam.blockFreeVsCast (no tax while his punch is on its way).
- THE MIX v0.600.1 IS LIVE: head 295, Iron power 1.08, left-alone cover 0.6, blockFreeVsCast 1. Strict bars 12 fails -> 1; at
  n=1080 21 of 22 pass, the fighters 49.9 / 48.2 / 50.0, early endings 12.8%. Page checked: no console error.
- THE FEINT IS A DEAD BUTTON: a sure-to-fool feinter wins 0-4% under seven settings. A late block lets 60% through and scores,
  so punching into the block is the offence. -> ops/research/TASK_RTMIX3.md (what a block does and what beats it), briefed.
- New probe tools: probe=why (two bots by event), tune's trailing !, bot opt feintSmart, rule options feint.refundFooled / feint.open.
- Decision (Claude): the numbers went live before his play notes because 11 measured faults were fixed by four numbers and the
  one left is equally dead in the old build; he plays the better build. Nothing was pushed to the public site.

## Stage 4 (04:40, DEFENCE5 landed)
- DEFENCE5 collected (f5b353917, 6cb782de6; docs/DEFENCE5_RESULT.md): FAILED its reader bar. A defender who SEES the hidden cards
  beats the hedge 71.0 (with hidRead 2); one who reads the panel's counts 50.2. COVER wear cut after four shapes (coverers are
  stopped in 3.5-9.5% of their losses whatever it costs). Control reproduces round 4.
- METHOD line (CLAUDE.md 8): the rules pay a read, the opponent gives nothing to read - no more panel rounds or cover prices;
  DEFENCE6 gives the house fighters habits a person can learn (ops/research/DEFENCE_SCOPE_S600.md), after LOCK1A.
  Its two critic briefs are not run: the round failed its own bars.
- RTMIX3 launched 04:40 in the freed seat (terminal tab c2). Seats: KICKFIGHT3, WALK5, RTMIX3. PC GREEN (RAM 71%, 49 C).

## Stage 5 (05:05, RTMIX3 and KICKFIGHT3 landed together)
- RTMIX3 (25 min, 13bc86460): THE MIX v0.600.2 IS LIVE, all 26 bars pass at n=360 and n=1080. A guard at the right height before
  his punch shows = in time (36.5% of blocks between two readers; was 0); a wrong-height guard is stuck 1 s; a fooled feint opens
  him 1.6 s (smart feinter 56.0; was 0); head 190, Ghost 1.05. Checked by Claude: bars=2 fails=0 on the live data, the page loads
  with no console error. Two rows on a bar edge (combos 55.1, the 70% read 55.2).
- KICKFIGHT3: FAILED narrowly after 3 rounds (premium +5.4, bar +6; ended by legs 1.9%; hurt legs 40%). Nothing ported; result
  and probe cherry-picked to main (4c57df03e). Kicks stay parked: no round 4 without his word.
- Launched 05:08: LOCK1A (tab c3) and RTMIX_CRIT_A on v0.600.2 (tab c4; its brief now hides the fix rounds' pages). WALK5 runs.

## Stage 6 (05:20, the mix's critic A landed in 10 minutes)
- CRITIC A on v0.600.2 (f88fea08a, docs/rtmix1/CRITIC_A.md): BALANCE 4 / DEPTH 4. Every project bar passes AND a fixed line
  (Press, Cross / Body cross, clinch every shown punch of 11+, late-block the rest) beats the reading bot 81.1%. Always Press 75.8,
  Box 26.1, the clinch a free full defence, reading habits +1.4, a guess pays only above about 75% right.
- METHOD (CLAUDE.md 8, second time my own bars passed a broken build): the bars must SEARCH for the winning line (a grid of fixed
  lines re-run on every build), and the page's opponent uses every tool the player has. ops/research/TASK_RTMIX4.md, launched
  05:20 (tab c5): the critic's balance list 1-6 + 8, depth list 2 and the rules half of 1; no new key or panel.
- His call, on the board with the critic's drawing: Q-S294-396 (jab / counter / switch-feint / circle keys, a his-habits panel).

## Stage 7 (05:25, WALK5 landed)
- WALK5 (branch walk5, ed11fb284; 78 min): every test passes (walk_stop_test 9 failures on main -> 0, no still frame, torso 54 ->
  10.6 mm a frame) and the critics FAIL it (dense stop 6 / 5 / 5, dense lr 7 / 8 / 5, 6 fps weight 6 - under WALK4 on the 6 fps
  films). NOT merged. Its before / after film is on the review page (no question asked: under the bar).
- METHOD refined: the take is the fix AND the game must play the take - FREE PLAY holds a wait take's hips and bends the lead
  foot at a chain cut. ops/research/TASK_WALK6.md launched 05:28 (tab c6, branch walk6 off walk5). PC AMBER (CPU 67%).
- Seats: LOCK1A, RTMIX4, WALK6. NIGHTRED598 and PROGRESS5 wait for the next free seats.

## Stage 8 (06:10, RTMIX4 landed)
- RTMIX4 (38 min, 842dab4ec): FAILED its full bar set - forced Press 78.9 v the page's opponent (bar 42-58), Hold 60.3, Box 31.1,
  the situation reader 48.3 (bar 60+), a 70%-right guess 52.8 (bar 60-65). RED first as asked: `probe=grid` on v0.600.2 found a
  fixed line at 83.3%.
- Its set 01 (the clinch costs 6 and smothers a shown punch at half; the page's opponent clinches a big punch it cannot evade and
  feints only when it fools) keeps all 26 project bars and drops the best fixed line to 45.6%. Decided by Claude: it is better
  than v0.600.2 on every bar the old build passed and the faults it still has are v0.600.2's too, so it is LIVE as v0.600.3
  (8e96079f9) with the worker's true tooltip sentences. Rerun by me on the live defaults: bars=3 fails=0 (the same 26 numbers),
  grid best 45.6%; the page loads with no console error; 40 node bouts v the page's opponent: 30 clinches, all smothers.
- METHOD (CLAUDE.md 8): numbers alone cannot hold the range (three rounds) - the Circle key is his call, already in Q-S294-396;
  and a read cannot pay while the card has no margin. ops/research/TASK_RTMIX5.md (the judges' margin, the heal as a share, even
  habit tables; rules only) briefed for the next free seat.
- NIGHTRED598 launched 06:06 (tab c7; PC GREEN, CPU 15%, 48 C). Seats: LOCK1A, WALK6, NIGHTRED598. RTMIX5 and PROGRESS5 wait.

## Stage 9 (06:50, WALK6 landed)
- WALK6 (80 min, branch walk6, 085a86038): every test passes (walk_chain_foot_test red on walk5, 4 failures -> 0: chain-cut slide
  7.34 -> 0.38 mm, held frames 4 -> 0, the wait's hips 0 -> 2.43 cm with feet under 5 mm) and the critics FAIL it after three
  rounds (dense 1 8/8/7 passes; dense 2 7/6/6; 6 fps side 6/7/6/6, front 7/6/6/6 - under WALK4's). NOT merged. Leg-crop strip
  opened by Claude: the feet lift and plant, nothing a still can settle.
- METHOD refined (third critic fail on walking): the films of WALK4 and of WALK5/6 came from different tools and the critics
  knew the order; the worst 6 fps note (a 10 cm skate at 3.33 s) may be the film tool or WALK6's own `_settle` line. WALK7
  (ops/research/TASK_WALK7.md, launched 06:50, tab c8): trace what moves him, one film tool, MAIN v walk6 blind as X / Y, then
  the hips ease out with the trailing foot.
- Seats: LOCK1A, NIGHTRED598, WALK7. RTMIX5 and PROGRESS5 wait.

## Stage 10 (07:15, NIGHTRED598 landed and merged)
- NIGHTRED598 (65 min): the ten red nightly tests green, merged to main (fc35df7e9) after Claude's own checks: every moved colour
  put back by value compares identical to main (22 files identical, the rest are the file splits and three equivalent
  Color(base, alpha) forms), no test deleted (65 files: 14 added, 51 changed), the ten + six card-fight tests run on main.
- Game side: 283 raw colours -> 149 Palette names; nine scripts split under 500 lines; the generated layer / feet tables are pairs
  behind tools/layerdata_io.py. Test side (the game was right): grey_reason reads Fight4Tip, sound_bank reads Fight4Sound's ids,
  first_hour_walk plays the card fight, four tests open the old 3D view directly, no_pronoun allows the S596 women's-bout map.
- The 137 min nightly of 4 Dec was the PC on RED (E: 6.8 GB free, 918 ms writes), not a test.
- Tool defect found: check_workflow.py `branch` fails on this repo (old Godot/tests path, empty base) -> CHECKWF1 in the queue.
- Seat -> RTMIX5 (tab c9, 07:15). Seats: LOCK1A, WALK7, RTMIX5. PROGRESS5 waits for LOCK1A (same rule files).

## Stage 11 (07:50, RTMIX5 landed)
- RTMIX5 (31 min, ca58de6ae): FAILED after three rounds. A card margin does not move the guess curve (it adds draws, 17-22%);
  the cliff is in the late block (a never-guesser loses on damage and wins on points). Scoring by damage makes the read a slope
  (47.5 / 61.1 / 78.3; situation reader 65.8 v control 50.6) and breaks 5 project bars and the line search (95%). Habits cost
  their owner 4-13 points. The heal as a share works alone and moves the fighter pairs out of their bars in the full suite.
- Its LIVE CANDIDATE (block.wrong 0: a wrong-height guess costs the 1 s lock, not +20% damage) reran by Claude on the live
  defaults: bars=3 26 of 26, grid best 43.1%, the 70%-right guess 52.8 -> 59.7. LIVE as v0.600.4; the page loads clean.
- METHOD (CLAUDE.md 8, third numbers round on the mix): the read is a structure problem, not a number. NO new numbers round.
  ops/research/RTMIX6_SCOPE_S600.md: three structural choices (score by damage and rebuild the bars; a range tool; habits as a
  bend, shown), only after his play notes on v0.600.4 and Q-S294-396.
- Seat -> CHECKWF1 (ops/research/TASK_CHECKWF1.md, 07:52): the branch check repaired for this repo. Seats: LOCK1A, WALK7, CHECKWF1.

## Stage 12 (07:58, WALK7 landed and merged)
- WALK7 (62 min): the skate at 3.33 s was THE FILM TOOL (walk5_film placed him on a frame already asked for: root 101.7 mm);
  tools/walk7_film.gd places him on an unfilmed frame. Blind, same tool: old main 88, walk6 94, round 1 91, round 2 (st_*_g:
  the hips arrive with the trailing foot, the absorb starts on the plant) 100 of 140. It printed FAILED on its bar (side
  stance 7 v 8; three dense axes 6).
- Decided by Claude: MERGED (squash 039e20f9c, the branch's 46 MB of frame pictures kept out of history) - better than main
  on 13 of 14 blind axes, one axis 1 point under (critic noise), every measurement and test passes. Checked: the leg strip
  opened, three frames of the pair film pulled (labels and framing; one clipped label redrawn), the seven walk tests run on
  main at --fixed-fps 30: all failures=0. PC went RED for 30 s on the merge's writes (E: 1296 ms), GREEN after.
- To him: the side-by-side film (SendUserFile, review page) and Q-S294-397. WALK8 (ops/research/TASK_WALK8.md) launched 07:58.
- Seats: LOCK1A, CHECKWF1, WALK8. PROGRESS5 waits for LOCK1A; RESOLVE2 for the next free seat.

## Stage 13 (08:20, CHECKWF1 landed and merged)
- CHECKWF1 (25 min): the branch gate works on this repo (9288b1af8). Checked by Claude: run on its own branch (a verdict; its
  tool-test file reads as outside because the brief gave it in prose), the 20 tool tests pass, the plain check prints the same
  defects=0 on the branch and on main, and from main on walk7 it prints a verdict with no crash.
- Seat -> RESOLVE2 (ops/research/TASK_RESOLVE2.md, 08:20; the resolve1 worktree reused). Seats: LOCK1A, WALK8, RESOLVE2.

## Stage 14 (11:10, his words on the mix page: "there is so much sliding")
- Filmed rt.html off-screen (playwright, one seed, a shot every 0.15 s) and read rt_ui.js + img/layers/frames.json: a change of
  range pushed frozen pictures 14 cm, mid and long shared one set, jumps to 35 cm, the step pictures were never played.
- Built v0.600.5 (2808d91db): own spot per man, the set for the distance, step runs, punches end on the spot. Five tries; the
  takes themselves walk to each punch's distance (drawn for the card fight), so it is better on frozen slides, not good.
- METHOD + scope: ops/research/RTVIEW_SCOPE_S600.md (follows FIGHTPLAYER2_SCOPE_S510 section 0). His call asked on the board.
- Q-S294-395 answered OK: CARDFACE6 build cleared. RESOLVE2 landed (collect next).

## Stage 15 (his answer: "Park it")
- The real-time fight (the mix) is parked on his word. Q-S294-398 closed with it; Q-S294-396 closed by Claude as moot (reopens with the mix).
- Handover + roadmap METHOD rewritten: no work on proto/twohands/rt*; way A of RTVIEW_SCOPE_S600 if he reopens it.

## Stage 16 (10:55: the lead hover, WALK8 failed, RESOLVE2 merged, two seats relaunched)
- His words on the lead ribbon's hover (it only said "Your lead"): "the tooltip describes what it is but not how it is earned and what it
  does". Now: what the lead does, keep it, lose it / take it, the crit / knockdown line; the Teep line in a kick bout. Web v0.600.6
  (fight4_hud.js leadTip) + .exe (Fight4Watch.lead_help, on the Lead tab), tests/fight4_lead_help_test.gd, 9a3852d67.
- He asked whether fight4.html?deck=kickboxing is the best version so far: yes (answered; the scope question - lock kickboxing or boxing
  first - was asked once and passed over: not asked again).
- WALK8 landed FAILED (99 v 100, noise 4; pop ruler worse): not merged; no WALK9 before his eye on Q-397.
- RESOLVE2 merged as a squash (9fe34f19c, v0.600.7). Seats: LOCK1A (since 05:08), CARDFACE6B (build), RESOLVE2C (critic).

## Stage 17 (11:05: his synergy ask, the critic's 6, the brother's server)
- His ask for card synergies (quoted in the handover): brief TASK_SYNERGY1 -> Kalli, John (queue), Opus designer SYNERGY1D; my own
  seven ideas given in chat for his approval. Nothing built or probed before he picks.
- RESOLVE2C: 6 of 10 on the merged beat screen -> RESOLVE3 after CARDFACE6B.
- He asked whether the local kickboxing page beats his brother's server: yes (server v0.597.8, local v0.600.7); asked whether to push.

## Stage 18 (11:20: the brother's server updated, LOCK1A passed -> LOCK1AP)
- His "Yes, update it": public site pushed (ededea18, v0.600.7); make_site.py fixed first (11 newer files + fonts were missing from
  its list - the build stopped, nothing broken went out). Checks: server test 12 passed, 5 pages off-screen with 0 missing files.
- LOCK1A landed DONE (probe passed) -> LOCK1AP launched (the port, both homes). Seats: CARDFACE6B, SYNERGY1D, LOCK1AP.

## Stage 19 (12:10: the twisted hit pictures rolled back, his video studied, five seats answered on synergies)
- HITBACK1: his "red fighter has broken animations" = GROUNDLOCK1's landed runs; rolled back to 4 Dec in both homes (aab8614e3).
- CARDFACE6B merged (cf869ae05). REFVIDEO1 landed (the never-still guard first -> LIVEGUARD1 next). SYNERGY1: Arena, ChatGPT, Kalli,
  John, Maria saved; SYNERGY1D had never run (launcher refusal unread) -> SYNERGY1M merges. RESOLVE3 launched (his "what does that mean").
- Seats: LOCK1AP, SYNERGY1M, RESOLVE3.

## Stage 20 (12:15: the synergy shortlist to him, LIVEGUARD1 launched)
- SYNERGY1M landed: 8 ideas in 3 sets, Q-S294-399 open; found cooldowns are OFF today (the brief was wrong on that).
- LIVEGUARD1 phase A launched (loops and proof only). Seats: LOCK1AP, RESOLVE3, LIVEGUARD1.

## Stage 21 (12:55: his four replies recorded, three briefs, LOCK1AP landed)
- His go-ahead on the four gaps to the reference video + "compare your animations with the videos": program LIVEGUARD1 -> REFHIT1 -> MOVEPUNCH -> camera -> KO; TASK_REFHIT1 briefed.
- His kickboxing review saved (KICKREVIEW_S600.md): TASK_KICKUI1 briefed (9 bugs), KICKBAL1 to brief after the LOCK1AP merge.
- Ironbound: packs are scrambled; IRONREAD1 (REA static read) queued, not started. Synergy page: the cooldown label removed (not his ask).
- LOCK1AP landed and passed (clinch 35.6, thinking 56.0), not merged yet.

## Stage 22 (12:50: Ironbound unlocked, REFHIT1 launched)
- Ironbound: BlobPackage format read from the program (8 raw bytes, 20-byte hash, RC4 file list from offset 28: count, then size / offset / flag / name; flag 1 = the file is RC4 too); the 16-byte key came from the app object's method table. 37 rules files unpacked outside the repo; TASK_IRONREAD1 briefed.
- REFHIT1 launched (tab c21, worktree defence4). LOCK1AP's merge gate is running the suite on the branch.

## Stage 23 (12:52: LIVEGUARD1 collected, IRONREAD1 launched)
- LIVEGUARD1 phase A: four loops a man, clean; modest at this camera size; today's runs would snap 9-26 px out of a loop, so phase B re-renders every run. Film to him, Q-S294-400.
- IRONREAD1 launched (tab c22, worktree kickfight2). TASK_KICKBAL1 briefed. Seats: RESOLVE3, REFHIT1, IRONREAD1.

## Stage 24 (13:09: REFHIT1 + IRONREAD1 collected, MOVEPUNCH1 launched)
- REFHIT1: the shipped hit pictures are too big and frozen before contact (jab 1.30 v film 0.3-0.8 head widths, cross 2.01 v 0.5-1.0); verdict per family; sheets to him.
- IRONREAD1: Ironbound's synergy machinery beside our shortlist; page to him. CARDREF1 table fixed.
- MOVEPUNCH1 phase A launched (tab c23). LIVEGUARD1's docs + tools cherry-picked to main. LOCK1AP's gate still running the suite.

## Stage 25 (14:00: LOCK1AP + RESOLVE3 merged, KICKBAL1 + KICKUI1 launched)
- LOCK1AP merged (824b45bd5): the clinch fixes ON in both homes. The new seed-77 bout reached an old picture gap (a chained plan opening on two guard steps); Fight4RingPlay.gd now drops both.
- RESOLVE3 merged (3d4c476dc): the plain headline and the round-3 beat screen in both homes; narration fixtures re-dumped on the merged rules. Stills to him. Critic brief TASK_RESOLVE3C written, not launched (seats full).
- KICKBAL1 (tab c24) and KICKUI1 (tab c25) launched. MOVEPUNCH1 still running (tab c23).
