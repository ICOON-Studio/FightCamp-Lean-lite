# LIVEGUARD3 - why the waiting men still look like robots: an AUDIT against real film first, then ONE fix (S602)

Kind: animation audit + one proof on film (nothing installed in the game).
Model: claude-opus-5-5.
Discipline: boxing animation - the 2D picture pipeline rendered from our 3D rig (Godot, scripts/fight3d/v2, tools/liveguard*).
Worktree: E:/FightCamp/wt/walk2b, a NEW branch `liveguard3` off origin/main (`git fetch --no-write-fetch-head origin main`,
`git switch -c liveguard3 origin/main`). Seed the Godot cache first (`ops\Tools\seed_godot_cache.ps1 -Worktree E:/FightCamp/wt/walk2b`).

## Why (his words, verbatim)
- Q-S294-400 on LIVEGUARD1's film: "try to make the them do more random things with their hands instead of having them on the
  guard all the time this make them look like robots , they need move of the hands sto balnce themself etc".
- Q-S294-407 on LIVEGUARD2's film (hand events, glove off 23-24%; real film 42%), asked "Enough to re-render every punch?":
  **"Still robots"**.
- Two rounds red on his eye -> the rule (memory feedback_audit_before_more_fix_rounds): AUDIT BEFORE A THIRD FIX ROUND.
  LIVEGUARD2 fixed the hands only. Nobody has measured whether the HANDS are still what reads as a robot.

## Prior research (read before anything)
- docs/LIVEGUARD1_RESULT.md, docs/LIVEGUARD2_RESULT.md (root cause 1: GuardHold.gd held both wrists; the glove reader; the film numbers:
  glove off 42%, an event every 2.3 s, kinds paw 44 / drop 16 / balance 3).
- docs/REFHIT1_RESULT.md + tools/refhit_*.py (the real reference fights and how they were measured; METHOD: every animation task is
  measured against real film).
- Memory: feedback_blind_same_tool_films_s600 (rounds compared only on films from ONE tool, scored blind), feedback_motion_not_from_stills_s600
  (film anything that moves and go through the frames before he sees it), feedback_anim_from_research_clips_s537.
- METHOD (S596, THINKLIFE3): the waiting fighters are fixed in the TAKES, not the schedule - no new beat / timer / offset layer.
- `python ops/Tools/prior_research.py guard idle breathing bounce robot` - say which study's verdict you follow.

## What would a human do?
An animator shown "still robots" twice puts our film and a real fight side by side at the same size and speed, and lists every
difference in the WHOLE body, not only the part fixed last time: head, shoulders, chest breathing, hips, knees, weight shifts,
rhythm (is anything periodic and identical?), the two men moving in sync, the camera. Then fixes the biggest one.

## Prefab check
Before authoring anything new, check what we own (tools/liveguard_loops.gd probe=1 lists 25 idle / fidget takes; the bought Animo takes
named in ops/research/NATURAL_SCOPE_S596.md) and name any free boxing idle mocap (Mixamo, CMU, Bandai-Namco research set) with its licence.
Our men are MetaHuman only (never MPFB).

## The task
1. AUDIT (no render before this is written): our LIVEGUARD2 film (ops/previews/s601_liveguard2/liveguard2_film.mp4, or re-film with
   tools/walk7_film.gd-style fixed side camera) beside 20+ s of two real men waiting at range from REFHIT1's sources. Same size, same
   speed, frames every 1/6 s into one sheet. Measure, per man, on BOTH films with the same reader: head travel (cm, per 10 s), shoulder
   line roll (deg), torso / breathing (chest rise), hip and knee bounce (cm, period and how regular: the spread of the period), weight
   shift foot to foot, how often both men move in step (sync %), how often the same movement repeats identically.
   Write a table: real v ours, the gap on each. The robot cause is the biggest gap(s), named with numbers.
2. TWO BLIND CRITICS on the two sheets (not told which is ours): "which looks alive, and what makes the other look mechanical - list
   every body part". Fresh Claude subagents are fine (no paid seat needed).
3. ONE FIX for the biggest gap, in the TAKES (Cascadeur or a re-cut take), never a layer. If the audit says the hands are no longer the
   main gap, fix what it names instead and say so.
4. FILM it with the same tool as the before film, side by side (before | after | real), and go through the frames yourself. A blind critic
   scores before v after on the same tool. Send nothing to him from the worker.

## Contract
OWNS: tools/liveguard3_*.gd, tools/liveguard3_*.py, docs/LIVEGUARD3_RESULT.md, docs/liveguard3/** (sheets as .jpg, under 15 MB total),
ops/Tools/cascadeur/liveguard3/** ; any new take under assets/anim/liveguard3/** (not wired into the game).
RED_TEST: the audit table's reader run on LIVEGUARD2's film must show at least one body measure outside the real film's range (that is
the red); the same reader on the real film reads inside it (the control arm). Print `LG3_AUDIT RED <measure> ours <x> real <lo-hi>`.
REGRESSION: tools/liveguard_join.py (joins <= 15 px), tools/ground_lock.py --dry (boots <= 12 mm), glove-off % not below LIVEGUARD2's 23%.
VISUAL: before | after | real film on one fixed side camera, frames gone through by the worker; his eye closes it (Claude sends it).

## Rules
- Nothing opens on his monitors: Godot windowed only on the hidden desktop (`python tools/hidden_desktop.py run ...`), images with the
  file tool only. Godot jobs through ops/Tools/godot_slot.py; watchdog before each heavy job; RED = stop and wait.
- No script over 500 lines. Commit by pathspec on `liveguard3`, push it; never merge to main.
- Parse check before any Godot test (rc=124 = hang).

## End
RESULT lines (`RESULT: <command> -> <exact line>`), the audit table, the critics' words, and the last line `LIVEGUARD3 DONE` or
`LIVEGUARD3 FAILED: <reason>`.
