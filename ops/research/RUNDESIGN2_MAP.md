# RUNDESIGN2 - THE ROAD between bouts, revised by its two critics (S593, 2026-12-02)

What the player does between bouts in Puncher's Chance, second version. RUNDESIGN1_MAP.md stays as it was; this page
replaces it for the next critic round. Built from critic A (`ROADCRIT1_A.md`, code-checked) and critic B
(`ROADCRIT1_B.md`). Nothing gets built from it until two fresh critics score DEPTH 8+ and PLAY 8+ and the owner has seen
it (S534). The fight is `proto/twohands/fight4.html` as it is today and does not change here.
Result page (measurements, each critic item, the critic brief): `docs/RUNDESIGN2_RESULT.md`.
Mock-up: `ops/previews/s593_rundesign2/fight_week2.png`.

## 0. What each lever is worth (measured)

All numbers: real bouts of the house bot in both corners (critic A's harness, copied to `ops/research/roadcrit2/lib2.mjs`),
263 cells of 60 bouts (`cells2.mjs`, logs in `roadcrit2/cells/`), then ONE logistic line fitted per pair of styles
(`road2.mjs`), so each number below leans on 2,000-2,700 bouts, not on one 60-bout cell (one cell reads +-6).
Points = win % of the next bout, "you" against the average of your two opponent styles.

| lever | Silk (out) | Iron (pressure) | Ghost (counter) |
|---|---|---|---|
| one rung up (+1 to one of his attributes) | -3 to -4 | -2 to -6 | -4 to -7 |
| head 90% at the bell (CUT EYE) | -6 to -10 | -5 | -2 to -9 |
| head 80% at the bell (a stoppage loss) | -13 to -19 | -10 | -5 to -18 |
| LEARN Overhand / Right Hook | +7 to +11 / 0 to +1 | - | +1 to +3 (Overhand) |
| LEARN a skill (Iron CHIN, Ghost POWER: +1 for the road) | - | **-11 to +4 (noise around 0)** | +8 to +9 |
| SPAR (one bout: Silk +1 defence, Iron +1 cardio, Ghost +1 speed) | +6 to +9 | **-6 to +5** | +3 to +14 |
| HIS CAMP: the drilled answer to your best punch (slip / roll / block) | -4 to +3 | -4 to -1 | +6 (it helps you) |
| HIS CAMP: +1 defence for him | 0 | -2 to -6 | -2 to +10 |

What it says:
1. **The drilled answer is worth nothing** (2,400 bouts a style, a drill fired 4-6 times a bout): a man who always rolls your
   hook is a man you can read. A camp brake has to be a number, not a habit - and even +1 defence for him is within noise
   for two styles. The camp stays (B: "a week card that answers THIS man"; A: "gives TAPE and LEARN a target"), but it is
   small; WINNING FEEDS WINNING is braked by the rungs.
2. **Iron has no lever at all.** No card (RUNDESIGN1: -3 to -1), no skill and no sparring point moves him outside the noise.
   This is a FIGHT finding: the pressure fighter needs a lever the road can hand him (to the fight work, not fixable here).
3. **The hurt is the biggest lever** (-2 to -10 a bout at 90%, -5 to -19 at 80%), bigger than any card but Silk's Overhand. So it is now
   smaller and rarer than in RUNDESIGN1 (section 2).

The per-style, per-rung table the cards print (`roadcrit2/card_odds.md`, from `table2.mjs`):

| you | rung | base | his camp on | head 90% | head 80% | + LEARN (over / chin / power) | + SPAR | danger (+1) | tune-up (-1) |
|---|---|---|---|---|---|---|---|---|---|
| silk | club | 58 | 58 | 50 | 42 | 66 | 65 | 54 | 61 |
| silk | regional | 54 | 54 | 46 | 38 | 63 | 62 | 51 | 58 |
| silk | national | 51 | 51 | 43 | 35 | 60 | 58 | 47 | 54 |
| iron | club | 53 | 48 | 43 | 38 | 45 | 47 | 44 | 52 |
| iron | regional | 49 | 44 | 39 | 35 | 41 | 43 | 40 | 48 |
| iron | national | 45 | 40 | 35 | 31 | 38 | 39 | 36 | 44 |
| ghost | club | 56 | 59 | 54 | 48 | 67 | 66 | 54 | 64 |
| ghost | regional | 50 | 54 | 49 | 43 | 63 | 62 | 49 | 59 |
| ghost | national | 45 | 49 | 43 | 37 | 58 | 57 | 43 | 54 |

(Ghost's "his camp on" reads ABOVE base: noise of the fit, see point 1. The card shows what the table says.)

## 1. The loop

```
 NEW ROAD -> THE FIRST BELL (club, the even man, no week) -> AFTER THE BOUT (rank earned, hurt named, his camp's drill)
      ^                                                                        |
      |                                                                        v
   RECORD BOOK <- 3 losses / title won / 12th fight date      THE OFFER (pick 1 of 3 men) -> FIGHT WEEK (2 days, 4 cards) -> THE BELL
```

## 2. What a fighter IS between bouts

- **Style and attributes: fixed for the road** (unchanged; RUNDESIGN1 s2). The two LEARN skills below are the only
  exception, one per road, sized under the bar of 10.
- **His hand: grows, never shrinks.** LEARN adds a card (or a skill); at most TWO a road. Hand cap 9, so the WHAT GOES
  screen is gone (A: "useless as written"; B: "it has a right answer": Silk +8 without his Stiff Jab).
- **His hurt: set once, fades.**
  - A LOSS on the cards sets CUT EYE: head **90%** at the next bell. A STOPPAGE LOSS sets **80%**.
  - A WIN sets nothing. Why: 99% of full-distance bouts end with the head under 80% (measured), so "a bout that ends
    under 80%" (RUNDESIGN1) taxed nearly every bout and made REST the answer six weeks in ten.
  - Every bout that is not a stoppage loss lifts it **+10**. A tune-up lifts another **+10**. REST (both days) clears it.
  - It never stacks: a new cut sets 90% / 80%, never lower. Floor 80%.

## 3. The decisions between bouts

### 3.1 THE OFFER - who you fight (pick 1 of 3)
| man | who | a win | a loss | shown before the bell |
|---|---|---|---|---|
| TUNE-UP | rung -1 | **no rung step**; heals +10 more | counts **half** a loss | one habit |
| EVEN | the rung's man | 1 step | 1 loss | one habit, his camp |
| DANGEROUS | rung +1 | 1 step (**never skips a bout**); **a third day next week**; a belt-night pick | 1 loss | nothing but his camp |
A man who beat you comes back as the EVEN offer as a RIVAL (unchanged).

### 3.2 FIGHT WEEK - two days, four cards, every week
All four are dealt every week (A: "two days a week, four cards dealt"). A dangerous win gives three days.
| card | days | does | the card prints |
|---|---|---|---|
| LEARN <card> | 1 | the card joins the hand for the road | NEXT 42% -> 53%, **+11 every bout**, and what it beats ("BEATS HIS SLIP": a hook into a slip is "he moved into it", +crit, +damage - the fight's own rule) |
| STUDY HIS TAPE | 1 | his camp's drill is off this bout; two more habits shown, on his side of the fight screen | NEXT 42% -> 42% (his camp is worth 0 against Silk, 5 against Iron) |
| SPAR | 1 | +1 to the attribute his style's sparring sharpens, this bout only (Silk defence, Iron cardio, Ghost speed); his first lead of every round shown | NEXT 42% -> 51% |
| REST | 2 | head 100%, the cut healed | NEXT 42% -> 49% |
The bottom strip adds the two picks: YOUR WEEK 42% -> 62%. Hover: the bout round by round.

LEARN, per style (rule: +3 to +11 for that style, never above the bar of 10 at full head by more than the noise):
| style | LEARN 1 | LEARN 2 | out |
|---|---|---|---|
| Silk | Overhand (+7 to +11) | Right Hook (0 to +1: offered, the card prints it) | Uppercut (+20, RUNDESIGN1) |
| Ghost | POWER (+8) | Overhand (+1 to +3) | Uppercut (+11) |
| Iron | CHIN (-11 to +4: prints about 0) | - | every card (-3 to -1) |

### 3.3 HIS CAMP - the next man reacts
After every bout, the next man's camp drills against your best punch of that bout (the punch that did the most damage):
his card shows YOUR CROSS -> SLIP +1 DEF. One reaction per bout. TAPE turns it off for one bout. Measured worth: 0 to 6
points (section 0) - a readable target, a weak brake.

### 3.4 BELT NIGHT (after a rung) - unchanged from RUNDESIGN1, NOT measured (sharpened cards need per-fighter card copies).
### 3.5 THE CORNER between rounds - unchanged.
Cut: CONDITIONING (A: "+2 lasts one exchange"), WHAT GOES (cap 9), the skip on a dangerous win.

## 4. The road

- **Club 1, Regional 2, National 1, Title 1** = five wins. Rung levels -1, 0, +1, **+1** (A item 8: the title man +1, not +2).
- **Three losses** end it (a tune-up loss counts half). **Twelve fight dates**: a road that has not won by the 12th bout ends
  (the clock that makes a tune-up cost something).
- **The first bell before the first week** (B item 2): a club bout with the even man; the first week comes after it, with
  a result and maybe a cut.
- Opponents, habits, rivals, the record book and unlocks: as RUNDESIGN1 sections 4-5.

## 5. The road, measured (6,000 roads a line; thinker 1,500; +-1.2)

| strategy | belt | Silk | Iron | Ghost | share of days resting |
|---|---|---|---|---|---|
| random man, random week | 24.6% | 37 | 8 | 29 | 42% |
| random man, sensible week | 26.8% | 39 | 8 | 33 | 45% |
| always DANGEROUS | 27.8% | 43 | 11 | 30 | 55% |
| always TUNE-UP | 0% | | | | |
| always REST | 23.5% | 31 | 19 | 21 | 100% |
| always LEARN (never rest) | 33.6% | 49 | 12 | 40 | 0% |
| REST when hurt, else LEARN | 35.4% | 51 | 14 | 41 | 39% |
| LEARN when hurt (+ spar) | 35.1% | 51 | 12 | 43 | 0% |
| TUNE-UP when hurt | 33.6% | 50 | 9 | 42 | 0% |
| **the READER** (reads the printed odds) | **38.2%** | 50 | 18 | 47 | 41% |
| the THINKER (plays each option out 24 times) | 38.3% | 54 | 12 | 50 | 10% |

Against the brief's bars, and what fails, in `docs/RUNDESIGN2_RESULT.md` section 3.

## 6. Every screen and what it is wired to

| screen | shows | wired to |
|---|---|---|
| NEW ROAD | fighters (locked grey), the road | `POOL`, record book save |
| THE ROAD (top strip on every screen) | rungs as dots, losses as gloves, record, fight dates left | road state |
| THE FIRST BELL | the fight | fight4 (hand, head 100%) |
| AFTER THE BOUT | result, the rung dot filling, head was -> now (CUT EYE named), his camp's next drill | road state, hurt, best punch of the bout (from the fight log: damage per card) |
| THE OFFER | three men as cards: painting, name, style, what a win does, the habit / camp shown, NEXT % | opponent maker, rival list, the fitted table |
| FIGHT WEEK (mock-up) | you, four week cards with NEXT a% -> b%, the next man with his camp, the hand, YOUR WEEK sum | week deck, hurt, hand, camp, the fitted table |
| THE FIGHT | fight4.html | `P.cards`, `P.a` (+ skill / spar point), start head %, his `a.defence` +1 when his camp is on, his shown habits, his first lead shown when SPAR |
| BELT NIGHT | two sharpened cards | hand, sharpening table (unmeasured) |
| THE RECORD BOOK | road won / lost, unlocks, rivals | save |

## 7. Feedback loops (owner S541)

| loop | feeds | brake and cap | measured |
|---|---|---|---|
| WINNING FEEDS WINNING | a win -> next rung | each rung +1 attribute for him (-3 to -7); his camp drills against your best punch (one reaction a bout, 0 to 6); a dangerous win's third day is the only reward a win carries into the week | always-DANGEROUS 27.8% v random man 26.8% |
| LOSING FEEDS LOSING | a loss -> CUT EYE 90% (-2 to -10) | never stacks (90 / 80, floor 80); +10 a bout; REST clears; a win carries nothing | rest-when-hurt 35.4 v learn-when-hurt 35.1 |
| THE REST LOOP | hurt -> rest -> no learning -> weaker | REST is one of four cards, a loss sets only 90% | the even player rests 39-41% of days (bar 40) |
| TUNE-UP FARMING | tune-ups heal and risk half a loss | no rung step; twelve fight dates | always-TUNE-UP 0%; tune-up-when-hurt 33.6% (below rest-when-hurt) |
| CARD COUNT | more cards -> slower reads | two learns a road, cap 9 | - |

One-rep trial by hand: `docs/RUNDESIGN2_RESULT.md` section 2.

## 8. First playable slice

As RUNDESIGN1 section 8 (road.html around fight4.html, local storage), with: the first bell before the week; two days and
four cards; NEXT % printed from `road2.mjs`'s fitted table (shipped as a JSON of the coefficients); his camp as +1
defence; Club 1 + Regional 1 for the slice. It also needs from the fight: `newGame(a, b, seed, {head})`, the damage per
card in the log (exists: `e.p && e.dmg`), and a lever for Iron (section 0, point 2).
