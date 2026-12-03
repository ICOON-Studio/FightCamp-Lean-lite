# FIGHTNET2 - the .exe watches an online card fight in its full-art screen (S597)

Kind: build (Godot screen mode). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER EXCHFLOW2 HAS COMMITTED AND FIGHTNET1 HAS LANDED (one worker edits the fight screen at a time - S596 memory).
Owner S597: "...play vs your figther and we can watch it happen in the hud" - the .exe is the best-looking fight (look B
cards, holo fighter, the men's idle life, the exchange flow); the web watch page is the fallback.
Read first: ops/research/WORKER_S566.md, this brief, docs/FIGHTNET1_RESULT.md (the bout log format, URL, polling),
scripts/ui/fight4 (Fight4Ring, Fight4CareerMode), ops/research/GDSCRIPT_TRAPS.md.

## OWNED FILES
scripts/ui/fight4/Fight4Watch.gd (new) + the smallest hooks in the title screen and the fight screen, tests/fight4_watch_test.gd
(new), docs/FIGHTNET2_RESULT.md.

## Do
1. TITLE > WATCH A FIGHT: paste a watch link / bout id (or pick from /api/f4/live). The .exe signs in with a tester code the
   player types once (kept in user://, never in the repo) and polls /api/f4/bout every 2 s with HTTPRequest.
2. Each new beat is replayed through scripts/rules/fight4 from the log (seed + sheets + picks: the GDScript rules match the
   JS 0-diff) and drawn by the normal fight screen, all inputs off, both sheets shown, the narrator if NARRATE1 phase 2 is in.
   A finished bout plays as a replay with pause / next exchange.
3. A log that does not re-run to the server's result -> say so on screen and stop (never draw a different fight).
4. Test: tests/fight4_watch_test.gd plays a saved FIGHTNET1 log (tests/data/) through the watch mode headless ->
   `FIGHT4_WATCH ok beats=<n> same_result=true`. Stills on the hidden desktop (tools/fight4_still.gd) mid-bout.
5. Export (`sh tools/export.sh` from a clean worktree, see reference_s596_clean_build) and check from the pack.

## Prior research
docs/FIGHTNET1_RESULT.md; S596 GODOTFIGHT1-5 (the screen), FIGHT4 rules match tests.

## What would a human do?
Spectator mode from the move list (StarCraft / chess replays): re-simulate deterministically, never stream pictures.

## Prefab check
Godot's HTTPRequest; nothing to add.

## Feedback loops
None: watching writes nothing back.

## Acceptance
FIGHT4_WATCH line; a live bout on the test site (two bot clients) watched in the exported .exe on the hidden desktop, 3 stills.
