# TASK MMAPORT4 - the game catches up with the page: front end, art, sound, holo look, the show, the options fix, the Gauntlet (S607)

Status: DONE (S608, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: port (Godot UI + effects + one rules module + tests + stills). Model: Opus 5.5, high.
Discipline: Godot UI / motion, deterministic port. Seat: console worker (PC).
Read first, whole: `ops/research/WORKER_S566.md`, `ops/research/GDSCRIPT_TRAPS.md`, `docs/MMAPORT3_RESULT.md` (the screen you extend:
scenes/mmaduel/PunchersChance.tscn + scripts/ui/mmaduel/PC*.gd), then what the page gained after v0.607.1: `docs/MMAART1_RESULT.md`
(v0.607.3), `docs/MMAART2_RESULT.md` (v0.607.5), proto/mmaduel/web/menu.mjs + menubg.mjs + menu.css (the front end, v0.607.2 era),
stage_mat.mjs (the ground from above, v0.607.2), options.mjs planOptions (the v0.607.4 fix), version.mjs.

Work in a NEW worktree `E:/FightCamp/wt/mmaport4`, branch `mmaport4`, cut from origin/main (MMAPORT3 merged). Seed it first
(`ops\Tools\seed_godot_cache.ps1 -Worktree E:\FightCamp\wt\mmaport4`). Godot through `python E:/FightCamp/Lean/ops/Tools/godot_slot.py run
--who MMAPORT4 -- <godot> --headless --audio-driver Dummy --path . --quit-after 3000 --script res://tests/<t>.gd` (MMAPORT3: a test without
--quit-after hung 15 minutes). Windowed only on the hidden desktop. Watchdog before each batch. E: is AMBER (16 GB free): no extra copies of
art - load it from where it is (res:// paths of the existing assets) or import once.

## Why (the owner, S607)
"Can you port the html to our existing hud ?" (MMAPORT3 did, at page v0.607.1). Since then he asked for, and the page got: "build a proper
intro/landing/menu ... use special effects, motion, animate background, fading, blur, menu transition effect" ("good job ... the intro"),
"the edit hud should be an option in the settings", "will you add normal assets we have", "adjust previous hud but use the holo and make it
look as good as possible", "the fight will need allot more grpahics", and a bug fix ("why i have option to standup from standing position
?"). His target: "focus on building a AAA ufc6-like quality fight" - the game, not the page. Owner rule: "do not use ludo for art, i want
you to make your own" - every new picture is ours (code-drawn, our renders, our paintings).

## Do (each item = the page's behaviour, in the game, on MDRules; the page is the spec, its words generated, never retyped)
1. FRONT END: the intro (ropes from both corners, the title punched in, the living face-off background with the two fighters'
   paintings, haze, dust, grain, vignette; Godot shaders / GPUParticles2D / Tween), the main menu (FIGHT, THE GAUNTLET, HOW TO PLAY,
   SETTINGS, WHAT'S NEW, CAREER locked), SETTINGS (hints, rules LIVE / TEST, intro, EDIT LAYOUT -> a practice bout in edit mode and back,
   reset layout, motion full / reduced, sound on / off + volume; user://pc_settings.json), WHAT'S NEW (version.mjs CHANGES), Esc PAUSE over
   the blurred fight (resume, settings, how to play, quit to menu), the blue / red corner wipe between screens. The title screen's
   PUNCHER'S CHANCE item opens this front end. EDIT HUD and HOW TO PLAY leave the fight screen's corner (settings / pause / E key).
2. THE OPTIONS FIX (v0.607.4): PCOptions offers a later strip card only if a projection where the fight goes on can play it (port
   options.mjs planOptions' new line); a screen-test check that a near-KO state offers no ground card while standing.
3. THE ART: the stage shows OUR rendered fighters the way the page does (MMAART1: the img/anim two-man runs and img/layers one-man runs,
   clips per card via clips.mjs, answers, knockouts, get-ups; the ring picture; the ground from above with the camera tilt, stage_mat.mjs);
   card paintings (cards_b) on every card face with the small holo; the look C plates with OUR holo lit by damage (f4_holo rules; the
   .exe already has Fight4Holo / holo_part.gdshader - reuse them); the sounds (sound.mjs table, the existing assets/audio files).
4. THE SHOW (MMAART2): tale of the tape, ROUND n slam + bell, round cards with the three judges, hit impacts by size + sweat + impact
   frame + shake + crit number, the knockdown slow-motion push-in, cards flying / ? flips / ink stamps, the 13 status icons, the arena
   (truss, banner, crowd, camera flashes), the four finishes. Use our SVGs from proto/mmaduel/web/img/ (import them) - no new art needed.
5. THE GAUNTLET: port proto/mmaduel/engine/run/run.mjs + run_rules.json as an MDRun GDScript module with a fixture test (JS v GDScript,
   the DECKPICK1 check_run cases), then its screens (gauntlet.mjs: the ladder, pick 1 of 3, the cut, purses).
6. The version tag shows the page version the screen matches.

## Tests
mmaduel_screen_test grows the new checks (front end flows, the options fix, the show fires on its events, a finish per method, settings
persist); `tests/mmaduel_run_match_test.gd` (the Gauntlet module v the JS, 0 failures); mmaduel_data_sync_test covers every copied data
file; regression: mmaduel_rules_match, mmaduel_bots_match, mmaduel_rules_test, fight4_rules_match, file_limits (each file < 500 lines),
credits_test, freeplay_test; `node proto/mmaduel/web/check_web.mjs` unchanged.

## Stills and films (VISUAL gate)
On the hidden desktop at 1920x1080, each beside the page at the same moment: intro, menu, settings, pause, a punch landing (rendered men),
the ground tilt, the tale of the tape, a round card, a crit, a knockdown, each finish, the gauntlet pick. Films of the intro and one
exchange (the men must not slide; nothing on or near them). docs/mmaport4/.

## Feedback loops
None in the rules. The data sync test keeps every copied file equal to its proto source.

## Not allowed
No change to proto/ (the page and engine are the spec), to scripts/rules/fight4/, to the Fight4 screen. No new rule. No Ludo / generator art.
No glow. Never `git add -A`. Ask nothing: decide, write it in the result.

## Contract
- OWNS: scripts/ui/mmaduel/, scenes/mmaduel/, scripts/rules/mmaduel/ (MDRun + the options fix), assets/data/mmaduel_*, assets/ui/mmaduel/
  (imported page art), tests/mmaduel_screen_test.gd, tests/mmaduel_run_match_test.gd, tests/mmaduel_data_sync_test.gd, tests/fixtures/mmaduel/,
  scripts/ui/TitleScreen.gd (the one item line), tools/run_tests.sh (the TESTS line only), docs/MMAPORT4_RESULT.md, docs/mmaport4/
- RED_TEST: tests/mmaduel_run_match_test.gd (does not exist on main)
- REGRESSION: as listed under Tests
- VISUAL: docs/mmaport4/ godot beside web, opened by the worker, then Claude; his play closes it

## Result
`docs/MMAPORT4_RESULT.md`: per item what the game does, what it reused, the differences from the page and why, test lines. RESULT lines
for every test above. Commit by explicit paths on `mmaport4`, push, last line `MMAPORT4 DONE`.

## Prior research
MMAPORT1-3, MMAWEB1, MMAART1, MMAART2, HOLOFIX1 (our holo), HUDC1-6 (look C), GODOTFIGHT1A/B, the S607 front end.

## What would a human do?
Bring the game up to the page he has been playing, piece by piece, so the .exe is the best version and the page goes back to being a test bench.

## Prefab check
Godot built-ins (shaders, GPUParticles2D, Tween, AudioStreamPlayer); our assets only.

## Addendum (S607, before launch)
First: in the worktree run `git merge origin/main` (981efd116: the title now leads with PUNCHER'S CHANCE and shelves the old card fight; the owner: "we stick to the latest design"). Keep that order. The game must end this task matching the page's LATEST version (version.mjs top entry when you finish: re-read proto/mmaduel/web on origin/main before your last stills).

## Addendum 2 (S607, after the first run stopped at 1:42 on memory / disk)
The first run (tab c6) saved two commits on branch mmaport4 (not pushed): 20df48227 (MDRun + its test: 5271 checks, 0 failures)
and 75a6a18f3 (WIP: options fix, front end, stage art, ground view, arena, show, gauntlet screens - never parse-checked). Continue
from them. DECISION (Claude): do NOT import the 2D rendered fighter frames (img/anim / img/layers, ~5,500 files) into the game -
that import ran the PC out of memory and disk, would add hundreds of MB to the .pck, and the game's stage is going 3D (UFC 6 target,
ANIMLIB1). Remove those half-imported files from the branch. The game keeps PCStage's drawn men + the mat from above; everything
else in item 3 stays (card paintings - 66 small files -, the holo look, the sounds). Import only small assets. Run Godot jobs one at
a time with --quit-after; stop and report if the watchdog reads RED.
