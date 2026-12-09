# S611 handover (written 2026-12-09 ~12:00 by S610, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## THE NAME: Puncher's Chance (never "MMA Duel" / "Ring Switches" to him). Internal ids keep mmaduel / MD*.

## STATE: page + .exe v0.609.10, RULES 1.9 LIVE, TEST 2.0 (= 1.9 + knockdowns worth more) on the pick list and the board's
TRY TEST 2.0 button. Online test page published at v0.609.10; Builds/FightCamp.exe exported 11:10 at v0.609.10.
S610 landed (all merged, tested, published): KD20 (TEST 2.0: first knockdown wins 86 -> 93%, 10/10 gates); BANDFIX (his hidden
Cage Cut says ATTACK · PUSH, not GRAPPLE - his "why is it shown that it is grapple attack ?"; re-measured, nothing moved;
docs/BANDFIX_RESULT.md); GAUNTLETBIO (Q-S294-448 "Yes, show them": each Gauntlet opponent's nickname, country and ring intro on
the tale of the tape - style-neutral because his style changes per run; drafted by Strata, edited by Claude).

## THE TOURNAMENT = THE CRITIC ROUND (Q-S294-449 "Yes, run it"; brief ops/research/TASK_REVIEW609.md + its Addendum S610)
Judges: Fable, Dola, Ziva. Players: Gemma, Strata (beginner measures, done: docs/review609/LLMPLAY_RESULT.md - the points budget
and range legality are the top confusions; Gemma has 4 of 8 bouts, run the rest ALONE: its 12 GB model put the PC on RED).
- FABLE: Fable 5.2 console, terminal tab c2 of S610, main checkout, writes docs/review609/fable/ ONLY, no git. Collect: read
  REVIEW609_FABLE.md + its 10/10 page, commit the folder.
- DOLA: Cici app (restarted with the debug port 9333, his yes), a NEW chat with the brief ops/research/TASK_REVIEW609_DOLA.md + 5
  stills; it opened the local page 127.0.0.1:8797 and plays. Collect: `python ops/Tools/cici/cici.py read --out <file>`, look for
  "REVIEW609 DOLA DONE", write docs/review609/REVIEW609_DOLA.md (a curated copy; the read is a raw capture).
- ZIVA: not started. Its editor (`ops/Tools/godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN`, chat 127.0.0.1:7012 in the
  built-in pane) waits for MMAGEAR1D's windowed renders to end (never two windowed Godots). Prompt ready:
  E:/FightCamp/tmp/ziva_review609_prompt.txt (the .exe v0.609.10).
Then: docs/review609/SUMMARY.md (scores side by side, the ranked top-5 fixes, every synergy proposal) -> 7+ = lock the fight
after his play-through -> the fighter scale-up with the synergies (his "when we will start adding more synergies/mechanics":
told him after the lock, earliest Fri 11 Dec). Each judge's improvement goes to the instrument (KD20's: proto/mmaduel/engine/
kd20/measure_k20.sh) before it becomes a TEST set.

## RUNNING (yours - collect)
- MMAGEAR1D - Opus console, terminal tab c1 of S610, worktree E:/FightCamp/wt/kd20 branch mmagear1d (ops/research/
  TASK_MMAGEAR1D.md): the waiting take in the MMA kit. Merge by diff after its checks; open its stills + films; publish + export.
- REVIEW609 Fable (c2), Dola (Cici chat) - above.

## STRATA (his "can you install this", "how can we use strata ?", "can you assign strata tasks ?")
Installed: %LOCALAPPDATA%\Programs\Strata, model Inkling-2-Mini GSQ-RCO IQ3_S in E:\Strata\models (Qwen4 Compact was 34.5 GB in
the app - too big). API http://127.0.0.1:47831/v1 (its Settings port), `ops/Tools/strata_seat.py` (needs reasoning_effort none;
the tool and llmplay send it). Tasks: ops/AgentComms/strata/ (prompt -> out.json + README review). Drafts only, Claude reviews.
Its window is on his SHARP LCD. Memory: reference_strata_install_s610.

## HIS VIDEO (C:/Users/user/Downloads/IMG_4443.MOV, "will this work?")
Answered: partly - steady 60 fps phone is right; reshoot in fitted clothes, barefoot/trainers, side-on 45-90 deg, phone at
waist height and closer (body 3/4 of the frame), landscape, start/stop in stance; the ANIM30C list (bell walk side-on ~3 s,
round start, back on the cage = his plain wall, head kick), 3 takes each. The clip can still test the tool chain.

## OPEN FOR HIM / HIS DESIGNER
Striker mirror no-attack 23% (breath vs decks). PUSH and HIGH_KICK have no specialist answer card (RULECHECK1 G). Designer page
docs/handover/PUNCHERS_CHANCE_DESIGN_UPDATE_S608.html at v0.609.9 + 1.9 numbers; the Claude Doc PfXdLKjcsRZ9ThU7AQ1ymu has an "Update 9 Dec (v0.609.10)" section on top.

## SEATS / PC
Grok bots OUT (gbot 401). Claude weekly limit 92% at 11:40, resets Thu 10 Dec 16:00. E: ~20 GB free (AMBER line). Gemma's model
needs the PC to itself. He plays ArcheAge beside our jobs (fine); NBA 2K26 only after the GPU is freed (renders paused, Strata
model unloaded) - he was told.
