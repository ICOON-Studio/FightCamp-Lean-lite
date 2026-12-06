# RUNCRIT1 - critic A (code-checked): the roguelike run, nine pages + overview

Fresh critic, Opus 5.5. Read: CRITIC_PACK, CRITIC_ACCESS, the nine RUN_*_S604 pages, RUN_OVERVIEW_S604; the code
`proto/twohands/core/fight4_rules.mjs` (CARDS, TUNE, mkF, odds, answers, finish, newHab) and `fight4_bots.mjs`.
NOT read: RUNSCOPE_S604, TASK_RUNDESIGN3, RUNDESIGN3_RESULT, any earlier review or score.

**The bout:** the page answered (http://127.0.0.1:8797/fight4.html returned 200), but I did NOT click through it by hand. I
watched one full bout through the same rules module: a fighter with the Cuba kit (basics + Stiff Jab) against Iron,
with the house odds bot in both corners (`docs/runcrit1/bout_a.mjs one`; Iron won by a body shot in round 3). So no PLAY
score from me, and the owner's S596 rule forbids one here anyway.

Measured here (one node process, watchdog GREEN, 47 C):
- `docs/runcrit1/road_lines_a.mjs` + `.log`: no-reading lines on road2.mjs with the FINAL rules, 4,000 roads each.
- `docs/runcrit1/bout_a.mjs deck` + `deck_a.log`: the same fighter with 5 / 7 / 11 cards against Iron, 60 bouts each.

## Scores (DEPTH and BALANCE only - nothing is built or played; bar 7)

| page | DEPTH | BALANCE | the one thing that holds it down |
|---|---|---|---|
| 1 Training draft | 6 | 4 | SKIP is dead; the 8-card ring cap costs almost nothing while cooldowns are off (`TUNE.cd: 0`) |
| 2 Coaches | 6 | 5 | Parry is already the rule today; Pull Back is an existing switch (`backCounter`) |
| 3 Sharpen | 6 | 3 | 5 of the 14 boxing forks are dead or copy a rule the fight already has (code below) |
| 4 Schools | 6 | 5 | 2 of the 6 gaps are empty (Russia: no Stiff Jab, Brazil: no Overhand - nobody starts with those) |
| 5 Traits | 7 | 5 | the Matador III needs a card and a switch that are off; "one more card" in a counter window is not a rule the window has |
| 6 Belts | 5 | 3 | every boss habit is beaten by the BASIC cards and today's rules, so the drafted "keys" are not keys |
| 7 Week | 4 | 3 | REST is dominated by HALF + HALF; DOUBLE dominates NORMAL (measured: a fixed always-DOUBLE line comes within 3.3 points of the reader) |
| 8 Ghosts | 6 | 6 | sound; the habit table and a habit bot already exist (`G.hab`, `habitAnswer`) |
| 9 Gym meta | 5 | 6 | one currency, one kind of purchase; 8-10 runs of content, then it only buys ghosts |
| **Whole run** | **5** | **4** | the run's choices are mostly not the cause of the bout's result; the bout is decided by the stats + the reads the fight already has |
| SPEED (pack header) | 5 | - | about 6 screens a bout (week, 2-3 drafts, sharpen, versus 8-pick, the bout, after) |
| FIRST FIVE MINUTES | 5 | - | school pick + run map + first bell is fine; the first draft offers three different kinds of value with no common scale |

Under the bar of 7 everywhere but traits' DEPTH. My verdict: **rework the design, not the presentation.** The skeleton (school -> coach
day -> draft -> fork -> belt boss -> trait -> ghosts -> gym) is the right genre shape. The problem is that it was written
against a fight that already does most of what the pages sell.

## Code check: every claim the pages make about the code

| page claim | code | verdict |
|---|---|---|
| "no hand: every known card is on the table every exchange; `punchesAt` filters only by reach and cooldown" | line 223; `TUNE.cd: 0` (cooldowns OFF) | TRUE - and so a 9th card costs nothing to carry and the 8-cap only benches dominated cards (Jab beside Stiff Jab / Double Jab) |
| start = 4 basics + school card | `BASICS` + `P.cards` in mkF (line 174) | TRUE (`P.cards` replaces the style cards) |
| 11 boxing cards | CARDS lines 11-21 | TRUE |
| +1 defence -> block/slip, cardio 3 a point | blockD 3, slipD 4, stCardio 3 | TRUE ("Block 88% (was 85%)" is right) |
| +1 power -> damage via dmgOf | `c.dmg + floor((power-4)*w/4)` | LUMPY: 5->6 adds +1 to medium and heavy punches only; 6->7 adds only to heavies; light punches gain at 8. A "+1 power" card must say which punches it moves, or it is sometimes a blank |
| Pull Back: "a step back that makes his punch fall short opens a counter window" | `TUNE.backCounter: 0` (FIGHT4ANS2) already does exactly this, switched off | ALREADY BUILT, OFF. Fine as a card, but say it is the switch turned on for one man |
| Pivot: "today forbidden on the ropes" | answers(): back needs `!onRopes` (line 268) | TRUE |
| Shoulder Roll / USA edge: first Roll free | slipCost = 1 | TRUE, and the two are the same effect (page 2 says so) |
| Parry: "keeps the lead with him if nothing landed" | `blockKeep: 0` -> finish() line 426 already gives the lead to the man whose blocks stopped everything | A NO-OP today (if "him" is the parrier; if it means the leader, it is the opposite of today's rule and should say so). The pack's "a block alone does not win it" is out of date: blockKeep is 0 |
| Stopping Jab: "a landed trade ends his combination" | tradePunch() line 372: ANY landed trade already stops the combination | DEAD BRANCH - it is today's rule, at +1 cost |
| Hook into the Slip: "+2 on a man who slips (he moved into it)" | odds() line 204/211: every hook into a slip already gets +cWrong 10 crit and +wrongDmg 2 | DUPLICATE - either it stacks to +4 (say so) or it is a blank. And with `slipEnd: 1`, a slip that WORKS on the first straight ENDS the combination, so after a slipped Pawing Jab the hook is never thrown (the overview's "Pawing Jab then Hook into the Slip lands 4 times" cannot happen that way) |
| Switch Hook: "if he blocked low, the next head punch is blocked 10 worse" | odds() line 213: a block stops only its own zone - a low block does not block a head punch at all | DEAD BRANCH |
| Under the Guard (Body Cross): "a head block does not stop it" | same line: a head block never stops a body punch | DEAD BRANCH, a pure -1 damage downgrade |
| Long Cross / Measuring Body Jab: "reaches one range further" | `reaches()`: a man with `a.reach` already reaches +1 with every straight (Silk has reach 1) | DEAD for every reach fighter; needs "+1 more" or another lever |
| Looping Overhand: "a slip makes it miss outright" | Overhand is `line: 'hook'`; a slip into a hook is "he moved into it" (+2, +10 crit) | CONTRADICTS the fight's own rule (a slip is the WRONG answer to a hook). Pick one rule |
| Cross Through / Lifting Uppercut via guard meter / blockW shape | `blockW: 0` exists, `gm` exists | TRUE - real levers |
| Inside Uppercut (clinchUp shape) | `clinchUp: 25` already ON for an Uppercut or Body Hook first | PARTLY BUILT for the clinch; "on a man who rolls" is new (a roll does not stop an uppercut today, line 214) |
| Ghosts: habits recorded per man (ans / follow / count) | newHab line 182; finish() 427-428; fight4_bots `habitAnswer` | TRUE, and the habit bot is NOT new engine work: `habitAnswer` and `pattern` exist |
| fight log damage per card, causeOf | say() meta `p`, causeOf line 302 | TRUE |
| Danny's body hook reaches Close only | bhook reach [1] | TRUE |
| "Check Hook beats a man stepping in" (overview step 4) | no step-in rule on check | NOT IN CODE (that is the Counter Check branch, not the card) |

## 1. After the first bout: the draft I would think about longest, the one I would click without thinking, the dead offer
- **Longest:** SHARPEN against a boss I can see (the fork). It is the only offer that asks "what does HE do?".
- **Without thinking:** +1 STAT whenever it is offered. The pages value it at 3-7 win points (one rung) against 0 to +11 for a card,
  it never goes wrong, and it is never benched. +1 cardio or defence is the default click.
- **Dead offers:** SKIP (head +10 or $150) - HALF intensity gives the same +10 head AND a pick, and a card can never hurt you
  because the cap benches it for free. The overview's own walk took one right skip in 15 offers (7%). Also **Catch**
  (+1 stamina on a blocked light punch: a block already costs 1, so it refunds a block against a jabber, which is the man you least need it against).
  On the week: **REST** (below).

## 2. Each mechanism in the next bout: does it show, can you tell you chose well?
| mechanism | shows in the bout? | can you tell you chose well? |
|---|---|---|
| draft (new card) | yes, a NEW card in the row | weakly: my 60-bout deck test read 5 cards 26.7%, 7 cards 40.0%, 11 cards 26.7% v Iron (+-6). More cards changes how the bot plays and does not simply add strength. "Check Hook: 3 landed, 14 damage" says it was used, not that it won |
| draft (+1 stat) | yes, every % moves 3-4 points | no: a 3-point move hides in the dice |
| coaches | only through the draft | yes over a run ("trained by") |
| sharpen | yes when it fires, with a chip | only for the live branches; 5 of 14 never fire differently from today |
| schools | yes from bell 1 (edge chip, gap) | yes - the clearest mechanism in the design |
| traits | yes (chips; signature wind-up) | tiers I-II are 1-stamina nudges you will not feel; the tier III is visible |
| belts | yes, the habit is forced | no: you beat the habit with basic cards, so a win says nothing about the draft |
| week | yes (head at the bell) | no: HALF+HALF / DOUBLE are always right, so there is nothing to learn |
| ghosts | yes, a real build with pips | yes, by the habit line after the bout |
| gym | NEW-TIER mark only | no in the bout; yes between runs |

## 3. Missing, useless, what each changes; would two Title decks differ?
**Useless as written:** SKIP; REST; Parry; the branches Stopping Jab, Switch Hook, Under the Guard; Long Cross and Measuring Body Jab
for reach fighters; Hook into the Slip (a copy of today's rule); the gaps "no Stiff Jab" (Russia) and "no Overhand" (Brazil) - those cards are not in any starting kit.
**Missing:**
1. **A reason to NOT take a card.** With cooldowns off there is no draw and no hand, so the deck has no cost. Turn `TUNE.cd` on in the
   run (the switch exists) or make the ring cap smaller (6), so each card is a slot that another card loses.
2. **A boss habit the basics cannot answer.** The habit must sit where the basic deck has no tool: a lead-side habit (Danny is the only one),
   a defence that the basics can't get around (e.g. "rolls every hook AND slips every straight: only a body punch or a feint lands"),
   or a rule the boss brings (his own sharpened card that punishes your basic answer).
3. **One common scale on the draft:** every card prints the same two numbers: NEXT man a% -> b%, BOSS a% -> b% (the pages print NEXT only on some).
4. **A card-removal or upgrade-by-loss lever for stats:** the stat offer needs a price (it benches nothing, costs nothing): e.g. a stat point
   takes the day AND the next draft (you skip one), or stats only come from belts.
5. **A draft against the clock:** dates are 12; nothing makes a later card worth less than an early one, so "always draft" is right.
**Two Title decks:** mostly the same. Both players hold the 4 basics + school card (5 of 8 slots, the starting card cannot sit out),
both take every stat (no cost), and the boss keys are optional because the basics answer the habits. The 3 free slots will differ;
the pages' bar (decks share <= 60%) will not be met with 5 fixed slots out of 8 (5/8 = 62% shared before any choice). Make the
basics benchable, or count the bar on the 3-5 drafted slots only.

## 4. A line that wins without reading (road2.mjs, FINAL rules, 4,000 roads each)
road2 knows only two learnable items per fighter and no sharpen / traits, so it measures the WEEK and the OFFER, not the draft.
| line | what it does | Title % | silk / iron / ghost |
|---|---|---|---|
| random | | 24.2 | 37.2 / 7.6 / 27.8 |
| **reader** (the even player) | | **38.5** | 49.7 / 18.0 / 47.9 |
| always_pads | even man, always the coach day, never rest | 33.5 | 47.9 / 11.2 / 41.3 |
| **always_double** | always_pads + DOUBLE (2 items, knock 15% -> head 90%) | **35.2** | 50.4 / 11.2 / 44.0 |
| always_double_danger | the hardest man every time | 24.7 | |
| danger_when_fresh | danger when head 100%, else even + rest | 29.9 | |
| first_offer | always the first card (the tune-up) | 0.0 | (tune-ups never step: a road-rule safety) |
**always_double beats random by 11.0 and sits 3.3 under the reader** (bar on the Belts page: a fixed drafter under the reader by 8+).
FAILED. With silk and ghost, always-DOUBLE (50.4 / 44.0) matches the reader (49.7 / 47.9); only Iron's reader gains (18.0 v 11.2).
The reader's premium is mostly Iron's rest timing, not the draft.

## 5. The loops: which runs away, where is the cap?
1. **Win -> more picks (bout reward + belt trait + belt tier draft) -> win.** A belt pays three things; a loss pays nothing. This is the runaway: the
   cap the pages name (the 8-cap) does not bite because a card is not the power. The real power is stats, capped at potential 2-5.
   Fix: losses pay a consolation draft (a loss gives the Sparring coach's TAPE+ or a free sharpen), belts pay ONE thing.
2. **DOUBLE -> knock -> HALF heals it -> DOUBLE.** Uncapped: HALF + HALF heals +20 with two drafts, a knock costs 10. The knock never stacks
   (floor 80), so DOUBLE is free. Cap needed: a knock must cost a DRAFT, not head (e.g. the next week has one day).
3. **Gym tiers -> wider pools -> runs.** The <= +10 points bar is right, but tier 3 ceilings of 8 on four S&C attributes is a full POOL-top man
   (the house men run 4-8). The cap must be on the stat POINTS (potential), and it is - keep it hard.
4. **Legacy cards** (5 kept, 1 a draft): capped, fine. **Ghosts:** self-limiting, fine. **Signature read:** self-limiting by design, good.
5. **Allied school -> two pools -> widest deck:** capped at 3 cards, but with no cost to carrying cards it is free power. Same fix as 3.1.

## 6. Scores with the changes that take each to 10/10 (most important first)
**Whole run - DEPTH 5, BALANCE 4.** To 10:
1. Give a card a cost in the ring: switch cooldowns ON for the run (`TUNE.cd 1`, `cdStyle`, measured in COOLDOWN1) or a 6-card cap with the basics benchable. Without it, a draft adds without choosing.
2. Rewrite the four boss habits so the basic deck CANNOT answer them, and probe it first: the basic 5-card deck v each boss <= 35%, a deck holding one of the named keys 50%+ (the pages' 10-20 bar, measured from a basic start).
3. Kill the five dead forks and the two empty gaps (table above), and add a unit test per branch that goes red on today's TUNE (the branch changes odds() output in its named situation, and does not change it outside it).
4. Fix the week: drop REST (or make it the only thing that clears a CUT), price DOUBLE in drafts (a knock = the next week loses a day), and re-run road_lines_a.mjs: always_double <= reader - 8.
5. A stat point costs something: one in two coach days, or only at belts.
6. Extend road2 (or better, a real-bout harness on fight4 with the bot) with the DRAFT itself, before any number in these pages is quoted as "probe".

**1 Training draft - DEPTH 6, BALANCE 4.** To 10: (1) cooldowns on / cap 6 so the bench is a choice; (2) SKIP = "bank": the next draft offers 4 and you take 2 (a real trade of now for later), or drop it; (3) +1 STAT gets a price (it closes the coach's next offer) and prints exactly which punches it moves (power is lumpy: +1 at 5->6 moves medium/heavy only); (4) every offer prints NEXT and BOSS a% -> b% (my draft picture); (5) the "empty places fill from the bout-reward pool" rule stays.
**2 Coaches - DEPTH 6, BALANCE 5.** To 10: (1) cut Parry or flip it to a real lever ("a parried light punch opens his counter window", today only slips do); (2) Pull Back = `backCounter 1` for its owner, say so and measure it with the existing switch; (3) Catch refunds on a blocked MEDIUM punch, not a light one (otherwise it never matters); (4) one coach a run day is good - keep "trained by".
**3 Sharpen - DEPTH 6, BALANCE 3.** To 10: (1) replace the dead branches: Stopping Jab -> "a landed trade jab pushes him one tile" (the Stiff Jab push, as an answer; stopping the combination and, for an out-fighter, taking the lead are already today's rules - `tradePunch`, `jabLead`); Switch Hook -> "a body punch blocked low lowers his HEAD block 10 for the rest of the exchange"; Under the Guard -> "a body cross landed under a head block breaks 1 guard"; Long Cross -> "+1 range only for a man without reach, else +5 crit at full reach"; Hook into the Slip -> remove (it is the base rule) or say "+2 more, crit +10 more"; (2) Looping Overhand: drop "a slip makes it miss" - it reverses the fight's own slip/roll rule; (3) a red unit test per branch; (4) sizes by probe, as planned.
**4 Schools - DEPTH 6, BALANCE 5.** To 10: (1) real gaps for Russia and Brazil (a basic card missing, as Japan has: e.g. Russia starts without Cross, Brazil without the Body Jab); (2) Brazil's Frame start until the feint is taken from others - fine, but then Brazil and the Defence pool share a card, say which is cut; (3) the allied school's 3 cards count against the cap; (4) ARTS bars before any run probe.
**5 Traits - DEPTH 7, BALANCE 5.** To 10: (1) the Pull Counter must not need the Pull Back card (or say it requires it, and offer it only with it); (2) Make Him Miss: "one more card" - the counter window takes ONE reaction today (`react`); define it as "counter weight +1" instead; (3) tiers I and II at 1 stamina are not felt: make each tier change one decision, not one number; (4) keep "the read is the counter" for III.
**6 Belts - DEPTH 5, BALANCE 3.** To 10: (1) habits the basics can't beat (see 3.2), checked with a red test (basic deck v boss <= 35%); (2) at least two bosses with LEAD habits (today only Danny); (3) the boss's sharpened card + trait shown on the run map from the start (it is), and the Title boss holds a counter to the most-taken path; (4) re-run THE ROAD's bar with the draft modelled.
**7 Week - DEPTH 4, BALANCE 3.** To 10: (1) REST is dominated by HALF+HALF (+20 head + 2 drafts v +100% head and nothing, with a hurt floor of 80): cut REST or let only REST clear a CUT / a stoppage's suspension; (2) DOUBLE's knock must cost a draft, not 10 head; (3) TAPE should be the only way to see the boss's SECOND habit, so it competes with a coach day; (4) bar: always_double <= reader - 8 on road_lines_a.mjs.
**8 Ghosts - DEPTH 6, BALANCE 6.** To 10: (1) reuse `habitAnswer` / `pattern` (fight4_bots) - not new engine work, so the risk line can drop; (2) a ghost card shows ONE of his habits free (the best card is not a warning, a habit is); (3) "his own habit read against him" after the bout is the best line in the design - make it the headline of the after-bout page; (4) the matcher's "at or under his rank" + no rung: probe the <= 10 points bar.
**9 Gym meta - DEPTH 5, BALANCE 6.** To 10: (1) a second kind of buy that changes HOW a run plays, not only what's in a pool (e.g. a starting sharpen, a 3rd day on the first week, a visible boss habit); (2) the free point every 5 runs is fine; (3) the 40-point full gym is 8-10 runs: add per-school mastery (a school's 2nd and 3rd kit) so it lasts; (4) the <= +10 bar, measured.
**SPEED 5.** To 10: fold SHARPEN into the DRAFT (the fork is the card's two halves on the same screen) and VERSUS into the week (pick the 8 on the week screen); 4 screens a bout.
**FIRST FIVE MINUTES 5.** To 10: the first draft shows one common scale (NEXT %), the first bell is a tune-up (kept), and the first belt night comes by minute 10.

## 7. My 10/10 draft screen
`docs/runcrit1/critic_a_draft.html` -> `critic_a_draft.png` (1920x1080). A scene: the coach at the pads, three offer cards on the
canvas, the boss card on the right with his habit as he showed it, and your ring row of 8 at the bottom with the slot each card
would take. Each card: a painting, a name, at most four facts - WHAT IT BEATS, NEXT a -> b, BOSS a -> b, WHAT IT BENCHES (the price).
No SKIP: a BANK card (take nothing now, the next draft is 4-take-2). The %s on the picture are illustrative, not measured.
Checked by opening the png: nothing is cut by the bottom of 1080, and no panel overlaps another.

RUNCRIT1A DONE
