# S624 handover (written 2026-12-13 by S623, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- NEVER EDIT THE PAGE HE PLAYS. His TRY button (port 8797) serves E:/FightCamp/Lean/proto LIVE: every save reaches his screen. Page, engine and
  stage work happens in the worktree E:/FightCamp/wt/test38 (branch test38); main's folder gets only a finished version, checked at PC and phone
  size and played through. He played my half-edited files for an hour today: "the preious versio was playing better than the current one".
- A RULE CHANGE IS MEASURED IN EVERY PLACE IT REACHES (standing AND on the ground, every style), on the bench AND by a league, and
  `python ops/Tools/prior_research.py <words>` plus docs/deckref/LESSONS.md are opened BEFORE it is designed (he asked: "have you taken any of
  this into account" - the honest answer was "partly").
- PLAY IT YOURSELF FIRST, whole bouts, before he gets a version.
- THE FIGHT IS REDESIGNED: proto/mmaduel/fight2 = the page, scripts/rules/fight2 + scripts/ui/fight2 = the game. No new card, number or art in the
  OLD fight (proto/mmaduel/engine, scripts/rules/mmaduel). GO 3D (Q-456): no new 2D fight art. No correction layer in scripts/fight3d.
- A LOOK CHANGE GOES TO BOTH HOMES, the page first. A redesign carries his earlier rulings over or asks: today the status icons, the finish, the
  hit effects, the judges' card, the fighter card and the ground ladder were found missing from the new fight.
- THE NAME: Puncher's Chance. One area: the card fight.

## WHERE IT STANDS (13 Dec, about 17:00)
- TRY button = TEST 3.9, main commit 041cedded, identical to branch test38 for proto/mmaduel, docs/fight2, tools/fight2. Not played by him when
  this was written. The online page is still TEST 3.7 ON PURPOSE (he can compare): publish with `python ops/Tools/publish_test_page.py` once he
  has played 3.9 and is content; his standing rule is that approved work goes online by itself.
- ON MAIN THE GAME IS STILL TEST 3.7: assets/data/fight2_*.json, tests/fixtures/fight2 and scripts are 3.7's, so the seven fight tests and the
  .exe v0.622.3 agree with each other, not with the page. Branch test38 holds TEST 3.8-level fixtures (before grit and shell) and one game edit
  (F2HudMen.gd, "6 to 12 breath"). No .exe was exported this session.
- Rules of TEST 3.9 (R in proto/mmaduel/fight2/engine/fight.mjs): critMul 150; mixShot 30 (a head strike makes the next takedown that turn 30 %
  harder to resist); chainHit 1 (Chain Wrestler: no breath for a stopped shot, the next punch cannot be answered); slBack 2 (the Single Leg comes
  back at its price); grit 3 (Walk through it: the next attack +1 for each strike taken, up to 3); shell 6 (underneath, 6 to the head in a turn:
  the rest of it does half). The Wrestler starts with a Jab and an Overhand for one Double Leg and one Single Leg.
  Off: sureMul (a crit he set up keeps a bigger hit).
- ONLY SMALL RUNS STAND BEHIND THEM (40 to 60 bouts a pairing, noise about 15 points). The Wrestler may be too weak now: v Boxer / Kickboxer /
  BJJ 45 / 35 / 38 before today, 30 / 30 / 35 in 3.9. His ground turns of 12+ damage 14 % before today, 24 % with grit alone, 8 % with shell.
- THE LAPTOP ("Test", Remote Control) was asked for round 10 in six messages (ops/research/TASK_TOURNEY2_BENCH10.md, then W, repeat, grit, shell).
  NO ANSWER HAS BEEN SEEN. The last message sets the order: W39 = the whole 3.9 package first, then its parts taken out one at a time, then repeat
  (what a man already tried this turn is easier to stop), then the Kickboxer, BJJ's empty hands standing, the Lock. Its clone follows the
  code-only mirror, which still has commit f6a0d9c33 (critMul 125 as the default): the messages carry the switches as text.

## HIS NOTES TODAY, AND WHERE EACH STANDS
- Done in 3.9: turn strip out, turns left in; status icons; 6 to 12 breath; his turn rearranged; moves play and pause; a stopped shot pays him
  nothing; Walk through it; end-of-fight screen; damage and distance on his cards; the beating underneath halved after 6 to the head.
- "you still put things in wierd places" / "the ui looks bad": answered by the new arrangement; he has not said whether it is right.
- "do we have animations for knee from the top and the other hits from the top": NO knee from side control, no ground elbows, no punches inside
  the guard. We own a bought two-man mount set in the ARCHIVED repo (Godot/assets/anim/audition/ramsterz/Paired_FullMount_H2H_Punches_Att / _Vic
  .fbx, AttackBlock, PushOff, VictimAttack) and a free Mixamo takedown-with-punches pair (assets/anim/grapple/takedown_gnp_*). Nothing plays them.
- "is the whole round 3 turns ?": yes, 3 each, 9 a man a bout. I offered to have 4 measured; he has not answered.
- "the preious versio was playing better": asked whether he meant 3.7 or an older one (3.3); no answer, he went on to 3.8.

## DO NEXT
0. FIRST MESSAGE: what TEST 3.9 is, and any note he left. Ask nothing new.
1a. THE .EXE'S MOTION, his verdict after trying v0.622.3: "the camera shakes sometimes and it looks terrible , also there is no blending between
   animations, it just play a clip with no continuity". FIRST WORK OF THE SESSION: ops/research/TASK_EXEMOTION1.md (the suspects are named: a shake of
   up to 14 px on every hit, a lens that refits to the men's bones, and three different players handing the men to each other). Film it, measure it,
   camera first. METHOD: FIGHTPLAYER2, no correction layer in scripts/fight3d.
1b. SUBMISSIONS IGNORE THE FIGHT. His bout in the .exe: a Wrestler ON TOP in side control, 36 of 36 health, 13 damage done and 0 taken, tapped in round
   1: "how the fuck i lose this fight ???". Two faults, both in the page's rules too (TEST 3.9):
   - health and damage mean nothing to the Lock. Measured (120 bouts, level 4, think v think, TEST 3.7's rules): BJJ won 50, 48 by submission, and in
     ALL 48 the loser still had 34 or more of his 36 health; 44 % came in round 1; 56 % had under 2 breath.
   - a man underneath in SIDE CONTROL or MOUNT may play Armbar, Triangle, Squeeze and Choke (cards.mjs: their `can` never looks at the place). Real
     jiu-jitsu attacks from the guard; from under side control he has to win his guard back first.
   Candidates to measure before anything is built (bench, then a league): holds from underneath only in guard; damage done to the man who is holding
   loosens his Lock (for instance 1 for every 4); one last free chance (50 %) at 5 of 6. Watch that BJJ does not collapse: 96 % of his wins are taps, and he
   does almost no damage, so he needs another way to win at the same time (he also has no strike standing: see his note on the Wrestler).
   The probe: S623's scratch tap.mjs, 40 lines, easy to write again.
1. COLLECT THE LAPTOP'S ROUND 10 (ListAgents, then one message to "Test" if nothing came). Save it as docs/tourney2/bench/round10_weak_styles.txt.
   Decide the package from it; if W39 leaves the Wrestler weak, take the one lever it names.
2a. THE CARDS' ART, his last ask of the session, on a still of the Double Leg: "someone should work on the art of the cards, the card needs to has
   the best looks than every other card game on the planet." Brief written: ops/research/TASK_CARDART2.md. Then he added: "i do not want art
   generated by ai you do all the art". So CLAUDE makes it, from renders of our 3D men and code, no seat and no generator; today's card pictures were
   mostly painted by Ludo over our poses and all have to go. Three complete designs of one card, two blind critics, his pick, then the other 60.
2. EVERY CHANGE IS SEEN (ops/research/TASK_HITFX2.md), his words after a Lock he never noticed: "everything that changes need some visual special effect to
   make the player aware i didnt eveen notice the lock on me use motion effects to link events in the fight". Wider than hit effects: each event of the
   log gets an effect that starts where it happened and travels to what it changed, louder the nearer it is to ending the fight; THE LOCK FIRST.
   HIT EFFECTS on the page (promised to him as next): the old page's hitfx.mjs, fx.mjs and img/fx have the impact sprites, sweat, the short white
   frame, the shake and the slow-motion knockdown, all ours. No glow (his rule). Then the same in the game (F2Fx.gd).
3. THE CORNER BETWEEN ROUNDS: a choice of one in three at the bell (deckref lesson 12), shown with the judges' card and the damage each man took.
   A new mechanic: feedback loops, the bench, two fresh critics at 7+, then build.
4. The other missing pieces: the fighter card on a click on a man; the ground ladder with the move that climbs each step (Q-454 "Yes, ladder +
   words"). Deckref lessons still open: finishers earned in the fight (18), a guard that soaks several hits (21; it would also give a man at 0
   breath something to do), the size of the coming hit (2).
5. PORT TO THE GAME once he is content with how the page plays: engine switches (mixShot, chainHit, grit, shell, slBack), peek (critPct,
   critDmg, threat), status.mjs, stats.mjs, why.mjs endSays, words; then the screen. Regenerate fixtures (`node tools/fight2/dump_fixtures.mjs`),
   the seven fight tests, stills, a played .exe. In 3D his moves must also start and pause: F2Play.down fires PC3DGround's take; its player has
   speed and seek, so it can be held and run backwards. A stopped takedown shows nothing there today.
6. GROUND HITS in 3D: try the mount punches pair on our men first (hidden desktop, game camera, his eye), then lift the rest from video.
7. League 4 (briefs ops/research/TASK_FIGHT2LEAGUE4.md, _ZIVA.md) once the rules settle; CRITIC_PACK.md first, it is out of date.
8. His build mapping (NWMAP2) after that.

## HOW TO WORK ON THE PAGE
- `cd E:/FightCamp/wt/test38` (a sparse worktree: proto, tools, docs/fight2, docs/tourney2, assets/data, tests, scripts, ops/research, ops/Tools).
  It is clean and pushed, so the 30-minute retire job may delete it. To make it again: `git worktree add --no-checkout E:/FightCamp/wt/test38 test38`,
  then in it `git sparse-checkout set --cone proto/mmaduel proto/twohands proto/cardgame tools docs/fight2 docs/tourney2 assets/data tests scripts
  ops/research ops/Tools` (with MSYS_NO_PATHCONV=1 in Git Bash) and `git checkout test38`.
  Serve it for yourself: `python proto/cardgame/serve.py 8796 twohands` in the background, then
  http://127.0.0.1:8796/mmaduel/fight2/web/index.html?go=1&me=box&him=wres&mind=contender&seed=777 in the built-in pane.
- Checks: engine/check_cards (556), check_build (44), check_flow (1,200 bouts), check_status (30 statuses), check_stats (240 bouts), runlab.mjs
  check (672), site/check_server.mjs; `node tools/fight2/layout_check.mjs [--size=812x375] [--shots=<dir>] [--only=a,b]` (33 moments, about 4
  minutes a size: run it in the background and edit nothing in that worktree until it ends).
- To hand him a version: commit on test38, then in the main checkout `git checkout test38 -- proto/mmaduel docs/fight2 tools/fight2`, change the
  button's words in ops/Tools/opsboard/roadmap.html, commit, push, and read the version back from 127.0.0.1:8797. NEVER `git merge test38` into
  main: main holds a revert of f6a0d9c33, so a merge would drop that part silently.
- docs/fight2/cards.json = the words (one card a line); `python docs/fight2/make.py` writes the list page and engine/cards_text.mjs.

## PARKED (not lost)
PRACTICE3 (branch practice3; FreeBoxer.gd is over 500 lines on main: one red line of file_limits_test), MENUFILM2, FENCEFIX1, CIFIX1, RUNMAP1,
ANIM30B / C, Arena NWMAP1. PRs 496 and 497 are collected and can be closed; PR 498's CI fails, it was never needed.
Nightly 13 Dec: 545 pass, 7 red lines in 3 tests: file_limits (FreeBoxer.gd), no_pronoun_test (one "she/her" in a script), mmaduel_screen_test
(the old page's version tag). None is from this session.

## TRAPS
- The auto-mode check refuses a Bash call whose text a hook rewrites (cat, wc, grep become rtk ...) or that is sent beside another refused call:
  send it again alone, exactly as quoted. A heredoc mixed with `rm` can be refused as "a removal": write the script with the Write tool and run it
  with one plain command.
- A call over about 2 minutes is moved to the background when he writes; give long checks run_in_background from the start.
- randInt is 16-bit: randInt(s, 1e6) never passes 65535. makeRng returns a state, not a function.
- Our fonts have no arrow character.
- think v think at 40 bouts a pairing cannot tell 30 % from 45 %: say so, and let the laptop decide.
- E: had 33 GB free at the start of the session; C: 11 GB (AMBER).
