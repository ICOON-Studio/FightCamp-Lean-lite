# SETUP2 - the mark, round 2: a cheap Reset so the defender has a real answer (S596)

Brief: ops/research/TASK_SETUP2.md. Scratch only: E:\FightCamp\wt_tmp\SETUP2\core (a copy of SETUP1's scratch). The changes on top of
SETUP1 are in ops/research/setup2/setup2_over_setup1.patch. Every job line is in ops/research/setup2/JOBS.txt, and the logs are in
E:\FightCamp\wt_tmp\SETUP2\ (s1_* to s4_* are the screening rounds, f_* is the full battery). No repo rule file was touched.
Critic answers to SETUP1 (SETUP1_CRITIC_A_DOLA / _B_JOHN, SETUP1_BRIEF_*) had **not landed** when this was written, so none is used here.

**Verdict: keep THE MARK OFF. Do not build it yet.** The Reset works now: 0.7-0.9 marks a bout are reset, where SETUP1 cleared
0.1-0.2. The added "read" rule keeps the forced "always set up" line under 55 overall (50.3% on the one-step bot, 4 seeds x 40
bouts a pairing). But the mark now pays only **2.5% of damage** (aim 6-10%). And the counter-puncher's always-set-up line
still reaches 56-58%. **That last miss is mostly not the mark's fault:** the same "always open with a light punch" habit
wins **56% for the counter-puncher with the mark OFF** (4 seeds, n=40). That is a fight4 baseline flaw the mark sits on top of.
Depth by my own honest read: still 6.5 (two real decisions now exist, but each is worth little).

## What round 2 added (all OFF switches in the scratch TUNE)
- **markPen 15 -> 10** (the brief's tune).
- **reset** - the Reset answer, **resetCost 1** stamina, offered only while he carries a mark. It clears his mark before the punches land.
  - reset 1 = Reset is its own answer (he takes the punches).
  - **reset 2 = Reset is a toggle on any answer** (+1 stamina): this is the one click. Shown only when he is marked.
- **tell 1** (the step-4 "mark on HIS side" tune): a man who opened his LAST lead with a light punch too is READ. His light punches set
  no mark this exchange, and his own panel shows a READ chip. It is the setter's pattern, seen by the defender.
- **slipHole** (a fix aimed at SLIP carrying the mechanism). 1 = a slip opens only heavy punches. **2 = a slip opens the LEAD hook
  (the head moved outside, into it) and the uppercut (he dipped)**, not the rear hook, overhand or body hook.
- markNow (0 = no cash in the exchange that set the mark): built but not swept. Only 0.2-0.5 cashes a bout happen in the setting
  exchange, so it would not have moved anything.
- Bots: the bot already prices a live mark (BOT.mark 2). With the Reset in answers() it weighs the toggle like any other answer, so no
  new bot rule was needed. One fix: the leader's model of the defender (habitAnswer) no longer guesses a reset variant
  (it picks the plain answer of the same kind). New control habit `jabber` = always open with a light punch, never forced to cash.
  It runs with the mark OFF too, so we can see what the habit is worth without the mark.
- One-rep trial before every round (6 bouts, the counters moved). Scratch `fight4_check` ok=128 bad=0 with the switches OFF.

## Round 2 screening (one-step bot, 4 seeds 30-33, 30 bouts a pairing a seed; habits n=20 a pairing; A, C, D habits on 2 seeds)
| Arm | Styles out/press/counter | Resets a bout | Payoff share | SLIP share of marks | Setter: all (out/press/counter) | Jabber: all (out/press/counter) |
|---|---|---|---|---|---|---|
| SETUP1 tuned (ref) | 47.8 / 50.3 / 51.8 | 0.1 cleared | 4.8% | ~51% | 55.0 (65 / - / 63 worst seeds) | - |
| A pen10 + Reset as its own answer | 46.8 / 50.0 / 54.0 | **0.0** | 5% | 50% | 54 (60 / 46.5 / 56.5) | - |
| B pen10 + **Reset toggle** | 50.5 / 45.8 / 53.8 | 0.9 | 4.5% | 49.5% | 51 (47.8 / 47.8 / **58.5**) | 52.8 (52.3 / 53 / 53.3) |
| C = B + markCrit 15 | 50.8 / 46.3 / 53.0 | 0.9 | 4.8% | 49.5% | 54 (45 / 52.5 / **64**) | - |
| D = B + markStack 1 | 47.8 / 46.8 / 55.5 | 1.0 | 4.8% | 51.3% | 52.5 (54 / 45.5 / **59**) | - |
| E = B + **tell** | 48.3 / 47.3 / 54.8 | 0.7 | 2.8% | 46.8% | 51 (41.5 / 54 / **58.8**) | 50.8 (45.8 / 52.3 / 54.5) |
| F = E + markCrit 15 | 47.8 / 48.5 / 54.0 | 0.7 | 3.3% | 47% | 47.8 (40.3 / 50 / 52.8) | 53 (45.8 / 52.3 / **60.8**) |
| G = F + markStack 1 | 47.0 / 49.0 / 54.5 | 0.7 | 3.3% | 48.3% | 47.8 (41.3 / 50.3 / 52.3) | 54.3 (46.5 / 53.3 / **63.5**) |
| H = F + slipHole 1 (heavy only) | 44.8 / 50.0 / 55.3 | 0.8 | 1% | 46.8% | 51.3 (46.5 / 52.5 / 55.3) | 48.5 (44 / 46 / 55.5) |
| J = H + markN 3 | 46.5 / 47.5 / **56.5** | 1.3 | 1% | 47.5% | 46.8 (46.3 / 45.3 / 48.5) | 49 (44.8 / 45.3 / **57.3**) |
| K = F + markN 3 | 47.3 / 49.3 / 54.3 | 1.0 | 3.3% | 47.5% | 50.5 (46 / 52 / 54) | 50 (42 / 48.5 / **60.5**) |
| L = B + slipHole 2 | 50.5 / 46.3 / 53.5 | 0.9 | 4.0% | 49.5% | 52.3 (46.5 / 50.3 / **60.8**) | 53.8 (50.5 / **57.8** / 53.5) |
| M = L + tell | 47.8 / 47.8 / 55.0 | 0.7 | 2.3% | 46.8% | 54 (47 / **59.5** / 55) | 49.3 (47.3 / 49.8 / 51.8) |
| **N = M + markCrit 15 (picked)** | 47.5 / 47.8 / 54.8 | 0.7 | 2.5% | 46.8% | 50.3 (44.5 / 53.5 / 53.3) | 50.8 (45.8 / 48.3 / **59**) |
| **Mark OFF, jabber control** | (49.3 / 46.5 / 54.5) | - | - | - | - | 51 (49.8 / 51 / 52.8); **n=40: 51.5 (46.8 / 52 / 56)** |

Read: a single fighter at n=20 on 4 seeds is +-4 points, so a 55-60 cell can be noise. Across the arms the out-fighter and pressure
fighter stay under 55 in most; the counter-puncher does not. **The Reset as its own answer is dead (0.0):** taking a 3-punch
combination with no defence never pays for clearing a +10 crit. The toggle is used. markStack and markN 3 change nothing useful. A
narrow slip hole kills the payoff (1%). **The tell is the only lever that pulled the setter line down, and it costs about half the payoff.**

## The pick (N) - full battery (4 seeds, both bots; habits n=40 on 4 seeds for the two set-up lines)
TUNE: `setup 1, markCrit 15, markPen 10, markSlipHead 1, slipHole 2, tell 1, reset 2, resetCost 1` (markN 2, markStack 0, markW 1).

| | OFF, one-step (SETUP1) | N, one-step | OFF, two-step (SETUP1) | N, two-step |
|---|---|---|---|---|
| styles out / pressure / counter (bar 45-55) | 49.3 / 46.5 / 54.5 | 47.5 / 47.8 / 54.8 | 45.8 / 50.8 / 53.8 | 51.8 / 47.3 / 50.8 |
| pairings out v press / out v counter / press v counter | 53.0 / 45.3 / 45.5 | 52.8 / **42.8** / 48.0 | 47.8 / 43.3 / 49.0 | **56.8** / 47.3 / 51.3 |
| worst fixed line (bar under 10) | random 8.0 | combo 9.3, random 8.0 | - | - |
| marks a bout: set / read (not set) / cashed / landed | - | 3.6 / 2.1 / 0.8 / 0.5 | - | 3.8 / 1.8 / 0.9 / 0.6 |
| **resets a bout** (toggle) + other clears | - | **0.7** + 0.1 | - | **0.7** + 0.1 |
| expired | - | 1.1 | - | 1.1 |
| **payoff share of all damage** | - | **2.5%** | - | **3.0%** |
| **SLIP share of marks** | - | **46.8%** | - | **46%** |
| ending early | 33.8% | 35.3% | 36.8% | 38.0% |
| exchanges a bout | 27.2 | 27.2 | 27.2 | 27.0 |

The out v counter pairing at 42.8 and the out v press pairing at 56.8 rest on 120 bouts each (+-4.5). In SETUP1's OFF run, out v
counter was already 45.3 / 43.3.

**Always set up, per fighter (one-step bot, n=40 a pairing, 4 seeds = 240 bouts a fighter):**
| Line | All | Out-fighter | Pressure | Counter-puncher | Seeds 30 / 31 / 32 / 33 (all) |
|---|---|---|---|---|---|
| setter (opens light, forced cash when he can) | **54.0** | 51.5 | 52.3 | **58.5** | 57 / 56 / 55 / 48 |
| jabber (opens light, the bot cashes when it likes) | 50.3 | 45.5 | 49.5 | **55.8** | 45 / 54 / 55 / 47 |
| jabber, **mark OFF** (control) | 51.5 | 46.8 | 52.0 | **56.0** | 49 / 52 / 54 / 51 |

Other habits under N (n=20, seeds 30-31): never be marked 34 (a trap, as in SETUP1); block where the first punch goes 29 (OFF 23-24);
body first 45.5; feinter 40.5. None is over 58.

**Thinking premium (fight4_think, 4 seeds, 60 bouts each):** deep v one-step 41.0 ON v 37.0 OFF; deep v two-step 44.5 ON v 35.3 OFF;
two-step v one-step **52.8 ON v 56.3 OFF** (SETUP1 ON 56.0). The two-step bot's edge over the one-step bot shrank by 3.5 points,
about one standard error. That is a soft fail, to re-check.

## Verdict per bar
| Bar | Result |
|---|---|
| every style 45-55, both bots | PASS (47.5-54.8 and 47.3-51.8) |
| fixed lines under 10 | PASS (combo 9.3) |
| always-set-up under 55 for EVERY fighter | **FAIL for the counter-puncher: 58.5 (setter) / 55.8 (jabber).** Overall PASS: 54.0 / 50.3. The same habit with the mark OFF already gives the counter-puncher 56.0, so the mark adds about +2.5 at most. |
| resets a bout 0.5+ | **PASS: 0.7 a bout** (0.8 with step back and clinch), up from 0.1-0.2 |
| payoff 6-10% of damage | **FAIL: 2.5% / 3.0%** (SETUP1: 4.8%) |
| SLIP share of marks under 40% | **FAIL: 46-47%.** It is the defender's own choice (slip is 31% of all answers to the jab). No rule on the mark moves it; only the slip itself would. |
| no single setup->payoff line over 35% of setups | PASS: slip -> lead hook is 40-50% of CASHES but about 10% of setups |
| exchanges (no stall) | PASS (27.2) |
| thinking premium not lower than OFF | 2 of 3 PASS; two-step v one-step 52.8 v 56.3 (soft fail) |

## Depth (my own read; balance + depth only, no fun score)
Balance 7, depth **6.5** (unchanged). Round 2 gives each side a real decision: the defender pays 1 stamina to reset, and the
setter must vary his opener or be read. Both are used by the bots (0.7 resets, 2.1 reads a bout). But a mark is now cashed 0.8 times a
bout and the payoff is 2.5% of damage, so the decisions rarely swing a bout. **What would lift it to 7+:** the payoff needs to roughly
double without a fixed line gaining. That is blocked by the baseline flaw, not by the mark: in fight4 today the counter-puncher
wins 56% by always opening with a light punch, mark OFF. Fix that first (it is fight4 balance, outside this task's files). Then
rerun N with markCrit 20 and markPen 15. The numbers say the tell lets the mark carry more payoff without the setter line
running away: F/N at crit 15 held the setter at 47.8-50.3 overall, where SETUP1 at crit 10 and no tell was 55.0.
The mark is still worth more in the owner's hands than in the bots': it puts the read of a habit on the screen.

## Build spec for the .exe (starts only on the owner's word; two homes: JS + GDScript, re-dump, match tests)
- **Rules, JS** (proto/twohands/core/fight4_rules.mjs): port the scratch diff, SETUP1 patch + setup2_over_setup1.patch. That is the
  TUNE keys `setup markW markN markCrit markPen markStack markSlipHead tell slipHole reset resetCost markNow` (all default OFF/as
  SETUP1); `HOLE`, `HOLEDEF`, `markOn`, `cashes`, `markKind`; `mark` on the fighter. Also the odds part "he was set up" and markPen
  on the covering answer; set / cash / read / expire / bell / step back / clinch clears; `lightPrev/lightNow` in setLead; and the reset
  variants in answers() plus the clear in setAnswer (`same()` compares `reset`).
- **Rules, GDScript** (scripts/rules/fight4/): F4Data.gd (TUNE keys, HOLE tables), F4Core.gd (answers() at ~line 397 + setAnswer reset;
  fighter dict `mark`), F4Rules.gd (odds part, set/cash/read/expire), F4Bot.gd (BOT.mark value term; habitAnswer skips reset
  variants). Re-dump the JS fixtures; fight4_rules_match_test.gd and fight4_bot_match_test.gd must stay 0-diff.
- **Screen** (scripts/ui/fight4/):
  - Fight4Hud.gd: the MARK CHIP on the marked man's panel (zone icon + HIGH / LOW / SLIP / ROLL + exchanges left), and the READ chip on
    the setter's own panel when his next light opener would be read.
  - Fight4Hand.gd: the GOLD EDGE and "+15" on the setter's cards that cash the mark.
  - Fight4Answer.gd: the **Reset toggle** (the one added click), shown only while HE carries a mark. When on, every answer shows +1
    stamina, and "-10" sits on the answer that covers the hole.
  - Fight4Fx.gd: three effects, no sentences (S593): mark set, cash, reset.
  - Hover lines: our own styled hover panel, numbers first (S596). Chip: "Hole: hooks +15 crit, your Roll -10. Reset: 1 stamina." Gold
    edge: "He was set up: +15 crit." READ: "You opened light last time: this jab sets no mark."
  - A decision is never sentence text in the ring (S562).
- **Tests**:
  - fight4_check.mjs: new cases for set by each answer, cash, no cash by a light punch, reset clears + costs 1, read blocks, expire after
    markN, bell clears, toggle absent when unmarked.
  - fight4_rules_edge_test.gd: the same cases in GDScript.
  - fight4_screen_test.gd: chip / gold edge / toggle shown only when live, and nothing cut at 1080.
  - Golden path: one booked bout walks a set -> reset and a set -> cash.
- Feedback loops: mark -> payoff -> never a new mark (cashing punches are medium/heavy, which never set) - capped. Reset -> stamina ->
  fewer answers later - capped at 1 stamina. Tell -> the setter varies -> fewer marks - self-limiting.

## GRAPPLEMAP2 hook (one paragraph)
On the grapple map the mark is a pair of edges out of the SAME node. Tag every answering edge with the side it commits (**high / low /
inside / posture**) and every attacking edge with the side it attacks. A light edge that is answered marks the committed side, and for
markN exchanges the node's edges into the OTHER side get +markCrit and the covering answer gets -markPen. The Reset is the
node's own escape edge (frame, stand up, break the grip), priced resetCost 1. The tell reads a man who opens the same light edge twice in a
row. GRAPPLEMAP2 should count, for each man and each node, the attacking edges on two different sides. A node with only one side has no
pair and no setup, which is the dead node its bar already forbids.

## Regression
The repo's `node proto/twohands/core/fight4_check.mjs`: FIGHT4_CHECK ok=131 bad=0. The repo's proto/ files show other workers'
uncommitted edits (GUARD2 / PLANWATCH4); this task touched none of them. Scratch fight4_check with the switches OFF: ok=128 bad=0.

SETUP2 DONE
