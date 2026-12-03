# PLAYTEST1 - an agent plays the fight pages in a browser (round 2, 3 Dec 2026)

## Verdict
**fight4.html** (v0.596, the best version) teaches well: the beat-by-beat rows, the live COMBO crit in the slots, the counter window's hit/crit stack and the round summary all let a new player see why a punch landed. But one rule decides most of my bouts and nothing on screen shows it: **a tired man defends as well as a fresh one**. Iron at 1 of 22 stamina blocked at 88% and slipped at 54%. Throwing one jab per exchange, he held the lead for whole rounds, and he blocked my last three punches of the bout. Ghost did the same at 94%. A full block also hands the blocker the lead, so a gassed man who only defends wins the exchanges. I lost all three fight4 bouts to the "one step ahead" bot, two of them while doing more damage per landed punch.

**turnap.html** (v0.596.turnap2) has fixed one P0 from his review: the card faces now add +10 crit behind the jab. The others are still there: answers cost stamina ("1 st") while the help text says AP, "AP tyour turn", "his turn" in my own panel, and a negative head after a KO. The bot gasses itself trading Overhands by turn 4, and from then on the best play is the same Check Hook four times a turn. I won as Silk by KO in round 2. As Iron I lost 26-30: I stepped in 18 times to Silk's 7 step-backs, and from Long my answer row offers no Trade and no Step in.

Most of the problems below are about what the screen shows. Two are balance rules, and fight4 needs both before anything else: stamina should cost defence, and a block should not win the lead.

## How it was tested
A headed Chrome window on his screen (Playwright, `channel="chrome"`, slow_mo 400, viewport 1600x900, one window for all five bouts). A thought banner on the page said what I saw and why I chose each action. I played the first exchanges of bout 1 by hand. After that a screen-reading policy chose each action, and I watched and adjusted it as new phases appeared (corner, counter, press). It read only the page text (his first punch, hit %, kind, target, stamina, the card options), never the rules source. Logs: `ops/research/playtest1/<page>_<bout>.md`. Driver: `ops/research/playtest1/play.py` (headed by default, `--headless` flag). Policy: `policy_repl.js`.

| # | Page | Me | Him | Seed | Result | Cards | Damage me v him (as shown) |
|---|---|---|---|---|---|---|---|
| 1 | fight4 | Silk | Iron | 11 | Iron by the judges, KD on me R3 | 26-30 | 75 v 150 |
| 2 | fight4 | Iron | Silk | 12 | Silk by the judges | 27-30 | 58 v 125 |
| 3 | turnap | Silk | Iron | none (page ignores ?seed=) | **I win by KO**, R2 turn 6 | 10-9 after R1 | his head -8/124 |
| 4 | turnap | Iron | Silk | none | Silk by the judges (R1 10-9, R2 10-8, R3 10-9) | 26-30 | my head 28, his 92 |
| 5 | fight4 | Silk | Ghost | 13 | Ghost by the judges | 27-30 | 92 v 127 |

## What the system actually does v what the UI implies (fight4 unless marked)
| Mechanic | What the UI implies | What happens | Source |
|---|---|---|---|
| Tired | "IRON TIRED", "tired: his hit % is down 15" | Only his HIT drops. His block / slip do not change: `blockP` / `slipP` read only the defence attribute. At 1/22 stamina Iron blocked 3 of 3 at 88%; Ghost at 1/28, hurt, blocked 3 of 3 at 94% | seen on screen + checked in code (`core/fight4_rules.mjs:101-102`) |
| Who leads next | Land more, take the lead | A trade where my Check Hook landed 6 and his Body Jab 3 gave "IRON LEADS NEXT - a clean punch landed" (R1 E6 to E9, four times). A full block gives the blocker the lead ("every punch was stopped") | seen |
| Step back (answer) | "his Uppercut falls short" (67%) | It answers only his FIRST punch. The rest of the combination met "no defence": Overhand CRIT -26, YOU ARE HURT | seen (R1 E2) |
| Slip / Roll card | 54% "he misses: you lead" | The same card prints "- his Uppercut cannot be slipped". A slip that fails while he misses on his own does not give the lead | seen |
| Guard card | 78% "stops his Trade" | 78 -> 68 -> 58 as punches are added; nothing says why | seen + code (`guardFade: 10`) |
| Top strip of his combination | His punches and which were thrown | Labels shifted by one slot: "Uppercut FEINT - not thrown / Body Jab thrown", while the beat rows show the Uppercut thrown and the Body Jab as the feint. Another strip read "Cross / Jab thrown / Jab thrown" when the beats were Cross, Jab, Overhand | seen (`f4_silk_v_iron_06_hurt_crit.png`) |
| His side panel | Live | "His guard 6 of 6, stamina 22" while his bars read 5/6 and later 2/22 ("He has 10 stamina") | seen |
| Round score | Points decide the margin | 10-8 only from a knockdown (`wide: 0`): "Silk 10-9 (points 0 v 13)" | seen + code (`fight4_rules.mjs:299`) |
| turnap answers | "answer it from the AP you kept" | Every answer is priced "1 st" / "2 st"; the panel also shows "Kept for his counter ●●" | seen |
| turnap bot | A pressure fighter | Trades an Overhand into every card, three misses in one turn, 0 stamina by R1 T4, then cannot stop Check Hook (+10 he has no stamina) | seen |

## What works and should be protected
- **The beat rows** (fight4): every punch, its roll and its result, with "AFTER: who leads next and why" and "NOW: hurt / tired". This is where a new player learns the rules. Keep it.
- **The live slot numbers**: "Cross 80% - 5 dmg, COMBO crit 22%" in the slot the moment the jab sits before it. turnap's faces now do the same.
- **The counter / fire-back window with its stack**: "Hit 76% (+70 Check Hook, +6 Speed), Crit 32% (+15 Check Hook, +6 Timing, -4 his Chin, +15 counter)". This is the display his review asked for. It exists here and should be on every card.
- **The answer cards' one-line consequences**: "his Uppercut falls short", "each one stopped - guard 6, his Uppercut takes 4". Short, numeric, honest (except the two cases above).
- **The round summary in the corner**: "You landed: Check Hook 5 / Iron landed: Body Jab 3 (1 crit), Overhand 2 (1 crit)".
- **The gassed payoff** (turnap): "+10 he has no stamina" in the crit stack is what gives the out-fighter his win.

## What is broken or misleading
1. Tiredness never touches defence (fight4). A gassed man throws one jab, keeps the lead and blocks everything. Severity 4: it decides bouts and the screen says the opposite ("TIRED").
2. A complete block wins the lead. Defence becomes the leading move, and with point 1 the defender never pays for it. Severity 3.
3. A trade that lands harder does not take the lead. Severity 3: it breaks the "land yours, his combination stops" promise on the Trade card.
4. Step back as an answer covers one punch, but the card reads as if it ends the combination. Severity 3: it cost me a crit and a HURT on turn 2.
5. The top strip shows the wrong punches as feint / thrown. Severity 3: it lies about what he did.
6. Stale side panel (his guard, his stamina). Severity 2.
7. The Slip card shows 54% next to "cannot be slipped". Severity 2.
8. The Guard % fades per punch without a word. Severity 2.
9. No 10-8 without a knockdown: a 0-13 round is 10-9. Severity 2 (his chat found it, still there).
10. turnap: the help text says AP while the buttons say "st". Also "AP tyour turn", "his turn" in my panel, "Head -8/124" after the KO, no seed. Severity 2 each. All but the seed were already in his review.
11. turnap: Check Hook spam on a gassed man is the dominant line, and the bot walks into it every bout. Severity 3.
12. turnap range ratchet: from Long the presser's answer row has no Trade and no Step in, so he pays 1 AP every turn to undo the out-fighter's step back. Severity 3.

## Recommendations
| | Change | Why |
|---|---|---|
| P0 | Fix the strip labels and the stale side panel | The screen must not lie about what he did |
| P0 | Step back answer: say "his first punch only" on the card, or make it cover the combination | The card taught me a safe move that was not safe |
| P0 | Put the counter-window stack on every card (hover), and say "-10 per extra punch" on the Guard card | The display exists; reuse it |
| P0 | turnap: answers in the help text cost stamina; fix "AP tyour turn", "his turn", head floor at 0 | Repeated from his review, still open |
| P1 | Tired lowers his block and slip (e.g. -15 like his hit), and the TIRED tag says so | Otherwise the bot's best line is to gas out and turtle |
| P1 | A full block no longer wins the lead on its own (the leader keeps it, or it goes to whoever landed more) | Defence should not out-score attack |
| P1 | A trade that lands harder takes the lead | The Trade card's promise |
| P1 | 10-8 for a shut-out or a wide margin (`wide` > 0), plus a running score on screen | Same as his chat's review 2 |
| P1 | turnap: Step in in the answer row at Long; the bot does not throw a third Overhand at 0 stamina | Range ratchet and the gas-out |
| P2 | Corner: hide "Water +0 stamina" when full; fight4's version label reads "turnap2" | Polish |
| P2 | turnap: read ?seed= | Reproducible playtests |

## Bugs and polish (severity 1-4)
- 3 - fight4 strip shifted labels (FEINT / thrown on the wrong slot; wrong punch names) - `f4_silk_v_iron_06_hurt_crit.png`.
- 2 - fight4 his side panel stale (guard 6/6 v bar 5/6; stamina 10 v bar 2).
- 2 - fight4 Slip card: 54% beside "cannot be slipped".
- 1 - fight4 page shows "v0.596.turnap2" as its version.
- 1 - fight4 corner "Water and a breath +0 stamina (31 of 31)".
- 2 - turnap "AP tyour turn"; "his turn" in my panel; "answer it from the AP you kept" v "1 st"; "Head -8/124" after the KO.
- 1 - turnap ignores ?seed=.

## Open questions
- Is a gassed man meant to keep 88% blocks, i.e. is the turtle intended?
- Should "every punch was stopped" hand over the lead, or should the leader keep it?
- My stamina came back full each round (31/31) while Iron's came back to 12-13 of 22. Is that the cardio stat?
- Feints: my policy never feinted, so the feint read is untested here (his chat called feints dead).

## Scores (played build)
| | fight4 | turnap |
|---|---|---|
| BALANCE | 5 | 4 |
| DEPTH | 6 | 5 |
| PLAY (fun) | 6 | 4 |

To reach 10 / 10, most important first:
- **BALANCE**: (1) tired lowers block and slip; (2) a block alone does not win the lead; (3) a harder trade takes the lead; (4) 10-8 for a shut-out; (5) turnap: the bot stops trading Overhands at empty and Step in is in the answer row at Long; (6) re-measure Silk / Iron / Ghost with the bot both ways.
- **DEPTH**: (1) the stack on every card face and answer, so a choice is a read, not a guess; (2) Step back / Clinch / Cover answers that say which punches they cover; (3) body damage that shows its effect on stamina (both pages left the body full: 69/69, 65/65); (4) feints with a visible bite chance; (5) a counter-puncher whose plan differs from Block-high-and-wait.
- **PLAY**: (1) no lying labels (strip, panel); (2) a running score; (3) TIRED that changes what he can do, felt in his defence; (4) knockdown and KO moments bigger than one beat row; (5) turnap: the fixes from his review.

## Compared with his chat's two reviews
**They found, I missed or did not test:** feints are dead (my policy never feinted); body work is inert (seen again, bodies 69/69 and 65/65, but I did not test body-only play); Iron's Overhand is overtuned while fresh (seen once: an Overhand crit for 26); the defence prompt repeats on every punch (turnap); the referee warning costs nothing; ring position counts for nothing.
**I found, they did not:** a tired man defends at full strength (checked in code); a full block wins the lead; a harder trade does not take the lead; Step back covers only the first punch; the strip's shifted feint / thrown labels; the stale side panel; Slip 54% beside "cannot be slipped"; the Guard fading 10 per punch without a word; fight4 showing turnap's version; turnap's dominant Check Hook line once the bot gasses; turnap ignores ?seed=.
**Both:** 10-8 only on a knockdown; the help text says AP while answers cost stamina; "AP tyour turn" / "his turn"; the negative head after a KO; the range ratchet at Long.

PLAYTEST1 DONE
