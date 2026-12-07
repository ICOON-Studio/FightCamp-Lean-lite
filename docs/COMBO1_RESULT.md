# COMBO1 result: three strip-only combo rules from the Lonestar read (count trigger, strip link, feint broadcaster) measured on v14 (S606)

Worker: COMBO1 console worker, branch `combo1` (worktree E:/FightCamp/wt/combo1), 7 Dec 2026. Engine: v14 (rules_v14.json + content_v14.json,
loadV14), MMACORE4 / READCARD1's four fighters, bots, seeds (seed name ALL3_SPEC) and instrument, plus flag-gated hooks in
`proto/mmaduel/engine/v12/` (off by default) and the new `proto/mmaduel/engine/v15c/`. **v14 did not move by one log line:**
`v14/run14.mjs trial --final` (the three READCARD1 trial pairs, 682 lines) matches `docs/readcard1/trial_FINAL14.txt`, the v12 trial
matches `docs/mmacore3/trial_v12.txt` (1,955 lines), and my V14 control re-measured READCARD1's screening rows exactly (Read premium 10.1,
oracle 68.9, thinking v GREEDY 76.6, 9/10 gates).

RESULT: check_combo.mjs -> COMBO1 CHECK: 24/24
RESULT: kept -> none (closest: LINK - 9/10 gates, every balance bar, thinking v GREEDY 78.5, but it changes 3.4% of plans, bar 20), gates 9/10, thinking v GREEDY 76.5 (v14 76.5)

## The verdict for the owner

**None of the three is kept. They work, they balance (one of them), but they do not change how a thinking player plays Puncher's Chance.**

All three rules were built and behave as written (the trial logs below). The one that comes closest is the **link**: "a body shot then a
head shot: the head shot +1". With it on, every balance bar still passes (9 of 10 release gates, the same as today), the thinking player
beats the greedy one 78.5 to 21.5 (today 76.5), and links fire in 57 fights in 100. But the thinking player picks a different strip in
only **3 turns in 100** (the bar was 20). The links pay for sequences players already make; they do not make new ones.

The reason is the hand, not the rule. With 3 points a turn and a hand of 5-7 cards, a linked pair is in your hand and playable in only
14-26% of turns (Boxer and BJJ 26%, Wrestler 14%). When it is, the thinking player already played it 16-55% of the time with the rule off.
The rule moves that up 7-24 points. Doubling every link (+2), adding four family-wide links, or links that start from the basic Step In
(always in hand) made the links fire more (up to 82 fights in 100). They still changed at most 6% of strips, and every bigger version
tipped the fight to the strikers (53-56, bar 53).

- **Count** ("every 3rd landed strike in a round: +2 on the next strike") is a passive bonus. It fires in 37 fights in 100, almost all for
  the Boxer and Kickboxer (Wrestler 2%, BJJ 1%). It changes 2% of strips, tips strikers to 54, and the thinking player gains nothing
  over the greedy one (75.6 v 76.6). Dropped.
- **Broadcast** ("the feint, once a round, makes the strikes beside it pay even if blocked") only exists for the Boxer and Kickboxer.
  The Wrestler and BJJ decks hold no feint card, so it can never fire for them. It fires in 21 fights in 100, changes 2% of strips, and tips
  strikers to 53-55. Dropped.
- **Best pair** (link + broadcast): thinking v GREEDY 79.0, but strikers 55.3 and 7 of 10 gates. **All three:** strikers 58, early
  finishes 61%, 6 of 10 gates. Stacking only adds damage for the strikers.

**What would make combos change plans** (my read of the probe, for the next design step, not built): the pairs must be in hand far more
often (more cards a turn, or a combo-maker card that fetches the follow-up), and the payoff must be larger than "+1". It must not land
only on the strikers. The Lonestar lesson holds (effects that fire on events), but our 3-point strip has too few slots for the wiring to
matter. The links are ready as data (`links_tested` in rules_v15c.json, off). If you want them anyway as flavour, they pass every balance bar.
They would show as an arrow between two slots on the page. One key turns them on: `links`.

### An example turn in our fight per rule (from the one-bout trials, `docs/combo1/trial_*.txt`)

- **Count:** the Boxer's teep to the body is his 3rd landed strike of round 1 (after a jab and a hook): **COUNT 3**, the count is charged.
  Two slots later his cross lands with +2: 6 to the head, knockdown.
- **Link:** the Boxer's hook to the body lands (5, a crit), and the cross to the head right after it gets **Body then head** +1: 5 to the
  head, knockdown. Next turn: jab (covered), body jab lands, jab to the head +1.
- **Broadcast:** round 2, the Kickboxer plays Step Back, Shoulder Feint, Teep to the body. The Wrestler Reads the teep and Steps Out
  (a sure block that hits back 3). The feint beside it still makes the teep pay: 1 to the body.

## Per rule (screening: pairs 16 x n=150, Read rows 3 x 16 x n=50, 22 plans x 4 decks x n=100, plan-change twins 16 x n=50)

The bar: release gates >= 9/10; Read premium >= 8; oracle >= 65; best fixed plan <= 60 (the grid includes the LINK plan "always the linked
pair", the COUNT plan "the most strikes, jabs first" and the BCAST plan "strike, feint, strike"); each fighter 45-55; strikers v grapplers 47-53;
finishes 45-60; draws <= 2; NEW: used (the thinking bot fires the rule in 30%+ of bouts), plans changed (20%+ of its strips differ from the
strip the same bot commits with the rule off, same state, same random draws), thinking v GREEDY above v14's.

| arm | release gates (>= 9) | Read premium (>= 8) | oracle (>= 65) | best fixed plan (<= 60) | each fighter 45-55 | strikers v grapplers 47-53 | finishes 45-60 | draws <= 2 | thinking v GREEDY (> V14) | COUNT used | LINK used | BCAST used | plans changed (>= 20) | damage R1 / R2 / R3 |
|---|---:|---:|---:|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| V14 (control) | ok 9/10 | ok 10.1 | ok 68.9 | ok 40.0 | ok 50.7 / 50.6 / 52.5 / 46.2 | ok 51.3 | ok 56.3 | ok 0.2 | 76.6 | - | - | - | - | 9.8 / 5.7 / 4.2 |
| COUNT | X 8/10 | ok 13.5 | ok 68.3 | ok 47.0 | X 52.3 / 51.6 / 51.4 / 44.6 | X 54.0 | ok 58.1 | ok 0.2 | X 75.6 | ok 36.7 | - | - | X 2.2 | 10.2 / 5.7 / 4.3 |
| LINK | X 8/10 | ok 9.6 | ok 68.2 | ok 38.0 | ok 52.8 / 50.4 / 50.9 / 45.9 | X 53.2 | ok 58.0 | ok 0.1 | ok 78.5 | - | ok 58.1 | - | X 3.2 | 10.1 / 5.8 / 4.3 |
| BCAST | X 8/10 | ok 10.0 | ok 68.3 | ok 42.0 | ok 51.7 / 51.3 / 51.5 / 45.4 | X 53.1 | ok 57.0 | ok 0.2 | ok 77.2 | - | - | X 20.9 | X 1.8 | 9.9 / 5.7 / 4.3 |
| LINK+BCAST (best pair) | X 7/10 | ok 8.8 | ok 67.6 | ok 37.0 | X 53.7 / 51.6 / 50.2 / 44.4 | X 55.3 | ok 59.0 | ok 0.2 | ok 79.0 | - | ok 59.0 | X 19.7 | X 4.6 | 10.2 / 5.8 / 4.3 |
| COUNT+LINK+BCAST | X 6/10 | ok 10.9 | ok 65.6 | ok 44.0 | X 56.0 / 52.0 / 49.2 / 42.8 | X 58.0 | X 61.0 | ok 0.1 | ok 78.2 | ok 39.2 | ok 58.3 | X 20.3 | X 6.9 | 10.6 / 5.8 / 4.3 |
| LINK2 (every link doubled) | X 7/10 | ok 8.2 | ok 66.8 | ok 38.0 | ok 54.2 / 49.3 / 49.6 / 46.9 | X 53.5 | X 60.6 | ok 0.1 | ok 78.0 | - | ok 63.0 | - | X 4.7 | 10.3 / 5.8 / 4.5 |
| LINKZ (+4 family links) | X 8/10 | ok 8.9 | ok 68.2 | ok 36.0 | X 52.8 / 53.5 / 50.0 / 43.8 | X 56.3 | ok 58.6 | ok 0.1 | ok 77.5 | - | ok 66.8 | - | X 4.3 | 10.2 / 5.7 / 4.3 |
| LINKB (+2 links from basic Step In / Close Distance) | X 8/10 | ok 11.8 | ok 66.9 | ok 43.0 | ok 53.8 / 49.3 / 50.8 / 46.0 | X 53.2 | ok 59.2 | ok 0.1 | ok 77.4 | - | ok 81.6 | - | X 5.9 | 10.1 / 5.8 / 4.3 |
| BCAST2 (pays 2) | ok 9/10 | ok 8.8 | ok 66.8 | ok 41.0 | X 52.6 / 52.8 / 49.8 / 44.8 | X 55.4 | ok 57.9 | ok 0.2 | ok 77.4 | - | - | X 24.3 | X 2.8 | 10.1 / 5.8 / 4.4 |

(Fixed plan = the best plan's score with its best deck. Every plan, every gate and the combo events per bout are in `docs/combo1/screening.md`.)
The failing release gate in every arm, v14 included, is "first activator's share of decisive fights <= 53" (v14 53.8). The second failing
gate in each of the single rules is strikers v grapplers.

**The combo plans never come near the bar.** The best "always the linked pair" plan scores 31-37 (LINK, LINK2), "jab-jab-jab for the count"
30, "strike, feint, strike" 19-21. The best fixed plan in every arm is still the body-punching Boxer, 36-47.

**Feedback loops (the brief's caps), measured.**
- Count: damage by round (both fighters, LOOKAHEAD v LOOKAHEAD) 10.2 / 5.7 / 4.3 v v14's 9.8 / 5.7 / 4.2. The bonus adds 0.4 in round 1 and
  nothing after. The loop (bonus -> rattled -> more counts) does not run away: once an activation, reset at the bell (checked over 24 bouts).
- Link: no pair became the one plan (the LINK plan 26-37 at best). Links fire only when both land (checked).
- Broadcast: Read premium per arm 10.0 (BCAST), 8.8 (BCAST2, LINK+BCAST), never under 8. Once a round (checked).

## The best candidate at full size: LINK v v14

LINK got the full instrument: pairs 16 x n=500 (8,000), seven Read / skill rows 16 x n=50 (5,600), the whole fixed grid (v12's 85 +
the farm plans + the 9 combo plans = 96 plans) x 4 decks x n=100 (38,400), the 23 picked plans re-run on fresh seeds n=400 a deck (32,000),
and the plan-change twins 16 x n=100 (1,600). v14 = READCARD1's FINAL14 (`docs/readcard1/tables.md`), the same seeds and scale.

| bar | v14 (FINAL14) | LINK (full) |
|---|---|---|
| release gates (>= 9/10) | 9/10 | 9/10 |
| Read premium (>= 8) | 10.1 | 9.6 |
| oracle v never-Read (>= 65) | 68.9 | 68.2 |
| best fixed plan (<= 60) | 39.1 Boxer BODY/FIRST/rec4/READ | 36.6 Boxer BODY/FIRST/rec4/READ |
| each fighter 45-55 | 50.1 / 51.8 / 52.0 / 46.0 | 51.8 / 50.8 / 51.3 / 46.0 |
| strikers v grapplers 47-53 | 52.0 | 52.7 |
| finishes 45-60 | 57.2 | 58.4 |
| draws <= 2 | 0.2 | 0.2 |
| thinking v GREEDY (> v14) | 76.6 | **78.5** |
| used (>= 30% of bouts) | - | 56.9 (Boxer 43, Kickboxer 7, Wrestler 24, BJJ 59) |
| plans changed (>= 20%) | - | **X 3.4** |
| first-activator decisive share (<= 53, the failing gate) | 53.8 | 53.8 |

LINK passes every bar except "changes plans". Not kept: the brief's own words, "measure whether players now plan sequences instead of
single cards". They do not. Full tables, every grid plan and every gate: `docs/combo1/tables.md`.

### Why so few plans change (`docs/combo1/probe.md`, 16 pairings x n=10, twin on the same state)

| rule | fighter | a combo strip was legal this turn | played one, rule on | played one, rule off | strips changed |
|---|---|---:|---:|---:|---:|
| LINK | Boxer | 26.3% | 60.4% | 36.1% | 8.1% |
| LINK | Kickboxer | 15.6% | 22.5% | 15.7% | 1.2% |
| LINK | Wrestler | 13.9% | 53.4% | 45.7% | 1.2% |
| LINK | BJJ | 26.4% | 66.7% | 54.8% | 4.6% |
| BCAST | Boxer / Kickboxer | 36.0% / 19.5% | 31.8% / 29.0% | 18.0% / 11.5% | 5.2% / 3.7% |
| BCAST | Wrestler / BJJ | 0% (no feint card) | - | - | 0% |
| LINKB | Boxer | 59.3% | 53.1% | 36.5% | 15.8% |
| COUNT | all | (no strip shape) | | | 5.3 / 5.0 / 1.3 / 0.4% |

Nearly every turn has 3+ legal strips (98-99%), so the choice exists. The combo is simply rarely in hand, and when it is, the thinking
player mostly played it already.

## The links table (`v15c/links15c.json`, 11 card links across the four decks; data, a page draws each as an arrow between two slots)

| id | name | card a (lands first) | card b (the very next slot) | b gets | decks |
|---|---|---|---|---|---|
| BODY_HEAD | Body then head | body_jab / cross / hook (body) | jab / cross / hook (head) | +1 damage | Boxer, Kickboxer |
| HEAD_BODY | Head then body | jab (head) | cross / hook / body_jab (body) | +1 damage | Boxer, Kickboxer |
| ONE_TWO | One-two | jab (head) | cross (head) | +1 to hit | Boxer, Kickboxer, Wrestler |
| CUT_HOOK | Cut the cage, hook | cage_cut | hook | +1 to hit | Boxer |
| TEEP_LOW | Teep then low kick | teep | low_kick | cannot be fully blocked (PARTIAL at best) | Boxer, Kickboxer |
| LOW_HIGH | Low kick then high kick | low_kick | roundhouse (head) | +1 damage | Kickboxer |
| PUNCH_SHOT | Punch to the shot | jab / cross | single_leg / double_leg | +2 control | Wrestler, Kickboxer, Boxer |
| CLINCH_THROW | Clinch to the throw | clinch_entry | bodylock_throw / single_leg | +2 control | Wrestler, BJJ |
| PASS_POUND | Pass then pound | guard_pass / half_guard_pass / side_control_advance | ground_pound / ground_strike_basic | +1 damage | Wrestler, BJJ |
| GUARD_SUB | Close the guard, attack | pull_guard / close_guard | armbar / triangle_choke / scissor_sweep | +2 control | BJJ |
| SWEEP_STRIKE | Sweep then strike | scissor_sweep / take_the_back | ground_strike_basic / rear_naked_choke | +1 damage, +2 control | BJJ |

A link fires only when card a LANDED (a strike that does damage, a control card that succeeds, a set-up card that resolves) in the slot
right before card b. Tested and not kept: `family_links` (low then high, high then low, advance then submit, strike then pass) and
`basic_links` (step in then strike +1 hit; close then shoot / clinch / pull guard +2 control), in the same file.

## The rules as data (`v15c/rules_v15c.json` + `loadV15c` in `v15c/content15c.mjs`)

rules_v15c.json = every key of rules_v14.json (same content file and deck set) + the five combo keys, each described in `keys`. Kept: none,
so all are off and v15c plays exactly as v14. Written by `node v15c/write_rules15c.mjs NONE` (or `LINK`, `COUNT+LINK`, ... to write an arm on).

| key | value (kept) | tested | what it does |
|---|---|---|---|
| `countEvery` | 0 | 3 | COUNT: every Nth landed strike in a round charges a bonus on the fighter's next strike (log `COUNT p n`, `COUNT_READY`, `COUNT_FIRE`) |
| `countBonus` | 2 | 2 (1 as COUNT1, not screened) | the bonus damage; fires once an activation; count and charge reset at the bell |
| `links` | 0 | the table | LINK: card a landed in the slot before card b -> b gets hit / dmg / ctrl / open (log `LINK_ON`, `LINK`, `LINK_OPEN`) |
| `bcast` | 0 | 1 | BCAST: the feint, once a round, fires the landing effects of the cards on both sides of it even when blocked (log `BCAST_ON`, `BCAST`) |
| `bcastDmg` | 1 | 1, 2 | the damage a blocked / missed neighbour strike deals through the feint; it also counts as landed (count tick, link head, combo) |

`links_tested` holds the card, family and basic links. MMAPORT and the web page can read the same names.

## Check and regression

- `node proto/mmaduel/engine/check_combo.mjs` -> COMBO1 CHECK: 24/24 (`docs/combo1/check_combo.txt`): flags default off; COUNT charges at
  the 3rd landed strike, +2 on the next strike only, once an activation, the held charge fires next activation, resets at the bell, misses
  do not count; LINK +1 on body-then-head, no buff when the first card missed, logged only when both land, only the very next slot,
  head-then-body is its own link, a set-up card (Step In) can start a link, "open" makes FULL a PARTIAL but a Read-made sure block stays,
  6-12 links with a pair in every deck; BCAST pays both blocked neighbours 1, once a round, never pays a landed one, nothing when off, a paid
  neighbour counts as landed; the caps over 24 bouts with every rule on; the plan-change twin reads 0 on v14; v14's trial unchanged
  line for line (682); loadV15c reads rules_v15c.json.
- Unchanged: `check_v12.mjs` 33/33, `check_v14.mjs` 13/13, `node proto/mmaduel/web/check_web.mjs` 4357/4357. `check_v13.mjs` 15/17. Its two
  failures are the same on an untouched copy of HEAD: they need `E:/FightCamp/wt_tmp/MMACORE4/`, which was deleted after MMACORE4. L13's claim
  itself holds: I ran `node v12/run.mjs trial --rules v12` and it matches `docs/mmacore3/trial_v12.txt` line for line (1,955 lines).

## Files

- `proto/mmaduel/engine/v12/resolve.mjs` (flag-gated, off by default): one import, `comboBefore` / `comboAfter` around each slot, and
  `f.arm.cb` read in `strike` (+hit, +damage, open) and `control` (+control, open). `v12/sim.mjs`: the bot's value of a charged count
  (`countValue`, 0 unless `countEvery` is set). Every hook calls into `v15c/combo15c.mjs` (GUARDPOOL1 / SIGNATURE1 edit the same files: the
  hooks are single lines marked COMBO1).
- `proto/mmaduel/engine/v15c/`: `combo15c.mjs` (the three rules), `content15c.mjs` (arms, loadV15c), `links15c.json`, `rules_v15c.json`,
  `write_rules15c.mjs`, `run15c.mjs` (runner + `diff` mode), `twin15c.mjs` (the plan-change twin), `plans15c.mjs` + `plan_links15c.mjs`
  (the LINK / COUNT / BCAST fixed plans), `stats15c.mjs`, `tables15c.mjs`, `probe15c.mjs`, `grid15c.mjs`, `pick_top15c.mjs`,
  `screen15c.sh`, `final15c.sh`.
- `proto/mmaduel/engine/check_combo.mjs`.
- `docs/combo1/`: `screening.md` (every screened arm, its plans and events), `tables.md` (LINK full instrument + the whole grid), `probe.md`,
  `trial_COUNT.txt` / `trial_LINK.txt` / `trial_BCAST.txt` (the one-rep trials, every event), `check_combo.txt`.
- Run: `node v15c/run15c.mjs pairs|premium|top|grid|diff|trial --arm COUNT+LINK [--n N] [--label L]`; `sh v15c/screen15c.sh ARM...`;
  `sh v15c/final15c.sh A|B ARM LABEL`; `MMA_ROWS=<dir> node v15c/tables15c.mjs L1,L2 --plans`.

## Notes from the run

- Decided without asking: the extra arms (LINK2, LINKZ, LINKB, BCAST2) were added after the three single rules failed "changes plans". They test
  whether the size of the payoff or the share of turns with a pair was the limit. It was the share, and even then the bars broke first. LINK
  got the full instrument as the closest candidate, so the verdict does not rest on screening noise.
- "Landed" = a strike that does damage (Basic Cover can block FULL and still let 1 through: that counts), a control card that succeeds, a set-up
  card that resolves. The count bonus is spent on the next strike even if that strike misses. A first build never counted a set-up
  card as landed, so the two basic links could not fire. It was found when LINKB matched LINK exactly, fixed, and LINKB was re-screened. LINK, COUNT and
  BCAST start only from attack cards, so the fix did not touch their rows. check_combo has a test for it.
- The one-rep trials were read in full before any counted row (count carried across activations and fired once; link after a Basic Cover
  that let 1 through; broadcast paying a teep that a Read evaded).
- PC: the watchdog ran before every batch (27 readings: 12 GREEN, 15 AMBER on E: free space 18-20 GB, never RED; CPU 40-60%, 50-52 C).
  The counted batches ran in at most two lanes. A few short helper runs (a table print, the check, a 13-second probe) ran beside two
  lanes, so for up to ~15 s at a time there were three node processes. Rows took 308M on E: (`E:/FightCamp/wt_tmp/COMBO1`), deleted after the tables were written.

COMBO1 DONE
