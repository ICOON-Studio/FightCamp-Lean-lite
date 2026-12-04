# MATCH31 map (S597) - match the last card (Agonia) and bust at the line (31) on the fight

Owner S597: "what if we make the cards work something like a poker hand using some of his opponent cards to combo , same for his
opponent or somehthing like the other fun card like Αγωνια or 31" -> told the three readings (poker = shared openings, Agonia = match
the last card, 31 = push your luck) and the pick, "Yes, test both". Status: PROBED on a rules copy + a TEST PAGE; nothing built into
the game. The build waits for his board answer. Result table: docs/MATCH31_RESULT.md. Code: proto/twohands/tools/match31/.

## The rules (Claude, designer) - as probed
A. MATCH THE LAST CARD (switch match). Every punch must match the card before it by AREA (head / body / legs) or KIND (straight /
   hook / uppercut / kick). A combination's first punch matches the OTHER man's last punch (his card is the pile's top); the first
   punch of a bout is free. A trade, a fire-back when hurt and a press must match too.
   - CLEAN COUNTER: your opener matches his last punch by BOTH area and kind -> +10% to hit (cMatch).
   - THE 8 = the FAKE (the feint): it matches anything and NAMES the area of the next punch; if his answer does not cover that area
     (Block of that area), the named punch is +10% to hit (openHit).
   - THE 7: 2+ punches of one combination land in a row with him pinned (on the ropes OR at Close - sevenAt 2) -> he starts his next
     exchange -2 stamina (sevenSt).
   - THE 9: a slip or roll that makes him miss gives the counter, and that counter need not match.
   - Nothing matches -> you pass: step, breathe or answer only.
B. BUST AT THE LINE (switch bust). Each punch has a LOAD: jab / stiff jab 4, body jab 5, cross 7, body cross / hooks / uppercut 8,
   body hook / overhand 9 (kicks 9-11). The combination's load is the sum; a punch that does NOT land (blocked, slipped, missed) comes
   back heavy: +4 load (strain). Up to the line: damage +20% x (load / line). The punch that would cross the line is not thrown: BUST -
   the combination stops, -3 stamina, he gets a FREE counter (no stamina) and the lead. A plan over the line before a punch is thrown is
   not allowed (a certain bust). It replaces the 3-punch limit: up to 4 punches (the 4-card limit still caps clicks).
   Why strain (Claude's call, not in the first brief): with a known sum nobody ever busts - the line would be a wall, not a decision.
   The strain makes the load uncertain (it depends on his answer), so how far to push is a bet, as in 31.
C. BOTH (match + bust).
Final numbers: A sevenAt 2; B line 25, strain 4, +20%; C line 26, strain 4, +30%, sevenAt 2 (VARIANT_TUNE in the copy).

## The probe (4 seeds x 240 bouts an arm, look-ahead bots, 95% intervals) - details in docs/MATCH31_RESULT.md
| | today | A match | B bust | C both | bar |
|---|---|---|---|---|---|
| thinking premium | 29.4 [27-32] | 32.9 [30-35] | 36.1 [34-38] | 38.5 [36-40] | 8+, over today |
| turns with >2 real choices | 18.4% | 17.3% | 18.0% | 17.4% | 70% - FAILS, all |
| you pass | 0.9% | 0.8% | 1.0% | 1.0% | under 15% |
| top lead card | 21.6% | 17.4% | 29.6% | 24.4% | under 40% |
| leader keeps the lead | 42.4% | 39.5% | 39.6% | 36.3% | 45-60 (today fails) |
| ending early | 26.1% | 24.7% | 25.4% | 20.8% | today +-5 (C fails) |
| busts | - | - | 7.3% | 6.9% | 5-20% |
| the 7 / 8 / 9 of exchanges | - | 7.8 / 23.0 / 28.0% | - | 6.1 / 20.0 / 29.7% | 3%+ each |
| clean counters a bout | - | 10.5 | - | 10.1 | |
| longest-chain bot wins | 46.7% | 47.6% | 27.7% | 29.1% | under 60% |
| sit-at-the-line bot wins | - | - | 24.6% | 26.3% | under 60% |
Ranking: B best (premium +6.7, every bar today passes still passes); C has the most premium but its endings drop 5.3; A gains little
because the match almost never binds (the whole hand reaches every turn; Agonia's pressure needs a dealt hand). Depth (real choices a
turn) moves for no variant - B moves the choice to how far to go (2-punch leads 20% -> 33%).

## Feedback loops (and what the probe read)
1. Matching -> clean counters -> he leads less -> fewer cards to match: balancing; clean counters 10.5 a bout, the lead kept 42 -> 40.
2. Load bonus -> longer combinations -> more busts -> free counters -> shorter combinations: balancing; 3-punch leads 62% -> 48%,
   busts settle at 7%, the longest-chain bot loses (28%).
3. "You pass" -> he leads more -> more cards to match: capped by step / breathe; pass under 1%, so it never runs.

## The menus (where each rule shows) - what the test page does now, what the .exe build would wire
| menu | shows | test page (fight4_match.html) | .exe build (after his yes) |
|---|---|---|---|
| the hand (zone columns, f4_hand.js) | a playable card: its MATCH mark (✓ HEAD / ✓ HOOK / CLEAN +10% HIT / FREE) and, under B, its load "20/25"; a card that cannot be played: grey + the red reason ("MUST MATCH HEAD OR HOOK", "OVER THE LINE: 29 / 25") | DONE: a strip on every hand card (no glow) | Fight4Hand: the same strip on the card face |
| the card face (cardface.js / the .exe card) | the match mark, small, in the card's line | DONE via the strip (the compact face has no room for the card's own line) | the card's line slot |
| the throw strip (slots) | each slot's running load "load 11 / 25"; the header LOAD n / line | DONE | Fight4Strip slot sub-line |
| the prompt line | HIS LAST: CROSS · OPEN ON HEAD OR STRAIGHT, then NEXT MATCHES <card>; LOAD n / line | DONE | the combination title |
| the answer hand | a trade that does not match is not offered | DONE (rules answers()) | the same rule |
| the narrator cause line | "BUSTS: 19 + Check Hook 8 is over 25", "pins him: -2 stamina", the clean counter | log lines with meta (bust / seven); the booth reads the log | a cause record written by the rules where the roll is made (METHOD NARRATE7), the booth only words it |
| the version line | MATCH31 TEST v0.597.m1 · the variant · ?v=0 / A / B / C | DONE (top left) | - |

## Tests and tools
zero_diff.mjs (0-diff at variant 0, 50 bouts), trial.mjs (one printed bout a variant), probe.mjs + run_final.sh + summarize.mjs (the
table), page_test.py (headless Edge on the page: red reasons, marks, load line, bouts end, no page error: MATCH31_PAGE PASS).

## Critics (DEPTH and BALANCE only, bar 7; no fun score - not built and played)
Briefs: docs/match31/critic_a_brief.md (design) and docs/match31/critic_b_brief.md (reads the code of the copy). Worker consoles
cannot start critics (claude -p and the Agent tool are refused); the main session's CRITICS tab runs them - reviews to
docs/match31/critic_a_review.md / critic_b_review.md, each with THE LIST TO 10/10 and its 10/10 drawn.
