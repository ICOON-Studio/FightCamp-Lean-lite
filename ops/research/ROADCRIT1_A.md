# ROADCRIT1 - critic A (Opus, code-checked): THE ROAD between bouts

Judged: `RUNDESIGN1_MAP.md` and its mock-up, against `fight4_rules.mjs` / `fight4_bots.mjs` / `fight4_habits.mjs` as they
are. All numbers come from my harness (`ops/research/roadcrit1/A_*.mjs`): the house bot in both corners, sides alternated,
240 bouts a cell (about +-6), 200 roads a strategy (belts about +-4). Ran one job at a time (watchdog RED, then AMBER).

## 1. BALANCE RISK: 3 / 10

| strategy over 200 roads | belt |
|---|---|
| random offer, random week card | 6.5% |
| EVEN man; REST when hurt, else LEARN | 12.0% |
| always LEARN (even when hurt) | 6.0% |
| always REST | 8.5% |
| **always the TUNE-UP** (same week play) | **19.0%** |
| **always the DANGEROUS man** (same week play) | **24.0%** |

- DANGEROUS is always right: a win skips a bout, so you need 4 wins, not 7. TUNE-UP is a full rung step at one point
  less. Both beat the normal offer for every fighter.
- REST when hurt is always right, and you are hurt after about 6 bouts in 10. So the week has one answer 6 times in 10.
- Choice premium (the map's own closing bar is +10): **+5.5**. It fails.
- I would break it with: "dangerous man, rest when hurt, else learn". That doubles the intended belt rate and needs no
  reading of the fight.

## 2. Section 0: what does not reproduce

Reproduces (within noise): the three base pairings, Iron +1 cardio (69.6), Silk + Overhand (60.8), Silk + Uppercut
(67.1, still over the bar), head 60% (20.4), head 80% + Overhand (46.3).
**Does not:**
- **head 80%** costs **-14 to -17** (39.8 / 38.3 / 40.0), not -7 to -10.
- **Silk without Stiff Jab** is **+1** (55.0), not +8.

Worse: **the hurt never fades.** A bout that starts at 80% almost never ends above 80%, and only a stoppage win clears it.
So "learn while hurt, pay later" is false: you pay -14 every bout until you REST, and the card gives +6 (46.3 against
39.8). Under the map's own rule (no card worth more than REST), REST wins every time.

## 3. What the fight can read today

- Hand and attributes: **yes**, the fighter object (`cards`, `a`). The Guard is a plan flag, not a hand card: the
  "8" counts something the rules do not hold.
- Start head %: **no input** to `newGame` (it can be set after). `fight4.html` reads no road data from the URL.
- Habits "at a stated rate": **missing**. `BOT` has no habit switches. `HABITS` are always on, and the module reads
  `process.argv` at load, so a page cannot import it.
- Known habits in "what you know about him": **missing**: that box shows only this bout.
- CONDITIONING: `finish()` caps stamina at the tank after every exchange, so +2 lasts one exchange, not a round.
- Sharpenings: **missing**: `CARDS` and `TUNE.guardP` are shared by both men. They need per-fighter card copies.
- A rival who remembers: **missing**: the bot's memory lasts one bout.

## 4. Scores

| | DEPTH | PLAY |
|---|---|---|
| the week between bouts | 4 | 5 |
| the whole road | 5 | 5 |

SPEED 7 (three screens, about 15 s between bouts). FIRST FIVE MINUTES 6 (clear cards; the road's rules, like skipping
a bout and the belt night, are not on screen).
Iron has no LEARN at all, so a third of the styles get a dead week. An even player reaches the belt 1 road in 8.

## 5. Options

- Missing: a **two-day week**, so being hurt costs half a week instead of the whole choice. **His camp**: the next man
  drills an answer to your best punch. **The next-bout odds on every card.** **Iron's own offers.**
- Useless as written: CONDITIONING. The HAND FULL screen: Silk and Ghost are one card under the cap.
- Broken: DANGEROUS and TUNE-UP as rung steps.

## To reach 10/10 (most important first)

1. **The hurt fades.** It is set once; each bout that is not a stoppage loss lifts it 10 points. REST takes both days of
   a two-day week. Solves: REST always right. Bar: rest-when-hurt within +-4 belts of learn-when-hurt.
2. **DANGEROUS never skips a bout**: it pays a belt-night pick. **TUNE-UP gives no rung step**: it heals 10 and shows a
   habit. Bar: no fixed offer more than 4 belts over random offers.
3. **Two days a week, four cards dealt**: LEARN 1, TAPE 1, SPAR 1, REST 2. Solves: one pick with one right answer.
4. **His camp reacts**: he shows what he drills, aimed at your last bout's best punch. LEARN cards say what they beat.
   Gives TAPE and LEARN a target.
5. **Numbers on the cards**: "next bout 40% -> 46%", from a measured table for each style and rung. Hover shows it
   round by round.
6. **Iron's offers**: a cardio card for one bout (sized under +10), a sharpened Body Hook.
7. **Wire the fight**: `newGame(a, b, seed, {head, habits})`; a habits module that loads in a browser; per-fighter card
   copies; the "what you know" box filled from the road.
8. **Road length**: the title man gets +1, not +2, so an even player reaches the belt in 30-40% of roads.
9. **Close on the choice premium** (+10 over random) with `A_road.mjs`, after changes 1-3.

Drawing: `ops/research/roadcrit1/A_10.html` -> `A_10.png`.

ROADCRIT1-A DONE
