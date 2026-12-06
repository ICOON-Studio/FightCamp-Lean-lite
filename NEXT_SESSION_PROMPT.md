# S604 handover (written 2026-12-06 ~16:45 by S603, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page. Digest: ops/research/S603_DIGEST.md.

## WHERE S603 ENDED (say this first)
- THE OVERHAND IS IN THE GAME (both homes, men): lifted from real HD film with Cartwheel (his trial; John's side-view clips,
  ops/research/OVERHANDSRC1_JOHN_JOHN.md), his pick the World Class Boxing lift (batch 01M95RKQBR2WEJXP7JAG88EAKD, Q-419), his
  "Ok put it" (Q-420). 20 runs rendered (E:/FightCamp/wt_tmp/OVERHAND6), ground-locked, sheets opened, installed (d072877e1),
  fight4_overhand_runs_test PASS. overhand_read.py (OVERHAND2's written rule) reads FAIL 20/20 - the old yardstick, his eye decided.
  NOT DONE: the women keep the old take; his mark 2 (the hit man covers with ONE glove on an overhand) is a reaction change;
  the .exe was NOT rebuilt (his "dont rebuild exe") - the page has the new overhand, the .exe gets it at the next export.
- Versions everywhere (v0.603.2): a tag on every page, a badge in the .exe (BuildBadge, written by tools/export.sh), the board's
  Play box names the .exe / this PC's page / the online copy (v0.600.7, behind). Old builds deleted, old try-out jumps hidden.
- The .exe title is PUNCHER'S CHANCE, the card fight first, the old gym career shelved (dimmed). He wants the career redesigned as
  a roguelike deckbuilder run (Q-417 yes + "train cards, check new star manager system, unique builds, compete with other player
  builds"); Q-416: "i want to see proper design for each mechanism first". John's research SQ382 queued (RUNDESIGN1).
- The ? strip TO PLAY: proto/twohands/fight4_q.html (board button; tools/qstrip/make_q.py rebuilds it from fight4.html).
- The cup plays live: cup.mjs serve=8799 (board "Cup LIVE"). Round 2 on CUR: fun 6.0 / mech 5.3 / depth 5.7 / clarity 6.0 ->
  TASK_LOCK2 (sticky lead, blind answerer, crit stack, tired defence, judges, roll logged as slip).
- Merged: GROUNDFIX6 (109 of 203 positions), RING2D2 (by diff; result moved to docs/), LIVEGUARD5 (takes + tools; his "Yes, put it
  in" -> LIVEGUARD6 installs). ACTORCORE1: 17 motions measured (Footwork Move 02 the waiting base). SYNERGY2A: effects lack a
  paying answer (stances pass) -> SYNERGY2B. Tests fixed: replay3d (stale bout), palette guard.

## RUNS (six agents at once on his word - check each at the source; live_runs.json has them)
| Run | Where | Collect |
|---|---|---|
| READSTRIP2 | tab c2 (S603's terminal), wt/readstrip2 | the ? strip balance probe; merge result + port list |
| LOCK2 | tab c3, wt/lock2 | fight lock round 2; the port of passing switches to both homes |
| RINGCLICK1 | tab c4, wt/ringclick1 | the click page; THEN put the ? strip into its his-turn panel (his "together") |
| SYNERGY2B | tab c5, wt/synergy2b (from synergy2a) | an answer for each effect; bar: answering beats ignoring by 5 |
| LIVEGUARD6 | tab c6, wt/walk2b | waiting men round 4 (hop, side steps, feint in/out) + install round 3 in both homes; film to him |
| GROUNDFIX7 | Ziva, wt/ZIVA_LEAN, chat 127.0.0.1:7012 | head/face lever, last 94 positions, the moves' own keys |
| PROGRESS7 | LANDED (branch progress7, d5b5dc860) | FAILED, but not the upgrades: docs/PROGRESS7_RESULT.md. Merge the result doc; hand the finding to LOCK2 |
PC: RED (CPU 100%) at the end with six agents - start nothing new until one lands. E: ~22 GB free (AMBER at 20): retire
landed worktrees (ops/Tools/worktree_retire.py).

## WAITING ON HIM
- Nothing open on the board from S603 except what lands. His asks to act on next (below).

## NEXT (in order)
0. PROGRESS7 FINDING FOR LOCK2: with NO upgrade, one fixed plan (body jab, body hook, rear hook, step in + the ZONE answer every
   lead) wins 72% (level 1) / 76.5% (level 2), n=480; bar 60%. The zone answer is the lever (same lead, no answer 14.6%). Engine +3
   and Sharp hands add only +3, under their own edges (they pass). Give LOCK2 this (its grid search must find it) before it closes.
1. Collect the runs as they land (merge bars in each brief). RINGCLICK1 first playable -> the ? strip in it -> tell him.
2. HIS ASK, BRIEFED: ops/research/TASK_PRACTICE1.md - the practice room with DIRECT CONTROL like an action game (his "would
   it be possible to have direct control like in action games" -> "Yes, brief it") + the animation tools (any take, loop, slow
   motion, frame by frame, a reacting dummy, a follow camera). A side room (FREE PLAY grows); the card fight stays the fight.
   Launch it on the first free PC slot (Godot: windowed renders on the hidden desktop, one at a time).
3. HIS VIDEO (https://www.youtube.com/watch?v=VQX7zeW2gVU, Mickmumpitz "Free & Local #1") - "check the repos, there usefull
   things". The list (description): ZONOS3-Mini (TTS voice clone, Apache/MIT - narrator voices), TRELLIS Studio (photo -> 3D, MIT),
   RGBMocap + 4DAnyone (video -> mocap; SMPL / GVHMR non-commercial: reference only), MiniMax-H3-Image (image + edit; license limits
   EU/UK/US), PAN 2, Paint a Plate, SplatKit World, Panorama Stickers. Read each repo's README + license; a short page
   ops/research/FREELOCAL1.md with what fits us (narrator voice, card art, mocap reference) and the license line.
4. Q-416/417: per-mechanism design pages (move -> card, upgrades, belts, schools) and the roguelike run (training cards like New
   Star Manager, unique builds, async PvP of builds) after John's SQ382 lands; critics on DEPTH 7+; then mock-ups.
5. Overhand follow-ups: the women's runs from the same lift; his mark 2 (one-glove cover on the hit man); export when he asks.
6. Cartwheel: trial ends ~13 Dec (~85 credits left). Put its price + the HD-lift result on the board before then (his call).

## METHOD (quote in the first message)
- OVERHAND / MOTION: lift from real HD side-view video (Cartwheel), never key by hand; compare film | ours; his eye closes it.
- GROUND: measure the data, not the drawn pair (GROUNDFIX3/4).
- THE REAL-TIME FIGHT (the mix) stays PARKED; the card fight is the game's fight.
- LOCK the boxing fight first (the cup -> fix -> replay, stop at 7.5-8 or after three rounds), then the scale-up, the 2-hour .exe,
  strangers. The roguelike redesign is DESIGN only until he approves it.

## Traps (S603)
- Cartwheel: one clip a batch on the trial; download = read the batch page's "Download all" href (signed S3, 15 min) and curl it;
  the page shifts ~33 px after an upload (re-read positions). Credits ~3-15 a clip (2 actors, Detailed).
- gbot.py thread output is cut at ~4000 characters.
- A `sed -i` with quotes hung once in the background; prefer python edits. JS strings: never a raw apostrophe in version.js.
- ffmpeg drawtext needs fontfile='C\:/Windows/Fonts/arial.ttf'.
- tools/cartwheel_read.gd composes poses by hand (headless skeletons do not refresh).
