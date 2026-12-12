# S617 handover (written 2026-12-12 ~06:40 by S616, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digests: ops/research/S616_DIGEST.md, S615_DIGEST.md.

## METHOD lines (quote them in the first message)
- GO 3D (Q-S294-456): the .exe's fight is our 3D scene playing what the rules decided; no new 2D fight art; the web page is a rules
  bench. Never build a view on a faulty source - fix the source; no new correction layer in scripts/fight3d (FIGHTPLAYER2).
- Standing to the ground: no new card or number outside ops/research/WRESTLE_SCOPE_S615.md.
- Builds: no round before NWMAP1 (his character sheet) is measured. The run: no map screen before RUNPROBE2's bars pass and two
  critics give depth 7. The clinch: cards only (Q-465), OFF on main.
- Arts' decks start NOW (his "its ok to change the order", ledger D-S616-ARTS); his "what if the different kind of fighter is defined
  by perks and traits" is arm 2, measured beside the full decks.
- A stalled worker: run its queue in the main session's own lanes at once (his "do it here do not count on worker").
- THE NAME: Puncher's Chance (never "MMA Duel" to him; internal ids keep mmaduel / MD*).

## NOTHING IS RUNNING ON THE PC. Windows Update restarted it on 12 Dec at 05:29 (planned restart, not a crash): all console workers,
terminal tabs, Ziva's hidden editor (7012 down) and the laptop link are gone. No old session has to stay open.

## DO FIRST
1. FLOATFIX1 - THE MEN STILL FLOAT ON THE GROUND (his C611 on docs/s616_fall/takedown_lands.png, ops/Feedback/2026-12-11-02: "they still
   float i can see their shadow"). He is right. 5820a7938 fixed only the fall's TIMING. The height is wrong: the shadow is detached from
   both men in the open guard, and also in FENCE2's docs/fence2/ground_after_side_control.png. S616 called both stills good without
   looking at the shadow. TRAP: tools/s616_float_probe.gd's `low` and `spine` columns are INVALID - they read the standing skeleton
   under the drawn pose (spine ~1.0 m while the head is at 0.25). Measure the DRAWN mesh / bones after the modifiers (skeleton_updated,
   memory reference_feetfix1_traps_s610) against the canvas, per ground position, red first; then fix the height at its source
   (PC3DGround._at sets the mat to the boxer node's y; scripts/grapple GrapplePlayer / GrapplePose scale and body thickness). Check
   every position and the stand-up. Close it on a game-camera still where the shadow TOUCHES the body, then his eye. Answer C611.
2. MENUFILM2 - DONE by its worker, NOT merged: branch menufilm2 (955f3a055, pushed), docs/MENUFILM2_RESULT.md: a 24 s reel, 11 landed
   shots, two slow-motion KOs (his C607). S616 opened only sheet_contacts.jpg. Open the KO sheets and both menu captures, merge (expect a
   version.mjs / PCText.gd conflict: main is at 0.609.32, regenerate PCText), check_web + mmaduel_screen_test, publish, his eye.
3. FENCEFIX1 - md_fence2_test has 2 FAILs on main: 54 of 99,078 frames with a foot up to 0.20 m through the wire (pro_back_dodge played
   by the man on the fence), and 221 of 222 shells on time. Fix in the take pick: no backward-travel defence while pinned. No clamp.
4. Export a new .exe after 1-3. Builds/ holds v0.609.32 (11 Dec 20:00): the rebuilt practice room + the grip rule on TEST. It does NOT
   hold FENCE2 (merged 20:50) or MENUFILM2. FENCE2 has no changelog line yet. His hands on PRACTICE are the gate for PRACTICE2.
   The online page is 0.609.31; publish with the MENUFILM2 merge.
5. NIGHTLY: the 12 Dec run was cut by the restart after 510 tests, before any PASS / FAIL line; nothing to recover. latest.txt is
   still 11 Dec (its one red, ARMSTRAIGHT, is fixed on main). Re-run the full suite once by the scheduled task, not in the session.

## HIS ANSWERS TO ACT ON
- Q-S294-468, the One-Two card (Jab + Cross back to hand): "Redesign it" -> ONETWO2. Why it failed: critics depth 4 and 3; played in 13%
  of bouts, returns a card 0.10 times a bout. Lists to 10/10: ops/research/RULEIDEAS1_CRITIC_A.md / _B.md. Brief with ## Feedback loops;
  measure with ruleideas1/run_ri.mjs (arm B), then two critics (depth 7).
- Q-S294-469, the guard-pull grip rule: "yes put the grip rule on TEST" -> DONE in both homes (1f8ac8a67). On its 3D side a failed pull
  has no stumble take (a listed gap, caption only).

## MEASURED, NEXT STEP OWED
- ARTDECKS1 (Muay Thai Clincher, Judo Thrower, Karate Point Striker, Combat Sambo Fighter; docs/ARTDECKS1_RESULT.md,
  docs/artdecks1/full_instrument_r2m.md). Full decks: gates 9/10, worst fixed plan 43%, Read premium 12.3; FAILS 8 pairings over 65
  (Boxer v Sambo 80, Karate v Thai 76), BJJ 43.1, Thai 44.1, Judo 57.1, Boxer 55.7. Both re-size rounds are spent. Owed: the traits arm's
  full instrument (the laptop's next job), then two critics on both arms, then his board: full decks or traits.
- CLINCHTOOL1B: reading pays in the cards-only clinch (worth 0.683, 1,600 bouts an arm). Owed: one balance round (BJJ v Wrestler 63,
  finishes 61), then two critics.
- GUARDCOST1 closed: a paid Guard evens LIVE 1.9 but pushes TEST 2.1's finishes to 62 (bar 60). The free Guard stays; he was told.
- RULEIDEAS1 closed and merged (e27bbcb34, all keys OFF): kept counters, the corner at the bell and Seen it failed.

## SEATS
- ARENA (daily limit resets 10:46 on 12 Dec; its pane is closed - open the chats in the built-in browser): NWMAP1 chat
  01a2649f-830b-7ec2-ae0f-86627fa6d6cd, branch arena/7fa6d6cd..., last push 11 Dec 12:23 UTC, only step 1 done; RUNPROBE2 chat
  01a2651e-2d7b-7d5e-9089-e035a66a4262, branch arena/a66a4262..., last push 18:25 UTC. No PR from either. Collect by diff, re-run the
  checks here. Then send PROPCARDS1 (his seven card ideas; it waited on RULEIDEAS1).
- THE LAPTOP "Impact" (memory reference_laptop_impact_s616): offline now. He opens its Claude session ("Test") with Remote Control on, and
  this session needs Remote Control on too. It asks HIM for every approval; keep it plugged in. Tables for eight fighters need
  MMA_FIGHTERS=fighter_muay_thai,fighter_judo,fighter_karate,fighter_sambo.
- ZIVA: to use it, start the hidden editor again (ops\Tools\godot_hidden.ps1 -e --path E:/FightCamp/wt/armstraight1). PRACTICE2 is merged.
- ANTIGRAVITY works headless (memory reference_agy_headless_s611): designs and critics. Grok bots OUT. Weekly limit resets 17 Dec.
- Animation item for the first message: FLOATFIX1, then FENCEFIX1.

## CI IS STILL BROKEN (CIFIX1 open)
S616 left the 2D fight art out of CI's import (43000f218). That step works, but the import still times out at 14 minutes (run 48851662650
ended at 69%, on the metahuman textures) and every script push since has FAILED. Each run saves a partial cache; check whether the next
one gets further. If not: the PC's self-hosted runner (pc.yml) or cache .godot whole. Do not call it fixed until a script push is green.

## SMALL THINGS
- PC: C: had 12.5 GB free, E: ~99 GB. Six terminal tabs a session is the cap. A board note is at most 4 lines, with a full path.
- The practice room: on the side-on camera the men are small and the contact does not read in the stills; behind the shoulder his own
  man can fill the left of the picture.
