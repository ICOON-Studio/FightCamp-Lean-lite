# S583 digest (2026-11-30, Fable 5.2) - the fight page works for him: no hang, no scroll, order left to right; rulebook ideas

## Owner calls this session (verbatim)
- "nothing works here for me and i have to scroll which is not helpful http://127.0.0.1:8797/core2.html?vs=claude"
- "make the first action always on the left side of the diagonial line and make sure it plays role the order inthe fight"
- "check these if they can give you ideas for the fight rules" (Boxing: the Game rulebook on Scribd; mmaccg.com/rules)
- On the scheduled 05:00 review being re-prompted to repeat itself: "why is this doing checks if nothing changes ?"

## Built (core2.html, v0.583.1 to v0.583.3)
- **No hang against Claude.** Cause: `?vs=claude` waited for a live Claude session on side 1; none was there. The match
  server (`site/core2_match.mjs`, now port **8801**) has a HOUSE BOT: it takes side 1's step after 1.2 s when Claude is away
  (no side-1 request for 4 min) or after 75 s when he is there and slow. The view carries `claudeHere`, `botIn`, `last.seat`;
  the page's corner reads CLAUDE or HOUSE BOT. An old copy without the bot still sits on 8799 (another session's terminal:
  not killed). Test copy: `node proto/twohands/site/core2_match.mjs 8800` + `?srv=8800`; the cli takes `C2PORT`.
- **No scrolling.** The page is one stage laid out for 1920 x 900 and scaled to the window (`fit()`); the hand cards shrink
  to fit; "what happened" shows in big text where the hand was during the reveal and until Next; the Resting line keeps its
  place; tooltips sit above the element and go on a click; the step wording follows the step's direction.
- **First left, then right.** The beat card shows FIRST left of the line and THEN right of it (was hands on top, feet
  below); a tooltip per beat says what that order does; the Rules panel explains every order.
- **The order decides punch and guard** (`TUNE.coverLate`, ON): punch, then guard = the guard goes up after your punch - a
  punch of his that lands before yours is not blocked; guard, then punch = covered all beat, punch one speed slower.
- `tools/core2_page_play.py <out> <w> <h> [url] [exchanges] [claude]`: plays the page in Edge (shapes by tile and by card,
  X to remove, click-place, drag-place, Fight, Next), prints anything outside the window / clipped / overlapping and the
  spare room. Passed at 1360x633, 1536x730, 1920x911, 1920x945, 1920x1080 and a full bout to the KO.

## Measured (shape mode, one beat shown; ops/research/s583_core2)
- coverLate off -> on. Default bot, seeds 310-312 (n=30): Silk 46-52 -> 44-45, Iron 45-53 -> 49-58, Ghost 47-57 -> 48-56;
  lines 0-11%. Stronger bot N=200, seeds 320-321 (n=20): Silk 30-37 -> 39-45, Iron 55-59 -> 56-64, Ghost 58-61 -> 48-49.
  NEITHER state holds 42-58 on the stronger bot (S582's 43 / 56 / 52 did not repeat on these seeds).
- Iron levers and the knockdown probe: see the bottom section.

## Rulebooks (RULEBOOKS_S583.md) - eight ideas, queued to Kalli (SQ351) and Dola (SQ352) as COREIDEAS1
Knockdown (a heavy punch landing on a punching man: the round ends 10-8, three win) - built as `TUNE.kd` (OFF); one corner
choice between rounds; a blocked beat makes your next punch faster; pay stamina for speed in secret; body shots take cards;
late beats score more; the referee's count; the round card in view.

## Workflow
- `ops/Tools/idle_guard.py`: a session whose first message is `<scheduled-task ...>` may stop (the 05:00 review was
  refused the stop and repeated "all green" five times).
- Animation: every beat outcome on the fight page plays something; 84 outcome x range cases play a stand-in (a slipped or
  rolled punch plays "missed"); Roll has no clip of its own (plays the slip), Circle Out plays the step back. Renders wait
  for his game to be closed (ROLLPIC1 on the map).

## Traps
- A 1920x1080 test viewport is not his window (1920 x 911-945 inside Chrome; second monitor 1360 x 633).
- A shared array in the bot's game copy again: `G.kds` had to be copied in `cloneG` (the look-ahead counted knockdowns in
  the real bout).
- Heredocs: an apostrophe or a backslash-quote in a patch breaks it - patch files go through the Write tool.
- seat_queue briefs are given relative to ops/: `--brief research/TASK_X.md`.
- A balance run with lines=1 on N=200 takes ~12 min for 120 bouts + lines; four at a time.

## Late S583: the pressure fighter on the stronger bot, and the knockdown probe (s583_core2/iron_*.txt)
One lever at a time with coverLate ON, shape mode, n=20 on N=200 (seeds 320 / 321), n=30 on the default bot (310 / 311):
| lever | N=200 Iron | N=200 Silk | default Iron | default Silk |
|---|---|---|---|---|
| base | 56 / 64 | 45 / 39 | 58 / 49 | 44 / 45 |
| Iron cardio 3 | 63 / 66 | 41 / 39 | 55 / 45 | 45 / 50 |
| Iron speed 4 | 56 / 64 (no change) | 45 / 39 | 58 / - | 44 / - |
| Walk In costs 4 | 59 / 65 | 45 / 36 | 53 / 55 | 46 / 46 |
| Iron chin 6 | 56 / 68 | 45 / 38 | 58 / 50 | 44 / 45 |
| knockdown ON | 74 / 74 | 38 / 38 | 55 / 66 | 47 / 41 |
- NO STAT LEVER moves the pressure fighter on the stronger bot (as S582 found for the out-fighter): the fix has to be a rule.
- The knockdown as written (only speed-3 punches, which only the pressure deck holds) hands Iron the fight: it stays OFF and
  needs a version every style can score (e.g. any punch that lands as a COUNTER on a man mid-punch, or one heavy shot in
  every deck).
