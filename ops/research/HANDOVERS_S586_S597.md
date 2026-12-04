# Older handover blocks, S586 - S597 (moved out of NEXT_SESSION_PROMPT.md on 2026-12-04, S598)
Nothing here is read at session start. Search it when a session needs an old note.

## OLDER: S596 day-1 handover (2 Dec ~19:10) - kept for its notes; the 3 Dec block above wins

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S596_DIGEST.md` (every number).
The METHOD lines of the S595 / S594 pages below still hold. Weekly limit read 78% at 19:00 (resets Thu 3 Dec 14:00 UTC); Fable 97%:
console workers on Opus (`--model claude-opus-5-5`).

## FIRST MESSAGE: prototype v game (his S595 rule)
THE NEW FIGHT IS IN THE GAME .EXE since S596 (Builds/FightCamp.exe, 19:10, TITLE > NEW FIGHT): the page's rules + house bot
ported to GDScript (0 differences), his HUD (A + C's beat row), Mid start. The browser page stays the test bench for new rules.
Next .exe: when GODOTFIGHT2 lands (the men move, effects, knockdown count) - say when in the first message.

## S596 day-1 list (2 Dec)
1. HIS BOARD: Q-S294-369 (how the .exe fight plays) and Q-S294-367 (the page). Quote each answer, act on it.
2. DONE IN S596 (late): GODOTFIGHT2 collected (the men move, effects BEHIND the men, knockdown count), .exe re-exported 19:45
   and verified from the pack. FIGHT4MMA2 collected - bars still fail (teep line 71.7, grind 65, Sub man's place 19-32%, holds 0.8;
   docs/FIGHT4MMA2_RESULT.md section "What is still not right").
3. FIGHT4MMA3 RUNNING (tab "FIGHT4MMA3", brief ops/research/TASK_FIGHT4MMA3.md, result docs/FIGHT4MMA3_RESULT.md): the teep line (Boxer v Kicker 71.7), the grind line (Kicker v Sub man 65),
   the Sub man's way to the ground (own place 40%+), holds 1.0; then two FRESH critics (`TASK_MMACRIT3.md`, written); then KICKSPEC2 (`TASK_KICKSPEC2.md`, written - starts
   only after FIGHT4MMA3 is collected, same files).
3b. GODOTFIGHT3 DONE (1df189276, .exe 20:02): sounds + RINGSIDE / HIS PICKS panels, verified from the pack.
3c. Q-S294-370 ANSWERED "Yes, I play them": GODOTFIGHT4 DONE (7f1377ce8), GODOTFIGHT5 DONE (bb0e9feee): one verdict from the
   card fight's own judging (end panel = headline = result page, 28-28 "won on the tie-break"), the result page reads the card
   fight (rounds / cost / why / exchanges / numbers / punches, checked against the log), the versus page first. Main session
   added she / her for women's bouts (Fight4Kit.say, tests/fight4_she_test.gd). OPEN, seen in its stills:
   - the END PANEL shows an EMPTY RING on seed 572639102 (Lucy v Maria, 28-28, the last exchange a slipped body jab):
     re-rendered at 23:55 on the night's own dice (`natural`, no re-rolls) - STILL EMPTY, so it is not the still tool's
     retries. GODOTFIGHT4's bout (another seed) showed both men. Suspects: the slip run's last frame not loaded, or
     ring.idle(1) drawing only when ring.pace > 0 (fight4_career_still.gd no longer calls show.set_pace). That render ran
     with WOMENART1's edits half done in the checkout. CHECK on WOMENART1's stills / a career end panel after it lands;
     fix before the export. All GODOTFIGHT5 tests green (tape_versus, grey_reason, result_defects / tabs / marks,
     golden_path, fight4_career / screen / rules_match, fight4_she).
   - COLOURS: in the card fight his boxer is BLUE (fight4 draws the player blue), on the versus / headline / result pages
     she is RED (her booked corner). Decide: the card fight follows the booked corner (HUD names, bars; frames tinted or a
     second set) - fold into WOMENART1 (it renders the women's set anyway).
   - WHAT IT COST shows a man's body figure for Lucy (older than S596).
   THEN export (held .exe: 20:02) and WOMENART1 (TASK_WOMENART1.md): Lucy v Maria are drawn as the house men.
   DONE S596 02:13: WOMENART1 landed (women's set, colour = booked corner, end panel ring NOT empty in its stills), .exe exported,
   WHAT_TO_TRY G-I. LEFT (WOMENART2, ~25 min of renders, after TIPS1 frees ui files): the women's clinch (re-render, wider gap),
   blue's slipped cross, the 4 Close answers (runner stopped for low memory). KNOWN LIMIT, decided not now (Claude): the
   player's spot is always the same body (Priya's for women, the house man for men) whoever the career boxer is - a 2.5 h
   re-render each; wait for CARDART / HUDFX picks before spending it. Hand cards + beat-strip pictures still show men (CARDART4).
   GEMINI 4 NEON VIDEO CRITIC works through Antigravity (`agy -p ... --model gemini-4-neon-high`; the API key has no credit):
   ops/research/VIDEOCRITIC_FIGHT4_S596.md, 2.5/10; its bar-desync note was FALSE on frames - check its numbers.
   S596 08:30 STATE: weekly 88% (reset 16:00 local). LAST .EXE 05:25 (Builds/, built from the clean worktree
   E:\FightCamp\wt\s596_export - see memory reference_s596_clean_build_and_frame_caps): TIPS1, CARDFRAME1, THINKLIFE1+2,
   FILMANIM1 (men), HOLOHUD1. NOT YET IN AN .EXE: HOLOHUD2 (holo fix), GUARD2 (guardFade ON), THINKLIFE3 (5/10, step cut fixed,
   women's pre-bout frame). Next export once WOMENART2 lands (the women's red_clinch picture - the screen test's one failure).
   S596 12:20 UPDATE: HIS TURN IDEA (3 Dec, verbatim in TASK_TURNAP1.md: play a card, it resolves, play another until no
   action points or keep them, bank max 2 turns, a correct read takes the lead) -> TURNAP1 landed: 5 AP a turn, bank 10 (his
   "3 action points sound too little" - 3 fits only jab-cross; 5 is the only pace with styles 45-55), styles 54.8/48.8/46.5,
   early 34.5, think 52.8 v 43; MISS always-defend +4.5 and 31.8 s a round (bar 25); depth 6. Greybox proto/twohands/turnap.html
   (board button "TRY: your turn idea"). TURNAP2 c48 (counter -15 to defend, a face-down card +1 AP, the other man's turn at
   1.5x). .exe build of the turn = 2-3 sessions, only after he plays the greybox and depth 7.
   EXCHFLOW1 landed (919a5281e): chained punches 0 guard frames / 0 statue, walk home 4-26 px, glove-through-head 36 -> 0, critic
   2 -> 3 (return 2 -> 5); next: a combo scene from the layers for two landed punches in a row, Close renders for the missed jab,
   the trade glove check. THINKLIFE4 landed: idle 5 / feet 4 (bar 7 / 6) -> THINKLIFE5 c49 (feet travel, 4-5 marks, no shared
   snap home). tests/fight4_screen_test.gd split (tips -> tests/fight4_tips_check.gd, 444 lines).
   S596 10:20 UPDATE: WOMENART2 landed (533c7d18b, WOMEN_SET 266/266: hit takes, clinch, slipped cross, Close answers).
   GRAPPLEMAP4 landed (wrestler v sub 70 -> 56, the Back 1 -> 5%, Turtle cut; MMACRIT5 depth A 6.5 / B 6, bar 7) ->
   GRAPPLEMAP5 c45 (their shared core: guard is a fight, counters cost stamina, Pull Guard has a price, dead ways cut; MMACRIT6).
   .EXE REBUILD in progress in the clean worktree (moved to main 95ae6a899, re-import of the re-rendered women's set, then the 4
   fight tests, then export) - it carries HOLOHUD2, GUARD2, THINKLIFE3, FEINTANY2, outBody, WOMENART2.
   RUNNING (tabs, each writes docs/<ID>_RESULT.md ending "<ID> DONE"; close a tab only at its idle prompt): PLANWATCH5 c31,
   BODYDRAIN1 c43, SETUP3 c42 (the mark with a plain control on outBody), GRAPPLEMAP5 c45 (+ MMACRIT6 critics),
   THINKLIFE4 c41, EXCHFLOW1 c44 (chained punches without the statue wait, no snap to stance, no glove through a head). LANDED this morning: FILMANIM1, THINKLIFE2, THINKLIFE3 (our frame critic tools/video_critic_frames.py),
   HOLOHUD1+2, GUARD2, GRAPPLEMAP2+3, MMACRIT4 (A 6 / B 5), SETUP2 (MARK stays OFF; waits on FIGHT4BAL1, then crit 20 / pen 15).
   FEINTANY2 ON + outBody ON committed (09:50, match tests PASS) - both NOT YET IN AN .EXE. NEXT for a free tab: BODYDRAIN1 (MECHMINE1 seats), the exchange's gloves through heads + snap
   back to stance (THINKLIFE3 sec 6.5), commit the untracked scripts/**/*.gd.uid files. Video critic: agy gone, Gemini 402 -
   use tools/video_critic_frames.py.
   HIS IDEA (3 Dec, unanswered): a REAL-TIME fight on a timeline, cards played any time with energy that refills. Claude: yes
   with wind-ups shown on the timeline, slow-down while his wind-up shows, a pause key; test page first. Asked him.
3g. Q-S294-367 'Needs changes': "remove the bars and put the holo gfighter and link the numbers to head and body" ->
   HOLOHUD1 (TASK_HOLOHUD1.md, written): the .exe fight's HEAD / BODY bars become the holo fighter (holo_f / holo_m) with
   the numbers linked to head and body; also the result page's male holo for Lucy. Launch after WOMENART1 lands.
   HE PLAYED THE 20:02 .exe (3 Dec): "your tooltips are crap they hinder things and visually shit" (Godot's default grey
   tooltip over the other cards) -> TIPS1 (TASK_TIPS1.md): our own hover panel, above the hand, numbers first.
   HIS ASK (3 Dec): "you need a log to see how imy head took so much damage in such short time" -> FIGHTLOG1
   (TASK_FIGHTLOG1.md): a FIGHT LOG panel (every exchange, damage, both men after) + the hits on the HEAD hover.
   HIS ASK (3 Dec): "the fighters do need to be alive when player things maybe let exchange some punches showcase you
   blender/cascadeur skills" -> THINKLIFE1 (TASK_THINKLIFE1.md): a think loop (bounce, paw, feint, short shadow exchanges
   that never land), men's + women's sets. After WOMENART1, beside TIPS1 (different files).
   PLANWATCH3 LANDED (docs/PLANWATCH3_RESULT.md): the plan is worth 23.5 for a young fighter (skill 0.5) and 9.8 at 0.9 - both PASS;
   but one plan per style still beats the field 62-70% below skill ~0.85 (FAIL) and scouting punishes a repeater only 5 more (FAIL).
   NEXT (before critics, its own rec 1; brief TASK_PLANWATCH4.md, next free seat): PLANWATCH4 = the same meta with every AI corner scouting at 0.8, bar 'no plan over 60%
   v a scouting field over 15 bouts'. Critics (TASK_PLANCRIT2) only after that passes. Owner question on the tycoon loop on the board.
   FEINTANY1 LANDED OFF (docs/FEINTANY1_RESULT.md): bots fake the FIRST card 80-86% (bar 70) - a later fake has half the payoff.
   Its fix to probe: a fake does not count against the 3-punch limit (FEINTANY2, after GUARD2). HUDFX1 launched S596 (tab c18). AFTER IT: GUARD2 (TASK_GUARD2.md; owner 'a gurd can be used with 2punches at most ? why ?
   it is so restrictive'): lead-hand-only Guard / guardHit / guardFade measured v guardP 2; least restrictive that passes.
   GRAPPLEMAP2 (TASK_GRAPPLEMAP2.md; GRAPPLEMAP1 = S541 reader + BJJ slice + 2D pictures in proto/grapplemap/; owner "maybe this can help for structuring card moves https://eel.is/GrappleMap/index.html",
   "maybe if they are interact"): the ground + clinch as a map of positions, each card a way out of where you stand (public-domain
   graph); AFTER FIGHT4MMA4 is collected, before MMACRIT4's critics read the ground.
   MECHMINE1 (owner "it doesn't look like you used your creativity enough, there are so many strategy, board, tabletop, card games
   to find mechanism and reform them"): Kalli SQ357 + Dola SQ358 answers due (MECHMINE1_BRIEF_*.md) + MECHMINE1_CLAUDE.md -> merge,
   top 5 probed on both bots (a console worker brief), critics balance + depth. BODYDRAIN1 WAITS for it (wound cards / winded
   stacks may replace it).
   AFTER GUARD2: BODYDRAIN1 (TASK_BODYDRAIN1.md; owner "shouldnt there be ? or at lkeast as a critical hit effect"): body punches take
   stamina for every style (crit drain for all / every landed body punch / + rocking head crit), no stun-lock bar.
   Order in scripts/ui/fight4: WOMENART1 -> TIPS1 (+ THINKLIFE1 beside) -> FIGHTLOG1 -> HOLOHUD1 -> CARDFRAME1 (CARDART4 runs beside, pictures only).
3h. HIS ASK (3 Dec, playing the .exe): "i think you should be able to select fake any punch what do you think ?" Claude:
   yes, any punch but the last, once a round, IF the probe passes -> FEINTANY1 (TASK_FEINTANY1.md): probe on both bots first
   (rules only - can run beside WOMENART1), the .exe slot pick after TIPS1. NEXT FREE SEAT, before CARDART4.
3e. HIS RULE (S596): "first you make them then you play them and then you rate the fun" - the MMA rules are not playable,
   so MMACRIT4 (after FIGHT4MMA4) scores BALANCE + DEPTH only (copy TASK_MMACRIT3.md, drop PLAY); never quote a fun number
   for an unbuilt mechanic (CLAUDE.md, CRITIC_PACK.md updated).
3d. FIGHT4MMA3 DONE (f7f789cdd). MMACRIT3 A + B DONE (balance risk 7 / 6, depth 6 / 6). FIGHT4MMA4 RUNNING (tab "FIGHT4MMA4",
   TASK_FIGHT4MMA4.md) from both "to 10" lists (A: one Trade button, the hold slips when not squeezed,
   balance with bot.plan:0 as control, clinch 3, Stand Up from Guard). Then KICKSPEC2 (TASK_KICKSPEC2.md).
3f. HIS ASK (S596): "i want real on the cards . check how hearthstone and other card games have nice art on their cards".
   Study done (ops/research/CARDART_STUDY_S596.md): the picture IS the card, 2-4 numbers in fixed corners, name banner, frame
   colour = family. CARDART3 DONE by the main session (ops/research/CARDART3_RESULT.md): Jab / Guard / Feint painted from our
   rig, three card looks on the board - Q-S294-371 (A window / B full art / C framed; my pick B). On his pick: paint the other
   17 cards the same way, then a worker builds the frame in scripts/ui/fight4.
   HE PICKED B (Q-S294-371 'B: full art') -> CARDFRAME1 (TASK_CARDFRAME1.md) after CARDART4 + HOLOHUD1.
   CARDART4 (TASK_CARDART4.md, written): the other 17 paintings - the frame pick does not change them; launch on the next
   free seat.
4. COLLECT PLANWATCH3 (tab "PLANWATCH3", `docs/PLANWATCH3_RESULT.md`): if its bars pass, two FRESH critics (`TASK_PLANCRIT2.md`).
5. THE WRESTLING PAIRS: the three owned takes now meet on our rig (`tools/kick_sheet.gd vflip=1 align=1`, assets/anim/grapple/,
   sheets on the review board). Nothing plays them yet: they become the page's takedown / throw pictures the day the MMA fight
   reaches a page.
6. HELD as before: SILKBODY1 / IRONFIX1 (fight4 balance, after PLANWATCH3), FEINT3, ROADCRIT2.

## State at the end of S596
- Godot: scripts/rules/fight4/ (8 files, GODOTFIGHT1A), scripts/ui/fight4/ (10 files, GODOTFIGHT1B), scenes/fight4/Fight4.tscn,
  assets/fight4/ (5.7 MB). Tests: fight4_rules_match + fight4_screen are in tools/run_tests.sh (nightly); fight4_rules_edge and
  fight4_bot_match (199 s whole, `-- quick=1` 40 s) run by name after a rules change. Fixtures tests/fixtures/fight4/ (set startlong =
  the old Long start; dump: `node proto/twohands/tools/fight4_dump.mjs set=all` after ANY rules change, then the match tests).
- Page: fight4.html v0.596.2 (Mid default, round-2 row fix); fight4_check 122; fight4m_check 121 (+ whatever FIGHT4MMA2 adds).
- A RULES CHANGE NOW HAS TWO HOMES: fight4_rules.mjs AND scripts/rules/fight4/ - change both, re-dump, the match tests at 0.

# S596 handover (written 2026-12-02 ~14:40, S595 - Fable 5.2, handed over at 570k context)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S595_DIGEST.md` (his seven lines
and what each became, the traps). The METHOD lines of the S595 / S594 / S593 / S592 / S591 pages below still hold.
FABLE'S WEEKLY LIMIT WAS AT 93% (resets Thu 3 Dec 16:00): console workers and critics on Opus (`--model claude-opus-5-5`).

## METHOD (S597, NARRATE6 critic, 2nd red round 6/10: WHY 5, SOFA 5): THE NARRATOR'S WHY COMES FROM THE RULES, NOT FROM THE LOG. narrate4.js guessed causes from the event log after the fact (empty "got through", wrong causes, tiredness never named) and the compact booth measured ~16 px caps while the result said 30. The rules engine writes a `cause` record where the roll is made; the narrator only words it; sizes are proven in the DOM. No new guessing layer in narrate4.js / F4Narrate*.gd before NARRATE7 (ops/research/TASK_NARRATE7.md: audit first) is scored.
## METHOD (S596, NATURAL - owner "make the animations more natural", "i wnat more punch on the hits and reactions"): THE FIGHT PICTURES ARE FIXED IN THE TAKES AND THE RENDERS, NOT THE ORDER. EXCHFLOW1+2 (5 critic rounds) held overall 3/10: contact, reaction size, snaps and Close leans are in the pictures. No new ordering / cut / timer layer in Fight4Ring / Fight4Show / Fight4Life for naturalness; the bought Animo takes go through Cascadeur Indie first. Plan: ops/research/NATURAL_SCOPE_S596.md (CASCREFINE1 now, then NATURAL1 contact, NATURAL2 reactions by damage, THINKLIFE6).
## METHOD (S596, THINKLIFE3): THE WAITING FIGHTERS ARE FIXED IN THE TAKES, NOT THE SCHEDULE. Three rounds of when-to-step / react / settle moved idle life 4 -> 3 -> 5/10 (our frame critic tools/video_critic_frames.py); feet and ground stayed 3/10: feet planted for seconds, only the hips sway, boots float over shadows, every beat starts on one home pose. No new beat / timer / offset layer in Fight4Life / Fight4Ring before THINKLIFE4 (re-authored loop takes: IK-pinned feet, knee bend, heel lift, toe bounce) is scored.
## METHOD (S596, MMACRIT4 on GRAPPLEMAP2): A GROUND ANSWER MUST BE A WAY ON THE MAP, NOT A LOOKUP. Critic A depth 6 (subs 4), critic B depth 5: Defend / Block answers make the ground a table; both put "one named counter-way per way" first (Mount <- Bridge / Knee In, Arm Lock <- Hide the arm, Recover Guard <- Crossface). No number tuning of the map before the counter-ways are built (GRAPPLEMAP3 redirected, TASK_GRAPPLEMAP3.md REDIRECT).
## METHOD (S596 HUD + effects): owner "your visual effects are not so good , what are we missing ?", "i dont like this" (the
after-exchange screen), "the hud needs to be slicker" -> ops/research/HUDFX_SCOPE_S596.md. No new visual layer in scripts/ui/fight4
until HUDFX1's mock-ups are picked; TIPS1 / HOLOHUD1 / CARDFRAME1 / FIGHTLOG1 take their LOOK from the pick. HUDFX1 = next free seat.

## METHOD (S595, PLANWATCH2): A FIGHTER WHO ANSWERS EVERYTHING HIMSELF LEAVES THE PLAN ABOUT 6 POINTS (target 30). The player's skill lives in the CORNER (coach cards +11, calls +7.5 chosen well, the opener told +5); the plan can only weigh much for a fighter who does not yet think for himself. No plan page before PLANWATCH3 has measured the plan by experience and two fresh critics score 8 / 8.
## METHOD (S595, CORNER3): THE SIZE OF A BONUS IS A LEVER BEFORE THE CHOICE OF IT. The body pick's breath was a solved pick (always-body 56-57%) hidden by a house corner that never took it; a house corner that took it fully pushed early endings to 45%. Read the fixed picks AND the early endings on both bots before a corner rule goes ON.
## METHOD (S595, KICKSPEC1, his idea): A SPECIAL MOVE IS WORTH WHAT THE ANSWERS TO IT ARE. A long punch for the kicker fed the boxer's slip-and-counter (no better); the same punch as a FAKED KICK (slip / roll do nothing, kick answers are the wrong read, only Block high stops it) took boxer v kicker 62 -> 56. Each style needs three cards it can use where it fights.

## AFTER THE HANDOVER, SAME DAY (his words, in order - these outrank the list below)
- "i am aconfused , when are we going to actually build the game ? , we arte not releasing and html game right ?" THE BROWSER PAGE IS A
  TEST BENCH; THE GAME IS THE GODOT .EXE. The last .exe is from 25 Nov; the weekly build had lapsed unannounced. Say in the FIRST
  message of every session what is prototype and what is game, and when the next .exe lands.
- He asked for a rating (given: fight prototype 5.5 / 10, as a game 3 / 10; balance 7, depth 6, clarity 6, look 4.5) and for HUD ideas.
  Three mock-ups at 1920x945 (`ops/previews/s595_hud/a_broadcast.png`, `b_arcade.png`, `c_corner.png`; `make_hud.py` rebuilds them;
  review board + map frame s595_hud). HIS PICK: "ok" to "A as the base, with C's beat-by-beat row" = the ring fills the top, a TV score
  bug, a name plate a man at the ring's edges (HEAD, BODY bars; STAMINA, GUARD as word + number), the last exchange beat by beat for
  BOTH men with the cards' pictures, the hand along the bottom. Every value a WORD and a NUMBER ("wtf is this" on the speed dots).
- DECIDED (Claude, developer; he did not answer "start the Godot build now?" - do not ask again, say it as the plan): S596 STARTS THE
  GODOT BUILD OF THE FIGHT with that HUD. Order: (1) one combined mock-up A + C's beat row for his eye (make_hud.py), in parallel
  (2) `fight4_rules.mjs` (312 lines) ported to a pure GDScript rule module + a test that plays the same seeded bouts as the JS and
  must match line for line (a JS run dumps the log to a fixture); (3) the fight screen as ONE Godot scene on that HUD, using the
  card art and the pair / layer pictures as they are; (4) `sh tools/export.sh`, an .exe he plays. Files under 500 lines. The page
  stays for trying new rules (kicks, the plan idea) - items 2-8 below go on beside the build, never instead of it.
- "i think fighters should start at middle position not long" -> item 0 below (the `startD` switch, to measure, then the default).

## S596: DO THESE FIRST
00. THE PAGE SERVER (8797) IS A HIDDEN SCHEDULED TASK NOW: "FightCamp Page Server" (S595, his "Yes, make it" after an empty ring:
   "where is the fighters" - the server had run in a terminal window that got closed). Definition `ops/Tools/page_server_task.xml` (a copy
   of the ops board's: logon, boot, every 5 minutes, IgnoreNew). Down? `Start-ScheduledTask -TaskName "FightCamp Page Server"`. Never
   start `serve.py 8797` in a terminal tab again (the port would be taken). The page also says so in the ring when pictures cannot load.
   New test with the pictures ON: `python proto/twohands/tools/fight4_page_ring.py <out> 40 31 [tune]` (the ring is never empty).
0. HIS LINE AFTER THE HANDOVER (he played v0.595.3): "i think fighters should start at middle position not long". Built as a switch,
   `startD` (3 = Long, today; 2 = Mid), v0.595.4, try link http://127.0.0.1:8797/fight4.html?tune=startD:2 (page test 3 bouts, 0
   errors). NOT the default: the PC was RED on memory, nothing was measured. FIRST JOB when the watchdog is not RED: 4 seeds on
   both bots (`node proto/twohands/core/fight4_sim.mjs n=30 seed=30..33 level=1|2 lines=0 tune=startD:2`, base = the CORNER3
   adopted arm in `ops/research/CORNER3_S595.md`) + the habits (`fight4_habits.mjs n=80 seed=30 tune=startD:2`). If the bars hold,
   make 2 the default BEFORE PLANWATCH3 is launched (defaults freeze while it runs) and tell him the numbers; expect Iron up,
   Silk down (in the one logged bout Silk spent his first move stepping back to Long). `fight4_check` is 122.
1. THE PC WAS RED ON MEMORY (96-97% beside ArcheAge) when S595 ended: watchdog first. Seven finished console workers hold about
   3 GB (the safety check refuses stopping them by PID - only he can close their windows; say it once, not every message).
2. LAUNCH PLANWATCH3 the moment the watchdog is not RED (brief `ops/research/TASK_PLANWATCH3.md`, committed):
   `powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\claude_cm.ps1 --model claude-opus-5-5 --permission-mode auto
   "Read ops/research/WORKER_S566.md first, then do ops/research/TASK_PLANWATCH3.md. Commit by pathspec, push, last line
   PLANWATCH3 DONE in docs/PLANWATCH3_RESULT.md."` through run_in_terminal. While it runs: NO fight4 DEFAULT change (a new OFF
   switch is safe). After it: two FRESH critics (`TASK_PLANCRIT2.md`, written) only if its bars pass.
3. COLLECT ARENA FIGHT4MMA1 (chat https://arena.ai/agent/01a235f9-9e5e-7cb8-b539-3b1a1710e1b5 in the built-in pane; branch
   `arena/1710e1b5-fightcamp-lean-lite` on FightCamp-Lean-lite - not pushed at 14:20). It stalled twice in S595 (stopped with
   no change; "Something went wrong" -> Reconnect); read the page's leaf text (`main *` with no children), not innerText. If it
   is dead again: a NEW chat with the same prompt (`python ops/Tools/lite_mirror.py --lean push` first), or an Opus console
   worker. Collect: three sides from git, `git merge-file`, `node --check`, `fight4m_check`, its `fight4_check` count is 113 on
   its branch and 120 on main (it must not touch fight4 files). Then two FRESH critics: `TASK_MMACRIT2.md` (written).
4. KICKSPEC1 (his idea; `ops/research/KICKSPEC1_S595.md`): run the Superman Punch ALONE in the whole fight
   (`E:\FightCamp\wt_tmp\KICKSPEC1\v2`: `node fight4m_sim.mjs n=15 seed=41 lines=1 tune=spec:1,spin.cost:99`, seeds 41-44, two
   at a time) - does kicker v wrestler come back from 35 to 42? Then put `sup` (line `fake`) onto Arena's revised
   `fight4m_rules.mjs` as an OFF switch `spec`, re-measure there, and give the critics the table. Ask the same of the other
   three styles: three cards each that work where he fights.
5. THE KICK CLIPS: 19 Mixamo FBX he already owned sit UNTRACKED in `assets/anim/kicks/` and `assets/anim/grapple/` (table:
   `ops/research/KICKCLIPS1_BATCH.md`). With his game closed (`tasklist | grep -i archeage`) play each on our fighter
   (`tools/kick_probe.gd`, the pics2d kick route), open the stills, name the bad ones, commit only the good ones with a
   CREDITS line. No sprawl or ground hold exists on Mixamo (the known wall: `topics/ground.md`, `BJJ_SOURCES_S334.md`).
6. HIS EYE, not answered: the uppercut card `ops/previews/s591_cardart/picks2/upper_s595b.png` (elbow lowered; wire to
   `proto/twohands/img/cards/upper.webp` on his yes - do not ask again), the effects sheet (FX2), Q-S294-367 (how the fight plays).
7. FIGHT4 BALANCE, after PLANWATCH3 (defaults are frozen while it runs): re-read the habits on the new corner
   (`node proto/twohands/core/fight4_habits.mjs n=80 seed=30`); SILKBODY1 = Silk's body jab first + check hook at Mid (65.5% as a
   plan; "after the body punch" +10 crit and a low block that leaves the head); IRONFIX1 (Iron 45 on the one-step bot).
8. HELD as before: RUNDESIGN2's critics and FEINT3, until the plan world settles.

## State at the end of S595
- fight4.html v0.595.3 (c22983254 is the last commit of the session's work before the wrap-up): FX2 effects, CORNER3 ON
  (`cornerBreathN 5, cornerSmart 10, cornerLow 50`), FIGHT4PIC5's 175 re-cut runs. `fight4_check` 120; page play 1920x945 8
  bouts 0 errors; corner test both sizes ok. Balance (all ON, 4 seeds): 48.5 / 45.2 / 56.5 and 50.0 / 49.2 / 50.8.
- The fight4m rules on main are untouched (Arena's revision is not in). KICKSPEC1's cards live only in the scratch copy.
- Godot game untouched: no export. `E:\FightCamp\downloads\mixamo_s595` holds the staged copies.
- Board: Q-S294-367 open; Q-S294-368 answered ("Yes, download it" - nothing had to be downloaded).

# S595 handover (written 2026-12-02 ~13:20, S594 - Opus 5.5, handed over at 633k context)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S594_DIGEST.md` (every number).
The METHOD lines of the S593 / S592 / S591 pages below still hold.

## METHOD (S594, PLANWATCH1): A PLAN WITH A FIXED DEFENCE PER RANGE IS SOLVABLE. Silk / Ghost plans beat the whole field 74-75%; the fighter answering by his own look-ahead cuts the same plans to 56-59%. The plan writes the LEADS per range and the when line; the fighter answers; the feet are his and the corner's. No plan-page work before PLANWATCH2 passes its bars and two fresh critics score 8 / 8.
## METHOD (S594): NUMBERS FROM A LEAKY BOT ARE NOT THE GAME'S. `cloneG` shared `G.hab`: the look-ahead counted its own plans as real feints, so S593's feint / clinch tables were wrong. After any bot or habit fix, re-run the 4-seed table before trusting an earlier verdict.
## METHOD (S594): THE LIVE RULES RUN AHEAD OF THE PAGE. Anything the HUD shows about this exchange (feint spent, holds) is counted from the log lines as PLAYED, never read from G.f (it would give a bot's feint away before the answer).
## DIRECTION (his words, S594): plan the fight per range from the cards, watch it, call distance from the corner a few times a round, the big moments as a short coach card play (deckbuilder); his corner scouts yours (no hidden cheat); a hidden best plan per matchup that TRAINING moves ("mad games tycoon ... perfect combination"). Q-S294-366: "Probe it first". The turn-by-turn duel becomes the big-moment play.

## S595: DO THESE FIRST
1. HIS BOARD: Q-S294-367 (play the new fight, v0.594.6 now - the question says .5). Quote it, act on it.
2. COLLECT (each result page whole, every picture opened):
   - PLANWATCH2 (tab "PLANWATCH2 worker", `docs/PLANWATCH2_RESULT.md`): the fighter answers, feet out of the rows, coach cards that
     last the round and change the fight, the Tycoon fit (does the best plan move when a stat grows?). If its bars pass (no plan
     over 60, calls +3, cards 5-15, scouting 10): two FRESH critics (CRITIC_PACK first, one code-checked, 10/10 drawings). If not:
     cut what stays dead (calls?) and say so to him.
   - FIGHT4PIC5 (tab "FIGHT4PIC5 worker", `docs/FIGHT4PIC5_RESULT.md`): open the five before / after sheets.
   - Arena FIGHT4MMA1 (chat 01a235f9 in the built-in pane, branch `arena/1710e1b5-fightcamp-lean-lite` on FightCamp-Lean-lite,
     relayed to an arena/* PR here): three sides from git, `git merge-file`, `node --check`, `fight4m_check`, then two FRESH critics.
     Close the Arena tab after.
3. HELD until PLANWATCH2: RUNDESIGN2's two critics (its own section 6 is the brief; the plan fit may be the bigger lever the road
   needs - RUNDESIGN2: a good habit gets 92% of best play, Iron has no lever), and FEINT3 (critic lists A and B: bots feint 1-2 a
   round when the defender slips a lot - today 0.1 a bout; a move for the held man; holds per bout with falling odds; one style
   twist each). In the plan world these become plan lines and coach cards - re-read them there.
4. SMALL: the auto corner (`cornerAuto`) still picks body 0.2 a bout - make it pick body when the breath pays (Iron); the remade
   uppercut card on the review board (his eye; `picks2/upper_s594.png` -> `img/cards/upper.webp` on his yes); the lead hook card
   needs a pose from our animation (text edits cannot bend the arm); no overhand take exists.

## State at the end of S594
- fight4.html v0.594.6 (cf960b7b4): CARDHUD1's screen; Feint + survival clinch + FEINT2 part ON; Silk speed 7; corner breath ON;
  the pack's answers at Long / Mid / Close; check 113; page tests green. Balance (all ON, s32): 50 / 48 / 52, pairs 48-53; seed 33
  before FEINT2 had Silk v Iron 65 - run the 4-seed table once more before any new rule.
- OFF switches built: feintHalf, feintAgain (cheap feints gave Ghost 60 on the feinter habit), BOT.coast / BOT.shell (PERSONA2:
  a tell is worth something only to a reader who can see it - on the page first).
- Godot game untouched: no export. Four finished workers from S593 may still hold memory (the safety check refused stopping
  them by PID); his machine read GREEN all session.
- Tool notes: the Lean lite mirror is `python ops/Tools/lite_mirror.py --lean push`; `fight4_page_answers.py` knows Close now.

# S594 handover (written 2026-12-02 08:30, S593 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S593_DIGEST.md` (his eight
lines and what each became, the traps). The METHOD lines of the S592 and S591 pages below still hold.

## METHOD (S593, his marks): CARD ART = OUR RIG'S POSE, RESTYLED WITH NO REFERENCE IMAGE. The jab reference image made Ludo copy a jab on every repaint (5 failed rear-hook rounds). Render the arm shape from our rig (pics2d_anim.gd south=blue yaw=-20 set=e), restyle with `ludo image edit --image-type generic` and NO `--reference-image`, then a second edit naming who is hit. Never a sixth round on the same source.
## METHOD (S593): FIGHT MOMENTS ARE EFFECTS AND ICONS, NOT SENTENCES ("deckbuilding games ... do not use the text like that") - proto/twohands/fx.js.
## WORKERS: launch console workers with `ops\Tools\claude_cm.ps1` through run_in_terminal as always; if the auto-mode check refuses, tell him in one line and ask - never send him a command to run (S593: "you opened console windows on the previous session").

## S594: DO THESE FIRST
1. COLLECT: ANSWERPICS1 (tab "ANSWERPICS1 worker"; `docs/ANSWERPICS1_RESULT.md`; it owns `fight4.html` + `version.js`,
   uncommitted edits were in the tree at S593's end), MMACRIT1-B (tab "MMACRIT1-B critic"; with A's 6/5 -> FIGHT4MMA1 =
   the map revised), RUNDESIGN2 (tab "RUNDESIGN2 worker"; `docs/RUNDESIGN2_RESULT.md`; then two FRESH critics).
   Close each finished tab (`stop_terminal_tab close`): ~0.5 GB each; he plays ArcheAge beside us.
2. THE FIGHT PAGE IN ONE PASS (after ANSWERPICS1): `ops/research/FIGHT4CLEAR1_S593.md` (speed pips on every card,
   punches not thrown greyed "stopped", a trade as one beat with the faster punch first, the lead's cause as an effect, no
   word "answer", the press window named by its real cause) + FX1 (`fx.js` moments) + the beat box of mock-up v3 +
   turn ON `feint:1,feintOpen:2,feintCap:1` and `clinchLead:0,clinchNoBack:2,clinchBack:3,clinchHead:4,holdWarn:3`
   (`docs/FEINT1_RESULT.md`) with a Feint card for the player and the referee's warning / point as effects. A version
   line + changelog; play it in Edge at 1920x945 like a player; then two fresh critics on feint + clinch (8/8).
3. His board question Q-S294-365 (mock-up v3: build it like this?) - quote his answer.
4. CARDPOSE2 (tried again at S593's end, `E:/FightCamp/tmp/cards3/sheet.png`): the LEAD HOOK in our clip swings high
   and wide over the top at every moment (-0.20 .. 0.0 s) - an animation fix, not a card fix. The UPPERCUT render at -0.04 s
   (yaw -20, set e) is good (Silk crouched in, glove rising under the chin) but the no-reference restyle leans him back and
   makes Iron a head taller (rawg/upper2-*, 2 rounds) - next: crop tighter on the arm and chin, or restyle with a hard
   'his upper body leans FORWARD into the punch' line. No OVERHAND take exists (pics2d_anim_more.gd: the page borrows the
   rear hook) - the overhand card waits for an overhand animation.
5. The roll at half size is rendered in `E:/FightCamp/wt_tmp/ROLLHALF/` (Mid reads, Close overlaps): merge into
   img/anim + img/layers with anim_web.py + layers_cut.py once the page is free; Close needs the Philly lean out.

## State at the end of S593
- `fight4.html` untouched by S593 (ANSWERPICS1's). Rules: FEINT1 + CLINCH2 switches OFF; Arena's stVal / breathVal OFF.
  `fight4_check` 105 ok; no-tune sim identical to S592.
- Godot game untouched: no export.

# S593 handover (written 2026-12-02 05:40, S592 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S592_DIGEST.md` (what was
collected, what is running, the read-the-first-punch table, the traps). The METHOD lines of the S592 and S591 pages below
still hold.

## METHOD (S592, his marks): A PUNCH THAT LANDS IS SEEN LANDING. In our own contact frames the hit man still holds his guard, so a repaint that keeps the pose shows a blocked punch ("wtf is this it doesnt connec"). Card art of a landed punch = the puncher's pose from our frame, the hit man's guard opened in words (`ops/previews/s591_cardart/repaint_connect.py`); check the whole set for it before a sheet goes to him.

## HIS WORDS (2 Dec): the fight - "Good, keep going" (Q-S294-363). Kicks, wrestling and submissions are his call (S591): do not ask again.
FABLE'S WEEKLY LIMIT WAS AT 88% at 05:35 on 2 Dec (it resets Thursday 3 Dec 16:00): console workers and critics run on
Opus (`--model claude-opus-5-5`) until then. Kalli, John and Maria are OUT until Thursday 3 Dec.

## S593: DO THESE FIRST
1. HIS ANSWERS: Q-S294-364 ("Fight page with picture cards and a new HUD ... Build it like this?", mock-up
   `ops/previews/s591_cardart/mock/fight_screen_v2.png`) and any mark on the new card sheet
   (`ops/previews/s591_cardart/sheetC/cards_that_land.png`, review board + map frame `s592_cards`: nine head punches with
   the glove on the face). On "Yes, build it": the picks in `picks2/` (and `cards/` for the cards with no head punch) to
   `proto/twohands/img/cards/` as webp, then CARDHUD1 on `fight4.html` - AFTER ANSWERPICS1 has landed (it owns the page).
   A card he marks: `python repaint_connect.py <card>` (4 new takes in `connect/`), open each at full size.
2. COLLECT (each result page whole, every picture opened):
   - ANSWERPICS1 (tab "ANSWERPICS1 worker"; `docs/ANSWERPICS1_RESULT.md`): slips and blocks at Long and Mid from the bought
     pack on the page. Open its six contact shots; run `fight4_page_play.py <out> 1920 945 250 31`; say the new version
     line to him.
   - ROADCRIT1-A (tab "ROADCRIT1-A critic"; `ops/research/ROADCRIT1_A.md`) beside ROADCRIT1-B (DONE: balance risk 4,
     the week 5 / 6, the road 6 / 7). Under 8: RUNDESIGN2 = the map revised by both lists (B's nine are in its page;
     first: a hurt not rested gets worse, the first bout before the first week, DANGEROUS does not skip a bout), then two
     FRESH critics again. It reaches his board only at 8 / 8.
   - MMACRIT1-A (tab "MMACRIT1-A critic"; `ops/research/MMACRIT1_A.md`). MMACRIT1-B was NOT launched: launch it
     (`ops\Tools\claude_cm.ps1 --model claude-opus-5-5 --permission-mode auto "You are critic B of
     ops/research/TASK_MMACRIT1.md ..."` through run_in_terminal, as the S592 lines in the digest). At 8 / 8: kicks first
     on a page; under: FIGHT4MMA1 = the map revised.
   - Arena FIGHT4ST1 (chat 01a234cc in the built-in pane, branch `arena/ea734832-fightcamp-lean-lite` on the lite
     mirror; `start` prints its PR): collect as POS1 was - `git fetch --no-write-fetch-head origin
     refs/pull/<n>/head:refs/remotes/origin/pr<n>`, the three sides of each changed file from git (`git show`), `git
     merge-file`, `node --check`, `fight4_check` (105), the no-tune sim identical before and after, then its best switch
     re-read on the day's rules.
3. THE ROLL from the pack: re-bake at half size and render (`docs/ANIMOANS1_RESULT.md` section 1 and 3:
   `takes=Bend_At_Waist amount=0.5`, then `ans=roll:Bend_At_Waist_a50`), only with his game closed (`tasklist | grep -i
   archeage`); then the answers at Close (the Philly lean taken out in the bake).
4. THE MAN WHO READS THE FIRST PUNCH (53%; Silk v Iron 64): a bot setting does not close it (`genR` 8 / -1, `see` 8:
   50-51, the pressure fighter 36-39 - table in the digest). What is left is a rule or a card (a feint: the punch shown is
   not the punch thrown; or the right read paying less on the FIRST punch). A design item: probe first, one-rep trial,
   then two critics. Not started.
5. STILL OPEN from the pages below: the Step back counter on the stepping bot, the corner's third pick, jab against
   jab in a trade (the glove as its own layer), PERSONA1's rest, the fight's own two critics (FIGHT4CRIT).

## State at the end of S592
- `fight4.html` is v0.591.10 as S591 left it (ANSWERPICS1 will add v0.592.n). `fight4_check` 105. Rules unchanged.
  New OFF bot switches from Arena: `posSample`, `posNext`, `posTurn` (blocked: the no-steps man 50 -> 48, bar 42).
- New tools: `ops/previews/s591_cardart/repaint_connect.py` (not in git, like the folder); briefs `TASK_MMACRIT1.md`,
  `TASK_ROADCRIT1.md`, `TASK_ANSWERPICS1.md`.
- THE PC: memory 91-99% beside his game all session; the workers wait on a RED watchdog by their briefs. Before a render
  of your own read the watchdog on its own line. Close a finished worker's tab (`stop_terminal_tab close`): each holds
  about 0.5 GB.
- The Godot game was not touched: no export this session.

# S592 handover (written 2026-12-02 01:00, S591 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S591_DIGEST.md` (his
fifteen lines in order and what each became). The page server 8797 comes back by itself (else
`python proto/cardgame/serve.py 8797 twohands` in a terminal tab). The METHOD lines of the S591 page below still hold.

## METHOD (S591, measured): A PICTURE OF A MOVE COMES FROM OUR OWN POSE, NEVER FROM WORDS. Text prompts cannot draw a hook or an uppercut (two batches; his word: "these are terrible"). Card art = our contact frame repainted (`ops/previews/s591_cardart/repaint.py`).
## METHOD (S591, his words): ON A CARD A CHANCE IS "-10% to hit", A ROLL IS "rolled N, needed M or less", A COST IS ITS CHIP. No sentence that explains a rule ("this is not how games explaint things you do not need to spell it outlike that"): the tooltip holds it.

## HIS VERDICT AND SCOPE (2 Dec): "fight is not that bad , but i want to see it with kicks and wrestle and submisions , you can start both"
Kicks, wrestling and submissions in the fight are HIS call: do not ask again. "both" = the card art and the design
behind the fight. Kalli, John and Maria are OUT until Thursday 3 Dec (`start` prints SEATS OUT): say nothing about them.

## S592: DO THESE FIRST
1. HIS EYES on what was sent last (review board, S591): the fight-screen mock-up `ops/previews/s591_cardart/mock/
   fight_screen.png` (picture cards + a new HUD) and the repainted card set (`sheetR1`, `sheetR2`). He has not answered.
   If he likes the direction: copy the picks to `proto/twohands/img/cards/` (webp) and build the card layout and the HUD
   on `fight4.html`. Rejects by eye: stiff-v1, over-v2, bhook-v1, rhook-v2 (the men swapped sides), upper-v2 (no vest);
   `python repaint.py <card>` after deleting its two files in `cards/` remakes one. `trade` has no pose of ours (the
   text take `set/trade-v1.png` stands in). Ludo: about 548 credits, plan to ~11 Dec.
2. THREE WORKERS ARE DONE AND NOT COLLECTED (read each result page whole, open its pictures, then act):
   - ANIMOANS1 `docs/ANIMOANS1_RESULT.md` (sheets `ops/previews/s591_animoans1/sheets/`): the bought pack bakes onto our
     boxer in one command; slip / roll / block high / block low as one-man runs. Good at Long and Mid; at Close three of
     four lean into the punch. WIRE the Long and Mid runs into `fight4.html` (the answer's picture) after looking; the
     Close fix and the hits / staggers / knockdowns are the next brief (its section "For the next task").
   - FIGHT4MMA0 `docs/FIGHT4MMA0_RESULT.md`, map `ops/research/FIGHT4MMA_MAP_S591.md`, greybox `fight4m_*.mjs`: styles
     56.8 / 42.0 / 57.0 / 44.3 (the kicker at the floor), early endings 19%, four dead cards. NEXT: two fresh critics
     (CRITIC_PACK first, one code-checked, depth and play, each draws a 10 / 10) - at 8 / 8 build KICKS first on a page.
   - RUNDESIGN1 `docs/RUNDESIGN1_RESULT.md`, map `ops/research/RUNDESIGN1_MAP.md`, mock-up `ops/previews/
     s591_rundesign1/fight_week.png`: THE ROAD (7 bouts with a career's face). NEXT: two fresh critics at 8 / 8, then
     his board with the mock-up and its five questions (each has a recommendation).
3. THE ALWAYS-SLIP HABIT: `slipEnd` is ON (his "Yes, switch it on") and a man who slips / rolls by the punch shown went
   42 -> 53% (Silk and Ghost 58). Tiring (stamina) and dulling (chance) both fix the habit and break the two-step bot.
   Next try in the BOT, not the rules (S589 method): the house bot should feint its first punch's kind against a man
   who reads it (it already reads "he blocks where I show"). `node proto/twohands/core/fight4_habits.mjs n=80 seed=30
   only=readLine` is the bar: 45 or less.
4. ARENA: FIGHT4POS1 was still running at 16:40 on 1 Dec (chat 01a2317f in the built-in pane; branch `arena/83a179f9-
   fightcamp-lean-lite` on the lite mirror) - collect by hand onto today's `fight4_bots.mjs`. Then launch FIGHT4ST1
   (`ops/research/TASK_FIGHT4ST1.md`) in a NEW chat (`ops/Tools/lite_mirror.py push` first).
5. STILL OPEN from the S591 page below: the Step back counter on the stepping bot, the corner's third pick, jab against
   jab in a trade (the glove as its own layer), PERSONA1's rest.

## State at the end of S591
- `fight4.html` v0.591.10, `fight4_check` 105, seven page tests 0 errors at 1920x945 and 1360x633. ON: everything of
  S590 plus `slipEnd`. OFF with numbers in `ops/research/COOLDOWN1_SLIPEND1_S591.md`: cooldowns (`cd`, `cdStyle`,
  `cdAns`), `slipSpd`, `slipTire`, `slipDull`. Try links: `?tune=cd:1,cdStyle:2`, `?tune=slipTire:1`.
- New tools: `proto/twohands/tools/layers_front.py` (who was in front in a take), `ops/previews/s591_cardart/repaint.py`
  and `batch.sh` (card art), `roster.json` `out_until` / `out_why` (a seat that is out).
- Traps: an apostrophe in a version.js line breaks the file (`node --check`); a bash heredoc with quotes fails (write the
  script with the Write tool); a long pose prompt makes Ludo's pictures WORSE; `ludo image edit` gives "AI server
  error" about one time in three (retry once, credits come back); `ops/previews/` is not in git.

# S591 handover (written 2026-12-01, S590 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/FIGHT4_S590.md` (every
number of S590, ten short sections) and `ops/research/S590_DIGEST.md`. The page server 8797 comes back by itself (else
`python proto/cardgame/serve.py 8797 twohands` in a terminal tab).

## METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, every option shows its numbers (hit %, crit %, crit damage). NO NEW RULE OR FIX LAYER IN core3 / core2.
## METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS.
## METHOD (S588, measured): A HAND-PLAYED FINDING IS A GUESS UNTIL IT IS A HABIT (`fight4_habits.mjs n=80`, both bots).
## METHOD (S589, measured): BEFORE A RULE, ASK WHETHER THE BOT CAN ALREADY DO IT. A fight4 change is read on `sh ops/research/s589_fight4/round2.sh <name> "<tune>"` (4 seeds, BOTH bots; several: `queue2.sh 3 <name=tune> ...`) AND the habits. A new OFF switch goes in only with the no-tune sim output identical before and after.
## METHOD (S590, measured): A RULE THAT MAKES A RESOURCE SCARCE IS JUDGED ONLY ON A BOT THAT BUDGETS IT, AND THE FIXED LINES ARE READ BESIDE EVERY ROUND - under "no stamina back between exchanges" the style table looked fine (48.5 / 50.8 / 51.0) while a man who only blocks won 42% and one who only steps back 41%: the house bot punches itself empty. Arena's deep bot wins 66.5% under the same rule. The rule waits for the instrument.

## S591: DO THESE FIRST
1. HIS WORDS on `fight4.html` v0.590.3 (http://127.0.0.1:8797/fight4.html, board button "THE NEW FIGHT (fight4)",
   Q-S294-363). New since v0.589.8: YOUR CORNER between rounds (one pick: LEGS +4 stamina, BODY +5, HEAD +5; a
   painting of the corner; THE ROUND CARD = what each man landed last round; his corner's pick is shown), the GUARD
   goes with TWO punches at most (a third punch takes it out, the grey card says why), a hurt pressure fighter SEES
   RED (15% more damage, hit -10, a tag under his bars). He steers by playing: act on his line the same turn.
2. COLLECT ARENA FIGHT4POS1 (chat 01a2317f in the built-in browser pane; branch `arena/83a179f9-fightcamp-lean-lite`
   on https://github.com/ICOON-Studio/FightCamp-Lean-lite; brief `ops/research/TASK_FIGHT4POS1.md`). It edits
   `fight4_bots.mjs` (OFF `BOT` switches), `fight4_habits.mjs`, `fight4_think.mjs`. `fight4_habits.mjs` was changed
   here after it cloned (the corner habits, `G.cornerOf` in `bout`) and the rules gained defaults (`guardP 2`,
   `redDmg 15`, `redHit 10`, `corner 1`): take its bots edits by hand, re-read its best switch on TODAY's rules
   (`node proto/twohands/core/fight4_habits.mjs n=80 seed=30 only=plainOnly tune=bot.<switch>` and `opp=level2`,
   bar 42% or less; then a `round2.sh`). Its first finding in the chat: the sampler gives only 30 slots to all
   non-plain plans, and `pos()` ignores the range bonuses in `odds()`.
3. ON THE BOT THAT USES HIS STEPS: the Step back counter again
   (`IDS=silk,iron,ghost sh ops/research/s590_fight4/pair.sh a=backCounter:1 b=backCounter:2,backCrit:0`, then a
   `round2.sh`). S590: Step back 3% -> 9-13% of answers at every size, the pressure fighter -4 points at every size
   (Iron 44.5-45.8, 37-43 with a cross allowed and the counter crit). OFF. The page is ready for it (the counter screen
   says HE FELL SHORT, the Step back card gains a line) - both show only with the switch on.
4. FIGHT4ST1 for Arena the moment POS1 lands: the bot must value a stamina point by what it buys next exchange (a
   `BOT` switch; `value()` prices it at 0.5 against 1 for a point of damage), read under
   `stBack:0,fresh:10,breathe:6,iron.cardio:5` with the fixed lines (bar under 10 each; S590: block 42.2, back 41.2,
   the same combination 38.5, clinch 35.2, "none" 11% of answers) and against the deep bot (66.5%). Only then is the
   planning set a candidate for ON.
5. THE CORNER'S THIRD PICK: the rule-of-thumb corner picks head 2.5 times a bout, legs 1.2, body 0.1; always-legs
   wins 48-52%, always-head 46-48, always-body 41-45 against it. The guard pick of the first build was dead at any
   size (43-44% at +3 and +6). After his play: a third pick that is right more often, and the bot picking by value.
6. PICTURES (the animation item): in a trade the page draws the man who landed in front, so a whole glove can sit over
   the other man's face where the take had it just behind his head (`docs/FIGHT4PIC4_RESULT.md`, "Still not right") -
   a draw-order rule in `fight4.html`; and the same solo-render fix for runs outside the 13 pairs
   (`tools/pics2d_anim.gd ... solo=1`, then `layers_cut.py only=<run> solo=<folder>`). Renders only with his game
   closed (`tasklist | grep -i archeage`).
7. PERSONA1, the rest: Silk coasts when ahead, Ghost shells up after two counters - bot behaviours with a tell
   (`ops/research/PERSONA1_DOLA.md`, checked note on top), after POS1.
8. After his play: two fresh critics at 8 depth / 8 play (one code-checked), CRITIC_PACK first, each draws a 10/10.
9. NOT NOW: the run between fights; core3 / core2.

## State at the end of S590
- ON (v0.590.3, `fight4_check.mjs` = 102): everything of S589 plus `guardP 2`, `redDmg 15, redHit 10`, `corner 1`
  (`cornerSt 4, cornerBody 5, cornerHead 5`). 4 seeds on both bots (`round_allon.log`): styles 54.8 / 47.2 / 48.0 and
  50.5 / 47.2 / 52.2, pairings 46-58 (Silk v Iron 57.8 on the one-step bot: the one to watch), fixed lines under 5%,
  ending early 27.8% and 30.5%.
- OFF with numbers in FIGHT4_S590.md: `backCounter` / `backCrit`, `stCap`, `fresh`, `leadCrit` (Arena's three),
  `guardCost 2` (the two-step bot stays at 61.2), `guardHit`, the planning set.
- OUT: two-step v one-step 55.2% (bar 70-85), one roll moves the win chance 17.8 points (bar 15), Step back 3-4% of
  answers (bar 8), Clinch 5-6%.
- Tools of S590: `ops/research/s590_fight4/pair.sh` (pairings only, 4 seeds, one bot: a 3-minute screen that reads
  about +-6 - never a verdict), `think4x.sh` (the deep bot at 4x), `hab.sh` (habits on 2 seeds);
  `proto/twohands/tools/fight4_page_corner.py <out>` (the corner with real clicks at both sizes).
- Page tests after any page edit: write a patch as a file (heredocs with quotes break here), extract the module and
  `node --check` it, then `fight4_page_play.py <out> 1920 945 250 <seed>` and `... 1360 633 200 <seed>`,
  `fight4_page_corner.py`, `_guard.py`, `_moves.py`, `_step.py`, `_read.py <out> 8` - and OPEN a shot.
- Seats: Arena is launched from the built-in pane (repo and branch preselected after ~15 s; the first read of the
  page comes back empty - wait and read again). A console worker
  (`ops\Tools\claude_cm.ps1 --model claude-opus-5-5 --permission-mode auto "<prompt>"` through run_in_terminal) did
  the picture task in 37 minutes; the grey line in its tab afterwards is a suggestion, not his words. John (OUTBOX1,
  GENRE1) has still written nothing: his account. Ludo painted the corner (1 credit; `ludo image create
  --aspect-ratio ar_16_9`; 603 credits left, plan to about 11 Dec).
- E: free space fell 56 -> 30 GB for some minutes and the watchdog read RED on slow writes: it was Steam (28 GB
  written), not a session job; it came back to 56 GB by itself. A queue script waits on RED and goes on.
- The Godot game was not touched: no export this session.

# S590 handover (written 2026-12-01, S589 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S589_DIGEST.md` and
`ops/research/FIGHT4HOLE_S589.md` (every round of the session). The page server 8797 comes back by itself (else
`python proto/cardgame/serve.py 8797 twohands` in a terminal tab).

## METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, every option shows its numbers (hit %, crit %, crit damage). NO NEW RULE OR FIX LAYER IN core3 / core2.
## METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS.
## METHOD (S588, measured): A HAND-PLAYED FINDING IS A GUESS UNTIL IT IS A HABIT - lay the trick over the bot first (`node proto/twohands/core/fight4_habits.mjs n=80 seed=30 only=<habit> [opp=level2] [tune=...]`; 40 bouts a pairing read +-15, use 80).
## METHOD (S589, measured): BEFORE A RULE, ASK WHETHER THE BOT CAN ALREADY DO IT - the blocker hole (65-88%) closed to about 60% with NO rule once the bot read "he blocks where I show" as one pattern; six rule switches had failed at it. A fight4 change is read on `sh ops/research/s589_fight4/round2.sh <name> "<tune>"` (4 seeds, BOTH bots; `LEVELS=2` = the two-step bot only; several: `queue2.sh 3 <name=tune> ...`) AND the habits. A new OFF switch may go into rules / bots while a round runs only if the sim output is identical before and after (`fight4_sim.mjs n=10 seed=30 level=1 lines=0` to a file, twice, diff).

## S590: DO THESE FIRST
0. AFTER THE FIRST HANDOVER (same session, his words - read section 5 and 6 of `ops/research/FIGHT4HOLE_S589.md`):
   - "why the % donot change dependingon theposition" -> the range rule ON (`sweet 10, smother 10`), v0.589.6.
   - "these kind of combos need to be clear for the player" -> COMBO shown in the row and the hand, v0.589.7.
   - "why i do not have any defense cards ?", "so we do not have counter attack mechanism yet ?" -> the leader's GUARD
     card, `leadGuard 1` ON ON HIS WORD, v0.589.8, WITH ONE PAIRING OUT: Silk v Iron 62.5% on the one-step bot (bar
     60). TUNE IT FIRST: `sh ops/research/s589_fight4/round2.sh <name> "<tune>"` - candidates: the Guard costs 2;
     it stops only the first trade; something for the pressure fighter against a guarded leader. `guardW 10` (heavy
     punches crash through) did NOT move it (61.2) and is OFF. Then the habits (`blockFirst`, `readLine`, `trader`).
   - He did not know the counter exists (Slip / Roll on the answer screen -> "HE MISSED" window, crit +15). If he says
     he never saw it: make it louder on the Slip / Roll card and in the exchange strip.
   - The page is v0.589.8, `fight4_check.mjs` = 94, page tests incl. `fight4_page_guard.py <out>`.
1. HIS WORDS on `fight4.html` v0.589.8 (http://127.0.0.1:8797/fight4.html, board button "THE NEW FIGHT (fight4)",
   Q-S294-363). New since v0.588.4: movement is a card and goes anywhere in the combination (up to 4 cards in click
   order: 3 punches and 2 steps at most; his ask: "you have restricted movmeent, i need to be able to use a movement
   as a card"), he sees the other man's steps, the house bot reads a habit and the page says so ("He has seen it"), and THE RANGE CHANGES THE NUMBERS (his
   question: crit chance and damage did not change with the position; the cards now follow his steps).
   HE STEERS BY PLAYING: three times in S589 his one line changed the queue. Act on the line the same turn.
2. COLLECT ARENA FIGHT4THINK2 (chat 01a23009 in the built-in browser pane; branch
   `arena/756ae3b4-fightcamp-lean-lite` on https://github.com/ICOON-Studio/FightCamp-Lean-lite). It worked on main
   ba463fdf = BEFORE the bot's gen / trust defaults and BEFORE movement: `git diff --name-status` first; its edits to
   `fight4_think.mjs` / `fight4_deep.mjs` are its own files (take them), any new OFF switch in `fight4_rules.mjs` is
   applied BY HAND onto today's file (it has changed a lot), then re-read its best switch on today's rules
   (`node proto/twohands/core/fight4_think.mjs n=10 seed=30` .. 33 `tune=<switch>` + a round2.sh + saver / blockFirst).
   The strongest lead it was given: `stBack:0` with the pressure fighter's tank given back.
3. COLLECT DOLA PERSONA1 (SQ356 -> `ops/research/PERSONA1_DOLA.md`; `start` prints SEAT ANSWERS): three boxers who
   fight like three different men (his own question to Dola, twice). Take ONE trigger a boxer as a switch, the habits
   tool first. Design, then a one-rep trial; nothing ON without a round.
4. FIGHT4CORNER: one pick between rounds (stamina back / guard / the hurt head eased) and the round card (the punches
   each man landed this round, in view). Both of Dola's answers on the rule ideas rank it first
   (`COREIDEAS1_DOLA.md`, `COREIDEAS1_DOLA_2.md`; what carries over is the table in `SEAT_AUDIT_S589.md`). It is also a
   plan-ahead choice: read the thinking bar with it.
5. FIGHT4ANS2: Step back as an ANSWER is 2.2-2.8% of answers since the leader can chase with a step in
   (`shortLead:1` gives 5%, bar 8). It needs its own payoff against the chase.
6. FIGHT4READ: the man who slips the straight punch, rolls the hook and always counters beats the pressure fighter
   56-70% (`only=readLine`). And the bot does not value WHERE HE STANDS: a bot that never uses the new steps
   (`only=plainOnly`) wins 46% and 56% - the same blindness as the thinking bar (`BOT.pos` is 0.3).
   STILL TRUE UNDER THE RANGE RULE (52% and 51%): the player sees the edge on his cards, the bot does not take it.
   Make the bot use it (sample the plans that end at a better range, value the range he ends at by the numbers it
   gives his punches) BEFORE any more movement rule - the S589 method line.
7. After his play: two fresh critics at 8 depth / 8 play (one code-checked), CRITIC_PACK first, each draws a 10/10.
8. Animation: every trade is one picture now. Left: at some contacts a glove ends at the wrist wrap behind the other
   man's head (needs a render, `docs/LAYERCLEAN1_RESULT.md`); the hit man's reaction is a cut, not a blend. Renders
   only with his game closed (`tasklist | grep -i archeage`).
9. NOT NOW: the run between fights; core3 / core2.

## State at the end of S589
- ON: `judge 2` (S588); the bot `gen 8, genR 0, trust 2`; `moves 2, seqMax 4`; `sweet 10, smother 10` (AFTER the
  first handover, his words: "why the % donot change dependingon theposition" - a straight punch at full reach crit
  +10, at Close hit -10; section 5 of FIGHT4HOLE_S589.md). 4 seeds on both bots: styles 52.2 / 51.0 / 47.2 and 51.8 /
  47.0 / 51.5, pairings 48-55, ending early 33.0% and 34.8%. `fight4_check.mjs` = 90. The page is v0.589.6.
  The round files `r_rngS10_*` are VOID (defaults changed while it ran).
  Every other switch is OFF with its numbers in FIGHT4HOLE_S589.md and the S588 digest.
- OUT: two-step v one-step 54.8% (bar 70-85), the line reader v Iron 56-70 (bar 65), the random line 11% (bar 10),
  one roll moves the win chance 20 points (bar 15), Step back 2-3% and Clinch 6% of answers.
- Page tests after any page edit: write the patch with the Write tool (heredocs with quotes break here), extract the
  module and `node --check` it, then `fight4_page_play.py <out> 1920 945 250 <seed>` and `... 1360 633 200 <seed>`,
  `fight4_page_step.py`, `fight4_page_read.py <out> 8`, `fight4_page_moves.py <out>` - and OPEN a shot of the screen
  that changed. `?tune=moves:0` plays the old one-step builder.
- SEATS, read at the source (`ops/research/SEAT_AUDIT_S589.md`): `node ops/Tools/grokbot_direct.mjs scan 16`;
  `python ops/Tools/cici/dola_chats.py <dir> list` then ONE chat a run by number. Kalli, John and Maria have not
  answered since 28 Nov 13:40 (their accounts are his). When he links a thread, open THAT thread before answering.
- Console workers (`ops\Tools\claude_cm.ps1 --model claude-opus-5-5 --permission-mode auto "<prompt>"` through
  run_in_terminal) did two picture tasks in 16 and 15 min; the ghost text "push it" in their tab is a suggestion,
  not his words.

# S589 handover (written 2026-12-01, S588 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S588_DIGEST.md` and
`ops/research/FIGHT4BAL_S588.md` (every round of the session and the verdict on each of the nine findings).
The page server 8797 comes back by itself (else `python proto/cardgame/serve.py 8797 twohands` in a terminal tab).

## METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, every option shows its numbers (hit %, crit %, crit damage). NO NEW RULE OR FIX LAYER IN core3 / core2.
## METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS.
## METHOD (S588, measured): A HAND-PLAYED FINDING IS A GUESS UNTIL IT IS A HABIT - before a rule switch, lay the trick over the bot: `node proto/twohands/core/fight4_habits.mjs n=40 seed=30 [only=...] [opp=level2] [tune=...]` (a habit far over 50% in a pairing is a hole a player will find; two of Claude's nine findings were wrong, and the real hole sat where the style table could not see it). A fight4 change is read on `sh ops/research/s588_fight4/round.sh <name> "<tune>"` (4 seeds, BOTH bots) AND the habits. Rules / bots / sim are frozen while a round runs; several rounds: `sh ops/research/s588_fight4/queue.sh 3 <name=tune> ...`.

## S589: DO THESE FIRST
1. HIS PLAY of `fight4.html` v0.588.4 (http://127.0.0.1:8797/fight4.html, board button "THE NEW FIGHT (fight4)",
   Q-S294-363 on the board). New since he last saw it: a TRADE is one picture (both men punching at once), damage
   numbers are orange (his ask: "colour the damage number on the cards"), the judges score a clean punch by its weight
   (jab 1, cross 2, overhand 3, a crit one more - each card says what it scores, the ring shows the round's points),
   and the house bot remembers what he answers to each kind of first punch. His words steer everything below.
2. FIGHT4HOLE - THE HOLE THAT IS STILL OPEN: a man who blocks where the first punch goes beats the house pressure
   fighter 65-88% (it was 78-95%), almost never hurt. Read a bout first:
   `node proto/twohands/core/fight4_habits.mjs n=1 seed=31 only=blockFirst ids=ghost,iron log=ghost,iron`.
   What is known: a pressure fighter who shows a body punch and then goes to the head beats the blocker (the blocker
   falls to 19%), so it is half the bot's play and half Iron's tools. Measured and NOT enough alone: the guard wearing
   through the round, the blocker paying stamina, no tax on a blocked punch, a broken guard staying broken + the
   breaker keeping the lead (that pair makes Iron 58%), heavy punches harder to block, the sharper bot prior
   (`bot.pb 6, bot.pr 3, bot.see 12`: closes it for Silk, but the two-step table tips to Silk v Iron 64%).
   Bar: no habit over 65% in any pairing on 2 seeds against both bots, styles 42-58.
3. FIGHT4THINK2 - PLANNING MUST PAY (bar: the deeper bot beats the one-step bot 70-85%). Arena's deep bot (plays the
   next exchange too, `fight4_deep.mjs`) wins 45.5%, 44% on today's rules; only its LEAD is better (57.8%).
   `node proto/twohands/core/fight4_think.mjs n=10 seed=30` (to 33) reads it; `docs/FIGHT4THINK_RESULT.md` has the
   switch table (note on top: its "regen" line is the GUARD, not stamina). First candidates: the guard does not come
   back inside a round (`regen:0`, +4.7 points, styles 52 / 48 / 51 on the old scoring), a breath worth more, and what
   the `saver` habit shows (two punches at most + a breath at 4 stamina wins 55-59% under weight scoring, 50% before).
4. FIGHT4ANS: `shortLead:1` (a combination that only hit air hands the lead over) took Step back from 3% to 7-8% of
   answers - measured on the points tie-break base, where Silk sat at 56-57%. Measure it on today's defaults
   (`round.sh a_short2 shortLead:1`). Clinch is still 6%: `clinchNoBack:2` did not move it.
5. FIGHT4PIC3 (the animation item): blue's landed body hook has no one-man pictures - its masked render failed the
   picture gate (head 0.570 m from the other body, gate 0.60). A pose change, then three renders (the exact line is in
   `docs/FIGHT4PIC_RESULT.md`, section FIGHT4PIC2), then `layers_cut.py`. Renders only with his game closed.
   Seen and left in the trade scene: the hit man's reaction is a cut, not a blend; a missed punch passes close to the
   head (the missed runs were rendered against a man who slipped).
6. After his play: two fresh critics at 8 depth / 8 play (one code-checked), CRITIC_PACK first, each draws a 10/10.
7. NOT NOW: the run between fights (Dola's GENRE1 answer is in, unsourced: `ops/research/GENRE1_DOLA.md`); core3 / core2.

## State at the end of S588
- ADOPTED: `judge 2` (weight scoring) and the bot's memory per kind of first punch (`BOT.see 4`). 4 seeds on both bots:
  styles 49.0 / 49.0 / 52.0 and 50.8 / 51.5 / 48.0, pairings 44-54, fixed lines 0-9%, ending early 32% and 39.5% (the
  top of the bar on the stronger bot), knockdowns 0.6, crits 4.8 a man. OUT: the two-step bot 55.5% (bar 70-85), one
  roll moves the win chance 17.5 points (bar 15), Step back 3%, Clinch 5-6%.
- Every other switch is OFF and listed with its numbers in the digest ("Tried and left OFF"). `fight4_check.mjs` = 73.
- Seats: Arena works from the BUILT-IN browser pane (arena.ai/agent; his sign-in is there; commit the brief, `git push`,
  `python ops/Tools/lite_mirror.py --lean push` first). Its run lands on the lite mirror: fetch
  `https://github.com/ICOON-Studio/FightCamp-Lean-lite arena/<id>-fightcamp-lean-lite`, check `git diff --name-status`
  is all A, copy the new files. Console workers through `ops\Tools\claude_cm.ps1` did two page tasks in 23 and 6 min.
  John (OUTBOX1, GENRE1) and Kalli (COREIDEAS1) have written nothing in 20 hours: their accounts are his.
- Stopping a background round leaves its sh / xargs / node children running: list by command line, stop by PID
  (memory reference_s588_traps).

# S588 handover (written 2026-12-01, S587 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S587_DIGEST.md` and the
design `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` (its last section is the measured table).
Servers after a boot: the page server 8797 comes back by itself (else `python proto/cardgame/serve.py 8797 twohands` in
a terminal tab). fight4 needs no match server (house bot in the page).

## METHOD (S586, unchanged): THE FIGHT IS AN OPEN EXCHANGE - one man leads and shows his attack, the other answers what he sees, every option shows its numbers (hit %, crit %, crit damage). NO NEW RULE OR FIX LAYER IN core3 / core2.
## METHOD (S587, measured): A NUMBER LEVER MOVED A STYLE ONLY WHEN IT CHANGED WHAT A STAMINA POINT BUYS (Cardio's tank, the judges counting punches). A smarter bot and single attributes did not. Every fight4 change: a TUNE switch, a one-rep trial, then `sh ops/research/s587_fight4/round.sh <name> "<tune>"` = 4 seeds on BOTH bots with the fixed lines (one seed reads +-9).

## S588: DO THESE FIRST
0. READ `ops/research/FIGHT4_PLAY_S587.md` FIRST: Claude played one whole bout by hand (lost 29-29 on the tie-break)
   and rated it balance 5, fun 6.5, clarity 7, build 6. Its nine findings are the balance queue, most important first:
   the defender's economy (leading costs 4-6 stamina, answering costs nothing), the clinch at Close (automatic for the
   faster man), slip-and-counter, the step-back treadmill (`walkThrough`), the lead that does not move, block high
   covering five of the out-fighter's six punches, the guard bar that never matters, the hurt window's trigger, the
   scoring. Each is a switch to measure with round.sh - none is built. Page is v0.587.3.
1. HIS PLAY of `fight4.html` v0.587.3 (http://127.0.0.1:8797/fight4.html, board button "THE NEW FIGHT (fight4)"; the
   question is on the board). His words steer it: is there something to react to, are the numbers the right ones, 1-10
   on balance, fun, clarity + bugs. Ctrl+F5 first.
2. THE THINKING PREMIUM (OUT: the two-step bot beats the one-step bot 55%, bar 70-85). The level-2 bot only models the
   other man one level deeper. Build a bot that plays the NEXT exchange too (after `settle`, one more exchange with a
   cheap policy on both sides: stamina, range, the worn guard, the hurt head) and read `think=1` again. Still under
   70: a rule must make planning pay - candidates: the guard does not come back inside a round, a breath is worth
   more, a body punch's stamina damage. Each as a switch.
3. STEP BACK (3% of answers) and CLINCH (5%): give each its own payoff as a switch (step back: a stamina point back or
   a free step when he falls short; clinch: he gets none of the stamina), measure, keep what lifts them above 8%
   without breaking the styles.
4. THE PAGE: the trade has no picture of its own (two runs in a row); `window.f4.G()` gives the live bout to a test.
   Every page edit: extract the module and `node --check` it; `python proto/twohands/tools/fight4_page_play.py <out>
   1920 945 400 <seed>` and `... 1360 633 300 <seed>`; `fight4_page_film.py <out>` and READ the shots.
5. After his play: P4, two fresh critics at 8 depth / 8 play (one code-checked), CRITIC_PACK first, each draws a 10/10.
6. NOT NOW: the run between fights; core3 / core2 work (superseded).

## State at the end of S587
- AFTER THE HANDOVER (same session): he played it and wrote "i slected 2 punches then step back and it removed allmy
  entries i had so far", then asked "have you played it ?". I had NOT - only a random-click script had. v0.587.2: a step
  never takes punches out (one that no longer reaches is marked red, Throw says which; `tools/fight4_page_step.py`).
  Then I played eight exchanges myself in the browser pane (Silk v Iron, real decisions) and fixed what that showed:
  the strip now tells the whole exchange (his answer, steps, cover-up, counter, press), "your slip" when it is yours,
  the hover box opens beside a card (it covered the slots), a harder hit says "he moved into it", the Step back card
  says when a heavy punch falling short gives the lead. PLAY A ROUND YOURSELF BEFORE SAYING A PAGE IS PLAYABLE.
- Seen in my own play, NOT changed (design, his feel first): from Long, one fully blocked combination puts the pressure
  fighter at Close in a single turn (he walks through to Mid, takes the lead, steps in); leading with three punches
  every exchange took my stamina from 31 to 15 in five exchanges.
- Bars IN on 4 seeds and both bots: styles 52 / 44 / 55 and 56 / 45 / 49, pairings 44-58, fixed lines 0-8%, early
  endings 28-33%, crits 4.7 a man, knockdowns 0.6, one roll best v worst 15 points.
- The rules as tuned differ from the mock: 3 rounds of 10 exchanges on 9 tiles; the judges count clean punches;
  head 110 + 2 Chin; stamina 10 + 3 Cardio; the knockdown needs a medium or heavy crit and a failed chin roll; no
  heavy counter; the clinch at Close smothers the first punch; the out-fighter has a Check Hook.
- Tried and left OFF (do not repeat): `counterMinW:2`, `slipSpd:3`, `bot.pos:1`, Iron Power 7, Ghost Chin 5.
- Seats: GENRE1 (John SQ354, Dola SQ355), OUTBOX1, COREIDEAS1 never answered - their accounts are his.
- S587 began on the old handover because S586 was still writing in the same checkout: check `git log` against the
  handover page before the first item.

# S587 handover (written 2026-12-01, S586 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/FIGHT_SCOPE_S586.md` (the
plan he approved) and the mock `docs/mockups/s586/fight4_mock.png` (open it: it is the screen he said yes to).

## METHOD (S586, owner + our own research): THE FIGHT IS AN OPEN EXCHANGE - ONE MAN LEADS AND SHOWS HIS ATTACK, THE OTHER ANSWERS WHAT HE SEES, EVERY OPTION SHOWS ITS NUMBERS (hit %, crit %, crit damage). Owner after playing core3 against Dola: "it still feels like a guess", "i want to see critical damage ,crit chance, etc", then "the issue is not its a guess the issue is there nothing to react to other step back to save helath or stamina". HE APPROVED THE PLAN (Q-S294-362): "yes build but first prepare handoff to continue on the new session". Plan ops/research/FIGHT_SCOPE_S586.md. NO NEW RULE OR FIX LAYER IN core3 / core2 (hidden simultaneous picks): they stay playable as they are and get no more work.

## S587: BUILD THE NEW FIGHT (fight4) - in this order
1. P1 THE DESIGN, short and complete: `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md`. Every rule of
   FIGHT_SCOPE_S586.md turned into exact numbers and wording a builder can code: the lead (who has it, the events that
   move it), the combination (up to 3 punches, stamina), what the defender sees, the five answers (Block, Slip / Roll,
   Step back, Trade, Clinch) each with its OWN payoff, the one reaction window inside an exchange (he missed - counter?;
   you are hurt - cover / clinch / fire back?; his guard broke - press?), the dice, crit chance as a sum of named
   parts, crit damage, the knockdown as a crit on a hurt head, attributes -> numbers, the three styles, the screen.
   His words decide ties: REACTIONS first ("nothing to react to other step back"), numbers on every option, depth with
   ease of access. `## Feedback loops` is in the scope page - carry it over. Fold in GENRE1 if John / Dola have answered
   (SQ354, SQ355; `start` prints SEAT ANSWERS) - do NOT wait for them. He has approved the direction: do not ask again;
   the design goes to the builder check, not back to him.
2. P2 THE GREYBOX: `proto/twohands/core/fight4_rules.mjs` (pure, seeded dice), `fight4_bots.mjs` (a bot that weighs the
   shown odds one step ahead, a two-step one, a random-legal one, and fixed never-thinking lines: always block, always
   slip, always trade, always the same combination), `fight4_sim.mjs`, `fight4_check.mjs`. Reuse the PATTERNS of
   core3_rules / core3_bots / core3_sim / core3_check (same folder; POOL fighters, TUNE, rngOf, the tune= argument) -
   do not import core3's exchange. One-rep trial first (60 bouts, one seed, read a logged bout by hand), then 4 seeds
   on both bots. THE BARS are in the scope page: styles 42-58, pairings 40-60, fixed lines under 10%, the odds-weighing
   bot beats random-legal 90%+, two-step beats one-step 70-85%, no single roll flips more than 15% of bouts, crits 3-6
   a bout a man, knockdowns 0.3-0.8, 25-40% ending early, 8-10 exchanges a round. Sweeps beside his game: Idle priority,
   3 at a time; never edit rules / bots / sim while a round runs; long output to a file.
3. P3 THE PAGE: `proto/twohands/fight4.html` against the house bot, built from the mock (`proto/twohands/mock_fight4.html`
   is its layout) with TODAY'S PICTURES - core3.html already has what is needed: `koRuns()`, `show()` (double-wide
   knockdown pictures), `slideM()` (red pictures slid by the range), `runFor()`, `playScene()`, the one scaled stage.
   A decision screen is a picture of the moment with the choices as cards (his S544 rule), nothing near the fighters,
   plain facts on cards, tooltips for the rest, one screen at 1920x945 and 1360x633 with no scrolling, a version line
   in `version.js` (v0.587.n) and a jump button on the ops board. Test like a player (Playwright, msedge, real clicks).
   HIS PLAY IS THE GATE. Then P4: two fresh critics at 8 depth / 8 play (one code-checked), each drawing their 10/10.
4. NOT NOW: the run between fights (GENRE1 part B) - only on top of a fight he likes. core3 work items (RESTIRON1,
   CORE3BARS, IRONFIN1, CHECKHOOK1, CORE3PAGE2, ONEBEAT1, TWOBEAT1) are superseded; leave them parked.

## State at the end of S586 (2026-12-01)
- Board: Q-S294-362 answered yes (chat). Q-S294-360 he answered "Yes, keep going" on the board at 23:57 on 30 Nov,
  BEFORE he played against Dola - the new fight supersedes it. Q-S294-358 (mirror the ring picture): he answered "Leave it" - the ring stays as it is (red left, blue right).
- Power cut 01:50 on 1 Dec: nothing lost. After any boot: the page server 8797 and the ops board come back by
  themselves; restart by hand, each in a terminal tab: `node proto/twohands/site/core3_match.mjs` (8803) and, for a live
  match, `python proto/twohands/tools/dola_live_relay.py --bouts 20`. Dola's app autostarts WITHOUT its debug port:
  stop every Cici process by PID, then `python ops/Tools/cici/cici.py launch` (run it in the background; he said yes
  to its window in S586). git fsck prints 31 "could not read" lines for pruned commits in an old commit-graph: harmless,
  main reads whole; do not run gc / repack to "fix" it.
- Live match against Dola WORKS (core3.html?vs=dola, 17-24 s a beat); he stopped after a few beats. The seat tools
  (`site/core3_match.mjs`, `tools/core3_cli.mjs`, `tools/dola_live_relay.py`) are the pattern for a fight4 seat later.
- Seats: GENRE1 queued for John (SQ354) and Dola (SQ355); OUTBOX1 (John), COREIDEAS1 (Kalli, Dola) never answered -
  their accounts are his: say it, do not chase. COREIDEAS1 and OUTBOX1 are about core2 / core3: read, do not build from.
- Knockdown pictures: `docs/KDPIC2_RESULT.md` (falls and get-ups at every range, run names, the page's play order).

# S586 first handover page (2026-11-30; SUPERSEDED by the page above where they disagree)

## METHOD (S586, owner + our own research): THE FIGHT IS AN OPEN EXCHANGE - ONE MAN LEADS AND SHOWS HIS ATTACK, THE OTHER ANSWERS WHAT HE SEES, EVERY OPTION SHOWS ITS NUMBERS (hit %, crit %, crit damage). Owner after playing core3 against Dola: "it still feels like a guess", "i want to see critical damage ,crit chance, etc", then "the issue is not its a guess the issue is there nothing to react to other step back to save helath or stamina". Plan ops/research/FIGHT_SCOPE_S586.md (reactions, the lead, built crit chance, bars, phases P0-P5), mock docs/mockups/s586/fight4_mock.png. NO NEW RULE OR FIX LAYER IN core3 / core2 (hidden simultaneous picks) - they stay playable as they are; nothing of fight4 is built before his yes on the board question.

## AFTER THE HANDOVER (S586, 2026-12-01) - READ THIS FIRST
- Power cut 01:50: nothing lost. Restart after a boot: the match server (`node proto/twohands/site/core3_match.mjs`, tab), Dola's app (it autostarts WITHOUT the debug port: stop every Cici process by PID, then `python ops/Tools/cici/cici.py launch` in the background), the relay.
- He played core3 against Dola (the relay works: 17-24 s a beat) and stopped after a few beats. His verdict is the METHOD line above. THE S587 LIST BELOW (RESTIRON1, CORE3BARS, CHECKHOOK1, CORE3PAGE2) IS SUPERSEDED by FIGHT_SCOPE_S586.md.
- S587 FIRST: his answer to the board question ("New fight: he shows his attack, you answer it, odds and crits on every option. Build it?"). On yes: P1 the full design (docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md, GENRE1 answers folded in, builder check), P2 the greybox + bots + the bars, P3 a clickable page with today's pictures. On changes: his words into the scope page first.

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S586_DIGEST.md` and
`ops/research/GENRE1_CLAUDE_S586.md` (the study's first pass and the resting-card table).
Servers die with the session / a reboot, each in a terminal tab: the page server `python proto/cardgame/serve.py 8797
twohands`; the core3 match server `node proto/twohands/site/core3_match.mjs` (8803; a test copy: `... 8804`, page `&srv=8804`).

## S587: DO THESE FIRST
1. HIS ANSWERS: Q-S294-360 (keep going with core3), Q-S294-358 (mirror the ring picture), "is it still a guess, 1 beat
   or 2" on v0.586.2, and his yes to start Dola's app (`python ops/Tools/cici/cici.py launch` opens a window on his screen).
2. COLLECT GENRE1 - his question S586: "do you need to study the tabletops and the deckbuilding,simulation,strategy,
   turn-based genres to invent fun and deep mechanics and game structure for our game ?". John SQ354 ->
   ops/research/GENRE1_JOHN.md, Dola SQ355 -> GENRE1_DOLA.md (brief TASK_GENRE1.md). Replace the lines marked MEMORY in
   GENRE1_CLAUDE_S586.md with their sourced ones. PART B (what the best games put between fights) is the bigger hole:
   turn it into a scoped plan (`ops/research/STRUCTURE_SCOPE_S587.md`) and put it on the board for him - design only,
   nothing built (his rule: design the whole game, build and balance only the main fight first).
3. THE LIVE MATCH (DOLALIVE1, built, tested with a stand-in only): with Dola's app up (`cici.py status` reaches it),
   `python proto/twohands/tools/dola_live_relay.py` and the page `core3.html?vs=dola`. Pick "4 at a time" before New bout
   (18 messages a bout; 1 at a time is 72). The relay's log: E:/FightCamp/tmp/dolalive. Test without Dola:
   `--seat echo --port 8804`. Claude in the corner: `node proto/twohands/tools/core3_cli.mjs help | state | wait | plan "slip+cross"`.
4. RESTIRON1: the resting Slip (`TUNE.rest` 4, or 5) TOGETHER with the pressure fighter's fix (IRONFIN1). Alone, every
   variant put him at 24-33% (table in GENRE1_CLAUDE_S586.md). One-rep trial pattern:
   `node proto/twohands/core/core3_sim.mjs n=30 seed=410 reveal=0 N=90 lines=1 tune=slots:1,exch:24,moExch:1,stBack:1,regen:1,rest:4,<fix>`
   then `sh ops/research/s585_core3/one_round.sh "<cand>"` (4 seeds a bot). Never edit rules / bots / sim while a round runs.
5. Then the S586 list, untouched: CORE3BARS, CHECKHOOK1, CORE3PAGE2 (one result line a beat), two critics at 8.
6. Every page edit: extract the module and `node --check` it, `python proto/twohands/tools/core2_page_random.py
   http://127.0.0.1:8797/core3.html 30 <seed>` (it prints each knockdown's run sequence), shots at 1920x945 and 1360x633.

## METHOD (S584 + S585, unchanged): THE FIGHT MUST READ FROM THE CARDS ON THE TABLE - no new rule goes into core2; a new rule in core3 is a line of the table or printed on a card, measured as a switch on both bots with the fixed lines first.
## METHOD (S586, measured): AT 1 BEAT THE FIGHT IS SLIP THEN CROSS - 49% of punches thrown are slipped, Slip 34 and Cross 31 cards a bout, the pressure fighter's own cards 0-1 a bout. A fix for the guessing is measured TOGETHER with the pressure fighter's fix, never alone (six resting-card variants: Iron 24-33%).

# S586 handover (written 2026-11-30, S585 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S585_DIGEST.md` and
`ops/research/CUTLIST_S585.md` (the cut list, the numbers, what core3 is rule by rule).
Servers die with the session / a reboot, each in a terminal tab: the page server `python proto/cardgame/serve.py 8797
twohands` (it serves core2.html AND core3.html). core3.html has no match server (house bot only); the 8801 match server is
still S583's copy and speaks core2 only.

## AFTER THE HANDOVER (same session, S585) - he played core3 and spoke
- "you explain how gai momentum but you do not explain what id does" -> v0.585.2: the purpose first (it pays for hooks 1, Overhand / Uppercut 2), a sixth line above the beats.
- "where does it show the stamina cost of the plan ?" -> v0.585.3: the striped end of his Stamina bar, pale spent dots, a cost circle on each beat, PLAN COSTS line.
- "it is too much based on luck guessing ,how can we make it so player needs to think more for the right actions" -> MEASURED,
  `ops/research/LUCK_SKILL_S585.md`: a strong thinker beats a weak one 85% (the rules reward thinking), but it is all modelling HIS options from
  public numbers the page does not lay out; the all-seeing bot wins 100%. Showing the kind of all four beats lifts the thinking premium to 95% but
  breaks balance alone (Silk 69 / Iron 34). On the board: Q-S294-361 (Yes, build both / Show all four too / Talk first). Plan A = page only: HIS
  OPTIONS (his cards, greyed when he cannot pay or reach) + LAST EXCHANGE row. Plan B = all four kinds, only together with IRONFIN1.
  HE ANSWERED "Yes, build both" -> v0.585.4 BUILT: the row `<HIS NAME> CAN THROW` above his beats (from here / after 1 step in / after 2 /
  not this exchange / and he has; `oppRow()` in core3.html) and `last time: ...` inside each of his hidden beats (`lastOf()`, from G.prev). No rule
  changed. ASK HIM how it plays now: is it still a guess? Plan B (all four kinds + IRONFIN1) waits for that answer.
  THEN (v0.585.5-.7, all his words in LUCK_SKILL_S585.md, bottom section): reach + speed on the punch cards; ONE step (the second step behind
  ?step2=1); the KNOCKDOWN only on a hurt man, the round goes on, three end the bout (TUNE kdHurt 1, kdEnd 0, kdWin 3); deck3.html + Cards button;
  BEATS choice top left, default 1 at a time (rules `BEATS`, TUNE.slots / exch). 1 beat: 50/50/51 and 49/48/53, thinker's edge 97%. 2 beats is NOT
  balanced (out-fighter 65). core3_check = 39. The S585 digest and CUTLIST page describe the OLD knockdown (two, round ends): read the note instead.
  OPEN: he asked "can you play it live on chrome with dola ?" - see the last message of S585 for what was done.
  Tools: `core3_skill.mjs`, `s585_core3/skill_round.sh`, `skill_table.py`. `fairPlan` has two measuring-only options (opt.know, opt.first).

## S586: DO THESE FIRST
1. HIS ANSWERS (`start` prints them): Q-S294-360 "Cut list as a fight (core3.html): keep going this way?" (Yes, keep going /
   Keep the four guards / Talk first) and Q-S294-358 (mirror the ring picture). Ask how core3.html v0.585.1 plays against
   core2.html v0.584.3 (Ctrl+F5 on both): his rule - balance, fun, clarity + bugs, 1-10 - and the two taste points of the
   cut list: the four guard cards became two (a guard on a punch is the free hand by itself), each punch once an exchange.
2. COLLECT KDPIC2 (Opus console worker, tab "KDPIC1 worker", launched S585 14:05). NAME CLASH: it was launched as KDPIC1,
   which is the finished S564 / S566 task - it reads the working copy of TASK_KDPIC1.md (left uncommitted on purpose) and
   writes docs/KDPIC1_RESULT.md. When it ends: move its result to docs/KDPIC2_RESULT.md, then restore the two old files
   (`git show cf82e3518:ops/research/TASK_KDPIC1.md` and `git show cf82e3518:docs/KDPIC1_RESULT.md`, each redirected to
   its path). The brief is ops/research/TASK_KDPIC2.md. What it makes:
   KO pictures at Mid and Close + the get-up run. core3.html already asks for `<att>_<punch>_ko[_r1|_r2]` then
   `<def>_getup[_r1|_r2]`; read its strips, check the page plays them, archive the run in live_runs.json.
3. IF HE SAYS KEEP GOING (phase P2 / P3 of CORE_SCOPE_S584.md):
   a. the two bars still OUT: bouts ending early on the stronger bot (45%, bar 40) and beats with nothing happening
      (10-11%, bar under 10); draws 11-13%. Levers NOT yet tried: the knockdown only from a cross or hook counter thrown
      at Close or Mid by a man with momentum; a blocked punch at a pure guard beat making the blocker's next punch faster
      (plan D's second half). Tried and rejected: see the digest's list - do not repeat them.
   b. the pressure fighter's heavy punches (Overhand lands 0.5 a bout, Uppercut 0.1): his loud cards must be his
      finishers. Read `node proto/twohands/core/core3_why.mjs n=20 seed=431 N=90` first.
   c. the out-fighter's third card: the check hook instead of the Feint (OUTBOX1_SEARCH_S585.md) - measure, 4+ seeds a bot.
   d. the page: each beat's result as ONE line naming the two cards (today: the log lines with the table's number in
      front); the Rules panel cut to what a player needs; vs-Claude on core3 (a core3 match server).
   e. two fresh critics at 8 on depth and 8 on play (one code-checked), each drawing their 10/10 - CRITIC_PACK first.
   IF HE SAYS KEEP THE FOUR GUARDS: Right Hand Up / Left Hand Up / Right Elbow In come back as cards in core3 (CARDS with
   `covers`, HANDS list, the page's duo cards), re-measure. IF HE SAYS NO TO CORE3: core2 is untouched; the two measured
   rules of S584 (`handsBusy:1,busyVs:1` or `jabStop:2`) are still switches there.
4. Every rules edit: `node proto/twohands/core/core3_check.mjs` (36 ok), then a round on BOTH bots with the fixed lines:
   `LINES=1 sh ops/research/s585_core3/run_round.sh "<tune> <tune>" 5`, `python ops/research/s585_core3/table.py`, and
   `node proto/twohands/core/core3_line.mjs line=turtle`. Never edit core3_rules / bots / sim while a round runs.
   Every page edit: extract the module and `node --check` it, `python proto/twohands/tools/core2_page_random.py
   http://127.0.0.1:8797/core3.html 30 <seed>`, and look at the page at 1920x945 and 1360x633 before saying it works.
5. Seats: John (OUTBOX1, SQ353) and Kalli (COREIDEAS1, SQ351) wrote nothing in 5.5 / 6.5 hours; Dola's app was closed.
   Their accounts are the owner's: say it, do not chase.

## METHOD (S584, owner's question + three rulebooks; S585 built it): THE FIGHT MUST READ FROM THE CARDS ON THE TABLE - core3 (proto/twohands/core/core3_rules.mjs, page core3.html) is the cut list as a fight: five lines decide everything and stay in view, seven basics + style cards, momentum, hurt marks, the knockdown; 8 seeds a bot 53 / 47 / 50 and 53 / 46 / 51, every pairing 47-59 (core2: 38 / 61 / 52, Silk v Iron 24). NO NEW RULE GOES INTO core2; a new rule in core3 must be a line of the table or printed on a card. His OK on the cut list is Q-S294-360.
## METHOD (S584 + S585, measured): READ PAIRINGS, FOUR SEEDS A BOT, AND THE FIXED LINES - 80 bouts a style reads +-11 points; a perfect style table hid a line that never thinks winning 41-63% (hold the guard, throw one punch) until the bot got a memory of his last line. A round is read with the fixed lines beside it, and a cut is measured together with what replaces it (the cuts alone: Silk 23%).

# S585 handover (written 2026-11-30, S584 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S584_DIGEST.md` and
`ops/research/CORE_SCOPE_S584.md` (the plan and its cut list).
Servers die with the session / a reboot, each in a terminal tab: page `python proto/cardgame/serve.py 8797 twohands`; the
match server `node proto/twohands/site/core2_match.mjs` (8801). THE 8801 COPY RUNNING AT THE END OF S584 IS S583's: it does
not send the distance of each beat (the page falls back) and would not know a new rule - restart it (his OK, or after a
reboot) before he plays `?vs=claude` on changed rules. Old test copies sit on 8799 and 8800: test on 8802 (`?srv=8802`).

## S585: DO THESE FIRST
1. HIS ANSWERS (`start` prints them): Q-S294-359 "Approve the plan: fewer fight rules, all readable on the table (core3)?"
   and Q-S294-358 (mirror the ring picture: `core2.html?flip=1`; if "Mirror the picture", make the flip the default and
   check every caption). Ask how v0.584.3 plays (Ctrl+F5): beats built by combining cards, no shape tiles, the gold line
   when Fight! is off, the new pictures. His rule: balance, fun, clarity + bugs, 1-10.
2. IF HE APPROVES THE PLAN: P0 - the cut list in CORE_SCOPE_S584.md is a DRAFT; show it to him in three lines (kept / cut /
   changed) and get his OK, then P1: `proto/twohands/core/core3_rules.mjs` + bots (core2 stays untouched and playable).
   Measure per PAIRING (`core2_why.mjs` is the pattern), both bots, four seeds each at least
   (`sh ops/research/s584_core2/run_round.sh "<cand> ..."` is the pattern; `table.py` prints the table).
   IF HE SAYS NO: the two measured rules are ready as switches - `handsBusy:1,busyVs:1` (47/54/49 and 55/46/49, finishes
   27% / 17%) or `jabStop:2` (47/53/50 and 56/46/48, finishes 6% / 4%); their tooltips are already on the page; turn one
   ON in core2_rules.mjs TUNE, add the Rules panel line, restart the match server.
3. COLLECT: OUTBOX1 (John, SQ353 -> ops/research/OUTBOX1_JOHN.md): real boxing's answers to pressure - it feeds the
   out-fighter's three style cards. COREIDEAS1 (Kalli SQ351 was silent, Dola SQ352 waits for her app).
4. Pictures left: Circle Out hops 23 px when the next hold plays (ease the hold in, or accept); a slipped body jab and a
   rolled body hook still play the plain miss (ROLLPIC1_RESULT.md says why); the layers cut was not run for the new runs.
5. Every page change: `python proto/twohands/tools/core2_page_play.py <out> 1920 945` (and 1360 633) AND
   `python proto/twohands/tools/core2_page_random.py <url> 30 <seed>`, read the shots, before saying it works.

## METHOD (S584, owner's question + three rulebooks): THE FIGHT MUST READ FROM THE CARDS ON THE TABLE - ours rates 5.5 against Boxing: the Game 8, Cage Match 7.5, MMA Combat Card Game 6.5, because eight damage bonuses are ON and printed on no card and a rule was added every session. Plan ops/research/CORE_SCOPE_S584.md (cut list, then core3: 7 basics, momentum, a block that answers, 25-40% finishes; his card pairs, hands, distance and the one beat seen stay). NO NEW RULE GOES ON IN core2 until he answers Q-S294-359.
## METHOD (S584, measured): READ PAIRINGS, FOUR SEEDS A BOT - 80 bouts a style reads +-11 points; the out-fighter (not the pressure fighter) is the weak style on the stronger bot (38%; Silk v Iron 24-31%). A style is in or out of the band only on 4+ seeds a bot, and a sweep's rules file is never edited while it runs.

# S584 handover (written 2026-11-30, S583 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S583_DIGEST.md` (both parts).
Servers die with the session / a reboot, each in a terminal tab: page `python proto/cardgame/serve.py 8797 twohands`; the
match server `node proto/twohands/site/core2_match.mjs` (**8801** since S583; an old copy may still sit on 8799 in another
session's terminal - leave it). `core2.html?vs=claude` works with nobody on Claude's side: the HOUSE BOT takes the corner.
To sit in the corner yourself: `node proto/twohands/tools/core2_cli.mjs state | shapes "AS|D" | plan "stepin+jab|high"`
(any side-1 call marks Claude as there for 4 minutes; he then waits up to 75 s a step for you).

## S584: DO THESE FIRST
1. Ask him how core2.html v0.583.3 plays (Ctrl+F5): one screen with no scrolling, the FIRST / THEN beat cards, punch then
   guard (the guard goes up after the punch), the house bot in Claude's corner. His rule: balance, fun, clarity + bugs, 1-10.
2. THE PRESSURE FIGHTER ON THE STRONGER BOT (IRON2BOT): shape mode, N=200 seeds 320-321 Iron 56-64, Silk 39-45. Cardio 3,
   speed 4, chin 6 and Walk In cost 4 did nothing (S583_DIGEST bottom table). Find the RULE: read a logged bout
   (`core2_sim.mjs n=1 ids=silk,iron N=200 reveal=1 show=one log=1`) for how Iron gets in and what Silk has against it, then
   one switch at a time on both bots (`sh ops/research/s583_core2/run_iron.sh` is the pattern; ~20 min for 24 runs).
3. THE KNOCKDOWN (`TUNE.kd`, OFF): as written only Iron owns speed-3 punches -> Iron 74%. Redesign so every style can score
   one (a counter that lands on a man mid-punch; or one heavy shot per deck), then the two-bot bar.
4. COLLECT COREIDEAS1: Kalli SQ351, Dola SQ352 (`start` prints SEAT ANSWERS) -> pick the next probe from RULEBOOKS_S583.md.
5. Connected mechanics (rocked, legs, tired, the 1-2) in shape mode on both bots, after 2.
6. Animation (ROLLPIC1): Roll and Circle Out have no ring picture of their own; renders only when his game is closed.
7. Every page change: `python proto/twohands/tools/core2_page_play.py <out> 1920 945` (and 1360 633), read the shots.

## METHOD (S583, measured): THE STRONGER BOT (N=200) IS THE BAR, AND NO STAT LEVER MOVES A STYLE THERE - the pressure fighter stayed 56-68% through cardio, speed, chin and Walk In cost; S582 found the same for the out-fighter. A style out of the band on the stronger bot is fixed by a RULE, measured on both bots (default seeds 310-312, N=200 seeds 320-321), before any new mechanic goes ON.

# S583 handover (written 2026-11-30, S582 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S582_DIGEST.md` (both parts).
Servers die with the session / a reboot: page `python proto/cardgame/serve.py 8797 twohands` and, for vs Claude,
`node proto/twohands/site/core2_match.mjs` (8799) - each in a terminal tab. Claude's side: `node proto/twohands/tools/core2_cli.mjs
state | wait | newbout | shapes "AS|D" | plan "stepin+jab|high"` (build the plan from MY HAND - a card not in hand is refused).

## S583: DO THESE FIRST
1. Ask him how core2.html v0.582.20 plays (Ctrl+F5): the two steps (shapes, then cards), one beat of his shown, the diagonal
   HANDS / FEET beats, the ring animations, Silk's reach; and train.html. His playtest rule: balance, fun, clarity + bugs, 1-10.
2. Balance on TWO bots every time: the default and a stronger one (`core2_sim.mjs ... N=200`) - the weak bot hid Iron's edge.
3. Connected mechanics (rock, legs, tired, 1-2; OFF in core2_rules TUNE) re-measured in shape mode with long arms ON, then ON
   if 42-58 - they make damage feed the next plan.
4. Every page change: Playwright msedge 1920x1080 playing the full sequence (both steps, click AND drag, several exchanges),
   read the shot, before saying it works (memory feedback_test_like_a_player_s582).

## METHOD (S582, owner): START WITH ATTACK AND DEFENCE, THEN THE FUN OF THE EXCHANGE - the free guard made defence no choice ("defence is the most important mechanic in the game"). Plan ops/research/CORE_SCOPE_S582.md (simultaneous exchange, 3 stamina, draw 5, guard meter + break, defence cards as reads; phases P1-P6). No new rule layer on the old grid's guard / feint / punchless turns: build the core (P1) in proto/twohands/core/.
## METHOD (S581, measured): BALANCE ON THE HONEST BOT. The fair bot never breathed and almost never set a counter (Fable, GRIDIDEAS1): every pre-S581 balance number flattered the rules (Iron 83% for a player who breathes). TUNE.botBreathe = 1 and TUNE.botCtr = 3 are ON in grid_rules.mjs: keep them on for every sweep. Sweeps beside the owner's game: jobs=4 at Idle priority.
## METHOD (S580, measured): grid_sweep with paired dice, then the top candidate on 2 fresh seeds; `set=` puts attribute changes in the base.

# S582 handover (written 2026-11-29, S581 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S581_DIGEST.md`.

## S582: DO THESE FIRST
1. Ask him how v0.581.x plays: 5 points with HIS ramp (2-3-4-5), clinch for all, Take the angle, Rocked by chin, the referee, the
   punch preview by position, `grid.html?sim=1` (both plan at once), the guide (8797/guide.html), watch.html (live league).
2. v0.581.7 IS BALANCED on the honest bot (42-56 on seeds 33/34). Next: stoppages 88% (5 points hit hard) and the agents' shared finding:
   half the turns nobody punches, Mid is 9% of the fight, the Feint is a point pump - the judges' eye (judgeBusy 2) first, then
   Opus change 1 (counters 1 + feint pays only on a counter) and change 2 (guard capped at his threat), measured on the honest bot.
3. Both plan at once (SIMGRID1): pressure 69% (steps before punches) - the fix is a rule (steps and punches in one speed order).
4. Build-up: BUILDUP1_BUILDER.md - drawn hand + Fatigue junk next, then the corner on it; a career page after.
5. League 2: ChatGPT (`python proto/twohands/tools/gpt_league_relay.py play --bouts N` from the Bash tool; its Chrome on CDP 9333,
   profile E:/FightCamp/tmp/gpt_profile2, the owner is signed in), Fable, Opus. Servers die with the session: page 8797
   (`python proto/cardgame/serve.py 8797 twohands`), league 8798 (`node proto/twohands/site/grid_match_server.mjs`).
6. Counter-puncher edge: with counters 2 for all the style has no edge (the guide says so); on the honest bot the counters are
   at 47-57% anyway - give the style an edge only if the rebalance needs one (TUNE.ctrPerk 1 is ready).

## METHOD (S580, measured): BALANCE ON THE FIXED BOTS WITH THE SWEEP. The old fair-v-fair bot played ONE bout per pairing (no chance), the thinking opponent played ONE card a turn (since v0.579.11), and its look-ahead pictured the player as the plain bot - all fixed; every S579 balance number is void. Balance = `node proto/twohands/tools/grid_sweep.mjs n=20 seed=<new> jobs=6 [auto=1] [cand=...]` (paired dice, all cores), then the top candidate on 2 fresh seeds. The scorecard (`tools/grid_scorecard.mjs`) checks the owner's 7 points.
## METHOD (S578, owner): THE FIGHT IS THE GRID WITH ACTION POINTS. His step is HIDDEN since S580 (Q-356: "if you think we should hide it do it").

# S581 handover (written 2026-11-29, S580 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S580_DIGEST.md`.

## S581: DO THESE FIRST
1. Ask him how grid.html v0.580.13 plays (board button "The fight (grid)"): hidden step, the coin, Condition icons (legs, tired),
   Walk him back / Spin out at Close, Hand & foot speed. His playtest rule: balance, fun, clarity + bugs with a fix, 1-10, ideas.
   His "I can move forever without pressing end turn" (S580) was NOT reproduced (every fighter stops at 3-4 steps) - ask
   which fighter / version if it comes back.
2. Close range next (his questions S580): the CLINCH (the smothered man ties up, the referee breaks to Mid) and TAKE THE
   ANGLE (a step around him at Close gives a free shot), each as a TUNE switch through grid_sweep on 2 seeds.
3. ROCKED again with chin deciding it (every S580 version favoured Truck's power: no counters -> counters 34-42; dazed ->
   Truck 63). The league agrees: "a thin-chinned fighter who gets caught is simply finished" (Opus).
4. League balance notes (ops/research/agent_league/s580_grid_league/LEAGUE_REPORT.md): jab volume from Long v short reach;
   the house bot feints before it attacks, so set counters rarely pay against it.
5. His deck idea: kickboxing as the second discipline deck (DISCIPLINES in grid_rules.mjs), boxer v kickboxer in the sweep.
6. League 2 when he asks: servers - page `python proto/cardgame/serve.py 8797 twohands`, league
   `node proto/twohands/site/grid_match_server.mjs` (8798; data in site/data/grid, ignored); seats: Claude Code windows
   (`claude --model ... "read ops/research/LEAGUE_GRID_BRIEF.md ..."`), `tools/grid_llm_client.mjs` for Ollama, Ziva's chat
   (start her editor: `ops/Tools/godot_hidden.ps1 -e --path E:/FightCamp/wt/ZIVA_LEAN`, then 127.0.0.1:7012 in the pane,
   send "Go." after she reads). Gemma 12B is too weak to be a useful opponent.
7. His click: suspend the old Render site (still open).

## Rules learned in S580 (also in memory)
- A bot balance number is only as good as the bot's variety: check repeats differ (per-pair W/D/L, blue v red) before trusting it.
- Threshold rules make many +-1 attribute changes no-ops (the sweep shows identical rows) - only thresholds move numbers.
- `git add` of an ignored path aborts the whole add: never list a .log in agent_league.
- Starting a background job with `&` gives no notification: use run_in_background or a waiter.
- Close Gemma when done (`keep_alive 0`): it holds ~16 GB.

## METHOD (S578, owner): THE FIGHT IS THE GRID WITH ACTION POINTS - owner picked "Grid, action points" (Q-S294-354). View: ISOMETRIC with camera rotation (built S579, Q / E). Balance on the bots first (S579: tools/grid_fair.mjs with grid_bots.mjs - the 2-turn fair bot is the instrument; grid_sim's old bots are too weak to balance on), then seats, then two fresh critics at 8+.
## METHOD (S579, measured): A COMMITTED OPPONENT LOSES A 1 v 1 DUEL - he picks his next turn before you move and must do it: a 2-turn player wins 100% with it shown, 88% with it HIDDEN; simple fixed lines beat the thinking opponent 81-99%. Showing less is not the fix on its own. Settle with the owner (Q-355 + the three options in S579_DIGEST 'What this means') before more grid rules; no new rule layer on the intent until then.

# S580 handover (written 2026-11-28, S579 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S579_DIGEST.md`.

## S580: DO THESE FIRST
1. Ask him how grid.html v0.579.4 played (http://127.0.0.1:8797/grid.html; ops board link "Puncher's chance"): the Move /
   Defend / Attack bar, speed, "he thinks now", the camera (Q / E). His S577 playtest rule: balance, fun, clarity + bugs with
   a fix, build 1-10, ideas.
2. HOW MUCH OF HIS TURN TO SHOW + WHAT HE COMMITS TO (his call, board Q-S294-355; the page has ?show=first / ?show=kind to
   try): the numbers and the three options in S579_DIGEST "Late measurement" / "What this means" - commitment is the leak. Offer: show his step + the KIND of attack (punch / sits back), not which punch and not the second punch; or
   1 in 4 shown turns a feint. Measure each on `node proto/twohands/tools/grid_fair.mjs n=4 seed=7 opp=smart info=<full|
   nosecond|none> [lie=0.25]` (2-turn player, ~3 min a run) - a reading player 55-65% is the bar.
3. Counter-punchers: ctrGuard (a set counter also guards 1) is ON since v0.579.6 - fair v fair seeds 7 + 8: Ghost 39-40,
   Snapshot 38-39 (from 33), Iron 48-50, Truck 53-54, out 60. Still at the band's edge: one more small lever for the counters
   (`grid_fair.mjs n=10 opp=fair info=none tune=<flag>:1`, ~2 min a seed); slipClose and ctrFree moved nothing.
4. grid_lines against smartIntent (needs a `opp=` switch like grid_fair) incl. an intent-reading line, under 40%.
5. Then design v3 + two fresh critics (PCDESIGN3).
6. His click: suspend the old public Render site (the safety check refused Claude's click).

7. HIS IDEA, BUILT (v0.579.10): Plant your feet (+1 action point a turn for punches while planted). Fair v fair seed 7:
   counter-punchers 49-50 (fixed), Truck 31 (was 54) - check seed 8, find why Truck (speed 4, cardio 5), one lever. Ask him
   how planting plays.

8. Q-355 IS ANSWERED (chat): "ok go with step + attack, build it" - built v0.579.11 (he plans his punches on his own turn).
   A 2-turn reader still wins 90% (n=2): see S579_DIGEST last section for the next two options; close Q-355 on the board.

## Rules learned in S579 (also in memory)
- A bot that only looks one turn ahead is either reckless or frozen on this grid: balance on the 2-turn bot (grid_fair).
- Sims must seed Math.random too (the intent planner used it: the same seed read +-5%).
- A page module edit needs a hard reload in the pane (`location.reload()` after navigate) or the old .mjs stays cached.
- Picking the menu for a new turn must happen BEFORE the tiles and the menu are drawn (a stale menu made a Jab click end
  the turn while he watched).
- Pausing / suspending an outside service (Render) is refused by the safety check even on his board answer: give him the
  click path.

## METHOD (S577, owner, still true for the scope): PUNCHER'S CHANCE IS ITS OWN STEAM GAME; design the whole game, build and balance only the main fight first. (The fight's SHAPE changed in S578: the grid above, not the scripted rolls.)

# S579 handover (written 2026-11-28, S578 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S578_DIGEST.md`.

## S579: DO THESE FIRST
1. THE GRID IS THE FIGHT (owner Q-354 "Grid, action points"; spike v0.578.4, http://127.0.0.1:8797/grid.html, ops board
   button "Grid fight (test)"). Ask him first how it played (balance, fun, clarity + bugs with a fix, build 1-10, ideas -
   his S577 playtest rule) - his notes steer it.
2. THE INSTRUMENT FIRST (critics PCCRIT1/2): the bots in grid_rules.mjs botAction are weak - pressure beats them 71-74%.
   Build a fair mixed bot + a READER bot (it reads YOUR habits and the hidden counters of yours it has seen), then
   `node proto/twohands/tools/grid_sim.mjs n=40` every fighter 40-60% on 3 seeds and
   `node proto/twohands/tools/grid_lines.mjs n=10` every fixed line under 40% WITH intents on (grid_lines' lines ignore
   intents - add an intent-reading line: always step out of the red tiles / always counter the shown punch; if that line
   wins, the intent shows too much: hide the second punch or let 1 in 4 intents be a feint, as our tells rule).
3. CAMERA ROTATION (his Q-353 answer "isometrice (angled) with possibility to rotate the camera"): 4 angles (Q / E keys and
   buttons), the boxers keep facing each other, the arrows and red tiles stay right.
4. DESIGN v3: rewrite the fight section of docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md around the
   grid (action points, cooldowns, guard from unused points, hidden counters, HIS NEXT TURN), keep the career sections,
   then two fresh critics (one code-checked, TASK_PCCRIT2.md as the model) at 8+ - only after the bars of 2.
5. Board: Q-S294-352 (retire order.html) unanswered.

## Rules learned in S578 (also in memory)
- Searches: Google AI Mode in the BUILT-IN pane (google.com/search?udm=50&q=...) or Dola; never Arena (daily limit).
- Chrome only in a NEW window of Claude's own; tabs_context_mcp(createIfEmpty) put a tab in HIS window once.
- A measuring tool that detects "nothing happened" must compare positions too: a free step changes only x/y (grid_lines
  cut every pressure turn short until fixed).
- Bot-only balance is only as good as the bots: two "fixes" this session (ring generalship, guard 2/AP) were bot artefacts.
- version.js lines: no apostrophes inside single-quoted strings (node --check caught it again).

## METHOD (S577, owner): PUNCHER'S CHANCE IS ITS OWN STEAM GAME - script your fighter (2 actions a roll: feet + lean + one card), with a run between fights that may borrow anything from FightCamp. Design the WHOLE game (so the fight balance knows what the run adds) but BUILD and BALANCE ONLY THE MAIN FIGHT first. The fight screen = fight.html's look (ring, gauges, big cards) + limb.html's rules and planning. Balance on limb_sim first, then seats; every playtest verdict: balance, fun, depth, clarity + bugs with a fix, build 1-10, ideas.

# S578 handover (written 2026-11-28, S577 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S577_DIGEST.md`.

## S578: DO THESE FIRST
0. SEATS (owner, end of S577): "bots are out of quota you can use ludo,dola,ziva,arena" - Kalli/John/Maria items cancelled.
   COLLECT PCSTEAM1 from Dola (SQ343 -> ops/research/PCSTEAM1_DOLA.md) and Ziva (E:/FightCamp/tmp/pcsteam1/PCSTEAM1_ZIVA.md).
   LAUNCH in the first hour: ARENA (Browser 2, a NEW chat; everything sent is public) - TASK_PCSTEAM1.md as a third design
   answer and TASK_PCVIEW1.md (view research: it can search the web); DOLA has PCVIEW1 queued (SQ349, after SQ343).
   LUDO (skill `ludo` / Ask Ludo, paid until ~11 Dec): once PCVIEW1 is in, two mockup pictures of the ring - isometric
   tiled floor and zoomed top-down - with two fighters and the planned-step arrows, for him to compare.
1. WRITE THE DESIGN (brainstorming skill, project size): docs/superpowers/specs/<date>-punchers-chance-steam-design.md - the
   whole game (fight, camp, ladder, coach, injuries, online) from the five answers + the owner's picture (he OK'd: "its ok
   for now to have the full scope"), the FIGHT section in detail first. Builder check (the skill's subagent) before it
   reaches him; two fresh critics at 8+ depth and fun (one code-checked). Then writing-plans for the fight screen only.
2. THE FIGHT SCREEN (after he approves the design): fight.html's HUD with "your 2 actions / his 2 actions", the move list
   with feet + lean above it (limb.html v0.577.8 picker), ROLL, exchanges played one by one in the ring. One rules engine
   (proto/octagon/limb_mode.mjs).
3. COLLECT MMCPLAY1 (Opus console worker, terminal tab c1 of S577, RESUME_S577_MMCPLAY1.md): docs/MMCPLAY1_RESULT.md.
4. Board Q-S294-352 (retire order.html) - unanswered.
5. HIS IDEA (end of S577): "what if we make it look like traditional isometric turn based with graded floor ?" - an
   isometric ring on a tile grid (ropes and corners as tiles, lateral moves = ring cutting / circling, the two planned steps
   drawn as arrows like Into the Breach). Claude's answer: promising for depth + clarity, costs facing angles in the pictures
   and a balance restart. Test it INSIDE the design: a greybox grid ring (e.g. 7x7, distance = range, edge = ropes) on the
   bots v today's line, then one mockup picture for him. HIS ANSWER: "yes sideways too, like real ring movement, also we
   will try a zoomed-in top down view but need research on which games have the best comments for this and see if we can
   match them or do better" -> research brief ops/research/TASK_PCVIEW1.md moved to Dola (SQ349) + Arena (bots out of quota). Two views to mock: isometric and
   zoomed top-down; pick by what players praise (readability, impact).

## Rules learned in S577 (also in memory)
- A seat bout reads the LIVE rule files: change rules only between bouts.
- Bots and seats disagree on style balance (bots never hit and run; seats exploit one hole): seats decide, bots guard 40-60%.
- Reproduce a seat's bug before fixing it (2 of 9 did not reproduce).
- A fresh headless Edge profile signs itself in to his Microsoft account: limb_page.mjs disables sync and connects to the
  game's tab only; never keep a signed-in profile in a test folder.
- Python heredocs turn a JS '\n' into a real line break: node --check the page's module after every patch.

# S577 handover (written 2026-11-28, S576 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S576_DIGEST.md` (bottom part).

## S577: DO THESE FIRST
0. COLLECT the first SCRIPT-YOUR-FIGHTER bout r27L (started 17:09 on 28 Nov, ran on its own): Dola (Silk, out) v Ziva
   (Body Shop, pressure), `E:/FightCamp/tmp/octcup4/r27l_dola_v_ziva` - VERSUS_DOLA.md, VERSUS_ZIVA.md (Ziva also answers how
   feet / lean / momentum / hard / commit changed its decisions), bout.json.log.txt (roll by roll). Copy into
   ops/research/octagon/cup4_s576/. If it stalled: driver.log says where; re-run the same line (driver.json keeps state):
   `node ops/Tools/versus_by_message.mjs E:/FightCamp/tmp/octcup4/r27l_dola_v_ziva a=dola:dola b=ziva:worker game=octagon v6=1 limb=1 pa=silk pb=bodyshop seed=271 balance=1`
   (Ziva plays from its own chat at 127.0.0.1:7012, brief ops/research/TASK_CUPZIVA576D.md). Report BALANCE only.
1. THE OWNER'S GAME NOW = SCRIPT YOUR FIGHTER (his idea, S576): proto/twohands/limb.html (v0.576.5; ops board button
   "Script your fighter (test)"), rules proto/octagon/limb_mode.mjs, bots proto/octagon/limb_sim.mjs (44-55%, finishes ~49%).
   His notes on the page steer it (he asked in S576: card stats on cards, whole move list, Guard + Breathe only, an
   exchange-by-exchange reveal - all built). Next: the bout's balance asks, measured on limb_sim first.
2. Kicks: Check the Kick still too strong for every seat (r25K, r26K) - measure once a round / always 2 (pool_sim kick=1).
3. Cup r25 boxing (one-card) resumes when the Grok bots have quota. NO ARENA in the cup (owner S576).
4. Unanswered: retire order.html (the old three-moment strip page) and its online play?

## Rules learned in S576 (also in memory)
- Free footwork: a step back must resolve with the step in, before the punches, or Pressure picks every range.
- An always-there card outside the hand needs its own line in engine why().
- Seats only use what the message form names (discard was ON and unused for five rounds).
- Say "costs 1 more stamina", never "+1 stamina" for a price; never jargon like "chip" on a card.
- Heredocs: `` and `
` in a patch become a backspace / a real line break - patch scripts in a file, or String.fromCharCode.

# S576 handover (written 2026-11-28, S575 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S575_DIGEST.md` and
`docs/OCTAGON_V6_RESULT.md` (sections "S575").

## S576: DO THESE FIRST
0. COLLECT cup r24 (v6.9 with the owner's Pressure rules, balance only): John (Truck) v Kalli (Snapshot) ran in the
   background - `E:/FightCamp/tmp/octcup4/r24a.out`, verdicts `r24_john_v_kalli/VERSUS_JOHN.md`, `VERSUS_KALLI.md`.
   REPLAY Claude (Metronome) v Maria (Body Shop): `node ops/Tools/versus_by_message.mjs E:/FightCamp/tmp/octcup4/r24_claude_v_maria
   a=claude:worker b=maria:grok game=octagon v6=1 pa=metronome pb=bodyshop seed=242 balance=1` (run_in_background); play with a
   scratchpad copy of o22.sh (plan; wait until n changes; show) and write `<dir>/VERSUS_CLAUDE.md` with BALANCE + the three styles.
   Bar: Pressure 5 ("just right"). If still 3-4, the ready lever is tieStraight (OFF; Truck 61-62% on the bots - trim it).
   Report BALANCE only to the owner.
1. KICKBOXING on v6.9 (owner: "Cup check, then kicks"): ask him how a kickboxer fights with AskUserQuestion (as S575 did
   for Pressure: getting in, what makes him scary, stamina, the fair answer), build kick cards + their effects (each new
   effect is a row in proto/twohands/status_fx.js), bots n=200 x 3 seeds, then a cup round with balance=1.
2. The fight page (proto/twohands/fight.html, v0.575.12) is what he plays now; his notes steer it. Test with ?auto=N,
   ?pick=<card>, ?alerts=stay and headless Edge screenshots (the browser pane is too small to judge the look).

## Rules learned in S575 (also in memory)
- On the fight page show only what the CARD does with your feet (one arrow: right = forward, left = back), never where
  you stand - "the player will figure out where he ends up". No words on small visual elements.
- A cup round's own driver needs Claude for via=worker: stop it (by PID) before a handover, never leave it to stall.
- He decides between versions on balance numbers from all four seats; give the table and one recommendation.

# S575 handover (written 2026-11-28, S574 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S574_DIGEST.md` and
`docs/OCTAGON_V6_RESULT.md` (section "S574").

## S575: DO THESE FIRST
(after this page was first written, S574 also ran cup r21: v6.9 Kalli v John 7.0/6.5 - r20's 8/8 did not hold; LITE Claude v Maria 7.0/7.0 - up from 6.5/5.5; comboHalf, cutOnce (v6.9), circleFeint now ON. Start with cup r22 on BOTH. OWNER (S574, twice): "can you plesae rate the balance and stop judgiung the fun" - every cup brief asks BALANCE + the three style scores FIRST, and every report to him gives only those (no fun/depth numbers); the open asks are in docs/OCTAGON_V6_RESULT.md "Cup round 21".)
0. FIRST (owner S574: "focus on balance first then fun and depth also try my version too"): LITE (his v2.7 + the fewest
   fixes, `v6=1 lite=1`) to fun 8 / depth 8 like v6.9. Cup r21 on LITE (the Range Jab repeat tax is ON since r20 - not yet
   played). Open asks (r20): the man ahead guards out the last two exchanges (John, Maria); the cut shows a card EVERY
   exchange - once a round (John); Cut the Cage loses to the cheapest paw (John); the step-in jab should show itself (Maria).
   Each: a TUNE switch OFF, pool_sim, ON between rounds; bots now v6.9 44-55%, LITE 46-57%.
1. v6.9 cup r21 with the other two seats (r20 fun 8 / depth 8 was Claude + John only). Pairings: Kalli v John, Claude v
   Maria. `node ops/Tools/versus_by_message.mjs E:/FightCamp/tmp/octcup4/r21_<a>_v_<b> a=<seat>:<via> b=<seat>:grok
   game=octagon v6=1 [lite=1] pa=<id> pb=<id> seed=21x`; Claude plays with a scratchpad o21.sh (copy of
   oct6.sh: plan / exit 3 = tell / show) and writes <dir>/VERSUS_CLAUDE.md. A balance ask goes by
   `node ops/Tools/grokbot_direct.mjs send <seat> <file>`, collected by E:/FightCamp/tmp/octcup4/balance_ask/wait.py <dir>.
2. COLLECT: LAYERS1 (worker, rendering on 28 Nov 03:00; family b committed 61da431ec), RULES569 (chain_p2), TYPES1
   (docs/TYPES1_RESULT.md), KICKFIX6 (chains).
3. His card art idea (S574: "gritty graphic-novel ink illustrations with bold rim lighting matching card color"; his UI kit:
   ops/research/octagon/v27_uikit/) once he says the fights are balanced. BUILD1 round 4, MMCPLAY1, LONG3 when a seat frees.

## Rules learned in S574 (also in memory)
- Balance first means: rate BALANCE from every seat, not fun/depth, until he says otherwise.
- His files are the line: check his card text before saying a rule is his (the Stance Guard repeat cost was ours).
- Bots cannot see stalling or feint-farming: those fixes are measured by the agents; the bots only show they break nothing.

# S574 handover (written 2026-11-28, S573 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S573_DIGEST.md` and
`docs/OCTAGON_V6_RESULT.md`.

## S574: DO THESE FIRST
0. FIRST (owner S573: "Next session"): measure the three balance fixes from the v6.6 balance rating (all four seats 6/10,
   Out-Fighter 4 from all four; docs/OCTAGON_V6_RESULT.md): John - 2+ speed faster stops the slower punch outright; Kalli - a
   neutral reset costs the man ahead on the live score 1 stamina; Maria - a Step-In Jab catching a fake lands the damage OR
   closes the range, not both + Lead. Each a TUNE switch OFF, pool_sim n=40, then ON the ones that lift the out-fighters
   (Metronome 43%, Long Night 35%) without breaking 40-60%, then ask all four for a balance rating again.
1. OCTAGON CUP ROUND 18 on v6.6 (statuses + live score; fun 8 is the target; v6 best r15 7.5, r17 v6.5 7.25). The v6 cup has its own
   table from r14 (Kalli 10, Claude 10, Maria 5, John 0) - the owner asked for it. Pairings next: Claude v Kalli, John v Maria. `node ops/Tools/versus_by_message.mjs
   E:/FightCamp/tmp/octcup4/r17_<a>_v_<b> a=<seat>:<via> b=<seat>:grok game=octagon v6=1 pa=<id> pb=<id> seed=17x`; Claude plays
   with a scratchpad oct6.sh (plan; exit 3 = WAIT for your tell - `show` until "TELL: his card", then choose). 
2. Open asks after r17: a widening cut should score (John); the Step-In Jab off a fake pays too much (Maria x3); a
   counter-puncher needs a way out of Close (Maria); tell the cut man which card his cut showed (Claude); a cutman card
   between rounds (Claude). Measured and left OFF (bots 37-61%): heavyTrade (a heavy punch trades through a faster straight - John r15, Claude r16; Maria
   r16 wants the opposite: the fast jab should keep the slow puncher off) and stanceTax=2. Open asks: Pull Counter 5 -> 4
   (Kalli r13 + r15, Maria r16: one counter decides a round; the 6 = his 5 + the +1 reflex bonus), a rocked man gives something
   up (Maria r15, Claude r16), a live round score (Kalli r12, r13, r15), the always-there cards still half of all plays (r16).
3. COLLECT: LAYERS1 (worker tab of S572; paused itself for his ArcheAge at 01:30 on 28 Nov), RULES569 (chain_p2); KICKFIX6 COLLECTED by S571 on 28 Nov (docs/KICKFIX6_RESULT.md: F6 trial fails, 4 of 9 bars; F7 = F6 + low kick check + head kick 2 stamina + clinch smothers kicks, brief ops/research/TASK_KICKFIX7.md, launch when the PC is free of ArcheAge).
4. BUILD1 round 4, MMCPLAY1, LONG3 when a seat frees.

## Rules learned in S573 (also in memory)
- A bot pool cannot see a safe card being overplayed (the Stance Guard was played 9 of 18 by two agents; the bots never did):
  a free always-there card needs a cost from the start.
- Check an always-there (virtual) card everywhere the hand is checked: legality, combos, discard (two bugs this session).
- The tell's log line is read by BOTH men: name who sees whose colour.

# S573 handover (written 2026-11-28, S572 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S572_DIGEST.md`.

## S573: DO THESE FIRST
1. OCTAGON CUP ROUND 13 on v5.3 (ON in cards_v5.mjs): `node ops/Tools/versus_by_message.mjs E:/FightCamp/tmp/octcup4/r13_<a>_v_<b>
   a=<seat>:<via> b=<seat>:grok game=octagon v5=1 pa=<id> pb=<id> seed=13x` (Claude a=claude:worker, plays with a scratchpad
   oct.sh: seal with `versus_oct.mjs plan <bout> who=a card=..`, wait until `n` changes, `show`). Means: r10 7.25/7.0,
   r11 7.75/7.25 (best), r12 7.5/7.0 - FUN 8 is the target. Open asks: two Close attacks per deck (Pressure and Out-Fighter
   ran dry at Close), guard v guard should cost something (Kalli), Pull Counter too strong an opener (John).
2. v6 = his v2.6 fight rules + his v2.6 boxing cards (BOX-01..12, FIQ-01..04, SYS-01 Signature Stance Guard - always
   available; Desperation Surge; non-stacking speed cap) as proto/octagon/cards_v6.mjs + `v6=1`, never touching v5. Watch:
   Shoulder Twitch Feint and Low-Kick Fake cost 0 and beat Counter AND Defend; Initiative +2 (on v5 the bots put
   Pressure at 57-64% with +2). Bots first, then one cup round on v6 beside v5.3.
3. COLLECT: LAYERS1 (tab c1 of S572; cross family passed, docs/LAYERS1_RESULT.md), RULES569 (tab c1 of S571, no result page
   yet), KICKFIX6 (two balance chains since 22:43, tables building; results in ops/research/s558_balance/results/kickfix6_*.txt).
4. Board: Q-S294-348 (C: drive 8 GB: AMD usage log + Ollama installers - his files, never delete without his yes);
   Q-S294-349 (v2.6 career layer: answered in chat "leave the league design after we balance the fights" - close it);
   Q-S294-350 (which v2.6 list: his synchronized files agree - close it).
5. BUILD1 round 4, MMCPLAY1, LONG3 when a seat frees.

## Rules learned in S572 (also in memory)
- His Chrome: never open tabs in his window; if Chrome is needed, a NEW window for Claude's tabs.
- Bots never hold twice (holdTax read 0 change) and finish 10% where agents finish ~50%: some rules only the cup can show.
- A say(v, ...) line prints the defender's name first - check log grammar after every new rule line.
- Check his design files card by card against each other before building (v2.6 came in three rounds: real names, blank
  card pages, CSV and PDF with different cards, then a synchronized pair).


# S572 handover (written 2026-11-27, S571 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S571_DIGEST.md`.

## S572: DO THESE FIRST
1. OCTAGON CUP ROUND 7 on v4.6 (ON in fighters_v4.mjs; never played): Claude (silk) v Maria (snapshot), John (truck) v
   Kalli (longnight). `node ops/Tools/versus_by_message.mjs E:/FightCamp/tmp/octcup4/r7_<a>_v_<b> a=<seat>:<via>
   b=<seat>:grok game=octagon v4=1 pa=<id> pb=<id> seed=7x` (run_in_background); Claude plays with a scratchpad
   oct.sh (seal = `versus_oct.mjs plan <bout> who=a card=..`, wait until `n` changes, then `show`) and writes
   <dir>/VERSUS_CLAUDE.md (format: ops/research/octagon/cup4/r6_claude_v_kalli). Means so far: v4.5 r6 fun 7.0 depth
   7.0 (depth AT target). FUN needs 8. Every change: a TUNE flag OFF, pool_sim n=40 (keep 40-60%), then ON between
   rounds - never mid-bout (the engine is re-read every exchange). Next asks in S571_DIGEST "Not done".
2. COLLECT: RULES569 (tab c1, docs/RULES569_RESULT.md), TYPES1 (tab c2, docs/TYPES1_RESULT.md), KICKFIX6 (its two
   chains ran as background bash of S571 - if gone, resume from docs/KICKFIX6_RESULT.md commands; results in
   ops/research/s558_balance/results/kickfix6_*.txt).
3. LAYERS phase 1 APPROVED (owner S571: "Yes, do all moves"): launch ops/research/TASK_LAYERS1.md as a console worker
   FIRST THING if ArcheAge is closed (renders need the PC without the game; it was open at the end of S571, RAM 90%).
4. BUILD1 round 4 (a hurt part must actually take cards in the probe) when a seat frees; MMCPLAY1, LONG3.

## Rules learned in S571 (also in memory)
- Agents finish far more bouts than the bots (87% v 48%): a bot finish band is no target for agent fun; watch bout length in the cup.
- The cup's v4 help printed no v2/v3 rules until S571 - check `versus_oct.mjs help v4=1` after every rule change.
- A display that leaves out a bonus the rules use (NOW speed) reads as unfairness to players - one function for both.

# S571 handover (written 2026-11-27, S570 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S570_DIGEST.md`.

## S571: DO THESE FIRST
1. OCTAGON (the owner's own design; his target "keep playing until you reach until 8 fun 7 depth"): FIX THE STAMINA LOCK
   first (proto/octagon/engine.mjs) - the dead-hand swap must count cards unplayable by RANGE only (not stamina), a swap
   pays no reshuffle penalty, a man under 3 stamina gets +1 for an exchange he does not attack. Bots (`node
   proto/octagon/pool_sim.mjs n=40`) keep the pool inside 40-60%. Then finish the v4 middleweight cup (drafted:
   ops/research/octagon/cup4/draft.log): rounds 2-3 = Claude (Iron) v John (Ghost) + Kalli (Body Shop) v Maria (Snapshot);
   Claude v Kalli + John v Maria. `node ops/Tools/versus_by_message.mjs <dir> a=claude:worker b=<seat>:grok game=octagon
   v4=1 pa=<fighter> pb=<fighter>`; Claude plays with scratchpad oct.sh-style seal / wait / show. Report the means
   against FUN 8 / DEPTH 7 (v3 was 7.0 / 7.25). The counter that answers nothing costs 2 STAYS (owner: "this stays of
   course its very good even better i think than what mmc does").
2. WORKERS: KICKFIX6 and RULES569 were STOPPED at the end of S570 to free memory (owner: "Yes, free it" while he played):
   relaunch both from ops/research/TASK_KICKFIX6.md and TASK_RULES569.md (their committed results show where they were).
   BUILD1 (tab c1) was on its round-3 probe - collect it.
3. LAYERS phase 1 (docs/LAYERS0_RESULT.md): every family re-rendered with `layers=1` masks, one render at a time, to a
   seat; his look at http://127.0.0.1:8797/order.html?layers=1 first.
4. Queue: TYPES1 (his four card types inside Puncher's chance), MMCPLAY1, LONG3 (Arena, Browser 2).

## Rules learned in S570 (also in memory)
- When he plays (ArcheAge 7 GB): one worker; ask before closing or pausing - he said "you have my permission" in S570
  for that one time; the safety check refuses Stop-Process / suspend without it.
- A cup's Gemma seat loads 9 GB (llama-server): unload after (`ollama.exe stop gemma4:12b`).
- `git rm --cached` + `git commit -- <dir>` puts the files back; proto/ has a .gdignore now.

# S570 handover (written 2026-11-27, S569 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S569_DIGEST.md`.

## S570: DO THESE FIRST
0. ONERULES1 FIRST (owner S569: "shouldnt kicks and everything else get worked all at once ? because how it knows the
   current changes ?"): kick.html and head.html are hand-kept copies WITHOUT the v0.568.12 feint fix - KICKFIX5 measured
   on yesterday's rules. ops/research/TASK_ONERULES1.md: build every page from order.html (make_kick.py, make_head.py),
   re-measure the kicks winner there, then stack the winners (COUNTERS2 H3b, RULES569, kicks) one at a time and measure.
1. COLLECT the three console workers that ran overnight: KICKFIX5 (docs/KICKFIX5_RESULT.md - the owner wanted the kicks
   finished on 27 Nov; a finished version goes on kick.html), COUNTERS2 (docs/COUNTERS2_RESULT.md), RULES569
   (docs/RULES569_RESULT.md - R5 the exchange that gets dearer first). Missing page = read the tab / E:/FightCamp/wt_tmp
   logs, relaunch with "resume from docs/<ID>_RESULT.md" (a worker stopped for memory never restarts itself).
2. BUILD1 (his Breachway idea, ops/research/TASK_BUILD1.md) to a free seat: design + greybox probe + two critics at 8+.
3. LAYERS: he said "we can buy the animations and cascaduer now if needed" - ask ONCE whether Cascadeur (Indie) and the
   Animo boxing pack are bought; then LAYERS_SCOPE_S569 phase 0 (holds + jab, one man per picture, ?layers=1).
4. MMCPLAY1 (agents play Mixed Martial Cards from its own rules) when a seat frees; LONG3 to Arena (limit resets daily).
5. Public site is at v0.569.7; v0.569.8-9 (guard cards, strip pictures) need his OK to push (a push cuts bouts).
6. Services: page server 8797, gate 8798, match server 8796, Gemma - they survived the last session; check with
   Get-NetTCPConnection before starting copies (S569 started duplicates and cut a Gemma bout).

## Rules learned in S569 (also in memory)
- Heredocs eat backslashes (a `
` became a line break three times): Edit tool or String.fromCharCode(10).
- One heavy thing of mine at a time beside the workers: a 2 GB game copy + headless runs stopped two workers for memory.
- To playtest an Electron reference game: back up its %APPDATA% folders, run it on the hidden desktop with --mute-audio
  --remote-debugging-port, drive it through CDP (scratchpad cdp.mjs / play_mmc.mjs), restore the saves after (diff -rq = 0).

# S569 handover (written 2026-11-27, S568 - Opus 5.5)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S568_DIGEST.md`.

## S569: DO THESE FIRST
1. FEINTFIX2 IS DONE AND ON THE PAGE (v0.568.12): G1 'a feinting hand guards nothing before its feint' (his correction),
   8 of 9 bars on both seeds on the page's own rebuilt table; G2/G3/G12/G13 not taken (they kill the overhand, the feint
   or the Hearns film). The loop is still 35/53/37% (bar 30): a next feint round only with a new idea. COLLECT KICKFIX4
   (arena/b9de29e2): arm `python -u ops/Tools/arena_watch.py 180 KICKFIX4=b9de29e2:docs/KICKFIX4_RESULT_ARENA.md`; its
   result page still carries the S567 BLOCKED line - judge it by its commits / pull request. IT WENT SILENT at 04:14 UTC on
   2026-11-27 (189+ min, last commit 'E3 table and N=56 seed=1 volume baseline'): open its Arena chat (Browser 2,
   chat id b9de29e2) and send 'Keep working' - an Arena chat that ended its turn with runs queued does nothing. The live match server was
   restarted in S568 after the feint fix (owner: 'Yes, restart it'); Gemma now rejoins by itself after a server restart.
2. RESTART FOUR SERVICES in terminal tabs (they die with the session): page server `python proto/cardgame/serve.py 8797 twohands`,
   the gate `powershell -NoProfile -ExecutionPolicy Bypass -File proto/twohands/site/run_gate.ps1`, the match server
   `node proto\twohands\site\match_server.mjs`, and GEMMA `node proto\twohands\site\match_llm_bot.mjs` (the local AI he plays).
3. HIS ANSWERS (ask the ones still open, short): his play of the hand of cards + lanes (v0.568.9-11); head moves onto the
   main page (measured first) or drop the Head row; Q-345 tells (cut / try once more); the public push of v0.568.1-11
   (ASK FIRST, a push cuts bouts); COUNTERS round two (the worker's fixes) or park; keep three moments or work on one
   action (ONEACT1 said: a toy for the pace); the 1.9 GB AMD usage log on C: (his file; C: AMBER).
4. Then LONG3 after the feint fix; INSIDE1 Phase 2 when his game is closed.

## Rules learned in S568 (also in memory)
- A local model is a real-time player only with think=false and num_ctx 8192 (Ollama's default context here is 262,144:
  20 s a beat). It holds ~9.5 GB loaded: the watchdog went RED on memory - load it only during bouts.
- Python heredocs eat backslashes: a `\b` became a backspace byte in ring_ui.js, `\n` a real line break. Patch scripts go
  in a file (Write tool), or use the Edit tool; check with `od -c` when a regex is involved.
- "Nothing appears" from him = the change is too small to see, not a cache: make the choice plain (its own row, its own
  words), check it with real clicks in the browser and a full-size still before saying it is fixed.
- A terminal tab's prompt line after a worker ends is a suggestion, never his words.

# (below: the S568 handover as S567 wrote it)

# S568 handover (written 2026-11-27, S567 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S567_DIGEST.md` (both parts).

## S568: DO THESE FIRST
S568: (1) collect the four Arena runs - FEINTFIX2 (95892a39: G1 'the feinting hand does not guard first' is a CORRECTION by his word, it goes on the page if it holds the bars; the best of G2 / G3 on top if G1 alone does not fix the loop), SHORTBEAT1 (2a3d0ae3), TELLS5M (4c40abf4: fails = his keep-or-cut, no fifth round), KICKFIX4 (b9de29e2: judge by its pull request). (2) RESTART THE THREE SERVICES in terminal tabs (they die with the session): page server `python proto/cardgame/serve.py 8797 twohands`, the gate `powershell -NoProfile -ExecutionPolicy Bypass -File proto/twohands/site/run_gate.ps1`, the match server `node proto\\twohands\\site\\match_server.mjs`. The Render site needs nothing. (3) After ANY page change he should see publicly: make_site.py + push the test repo (it restarts the public server: ASK FIRST, it cuts bouts). (4) Then LONG3 (the jab that meets him does health) after the feint fix; the screen's clarity (three reviewers: 5, 5, 7): a per-moment cover row, the range named large, a guided first beat; point versus_by_message.mjs at the match server; INSIDE1 Phase 2 (his game closed). NEVER ask about the Cascadeur plan or the packs.

## Rules learned in S567 (also in memory)
- After ANY edit to a .js / .mjs file: `node --check <file>`. An apostrophe inside a single-quoted string killed version.js and play_cli.mjs.
- Read a test line before the commit, in its own step: `cmd | tail -1 && git commit` commits on a failing test.
- A push to the public test repo restarts the public server and cuts online bouts: ask him first.
- Never run the Antigravity tool (agy.exe) while he is at the PC: it opened tabs in his browser.
- He does not want to be asked about purchases (the Cascadeur plan, the packs): he says when they are bought.
- One move a hand a beat: say rules like that ON the page; three of his messages in a row were the page not saying what it had done.
- Scripts with apostrophes or nested quotes go in a file (Write tool, the scratchpad), never in a heredoc.

## Services (all three die with the session: restart them in terminal tabs)
- page server 8797: `python proto/cardgame/serve.py 8797 twohands`
- test link gate 8798 (his tailnet, https://beast.tail6f2f5c.ts.net:8443): `powershell -NoProfile -ExecutionPolicy Bypass -File proto/twohands/site/run_gate.ps1`
- match server 8796: `node proto\\twohands\\site\\match_server.mjs` (the gate passes /api on to it)
- PUBLIC: https://punchers-chance-test.onrender.com - Render, Free plan, from E:/FightCamp/tmp/punchers-chance-test (make_site.py builds it; push = deploy). His Render and GitHub are signed in in the built-in browser pane.

## S567 in one screen
S567 (Fable), part 2. ON THE PAGE (v0.567.1 to v0.567.9, all pushed): punch cards show the ranges they reach and damage beside stamina, his punches too; a Replay round button at the bell; health, stamina, guard and ground as round gauges; move names in the commentary are links to their cards; after a pick the overview comes back with the move in its lit row (owner: 'i selct an action to go as second and it deltes the first one' - one move a hand, now said), a move card can be dragged onto a slot, the no-step feet card reads 'Stay put (no step)'; the strip has two sides (his 'like rune colossieum'): yours left, his right, his slots fill as each moment plays with the result timed to the picture. NEW PAGES: scene.html (four famous exchanges on our rules, checked on film: 10 of 14 match the ring; the timed counter and the check hook do not exist in our rules), online.html (Play online). PLAYING EACH OTHER: proto/twohands/site/match_server.mjs (port 8796), reached on his tailnet through the gate (:8443/online.html) and PUBLIC on Render: https://punchers-chance-test.onrender.com (private repo ICOON-Studio/punchers-chance-test, a personal code + the notice, Free plan; codes in proto/twohands/site/data/tester_codes.json on this PC). THE AGENTS' LEAGUE (his ask; versus.mjs, versus_by_message.mjs, league.mjs): 15 bouts, Claude (Opus console worker) 13 points, Ziva 12, Dola 9, John 7, Maria 3, Kalli 0; mean verdicts fun 7.4, depth 6.8, clarity 7.2, variety 6.0; every top seat names the FEINT as the broken plan; Antigravity out (its tool opened tabs in his browser). REVIEWS: Arena solo ALLPLAY3 fun 8 depth 8 clarity 7 variety 7; Ludo from a still fun 7 depth 8 clarity 5 variety 6; Toribash read (TORIBASH_NOTES_S567). COLLECTED: TELLS4M (4 of 7, not for the page), PROGP4 (no new upgrade pair passes two seeds), LONG1 (none; with LONG2 none). FIXED ON THE WAY: play_cli.mjs could not start since the S565 rename (a quote), version.js broken for one version (an apostrophe), a commit that went out with a failing play test.

# (below: the S567 handover as S566 wrote it; its METHOD lines all stand - quote them)

# S567 handover (written 2026-11-26, S566 - Fable 5.2)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this page, then `ops/research/S565_DIGEST.md` (S566 is the section just below).

## S567: DO THESE FIRST, IN THIS ORDER (written at the S566 wrap-up, 22:05 on 2026-11-26)
1. DO NOT ASK HIM (S567: "not yet and stop asking"): he says when these are bought or looked at. The three were:
   - the Cascadeur paid plan ("not now i will do it tomorrow"; Indie is enough; Free cannot export; 40% off annual until 7 Dec);
   - the Animo "Boxing Additional" pack, RenderHub, $69.99 ("this is very good ... i will buy this also tomorrow");
   - his look at the strip + preview + held-hand words + still dashed line (v0.566.3 on http://127.0.0.1:8797/order.html).
2. COLLECT WHAT RAN OVERNIGHT (all four were alive at 22:02):
   - console workers on the PC: KICKFIX4 (tab c1; F1 table + trial committed 20:51) -> docs/KICKFIX4_RESULT.md;
     TELLS4M (tab c2; step 1 committed 20:09, on the version-4 runs) -> docs/TELLS4M_RESULT.md. They commit to main by
     pathspec themselves: `git pull` brings their results. If a result page is missing, their tabs are gone with the
     session: read E:\FightCamp\wt_tmp\<ID>\*.log, then relaunch with the same prompt (ops/research/WORKER_S566.md).
   - Arena (BROWSER 2: `select_browser`, Browser 1 shows Log in): LONG1 arena/cba93bd0 (on L2), PROGP4 arena/efb38a10 (on
     its 4th card). Arm `python -u ops/Tools/arena_watch.py 180 LONG1=cba93bd0 PROGP4=efb38a10` under Monitor. An Arena
     chat that ended its turn with runs "queued" does nothing: open it and send "Keep working".
3. THEN, by what he bought: TASK_CASC_MCP (the overhand first; 2026.3 is installed, our channel answers, csend's output
   return is broken: fix first) and TASK_GUARDSTANCE1 (his idea: four readable guard stances, the preview adjusts first).
   WATCH A PACK'S PREVIEW BEFORE USING OR RECOMMENDING IT. LONG1 + LONG2 judged together -> TASK_LONG3 (the jab that meets
   him does health). INSIDE1 Phase 2 stills. No Godot change was made in S566: no export was run.
4. PARKED BY HIM: the "Step in a moment later" button (Q-344) - stays on wait.html, do not ask again.
5. ZIVA: plan cancelled, paid until 2026-12-19 - give it heavy work before then; the free model only after.

## S566 in one screen (read first)
HIS TWO MARKS ON THE Q-344 PICTURE, BUILT (v0.566.1; stills on 8787/review; his look is the gate):
- C520 "can you add a strip with slots for each action so it is clear what happens when ,and player can drage the slot to
  change the order , also would be nice if a holographic preview plays the current sellection" -> `proto/twohands/strip_ui.js`
  (loaded after body_ui.js by order, head, kick and so by the built punch and wait pages): three numbered slots under the
  ring, a card per moment (name, what it does at the range it happens at, what its hand leaves open), drag a card to
  another slot (a click: one slot earlier); a see-through blue copy of his boxer (`#ghost`, the blue runs with red masked
  away) plays the chosen moves once after every change and again while the mouse is on the strip, the playing slot lit.
  It hides the page's old chip row and body_ui's sentence row; rules untouched (it sets P.ord and calls plan()).
  `window.stripState()` is the browser check; `beat_shot.mjs` beats take `"hold": [ms, ..]` (more plan shots, the strip's
  state printed) and `"plan_only": true`.
- C521 on the help box "i do not understand what it does, maybe reoharse and use basic terminology" -> body_ui.js: "Choose
  your moves: 1. Click a part of your boxer (the blue one) ... 2. Its moves show here: click the one you want."; the top
  bar says "click your boxer to choose his moves".
- Q-344 IS CLOSED: PARKED. On the board he wrote "idonot understand what you mean"; after a plain explanation in chat he
  said "park that for now ? what do you think ?" and Claude agreed. The late step stays on wait.html (measured, working),
  NOT on the main page; do not ask again unless he brings it up. LESSON: a board question names the thing the player
  sees ("the Step in a moment later button"), never the measure ("holds the bars on both seeds").
COLLECTED: TELLS3M (docs/TELLS3M_RESULT.md): 4 of 7 bars, NOT for the page - obeying every tell blind wins +8 / +10 / +29
points over the no-tell control (a fake hides under 3 damage, so it costs nothing), and the reader bot is wrong in the
probe. -> ops/research/TASK_TELLS4M.md (reader bot fixed, then version 4: a fake may hide ONE 3-damage punch).
KICKFIX3 (docs/KICKFIX3_RESULT.md): E2 and E3 5 of 9 at N=56, the limp loop capped; E3 is the base. ->
ops/research/TASK_KICKFIX4.md (checked low kick costs 2; the low kick keeps the rear hand up; both; plan mix both ways).
NOT LAUNCHED: arena.ai showed "Log in" in Chrome (his sign-in; asked). The lite mirror is pushed (4ed19e17): once he is
signed in, open two chats and name the two TASK files. KDPIC1 NOT LAUNCHED: the watchdog was RED on memory (96%) with
ArcheAge open. LONG1 (cba93bd0) and LONG2 (193e5c2c) were still running at the end (LONG1 quiet 90 min on its L2 / L3
tables: open its chat before calling it dead).
A page_play_test of head.html or kick.html takes 3-4 minutes each beside his game: run them in the background.
RUNNING AT ARENA (Browser 2) since 20:34: LONG1 cba93bd0 (told to keep working) and PROGP4 efb38a10. Cascadeur: his "not now i
will do it tomorrow" - ask once at the start whether the plan and the 2026.3 update are done, then launch TASK_CASC_MCP.
ZIVA: Basic plan CANCELLED on his word (S566), paid until 2026-12-19: give Ziva its heavy work (playtests, motion) BEFORE
that date; from 2026-12-20 the free model only (about 50 small messages a day), never propose re-subscribing.
KDPIC1 COLLECTED (docs/KDPIC1_RESULT.md, tools/pics2d_ko_room.gd): the knockdown stays inside the ropes and the stage (he
turns as he falls, a share of his travel cut; 0 jumps). LEFT: from the furthest-back spot the stage still cuts him (needs
the page to follow the downed man: a ring_ui.js change, not done). THE OVERHAND IS BLOCKED: no take in our files, 12 Ludo
candidates, none an overhand -> it is the FIRST take of TASK_CASC_MCP.
CASCADEUR 2026.3 IS INSTALLED (2026.3.0.17632, S566 21:18). Our hidden channel works on it (/health: server 0.4.0); csend.py's
printed output no longer comes back (fix first); 2026.3 serves MCP itself at 127.0.0.1:8765/mcp, so no bridge. All of it is in
TASK_CASC_MCP.md 'State after S566'. LEFT FOR HIM: the paid plan ("not now i will do it tomorrow"). Chrome still holds a
leftover 'Unconfirmed 397121.crdownload' (600 MB) in his Downloads: his to discard.
PACKS (S566): no pack lists an overhand. The Animo Boxing Animation Pack is REJECTED by him on sight ("all its hooks look
terribel and aim at the sky"): never recommend a pack before watching its preview. The Animo "Boxing Additional" pack
(RenderHub, $69.99: knockdowns, hit reactions, Philly shell): "this is very good", HE BUYS IT TOMORROW - ask once, then fit
its knockdowns and start ops/research/TASK_GUARDSTANCE1.md (HIS IDEA: each guard set-up its own readable stance, the
preview adjusts first, the fighter hops into it on Fight). Bought files stay out of AI tools and the public mirror.
CASCADEUR (his S566 mail + "you do the rest"; "should we wait or work on 3d at the same time at punchers chance ? we could
use the 3d fight on it too"): ops/research/TASK_CASC_MCP.md written - scope = takes Puncher's chance is MISSING, authored
in Cascadeur 2026.3, rendered by our picture tools (one take serves both games); NOT the realtime 3D fight code. We already
drive its script server (ops/Tools/cascadeur/): no new bridge first. WAITS FOR HIM: a paid plan (Free exports .casc only;
Indie is enough) and his update from 2026.2.3 to 2026.3. Told him: yes in parallel, as ONE narrow worker, after KDPIC1.
LONG2 COLLECTED (docs/LONG2_RESULT.md): NONE for the page. The page already lands the waiting cross (a cross from Long in
29-30% of Long beats, 11-13% land, nearly all on a man stepping in). K2 (the cross half) 8 of 9 page bars on both seeds but
the +1 is spent on the high lead it causes; K3 (jabs score 2) changes NO bout: the solver's worth() counts health, never
points, so a points-only rule moves nothing. Its next step: the jab half in HEALTH (a jab landing as he steps in from Long
is a counter, +2), alone and with K2. JUDGE WITH LONG1 when it lands, then one brief (LONG3). The strip's drag is proved
with a real mouse: `beat_shot.mjs` beats take `"drag": [from, to]` (slot 3 -> 1 and 1 -> 2 reorder as they should).

## METHOD lines - quote all of them in your first message
- ## METHOD - THE GAME IS CALLED PUNCHER'S CHANCE (owner S559: "We will name it "Puncher's chance" for now"; S565: "why you
  call the game with the wrong name ?", "wtf ? i didnt mean to add a mechanic , it was the name of game"). "Ring
  Switches" was Claude's working name: NEVER say it to him, on a page, on the board or in a question. Old notes, file
  names, code comments and the lines below still carry it - read it as Puncher's chance. The comeback switch S559-S562
  built under the game's name is "All in" now (punch.html, a trial page; ids pch / punch_chance_* / PUNCHCHANCE1-2 keep
  their spelling). He never asked for it: his keep-or-cut call after he tries it. Bots only have judged it (version F:
  8 of 9 bars on both seeds, comeback 10% -> 15%, knockdowns 2.3-2.5); no playtester and no critic has seen it.
- ## METHOD - RING SWITCHES IS THE MAIN LINE (owner S553, S555). The pages: `proto/twohands/order.html` (boxing, the
  source), `punch.html` (order.html + the Puncher's chance switch: BUILT by `python proto/twohands/tools/make_punch.py
  [tweak.json]`, never edited by hand), `kick.html`, `head.html` (head movement, with its own pictures since S561),
  `body.html` (the lit-limb toy). The rules sit above each page's `// ---- the page` mark.
- ## METHOD - THE SLICE IS BALANCED ON THE INSTRUMENT, NEVER BY HAND (owner S555). A change is a tweak file first;
  `node proto/twohands/tools/balance.mjs table` + `play n=84`; rules_test 37, kick_test 12, head_test 11, punch_chance_test
  13, page_parse, page_play_test 4 (`page_play_test.mjs punch.html` for the copy). A weaker strike lands MORE.
- ## METHOD - THE FIGHT MUST BE SEEN: HIS CAMERA (S559 #16), one fixed ring camera, every render `south=blue`. A new rule
  or picture is proved SHOWN with `node proto/twohands/tools/beat_shot.mjs <out> <page> '<beats json>'` (headless Edge;
  it prints the pictures a beat played; a beat can set `"hp": [yours, his]`).
- ## METHOD - A HEAD MOVE IS STAGED WITH THE GLOVE THROUGH THE PLACE THE HEAD WAS (S561, `tools/pics2d_head.gd`): never
  the plain miss staging (it gives ground: "he stood far away"). The slip is a lean from the Spine bone; the roll takes
  pro_right_weave on both men.
- ## METHOD - ONE ART AGAINST ITSELF FIRST (owner S549, S559 "Yes, kickboxer first").
- ## METHOD - CONSOLE WORKERS IN PARALLEL (owner S559), up to 3 through `ops/Tools/claude_cm.ps1`; the Workflow / Agent
  tools are refused. NODE-ONLY MEASURES GO TO ARENA: `git push`, `python ops/Tools/lite_mirror.py --lean push`, Chrome
  arena.ai/agent (wait ~12 s for the repo selector), a prompt naming the committed TASK file. While his game is open: ONE
  job on the PC, no second render.
- WHEN HE SAYS "ON THE BOARD" ASK WHICH BOARD IN ONE LINE IF IT IS NOT PLAIN (S561: "a jumpsuit for punchers chance on
  the board" was a jump button on the OPS BOARD; a new playable page always gets its jump button there the same turn:
  `ops/Tools/opsboard/roadmap.html`, the PAGES list).
- Appended comments are `/* */`, never `//`.
- ## METHOD - THE TELLS (S563, S564; his "show opponents intentions like card games?"): NEVER his whole plan; ONE body tell
  from the beat he already chose (5 of 5 playtesters). VERSION 3 is the current one (`play_cli.mjs ... tells=3`,
  tells.mjs LIES3/CAP3): a fake never hides a bigger punch, at most 2 a round, a second rule of his own state. It reaches
  the page only after TELLS3M (bars against the no-tell control - the page's men are beaten 67-83% by the control alone)
  and his yes - as a POSE of his body (TASK_TELLS2PAGE) plus the cue word in the ring's corner badge, never near the men.
- `play_cli.mjs` and `tells.mjs` are imported LIVE by every running playtest: keep old calls working when you change them.
- ## METHOD - NOTHING NEAR THE FIGHTERS (owner S562: "i told you do not put text or anything near the fighters"): no bar,
  tick, label or marker on, under or beside the men. Ring readouts in ONE badge in the ring's top-left corner, the rest in
  the panels; a readout says what it means for a choice (memory feedback_nothing_near_fighters_s562).
- ## METHOD - EVERY CLIP STARTS AND ENDS WHERE THE MEN STAND (owner S562: "the distance between fighters is not consistant
  when clips play"): a run is made at each page range it can happen at (`tools/pics2d_anim.gd range=` / `short=1`), proved
  by the edge table (hold before, first frame, last frame, hold after; > 8 px = a jump), never by a shrunk strip.
- ## METHOD - A CLOUD RUN IS WATCHED, NOT POLLED (S565): arm the Monitor tool on `python -u ops/Tools/arena_watch.py 180
  <ID>=<branch id> ...` (30 min, re-arm): one line when a run's result page carries its done line, a STALL line after 75
  quiet minutes (a table build commits nothing for an hour: open the chat before calling it dead). Read a branch with
  `git fetch --no-write-fetch-head --no-tags https://github.com/ICOON-Studio/FightCamp-Lean-lite.git
  +refs/heads/arena/<id>-fightcamp-lean-lite:refs/lite/arena/<id>`, then `git diff --name-status refs/lite/main...refs/lite/arena/<id>`
  and `git show <ref>:<path> > <path>` for each ADDED file (never a whole branch, never Arena's Merge).
- A NEW SLOT IN A PLAN'S ORDER (S565, the 'wait') must be known to `proto/twohands/body_ui.js` words(): it reads
  `ACT[P[sl]]` for every slot. page_play_test does not load body_ui.js - only `beat_shot.mjs` (headless Edge) caught it.
- ## METHOD - EVERY PAGE CHANGE HAS A VERSION AND A CHANGELOG LINE (owner S565: "add a changelog with every fix showing
  which version we running"): `proto/twohands/version.js`, newest first, v0.<session>.<n>, plain words, same commit.
- A COPY PAGE IS BUILT, NEVER EDITED: punch.html by make_punch.py, wait.html by make_wait.py. After any order.html edit run
  both, then page_parse + page_play_test on order, punch, head, kick, wait; wait_test 5.

## His words in S565
"how can i get my brother a link to test the game ? also maybe add a changelog with every fix showing which version we
running"
-> BUILT: `proto/twohands/version.js` (the list; the top entry is the running version, shown as v0.<session>.<n> beside
the sound button on every page) and `proto/twohands/changelog.html`. THE RULE FROM NOW ON: every change a player can
see or feel on a page adds one plain line at the top of `RS_CHANGES` with a new number, in the same commit; then
make_punch.py + make_wait.py. A measure that changed nothing on a page is not an entry.
-> THE LINK: "make it public but ask for email (maybe nda proof ) when someone sign ins and you keep a log of who uses
the link ?" and, on the host, "i use render / onrender" -> ops/research/TASK_TESTLINK1.md (decided: a Render WEB SERVICE
running our own small Node server in front of a built copy of proto/twohands; sign-in = email + a personal code Claude
makes per tester; a confidentiality notice whose acceptance is recorded; a visit log at /owner/log; Render reads a NEW
PRIVATE repo ICOON-Studio/punchers-chance-test, never the main one).
Then he asked "or can you do it via tailscale ?": YES - Tailscale is installed and signed in here (machine beast; it
already serves tcp 9791 for something else: never touch it). The same gate, identity from Tailscale, nothing on the web,
PC must be on, his brother installs Tailscale and is shared the machine (limit the guest to the game's port first).
WHICH WAY IS HIS CALL (asked in chat): Tailscale (private, PC on) or Render (always on, browser only).
HE CHOSE "Tailscale". BUILT AND LIVE ON HIS TAILNET (S565): the gate `proto/twohands/site/server.js` (GATE_TEST 7),
https://beast.tail6f2f5c.ts.net:8443/ -> 127.0.0.1:8798, his log at /owner/log. START THE GATE AGAIN in a terminal tab at
session start (`powershell -NoProfile -ExecutionPolicy Bypass -File proto/twohands/site/run_gate.ps1`): it ran in the
S565 session's tab. The notice is APPROVED ("Yes, use them"). Steps for him: docs/TESTLINK_INVITE_STEPS.md (from Tailscale's docs). OWED:
reading HIS access rules (he signs in to the Tailscale admin page; Chrome showed the login page) to give the exact
edit - DONE S565: the guest rule is SAVED in his Tailscale rules (members keep everything, invited guests reach
port 8443 only; details and the undo in the steps file). LEFT: his invite (Machines -> beast -> Share), then check his
brother appears in /owner/log and cannot open the address without :8443. (Old line: the limit-to-one-port rule BEFORE he
invites his brother (his other served pages would be open to a guest); the invite is his click. See the task's STATE.
(The Render lines below are the other way, not built.)
BUILD AND TEST IT ON THE PC FIRST (server.js + server_test.mjs + make_site.py need nothing from him). Then HIS part:
connect the test repo in his Render dashboard (Blueprint) himself; free or paid instance (asked); the testers' emails;
his OK on the notice's words (draft it for him). NOTHING IS PUBLISHED before those.
Also asked, unanswered: close the worker consoles left from S560-S564 (idle, about 1.5 GB together)?

## OPEN ON THE BOARD
Q-344: "Your step a moment later holds the bars on both seeds. Put that switch on the main page?" (Yes, main page / Keep
its own page / Drop it). On "Yes, main page": moment_gap_b.json's three rule edits + make_wait.py's page patches go into
order.html, `balance.mjs table out=proto/twohands/vtable.json` is rebuilt (15 min at jobs=2), punch.html and wait.html
rebuilt, the page tests, `balance.mjs play n=84` on two seeds, body_ui.js already knows the wait.

## RUNNING AT THE HANDOVER (Arena runs are on ICOON-Studio/FightCamp-Lean-lite; collect as the METHOD line says)
- LONG1 arena/cba93bd0 (TASK_LONG1.md) - the stopping jab (L1), the lead hand as a fence (L2, Dola), both (L3), control L0.
- LONG2 arena/193e5c2c (TASK_LONG2.md) - Kalli's waiting cross: K0 counts what the page already does (a cross at Long
  already lands on a man stepping in), K1 her two bonuses, K2 the cross half, K3 the jab half.
  JUDGE BOTH TOGETHER: bars 8+ of 9 on both seeds and never under the control; the jab's use up (real anchor: the jab is
  40-44% of punches thrown by pros, G99_COMPUBOX_AVERAGES; on the page the two jabs are ~27%, the head jab 8%); Long at
  most 45% of beats; the man walking in still gets in. One version goes to him as a toy page (make_<x>.py, as wait.html).
- TELLS3M arena/181a4c7c - passes -> ask him on the board (one line + the words-tool transcript): the tell on the page as
  a pose of his body? -> TASK_TELLS2PAGE.
- KICKFIX3 arena/c178d87d (quiet for 90+ min, its chat alive on a long run: open the chat).
- BOUNCE1 DONE (99d787712, docs/BOUNCE1_RESULT.md): both men bounce while he plans (2.6 cm dip, two a second; numbers
  BOB_DIP_M / BOB_SWAY_M / BOB_CYCLE in tools/pics2d_bob.gd, BOB_S in ring_ui.js). One page screenshot checked here (his
  camera, blue left, nothing near the men); his play closes it. THE RENDER SLOT IS FREE: launch KDPIC1 (TASK_KDPIC1.md)
  as the next console worker, one render at a time, his game closed.
- Page server: `python proto/cardgame/serve.py 8797 twohands` (check it after any session archive).

## COLLECTED IN S565 (results on main)
- KDHEAL1: keep the get-up [6, 4]. KDFIRST (own count): on the page the man dropped first wins 13% (UFC 34.4% when the
  fight goes on), dropped twice 9% (7%). Reported to him. If he wants the "walk into a punch at 1 health" exploit gone:
  measure "up on no more than he had, no stamina refill" - never a lower floor.
- MOMENTGAP1: B (only the step a moment later) 8 of 9 on both seeds; A (a free wait anywhere) 7 of 9. wait.html built on
  its own table (vtable_wait.json). Q-344 asked.
- CLINCHFIX3: none (H1 48 / 57 / 53%, H2 37 / 58 / 42%, bar under 30%). THIRD FAILED CLINCH ROUND: no fourth clinch fix.
  The loop in probe_clinch.mjs is "step in, FEINT, OVERHAND" then "clinch"; without the clinch the same man wins 7-13%.
  CROSS-CHECK (ops/research/s558_balance/results/clinchx_<base|d|e|f>_loop.txt, n=60, the page's own table): today
  38 / 63 / 70%; D (the feint opens the overhand only Inside) 33 / 42 / 37%; E (a punch landing in your feint moment
  wastes it) 25 / 33 / 32%; F (both) 22 / 25 / 25% - UNDER THE 30% BAR AGAINST EVERY MAN, the clinch untouched. The
  clinch was never the exploit: it paid for a feint-then-overhand nobody could cover. If JABLAND2 F holds 8+ of 9 on
  both seeds (Arena), F is the page change for the landing bar AND the clinch loop: re-run probe_clinch on F's own
  table, then tweak -> order.html. If only D or E holds the bars: the same check on that one, H1 added if it misses 30%.
- AIEMPTY1 (collected after the ship, docs/AIEMPTY1_RESULT.md): NONE as briefed, WITH A FINDING. Filtering his empty
  beats (ai_no_empty.json) takes them to 0 in his plain beats but makes him stronger: the player-bot's wins v the Jabber
  76 -> 77%, v the Slugger 71 -> 63%, v the Body Snatcher 75 -> 52% (the brief's bar was "within 5 points"). His empty
  beats were a hidden handicap the S555 skill numbers were set with - and today the player-bot beats every man 71-76%
  (his S555 words: "vs the jabber you win very easy"). 53% of the empty beats come from the solved mix itself (a back
  off at Long with no punch, a step in at Inside): a rules question, not a filter. NEXT (his taste: how hard the men
  should be): AIEMPTY2 = the filter + the three skill numbers set again on the instrument to a target he names.
- JABLAND2 (collected after the ship, docs/JABLAND2_RESULT.md): NONE. The jab half works in every version (jab lands
  34-42%, thrown 7-10%). But any feint fix kills the feint AND the overhand in the solved mix (1-2% of beats, floor 3%):
  D 7 of 9 both seeds, E 8 of 9 (nearest), F 7 of 9; the surviving feint-overhand pairs still land 83-94%. SO THE CLINCH
  CROSS-CHECK'S WINNER (F: the loop 22-25%) CANNOT GO ON THE PAGE. What is known: the loop stands on the feint leg; the
  fix must cut the feint -> overhand opening WITHOUT making the feint worthless. NEXT (a design question, ask Kalli and
  Dola with both result pages, then one probe): e.g. the feint opens only ONE line (his reacting hand), the overhand needs
  the Inside AND a spent opponent, or the overhand's own price and reach change. The jab half alone (version c's: the
  rear glove held high catches the jab, the jab costs 0) can be measured for the page on its own.
- ALL IN (the comeback switch): his S565 words "sounds fun if it is balanced properly" and "but how would that work later
  if we add mma and the fight is on the ground ?" - kept as a trial page. Answered as a direction only: on the ground the
  all-in action is a committed FINISH (a submission attempt or a ground-and-pound burst): it ends or nearly ends the
  fight if it is not defended, and a failed one costs the position (he escapes or reverses). Design it before any MMA
  page; first let real players try the boxing one (him, then a playtester round - play_cli has no punch.html mode yet).
- HIS QUESTION "how are we progressing with knee,elbow,head intergration ? have the balnced finished or not yet ?" was
  answered: boxing 7-8 of 9 (the overhand), head movement 7 and 8 of 9, kicks 5-6 of 9 (KICKFIX3 running), knees and
  elbows NOT STARTED (the instrument reads the punch tables, so they are measured the day they are added). Order stays:
  one art against itself first, kickboxer first.
- PROGP2 (his Q-340 "Yes, a choice"): at Sharp "cheaper or faster" is a real choice for the Overhand only (57% / 55%),
  nearly for the lead uppercut (59 / 53). The hook's cheaper card is dead (43%); body hook, rear uppercut and body cross
  always take cheaper; the cross is too strong both ways (62 / 63); the jabs have nothing to give. NEXT: PROGP4, a pair
  of its own for each punch (docs/PROGP2_RESULT.md lists one candidate pair each, unmeasured) - a brief with
  `## Feedback loops`, per-man damage and reach read from the man's own table (probe_sharp.mjs has stamina and speed).
- INSIDE1 steps 1-4 + GLIDE2 (the S564 render worker): Inside is 0.55 m, everything at Inside re-made, 0 jumps there;
  punches 33 jumps -> 2, head moves and kicks 43 -> 8. Left, named in the result pages: the low kicks' last picture
  (8-10 px), red_low_kick_missed and red_jab_missed refused by the camera at Long and Mid. INSIDE1 Phase 2 (the
  see-through overlap where the men cover each other) is NOT started: 3-4 Inside stills to him first.

## FIRST (in this order)
0. S566: his look at the strip + preview; Arena sign-in -> launch KICKFIX4 and TELLS4M; items 2 and 3 below are DONE or
   superseded by the S566 section (JABLAND2 none, TELLS3M and KICKFIX3 collected).
1. His answers: Q-344, the consoles. Collect what has ended (arena_watch prints it).
2. JABLAND2 + the clinch cross-check -> one page change if a version holds the bars (tweak -> order.html, table,
   balance two seeds, both make scripts, the page tests, head.html too).
3. TELLS3M -> the board question, then TELLS2PAGE. AIEMPTY1, KICKFIX3.
4. LONG1 + LONG2 -> one Long rule as a toy page for him.
5. BOUNCE1 collected (your own look at its pictures) -> KDPIC1. Then INSIDE1 Phase 2 stills for him.
6. TASK_PROGP4.

## Waiting on the owner
- Q-344 (above); his play of wait.html ("Pick your moment" on the ops board), the body view (order.html), punch.html.
- The old worker consoles.

## Seats
Arena for node-only measures (push, `python ops/Tools/lite_mirror.py --lean push`, Chrome arena.ai/agent, wait ~15 s for
the branch selector, a prompt naming the committed TASK file; the branch id is the last 8 characters of the chat URL);
console workers (`ops/Tools/claude_cm.ps1 --model claude-opus-5-5 --permission-mode auto "<prompt naming the TASK file>"`);
Ziva for playtests; Dola by `play_by_message.mjs via=dola`; Antigravity by `via=agy`; Grok bots (John, Kalli, Maria) -
`gbot.py send --to "<bot>" --file <f>`; `seat_queue.py drain` collects a seat answer now instead of at the half hour.

## Model for S566
Opus, medium effort, Fast off - collecting six measures, his answer to Q-344, then one page change at a time.


# S597 late / day / 04:00 blocks (moved out by S598, 2026-12-04)

# S598 handover - S597 LATE BLOCK (written 2026-12-04 ~afternoon by S597, Opus 5.5). Newer than the DAY block below.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this block.

## RUNS STILL GOING (6 console tabs of the S597 session - they are YOURS: collect, never relaunch)
Each writes in its own worktree E:/FightCamp/wt/<name> off main. On landing: merge/push if the worker did not, retire the worktree
(log origin/main..HEAD empty + status clean except .import/.uid), then the next step:
- DEFENCE4 (c53) -> two fresh critics from its briefs (bar 7, depth + balance, no fun score).
- MATCH32 (c58; pushed the page v0.597.32 already, finishing a paid-counter run) -> two fresh critics.
- RESOLVE1 (c66; part 1 e759cf5b5) - his Hearthstone ask: each beat resolves card by card, narration types in as it happens
  (absorbs NARRATE8) -> its critic brief.
- PIVOT2 (c69) - pivot as a reaction to a SHOWN card, on the rules copy -> critics if the probe passes.
- KICKFIGHT2 (c70) - kicks read LOW / HIGH, LEGS meter, a real knee, .exe kick-name leak -> its critic brief.
- OVERHAND2 (c71) - his "the overhand doesnt look good": judged in the ring camera frames (tools/overhand_read.py red on OVERHAND1
  first); it posts its own board question "Overhand round 2 ... OK?".
NEXT AT A FREE TAB: PROGRESS3 (TASK_PROGRESS3.md, main checkout, node only), then SPECIALS1.

## DONE IN S597 LATE
HOLOFIX1 (701716727, 94aff6017): OUR muscle holo on every card and plate in both homes (the tube figure is gone; HUDC6's flat body
undone). HUDC6 merged (ae5b334c7, v0.597.33). KICKFIGHT1 critics 6/7/4 + 6/6/4 -> KICKFIGHT2. PIVOT1 probe failed -> PIVOT2.
PROGRESS2 complete -> PROGRESS3. OVERHAND1 judged wrong by him -> OVERHAND2. NARRATE8 folded into RESOLVE1.

## HIS ANSWERS / CORRECTIONS (quote if relevant)
- Q-S294-390 "Keep the card fight" (no real-time action control in the FIGHT). BUT I had told him wrongly that nothing like it existed:
  FREE PLAY is built (FREEPLAY1, TITLE > FREE PLAY in the 07:29 .exe: WASD, J/K/U/I/O/L punches, heavy bag, raw clips). I corrected
  it in chat. If he asks again: the card fight is the fight, Free Play is the sandbox. Check git log before saying a thing is missing.
- "why did you wrote that brief" (the holo): a critic line copied without prior_research. Memory feedback_holo_is_his_s597.
- His question "what is the right method, are you using it now?" (animation) - answer given: the 14 patch rounds ran ~10-17 Nov
  (ANIMFIX1 -> S510); FIGHTPLAYER2 (raw clips, footwork makes distance, a clip chosen to fit, captured reactions, one join, IK only
  the last 30 cm) was built S510-S513 but its films scored 3.5, below the old player's 4.5 - it was never finished, because the fight
  became the card fight with 2D ring pictures. It IS used now in Free Play and in each new take (fix in the take, judged in the game
  camera: OVERHAND2), never as layers.
WAITING ON HIM: Q-383, Q-385, Q-387, Q-389 (decks: credits / keep / cut grapple pictures), VOICE2 money call (Google credits).
No .exe export unless he asks ("i dont need the exe now"). No public site push without his word.

# S598 handover - S597 DAY BLOCK (written 2026-12-04 ~11:05 by S597, Opus 5.5; UPDATE this block at the very end). The ~04:00 block below is older.
- HIS 4 DEC ASKS (late): (1) "fix the holo everywhere" - our muscle holo (holo_m/holo_f) only ever shipped on the .exe plate; web plates + cards in both homes drew a tube SVG/polyline figure, and HUDC6 (my brief) hides the .exe one behind a FlatBody -> HOLOFIX1 (c65) phase 1 now, phase 2 after HUDC6. Showed him ops/previews/s596_holohud2/zoom_after_*.png. (2) "text/narration to appear as it happens ... each card resolved like hearthstone" -> TASK_RESOLVE1 (beat by beat, card v card, the line per beat; absorbs NARRATE8, which is superseded) starts after HUDC6. PROGRESS2's remaining probes run in my own shell (wt_tmp/PROGRESS2/runner.sh); then its two critics from docs/progress2/.
Start: `git pull && python ops/Tools/agent_comms.py start`, then this block.

## METHOD (quote in the first message)
- S597 NARRATE: the narrator's WHY comes from the rules (a cause record), not the log - NARRATE7 builds it (both homes).
- S597 DEPTH: measure the thinking premium against the BEST no-read habit (coverMulti, always-COVER), never a random guesser (DEFENCE3
  critics). S597 HIDDEN1: hiding the lead LOWERS thinking (T 32.4 > zone 28.7 / line 28.6 > "an attack" 26.4) - show more, not less.
- S596 NATURAL / THINKLIFE / FIGHTPLAYER2 / GRAPPLEMAP: unchanged (see below).

## FIRST MESSAGE: prototype v game
The product is the .exe. Last .exe: BUILD 5 (Builds/, 07:32 4 Dec): narrator, ringside call ("YOU HIT HIM WITH / THE JAB / FOR 3 TO THE
HEAD"), cards v4, title fits 1080, tired defence. HE SAID "i dont need the exe now": no export unless he asks (S597 broke this once).

## RUNS (4 Dec ~11:05; 6 console tabs max; retire each worktree THE MOMENT its run lands - E: fell to 10.6 GB)
RUNNING: KICKFIGHT1 b (c44; Part C will ADD kick frames to assets/fight4/men - tell the S596 session (GROUNDLOCK1) when it lands or
Part C is clear), NARRATE7 (c47), HUDC5 (c48; owns the corner bounds failure the S596 session reported), PROGRESS2 (c51),
DEFENCE4 (c53), DECKS4 critic (c57). Peer: S596 session runs GROUNDLOCK1 (boots on the floor in the render; asks before writing
assets/fight4/men).
NEXT AT A FREE TAB: MATCH32 (ops/research/TASK_MATCH32.md: bust at 31 decided punch by punch, GO ON / STAND), then PIVOT1, SPECIALS1.
Each landed design: two fresh critics (bar 7, depth + balance, no fun score); below 7 = another round, never his board.
LANDED S597 DAY: build 5; CARDFACE5 (Q-383), OVERHAND1 (Q-384), SHARPMEN1, FIGHT4FIX1 (tiredDef ON), NARREXE1 B, HIDDEN1 (Q-387),
MATCH31 (critics 4-6, none stays -> MATCH32; Q-385 carries it), DEFENCE3 (critics 6/7, 6/6 -> DEFENCE4), DECKS3 (critic 59 faults)
-> DECKS4 (22.5 Ludo credits, ~10 left; MMA gloves black decided; Q-386 updated), CASCREFINE1 (peer; critics 4, feet float = render).
CRITIC_PACK has the card fight section now (MATCH31 critic A said it had none).
AFTER NARRATE7 LANDS (it owns these files): the narrator still says "Iron attacks" / "Next: Iron attacks" where HUDC5 made the HUD say LEADS -
  F4Narrate.gd :178 / :228 / :352 + narrate4.js twins -> "leads" (both homes). DECKS4 critic: 33 faults (6/10) -> DECKS5 (grapple cards
  re-posed from our rig first; ~10 Ludo credits left). Main .godot cache: 329 OVERHAND1 imports copied in from wt_tmp/HUDC5/imp (S597).
HUDC5 landed (b959847ef); its fresh critic 5: MATCH 7 / READ 6 (docs/hudc5/exe_critic5_review.md, 12-point list) -> HUDC6 AFTER
  NARRATE7 lands (booth one fixed home top right, one place for what happened, flat punch lead + ring under his feet, one-row hand).
NARRATE7 landed (112122705): on main fight4_watch_test ok (179 beats, BOUNDS 0) + fight4_replay3d_test ok (76 beats, diff 0). Its film
  critic still to run (a tab: python tools/video_critic_frames.py ops/previews/s597_narrate7/narrate7_film_a.mp4 --brief
  ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5 --out ops/previews/s597_narrate7/narrate7_film_a.mp4.critic.md).
  HUDC6 (c61) carries NARRATE7 item 3 (the .exe booth) + the booth one home top right in both homes.
NARRATE7 film critic 6.5 (why 6): the chain drops scoring lines, a WHY repeated 6 of 14 -> NARRATE8 (TASK_NARRATE8.md) AFTER HUDC6.
DECKS5 landed (v0.597.29; 8.5 credits); its critic 6/10, 35 faults - three rounds stuck at 6 -> Q-S294-389 (buy credits / keep / cut
  grapple pictures), supersedes Q-386 and Q-388. No DECKS6 before his answer. PIVOT1 running (c64).
STILL OPEN: the boxing deck's own fight cards keep the old star spark (outside DECKS4's brief). VOICE2 waits on his money call
(Google credits depleted: top up / AI Studio free page in a NEW Chrome window / Ludo).

# S598 handover (written 2026-12-04 ~04:00, UPDATED ~05:05 by S597 - Opus 5.5; S597 handed over on context size). He runs ArcheAge around 6-7 AM but said "no dont pause anything bro m,
# i will let yo uknow when": NOTHING is paused automatically (the S597 RAM guard monitor is OFF) - pause only on his word.

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then ops/research/S597_DIGEST.md (sections "Late
night"). Older handovers below are history.

## METHOD (quote these in the first message)
- S597 NARRATE: THE NARRATOR'S WHY COMES FROM THE RULES, NOT FROM THE LOG (NARRATE5 6, NARRATE6 6: WHY 5, SOFA 5). A `cause` record
  where the roll is made; the narrator words it; sizes proven in the DOM. No new guessing layer in narrate4.js / F4Narrate*.gd
  before NARRATE7 (audit first) is scored.
- S596 NATURAL / THINKLIFE: fight pictures are fixed in the takes and renders, not the order / timers. FIGHTPLAYER2: no new
  correction layer in scripts/fight3d. GRAPPLEMAP: a ground answer is a way on the map. (Full lines further down.)

## FIRST MESSAGE: prototype v game (his S595 rule)
The product is the .exe. Last .exe: BUILD 3 (Builds/, 01:05, 9ced150ff; WHAT_TO_TRY "S597 build 3"). BUILD 4 was started at 03:20
from wt/s597_export2 and STOPPED on his word ("i dont need the exe now") - Builds/ still holds build 3. docs/WHAT_TO_TRY.txt already
has the "S597 build 4" block (fight screen round 4, cards v3, FREE PLAY, DECKS): export from a clean worktree off main when the PC
is free and he is not playing (`git worktree add --detach <wt> origin/main`, seed_godot_cache.ps1, `OUT=/e/FightCamp/Lean/Builds sh
tools/export.sh` in the worktree, then the shipped-pack fight4_screen_test via godot_slot). CHECK `cd` SUCCEEDED before any git
command in a worktree (S597: a cd to a retired worktree failed and `git restore` + `checkout --detach` ran in main - repaired, no loss).
The ops board's buttons open today's files (web v0.597.21; KICKBOXING button = fight4.html?deck=kickboxing). Public site (brother / friend): v0.597.8 (1e2bfea); a push needs HIS word.

## WHERE EVERY RUN STANDS (4 Dec ~04:00; console tabs, 6-tab cap; one worker on the .exe fight screen at a time)
RUNNING: SHARPMEN2 (c25, render chain -> ships the 1024 pictures; no export from MAIN until then), DEFENCE3 (c28, probe),
NARREXE1 part B (c32, the narrator booth on the .exe screen; wt/narrexe1b), FREEPLAY1 (c35, on main 562d2e0ac; film + critic
command still to come), KICKFIGHT1 (c37, web part first - he wants to PLAY it; then the .exe port), OVERHAND1 (c39, his words: "the
fighter leaning his body in and the punch coming from out and above behind him"; Cascadeur shared with CASCREFINE1 - one at a time).
DONE TONIGHT: HUDC4 (a67e1e655; critic HUDC4C MATCH 7 / READ 6 -> HUDC5), CARDFACE4 (2b49ed854; critic 7/6/5 + his marks ->
CARDFACE5), NARRATE6 (81f524caf; critic 6 -> NARRATE7, METHOD), DECKS2 (9cf966481; critic 11 faults -> DECKS3), CRITICS3.
LATE S597 (04:00-05:05, main session built on the web page, all on main):
- KICKFIGHT1 part A on main (c060e3fe9) + the board button. Main's working tree had FIGHT4FIX1's (S596 session) UNCOMMITTED edits
  in fight4_rules.mjs / fight4_check.mjs / fight4_habits.mjs / hand_ui.js (tiredDef, blockKeep, tradeLead, dmgX - all default 0);
  merged by hand with the kick deck (backup scratchpad merge597/), checks green (KICK 54/0, FIGHT4 156/0). THOSE EDITS ARE STILL
  UNCOMMITTED IN MAIN: ask the S596 session / its worker to commit them, never discard them.
- v0.597.16 red "CANNOT USE IT: ... it needs Close" on a card's hover panel (his "the tool need to say in red why it is not usable").
- v0.597.17 exchange tiles: the pair picture fills the tile, words over it on a see-through fade (his "make text transparent").
- v0.597.18-.20 THE HAND (his "can read anythiing ... mma will ahve a lot of cards" + his target idea + the note he pasted):
  proto/twohands/f4_hand.js - HEAD / BODY / LEGS columns with live numbers, compact two-row faces when the row is full, out-of-range
  chip, fan, his HEAD/BODY rings light a column. v0.597.21 cards BY AREA: click HIS figure (top right) = that area's attacks only;
  click YOUR figure (top left) on his lead = that area's defences (head: Block high / Slip-Roll / Step back / Clinch; torso: Block
  low; legs: Block low + Step back), never picks for you. The ring men are one picture: not clickable yet.
- VOICES: the old 106 lines were Ludo speech line by line (Eric / George) -> inconsistent. His "make 2 annoubncer voices talking one
  like bispnh and the other like dc ormioer" -> TASK_VOICE2: OUR two characters in that spirit (Ricky Vane, British play-by-play;
  Marcus "Big Mac" Dell, American analyst) - never a real person's voice / name / catchphrase. The tool he remembered = ops/Tools/
  gemini_tts.py (S434). Sample script ready (docs/voice2/sample/lines.json); the run FAILED: "prepayment credits are depleted" on
  Google AI Studio -> HIS MONEY CALL (top up, AI Studio's free page in a NEW Chrome window, or Ludo with one fixed voice). Ask it.
- His ideas -> briefs: HIDDEN1 (his "yes": show only head/body, only straight/hook, or only "an attack" - thinking premium per
  version, best on a test page), MATCH31 (his "Yes, test both": Agonia match-the-last-card + 31 bust on a rules copy, test page).
QUEUE (briefs in ops/research/TASK_<id>.md), in this order - launch at each free tab (6-tab cap):
1. CARDFACE5 - WEB half of item 0 done by S597 (f4_hand.js); the worker does the .exe hand (zone columns, NOT tabs), our holo small
   (the gold medallion goes), NO GLOW, damage red / stamina green, no "costs", the red reason line, then the critic's list.
   Web part can start now; the .exe part after NARREXE1 part B.
2. HIDDEN1. 3. MATCH31. 4. DECKS3. 5. NARRATE7. 6. HUDC5 (after CARDFACE5). 7. PROGRESS2. 8. PIVOT1. 9. SPECIALS1.
10. VOICE2 (after his money answer).
Then: REPLAY3D2 relaunch (stills after SHARPMEN2; end-panel buttons after HUDC5 + NARRATE7), NARREXE1 re-sync on NARRATE7, the kick
ring renders (KICKFIGHT1 part C, after SHARPMEN2), the critics each worker prints (run them in a tab: `claude -p` and the Agent tool
are refused here; one CRITICS tab can run several fresh critics in a row).
BOARD: Q-S294-381 "Decks art in each sport's gear - OK?" open (superseded by DECKS3: answer it with DECKS3's sheet). All his 4 Dec
marks (Q-375..380, ops/Feedback/2026-12-04-01..15) are read and in the briefs above.
ANIMATION (his S401 rule): OVERHAND1 now; CASCREFINE1 (S596's, paused while he played) next in Cascadeur; a pivot clip after PIVOT1.
NO PURCHASE NEEDED (his "are we missing animations we need to buy ?"): the gaps are the overhand (ours, now), the clinch shove
(Mixamo pool in his Downloads first) and a referee (not on any screen yet).

# S597 handover (written 2026-12-03 ~13:00, updated ~13:30, S596 - Opus 5.5; weekly limit ~92% before the 16:00 local reset)

Start: `git pull && python ops/Tools/agent_comms.py start`, then this block, then `ops/research/S596_DIGEST.md` (every number).
Console workers on Opus (`--model claude-opus-5-5`, ops\Tools\claude_cm.ps1 via run_in_terminal). At most 6 tabs.

## FIRST MESSAGE: prototype v game (his S595 rule)
The fight is in the .exe (TITLE > NEW FIGHT). The midday .exe (export started 11:32 from the clean worktree E:\FightCamp\wt\s596_export
at a2e3219aa; the 4 fight tests PASS there) carries HOLOHUD2, GUARD2, THINKLIFE3, FEINTANY2 (fake any punch, 4th slot), outBody, WOMENART2;
WHAT_TO_TRY O-T. DONE 12:44 and verified from the shipped pack (failures=0, 30 exchanges; run the pack check from the worktree, not main). Re-run the
export (memory reference_s596_clean_build_and_frame_caps). NOT YET IN AN .EXE: THINKLIFE4, EXCHFLOW1. Say when the next .exe lands.
The browser pages are prototypes: turnap.html is his TURN IDEA's test bench, not the product.

## S597: DO THESE FIRST
1. HIS TURN IDEA (3 Dec, his words in TASK_TURNAP1.md; "3 action points sound too little"): TURNAP1 found 5 AP a turn (the only fair
   pace). HE PLAYED IT and wrote a review (his Claude Doc https://claude.ai/artifact/US2W1bd5gpwKz7FVQ2s7Np, copy
   ops/research/turnap3/PLAYTEST_REVIEW_S596.md): the turn works and the fight is won on HIS turn; the engine is invisible (help text
   says answers cost AP - they cost stamina; card crit 27% v 37% resolved; his tiredness a number); Iron trades every card at 0 AP;
   a 15-AP turn (bank 10 + 5) breaks his "cannot accumulate more than 2 turns"; resting pays for doing nothing. TURNAP2 RUNNING c48
   (counter -15: always-defend +9.1 -> +4.8; always-bank +9.5 - the bank is the hole). WHEN IT LANDS: collect, then launch TURNAP3
   (ops/research/TASK_TURNAP3.md, written: bank cap 5, a trade costs the AP he kept, breath by range, the page shows the engine, his bugs).
   Tell him the results in plain words; his page is the board button "TRY: your turn idea".
2. RUNNING (each writes docs/<ID>_RESULT.md ending "<ID> DONE"; close a tab only at its idle prompt; live_runs.json has them):
   TURNAP2 c48, THINKLIFE5 c49 (feet travel, 4-5 marks, no shared snap home; bar idle 7 / feet 6), GRAPPLEMAP5 c45 (+ MMACRIT6 critics;
   bar 7), IRON1 c50 (Iron 43.3 -> 45+ on the one-step bot, then the gentle body drain bdAll:1,bdPress:2 ON in both homes - BODYDRAIN1
   LANDED 1b125b98c: every drain cut Iron, all kept OFF), PLANWATCH5 c31. SETUP3 LANDED 52df5dff2: the set-up mark still fails
   (cashes too rare, over half are SLIP marks); next = a Mid cash for every fighter, else the mark becomes a hover line only.
   Tab numbers may differ in a new session: find the worker by docs/<ID>_RESULT.md and live_runs.json.
3. NEXT for a free tab: EXCHFLOW2 after THINKLIFE5 (same screen - two workers filming one checkout spoil each other's films, THINKLIFE4's
   lesson): two landed punches in a row as one layered scene, Close renders for the missed jab / body jab, the glove check on trades
   (docs/EXCHFLOW1_RESULT.md sections 2-4). Then an .exe with THINKLIFE4/5 + EXCHFLOW1.
4. SHIP S596: `agent_comms.py ship` was refused at handover only for the running workers' uncommitted research (MMACRIT6_BRIEF, PLANCRIT2_BRIEF, s596_plan5/, turnap2/, s596_grapplemap/) - run it after they land.
5. HIS BOARD: Q-S294-373 (HUD look A/B/C; THINKLIFE4: the men are ~200 px tall on the fight screen, a third of THINKLIFE3's films -
   belongs to that pick), Q-S294-369, Q-S294-372. Quote any answer, act.

6. HIS SECOND PLAYTEST CHAT (claude.ai chat "Game playtest review report", project Puncher's Chance; saved
   ops/research/turnap3/CHAT_REVIEW2_S596.md): scoring hides the fight (15-0 round scored 10-9; the hold warning costs nothing; 10-8 only on
   a knockdown - checked in code: TUNE.wide OFF, holdWarn 3), range ratchet (AI closes free), one-move AI, dead feints, invisible systems.
   Folded into TASK_TURNAP3.md (section "Added 3 Dec 13:15"). On his word ("can you give him the version with your best visuals and rules")
   that chat was SENT punchers_chance_best.zip (fight4 page + rules + bots + turnap + guide + README; art by URL from 127.0.0.1:8797) and asked
   for its own version with rules as TUNE switches + a changelog. WHEN IT DELIVERS (he brings it, or read the chat in Chrome): measure its rule
   changes with the bot harness first, take what passes, before TURNAP3 rebuilds anything.
7. OPEN QUESTION TO HIM: launch PLAYTEST1 (ops/research/TASK_PLAYTEST1.md: a hidden headless-browser agent that plays each new page version
   like a player and writes a review in his chat's shape) or leave playtesting to his chat? His word decides; do not launch before.
8. RENAME (his "should we rename project and folders to Puncher's chance"): DONE where the player sees it - window title (Main.gd) and the
   .exe file details; config/name stays FightCamp so his save folder does not move; folders / repo / tools keep the FightCamp code name
   (156 tool files, scheduled tasks, worktrees, memory path). TODO with the next export: the .exe FILE name (tools/export.sh,
   make_shortcuts.ps1, build_playable.py, godot_desktop/hidden.ps1, register_play_tasks.ps1, TestJump.gd, StrikeBrowser.gd, grapple/*.gd).

9. CARDS2 (his chat delivered at ~13:20 on our real rules): a level / one-point round goes to ring generalship, then effective
   aggression (holds subtract), then who held less. Its file is in ops/research/cards2/from_chat/ (CARDS2.patch rebuilt against
   1b125b98c; Chrome blocked the other 3 downloads - the summary is ops/research/cards2/CHAT_CARDS2_SUMMARY.md). TASK_CARDS2.md:
   launch AFTER IRON1 lands. PLAYTEST1 was restarted at ~14:15 (round 1 hung: Playwright's Chromium is not installed - it now drives the
   installed Chrome, channel="chrome").

10. PLAYTEST1 LANDED 9d57d7264 (an agent played 5 bouts in a visible Chrome on his screen; driver ops/research/playtest1/play.py, reusable,
   --headless flag): fight4 (the .exe's rules) - a TIRED man defends at full strength (blockP/slipP ignore stamina), a full block hands the
   blocker the lead, a harder trade does not take it -> TASK_FIGHT4FIX1.md, queued after CARDS2. Display lies (strip feint/thrown labels,
   stale side panel) listed there for the next screen task. TURNAP3 RUNNING (c54 at 15:06). Order on the rules file: IRON1 -> CARDS2 -> FIGHT4FIX1.


