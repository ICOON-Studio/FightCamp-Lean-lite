# TURNAP3 - the turn, round 3: the owner's playtest review (rules it exposed + make the engine visible) (S596)

Kind: probe (scratch, node) + the greybox page. Model: claude-opus-5-5. Discipline: boxing (fight4). START AFTER TURNAP2 HAS
LANDED; build on its scratch and its accepted changes. Read first: ops/research/WORKER_S566.md, this brief,
docs/TURNAP1_RESULT.md + docs/TURNAP2_RESULT.md WHOLE, ops/research/turnap3/PLAYTEST_REVIEW_S596.md (the owner's review of
the greybox, 7 turns played as Silk v Iron - every claim there came from the page's own log), proto/twohands/turnap.html +
turnap_*.mjs, docs/BODYDRAIN1_RESULT.md if it has landed (body damage -> stamina).

## The owner's rule, kept exactly
His words: "until he has no action points or to reserve them for next turn (cannot accumulate more than 2 turns)". So a turn never
holds more than 2 turns' AP: BANK CAP = 1 turn (5), max 10 in a turn. TURNAP1 let the bank hold 10 on top of the 5 (a 15-AP turn,
which the review flags as the likely degenerate line). Fix it; then measure ALWAYS-BANK again.

## Rules the review exposed (decided by Claude; measure each, one at a time, one-rep trial first)
1. A TRADE ON HIS TURN COSTS AP. Today the defender fires back on almost every card (Jab 3 drew an Overhand for 12, Cross 5 drew
   12, Body Cross 4 drew a Hook for 9), at 0 AP and 2 stamina - "a flat tax on throwing punches". Rule: a trade spends the
   card's AP cost from what the defender KEPT (his bank); defending (take / block / slip / roll / step back) stays stamina. No
   AP kept = no trade, he must defend. This makes the owner's "reserve them" the counter reserve: spend now, or keep AP to fire
   back on his turn. Measure trades a turn, ALWAYS-TRADE / ALWAYS-BANK / ALWAYS-SPEND v plain, Iron's early-round trade damage.
2. BREATH BY RANGE, NOT BY DOING NOTHING: the breath for a turn with no card goes; recovery is +breath at Long, half at Mid,
   none at Close, every turn. The judges' score already weighs punches; add one line: a turn with no punch thrown scores 0 for
   activity (check it is not already so).
3. Iron fresh: re-read his round-1 trade damage after 1; only if Silk's round 1 is still lost in 70%+ of bouts, cut the trade's
   damage while the trader has more than half his stamina (one lever).

## Make the engine visible (the review's P0 / P1 / P2 - the page)
4. Help text: answers cost STAMINA, trades cost the AP you kept (after rule 1). Every rule line on the page read from the rules.
5. Card faces computed against the live state (crit 37% when a jab just landed and he is empty, not the static 27%); the
   modifier stack on hover (+15 Check Hook, +10 behind the jab, +10 he has no stamina, -4 his chin ...).
6. Exhaustion is a tell in words on his panel when he crosses the threshold ("hands dropping", "blowing"), and the cards that
   gain from it are marked.
7. The answer row split: DEFEND (take, block, slip, roll, back) and COUNTER (trades: AP cost, what it threatens).
8. The scoring rule on the round card; the log grouped by exchange, the answer indented under the card that drew it, crits and
   reads flagged.
9. Bugs: fakes do not come back after leaving Close; "AP tyour turn" typo; the player panel shows "his turn" on your turn;
   GUARD UP's description says what it does (you still answer each punch; a Take it meets your guard); a blocked jab costs the
   same guard point as an overhand - make the guard cost follow the punch's weight or say why not.

## Report, not build
10. The review's open questions, answered from numbers: does the bot ever decline to trade (rate)? Ghost v Silk - what is
    structurally different (if nothing, one paragraph on what would be); stoppages in 3 rounds (rate); body damage's effects.

## Bars (as TURNAP1, all at once at the end, 4 seeds, both bots, 120+ bouts a pairing, habits beside `plain`)
Styles 45-55, pairings 40-60, ending early 25-35, thinking premium not lower than OFF, every habit under +3, seconds between
two decisions under 2. Depth read (balance + depth only, no fun score). Version line in proto/twohands/version.js.

## Feedback loops
Trade costs kept AP -> fewer trades -> longer leader turns -> more damage -> the defender keeps more AP: cap = bank 5. Breath
at Long -> out-fighter recovers -> more Long play: cap = half at Mid, none at Close, and the judges' activity line.

## Not allowed
No edit to proto/twohands/core/*.mjs or scripts/; no Godot; no questions; open nothing on his monitors. Long runs to files.

## Contract
- OWNS: E:\FightCamp\wt_tmp\TURNAP3\, ops/research/turnap3/, proto/twohands/turnap.html + turnap_*.mjs, the version.js line,
  docs/TURNAP3_RESULT.md
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` bad=0; the page smoke (9+ bouts)

## End
docs/TURNAP3_RESULT.md (each rule and its numbers, each page item done, the bugs, the open questions answered, bars table,
depth read, a plain paragraph for the owner). Last line `TURNAP3 DONE`. `git pull --rebase` (never --autostash), commit by
pathspec, push, stop.
