# NWBUILD1 - the New World-style designs side by side (S609, NWCOMPARE1; four seats + Gemini 4 Neon in section 6)

Four seats answered the same brief blind (ops/research/TASK_NWBUILD1_DESIGN.md): **Fable** (NWBUILD1_FABLE.md, depth 7.5 self),
**Opus** (NWBUILD1_OPUS.md, 7), **Antigravity** (NWBUILD1_ANTIGRAVITY.md, 8.0, New World facts from memory only), **Arena**
(NWBUILD1_ARENA.md, 7.5, 1,512 lines). All four read whole. Nothing here is built or measured; scores are depth only (no fun
score before play, S596). Picture: docs/nwcompare1/compare.png.

## 1. New World facts - where the seats disagree, and who is right

| Point | What the seats say | Checked (web, 9 Dec) | Verdict |
|---|---|---|---|
| Sword / hatchet scaling | Fable, Arena: Strength first, Dexterity second. Opus: "sword / hatchet / spear take Strength as the second" | Fextralife "Strength": sword 1.17 a Strength point, 0.85 a Dexterity point; hatchet 1.15 / 0.86 | **Fable and Arena right; Opus wrong on sword and hatchet** |
| Spear | all: Dexterity first, Strength second | Fextralife: Dexterity 1.29, Strength 0.92 (Icy Veins says Strength first) | guides disagree; the wiki's numbers back the seats |
| Mastery points | Fable, Arena: 19 a weapon. Opus: "one a level, cap 20" | several guides: 19 in all, level 1 gives none; 19 nodes a tree, 38 a weapon | **19** (Opus's numbers give the same) |
| Ultimate needs 10 in its tree | Arena only | no source found that states it | unconfirmed - nothing of ours depends on it |
| Secondary rate | Fable: 2/3 to 3/4 of the primary. Arena, Antigravity: 90% / 65% | 0.85 / 1.17 = 0.73 | agree in shape |
| Light-load damage | Fable: +15 or +20%. Arena: +20% at launch, about 15% later | patch history | both right, by patch |
| Attribute pool | Fable: 190 or 220. Arena: 190 at launch, 220 later, about 510 after Season 10 (Oct 2025) | patch history | by patch; only the SHAPE is used |
| Antigravity | every fact marked [memory] | matches the others where checked | usable, unsourced |

## 2. The backbone - all four agree

| Piece | The shared answer |
|---|---|
| Attributes | **Five**, replacing today's eight 1-5 stats. Three seats use a 1-10 bar that maps back to the engine's 1-5 (half of it), so today's rules keep working |
| Toughness stat | one body stat (Conditioning / Heart / Chin) **scales no art** - the New World Constitution rule |
| Arts = weapons | each art reads a **primary and a secondary** attribute at about **2 : 1** |
| Thresholds | a rule unlocks at set points on each bar - a **rule, never a small %**, and **never the crit** (LOCK1A) |
| Trees | **two trees an art**; you can never own both ends (capstones) |
| Abilities | **signature moves outside the deck**, always at hand, a **cooldown in your own turns**, pay breath and strip points like a card, **one a turn**, **both men see each other's countdown** |
| Second art | **one** second art, capped and taxed (ARTS_SCOPE: the free hand swap broke identity) |
| No hand swap | no point, node or ability draws, discards or swaps cards |
| Opponents | built by the **same rules at the same budget** for their depth on the map |
| Map | Local -> ... -> Overseas champion, branching; stops **Bout, Tough, Gym, Coach, Sparring, Rest, Champion** |
| Respec | free early, cash later; signatures and deck re-picked free before a bout |
| Proof | a **grid search over builds** on the bot instrument is a release gate (no build above about 58% v the field) |
| Cut first | the armour-weight twin (all four put it first on the cut list) |

## 3. The forks

Our gates: best fixed plan <= 60% (grid search), Read premium >= 8, every fighter 45-55%.

| # | Fork | Options and who chose | Balance cost | Claude decides / asks |
|---|---|---|---|---|
| F1 | **Build kept across runs, or fresh each run?** | Fresh (roguelite, small unlocks carry): **Opus**, **Fable** (20 -> 34 points inside one run). Kept (a career fighter, run deck resets): **Arena**, **Antigravity** (run budget + career cap 85) | Kept = the balance target moves every run; needs "normalised" budget bands for every gate. Fresh = one known arc to balance, like Slay the Spire | **ASK HIM** (taste and scope). Recommend **fresh each run**, unlocks carry (arts opened, belts as start options) - the Gauntlet is a deckbuilder run |
| F2 | **Can points buy Reads?** | Yes: **Fable** (Ring IQ 4 = 2 Reads), **Arena** (Craft 6 = 2 Reads, Craft 10 = +1 a round), **Antigravity** (Ring IQ 10 = 2 Reads, 50 = reveal his target). No: **Opus** ("the build would replace the player's head") | Reads ARE the thinking lever. Bought Reads push the Read premium either way: too high (unread play dead) or too low (Reads free) | **Claude: no free Reads from points.** The head stat pays in what a Read shows and answer strength, never in more Reads. Measured as one probe arm (with / without) |
| F3 | **Armour weight twin** | Weigh-in each bout - hard cut / natural / big (**Opus**). Deck size = load (**Fable**). Three camp sliders (**Antigravity**). Fight Load = abilities + corner card + deck bulk (**Arena**) | All four list it first to cut; Arena's deck-bulk term punishes taking cards (players press SKIP) | **ASK HIM** (taste). Recommend Opus's **weigh-in**: one real MMA pick, no counting, probed; cut if flat |
| F4 | **Attribute names** | Fable POWER / SPEED / GRIP / RING IQ / HEART. Opus POWER / SPEED / CRAFT / ENGINE / CHIN. Antigravity Force / Timing / Technique / Ring IQ / Conditioning. Arena Power / Speed / Craft / Grappling / Conditioning | none - names only (Opus has no "mind" stat and two body stats) | **ASK HIM** (taste). Recommend **Power, Speed, Grappling, Ring IQ, Cardio** |
| F5 | Bar scale | 1-10 (Fable, Opus, Arena 2-10) v 5-50 with % damage (Antigravity) | Antigravity's % numbers (12 head damage, 66% hit) do not fit our engine (head bar is 12) | **Claude: 1-10**, whole numbers on cards |
| F6 | How many thresholds | 3 (Fable 4/7/10, Opus 5/8/10), 4 (Arena 4/6/8/10), 5 (Antigravity) | each one is a rule to learn and a lever to balance | **Claude: 3 a bar, 4 / 7 / 10** |
| F7 | How the art scales a card | Fable: an **Art Rating 1-5** (pips) replaces the old stat in the engine lines. Opus: one SCALE number on the card's lead number. Arena: a Step per card class with strict caps. Antigravity: % per point | Fable's plugs into today's formulas = the re-fit can run without a new engine | **Claude: Fable's Art Rating + Arena's caps** (same-kind bonuses replace, never stack) |
| F8 | Tree size | Fable 9 + capstone, 10 points. Opus 10 + ultimate, 12. Antigravity 11, 14. Arena 19, 19 (New World one-for-one; 532 nodes for 14 arts) | bigger = more dead nodes and more balance work | **Claude: Fable's 3 x 3 + capstone, 10 points** |
| F9 | Ability slots | 2 (Opus), 3 (Fable, Antigravity), 2 then 3 at the first belt (Arena). Bell resets: Fable -1, Antigravity -1 extra, Arena none. Antigravity: jabs delay his cooldowns | the jab-push idea was already measured bad (COOLDOWN1: 55.8-59.8% for the out-fighter) | **Claude: 2, third at the first belt; no bell tick; no jab push** |
| F10 | Second art price | Fable: rows 1-2, 4 points. Opus: 6 cards. Antigravity: 6 cards, +1 breath to mastery 3. Arena: 3 cards, +1 breath to first belt, defence first | ARTS_SCOPE already decided it | **Claude: ARTS_SCOPE's rule** (3 cards, +1 breath until the first belt, defence first) |
| F11 | Map size | Fable 4 places, ~14 stops, 10-11 bouts. Opus 3 acts, 12-14 stops, 8-10 bouts. Antigravity 4 regions, 12 stops. Arena 4 venues, 12 stops, **exactly 8 bouts** | 8 bouts keeps today's measured purse, pity and offer numbers | **Claude: 12 stops, 8 bouts** (Arena), each venue a pick between two rule nights (Fable) |

## 4. The best single idea from each seat

| Seat | Idea the others lack | Why it matters |
|---|---|---|
| **Fable** | **GRADING stop**: a belt test bout under the art's OWN rules (a boxing bout, a grappling match); the belt opens the next tree row | Makes "Yes, real belts" (Q-406) a place on the map, not a number |
| **Opus** | **The art's fixed +4 / +2**: the main art's points can never be respecced, so a BJJ man stays a BJJ man; plus the **level-gap gate** (+3 levels = 60-70%, +6 <= 80%) | Identity that survives any build; a number that says how much a level may matter |
| **Antigravity** | **Wear with a floor**: damage carries between bouts but you never start below 75% | Rest stops matter without a death spiral |
| **Arena** | **The global caps**: one bonus of each kind per card (same kind replaces), head damage +1 max, -1 breath max, no crit, at most +1 Momentum a round from all triggers; plus the **SIG notch** on his ? back when a signature is in the strip | Stops ten small bonuses becoming an engine; the notch feeds the Read instead of replacing it |

## 5. The combined design (one page) - every number [proposal]

- **Attributes**: Power, Speed, Grappling, Ring IQ, Cardio (names pending F4). Bars 1-10, all start at 2. The main art adds a fixed
  **+3 primary / +1 secondary** that never respecs (Opus). **8 points** to place at the start (22 in all). **+1 a bout won, +1 a
  belt** -> about **32-34 at a run's end**. Cap 10 a bar. Engine stat = half the bar, rounded up (Fable), so today's rules read it.
- **Thresholds at 4 / 7 / 10**, each a rule you can see happen (Fable's table is the draft). Never the crit, never a free Read.
  Cardio scales no art.
- **Art Rating 1-5** (pips on every card of that art) = (2 x primary + secondary) / 6, rounded down. It replaces accuracy /
  wrestling / grappling in today's engine lines (Fable). Arena's caps on top: same-kind replaces; head damage +1 max; -1 breath,
  floor 1; no crit; +1 Momentum a round from all build triggers together.
- **Trees**: two an art, 3 rows x 3 nodes + one capstone each; **10 points an art per run**; capstone needs 6 in its tree, so one
  capstone an art. Rows open at belts won at Grading stops. Node kinds: a new card, a family stamp, a rule, a signature.
- **Signatures**: outside the deck, **2 slots** (third at the first belt), one a turn, cooldown 2-5 of your own turns, no bell
  tick, no jab push; both men's countdowns shown; a SIG notch on the ? back (Arena).
- **Second art**: ARTS_SCOPE - 3 cards, +1 breath until its first belt, defence first; rows 1-2 of its tree only.
- **Weigh-in** (if he keeps it): hard cut / natural / big, picked before each bout (Opus).
- **Map**: 4 venues (Local hall, Regional show, National tournament, Overseas card), **12 stops, 8 bouts**; each venue offers two
  rule nights to choose from (Fable). Stops: Bout, Tough, Gym, Coach (cut, buy, respec, scout), Sparring, Rest, **Grading**,
  Champion. Wear carries, floor 75% (Antigravity). Opponents at the same budget for the stop.
- **Respec**: free in the Local venue; then at a Coach stop for run cash, the price doubling each time ($200 / $400 / $800).
- **Fresh each run** (pending F1): what carries is unlocks - arts opened, belts shown as start options.

## 6. Risks all four name, and the greybox order

| Risk (all four) | Guard in the combined design |
|---|---|
| Numbers bury the player | final numbers on cards, pips not formulas, one new thing per venue |
| Signatures become the fixed plan (always at hand) | cooldowns, one a turn, "fire when ready" scripts in the fixed-plan grid |
| One must-have or dump attribute (Heart / Engine / Craft / Conditioning were each named) | every attribute's +1 worth within a factor 2 of the others (Opus B4) |
| Mixed arts break identity (DEADTURN2) | ARTS_SCOPE second-art rule; a pure build must sit in the top 10 |
| Win -> points -> win snowball | opponents scale with the stop; caps per bar |
| Bot search cost (Fable, Antigravity, Arena) | at most 2 slots early; bot planning time <= 1.5x today |

**What to measure first, in order (bot instrument):**
1. **Re-fit**: write today's four fighters as builds; all 10 gates within 1.5 points of TEST 1.8. If it fails, keep Grappling
   split in two before touching the gates (Fable).
2. **Attributes + Art Rating only** (no trees): build grid search - no build above 58% v the field, every attribute is the top one
   in some winning builds, a pure and a mixed build both in the top 10; Reads-from-points arm on / off (F2).
3. **Threshold audit**: each threshold alone moves its owner 2-5 points, none above 6.
4. **Boxing trees + 2 signatures** (Arena's A0 / A2 arms): fixed plan incl. "fire when ready" <= 60%, Read premium >= 8.
5. **Level gap**: +3 levels 60-70%, +6 <= 80% (Opus B3).
6. **Weigh-in** on / off, if he keeps it.
7. **Map**: seeded maps x three route styles (greedy, steady, rest): the route moves wins 3-8 points, no stop kind taken > 70%.

## Board questions (3, taste only)
F1 build kept or fresh, F3 weigh-in, F4 attribute names - asked with docs/nwcompare1/compare.png attached.
Everything else above is decided by Claude, with the reason in the fork table.

## 6. A fifth design: Gemini 4 Neon (added S609, after the compare)
ops/research/NWBUILD1_GEMINI4NEON.md - written in the Antigravity desktop app (Gemini 4 Neon High, its brainstorming action), blind,
from the same brief and the same game facts. 515 lines, depth 8.5 self. It does not change the backbone in section 2 (five
attributes, one toughness stat that scales no art, arts at a 2 : 1 split, two trees an art, signatures outside the deck, one second
art, no hand swap, a branching four-region map). Where it sits on the forks:

| Fork | Gemini 4 Neon | Effect on the picks |
|---|---|---|
| F1 build kept or fresh | both layers: about 60 points inside one Gauntlet run, a career cap of 85 for the world belt | sides with "carry over" (Arena, Antigravity): 3 v 2 |
| F2 points buy Reads | yes: Technique 10 = +1 Read at the start (still max 3) | the decision stays NO (Read premium is the thinking gate) |
| F3 armour-weight twin | Fight Frame Light / Medium / Heavy (+-10% damage, +-12% health), switched free at Rest or Gym | a second vote for a real choice (with Opus's weigh-in) |
| F4 names | Power, Speed, Technique, Engine, Grit | a fourth set; the recommendation stays Power / Speed / Grappling / Ring IQ / Cardio |
| F5 scale | 5-60 with % damage and diminishing returns | does not fit our whole-number engine (as Antigravity's) |
| F6 thresholds | five (10 / 20 / 30 / 40 / 50) | the decision stays three |

Its best ideas the others lack:
- **Gold-rim telegraph**: a signature on his hidden strip still shows only ? STRIKE / ? GRAPPLE, but with a gold border - you know
  a signature is coming and can spend a Read on it. Keeps Reads the equaliser against burst builds. (Arena's SIG notch is the same
  idea; two seats now.)
- **No respec on the versus screen**: respec only at Gym / Coach stops, so a player cannot re-build to hard-counter each opponent he
  is shown.
- **An extreme-dump audit** as a gate: glass cannon, full tank and split builds each held under 55% against the canonical builds.

## 7. HIS PICKS (board, 9 Dec 2026)
- Q-S294-444 "does your fighter keep his build between Gauntlet runs, or start fresh each run?" - **"Carry over (career)"**. One fighter
  grows across runs (Arena, Antigravity, Gemini's career layer); the run deck resets. Needs a fair budget for every gate: opponents
  built by the same rules at the same budget for their depth on the map, and Opus's level-gap gate (+3 levels 60-70%, +6 <= 80%).
- Q-S294-445 "Armour-weight twin: pick a weigh-in before each bout?" - **"No, cut it"**. No weigh-in, no Fight Frame / Fight Load.
- Q-S294-446 "Names for the five attributes?" - **"Power Speed Grappling RingIQ Cardio"**.
The rest stands as decided in section 3 (no free Reads from points; bars 1-10; thresholds 4 / 7 / 10; art rating pips; 3 x 3 trees +
capstone; 2 signature slots, third at the first belt; ARTS_SCOPE second art; 4 venues, 8 bouts). Built only after the fight is locked.
