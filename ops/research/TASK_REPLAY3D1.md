# TASK_REPLAY3D1 - replay a card fight in our 3D ring (owner S597)

Owner S597, while asking for the public link his brother plays: "also and option to replay fight in our 3d engine would
be nice". Discipline: boxing. Model: Opus 5.5 console worker (PC: needs windowed renders on the hidden desktop).

## What the player gets
1. At the end of a card fight (browser page fight4.html AND the .exe's Fight4 screen) a button **Replay in 3D**.
2. The browser page saves the bout as a small file (`<names>_<date>.fcbout.json`: seed, both fighters, every beat's
   cards, answers, results, damage). The .exe opens it from TITLE > REPLAY A FIGHT (or the end panel directly) and plays
   it in the 3D ring (scripts/fight3d), beat by beat, broadcast camera, the big shot in close-up, knockdowns through
   KnockdownReplay. In the .exe the button needs no file (the bout is in memory).
3. Rounds as fought; the 3D view NEVER decides (CLAUDE.md week 5 line): it shows the settled beats.

## Where it plugs in
- The beat log: proto/twohands/fight4.html already keeps each beat for its replay / strip; scripts/ui/fight4 the same in
  GDScript (Fight4Ring.gd, Fight4CareerMode.gd mention replay). One shared JSON shape for both homes.
- The 3D side: scripts/fight3d/FightView.gd (+ MovePlayer.gd, BeatFire.gd, KnockdownReplay.gd). Map each fight4 card
  (Jab, Cross, hooks, body shots, Step in/back, Guard, Feint, slips) to the clip FightView already plays.
- METHOD lines that hold: fight animation goes through FIGHTPLAYER2 - no new correction layer in scripts/fight3d; this
  task only FEEDS the existing player a beat list. Missing clips are listed, not patched.

## Not in scope
A 3D replay inside the browser (a Godot web export) - separate call; the brother needs the .exe for 3D.

## Prior research
`python ops/Tools/prior_research.py replay 3d fight4`: J51_FIGHT_CAMERA_CRAFT (replay cameras), LUDO_ROUND16_S193 s5.

## What would a human do?
Fighting games save a replay as the input list + seed and re-run the engine; we save the settled beats (simpler, exact).

## Prefab check
None needed: our own data and our own player.

## Feedback loops
None: a replay reads a finished bout and writes nothing back.

## Acceptance
- tests/fight4_replay3d_test.gd: a saved bout (JS dump from fight4_dump.mjs) loads and yields the same beat list as the
  GDScript bout -> `REPLAY3D ok beats=<n> diff=0`.
- Stills on the hidden desktop through still_framing save_if_framed: one landed jab, one block, one knockdown.
- The owner's OK on a played replay.

## S597 launch note (main session) - two phases, one worker per fight screen
PHASE 1 (now): the shared bout JSON shape, the loader (a JS fight4_dump.mjs bout file AND an online bout log as
tests/data/fightnet1_bout.json - FIGHTNET2's Fight4Watch already re-runs those through scripts/rules/fight4), TITLE > REPLAY A
FIGHT in the .exe (the title screen, not the fight screen), the 3D playback through FightView, tests/fight4_replay3d_test.gd,
the stills. A "Save this bout" download on the web page and the "Replay in 3D" buttons on BOTH end panels are PHASE 2: the fight
screens belong to CARDFACE3 -> HUDC3 (.exe) and NARRATE4 (web) now; do not edit fight4.html, fight4_hud.js, fx.js,
narrate4.js or scripts/ui/fight4 layout files. Write the exact hook each end panel needs in docs/REPLAY3D1_RESULT.md and stop
there with REPLAY3D1 PHASE1 DONE.
OWNED FILES (phase 1): scripts/fight4replay/ (new), the title screen's menu entry, tests/fight4_replay3d_test.gd,
proto/twohands/tools/fight4_dump.mjs (if a bout-file mode is missing), docs/REPLAY3D1_RESULT.md, ops/previews/s597_replay3d1/.
Godot only through `python ops/Tools/godot_slot.py run --who replay3d1 -- <cmd>` (never with timeout); stills on the hidden
desktop through still_framing save_if_framed. SHARPMEN1 (tab c17) renders on the GPU too: one windowed render at a time.
