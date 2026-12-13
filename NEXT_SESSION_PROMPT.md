# S623 handover (written 2026-12-13 by S622, Fable 5.2). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- THE FIGHT IS REDESIGNED AND PLAYABLE (proto/mmaduel/fight2 = the page, scripts/rules/fight2 + scripts/ui/fight2 = the game):
  ops/research/FIGHT_REDESIGN_SCOPE_S617.md. No new card, number or art in the OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel).
- A RULE CHANGE IS MEASURED TWICE: the bench (the laptop, 24-cell ladder, two seed sets) AND an agents' league on the match
  server. The bench's bots do not play like players (they reach round 3 in two bouts of three; agents rarely do): never adopt on
  the bench alone, never on one league alone.
- PLAY IT YOURSELF FIRST: whole bouts by hand on the page AND in the built .exe (tools/hidden_play.py) before he gets a version.
  The .exe check found a fault no test could see (the version line over END TURN: it exists only in an export).
- HIS LAYOUT RULINGS (13 Dec): "the fight scene needs to be a lot bigger and the other panels reorganised"; "build it but some
  things may need rearranging ,try to overlap anything and th fight is clear" (read as: nothing overlaps, the fight stays clear -
  he has not confirmed that reading); the holo: "Yes, bring it back". A look change goes to BOTH homes, the page first.
- ONE AREA: "The card fight". GO 3D (Q-456); no correction layer in scripts/fight3d. THE NAME: Puncher's Chance.
- A redesign carries his earlier rulings over or asks: the holo dropped out of the new fight by omission (memory, S622).

## WHERE IT STANDS (13 Dec, about 09:45)
- .exe v0.622.3 (Builds/, WHAT_TO_TRY.txt): opens on THE NEW FIGHT; the two men play every exchange in the 3D cage
  (FIGHT2PORT3C); THE NEW LAYOUT (F2LAYOUT2: the cage is the whole window, slim plates + OUR HOLO in the corners, the round's
  three lines top centre, the hand a low row, his attack as large choices that say what each leaves you); TEST 3.7's rules.
  Played by me on the hidden desktop (fighter screen, his attack, my turn). HE HAS NOT PLAYED IT YET.
- The web page: TEST 3.7 online (the board's TRY button): the same layout (F2LAYOUT1) and rules. docs/fight2/TEST36_S622.md,
  TEST37_S622.md. tools/fight2/layout_check.mjs: 33 moments, 0 overlaps at 1920x1080 and 812x375.
- TEST 3.7's RULES (adopted by Claude from the bench + two leagues, reported to him; he has not objected or confirmed):
  Resist hard costs 2 (was 3); a Pull Guard after a stopped Trip costs 1 breath and gives Lock 1 (was free, Lock 2); only a
  hold he can answer makes a man tap (Angle, Rubber Guard, a pulled guard stop at 5 of 6); the run's men get their points in
  whole steps; the Boxer wins Overhand second, the Kickboxer Second Wind second. The tap stays at 6.
  Bench: 24 match-ups outside 40-65: 6 -> 1 (level 3 Kickboxer v Boxer 31.0). docs/tourney2/bench/round8_package.txt.
- THREE AGENTS' LEAGUES on the match server (proto/mmaduel/fight2/site; docs/FIGHT2LEAGUE1_RESULT.md):
  League 1 (TEST 3.5 rules; Fable, Opus, Sonnet, Haiku): docs/fight2/LEAGUE_S622.md - ground 7-1, 0 bouts past round 2, overall 5.9.
  League 2 (paid Pull Guard + dearer takedown chain; Opus, Sonnet, Antigravity, Ziva; BLIND fight screens drawn):
     docs/fight2/LEAGUE2_S622.md, ops/research/agent_league/fight2b/ - ground 5-3, overall 6.5.
  League 3 (TEST 3.7; the same four): docs/fight2/LEAGUE3_S622.md - ground 4-4, 3 of 12 bouts reached round 3, depth 8.0,
     play 7.3, overall 6.8, balance 5.0, clarity 6.0 (the bar is 7). The agents still resist hard 56 % of takedowns and are
     left on 2.3 breath.
  All 36 bouts replay exactly (each result carries its two fighters and whole rule set). Free seats that WORK: Antigravity
  (agy from Bash in the background, folder E:\FightCamp\wt\L3_AGY, never through a terminal tab's ps1) and Ziva (editor on the
  hidden desktop: `python tools/hidden_play.py --dir=E:/FightCamp/tmp/hidden_play_ziva start <godot.exe> -e --path
  E:/FightCamp/wt/ZIVA_LEAN --audio-driver Dummy`, chat at 127.0.0.1:7012 in the built-in pane; tell her to run `table` between
  two tries of a join or her loop guard stops her). Cline never joined (its free model). A league of Opus + Sonnet + the two
  free seats costs about $18 and 40 minutes.
- THE BENCH (the laptop "Test", Remote Control): rounds 2 to 9 saved in docs/tourney2/bench. ROUND 9 IS IN
  (round9_bell_crit_refund.txt, read it): take critMul 125 ONLY (gap to 50 7.9 -> 6.7, 16+ damage turns 9.7 -> 7.1 %; no
  measured gain against defenders who resist hard); keep the swap at the bell (without it the starter loses 19 points, 52 in
  bjj-box); crit 0 and bbjCap 3 cost the Boxer too much. Round 8's "1 cell outside" was partly luck: pooled it is 2 (L3
  kick-box 30.2, L3 kick-wres 65.1). Nothing is running on the laptop. Its clone follows the code-only mirror: `python ops/Tools/lite_mirror.py
  push` after any engine change.
- Rule SWITCHES in engine/fight.mjs R (defaults = TEST 3.7; the game's port has only the live ones): lockTurn, chainPay, slBack,
  pullLock, pullCost, stopCard, resistBack, tapHold, swapFirst, critMul, bbjCap. A switch must change the WORDS it touches when
  adopted (league 2: "Single Leg is free" at 1 breath; the Pull Guard card said Lock 2).

## DO NEXT
0. FIRST MESSAGE: he has the .exe v0.622.3 and TEST 3.7 to play; ask nothing, say what is in them. Quote any note he left on
   the review page (the layout: "some things may need rearranging") and apply it to the page, then the game.
1. TEST 3.8 from round 9 (collected) + league 3: critMul 150 -> 125 (R default, and the game's port), and two things on
   the SCREEN, page and game: the clean-hit chance printed on the card (all four agents: 11 from nowhere), and on a round's
   last turn who opens the next round and that he goes twice (Opus: 29 damage with no turn between). The swap stays; Breathe
   Behind the Jab stays at 5 (a cap of 4 is unmeasured). Still open after it: L3 kick-box (30-32) and the Wrestler (45 %).
   Engine change -> words -> `node tools/fight2/dump_fixtures.mjs` ->
   port the live changes by hand (scripts/rules/fight2) -> the seven tests (fight2_rules, rules_match, run_match, view_match,
   bots_match ~9 min, screen, beats) -> publish + export + play both. Then league 4 with the free seats.
2. THE WEAKEST STYLES: the Wrestler on the bench (44 %), the Kickboxer in every league (2-4, 1-5, 2-4: 5 breath a turn where
   the Boxer gets 7; nothing to do on the ground; a Dead Leg does little to a striker), BJJ for two agents in league 3 (a man
   on top stands up for almost nothing and the Lock is gone). One bench round each, then a league.
3. THE SCREEN ASKS STILL OPEN (all leagues): a man on 0 breath watches his turn go by (warn on his own turn; one choice for a
   run of small hits); the size of the hit that is coming, where it does not give the hidden card away; what a Power or perk
   does when it is played at you; "one button for step in and throw".
4. The .exe's unanimated moments (docs/FIGHT2PORT3C_RESULT.md): ground punches (nobody swings), the clinch (they do not hold each
   other), overhand / superman punch / elbow as a rear hook. Needs takes, not a correction layer: plan it against ANIM30B / C.
5. His build mapping (11 Dec) was due "After the league": measure it on the NEW fight (levels, five numbers to 30, perks,
   disciplines as weapons) before drawing anything; feed it the leagues' findings.
6. ops/research/CRITIC_PACK.md is out of date (the new layout, TEST 3.7's rules; it says a Dead Leg makes stepping dearer - it
   does not): update it before the next critic or league brief.
7. Housekeeping: `git worktree remove E:/FightCamp/wt/f2layout1` (branch f2layout2 is merged), `E:/FightCamp/wt/L3_CLINE`
   (unused); the folder E:/FightCamp/wt/fight2port3b is out of git's list, a locked remnant is on disk (delete with his yes);
   close PR 497 on the main repo (its content is on main); branches league3_AGY / league3_CLINE / f2layout1 / f2layout2 /
   fight2port3c can go once the worktrees are gone. E: was at 24 to 31 GB free (AMBER under 20).

## HOW IT IS BUILT (proto/mmaduel/fight2)
- docs/fight2/cards.json = the words (one card a line; never json.dump it); `python docs/fight2/make.py` writes the list page AND
  engine/cards_text.mjs. engine/cards.mjs = what each card does. engine/fight.mjs = the flow, every number in `R`.
- Checks: node check_cards.mjs (556), check_build.mjs (43), check_flow.mjs (1,200 bouts), runlab.mjs check (672);
  node proto/mmaduel/fight2/site/check_server.mjs (24 bouts, 0 leaks, 0 differences; FIGHT2_LEAK=1 must fail);
  node tools/fight2/layout_check.mjs [--size=812x375]; node tools/fight2/dump_art.mjs --check (the game's copy of the page's words).
- The match server: `node proto/mmaduel/fight2/site/match_server.mjs 8794` in a terminal tab (FIGHT2_RULES='{...}' tags a rule
  set; a key the engine does not have is refused); agents play with site/play.mjs (one command a move; option keys do not move
  within a turn); `league.mjs plan <names>` / `table <names>` (FIGHT2_RULES + FIGHT2_LEAGUE_FILE pick the rule set and the file).
  Briefs: ops/research/TASK_FIGHT2LEAGUE4.md (+ _ZIVA.md); launchers in E:/FightCamp/wt_tmp/launch/.
- The game: scripts/rules/fight2 (F2Fight, F2Turns, F2Act, F2Cards*, F2Bots, F2Run, F2Builds, F2Peek, F2Why, F2Words, F2Text),
  scripts/ui/fight2 (F2Screen, F2Hud*, F2Kit, F2Ring, F2Play, F2Lens, F2Show ...), scenes/fight2/Fight2.tscn.
  Stills and overlaps: tools/fight2_stills.gd on the hidden desktop (`FIGHT2 STILLS bounds=0 overlaps=0`); films: tools/fight2_film.gd.
- Play the built .exe: `python tools/hidden_play.py --dir=E:/FightCamp/tmp/hidden_play_s622 start Builds/FightCamp.exe
  --audio-driver Dummy --windowed --resolution 1920x1080` in the background, then `seq wait:14 click:x,y wait:9 shot:name`, `stop`.
  One bout from the fighter screen: click 1565,1028 (KICKBOXER) / 1722,1028 (WRESTLER) / 1845,1028 (BJJ).

## PARKED (not lost)
- PRACTICE3 (branch practice3; scripts/freeplay/FreeBoxer.gd is 609 lines ON MAIN: the one red line of tests/file_limits_test.gd),
  MENUFILM2 (branch menufilm2), FENCEFIX1, CIFIX1, RUNMAP1, ANIM30B / C, Arena NWMAP1.

## TRAPS
- After a branch built in a worktree is merged, run `<godot> --headless --import` in the main checkout (through godot_slot): its
  new pictures are not in main's cache, so stills and films here show blank cards. It rewrites the .import files' line endings only.
- A text file with the name of Godot's console build in it cannot be written through Bash (rule_guard): use the Write tool.
- A replay of a stored bout needs the bout's own fighters and rules: the server stores both (`men`, `all`); never replay with
  today's builds. `rules` alone is only the tag the league table filters by.
- layout_check finds its moments by random search: after a rule change one may no longer occur ("states not read"): loosen it.
- Arena stalled after one file on a five-file task (FIGHT2LEAGUE1): check its branch after 30 minutes, then do it here.
- An agent in the main checkout sees recent commit titles at its start (Opus knew "Resist hard costs 2" was new): a blind
  player belongs in a sparse worktree with no history of the thing it is blind to.
- Arena's branch without its PR: `git fetch --no-write-fetch-head https://github.com/ICOON-Studio/FightCamp-Lean-lite
  "+<branch>:refs/remotes/lite/<name>"`. In Git Bash a sparse-checkout pattern must not start with "/".
- A file checked out here has CRLF: a Python edit keeps the file's own line ending; the dumper writes LF, so only
  `git diff --ignore-cr-at-eol --name-only` tells what changed. `git status -s -uno`; `git checkout <ref> -- paths` STAGES.
- A Godot job only through `python ops/Tools/godot_slot.py run --who <name> -- <godot> ...`. Board `ask`: 20 words, options 5
  words, full --attach path. tests/file_limits_test.gd counts the trailing newline: 499 by `wc -l` is the limit.
