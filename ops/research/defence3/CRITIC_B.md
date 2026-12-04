# DEFENCE3 - critic B (round 3, fresh eyes, code-checked)

I read CRITIC_PACK.md, CRITIC_ACCESS.md, DEFENCE3_MAP.md, docs/DEFENCE3_RESULT.md, round 2's defence2/CRITIC_B.md, scratch.patch,
def3_probe.mjs, def3m_probe.mjs, def3_agg.mjs, runner.sh, queue.txt / queue3.txt / trial.txt, and the rule and bot files. I did not read CRITIC_A.md.
I added up all of probe_rows.jsonl myself (my own pooling code, not def3_agg.mjs).
**What I ran** (all in the scratchpad, never on repo files): `git archive 888b81523 proto/twohands/core`, applied scratch.patch, then
(1) replayed two rows: T base seed 1 and SETc15 base seed 1. Both match probe_rows.jsonl **exactly**: every win, early ending and per-bout stat. The patch is the code
that made the numbers, and a seed replays the same bout. (2) smoke_kick.mjs on the untouched snapshot and on the patched copy. (3) Five rows the result
does not have (below), 4 seeds x 120 bouts each (kick: 2 seeds), with one extra habit added in my own copy of the probe.
Line numbers are in the PATCHED scratch files (proto/twohands/core at 888b81523 + scratch.patch), unless named otherwise.
The mechanic is not built or played, so I score **DEPTH** and **BALANCE** only. No fun score.

| | Score | Bar 7 |
|---|---|---|
| **DEPTH** | **6 / 10** | below |
| **BALANCE** | **6 / 10** | below |

## In plain words
- **The code does what the map says.** I checked 42 claims (table below): 3 are FALSE (#29, #30, #34), one is FALSE on the kick deck only (#8), 7 are half-true, 2 probe habits or columns do not measure what their names say (#32, #37), 2 are UNCLEAR, and the rest are TRUE. Every number in the result
  matches my own sum of the rows. Round 2's probe faults are gone. This is the cleanest round so far.
- **A hedge that does not read still wins.** The result tests always-COVER (47.9). The obvious smarter hedge is to COVER every combination
  and block the shown zone when he throws one punch. That uses only what is on the table. On SETc15 it **wins 56.7 +/- 4.4
  (52.3-61.1)** against the reading bot, and it is stopped in only **12 of 480** bouts. The whole range sits above the 45-52 COVER bar.
  So "the price on COVER works" holds only for the dumbest COVER habit. That is the main reason both scores are 6.
- **The generalship price does not reach the bots.** gen and D2 have IDENTICAL bout stats (D2 v gen always-COVER: counters 2.09, breaks 3.43,
  exchanges 29.64, the same in both). The result calls it "the same bouts scored again", and that is TRUE. It also means the bots never see the price:
  they COVER as often with it as without it (21.5% v 21.4% of answers). Doubling it (SETc20g2, coverGen 2, a row in probe_rows that the result does not mention)
  moves always-COVER only 40.5 -> 40.3. The price only touches level rounds (and rounds inside genClose 1) and is used up quickly.
- **Real depth gain: zone blocks are back.** In D2, COVER ate the blocks (block 14.7%, cover 21.5% of answers). With SETc15 the bots block by zone
  29.9% of the time and COVER 8.1%, back to today's mix (block 27.1%). CATCH and the leak did that. The answer row is a real choice again.
- **CATCH does more than the map says.** When it opens on a heavy punch in the middle of his combination and is taken, it **ends his combination**
  (react: `cur.ended = 'counter'`, :288). That is a strong reward for an exact read, and the vocabulary table lists only "a light counter".
- **Kick deck: still not ready.** The bot fix is real (I reproduced it: snapshot 3 of 6 crash, fixed 6 of 6). CHECK stays dead, including in my
  "check the shown leg kick" row: block-the-shown-zone with CHECK on a shown leg kick wins **32.9 +/- 5.9**. Kick off rhythm fires 0.01 a bout, and it does
  **not** speak the boxing vocabulary: on the kick deck it also bites COVER (fight4m_rules.mjs:98-99, `- offR` on every blocksZone, COVER included).

## Extra rows I ran (scratch copy, same harness, 4 seeds unless named)
| Config | Habit v the one-step bot | Win % +/- 95% | Early | Habit stopped him / was stopped |
|---|---|---|---|---|
| SETc15 | **coverMulti** (COVER any combination, block the shown zone on a single punch) | **56.7 +/- 4.4** | 10.6 | 39 / 12 |
| SETc15 | block the shown zone (the result used SET's 25.8) | 24.9 +/- 3.9 | 26.9 | 14 / 115 |
| SETc15 | guess (the result used SET's 31.0) | 27.7 +/- 4.0 | 29.6 | 28 / 114 |
| T | coverMulti (control: no COVER here, so it is the bot 88% of the time) | 49.8 +/- 4.5 | 25.6 | - |
| K3 (2 seeds, 240) | block the shown zone, CHECK on a shown leg kick | 32.9 +/- 5.9 | 24.6 | CHECK 6.3% of standing answers |

Code: my copy of def3_probe.mjs with one habit added (`coverMulti: fix((a, G) => G.cur.combo.length > 1 ? a.t === 'cover' : a.t === 'block' && a.zone === CARDS[G.cur.combo[0]].zone)`).
Raw rows: ops/research/defence3/critic_b_rows.jsonl.

## Claims checked against the code and the rows
| # | Claim (map / result) | Verdict | Where |
|---|---|---|---|
| 1 | Guard face cut; no face counter; a seed replays the same bout | TRUE | no face code in the patch; my replay of T and SETc15 seed 1 is identical to the rows |
| 2 | ansCover: COVER = block % - coverPen at every zone | TRUE | fight4_rules.mjs:160; offered at :203 beside HIGH / LOW, only when the guard is not broken |
| 3 | coverPen 10 today | TRUE | :28 |
| 4 | coverStep: +10 on punch 2, +20 on punch 3; the hurt-window cover uses the same numbers | TRUE | :159 slot = cur.i - 1; :160 `a.lead ? 0 : coverStep * slot`; hurt-window cover sets cur.ans {t:'cover'} (:289) and so leaks by slot too |
| 5 | Shown "COVER 67 / 57 / 47", "HIGH 82 / 0 / 82" (defence 4) | TRUE | blockW 0 (:46), so no weight term; 82 - 15 - 10 x slot |
| 6 | ...per slot "of the shown combination" | HALF | after a FEINT on card 1, cur.i is already 1 (:255), so the first REAL punch is slot 1: COVER v a fake + 2 punches is 57 / 47, not 67 / 57. The button must count thrown punches, or the rule must |
| 7 | rhythmBlock: a feint bites a HIGH / LOW on the faked punch's zone; -15 on his blocks (and slips) for the rest of the exchange | TRUE | feintBeat :260; offR applied to blocks at :160 only when a.t === 'block' |
| 8 | COVER is never bitten by a feint | TRUE in boxing, FALSE on the kick deck | boxing :160 / :257-260; fight4m_rules.mjs:98-99 takes offR off any blocksZone, COVER included |
| 9 | CATCH: HIGH / LOW that BLOCKS his last punch or a heavy one; once an exchange; light punches only | TRUE | :278 `res==='blocked' && a.t==='block' && !cur.caught && (!more \|\| w >= 3)`; light = w <= counterMinW (1, :34). Borrowing counterMinW (the slip counter's MIN weight) as CATCH's MAX weight ties two numbers that should not move together |
| 10 | COVER, a wrong-zone block, the leader's guard, a block that is off rhythm never open CATCH | TRUE | the leader's guard is `{t:'cover', lead:1}` (:216 of the snapshot), wrong zone never resolves 'blocked', `!cur.feintPen` |
| 11 | CATCH pays back "a light counter" | HALF | also ends his combination when taken mid-combination (react :288, `cur.ended = 'counter'`). Not in the vocabulary table, not on the badge |
| 12 | "bots get about 4 catches a bout" | HALF | catch_open 4.27 (SET) counts windows OPENED, and is counted even when no punch is payable (:278 stat before `if (opts.length)`). Both men together |
| 13 | coverGen: each COVER (answer or hurt-window) gives the leader +1, under genTie | TRUE | :209 and :289 count, :322 adds at exchange end, only if genTie |
| 14 | "genTie only breaks ties" | HALF | :316 (snapshot) also decides rounds inside genClose 1, a clean-punch margin of 1 |
| 15 | gen: the SAME bouts (same dice, same punches) scored again | TRUE | D2 and gen rows identical in every bout stat; the bots' value() never reads genR |
| 16 | feintLine: a faked straight bites SLIP, a faked hook bites ROLL; a roll v a faked jab is not bitten | TRUE | :257 fooled(); the block-on-zone bite (:260) does not go through fooled() and is by zone, as the map says |
| 17 | Kick: mergeCheck 0 makes CHECK its own answer; checkAll always offers it standing | TRUE | fight4m_rules.mjs:191 (also needs TUNE.kicks, guard not broken, gm > 0) |
| 18 | Kick: checkOwn - only a CHECK hurts the shin, COVER v a leg kick resolves 'blocked' | TRUE | fight4m_rules.mjs:99 |
| 19 | Kick: kickRhythm - a fake that drew a sprawl / knee / shoot puts his NEXT defence at -15 | HALF | :219 sets it, :180 spends it when the other man leads next. If the bitten man leads next, it waits for his next defence, even in a later round (no reset). It bites COVER and slips too (#8) |
| 20 | Kick bot fix: chooseAnswer tries an answer only in the combinations that offer it; rules gate untouched | TRUE | fight4m_bots.mjs:236. Side effect: the answer's value is averaged over m < K scenarios, so a rarely offered answer is judged on fewer guesses |
| 21 | Untouched files: 3 of 6 bouts crash; with the fix 6 of 6 | TRUE, reproduced | snapshot: vine v hands, hands v blade, blade v vine crash; patched: ok=6 |
| 22 | genTie 1 in the snapshot (round 2's genTie 0 fault gone) | TRUE | :92 genTie 1 |
| 23 | noFeint never feints (round 2 fallback fault gone) | TRUE | TUNE.feint = 0 while it plans; its rows show 3.9 feints a bout v 7.9 base (only the other man feints) |
| 24 | 240 / 480 bouts, 4 seeds | TRUE | n=10 base -> 60 a seed; n=20 habits -> 120 a seed; my sums |
| 25 | Every style / pairing / early / think number in the boxing table (T, D1, D2, catch, leak, gen, line, SET, SETc15, SETc20) | TRUE | my sums, all to 0.1 |
| 26 | Habit table: always HIGH / LOW, block-the-shown-zone, always COVER (+ early), feint rows, reading v guessing | TRUE | my sums |
| 27 | Map row "Candidate SETc15: always HIGH / LOW 25.6 / 4.2, block-the-shown 25.8, feint 50.4 / 51.1, guess 31.0" | HALF | labelled "(SET)" but these were never run on SETc15. My SETc15 runs: block-the-shown 24.9, guess 27.7, close to SET. Feint rows and HIGH / LOW are still borrowed |
| 28 | Per bout: CATCH 4.3, counters 9.2 v 7.7, generalship 2.9, feints 7.9 / bitten 3.0 / on a block 0.9 / held 2.7 | TRUE | SET base and T base rows |
| 29 | "held-and-countered 1.21 (T) -> 0.22 (D2); the feint by line brings it back to 0.68 (SET)" | **FALSE** (the cause) | line alone = **0.23**, the same as D2; catch alone = **0.60**. CATCH brings it back (bots block by zone again), not the feint by line |
| 30 | "The thinking premium row measures how far the bot looks ahead when it LEADS; both bots already read the defence the same way" | **FALSE** | fight4_bots.mjs:216 oddsBot(level) passes level to chooseAnswer (:205 scenarios(G, r, level, ...)); header :4-5: the level-2 defender models a level-1 leader. Both ends of the think row differ |
| 31 | "reading v guessing" measures a defensive read | HALF | the guesser picks at random only among block / cover / slip / roll (def3_probe.mjs HAB.guess), never trade, back, clinch or none, while the reader has all of them. And in T it has 4 options, in SET 5 (COVER, a hedge). 75.6 -> 69.0 mixes "COVER makes guessing cheaper" with "the guesser got one more button" |
| 32 | "always feint" (feinter) | does not do what its name says | it feints 7.76 a bout (both men) v 7.85 in base: the bots already feint at about the cap (feintCap 1 a ROUND, 3 rounds). The always-feint row is the base bot. Only never-feint is a real arm |
| 33 | "The feint is neutral at 480 bouts in every config" | TRUE for never-feint | 49.6-51.4; see #32 for always-feint |
| 34 | "The COVER habit's bouts end early 7.7-9.0%" in every COVER row | **FALSE** for D2 and gen | 4.6 there; 7.7-9.0 is SET / SETc15 / SETc20 / leak. "even when it loses": SETc15 coverer stopped in 12 of 480 bouts (2.5%), it stops the bot in 29 |
| 35 | Kick table (Ktoday, K2real, K3, K3cb5), habits, CHECK / COVER shares, "used on 42-56%" | TRUE | my sums |
| 36 | "fake's off rhythm fires 0.01 a bout" | TRUE | offR_used 0.01 (K3) |
| 37 | Kick probe columns 'checked' and 'blocked' | dead instrument | always 0: fight4m_rules.mjs never calls stat('checked') / stat('blocked'). Not quoted in the result, but the columns read as "no checks happened" |
| 38 | Loop trials: always-HIGH 20.0, always-COVER 53.3 (early 6.7), always-feint 53.3, kick CHECK 25.0, COVER 37.5 | TRUE | TRIAL_SET / TRIAL_K3 rows |
| 39 | Menu table files exist (Fight4Answer.gd Block high / low :91-96, Fight4Hud, Hand, Holo, F4Rules / Core / Feint / Bot / Data, fight4_hud.js, narrate4.js, agent4 / watch4, fx.js, fight4_screen_test) | TRUE | all present; Fight4Answer.gd:96 has the Block high / low subs, :174-177 the hurt-window Cover card |
| 40 | Read panel data "G.hab[k].fs<i>, h.follow already kept" | TRUE | fight4_rules.mjs:196 h['fs' + fi]; :310 h.follow |
| - | "habit edges 42-58" as a loop cap | UNCLEAR | no code or row shows where it comes from |
| - | "proving the styles needs about 1,500 bouts a row" | UNCLEAR, roughly right | at 50.0 a 45-55 range needs ~580 bouts a row; at 47.5 or 52.5 it needs ~2,300 |

### Round 2's probe faults
Guard-face counter: gone (#1). noFeint fallback: gone (#23). Kick face override: gone (no guard-face habits left). Sample sizes: 240 / 480, 4 seeds (#24).
genTie 0: gone (#22). New faults this round: #30, #31, #32, #37, the borrowed SETc15 habit rows (#27), and the missing hedge row (coverMulti).

## DEPTH 6 / 10
What is deep now: every answer has a stake you can name (HIGH / LOW its zone, SLIP / ROLL its line, COVER its leak and its price), and only
one answer is never fooled. The bots spread their answers again (block 29.9, slip 25.1, trade 16.9, roll 12.7, cover 8.1). CATCH and the feint by
zone give the exact read both a reward and a risk. Block-the-shown-zone falls from 41.7 to 24.9, so "just block what you see" is no longer a plan.
What stops it at 6: the best no-read hedge (coverMulti) beats the reader, so the defensive read is still not where the edge is. No measure isolates a
defensive read (#30, #31). The read panel that would let a player read beyond the shown card is not built. The feint has no lever. And the kick deck's
CHECK is a dead button.

**To reach 10/10 (DEPTH), most important first**
1. **Price the shell on the chin, not only the scorecard.** The third COVER in a round breaks it: that exchange's last punch meets no defence and
   crits at +10. Bar: coverMulti 45-52 and always-COVER 45-52 at 480 bouts, the whole range inside. The coverer is stopped in 15%+ of the bouts he loses.
2. **Make the bots see the price.** value() (fight4_bots.mjs:55) counts the leader's generalship gain (and the shell count) when a look-ahead covers.
   Then the AI the player meets covers less when it is costly, and the price shapes the base mix, not only one habit row.
3. **One row that isolates the defensive read:** a level-2 DEFENDER with a level-1 LEADER v the reverse (same leader on both sides). Also a guesser that
   picks at random over the WHOLE answer menu. Bar: the reading defender 55+ outside the noise, AND the reader beats coverMulti.
4. **Build the read panel** (map item 7): his feint rate by slot and his head:body after each opener, this fight. That is what turns a read into
   a skill you can learn, not a coin. The data is already kept (fight4_rules.mjs:196, :310).
5. **Give the feint its own lever:** a feint met by a HIGH / LOW on the OTHER zone opens CATCH (the read of the fake pays); each bitten answer gives the
   feinter +1 generalship. Bar: never-feint and a real always-feint row (a bot allowed 2 a round) at least 6 points apart.
6. **Show CATCH's full reward:** "counter, ends his combination" on the badge, and say whether it opens after a feint has been read.
7. **Kick deck:** take the designer's round-4 idea (mergeCheck 1 + checkOwn), make kick off rhythm match boxing (never bites COVER, cleared
   at round end), and make fakes common enough for it to fire 0.3+ a bout. Or cut kick off rhythm.
8. **Fix the slot count after a feint** (#6) so the shown leak always matches the punch it meets.

## BALANCE 6 / 10
Boxing on SETc15 at its points is the best of any round: styles 50.0 / 47.5 / 52.5, worst pairing 57.5, single-zone habits crushed
(HIGH 25.6, LOW 4.2), the hedge priced for the plain always-COVER (47.9). But coverMulti wins 56.7 (52.3-61.1), and is almost never stopped
(2.5%). The style ranges (+/-7.7) cannot prove the band. The rows the candidate is judged on were partly run on another set (SET). The
numbers predate FIGHT4FIX1 (tiredDef 5, now ON in main), which changes exactly the tired-defence numbers this mechanic leans on. The kick deck's worst
pairing is 60-75 and CHECK pays nothing.

**To reach 10/10 (BALANCE), most important first**
1. **Price coverMulti:** item 1 above, then coverMulti and always-COVER both 45-52, whole range inside, at 480+ bouts.
2. **Run the candidate's own rows** on SETc15 (HIGH, LOW, feint, never-feint, guess, coverMulti), on today's main WITH FIGHT4FIX1 (tiredDef 5).
   No row borrowed from another set.
3. **Prove the styles:** 1,500+ bouts a base row on the final set, every style's range inside 45-55, the worst pairing's range under 58.
4. **Block-the-shown-zone at 35-45, not 25.** It is what a new player does first. It should lose, not be crushed 3:1. Show the feint risk on the
   HIGH / LOW buttons (the -15 mark is already in the map), and probe feintPen 10 on a zone block (slips stay 15).
5. **Kick deck worst pairing 58 or less** (now 60-75, hands v blade), and CHECK used 10%+ by the bots, or not offered.
6. **Fix the instruments:** count catches that really opened a window; add real 'checked' / 'blocked' stats on the kick deck; report the
   early-ending split (stopped him / was stopped) on every habit row, as def3_probe already records (hEarlyW / hEarlyL).

## The answer row: what is missing, what is useless, what each one changes
- **Missing: the read panel** (see DEPTH 4). Without it the only facts a read can use are the shown card and the count of hidden cards, which is
  exactly what coverMulti uses.
- **Missing: the shell's count on COVER** ("2 of 3 used"), once the shell break exists.
- **Missing on the kick deck: a check that pays a read.** CHECK on a shown leg kick loses (32.9), so the button is decoration.
- **Close to useless: Back (0.4-0.7% of answers) and Take it (3.2-3.6%).** Keep Take it (it saves stamina and it is the honest "I have nothing"). Back
  matters only on the ropes map. Neither needs work in this round.
- **HIGH / LOW:** each stops one zone at full block %; with CATCH a right read fires back and can end his combination; with a fake on that zone, -15 for the exchange.
- **COVER:** stops every zone at -15 / -25 / -35; never fooled; +1 ring generalship to him. It changes close rounds, not the chin (see #34).
- **SLIP / ROLL:** stop one line; a counter window; bitten only by a fake of their own line (feintLine).
- **Trade / Clinch:** unchanged; Trade ends his combination if it lands first.

## My 10/10, drawn
ops/research/defence3/critic_b_10.html -> critic_b_10.png (1920x1080, tools/render_mockup.py). It shows the answer row with each stop % by slot, CATCH's full reward
on HIGH / LOW, COVER's leak, its price and the shell count, the off-rhythm -15 mark, the read panel (head:body after his jab, his fake rate), and the five bars the page is built to.
