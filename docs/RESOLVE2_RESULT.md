# RESOLVE2 - result (S600, 5 Dec)

Branch `resolve2` off origin/main (8d0b63988), worktree E:/FightCamp/wt/resolve1. Not merged to main.
Round 2 of the beat-by-beat resolve. It follows the RESOLVE1 critic (docs/resolve1/critic_review.md, 5/10), the NARRATE6 METHOD line (the
Why comes from the rules) and his rulings: "nothing near the fighters" (S562), no glow (S597), and both homes, web first (S597).
`prior_research.py resolve beat narrator why` found no newer verdict on this screen. PUNCHERS_CHANCE_PLAN_S599 lists it as "another
round; the .exe is behind the web", and this round brings the .exe level with the web.

## RESULT lines (each test run alone, headless, through godot_slot, after the last edit)

RESULT: tests/fight4_resolve_why_test.gd -> FIGHT4_RESOLVE_WHY PASS bouts=126 exchanges=1969 even=38 why_bad=0 winner_miss=0 on_men=0 web_diff=0
RESULT: tests/fight4_resolve_test.gd -> FIGHT4_RESOLVE PASS bouts=60 seeded=57 verdicts=1345 beats=3056 sum_bad=0 why_repeats=0 contradictions=0
RESULT: tests/fight4_narrate_test.gd -> FIGHT4_NARRATE failures=0 bouts=60 outputs=9017
RESULT: tests/fight4_rules_match_test.gd -> FIGHT4_RULES_MATCH failures=0 bouts=83 lines=15467 (untouched, 0-diff on the rules)
RESULT: tests/fight4_call_test.gd -> FIGHT4_CALL PASS fails=0
RESULT: tests/file_limits_test.gd -> FILE_LIMITS failures=0
RESULT: tests/palette_guard_test.gd -> PALETTE_GUARD files=438 exempt=35 raw=29 over=0 new=0 shrunk=0
RESULT: tests/fight4_screen_test.gd -> FIGHT4_SCREEN failures=3 (NARREXE1 bad=0 over_men=0, TIPS overlap=0). These are the SAME 3 failures
  origin/main has. I ran the test on main's files in this worktree and got the identical lines: "runs with frames not found:
  blue_jab_landed_crit ..." (6 crit runs with no frames), "fewer runs played (45) than punches (58)", and "the exchange does not flow ...
  statue_ms_max=535" (on this branch it is 375). This branch adds no failure. The missing crit frames are not mine to fix (assets/fight4/men).

The red test was red on main first: `FIGHT4_RESOLVE_WHY FAIL ... why_bad=1969 winner_miss=45 on_men=3`. Main's Why named the winner's
own miss 45 times, and its meeting cards and number sat on the men.

## Decided by Claude (the critic's list, in order)
1. THE WHY NAMES THE BEAT THAT DECIDED IT. The deciding beat is the one with the biggest damage swing toward the winner (an even trade:
   the biggest beat). It is worded in the winner's terms from the rules' own record of that punch (e.c, NARRATE7's cause: what its dice
   met). NARRATE7 is on main, so the words come from the rules' record, not from guesses over the log. Example: "Iron's Cross (beat 3),
   7 to the head: You had no defence - you were punching." The Why never names the winner's miss. In the .exe it never cuts with "...":
   a long Why steps its size down and keeps every word (Fight4Booth._two_rows). The beat is marked DECIDED IT on its strip tile (web),
   and its pair stays small in the lane, marked DECIDED IT - BEAT n, until the hand opens (.exe). Both homes word it the same:
   f4_resolve_why.js / Fight4ResolveWhy.gd, checked line for line over 2850 verdicts (web_diff=0, fixture
   tests/fixtures/fight4/resolve_why.json, written by proto/twohands/tools/resolve_why_dump.mjs).
2. EVERY BEAT GETS ITS OWN MEETING:
   - punches;
   - trades: the answer card is the other man's real punch, "TRADE: LEFT HOOK";
   - feints;
   - steps, a beat of their own: "YOU - MOVES / STEP IN";
   - knockdowns, as a DOWN! stamp;
   - "no defence" when the man was punching, with the small line "you were punching" on the answer card.
   The last pair is cleared before the new line types.
3. THE MEETING MOVES OFF THE MEN, into a duel lane below the boots: cards at y 852-1078, x 772-1148, where the hand sits when it is
   open. The damage number flies from the stamp along the lane to the ring's edge on the hit man's side, then up the edge to his
   plate. It never crosses a face or a body. The floor tags between the boots are gone; the strip holds the beats. While the beats
   play, the strip ends before the lane: on the web, .tiles 700 px; in the .exe, Fight4Tiles.end_x.
4. THROWER ATTACKS, ANSWER IS STRUCK:
   - the thrower's card is full size, in his colour, tagged "YOU - THROWS", and lunges in;
   - the answer card is 0.9 size, tagged "IRON - ANSWER", and turns over;
   - when the answer fails, the answer card gets three hard cracks and its art goes dark;
   - when the answer works, it holds as a shield: a white edge and an inner frame in the result's colour;
   - a punch that met nothing dims the thrower's card.
   The look is our own: flat colours, hard bars, no glow.
5. THE .EXE DOES THE SAME AS THE WEB: the same cards (166 x 226), the same places, stamp, flight, timings and words.
6. No stamina numbers on the meeting cards; the green flights are gone and the plate shows stamina. The NOW tile keeps its art with a
   gold frame, not a flat block (web).
7. One narrator line under "BEAT n OF m" dots. m reads ahead in the log and grows as he picks. The verb follows the damage: a crit
   under 10 says HITS, a plain hit of 10 or more says ROCKS. This is display only; the beat words in the rules folder are unchanged.
   The top EXCH counter now turns with the strip's "EXCHANGE n OF 10" (web).
8. HISTORY: one row per beat, with its two small cards and its line, across the full width. The hero line is the deciding beat, and
   the Why names it.
9. SPEED: his pick is kept (localStorage on the web, a static in the .exe). Until he picks, it is 1x in round 1 and 2x after.

## Visual gate (stills opened by me: docs/resolve2/stills/, jpg)
- web_*: 1920x1080; web945_*: 1920x945. Shown: landed, blocked (shield), trade, feint, step, crit, the verdict with DECIDED IT, the
  history. The Edge driver (ops/previews/s600_resolve2, kept outside git) saw on_men=0, 0 page errors, every stamp kind, and dec_max=1.
- exe_*: from the .exe on the hidden desktop (tools/resolve2_still.gd), at 1080 and 945. Shown: landed, blocked, trade, feint, step,
  down, the verdict, the history. BOUNDS (the S544 check, in screen pixels, on every stamp): bounds=0 and on_men=0 at both heights.
- Film of exchanges at 1x (web): E:/FightCamp/Lean/ops/previews/s600_resolve2/resolve2_film.mp4 (45 s, 2.1 MB; ops/previews is
  git-ignored).
- Critic brief: docs/resolve2/critic_brief.md. It was copied from RESOLVE1's: the same five axes, bar 7, the list to 10/10, drawn.
  NOT run.

## Known limits
- The .exe does not mark DECIDED IT on its strip tile. That strip is Fight4Tiles, outside this brief, so the .exe shows the deciding
  pair in the lane instead. The web marks the tile.
- The flying number passes over the strip tiles on its way along the lane: it is off the men, but it crosses the strip.
- The .exe line types in over about 0.3 s, so a still can catch it half typed (exe_landed).
- The meeting runs over the bottom part of the strip's third or fourth tile on the web when an exchange has more than three beats:
  the tiles shrink to fit 700 px.
- tools/resolve2_still.gd is a new file outside the owned list, made for the hidden-desktop stills, like RESOLVE1's.

## Files
- Web:
  - proto/twohands/f4_resolve.js (rewritten) and f4_resolve_why.js (new)
  - fight4.html: the feed line, the verdict and mark, the counter
  - narrate_booth.js and narrate_hist.js: the deciding Why and the history rows
  - version.js: 0.600.1
  - tools/resolve_why_dump.mjs (new)
- .exe:
  - scripts/ui/fight4/Fight4Resolve.gd (498 lines), Fight4ResolveKit.gd and Fight4ResolveWhy.gd (new)
  - Fight4Booth.gd: one line, plus _two_rows
  - Fight4BoothHist.gd: decide, the beat rows
  - Fight4Tiles.gd: end_x, 3 small edits
  - scripts/ui/Palette.gd: 3 named colours
- Tests:
  - tests/fight4_resolve_why_test.gd (new, the red test) and tests/fixtures/fight4/resolve_why.json
- Not touched: the rules in either home (scripts/rules/fight4, proto/twohands/core), the holo drawing, assets/fight4/men, Fight4Show,
  Fight4RingRuns, Fight4Pics, and the answer panel.

RESOLVE2 DONE
