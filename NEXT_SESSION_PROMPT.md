# S625 handover (written 2026-12-13 by S624, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- CONTEXT: S624 filled its window in three hours (his words: "how c ontext is already so high ??"). Read code by grep and line windows, never 500
  lines whole; a picture sheet at most 1600 px wide; `2>/dev/null` on every git status / add / diff (the CRLF warnings are 80 lines each).
- NEVER EDIT THE PAGE HE PLAYS. His TRY button (port 8797) serves E:/FightCamp/Lean/proto LIVE. Page work happens in the worktree
  E:/FightCamp/wt/test38 (branch test38); main's folder gets only a finished version, checked at PC and phone size and played through.
- A RULE CHANGE IS MEASURED IN EVERY PLACE IT REACHES (standing AND on the ground, every style), bench and league; LESSONS.md + prior_research first.
- PLAY IT YOURSELF FIRST, whole bouts, before he gets a version.
- GRAPPLEMAP DOES NOT SAY WHO PUTS A HOLD ON, and a picture of ours is the only proof: never file a row of F2Holds unseen.
- THE FIGHT IS REDESIGNED: proto/mmaduel/fight2 = the page, scripts/rules/fight2 + scripts/ui/fight2 = the game. Nothing new in the OLD fight
  (proto/mmaduel/engine, scripts/rules/mmaduel). GO 3D (Q-456): no new 2D fight art. No correction layer in scripts/fight3d (FIGHTPLAYER2).
- No AI art, no glow, effects not sentences. THE NAME: Puncher's Chance.

## WHERE IT STANDS (13 Dec, about 18:50)
- THE GAME (.exe): EXEMOTION1 + HOLDS1 are on main (247b0acdc), docs/exemotion1/RESULT.md. The camera stands still (it turned back on itself 121
  times a minute, now 0), the one joiner carries the men to the ground and back (168 cm in one picture -> 8.5), 25 holds are shown with the hands on
  the arm, the men stay in a hold while the Lock is on, the Lock closes as a chain with a red frame (F2Lock.gd).
  THE BUILD v0.624.1 WAS EXPORTING when this was written: check Builds/FightCamp.pck is newer than 18:37 on 13 Dec, else `sh tools/export.sh`.
  IT HAS NOT BEEN PLAYED OR LOOKED AT BY ME. He has been told it is coming, not that it is ready.
- THE PAGE: his TRY button is still TEST 3.9. Branch test38 (4a7e4004c) holds the next one, TEST 3.10: HITFX2, every event has an effect that
  travels from where it happened to what it changed (web/fx2.mjs, fx2.css, engine/check_events.mjs: 45 kinds), filmed on two bouts (the Lock to 6; a
  striking bout with a knockdown), waits unchanged (2.14 s), PC layout clean. NOT DONE: the phone layout again (one overlap, the Lock row over the
  men, fixed in the last commit but not re-run), played by hand, its version words, handed to him.
- THE RULES of TEST 3.9 are NOT balanced (the laptop, 600 bouts a cell, docs/tourney2/bench/round10_weak_styles.txt): the Wrestler 43.7 -> 37.4 %,
  he loses 72 to 82 % to the Boxer at every level, 8 of 24 cells outside instead of 2. The laptop says: keep the Jab + Overhand deck and mixShot,
  keep shell (the count now starts on the ground, fixed in test38), leave GRIT out or hold it at 2, and find him strength.
- TAPRULE (his loss at full health): switches in test38, all off: holdUnder 2 (a hold from under side control or mount first wins the guard back, Lock
  1 less), loosen N (every N damage done to the man who holds takes 1 off his Lock), tough N. Small runs: holdUnder 2 + loosen 4 costs BJJ nothing
  (43 v 43). Taps are 20 % of bouts (UFC about 20), two thirds from the BJJ man ON TOP in side control, every man who tapped had 36 of 36 health.
  Known: Heavy Hips takes the last point too, so a hold from under side control then puts on no Lock against a Wrestler.

## DO NEXT
0. FIRST MESSAGE: what the new .exe has; any note he left. Ask nothing new.
1. THE BUILD. Check the export; film the Kickboxer's bout (command below): the first kick of each kind must be under 10 cm; film me=wres him=bjj and
   LOOK at the chain and the frame; play one whole bout in the real .exe (tools/hidden_play.py); then tell him it is ready.
2. THE PAGE, TEST 3.10: `node tools/fight2/layout_check.mjs --size=812x375` (in the background, ~4 min), play a bout by hand, then hand it over (below).
   Rules of 3.9 stay unless the laptop's answer is in. He must hear that the Wrestler is too weak in it.
3. THE LAPTOP ("Test", ListAgents; it answers this session's successor only if asked): running since 18:05, about 80 minutes: W39 with the fixed shell,
   one swap at a time, Double Leg slam 4, mixShot 40 + slBack 1, the old deck + W39's rules, holdUnder 2 + loosen 4 and 5; then one lever for BJJ, then
   repeat, the Kickboxer, BJJ standing, the Lock, set-up crits. Add its answer to round10_weak_styles.txt; decide the Wrestler's package and TAPRULE.
4. HIS VIDEO: "studying this video can help us in our current situation ?" https://www.youtube.com/watch?v=3K_fHL6gmEU (a developer ships an Unreal
   shooter in 3 days with AI). NOT STUDIED: I only read its chapters. Worth watching: 6:32 the greybox gym, 7:16 the vertical slice, 9:15 making the
   fights fun (waves and animations), 11:20 hit zones (every part of the man reacts: our low kick still makes nobody buckle), 12:46 tech art. Captions
   exist (en); open its transcript in the built-in pane. ANSWER HIM: yes or no, and which two or three things we take.
5. CARDART2 (three designs of one card, made by Claude, no AI art), the corner choice between rounds, the fighter card and the ground ladder, then
   PORT39 (the page's new rules and screen into the game), ground hits in 3D, a move that starts and holds for his choice in 3D.

## COMMANDS
- Film + numbers of a bout: `python ops/Tools/godot_slot.py run --who <x> -- python tools/hidden_desktop.py run --timeout=1700 <godot.exe> --path . --windowed
  --resolution 1920x1080 --fixed-fps 30 --audio-driver Dummy --log-file <log> --write-movie <x.avi> --script res://tools/exemotion1_measure.gd -- <x.json>
  me=kick him=wres seed=21 secs=120`, then `python tools/exemotion1_read.py <x.json>.rows.csv --list`. About 8 minutes. Films so far: E:/FightCamp/tmp/exemo1.
- The holds: tools/holds1_stills.gd (`only=armbar near` = close up, both sides, palm gaps). The page's film: `node tools/fight2/fx_film.mjs <dir>
  [--me --him --lock=5 --seed --secs]` in test38.
- Submission bench: `LANES=4 node proto/mmaduel/fight2/engine/taplab.mjs 200 '{"name":{"holdUnder":2,"loosen":4}}'` in test38.
- Serve the page for yourself on a FREE port (8795 and 8797 are taken): `python E:/FightCamp/wt/test38/proto/cardgame/serve.py 8811 twohands`.
- Hand him a page version: in main `git checkout test38 -- proto/mmaduel docs/fight2 tools/fight2`, change the button's words in
  ops/Tools/opsboard/roadmap.html, commit, push, read it back from 127.0.0.1:8797. BUT main's proto/mmaduel/web/version.mjs has the 0.624.1 line that
  test38 has not: bring that file to test38 first. NEVER `git merge test38` into main.
- docs/fight2/cards.json = the words; `python docs/fight2/make.py` writes engine/cards_text.mjs.

## PARKED (not lost)
PRACTICE3, MENUFILM2, FENCEFIX1, CIFIX1, RUNMAP1, ANIM30B / C, Arena NWMAP1, NWMAP2, league 4 (after the rules settle; CRITIC_PACK.md is out of date).
PRs 496 and 497 are collected and can be closed; PR 498 was never needed. The online page is still TEST 3.7 on purpose.
Known red tests: file_limits (FreeBoxer.gd), no_pronoun_test, mmaduel_screen_test; md_clip_test (10 pictures of contact while men go down, 2 before).

## TRAPS
- Before writing a new file look whether the name exists (I wrote over GrappleGrip.gd; git gave it back).
- `cd` inside a Bash call moves the session's folder and the harness then calls the worktree home: use absolute paths / `git -C`.
- A command sent beside another one that a hook rewrites (cat, grep) is refused: send it alone. Use Read / Grep for files.
- IdleMatch.pose_point POSES the man on screen: never call it during a bout (F2Play.warm does it before).
- A Godot check inside `timeout ... | grep` can hang the call: run it through godot_slot with --log-file and read the log.
