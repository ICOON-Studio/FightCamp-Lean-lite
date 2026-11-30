# DEFENCE SCOPE (S582) - defence becomes a choice

## Why (owner S582, verbatim)
- On "unused action points become guard": "what is the point of charging for the guard then?"
- On "Guard costs nothing": "that sounds weird to me"
- On "so defending is never a real choice": "this breaks everything so far, defence is the most important mechanic in the game"

## What the grid fight does today (measured, grid_stats seed 40, 90 bouts, v0.581.7 rules, honest bot)
- Every action point you do not spend becomes guard for his turn, free (1 point = 1 damage blocked). The Guard card was a
  twin of End turn (hidden on the page in v0.582.3).
- 40% of turns throw no punch; of those, 69% are "in reach, chose not to" - holding points IS the defence, so waiting pays.
- The guard eats 14% of what lands on target; head shots are 91% of the damage (the body hardly matters to defence).
- The FEINT's main use is stripping that free guard (356 "dropped a guard" in 90 bouts, 65 broke a counter) - the agents'
  "feint is a point pump" (S581 league) is a CONSEQUENCE of the free guard, not a separate defect.
- Real defence that IS a choice today: the three counters (set on your turn, hidden, 2 points: Slip & Cross answers
  straights, Check Hook answers hooks, Pull Counter), footwork (step out of reach), the clinch at Close. Set 3 a bout, land 31%.

## Real boxing (ops/research/topics/defence.md, J50_HOW_A_DEFENDER_DEFENDS, G54, D64)
- Defence = range management (the biggest share among amateur winners), blocking (guard high / low, the elbows for the
  body), evasion (slip straights, roll under hooks), parry, the clinch, the counter. Elite amateurs ~2.5-3.6 defences a minute.
- The defence model: perceive -> choose -> execute -> consequence. A defence that answers the wrong attack costs you.
- Guards differ by fighter (8 guard styles, D64): guard style is identity.

## METHOD (until this plan is approved and built)
No new rule layer on the free guard, the feint or the punchless turns. The stoppage work (health, knockdowns) goes on - it
does not touch defence. Balance numbers stay measured with the free guard until a defence version wins the probe.

## The candidates (each a TUNE switch, OFF; probe before any reaches the page)
D1 BANK OR BLOCK - unused points no longer guard for free: at End turn you choose Block (points = guard on his turn) or Bank
   (up to 2 points carry to your next turn). Covering up costs you your next turn's power. Smallest change.
D2 READ HIS PUNCH - the guard is SET like a counter, hidden: High guard (blocks head shots, 2 per point), Low guard / elbows
   (blocks body shots), Slip (straights miss you, hooks land +1), Roll (hooks miss, straights land +1). The wrong read costs.
   Uses the guardZone switch already built (S580) and the counters' hidden-stance code. Biggest change, most real.
D3 D1 + D2 - you pay points for a set defence; unspent points bank.
D4 GUARD STYLE PER FIGHTER - each fighter's guard (high guard, Philly shell, long guard, peek-a-boo; GUARDSTANCE1, D64) changes
   what his defence answers best. Only after one of D1-D3 wins (it is identity on top of the rule).
The feint is re-tuned only after: with no free guard to strip, its job becomes breaking a SET defence.

## Feedback loops
- D1: banking -> a bigger next turn -> more damage -> the other man banks too? Loop: both bank forever = nobody throws. Cap:
  bank at most 2, and the referee's Box! (3 punchless turns) already breaks a stall. Watch punchless turns: must FALL.
- D2: a read that lands -> he changes punch type -> you change the read: that loop is the point (a guessing game); cap = the
  defence is hidden until it answers, and the counters stay as the payoff of a right read. Risk: one dominant read (High guard
  every turn, head shots are 91%) - the bars below catch it; body shots must become worth throwing.
- D2 + the feint: a feint now draws a set defence out of position (as in boxing) instead of deleting free guard. No loop
  beyond one turn (the defence resets at his turn end).
- One-rep trial before every full probe: n=1 seed 50 of each switch, read 3 bout logs, then the sweep.

## Bars (the probe: grid_sweep paired dice + grid_stats, honest bot, 2 fresh seeds)
1. Every fighter 42-58% (worst <= 8).
2. Punchless turns fall from 40% to under 30%; "in reach, chose not to" under 45% of them.
3. Defence is a decision: no single defence card is played more than 50% of the time it is used; each is used.
4. Body shots over 20% of the damage (the low guard must matter).
5. The feint: "dropped a guard" no longer its main result.
6. Stoppages inside the target the stoppage work sets (60-80%).
Then two fresh critics (one code-checked) at 8+ depth and 8+ fun (owner S534) before it goes ON.

## Order
1. Owner picks the direction (D1, D2 or D3) - board question with this page attached.
2. Build the switch(es) OFF in grid_rules.mjs; the bots learn them (grid_bots fairAction values a set defence like a counter).
3. One-rep trial, then the probe on 2 seeds. 4. Critics. 5. ON on the page with the guide entry and a changelog line.
