# S587 digest (2026-12-01, Fable 5.2) - fight4 built: design, greybox, a page he can play

## What the session was
The owner's first message was a stray "\"; the session started on the OLD handover while S586 was still wrapping up in
the same checkout and had since recorded his yes to the new fight (Q-S294-362 "yes build"). He stopped it ("wait") and
sent the start line again; the second `start` showed the new plan. Lesson: when `start` and the handover page disagree
with the commit log, read `git log` first - another session may still be writing.

## Built (all in proto/twohands)
- `docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md` - the design: every rule with its number, the
  measured table at the bottom, what is OUT and why.
- `core/fight4_rules.mjs` (phases lead / answer / react; odds() gives every number on a card with its parts; every log
  line carries the range, both men's bars and what kind of line it is - the page plays the bout from the log),
  `core/fight4_bots.mjs` (odds bot level 1 and 2, random, eight fixed lines; it never reads the hidden punches),
  `core/fight4_sim.mjs`, `core/fight4_check.mjs` (55 facts).
- `fight4.html` v0.587.1 (board button "THE NEW FIGHT (fight4)"): the mock's layout, today's pictures, tooltips with the
  parts of every number, one screen. Tools: `tools/fight4_page_play.py` (random real clicks, whole bouts, both sizes),
  `tools/fight4_page_film.py` (real speed, ring shots every 250 ms).
- `ops/research/s587_fight4/round.sh` + `table.py` (a full round against the bars), every trial file of the session.

## What the measuring decided (each one tried as a switch first, files t1-t6 in s587_fight4)
1. Damage scale: at the mock's bars 75-92% of bouts ended early. Head 110 + 2 Chin, body 55 + 2 Body -> 28-33%.
2. THE JUDGES COUNT CLEAN PUNCHES (a crit = 2), not damage: the out-fighter's way to win (Silk 36 -> 44 on one seed).
3. CARDIO: tank 10 + 3 a point, 2 a point back between rounds, +1 an exchange. With a small flat tank the heavy hitter
   did a third more damage per stamina (Iron 60-70%). This was the lever that moved the out-fighter (32-38 -> 42-49).
4. The knockdown: 2.3 a bout as "any crit on a hurt head" -> a medium or heavy crit AND the chin fails a roll in view
   (12% a point of Chin) -> 0.6.
5. The counter: light or medium punches only (a heavy counter at +15 crit was a 26-damage answer to every slip).
6. The clinch: costs 2, and at Close it smothers the first punch (it was 1% of answers; now 5%).
7. The out-fighter's Check Hook instead of the Body Cross (a hook at Mid against the man who slips his straights).
8. Tried and left OFF: a slipped jab cannot be countered (`counterMinW 2`: slip fell to 11% of answers, the out-fighter
   no better); a faster puncher is harder to slip (`slipSpd 3`: nothing); a bot that values range more (`bot.pos 1`:
   nothing - the limit was the numbers, not the bot).

## The bars (4 seeds, both bots) - see the design page's table
IN: styles 52 / 44 / 55 and 56 / 45 / 49, every pairing 44-58, fixed lines 0-8%, the bot beats random 92%, early
endings 28-33%, crits 4.7 a man, knockdowns 0.6, the one-roll test 15 points best against worst.
OUT: the two-step bot beats the one-step bot 55% (bar 70-85); step back 3% and clinch 5% of answers.

## The page, as tested
Edge, real clicks: 17 + 11 + 14 whole bouts at 1920x945 and 1360x633, 0 errors, no scrolling, lowest element 912 of 945.
Seen and fixed: buttons on the answer cards hung into the result strip (a click was blocked); the lead / range / round
labels ran ahead of the punch being shown (the rules resolve the exchange at once; the page now shows the bars and
labels AS THEY WERE at each line).

## Not done
- His play of fight4.html (the gate). The two bars OUT. The trade picture (both men punching at once) plays as two
  runs one after the other. Critics (P4) wait for his play. The first page-test run found the instrument trap: a
  one-roll test that does not consume the dice stream re-rolls the whole rest of the bout (it read 33%).
- Seats: GENRE1 (John SQ354, Dola SQ355), OUTBOX1, COREIDEAS1 unanswered.
