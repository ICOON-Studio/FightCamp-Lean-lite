# RESOLVE4 - one verdict card, the same in both homes (S601)

METHOD (quoted from NEXT_SESSION_PROMPT.md, as the task asks): "THREE ROUNDS OF PATCHES SCORED 6 THEN 5 - THE VERDICT IS SAID IN
SEVERAL PLACES AND THE TWO HOMES DISAGREE. The next round is a REBUILD to one verdict card (docs/resolve3/critic_10.png, list in
docs/resolve3/critic_review.md section 5), both homes the same". This round rebuilds the verdict as ONE card from ONE pure module
per home with ONE words table; it does not add a correction layer on the old booth headline.

Decided by Claude: every code choice below (module split, the words table, sizes, where the card sits, the wording "NOTHING
LANDED" in place of the drawing's "ALL BLOCKED" - a slip or a miss is not a block).

## Status: PARTLY DONE - three of the 14 items are NOT built (see "Not done"), so the worker reports RESOLVE4 FAILED.

## What was built
- THE VERDICT, ONE CARD (item 1): `proto/twohands/f4_verdict.js` and its twin `scripts/ui/fight4/Fight4Verdict.gd` (pure):
  `verdictOf(N, L, lead)` -> headline (`<WHO>'S <CARD> GOT THROUGH` / `YOUR <CARD> GOT THROUGH` / `NOTHING LANDED` / `EVEN` /
  `NO PUNCHES`), whose colour, both damages, a Why of at most 10 words (`whyShort`: no %, no beat tag), the next action.
  Drawn by f4_resolve.js (`#rsv`) and `scripts/ui/fight4/Fight4VerdictCard.gd`: x 1262-1902, y 878-1072 (under GROUND1's floor),
  headline 44 px (steps down for a long card name, never cut), tug bar with 28 px numbers, Why 22 px.
- ONE WORDS TABLE (`VW`): the same JSON literal in both files; `narrate_check.mjs` fails on drift; the new .exe test reads the
  page's table from f4_verdict.js and compares key for key.
- NOTHING ELSE SAYS IT at the verdict: the booth box (top right), the rope caption / beat ticker, the bottom's big line + button
  (Fight4Bottom "Big" / web #gobox), the ringside call ("IRON HITS YOU WITH THE CROSS FOR 7"), the NEXT ribbon and the web's
  "IRON'S CRITICAL HIT / You -26 head - Iron -5 head" end cell (.lend) step aside while the card shows.
- ONE PULSING NEXT ACTION (item 8): "YOUR LEAD - PICK PUNCHES" / "IRON LEADS - READY" / "NEXT ROUND" / "THE RESULT"; it presses
  the screen's own continue (Space / Enter still work).
- STAMPS ON TOP, ONE WORD PER OUTCOME (items 3, 11): `stampWord` / `stamp_word` from VW.out (LANDED, CRIT, TRADED, BLOCKED,
  SLIPPED, MISSED, FEINT USED, DOWN, NOT THROWN); the .exe tiles and the web tiles say the same word (LANDS -> LANDED, MISSES /
  FALLS SHORT -> MISSED, ROLLED UNDER -> SLIPPED); the web stamp has z-index over the cards.
- COLOUR = WHOSE GOOD NEWS (item 4): `goodSide` / `good_side` - blue yours, red his; no green on the stamp.
- DECIDED IT as a gold ribbon across its tile (item 6) in both homes; the .exe's non-answer filler line ("No answer") is gone.
- NO EFFECT ON THE FIGHTERS (item 12): the ring shake on a landed beat is removed in both homes; the web's `.fx-streak` is off.
- "?" CARD BACK while it is face down (item 13), both homes.
- DOWN INSIDE THE HEAD RING (item 14): the .exe turns the fallen man's HEAD box red with DOWN in it (exe1080_down.jpg); the web
  puts the DOWN mark at the head.
- The "[3]" beat tag is REMOVED from the verdict's Why (the short Why carries no tag).
- GROUND1 hand-off: the duel lane is under FLOOR 872 (web LANE.y 878 drawn 0.84 x, #rslane top 872; .exe Y 878, LS 0.84,
  MEET_BOXES moved); Fight4Tiles' band starts at y 874 (836 put tiles over the boots' core shadows - fight4_ground_test caught
  it); `PLAYING_CHECKED := true` in tests/fight4_ground_test.gd.
- Version 0.601.2 with its changelog line.

## Not done (why the worker reports FAILED)
- Item 2, the live ROUND SO FAR count in the score boxes: the score boxes live in Fight4Hud.gd / fight4_hud.js, which this task
  does not own, and the judges' count (fight4_rules roundDealt / kdR) is not on the log line the screen reads. Needs a task that
  owns the HUD and a rules read-out.
- Item 5, damage chips on the HEAD/BODY ring in the .exe: the number still flies to the plate and lights the spot (RESOLVE3); no
  chips were added.
- Item 7, "His answers" as counts with card icons: that row is drawn by the HUD (not owned).
- History: the repeated line was not removed.

## RESULT lines
RESULT: node proto/twohands/tools/narrate_check.mjs -> NARRATE_CHECK PASS bouts=60 seeded=57 verdicts=1330 sum_bad=0 why_repeats=0 contradictions=0 words_same=true why_over_10=0
RESULT: tests/fight4_verdict_card_test.gd -> PASS (FIGHT4_VERDICT_CARD verdicts=2825 twin_diff=0 why_long=0 words_same=true once=true)
RESULT: tests/fight4_resolve_test.gd -> PASS
RESULT: tests/fight4_resolve_why_test.gd -> PASS (FIGHT4_RESOLVE_WHY bouts=126 exchanges=1969 why_bad=0 on_men=0 web_diff=0)
RESULT: tests/fight4_resolve_fit_test.gd -> PASS
RESULT: tests/fight4_screen_test.gd -> PASS
RESULT: tests/file_limits_test.gd -> PASS
RESULT: tests/fight4_ground_test.gd -> PASS (PLAYING_CHECKED true: no control over a boot in any state)
RESULT: docs/resolve4/resolve4_web.py 1920x1080 -> RESOLVE4_WEB exchanges=6 empty_lane=0 clipped=0 errors=[]
RESULT: docs/resolve4/resolve4_web.py 1680x945 -> RESOLVE4_WEB exchanges=6 empty_lane=0 clipped=0 errors=[]
Red on main: fight4_verdict_card_test fails at its first check - main has no Fight4Verdict.gd (the headline is said by the booth
card and by the bottom's big line, and the homes' words are not one table).

## Stills (opened at full size)
- docs/resolve4/beside_critic_{exe1080,web1080,exe945,web945}.jpg - each verdict beside docs/resolve3/critic_10.png.
- docs/resolve4/exe1080_* / exe945_* (landed, blocked, slipped, missed, feint used, traded, crit, down, step in, strike, verdict,
  history) and web1080_* / web945_* (landed, blocked, verdict, history); web1080_film_sheet.jpg (two exchanges as frames).
- Drivers: docs/resolve4/resolve4_still.gd (.exe, hidden desktop), resolve4_web.py (page), resolve4_sheets.py.

## Critic
docs/resolve4/critic_brief.md - fresh, CLARITY + DEPTH only, bar 7, the list to 10, drawn; opens with CRITIC_PACK.md and
CRITIC_ACCESS.md. NOT run.
