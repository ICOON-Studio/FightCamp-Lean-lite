# fight4 golden fixtures (GODOTFIGHT1A, S596)

Recorded from the JS test bench so the Godot port (scripts/rules/fight4/) can prove it plays the same bouts, line for line.
Rebuild all of them (about 15 s):

    node proto/twohands/tools/fight4_dump.mjs            # every set
    node proto/twohands/tools/fight4_dump.mjs set=edge   # one set

Each file: `{set, tune_over, TUNE (full, after overrides), BOT (full), dropped, bouts: [...]}`; a bout is
`{a, b, seed, level: [l0, l1], decisions: [{phase:'lead',k,plan} | {phase:'answer',k,ans} | {phase:'react',k,ch} |
{phase:'corner',k,pick}], log: [every G.log entry, all fields], end: {winner, how, score, kds, pts, dealt, rolls, head, body, st}}`,
driven exactly like core/fight4_sim.mjs bout() (bot rngs rngOf(s*7+3) / rngOf(s*11+5)).

| file | what | read by |
|---|---|---|
| default.json | the 6 ordered pairs of silk / iron / ghost, seeds 30 and 31 at level 1 v 1, seed 32 at level 2 v 1; default TUNE | rules + bot match tests |
| startlong.json | TUNE startD:3 (the old Long start; Mid is the default since S596), the 6 pairs, seed 33, level 1 v 1 | rules + bot match tests |
| switches.json | the 6 pairs, seed 34, level 1 v 1, with the OFF switches on (cd, cdStyle, cdAns, slipTire, backCounter, stCap, fresh, leadCrit, leadMore, blockPay, landBack, breakLead, breakStay, blockW, shortLead, hurtWin, wide, tie 2, outBody, feintHalf, feintAgain, slipDull, clinch2, guardHit, guardW, kdLight); none dropped | rules + bot match tests |
| corner.json | 3 pairs, seed 35, G.askCorner = [1, 1]: each corner picked by cornerAuto and recorded as a decision | rules + bot match tests |
| edge.json | the branches the house bot never reaches: random-bot bouts under switch combos (each bout has its own tune_over), forced rolls (flip), house-bot bouts with moves 0 and the persona switches (bot_over), and `hands` - hand-made states (setup) | rules edge test; its house-bot bouts also the bot match test |

When a JS default moves (TUNE in core/fight4_rules.mjs), re-dump and change the one default in scripts/rules/fight4/F4Data.gd:
tests/fight4_rules_match_test.gd checks default.json's TUNE against it key for key.

## narrate.json (NARREXE1, S597)
The web narrator's (proto/twohands/narrate4.js) every output for 50 bouts - the fightnet1 bout from both sides, the
silk_iron_30 replay, default.json's 18 bouts and every other edge.json bout (each bout names its log's `src`) - plus its
BANK and CAST. Rebuild after any narrate4.js word change: `node proto/twohands/tools/narrate4_dump.mjs`; read by
tests/fight4_narrate_test.gd (scripts/rules/fight4/F4Narrate*.gd must say the same, 0 differences).
