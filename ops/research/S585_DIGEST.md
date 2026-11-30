# S585 digest (2026-11-30, Fable 5.2) - the cut list as a fight: core3 built, measured on both bots, playable on core3.html

## Owner calls this session (verbatim)
- "Yes, do the cut list" (his answer to "Approve the plan to cut the fight rules down to what the cards show?"; Q-S294-359
  closed with it). Nothing else from him this session: he has not seen core3.html, the cut list page or these numbers.

## What was done
1. THE CUT LIST checked against the code (`ops/research/CUTLIST_S585.md`): 25 live rules -> 14 kept, 7 cut, 3 folded, 1
   changed (S584 had miscounted its own table as 6 cut, 4 folded). On the board for his OK: Q-S294-360.
2. THE CUTS ALONE WERE MEASURED FIRST, on core2 with switches (4 seeds a bot): Silk / Iron / Ghost 23 / 72 / 55 on the
   stronger bot, 35 / 62 / 54 on the default one, 2% of bouts ending early. The hidden bonuses were crutches: a cut list
   cannot ship without its replacement. core2 is untouched.
3. CORE3 BUILT beside core2: `proto/twohands/core/core3_rules.mjs` (the table of five rows, seven basics + style cards, no
   deck, each punch once an exchange, momentum, hurt marks, the knockdown), `core3_bots.mjs`, `core3_sim.mjs`,
   `core3_why.mjs` (per pairing), `core3_line.mjs` (one fixed line against the bot), `core3_check.mjs` (36 fixed
   exchanges: every row of the table, momentum, hurt, knockdown, the three styles' cards, and that the cut bonuses stay cut).
4. MEASURED (ops/research/s585_core3, `python ops/research/s585_core3/table.py`; 8 seeds a bot, 120-180 bouts a run):
   | | stronger bot S / I / G | pairings S v I, S v G, I v G | default bot | pairings | early | draws |
   |---|---|---|---|---|---|---|
   | core2 today | 38 / 61 / 52 | 24 / 42 / 48 | 42 / 55 / 52 | 43 / 39 / 56 | 15% / 5% | - |
   | core3 | 53 / 47 / 50 | 56 / 50 / 51 | 53 / 46 / 51 | 59 / 47 / 52 | 45% / 34% | 11% / 13% |
   Against the plan's bars: styles, pairings, punches blocked (23-24%; core2 43%) and the random line (0-1%) are IN.
   OUT: bouts ending early on the stronger bot (45%, bar 40), beats with nothing happening (10-11%, bar under 10).
   Draws 11-13% (no bar; high). Knockdowns 1.3-1.5 a bout, four in five from a counter.
5. THE TURTLE: with the style table already in the bars, the fixed line "hold the guard, throw one punch" won 41-63%
   against the bot. A hand-written answer beat that line 100%, so the rules held and the BOT was the hole: it now
   remembers his last line (`BOT.memory`). Turtle 2%, counters-only 7%, random / rush / step-in 0%. Memory off reproduces
   the older runs to the digit.
6. THE PAGE: `proto/twohands/core3.html` v0.585.1 (core2.html's screen on core3): the five lines always in view above the
   beats, each result line carries the number of the line that decided it, momentum dots and a momentum cost / "+1" badge
   on the cards, a white mark on the head and body bars with HURT, Step and Guard as two-in-one cards (10-11 card frames
   instead of 13), a guard on a punch named by the hand that stays up, the knockdown with its pictures. House bot only
   (no vs-Claude: the match server speaks core2). Played in Edge at 1920x945 and 1360x633: no scroll, nothing clipped,
   0 errors over 160 random exchanges and 13 bouts (`core2_page_random.py <url>`), a knockdown seen and read.
   A jump button on the ops board ("TRY: fewer rules (core3)").
7. KDPIC2 (Opus console worker, launched 14:05 under the name KDPIC1 by mistake - that name is the S564 / S566 task;
   the handover says how to untangle the two files at collection): the KO pictures at Mid and Close and a get-up run; the page already
   plays `red_overhand_ko_r1` then `blue_getup_r1` from its first rows. STILL RUNNING at the wrap-up: collect its result.
8. OUTBOX1: John and Kalli had written 0 characters after 5.5 and 6.5 hours (their chats show the brief delivered); a
   stand-in search is in `ops/research/OUTBOX1_SEARCH_S585.md` (numbers unchecked). The check hook is the out-boxer's
   missing loud card; the Feint is the weakest of his three.

## What did NOT help (each 4 seeds a bot)
Three knockdowns to win (8-11% early); scarcer momentum (the pressure fighter 39); the hurt marks OFF (no measurable
difference from ON - a cut candidate, kept only as something the player sees); Walk In at 2 stamina (helps on one bot);
Walk In at 2 + heavy punches at 1 momentum (he beats the counter-puncher 61 / 60, 53% early); cardio 5; a level bout to
the man with more damage (draws 0-1%, the pressure fighter 41 / 39).

## The weak part of core3 (said plainly)
The pressure fighter wins by knockdowns from the SAME Slip-and-counter everyone has; his own heavy punches land 0.5
(Overhand) and 0.1 (Uppercut) times a bout. His loud cards are not his finishers. And the Rules panel is still a wall
of text. Neither is fixed.

## Traps
- A balance table can be perfect while a never-thinking line wins half its bouts: run the fixed lines beside every round.
- core3 runs fast (180 bouts in ~100 s); tool calls are faster than they feel - read `date` before calling a round stuck.
- The favicon 404 reaches Playwright only as a console error whose address is in `location`.
- questions.json is indent 2 with LF; live_runs.json and roadmap.json indent 1: keep each file's own format.
