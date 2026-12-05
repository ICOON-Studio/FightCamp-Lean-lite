# KICKBAL1 - kickboxing balance from the owner's review: the Teep, the leg bar, the corner, the press, the Head Kick (S600)

Kind: balance PROBE (JS only; nothing goes ON in this task). Model: claude-opus-5-5. Discipline: combat balance designer.
Read first, whole: `ops/research/KICKREVIEW_S600.md` (HIS review - the Balance section and "his three fixes first" are the
spec), `docs/KICKFIGHT3_RESULT.md` (the last kick round: reading his kicks pays +5.4 against a bar of +6; ended by legs 1.9%,
hurt legs 40%), `docs/LOCK1AP_RESULT.md` (the boxing base this runs on: clinch2 60, clinchUp 25, BOT.reserve 6 - START from
origin/main AFTER lock1ap is merged; if `TUNE.clinchUp` is missing on your base, stop and say so), and
`proto/twohands/core/fight4_rules.mjs` lines 20-30 (the kick cards) and 110-126 (the kick switches).

## The owner's words (his review, 5 Dec 2026)
"Nerf the Teep, or make a missed one cost the lead." "Give the legs a real slide, and a corner card for them." From his play:
the Teep is "1 stamina, 95%, 5-8 damage, keeps the lead, works at Long and Mid" and as a Trade stopped his whole combination;
the Jab has no reason outside Close; the leg bar "has no middle" (36 points, a kick 5, a check 3, `1 MORE LOW KICK = HURT`
after one kick each); nothing in the corner treats legs (the card labelled LEGS gives stamina); Rub the ribs dominates (+5
body and +1 stamina an exchange for six exchanges); the press has no downside (3 stamina, "he can't defend", 23-0); the Head
Kick is a trap (3 stamina, 66%, must go last, most often cancelled).

## What the code says today (check each before you measure - where the screen and the code disagree, that is a finding)
Teep: cost 1, hit 86 base, dmg 5, reach Mid + Long, push 1; `teepLead 1` (keeps the lead only when it pushed him to Long),
`teepNoLead 1`. Low Kick: dmg 5, hit 78. Leg bar: 20 + 2 x legs + lp. `cornerLegs: 5` EXISTS in TUNE - find why his corner
showed no legs card (a page fault goes to KICKUI1's list, not here). `pressCost 1`, `cPress 10`.

## The work (each lever alone first, then the best set together)
1. BASELINE on the kickboxing deck, both bot levels, the three styles in all six ordered pairings (never identical fighters):
   win shares, how bouts end, the share of exchanges that open with a Teep, the Jab's share at Mid and Long, legs hurt %, ended
   by legs %, the Head Kick's throw share and its EV per stamina, the press's win share when used whenever legal.
2. A GRID SEARCH for the best FIXED plan on the baseline (memory rule: a bar set written by hand passed a broken build twice):
   "Teep whenever legal", "press whenever legal", "low kick until hurt, then head". A fixed plan that wins over 60% against the
   house bot is a fault to fix before any other number means anything.
3. LEVERS (probe values, none ON): Teep - hit 86 -> 78 / 72; a missed or checked Teep loses the lead; Mid only for the push;
   cost 2. Leg bar - a real slide: steps at 75 / 50 / 25 % of the bar (each step costs his step-back and his heavy punches a
   little) in place of one cliff; the warning shows only when it is true. Corner - a legs card that restores N legs (cornerLegs)
   and competes with Rub the ribs; Rub the ribs cut to +3 body or to four exchanges. The press - costs the lead if he covers and
   survives, or stamina 4. Head Kick - may be thrown after a landed body kick the exchange before at +hit (a set-up, not a trap).
4. BARS (both bot levels): no fixed plan over 60%; the Teep opens under 35% of exchanges at Mid / Long and the Jab keeps a real
   share there; legs hurt in 15-35% of bouts and ended by legs 4-12%; reading his kicks pays +6 or more (KICKFIGHT3's bar); the
   boxing deck's numbers do not move (control arm: the same probe on deck boxing before and after = identical).
5. Three kickboxing house fighters as PROBE fixtures (a low-kick specialist, a teep-and-points man, a clinch-and-knees man -
   his ask): their attribute lines and habits, and how each bar reads against them. Not shipped here.
6. `docs/KICKBAL1_RESULT.md`: the table per lever, the best set, what failed, and the exact port list (both homes) for the next
   task. Two fresh critics on BALANCE and DEPTH only (no fun score: nothing is played), bar 7, each with a list to 10.

## OWNED FILES
proto/twohands/tools/kickbal1/ (the probe; it may copy core/ to a scratch folder as LOCK1A did), docs/KICKBAL1_RESULT.md,
docs/kickbal1/. NOT: proto/twohands/core/*, scripts/, tests/, any page file (the fight screen has its own worker).

## Test command
`node proto/twohands/tools/kickbal1/kickbal1_probe.mjs n=20 seed=1 only=baseline` (one-rep trial), then the full runs with
output redirected to files (a long probe writes to a file; 2 node processes at most; the watchdog before each pair).

## Contract
- OWNS: the files above
- RED_TEST: the baseline rows that show his findings in numbers (Teep share, fixed plans) - red = the fault is measured
- REGRESSION: `git status` shows no change under proto/twohands/core, scripts/, tests/; the boxing control arm is identical
- VISUAL: none

## Prior research
`python ops/Tools/prior_research.py kick teep leg bar balance`: KICKFIGHT1-3 results, LOCK1A (method: scratch copy, switches,
bars on both bot levels), DEFENCE5 (a read needs something to read), feedback_bars_must_search_s600. Say which you follow.

## What would a human do?
Play ten bouts spamming the Teep and ten spamming the press, write down what beat it (if anything), then change one number.

## Prefab check
The probe pattern exists: `proto/twohands/tools/lock1a/lock1a_probe.mjs` and the grid_* tools. Nothing to fetch.

## Feedback loops
- Hurt legs -> his step-back and heavy punches get worse -> more low kicks land -> legs hurt more. Cap: the slide's steps are
  fixed sizes, the legs corner card restores, and ended-by-legs must stay under 12%.
- A weaker Teep -> the kicker is walked down at Mid -> more Close exchanges -> the clinch (now 60 on the second hold) decides
  more. Cap: read the clinch share in every row; it must stay inside LOCK1AP's bar (budgeted clinch <= 45).
- Rub the ribs cut -> body damage piles up -> body crits (pBodyCrit 30) decide more. Cap: early endings must not rise over 5 pts.
One-rep trial: the baseline on ONE pairing at n=20 before any sweep.

## PC rules
node only (no Godot). The watchdog before each pair of processes; CPU under 84 C; nothing opens on the monitors.

## Acceptance
Baseline, the fixed-plan search, each lever, the best set against the bars on both bot levels, the three fixtures, the port
list, two critics; committed by pathspec and pushed on branch kickbal1, NOT merged. End with KICKBAL1 DONE or KICKBAL1 FAILED:
<reason>.
