# S610 digest (9 Dec 2026, Opus 5.5)

## Shipped (page + .exe, published; v0.609.8 -> v0.609.14)
- KD20 merged: TEST 2.0 = LIVE 1.9 + knockdowns worth more (first KD wins 86 -> 93%, all 10 gates).
- BANDFIX: his hidden Cage Cut says ATTACK · PUSH, not GRAPPLE (his question); re-measured, nothing moved.
- GAUNTLETBIO (Q-448 "Yes, show them"): Gauntlet opponents' nickname, country, ring intro (style-neutral; drafted by Strata).
- MMAGEAR1D merged: the waiting fighters in the MMA kit (78 runs, boxing frames 0) - "shoes appearing and disappearing" gone.
- FATMETER: FRESH at 0, then the cost in words (-1 / -2 BREATH A TURN) - his "fatigue meter is confusing".
- Ring apron banners removed (his "why is this showing up in the boxing ring").
- REVIEWFIX2 merged: Fable's 10 defects (reach line splits off-range cards; Recover Breath worked - only its "already fresh" line
  was wrong; knockout not "knockdown"; ground header; add-not-swap; rules switch in place; Settings fits 1080; Gauntlet plays LIVE;
  Cage Cut reward text; new bout No.).

## The tournament (REVIEW609, Q-449 "Yes, run it")
Fable (9 bouts, the page) OVERALL 6: look 6, clarity 6, depth 6, balance 5, speed 7, play 6 - top 5: answers in their own row +
choose discards; no empty turns; a won position pays; a first bout that teaches; one look. Dola (stills only) 8/7/8/8/9, fact-checked.
Players (LLMPLAY, Gemma / Strata): the points budget then range legality are the top beginner confusions. Ziva not started yet.

## His play-through findings (in chat) -> measured switches (rules keys, off by default, page + game)
- Referee stand-up: his first wording (3 turns no damage) dropped BJJ to 33%, subs 12 -> 4.6%, gates 8/10 (SNDDMG). His revision:
  "stands them up after 5 rounds that did not do damage" = SND {standNoDmg 5} - measuring.
- Breath trap (WINDED + the cage = 0 breath back, two turns running; one Recover Breath in 22-24 cards): FLR {recFloor 1} and BRE
  (a Breathe basic for everyone, 1 point, +2) - one-rep: B v K no-attack 11.8 -> 5.1%. Measuring 1.9 + FLR + BRE and TEST 2.0 + SND +
  FLR + BRE (the TEST 2.1 candidate).
- Defend more than once, range-dependent odds, breath on a quiet turn -> ANSWERROW1 arms D2 / RS / RB.

## Running at the handover
FEETFIX1 (c4, wt/kd20), ANSWERROW1 (c5, wt/answerrow1 sparse), HUDCLEAN1 (c6, Lean/.claude/worktrees/judges1-830186), and the
measurement queue (rows E:/FightCamp/wt_tmp/BANDFIX/rows; tables: node kd20/tables_k20.mjs <labels>).

## Seats / tools
Strata installed (Inkling-2-Mini, API :47831, ops/Tools/strata_seat.py; quit to free the GPU when he plays). Dola: never a link in
a brief. Gemma: run alone (12 GB). Traps: memory reference_s610_traps.
