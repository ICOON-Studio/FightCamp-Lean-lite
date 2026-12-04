# DEFENCE4 - defence by body part, round 4 (design map, S597)

His idea: one defence vocabulary, aimed at a body part, that rewards a read and makes a hedge cost something.
Round 4 answers DEFENCE3's two critics (A: DEPTH 6 / BALANCE 7; B: DEPTH 6 / BALANCE 6). Probe only: nothing here is in the game.
Numbers: docs/DEFENCE4_RESULT.md. Scratch code: ops/research/defence4/scratch.patch (v proto/twohands/core at 889fb99dc, tiredDef 5 ON).
Round 3's map (the full switch history): ops/research/defence3/DEFENCE3_MAP.md.

## What changed from round 3 (each a TUNE / BOT switch in the scratch copy, 0 = today)
| Switch | Rule | Why | In the candidate F2? |
|---|---|---|---|
| shellN N (+ shellCrit 10, shellAll) | the Nth COVER of a round (answer or hurt window) breaks the shell: that exchange's last punch meets no defence and crits +10 (shellAll: every punch after the break) | critic B #1, the brief's item 2 | **no** - at 3 / 2 it crushes always-COVER (9.6 / 7.7) and leaves coverMulti at 57.9 / 56.3; at 4-5 it misses the hedge |
| coverCost 2 | COVER costs 2 stamina (block / HIGH / LOW stay 1) | the price that reaches the hedge: coverMulti 59.2 -> 50.0 | **yes** |
| BOT.genV 1 | the bots' value() counts the ring generalship each side gains this round (the leader's +1 a COVER) | critic B #2: the bots never saw the price | **yes** (COVER share 8.6 -> 3.0%) |
| BOT.shellV | value() charges each COVER spent toward the shell break | critic B #2 | no (no shell break) |
| slotFix 1 | the leak counts THROWN punches: a feint is not a slot | critic B #6 (COVER v fake + 2 punches was 57 / 47, now 67 / 57 at defence 4) | **yes** |
| catch_open stat | counted only when a counter window really opens | critic B #12 | instrument |
| CATCH's badge | "counter, ends his combination" (the window ends his combination when taken mid-combination) | critic B #11 / #6 | **yes** (words only) |
Kept from round 3 (SETc15): ansCover, coverPen 15, coverStep 10, coverGen 1, rhythmBlock, catchBlk, feintLine.

## The vocabulary after round 4 (candidate F2)
| Word | Stops | Pays back | Way to be wrong | Price |
|---|---|---|---|---|
| HIGH | head at his full block % | CATCH: blocks the last (or a heavy) punch -> a light counter that ends his combination | the body is open; a faked head punch puts him off rhythm and takes the catch away | 1 stamina |
| LOW | body at his full block % | CATCH, the same | head open; a faked body punch | 1 stamina |
| COVER | every zone at block % - 15 / -25 / -35 by THROWN punch | nothing | never bitten by a feint, never catches | **2 stamina**; +1 ring generalship to the leader each time (the bots price it) |
| SLIP / ROLL | straights / hooks | counter window | the other line; a fake of its own line | slip cost |

## Shown numbers
- COVER button: its stop % per slot of the shown combination counting thrown punches only ("67 / 57" on a fake + 2 punches at
  defence 4), and its cost 2 on the card. Tooltip: "+1 ring to him".
- HIGH / LOW: the counter badge "counter, ends his combination".
- No shell count on COVER (the shell break is cut; the "2 of 3" mark of the brief is not built).
- After a feint bit: -15 on the bitten buttons (fx.js icon, S593).
- The read panel (his feint rate by slot, his head:body after each opener, this fight) is still NOT built and is round 5's
  first item (both critics, and this round's numbers: the reading defender is 51.5, not 55+).

## Feedback loops (trial and caps: docs/DEFENCE4_RESULT.md)
- COVER's price -> the bots cover less (3.0%) -> more zone blocks (32.6%) -> feints bite a little more (3.08 a bout) -> the
  feinter's generalship rises -> COVER worth more again. Cap: genTie / genClose 1 as today, the shell count (when on) resets each round.
- CATCH -> more counters -> harder zone reads. Cap: light punches, once an exchange, never off rhythm.

## Menu table (every place it appears and what it is wired to; round 4 changes in the rows for answer buttons, COVER's price, rules port, golden path)
| Place | Web prototype (proto/twohands) | .exe (scripts/ui/fight4, rules scripts/rules/fight4) | Wired to |
|---|---|---|---|
| Answer buttons | fight4_hud.js: blockhigh / blocklow -> HIGH / LOW with the counter badge "counter, ends his combination"; NEW cover button: its per-slot stop % (thrown punches only) and its cost 2 | Fight4Answer.gd (Block high / low sub-buttons :91-96; add Cover) | setAnswer {t:'block',zone} / {t:'cover'}; odds(..., {slot}) stop % per slot |
| CATCH counter window | the existing counter window (react 'counter' / 'stay') | Fight4Hud.gd counter window | advance(): catchBlk -> openWindow(o,'counter') light punches |
| COVER's price | COVER shows cost 2 on the card; tooltip "+1 ring to him"; the round card shows ring generalship (CARDS2) | Fight4Hud.gd tooltip panel; round card | finish(): cur.covers -> F[k].genR; answers(): cover cost TUNE.coverCost 2; F4Bot value() genV 1 |
| Off-rhythm mark | fx.js effect + -15 on the bitten buttons | Fight4Hud.gd | cur.feintPen; stat feint_bit / feint_bitB |
| Odds tooltips | our styled hover panel (S596), numbers first | Fight4Hud.gd tooltip panel | odds(): stop / hit / crit per zone and slot |
| Leader's Guard card | unchanged (today's single cover) | Fight4Hand.gd unchanged | plan.guard = 1 |
| Read panel (LATER, not this round) | holo: feint rate by slot, head:body after each opener, this fight | Fight4Holo.gd | G.hab[k].fs<i>, h.follow (already kept) |
| Agent / watch pages | agent4.html, watch4.html: "high guard / low guard / cover / check" | - | /api/f4 answer schema gains {t:'cover'} |
| Narrator | narrate4.js: "covers up", "catches it and fires back", "caught off rhythm" | narrator port | the same events |
| Kick deck (MMA) | fight4m page: CHECK always shown standing; COVER | MMA screen (when ported) | answers(): block legs with checkAll; odds(): checkOwn |
| Rules port | - | F4Rules.gd, F4Core.gd, F4Feint.gd, F4Bot.gd, F4Data.gd (TUNE ansCover / rhythmBlock / catchBlk / coverStep / coverGen / feintLine / slotFix / coverCost; BOT genV) | JS and GD must match (re-dump + match tests) |
| Golden path | - | fight4_screen_test: one HIGH that catches (and ends his combination), one COVER on a fake + 2 punches (shown 67 / 57 at defence 4), one feint read wrong | end to end |

Naming note: the kick deck already has a "Catch" answer (catching a body kick). The boxing reward is shown as the counter badge,
not as a new word, so the player never meets two meanings of "catch".

## Probe rows (full: docs/DEFENCE4_RESULT.md; raw: final.jsonl / rows.jsonl)
| Row (F2, 4 seeds) | Result |
|---|---|
| Styles silk / iron / ghost (1,512) | silk 50.4 +/-3.1 / iron 48.8 +/-3.1 / ghost 50.8 +/-3.1 |
| Worst pairing | silk v iron 54.2 +/-4.4 |
| always COVER / coverMulti (960) | 46.5 +/-3.2 (43.3-49.6) / 50.4 +/-3.2 (47.3-53.6) |
| block the shown zone / always HIGH / always LOW (480) | 31.6 / 27.3 / 7.9 |
| reading defender v level-1 (480) | 51.5 +/-4.5 (47.0-55.9) |
| guess / guess the whole menu | 28.8 / 21.0 |
| never feint | 44.9 +/-4.4 (40.4-49.3) |
