# TOURNEY1 Part A - seat CLAUDE (S608, 8 Dec 2026)

Played on the page from main, **v0.608.1** (v0.607.6 + GROUNDART1's ground art, merged while I played; no rule changed between the two),
in headless Edge at 1920x1080, HINT off, every action a click on the page's own buttons (his head / body / legs rows or the stage,
the card in the pick list, GO; on his turn a ? to Read, an answer row, TAKE IT / GO ON; a card to drop).
How I played: like Fable in REVIEW608, one plan for the whole tournament, its clicks driven by the numbers the screen shows
(`docs/tourney1/tb.js`, `play_tourney.py`): take the card with the best "hit % x damage" (strikers) or the position first
(grapplers), Study Him with a free point, Read his first ATTACK ? while I hold a Read, answer a known card with a sure stop or the
best stop, a blind one only at about 30%+. So PLAY and SPEED rest on a fixed plan, not on a person's hand; where that matters it says so.
Seeds: `TOURNEY1_CLAUDE_<n>` in the BOUT No. box; the gauntlet `TOURNEY1_CLAUDE_G` (kickboxer).

## The bracket

| # | fighters | rules | seed | result | rounds | damage you - him | Reads spent | answers used | DEAD TURNS (no attack) | clicks a turn |
|---|---|---|---|---|---:|---|---:|---:|---|---:|
| 1 | Boxer v Wrestler | LIVE 1.4 | TOURNEY1_CLAUDE_1 | WON TKO body | 3 | 25 - 11 | 5 | 5 | 7 / 11 (5) | 7.1 |
| 2 | Kickboxer v BJJ | LIVE 1.4 | TOURNEY1_CLAUDE_2 | LOST decision | 3 | 8 - 3 | 8 | 8 | 10 / 12 (3) | 6.8 |
| 3 | Wrestler v Kickboxer | LIVE 1.4 | TOURNEY1_CLAUDE_3 | WON decision 29-28 x3 | 3 | 7 - 11 | 6 | 5 | 9 / 12 (1) | 6.5 |
| 4 | BJJ v Boxer | LIVE 1.4 | TOURNEY1_CLAUDE_4 | LOST TKO body | 3 | 8 - 16 | 7 | 6 | 8 / 8 (4) | 7.1 |
| 5 | Boxer v Wrestler | TEST 1.5 | TOURNEY1_CLAUDE_5 | WON KO | 3 | 17 - 6 | 6 | 6 | 6 / 10 (5) | 6.9 |
| 6 | Kickboxer v BJJ | TEST 1.5 | TOURNEY1_CLAUDE_6 | WON decision | 3 | 15 - 2 | 3 | 3 | 10 / 12 (4) | 7.0 |
| 7 | Wrestler v Kickboxer | TEST 1.5 | TOURNEY1_CLAUDE_7 | WON KO | 3 | 13 - 5 | 5 | 6 | 7 / 10 (2) | 6.2 |
| 8 | BJJ v Boxer | TEST 1.5 | TOURNEY1_CLAUDE_8 | LOST KO | 3 | 5 - 15 | 6 | 7 | 9 / 9 (3) | 6.6 |
| G1-G8 | Kickboxer, the gauntlet | gauntlet | TOURNEY1_CLAUDE_G | 6 won, 2 lost (G2 Marco Vidal KO, G4 Ivo Brandt KO r1); the run reached bout 8 | - | 121 - 73 | 49 | 49 | 61 / 72 (29) | 6.9 |

Totals: 11 wins in 16 (bracket 5/8). **Dead turns (my legal attacks 0 or 1 at the start of my turn): 127 of 156 turns, 81%; no
attack at all 56, 36%.** Clicks: 6.8 a turn of mine, 1.9 on each of his turns.

Where my dead turns were (bracket + gauntlet): Kickboxer standing at CLOSE with no punch in hand (17 with none, 18 with one),
Kickboxer on top in a closed guard (15: Basic Ground Strike only), Boxer / Kickboxer on the bottom of an open guard (10: no attack),
Kickboxer at LONG (5), BJJ standing at MID / CLOSE with no shot or pull in hand (still: `bout4_bjj_v_boxer_v14.jpg`, "NO ATTACK
REACHES FROM HERE", three rows "nothing now").

The moment I understood, or did not, bout by bout:
1. Boxer v Wrestler: understood at once - his head, Jab, Cross, GO. Did not understand what to do on my back in his open guard: nothing is an attack.
2. Kickboxer v BJJ: lost a decision 8 damage to 3. I did not understand why; the end card does not say (his guard pulls and positions).
3. Wrestler v Kickboxer: understood "take him down" (4 takedowns). Won 29-28 on all three cards with 7 damage to his 11 - right by the judges, never explained.
4. BJJ v Boxer: understood the chain (Step In, Clinch, Pull Guard); 8 of 8 turns dead: on my feet I often held nothing that reaches.
5. Boxer v Wrestler (TEST): the Guard and the combo chip read well after REVIEWFIX1.
6. Kickboxer v BJJ (TEST): understood the range game (kick, step back); 10 of 12 turns with 0-1 attacks.
7. Wrestler v Kickboxer (TEST): a KO from ground strikes after a pass - the best bout.
8. BJJ v Boxer (TEST): knocked out; every one of my 9 turns had 0-1 attacks.
Gauntlet: the reward after a loss ("one answers what beat you", ANSWERS HIS GROUND PUNCH) is clear and good.

## Scores (as REVIEW608; before = REVIEW608 Fable / Ziva / Arena)

| What | Before | CLAUDE now | Why, in one line |
|---|---|---|---|
| LOOK | 6 / 6 / 7 | 6 | The ground is our two men from above now (v0.608.1) - but in a plain grey void, and it covers the top HUD (bug 1). |
| CLARITY + FIRST FIVE MINUTES | 5 / 8 / 6 | 6 | REVIEWFIX1 holds: the log no longer gives his card away, no "undefined", fizzles and refusals say why ("pass his guard first"). Still: one card with two results on a takedown / pass (bug 2); no reason on a decision loss. |
| DEPTH | 6 / 7 / 7 | 5 | 81% of my turns had 0 or 1 attacks; the choice is often "the one card, or Study Him". |
| BALANCE | 5 / 5 / 5 | 5 | A fixed plan won 11 of 16 against the computer (the critics won 3 of 26 by hand); BJJ lost all its bracket bouts, the kickboxer won 7 of 10. |
| SPEED | 6 / 6 / 6 | 6 | 6.8 clicks a turn of mine (the target row, the card, GO, again per card), 1.9 on his. |
| PLAY (fixed plan, not a person) | 5 / 6 / 6 | 5 | Good when a Read lands a sure stop; long stretches with one card to play. |
| OVERALL | 5 / 6 / 6.5 | 5.5 | REVIEWFIX1 made the screen honest; the dead turns are now the biggest problem, then the ground HUD. |

### To reach 10 (most important first)
1. No dead turns: an always-there attack in every place - a basic Jab on the feet, a basic pass on top in a guard, a strike from the
   bottom, a shot for a grappler and a stand-up from on top for a striker (measured in Part B).
2. Fix the ground HUD (bug 1) and put the ground in the cage, not in a grey void.
3. A hint on each ? (head / body / legs / grapple), so a blind answer is a judgement.
4. Tell me why I lost or won a decision: the round each judge gave and the one line ("his 4 takedowns beat your 11 damage").
5. Fewer clicks: click a card in a visible hand once, not target row + pick list (7 -> 4 a turn).

## Bugs (seed, turn, still, expected v seen)

| # | severity | where | seed / turn | still | expected | seen | status |
|---|---|---|---|---|---|---|---|
| 1 | wrong on screen (high) | the ground, v0.608.1 | TOURNEY1_CLAUDE_3, activation 8 (speed 1x) | `claude/bug_ground_hud_hidden.jpg` | names, health, breath, round and READ visible on the ground | the ground floor layer `#gwrap` (in `#ring`, 7805 x 6244 px from -3365,-378, pointer-events none) paints over the whole top HUD; elementFromPoint still finds the HUD, so it is hidden, not gone | open - GROUNDART1's files (not mine to touch); sent to its owner |
| 2 | wrong on screen | fight log, a takedown / pass answered by Basic Cover | TOURNEY1_CLAUDE_3 round 1 (YOU Guard Pass), TOURNEY1_CLAUDE_2 round 1 (HE Clinch Entry) | `claude/bout3_wrestler_v_kickboxer_v14.jpg` (log) | one result: "his Basic Cover softened it (-12%), it failed" | "stopped" on the card's line and "his Basic Cover: took some off" under it | open (REVIEWFIX1 D2/D3 fixed strikes; controls keep the two words) |
| 3 | cosmetic | gauntlet reward card | TOURNEY1_CLAUDE_G after bout 2 | `claude/gauntlet2_after.jpg` | "-1 hit" | "6 dmg · body · +-1 hit" (Spinning Back Kick) | fixed on branch tourney1 (gauntlet.mjs) |
| 4 | cosmetic, test speed only | the stage at ?fast=1 | TOURNEY1_CLAUDE_3 round 2 | `claude/bout3_wrestler_v_kickboxer_v14.jpg` | the ground shown | both men standing while the box says OPEN GUARD (the camera move is skipped at 40x; at 1x it is right: `bug_ground_hud_hidden.jpg`) | open, testers only |
| 5 | cosmetic, test speed only | top centre at a round start | every bout at ?fast=1 | `claude/bout4_bjj_v_boxer_v14.jpg` | an empty box | "END OF ROUND 1" left faint in the box | open, testers only |

No page error, no "undefined" / NaN, no row cut by its panel, no bout that did not end in 16 bouts (the page's text was scanned on every question).
