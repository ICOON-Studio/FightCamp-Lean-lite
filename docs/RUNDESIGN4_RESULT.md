# RUNDESIGN4 - the run design, round 2: both critics answered item by item (S604, 6 Dec 2026)

Worker: console worker, branch `rundesign4` (worktree E:/FightCamp/wt/rundesign4). Design only: no code, no probe run.
Read whole: docs/runcrit1/CRITIC_A.md, CRITIC_B.md, both drawn drafts (critic_a_draft.png, critic_b_draft.png, opened with the file
tool), LEVERS_SCOPE_S604, the ten round 1 pages, and `proto/twohands/core/fight4_rules.mjs` (CARDS, TUNE, mkF, odds, answers,
punch, react, finish) + `fight4_bots.mjs` (habitAnswer, pattern). `prior_research.py run draft boss ring cap` run first: the
verdicts followed are LEVERS_SCOPE_S604 (the fight's levers are too small: pages that need size wait) and both RUNCRIT1 reviews.
Pages rewritten in place: the nine `ops/research/RUN_*_S604.md` + `RUN_OVERVIEW_S604.md`. Each opens with "Round 2: what changed and why".

## The decisions (Claude's, as the developer)
1. **THE RING is 6, from bell 1** (not 8). Argued from the code (page 1): no hand is dealt (`punchesAt` filters only by reach and
   cooldown, `TUNE.cd` 0), so the only cost of a card is the slot. A combination is 3 different punches that reach; 7 boxing
   cards reach Mid, 4 reach only Close; his trades are the same list. At 8 every range, zone and weight fits with room; at 6 a
   Close card costs a Mid or body card. The basics may sit out, only the school card may not. Cooldowns stay off (a fight change,
   LEVERS' call).
2. **+1 STAT**: one point opens each act (potential still caps); the card prints exactly what moves (power by weight from `dmgOf`:
   4->5 crit damage only, 5->6 medium and heavy +1, 6->7 heavy +1, 7->8 all +1); a step that moves nothing in the ring is never dealt.
3. **SKIP removed, BANK in**: nothing now, the next draft deals 4, take 2.
4. **DOUBLE priced in cards**: SORE HANDS, ring 5 at the next bell, certain and named before the pick. HALF is gone; REST is one day
   and the only heal. Bar: always-DOUBLE within +-4 of always-NORMAL and >= 8 under the reader.
5. **Two numbers on every draft card** (and on each half of a sharpen): v the next man, v the act's boss (when the next man is the
   boss, v the next act's boss).
6. **12 bosses** in six habit families (Holder, Long Man, Ghost, Shell, Storm, Pinner; three are LEAD habits), 3 an act, one drawn
   per act, all four on the map from minute one; each = a habit the basic deck cannot answer (reason from the code on page 6) + a
   boss rule + a hidden second habit (TAPE). Red bar: basic deck <= 35%, one key 50%+.
7. **Sharpen re-checked against the code**: 7 branches replaced, 2 reworded. Critic A's own fix for Stopping Jab is today's rule too
   (a landed Stiff Jab pushes on ANY landing, a trade too: line 358) - replaced by "he cannot Step In on his next lead". And every
   blocked punch already chips the guard (line 349): guard branches say MORE or LANDED.
8. **The after-bout card report** is screen 4 of every bout (overview): headline habit line, one row per ring card, chips, the week
   in one line, was -> now.
9. Cut: the purse, RETRAIN, HALF, SKIP, the 15% knock, tier ceilings, school-edge exclusions. Added: THE ROUTE (SAFE / EVEN /
   DANGEROUS on page 6), CORNER TALK (one respec an act, a day), camp perks and school mastery kits (page 9), a loss consolation.

## 1. The item table: every "to reach 10/10" item, every dead branch, and the answer
Where: TD = RUN_TRAINDRAFT, CO = COACHES, SH = SHARPEN, SC = SCHOOLS, SG = SIGNATURE, BE = BELTS, WK = WEEK, GH = GHOSTS, GM =
GYM_META, OV = OVERVIEW. "Waits" = written into the page, its measurement waits on LEVERS1 (overview "Depends on LEVERS").

### Critic A - the code check (dead branches and claims)
| # | item | answer |
|---|---|---|
| A-c1 | 8-card cap costs nothing (`TUNE.cd` 0) | done TD: ring 6, basics benchable, argued from the code |
| A-c2 | +1 power is lumpy | done TD: the stat table prints what each step moves |
| A-c3 | Pull Back = `backCounter`, built and off | done CO: said so, the switch on for its owner |
| A-c4 | Parry is a no-op (blockKeep 0) | done CO: flipped - a block that stops a light punch opens his counter window |
| A-c5 | Stopping Jab is today's rule | done SH: replaced (and A's own fix, push on a trade, is also today's rule: line 358 - a different lever used) |
| A-c6 | Hook into the Slip copies "he moved into it"; Pawing Jab -> hook cannot happen with slipEnd | done SH: Hook into the Slip removed (-> Hook on the Guard); Pawing Jab now escapes slipEnd |
| A-c7 | Switch Hook dead (a low block never blocks a head punch) | done SH: A's fix - blocked low lowers his HEAD block 10 for the exchange |
| A-c8 | Under the Guard dead | done SH (second wave): it pays in guard when landed under a head block |
| A-c9 | Long Cross / Measuring Body Jab dead for reach men | done SH: +1 range only without reach, else +5 crit at full reach (flagged v LOCK1A's no-crit rule, fallback +1 damage) |
| A-c10 | Looping Overhand reverses the slip / roll rule | done SH: "a slip makes it miss" dropped; now head block / cover 10 worse, hit -8 |
| A-c11 | Inside Uppercut partly built (clinchUp) | done SH: claims only the roll (roll v uppercut = moved into it); clinchUp not claimed |
| A-c12 | "Check Hook beats a man stepping in" not in code | done OV: the walk no longer claims it; it is the Counter Check branch (SH) |
| A-c13 | the pack's "a block alone does not win it" is out of date (blockKeep 0) | not in this task's files (CRITIC_PACK.md is not OWNED): flagged for the main session to fix before round 2's critics |
| A-c14 | Matador III needs a card and a switch that are off | done SG: the trait turns backCounter on for him |
| A-c15 | Make Him Miss "one more card" is not a window rule | done SG: counterW +1 |
| A-c16 | Russia / Brazil gaps empty | done SC: Russia no Cross, Brazil no Body Jab |
| A-c17 | every boss beaten by the basics | done BE: six families, each with why the basics fail and a boss rule; bar waits |
| A-c18 | REST dominated; DOUBLE dominates (always_double 3.3 under the reader) | done WK: HALF gone, REST 1 day; DOUBLE = sore hands; re-run waits |
| A-c19 | SKIP dead; Catch dead | done TD (BANK), CO (Catch on medium / heavy) |
| A-c20 | the habit bot exists (`habitAnswer`, `pattern`) | done GH: reused, risk line dropped |
| A-c21 | deck-share bar fails with 5 fixed of 8 | done TD: basics benchable; the bar counts drafted slots only |

### Critic A - missing (section 3) and loops (section 5)
| # | item | answer |
|---|---|---|
| A-m1 | a reason not to take a card | done TD: ring 6 |
| A-m2 | a boss habit the basics cannot answer | done BE |
| A-m3 | one common scale on the draft | done TD: v NEXT and v BOSS |
| A-m4 | a price on the stat | done TD: one point an act (critic B's form, not "closes the next offer": the act point is visible on the map and a timing choice) |
| A-m5 | a draft against the clock | partly: no new rule - the run is 10 dates, a SAFE man spends one, and a late card plays fewer bells; dropped as its own rule because a decay rule is on the avoid list |
| A-l1 | win -> picks runaway | done BE: a belt pays one card, no bout reward on top; a loss pays a 2-card sharpen |
| A-l2 | DOUBLE -> knock -> HALF heals | done WK: knock and HALF gone; sore hands |
| A-l3 | gym tier ceilings 8 = full man | done CO / GM: ceilings from potential only |
| A-l4 | legacy, ghosts fine | kept |
| A-l5 | allied school free power | done SC: its cards take ring slots; it costs the belt's trait |

### Critic A - "to reach 10/10" lists (section 6)
| # | item | answer |
|---|---|---|
| A-W1 | a card costs: cooldowns on or a 6-cap with basics benchable | done TD: cap 6, basics benchable; cooldowns NOT turned on (a fight change: LEVERS' call; re-check named in OV) |
| A-W2 | boss habits the basics cannot answer, probe basic <= 35 / key 50+ | done BE; probe waits on LEVERS1 (OV) |
| A-W3 | kill dead forks and empty gaps; a red unit test per branch | done SH, SC; the unit-test rule is written on SH / CO / SG (tests are build work) |
| A-W4 | fix the week; always_double <= reader - 8 | done WK; re-run waits on road3 |
| A-W5 | a stat point costs | done TD |
| A-W6 | road2 extended with the draft before any number is quoted | waits: road3 is named on TD / WK / BE as the harness; no number in the pages is quoted as a probe (the walk's are [guess]) |
| A-TD1..5 | cap 6 / BANK / stat price + printed punches / NEXT and BOSS / fill rule | done TD (all five) |
| A-CO1..4 | Parry / Pull Back / Catch medium / keep one coach a day + trained by | done CO (all four) |
| A-SH1..4 | replace dead branches / Looping / red tests / probe sizes | done SH (1-3); 4 waits |
| A-SC1..4 | gaps / Brazil and Frame / allied counts / ARTS bars first | done SC (all four) |
| A-SG1..4 | Pull Counter / Make Him Miss / tiers a decision / keep the read | done SG (all four) |
| A-BE1 | habits basics cannot beat, red test | done BE; test waits |
| A-BE2 | two LEAD bosses | done BE: three lead families, at least two on every map |
| A-BE3 | boss card + trait on the map; Title boss counters the most-taken path | done BE: all four on the map from minute one; THE TITLE BOSS ANSWERS YOUR PATH |
| A-BE4 | re-run THE ROAD with the draft | waits (road3) |
| A-WK1..4 | REST / DOUBLE costs a draft / TAPE the only way to the second habit / bar | done WK: REST 1 day and the only heal; DOUBLE costs a ring SLOT (the same currency as a draft, but a timing choice before boss weeks - why on WK); TAPE (and the Sparring day) only; bar written, waits |
| A-GH1..4 | reuse habitAnswer / one habit free / habit headline / matcher bar | done GH (1-3); 4 waits |
| A-GM1..4 | a second kind of buy / free point / mastery / bar | done GM (1-3: camp perks, mastery kits); 4 waits |
| A-SPEED | fold SHARPEN into DRAFT, VERSUS into the week: 4 screens | done TD / WK / OV |
| A-FIRST5 | common scale on the first draft; tune-up kept; first belt by minute 10 | done: the first draft prints both numbers; the Club act is tune-up + boss, so bell 2 is the belt |

### Critic B - missing, useless, loops
| # | item | answer |
|---|---|---|
| B-m1 | a real cost to taking a card | done TD: ring 6 |
| B-m2 | the route (three men) has no page | done BE: THE ROUTE section (not a tenth page: the brief OWNS nine pages + overview) |
| B-m3 | now v later on every card | done TD |
| B-m4 | the after-bout card report | done OV: its own screen |
| B-m5 | a respec | done SG: CORNER TALK, once an act, costs a day |
| B-u1 | SKIP | done TD: BANK |
| B-u2 | the purse (one sink) | done: cut (TD, WK) |
| B-u3 | Catch | done CO |
| B-u4 | HALF v REST overlap | done WK |
| B-u5 | Russia's edge = Engine I | done SC / SG: Russia +2 at the break, Engine I is now the BANK breath |
| B-u6 | RETRAIN | done SH: removed |
| B-u7 | tier 1 Pads deals the Cuban his own Stiff Jab | done TD: a kit card is never dealt |
| B-l1 | win runaway | done (as A-l1) |
| B-l2 | loss -> REST death spiral | done WK / BE: REST takes one day, the other drafts; a loss pays a 2-card sharpen |
| B-l3 | DOUBLE | done WK |
| B-l4 | gym tiers are power | done GM |
| B-l5 | fixed bosses -> the same deck | done BE: the pool |
| B-4 | a no-read fight rule won his bout; the run's depth is capped by the fight's | waits on LEVERS: OV "Depends on LEVERS" |

### Critic B - "to reach 10/10" lists (section 6)
| # | item | answer |
|---|---|---|
| B-W1 | ring of 6 from bell 1 | done TD |
| B-W2 | bosses from a pool of 3 an act, shown from the start; deck share bar | done BE; bar waits |
| B-W3 | two numbers on every card | done TD |
| B-W4 | build the report first | done OV (its own screen; in the build order it comes before the draft, so every later pick is judged) |
| B-W5 | one stat point an act | done TD |
| B-W6 | DOUBLE priced in cards; within +-4 of NORMAL | done WK: the ring is 5 next bell (B named one punch sitting out: the same price, simpler to show) |
| B-W7 | own the route; dangerous pays a trait slot and a day | done BE: the dangerous man pays an act step + a third day; NOT a trait slot (a belt pays one card: critic A's runaway fix wins) |
| B-W8 | cut the purse | done |
| B-W9 | 8 bells to the Title, ~75 min | done BE: 7 wins in at most 10 dates (the walk: 9 bells) |
| B-TD1..5 | ring strip / two numbers / SKIP pays a day / stat per act / no kit card from tier 1 | done TD (1, 2, 4, 5); 3 answered by BANK: head-full is REST's job and the second habit is TAPE's - SKIP would copy two cards that exist |
| B-CO1..4 | tiers add kinds / signature days / Catch / "3 of 7 left" | done CO (all four) |
| B-SH1..5 | no RETRAIN / chips / v next v boss per branch / 8 forks first / cause line + count | done SH (all five) |
| B-SC1..5 | bigger edges / Brazil kit / all six open / gap as a choice / school card with its fork | done SC (all five) |
| B-SG1..4 | drop exclusions / tiers sized / respec / tier III bar on the ghost | done SG (all four; 1 by making no edge equal a trait, not by an edge-as-path) |
| B-BE1..4 | pool / two habits / Title +2 / rival with a new second habit | done BE (all four) |
| B-WK1..4 | DOUBLE in cards / merge REST and HALF / TAPE free / the week strip | done WK (all four) |
| B-GH1..4 | from the Regional act / real habit tables / one habit free / online the owner's | done GH (all four) |
| B-GM1..4 | tiers widen pools only / belts unlock bosses / next three buys / record book | done GM (all four) |
| B-SPEED | ~2 h a run | done: 7 wins, 4 screens a bout (about 90 minutes at his ~10 min a bout) |
| B-FIRST5 | the first draft lands at ~10 minutes | kept: the tune-up is in the first minute and the draft follows the first bout; a shorter bout is LEVERS1's (fewer exchanges) |

### The task's own list
| item | answer |
|---|---|
| ring cap 8 v 6, argued with the code | TD: 6 |
| +1 STAT a timing choice, value said on the card | TD |
| SKIP real or removed | TD: removed, BANK |
| DOUBLE within +-4 of NORMAL | WK: sore hands; bar written, waits |
| two numbers on every draft card | TD, SH |
| bosses from a pool, 3 an act, on the map, not beaten by the basics | BE |
| every fork re-checked v fight4_rules.mjs | SH: the "today, in the code" column |
| the after-bout report as its own screen | OV |
| Depends on LEVERS | OV |
| the walk + counts | OV |

## 2. What changed per page
| page | the change in one line |
|---|---|
| 1 TRAINDRAFT | ring 6 argued from the code; BANK for SKIP; one stat point an act, what it moves printed; v NEXT / v BOSS; purse and RETRAIN cut |
| 2 COACHES | tiers add kinds only; a signature day each; Parry, Pull Back, Catch, Shoulder Roll reworked against the code; "left to teach" |
| 3 SHARPEN | every fork with a "today, in the code" column; 7 replaced, 2 reworded; 8 forks first wave; no RETRAIN; v NEXT / v BOSS per half |
| 4 SCHOOLS | real gaps (Russia no Cross, Brazil no Body Jab); Brazil starts with Frame; edges ~2 stamina; all six open; the gap as a choice |
| 5 SIGNATURE | tiers I-II each a decision; Make Him Miss = counterW +1; Pull Counter = his own backCounter; no exclusions; CORNER TALK |
| 6 BELTS | 12 bosses in six families (3 lead), drawn per run, two habits, a boss rule each, the Title boss answers your path; THE ROUTE; a belt pays one card; loss consolation; 7 wins in 10 dates |
| 7 WEEK | HALF gone, REST one day; DOUBLE = sore hands; TAPE the only door to the second habit; the ring picked on this screen; YOUR WEEK strip |
| 8 GHOSTS | habitAnswer reused; one habit free; the habit headline; from the Regional act; real habit tables |
| 9 GYM META | camp perks, school mastery kits, belts open bosses; no tier ceilings; next three buys; record book |
| OVERVIEW | round 2 walk and counts; 4 screens; THE AFTER-BOUT REPORT; Depends on LEVERS; the round 2 critic brief |

## 3. The walk's counts (overview, a Cuba run by hand; every pick's % is [guess])
| what | round 2 | round 1 |
|---|---|---|
| drafts | 14 (9 coach days, 3 bout rewards, 2 consolations) | 15 offers |
| SKIP / BANK | BANK 2 of 14 (14%) | skip right 1 of 15 (7%) |
| DOUBLE | 1 of 9 coach days; refused in all 4 boss weeks | DOUBLE taken without a second thought |
| STAT | 3 (act 1: 0, act 2: 2, act 3: 1) | 3, all by bout 6 |
| bells with a card sitting out | 7 of 9 (from bell 3) | the cap bit at bout 2, a question at bout 5 |
| result | the Title 7-2, date 9 of 10 (lost the regional man once and Ortega once, won the rematch) | the Title 7-2, date 8 of 12 |
Two things the walk showed (written on the pages): a thin tier-1 coach fills from the reward pool from act 2 (GM tiers are the fix),
and the fork's cost reached the Title (both Shell halves were spent on the Long Man).

## 4. Open taste questions for the owner (at most 3)
1. DOUBLE's price: a smaller ring at the next bell (certain) | a 15% chance of a knock to the head (dice, round 1).
2. Bosses: 12 drawn per run, all four on the map from minute one | 4 fixed bosses you learn run after run.
3. Money inside a run: none (money stays the gym game's) | a small purse for TAPE and swaps (round 1).

## 5. Not done here, and why
- No probe, no code (the brief). Every bar on the pages waits on LEVERS1 and a road3 harness with the draft (OV "Depends on LEVERS").
- CRITIC_PACK.md's "a block alone does not win it" (blockKeep is 0) is out of date: not an OWNED file - the main session updates the
  pack before round 2's critics read it.
- No mock-ups (the brief: after the critics pass).

RUNDESIGN4 DONE
