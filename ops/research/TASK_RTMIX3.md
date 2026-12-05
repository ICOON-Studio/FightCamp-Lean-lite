# RTMIX3 - the mix: what a block does and what beats it (S600)

Kind: design + probe on the mix's rules (proto/twohands/rt/). Rule OPTIONS only, off by default; nothing goes live without the bars.
Model: claude-opus-5-5.
Discipline: boxing, the real-time mix (owner S599 "Only the mix": the fighter boxes alone, the player casts skills; "my ideas are
not rules"). No fun score anywhere (owner S596): BALANCE and DEPTH only.

## METHOD (quote in the result)
THE MIX IS MEASURED AGAINST BARS A FAILED PLAN CANNOT PASS: `node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360`.
v0.600.1 (live) fails ONE bar of 22, and that bar is the feint. No new button, key or page layer in this task. His play notes
(docs/RTMIX1_RESULT.md) come before any critic's number.

## Why (read ops/research/RTMIX2_SCOPE_S600.md first, all three "rows" sections)
1. DEFENCE HAS ONE TIER. A block is "in time" (stops 75%) only if it is up before the reveal (25% of the wind-up). A reaction is
   always after it: between two reading men 0.0 of 43 punches a bout are blocked in time. Every block is the late one (40%).
2. A LATE BLOCK IS NOT WORTH GOING AROUND. It lets 60% through and scores the puncher a point, so the reader's whole offence is
   punching into the block (about 300 of his 330 damage a bout). Kalli (critic B, DEPTH 4): "nothing to read".
3. THE FEINT IS A DEAD BUTTON. A reader who feints only when it is sure to fool him (bot opt `feintSmart`) wins 0.0% v the plain
   reader; with the whole punch refunded, the fooled guard open 1.0 / 1.3 s, a cheaper feint: still 0.0%; with a late block that
   stops 70%: 2.2-4.4%. Causes measured: the tank (both men sit at 28 stamina, the follow-up cannot be paid) and cause 2.
4. A stronger late block is not a number change: `block.offLate:0.7,tally.late:0` on the live set breaks 8 bars (no early endings,
   Silk v Iron 93.5, combos 87.8).

## Decided by Claude (say so in the result)
1. THE READ, NOT THE REFLEX: the in-time block must be reachable by a guess from his habits (a block held at the right height
   before or as he winds up), never by reaction speed. The bar "react 0.35 v react 0.60 = 45-55" stays.
2. Design ONE small set of rule options (each a number or flag with a `??` default that keeps today's behaviour) that answers:
   what does a late block stop, what does an in-time block stop, what does a wrong-height block cost, what does a fooled feint
   give. Start from these candidates and change them if the trial says so:
   a. the in-time window: a block at the right height that is up by X of the wind-up (X from 0.25 to 0.6) counts in time;
   b. a late block stops more (0.5 - 0.7) and scores the puncher nothing, WITH health, Iron's power and Silk's jab retuned in
      the same rows (finding 4);
   c. the feint: fooled = his guard is open for N s and the feinter's next punch is paid from the refund (so the follow-up exists);
   d. the bots: the reader's guess line (rt_bots.mjs, the `coming` branch, share 0.62) must be able to fire in time; the evading
      bots get a person's timing (evade when seen and the window is open, +/- 0.1 s), not the tick after the feint window closes.
3. BARS (all at n=360, the edge rows repeated at n=1080):
   - the 22 strict bars: 0 fails;
   - smart feinter v plain reader 52-62 (a tool that pays when used well);
   - a reader whose guesses are right (give him his opponent's true next height 70% of the time: a probe-only bot opt) v a reader
     who never guesses: 55-65 - the read is worth something, and not everything;
   - punches blocked in time between two reading men: 15-45% of the blocked ones (two tiers that both happen);
   - early endings stay 8-25, bout length within 15% of v0.600.1's.
4. If no set reaches the bars in three rounds: RTMIX3 FAILED: <bar>, with the best set and what it breaks. Nothing goes live from
   a failed round. On a pass: the set goes into rt_data.mjs, the page version becomes v0.600.2 with the change in the version
   line's hover, and RTMIX_CRIT_A (docs/rtmix1/CRITIC_BRIEF_A.md) is ready to launch - do not launch it.

## Feedback loops
- A stronger block -> less damage -> fewer early endings -> longer bouts -> the tank decides more -> the man with the better
  refill (Silk 1.05) wins more: cap = the 22 bars (each fighter 42-58) read after EVERY row; print bout length.
- An in-time block that is easy -> everything is blocked in time -> offence dies -> points come only from jabs -> the jab-rate
  man wins (finding 4's Silk 93.5): cap = the "15-45% in time" bar and Silk v Iron 38-62.
- A fooled feint opens the guard -> the follow-up lands clean -> more hurt -> more early endings -> feint every punch: cap = the
  feint's cooldown and cost, the 52-62 bar, early endings 8-25; print feints a bout (stop if a plan feints more than 1 in 3).
- The guessing bot learns his habits -> he blocks in time more -> the puncher must mix heights -> the bot's own pick already
  prefers the other height (x1.6): check the loop settles (the in-time share over rounds 1 / 2 / 3, printed).
One-rep trial first: `probe=trial`, then ONE `probe=why` row for each option alone before any bars run.

## OWNED FILES
proto/twohands/rt/rt_rules.mjs, rt_bots.mjs (options, off by default), rt_data.mjs and rt.html (ONLY on a pass),
proto/twohands/tools/rt/rt_probe.mjs (new probes and bars; keep it under 300 lines, split a second file if needed),
docs/RTMIX3_RESULT.md, docs/rtmix3/. NOT rt_ui.js beyond a number it reads. Work in E:/FightCamp/Lean (node only, 20 s a bars
run); commit by pathspec (`git commit -- <files>`); push.

## Test command
node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360

## Contract
- OWNS: docs/RTMIX3_RESULT.md
- RED_TEST: node proto/twohands/tools/rt/rt_probe.mjs probe=bars bars=2 n=360 (prints RTMIX2 BARS fails=1 on main today)
- REGRESSION: the same line with every new option off still prints fails=1 and the same 22 numbers
- VISUAL: none

## Prior research
Followed: ops/research/RTMIX2_SCOPE_S600.md (findings 6-14 are this brief), ops/research/RTMIX1_CRITIC_BRIEF_B_KALLI.md (her list to
10; her lever 3 and her reading of the reaction row were wrong - see the scope), docs/RTMIX1_RESULT.md (his play notes),
DEFENCE4 / DEFENCE5 on the card fight ("does reading his punches pay?": the same question in the other fight - read
docs/DEFENCE5_RESULT.md if it has landed and say what carries over). Run `python ops/Tools/prior_research.py block feint read
guard real-time` and name what it adds.

## What would a human do?
A boxer does not block a punch he has already seen coming much better than one he half saw; he blocks best the punch he
EXPECTED. And a feint is not a cancelled punch: it is the punch that makes the guard move so the next one finds the gap.

## Prefab check
The probe's `tune=` (a trailing ! makes a new number), `probe=why` (two bots by event), bot opts `feintSmart`, `noEvade`,
`evHeavy`; rule options already in: `stam.blockFreeVsCast`, `feint.refundFooled`, `feint.open`, `stam.blockRefill`.

## Acceptance
The option-alone rows, the bars table for each round, the final set or RTMIX3 FAILED: <bar>; the regression line; on a pass the
live numbers + v0.600.2; pushed. `RESULT:` lines. Print RTMIX3 DONE or RTMIX3 FAILED: <bar>.
