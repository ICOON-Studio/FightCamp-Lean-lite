# MMAPORT4 result - the game catches up with the page (v0.607.5)

Branch `mmaport4` (worktree E:/FightCamp/wt/mmaport4). Restart (S608) from 20df48227 (MDRun) and 75a6a18f3 (WIP); origin/main merged
twice (981efd116 first, then the S608 ops/ANSWER2 commits - the ANSWER2 engine hooks are off unless `rules.answersPerTurn > 1`, so
the game's rules are unchanged). The game matches the page's latest version, **0.607.5** (version.mjs top entry on main at the end).

## Addendum 2 - the frames
Nothing of the page's img/anim / img/layers was imported: no such file is on the branch (the WIP commit holds 106 small files,
1.1 MB: arena pictures, 32 card paintings, the show's SVGs, 13 status icons, 4 shaders). The rendered men on the stage are the
**game's own** rendered boxers that the .exe already ships (assets/fight4/men, played by Fight4Ring / Fight4Set): no new file, no
extra .pck size, no re-import (the worktree's import cache is the seeded one). Decision: keep them (they are what the page shows,
and they cost nothing) instead of PCStage's drawn men. When the stage goes 3D (ANIMLIB1) PCArt is the one file to replace.
Gaps the game's frames do not cover: **teep and low kick** play no clip (PCArt.fam_of returns "" when no run exists - the men keep
their guard loop, the show still fires); no one-man knockdown run exists, so a knockdown holds the last frame of the attacker's
two-man cross KO run (seen down in 10_knockdown). The ~11,000 `.import` files Godot rewrote in the worktree (line endings only)
are not committed.

## Per item
1. **Front end** (PCFront, PCFrontBg, PCFrontParts, PCMenuItem, PCPause): intro (ropes, punched-in title, face-off paintings, haze,
   grain), main menu (FIGHT / THE GAUNTLET / HOW TO PLAY / SETTINGS / WHAT'S NEW / CAREER locked), SETTINGS (hints, rules, intro,
   EDIT LAYOUT -> practice bout in the editor, reset, motion, sound + volume; user://pc_settings.json), WHAT'S NEW (version.mjs
   CHANGES, generated into PCText), Esc PAUSE, the corner wipe. The title screen's PUNCHER'S CHANCE item opens it.
2. **Options fix** (PCOptions, v0.607.4): a later strip card is offered only if a projection where the fight goes on can play it;
   screen test "a near-KO strip offers no ground card while standing".
3. **Art**: the rendered men + ring picture (PCArt), the mat from above with the tilt (PCMat), card paintings on card faces, the
   holo plates (PCHolo + pc_holo.gdshader), the sounds (sound.mjs table onto the existing assets/audio files).
4. **The show** (PCShow, PCHitFx, PCPlay, PCArena): tale of the tape, ROUND slam + bell, round card with the three judges, impacts
   by size + sweat + shake + CRIT number, knockdown push-in, flying cards / ? flips / ink stamps, 13 status icons, arena (truss,
   banner, crowd, flashes), the four finishes.
5. **The Gauntlet**: MDRun (run.mjs line for line) + PCGauntlet (ladder, pick 1 of 3, cut, purses, deck NEW).
6. Version tag v0.607.5 (bottom right, menus and fight).

## Fixed in this restart (the WIP had never been parse-checked)
- Parse: untyped `:=` on create_tween() (PCHitFx, PCShow, PCBoard, PCFrontParts), a tween named like its parameter (PCFrontParts:
  `var f := f.create_tween()`), PCBase calling relayout()/render() it did not declare (stubs added, PunchersChance overrides).
- PCLog: a deferred scroll on a freed log errored hundreds of times a bout (argument untyped).
- **Text that never drew** (PCKit.rt): an alignment tag wrapped twice ([center][center]) pushed the line one line down and the box
  clipped it away - the judges' scores (round card, decision), the intro title's white layer (only red showed), the Gauntlet
  ladder's +HEALTH / +BREATH. Fixed once in PCKit.rt (no double tag; fit_content always).
- TKO / his-win finish: the numbers column sat over the title (moved to 960).
- Gauntlet screens: solid backdrop (the bout's tape showed through), leftover show sheets cleared, the offer row centred, TAKE under
  the card.
- Screen test: the drag check expected the old 4-px-aligned default (the look C plates sit at 1186); the clip check now plays three
  bouts with both seats answered (one bout was a 3-card KO).

## Differences from the page (kept, with the reason)
- Teep / low kick: no clip (no frames in the game; addendum 2). Knockdown: the KO run's last frame.
- Reward cards use the fight board's card face (wide), the page's are tall; same words, painting, tags, TAKE, SKIP.
- Gauntlet pick: the fighter cards show the painting above the words (the page beside); same content.
- Menu still: the game's default opponent is the BJJ Technician, the page's URL asked for the kickboxer.
- The web shot script had no round card at bout 606 (it ended in round 1): both now use bout 573, round 1 -> 2.

## Stills and films (VISUAL gate) - docs/mmaport4/
`<n>_<moment>_godot.jpg` beside `<n>_<moment>_web.jpg`, side by side in `pairs/` (16 moments: intro, menu, settings, pause, punch
landing, ground from above, tale of the tape, round card, crit, knockdown, four finishes, gauntlet pick, gauntlet reward), all
opened by the worker. Films: `film_intro.mp4` (6 s), `film_bout.mp4` (16 s: the tape, ROUND 1, the first exchanges, a knockdown)
from scripts/ui/mmaduel/PCFilm4.gd (the 1920x1080 off-screen view's own frames at a fixed 30 fps - Godot's --write-movie took the
hidden desktop's window, cut and offset). The men keep their places between clips; the only things near them are the page's own
ROUND banner above and the impact marks. His play closes the gate.

## Tests (worktree, one Godot job at a time, --quit-after)
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 75 checks, 0 failures
RESULT: tests/mmaduel_run_match_test.gd -> MMADUEL RUN MATCH: 5271 checks, 64 bouts, 13162 lines, 0 failures
RESULT: tests/mmaduel_data_sync_test.gd -> 7 PASS (rules / content v14 + v15, rulings, hud_layout, run_rules)
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 640 bouts, 133738 lines, 0 failures
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61742 lines, 0 failures
RESULT: tests/mmaduel_rules_test.gd -> all PASS
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0
RESULT: tests/credits_test.gd -> CREDITS checks=14 failures=0
RESULT: tests/freeplay_test.gd -> FREEPLAY failures=2 ("W did not walk him in", "A did not circle") - the practice room's walk;
  nothing under scripts/freeplay differs from main and the only shared file (TitleScreen.gd) changed one comment: not this branch's.
RESULT: node proto/mmaduel/web/check_web.mjs -> MMAWEB CHECK: 4738/4738 (unchanged)
