# RUN_TRAINDRAFT_S604 - training as a draft: pick 1 of 3 or BANK (page 1 of 9) - round 2 (RUNDESIGN4)

Scope: `ops/research/RUNSCOPE_S604.md` row 1. Design only, nothing built. Tags: [ours] measured in a file of ours, [checked] a
source opened on 6 Dec, [code] read in `proto/twohands/core/fight4_rules.mjs` on 6 Dec, [design] ours, to be probed after
LEVERS1, [guess] a number written by hand in the walk, never quoted as a result.

## Round 2: what changed and why (critic A = code-checked, critic B = player's eye, docs/runcrit1/)
| change | answers |
|---|---|
| THE RING is 6 cards from bell 1 (was 8); the four basic cards may sit out, only the school card may not | A 1, A whole-run 1, B whole-run 1, B draft 1 |
| SKIP is gone; BANK takes its place: nothing now, the next draft deals 4 and he takes 2 | A draft 2, B draft 3, both "dead offer" |
| +1 STAT: one point opens per act (a timing choice), the card prints exactly which numbers move | A draft 3, A 4, B whole-run 5, B draft 4 |
| every card prints TWO numbers: v the next man and v the act's boss | A 3, B whole-run 3, B draft 2 |
| the purse and RETRAIN are cut (money stays the gym game's) | B whole-run 8, B sharpen 1 |
| a card already in the school kit is never dealt (the Cuban Stiff Jab case) | B draft 5 |
| SHARPEN sits on the draft card's face (no separate screen) | A SPEED |

## What he SEES, chooses, how often, what it costs
A scene: the coach he picked for the day at the pads; three cards on the canvas; THE RING strip of 6 at the bottom (critic A's
and B's drawn drafts, docs/runcrit1/critic_*_draft.png). Each card: a painting, its name, at most four facts, its own button:
- **NEW MOVE** - a punch or an answer card he does not know. Facts: BEATS (one chip), v NEXT a% -> b%, v BOSS a% -> b%,
  SITS OUT (the ring card it would push out, named, when the ring is full).
- **SHARPEN** - one card he knows, shown split in two on the card's face; each half has its BEATS chip and its own v NEXT / v BOSS
  (page 3). He clicks a half.
- **+1 STAT** - one attribute one step toward his ceiling. The card prints what moves, from the code, never "a bit better":
| stat | what one point moves [code] |
|---|---|
| power | by weight, from `dmgOf` = dmg + floor((power-4) x weight / 4): 4->5 crit damage +5% only; 5->6 medium and heavy punches +1 damage; 6->7 heavy +1; 7->8 every punch +1. The card lists the ring cards that move ("Cross, Left Hook +1") |
| defence | Block +3, Slip and Roll +4 (blockD 3, slipD 4) |
| cardio | stamina +3 (stCardio 3) |
| speed | every punch +3 to hit against a slower man; leads at the bell if faster |
| timing | every punch crit +3 |
| chin / body | head / body bar +2; his crits on you -2 (chin) |
A stat step that moves no number on any card in his ring is never dealt (power 4->5 for a man with no medium or heavy card).
- **BANK** - a fourth, plain card: take nothing now; the NEXT draft deals 4 and he takes 2. It replaces SKIP.

How often: every coach day (2 a week, 3 after a dangerous win, page 7), once after a WIN that is not a belt (the bout reward,
all four coaches), and a 2-card SHARPEN offer after a LOSS (the consolation, page 6). A run of 9 bells gives about 14 drafts.
What it costs: the day; the card the ring pushes out; for a stat, the card he did not take.

## THE RING: 6 cards, chosen against the man (the cost of a pick)
The card fight deals no hand: every card he knows that reaches is on the table every exchange (`punchesAt` filters only by
reach and cooldown, line 229; `TUNE.cd` is 0, cooldowns off) [code]. So a card that is carried costs nothing in the bout;
the only brake is how many he carries. Round 1 set 8; both critics showed it never bites. Round 2 sets **6, from bell 1**.
Why 6 and not 8, argued from the code:
- A combination is up to 3 DIFFERENT punches (comboMax 3) that reach from where he stands. At Mid (range 2) the boxing cards that
  reach are Jab, Body Jab, Cross, Stiff Jab, Check Hook, Overhand, Body Cross; Left Hook, Uppercut, Left Body Hook and Right
  Hook reach Close only [code, CARDS reach]. His TRADE answers are the same list (`answers` pushes one trade per `punchesAt` card).
- With 8 slots a man holds every range, both zones and every weight with room to spare: a 9th card only benches a card he would
  not throw (Jab beside Stiff Jab). With 6, a Close card in costs a Mid card or a body card out: the slot is a real question -
  "do I keep a body punch at Mid against a man who blocks high, or the hook that reaches him at Close?"
- Start: 4 basics + the school card = 5 known, so the first pick fits and the second pushes a card out (Russia and Japan start
  with 4: their gap buys them one free slot).
- Answer cards (Pull Back, Frame, Catch ...) take a slot too: an answer is a card.
- Cooldowns stay OFF in the run: switching `TUNE.cd` on is a fight change (COOLDOWN1 measured it, never shipped) and LEVERS1 may
  change how many exchanges a round has. If LEVERS turns cooldowns on, the ring is re-checked (a cooldown makes a 7th card
  worth carrying): "Depends on LEVERS" in the overview.
Where he picks: on the FIGHT WEEK screen against the man he can see (the VERSUS step folded in), and every draft card names the
card it would push out. A card left out costs nothing and comes back next bell.

## The offer lists (boxing; names from `CARDS`)
| coach | NEW MOVE pool | SHARPEN | +1 STAT |
|---|---|---|---|
| Pads | Stiff Jab, Check Hook, Body Cross, Left Body Hook, Right Hook, Uppercut, Overhand; later: Double Jab, Lead Uppercut, Shovel Hook (need engine cards) | punches | - |
| Defence | answer cards: Catch, Pull Back, Frame, Pivot, Shoulder Roll, Parry (page 2) | answer cards (tier 3) | defence |
| Strength and conditioning | - | the stamina branches | cardio, body, chin, power |
| Sparring | Feint branches (page 4), TAPE+ | - | speed, timing |
The three offers on a day: one of each kind the coach deals, filled from his pool; a card already known, already sharpened,
in the school kit, or a stat at its ceiling or with this act's point taken is never dealt. Empty places fill from the
bout-reward pool (all four coaches).

## One point an act (the stat as a timing choice)
His potential (2-5 stars) caps the points in a run, as round 1. New: **one point opens at the start of each act** (Club,
Regional, National, Title: 4 at most). An unused point carries over, but a draft deals at most one stat card. So the question
is WHEN: take cardio before the Storm, or the Check Hook now and the point next week. A stat card greys with "next point:
Regional act" once this act's point is spent.

## The numbers
| number | value | source |
|---|---|---|
| offers a draft | 3 + BANK | StS 1 of 3 or skip [John, unchecked]; BANK [design, critic A's drawn draft] |
| BANK | the next draft deals 4, take 2 | [design] |
| THE RING | 6, from bell 1; the school card always in | [design], argued above from the code; critic B 6 |
| starting known cards | 5 (4 for Russia and Japan) | BASICS + the school card [code, mkF] |
| stat points | 1 opens an act, at most his potential (2-5) | [design]; critic B |
| what +1 attribute is worth | 3-7 win points a bout (one rung) | RUNDESIGN2 s0 [ours] |
| what a new card is worth | 0 to +11 (Overhand for Silk +7 to +11, Right Hook 0 to +1) | RUNDESIGN2 s0 [ours]; critic A's deck test: 5 / 7 / 11 cards read 26.7 / 40.0 / 26.7% v Iron, n=60 each, +-6 [ours] |
| v NEXT / v BOSS | computed at the draft (below) | [design] |

## The two numbers: v NEXT and v BOSS
Every draft card prints "v Varga 41% -> 52%" under "v next man 54% -> 58%". When the next man IS the act's boss, the second line
names the NEXT act's boss. Two numbers that can disagree make a pick a now-or-later decision (critic B); one number made it a
lookup. How they are made: the game plays the pick through - the house odds bot in both corners, the ring as it would be
with the card in, against the next man and against the boss [design: a background sim of fight4, which is pure and seeded; the
count of bouts is sized so the number is stable to +-3 on the PC; until it is built, the fitted table of RUNDESIGN2].
Cap on the loop "he drafts only for the boss" (task feedback loop): both numbers stand on the card, and the act's other man fights
at the boss's rung (page 6), so a deck built only for the boss shows red on NEXT.

## What it changes IN THE BOUT, and how he can tell
- A NEW MOVE is a card in his ring with a NEW tag for its first bout.
- A +1 STAT moves the numbers on the cards he holds; the card's was -> now shows on the odds ("Block 88% (was 85%)").
- How he can tell: THE AFTER-BOUT REPORT (its own screen, overview): per card landed / damage / branch firings / "never in
  range"; a card that sat out says "sat out"; a stat says "+3 stamina: you had 4 left at the last bell".

## Menus (S425)
| menu | shows | wired to |
|---|---|---|
| DRAFT (after a coach day / a win / a loss) | coach, 3 cards + BANK, the ring strip, v NEXT / v BOSS | run state: known cards, sharpenings, stats, act point; coach pool and tier; the draft sim |
| FIGHT WEEK (ring pick folded in) | the ring of 6 lit against the next man | the ring cap; F4Career.fighter_of(known) (PROGRESSION_SCOPE b) |
| THE FIGHT | the 6 ring cards, NEW tag | fight4 newGame's `known` list |
| AFTER THE BOUT | the card report | fight log per card (`say` meta p, `causeOf`) |
| PROFILE | known cards as a fan, the 6 in the ring, stat bars with ceilings and act points | run state |

## Feedback loops
1. Win -> bout reward -> stronger -> win. Cap: the ring of 6 (a pick past it is a swap), one stat point an act, potential; a belt
   win pays the belt night only (no bout reward on top, page 6); a loss pays a 2-card sharpen (the consolation).
2. BANK -> 4-take-2 next -> a bigger week. Cap: the ring of 6 again (two cards in can push two out); BANK is one card a draft.
3. DOUBLE (page 7) -> two picks -> stronger. Cap: a ring of 5 at the next bell (priced in cards, page 7).
4. Two numbers -> drafting only for the boss -> the next man beats him. Cap: both numbers shown; the act's other man at the boss's rung.
One-rep trial: the overview's round 2 walk takes every draft by hand (counts there).

## The probe (after LEVERS1; not run here)
Harness: road2.mjs extended with the draft (road3: the ring, the act point, BANK, the two numbers) - critic A's whole-run 6.
Bars: (a) no fixed drafter ("always the stat", "always the biggest NEXT", "always the biggest BOSS", "always Pads") within 8 of
the reading drafter; (b) BANK is the best pick 10-40% of the time for the reader; (c) no card in more than 70% of Title decks;
(d) two runs of the same school share <= 60% of the DRAFTED slots (the school card and the basics not counted: critic A).

## What a human would do
Slay the Spire offers 1 of 3 after every fight and lets a deck grow because it draws a hand; ours does not draw, so the brake is
the ring (a squad limit, as a football manager's matchday 18). The coach of the day steers the supply.

## Risks and avoid
- A ring of 6 may feel tight against a man who changes range a lot; the probe watches "never in range" counts.
- Avoid: paid packs, timers, decay, money inside the run, a random-only supply, any pick on the crit (LOCK1A).
