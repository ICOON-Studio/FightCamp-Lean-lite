# CORE P1 result (S582) - the exchange greybox: attack and defence

Plan: ops/research/CORE_SCOPE_S582.md. Code: proto/twohands/core/ (core_rules.mjs, core_bots.mjs, core_sim.mjs).
Page: proto/twohands/core.html (ops board button "NEW: the core exchange"; the owner's action WHEEL holds the 5 drawn actions).
Run: `node proto/twohands/core/core_sim.mjs n=12 seed=64` (~45 s with the lines; `level=1` for the fast bot, `tune=k:v`,
`deck=press:-cross+cutoff`). Results: ops/research/s582_core/.

## What it is
Both men plan blind with 3 stamina and a hand of 5 (from a 12-card style deck), reveal, and resolve beat by beat: steps
first, then strikes by speed (fast 1, medium 2, heavy 3). A 7-tile ring line with ropes (no step back at the ropes; the
out-fighter has Circle Out, the pressure fighter Walk In = a step in behind a high guard, 2 stamina). Defence is never
free: High / Low Guard (1 stamina, one zone, the whole exchange; hits chip a 6-point meter, 0 = GUARD BREAK + a critical),
Slip / Roll (1 stamina, a read on the first strike: the right line dodges and counters for 3 or draws a card; the wrong one
lands +2; a feint spends it). A fast clean shot stops a heavy one in the same beat; a whiffed heavy costs 2 guard; a body
shot into a High Guard lands +2 (open ribs). Judges score damage. Health 40 + 2 x chin (head), 25 + 2 x body (body).

## Two bugs found and fixed before the numbers below (every earlier number is VOID)
- The bot's practice copies shared the real ring positions: its look-ahead moved the fighters (found on the page: a hook
  "falls short (Out of reach)" at Close). Before the fix the ropes looked like a pressure win and counted punches looked needed.
- Neighbouring seeds gave the same first shuffles (every bout opened "jab, feint"): the seed is mixed now.
- The one-exchange bot never answered a counter-puncher's reads: the bot is LEVEL 2 now (it pictures a thinking opponent,
  not a random one). With the level-1 bot Ghost read Iron's hooks 68% of the time and won 65-80%; level 2: 43-50%.

## The P1 bars, level-2 bot, fresh seeds 64 / 65 (72 bouts + 162 line bouts each)
1. Every style 42-58%: PASS - 44-56 / 45-56 (and 43-56 on 61 / 62 / 63, n=20).
2. Fixed lines lose: PASS - turtle 11-13%, rush 2-4%, one-read 2-6%.
3. Every defence used, none over 45%: PASS - High Guard 43%, Slip 26-28%, Step Back 19%, Low Guard 6-7%, Roll 5%.
   A right read 53-57% (bar 25-50): MISS (slightly).
4. The triangle: fast stops heavy 31-46 a 72 bouts, guard breaks 21-23, counters 183-209; no head-to-head measure yet.
5. Body 36-40% of the damage: PASS. Stoppages 29-39% (bar 50-75): MISS - the thinking bot defends; health +5 gives 48-56%
   but Ghost drops to 40-41.

## Levers measured (what moved what)
Walk In in the pressure deck: Iron 24-39 -> 61-73 (cost 1), 45-56 balanced (cost 2). Cut Off (2 tiles): Iron no better
(Ghost's reads were the problem). Counter damage 1-2, a feint for Iron: no change with the level-1 bot. Health: lower =
power counts more (Iron up, Ghost down). Guard meter 10: never breaks; 6 breaks ~20 times in 72 bouts.

## Next
- Read balance: the read is right too often (the bot's punch mix is easy to read) - a reader that changes punch type, or
  a cheaper Feint for every deck. Stoppages: decide the target with the owner (real amateur 3-rounders stop far less).
- His play of core.html, then two fresh critics (one code-checked) at 8+ depth / 8+ fun; then P2 (read him: partial
  intent, a face-down card) and P3 (his combos: step in + jab = a step-in jab).
