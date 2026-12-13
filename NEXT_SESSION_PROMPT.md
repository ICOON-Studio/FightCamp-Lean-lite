# S626 handover (written 2026-12-13 by S625, Opus 5.5). REWRITE this file at the next handover - never append.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this page.

## METHOD lines (quote them in the first message)
- A FILM FROM THE PROJECT IS NO PROOF OF THE .EXE. No build ever had the kicks in it until S625; only a recording of the real .exe showed it. Before he is told a
  build is ready: export with `NOPING=1 sh tools/export.sh`, record the .exe doing what changed, open the pictures, grep its log, then send the message by hand.
- NEVER EDIT THE PAGE HE PLAYS. His TRY button (port 8797) serves E:/FightCamp/Lean/proto LIVE. Page work happens in E:/FightCamp/wt/test38 (branch test38).
- A RULE CHANGE IS MEASURED IN EVERY PLACE IT REACHES (standing AND on the ground, every style), bench and league; LESSONS.md + prior_research first.
- PLAY IT YOURSELF FIRST, whole bouts, before he gets a version.
- THE FIGHT IS REDESIGNED: proto/mmaduel/fight2 = the page, scripts/rules/fight2 + scripts/ui/fight2 = the game. Nothing new in the OLD fight. GO 3D (Q-456): no
  new 2D fight art. No correction layer in scripts/fight3d (FIGHTPLAYER2); fix the source.
- No AI art, no glow, effects not sentences. THE NAME: Puncher's Chance.
- CONTEXT: grep and line windows, picture sheets at most 1600 px wide, `2>/dev/null` on git status / add / diff.

## WHERE IT STANDS (13 Dec, about 20:45)
- THE GAME: .exe v0.625.2 in Builds/ (commit 71921cd82). New: the kicks are in it, nobody jumps at a kick or a takedown (PairPlace), a landed low kick is felt
  (md_leg_hit), a landed teep / low kick reaches him and drives him back (PC3DKick.hold_for), a kick's number comes when the foot gets there. Recorded in the real
  .exe: two low kicks, a head kick, a teep. Rules and screen are still TEST 3.7's.
- THE PAGE: TEST 3.10 on his TRY button = branch test38 plus version.mjs (main's has the 0.625.2 line; test38's has not). Online page still 3.7 on purpose.
- HIS CARDS: docs/cardart2/cards.png, three designs, question Q-S294-472. Pictures come from tools/cardart2_pose.gd (below). No critic has scored them:
  starting agents was refused in S625. Do not work round that; ask him if critics are wanted.
- HIS VIDEO: answered in chat, ops/research/VIDEO1_S625.md.
- THE CORNER (branch test38, docs/fight2/CORNER_S625.md): breath 3, ice 3, two cards, a harder first attack are each worth about 5 in 100; a chooser that looks at
  the situation gains nothing over a fixed pick. NOT to be built as written; the next idea to probe is in the document.
- THE LAPTOP ("Test" in ListAgents) is running: the Wrestler without slBack / chainHit, with mixShot 40, one-Jab deck, +1 breath, repeat; then BJJ holds that hurt (1
  damage / 1 breath), with lockTurn 3, his strike on the feet; how many taps climb 4 or more in the last turn; then the Kickboxer. Its tables so far:
  docs/tourney2/bench/round10_weak_styles.txt part 3. It reports to whoever asks: ask it.

## DO NEXT
0. FIRST MESSAGE: what v0.625.2 and TEST 3.10 have; Q-S294-472; any note he left.
0a. HIS NOTES WHILE PLAYING v0.625.2 ARE THE FIRST WORK. (1) COUNTER1, ops/research/COUNTER1_S625.md: "why we do not have counter options": measured, he is right; probe the idea
   first. (2) Done in the source, NOT in a build: his hand with headed dmg / breath columns, the strip of turns gone (N TURNS LEFT, the bell on End turn), the body / legs lines gone
   (tags instead), positions named on cards, and STANDARD GAME TERMS on the menus (his "why you do not use standarized words for video games ?": memory feedback_standard_game_terms_s625; the fight screen, the cards, the tooltips and the page still need the same pass). EXPORT v0.625.3 when FightCamp.exe is closed (tasklist), record it, tell him. (3) Known there: a near foot
   touches the answer row by a few pixels in two of seven stills (16_round_end, x_marks).
0b. PART 4 IS IN (round10_weak_styles.txt): the Wrestler with TWO Jabs (slBack 0, chainHit 0, mixShot 40) reaches 48.4 %; holds from on top that do 1 damage fix
   BJJ's full-health taps (100 -> 18 %); lockTurn 3 and repeat are a no. A tap only ever comes on a man who cannot pay to pull free: show that price BEFORE he
   spends his last breath. The confirmed package was due about 80 minutes later: ask "Test". His HIS HAND panel now says the count and "breath" (next build).
1. THE LAPTOP'S PACKAGE: a Wrestler at 45 to 50 % with takedowns under 60 % of his standing attacks; BJJ's holds. Decide, build TEST 3.11 in test38, play it, hand it
   over. His complaint to answer: tapped at full health in one turn (I reproduced it: Lock 2 -> 6 with 0 breath).
2. CARDART2 on his pick: the system (style, type, the + version), then pictures per card, one style at a time, each batch to his eye.
3. MOTION, all seen in the real .exe: a hit taken on the guard that still does 8 moves nobody's head; a stopped move on the ground moves nobody; the hard rear
   hook's hand starts 28 cm off; ground hits and the clinch have no motion (GROUNDANIM).
4. BLURFIX1: the motion blur fails only in the release .exe ("uniform_set is null" once a picture, engine's draw_list_bind_uniform_set; none with `-- noblur`, none
   from the project).
5. LOOKROOM1 (a scene with sliders for light, haze, crowd), then PORT39 (the page's rules and screen into the game).

## COMMANDS
- Film + numbers: `sh E:/FightCamp/tmp/s625/film.sh <name> <me> <him> <seed> <secs>` (writes E:/FightCamp/tmp/s625/<name>.avi and .json.rows.csv; about 4 minutes a
  film minute), then `python tools/body_jumps.py <x>.json.rows.csv` AND `python tools/exemotion1_read.py <x>.json.rows.csv --list`.
- Play the .exe hidden: `python tools/hidden_play.py --dir=<dir> start E:/FightCamp/Lean/Builds/FightCamp.exe --audio-driver Dummy --windowed --resolution 1920x1080`
  (in the background), then `... seq click:x,y wait:s shot:name rec:name,secs,fps`. Copy his %APPDATA%/Godot/app_userdata/FightCamp/fight2_build.json first, put it
  back after (E:/FightCamp/tmp/s625/his_save has it).
- A card picture: `sh E:/FightCamp/tmp/s625/card.sh <out dir> card=double-leg` = 8 moments x 6 sides; add at=1.38 yaw=104 high=0.62 up=0.74 far=3.0 fov=34 = the big
  shot with cut-outs. Takedowns only so far (`place=` / `why=`): a punch or kick card needs its own beat there. Board: docs/cardart2/cards.html + tools/render_mockup.py.
- Corner probe: `LANES=4 node proto/mmaduel/fight2/engine/cornerlab.mjs 120 '{"ice 3":["ice",3]}'` in test38.
- Tests: `TESTS="a_test b_test" JOBS=4 sh tools/run_tests.sh`. Names given as arguments are ignored and the WHOLE suite starts.
- Hand him a page version: in main `git checkout test38 -- proto/mmaduel docs/fight2 tools/fight2` (put main's version.mjs into test38 first), the button's words in
  ops/Tools/opsboard/roadmap.html, commit, push, read it back from 127.0.0.1:8797. NEVER `git merge test38` into main.

## PARKED (not lost)
PRACTICE3, MENUFILM2, FENCEFIX1, CIFIX1, RUNMAP1, ANIM30B / C, NWMAP2, league 4 (after the rules settle). PRs 496 and 497 are collected and can be closed; 498 never needed.
Known red tests: file_limits (FreeBoxer.gd), no_pronoun_test, mmaduel_screen_test, md_cagewalk_test (123 of 126; not in the nightly list). md_clip_test is
RED by my choice: contacts of 1 to 6 pictures come and go in beats the kick change never touched (it passes with KICK_GIVE_M at 0; the film is better with it).

## TRAPS
- `cd` inside a Bash call moves the session's folder: use absolute paths / `git -C`. A command beside one that a hook rewrites (git, cat, grep) may be refused: send it alone.
- No script edits while an export runs (about 12 minutes). Two windowed renders never at once: the hidden .exe counts as one.
- tools/render_mockup.py takes only html files and writes the png beside each.
- IdleMatch.pose_point POSES the man on screen: never call it during a bout (F2Play.warm does it before).
- PC3D.gd is at exactly 500 lines: anything new goes into PC3DKick / PC3DGround.
