# MATCH31 critic A (a FRESH critic, design) - two card-game rules on the fight: match the last card (Agonia) and bust at the line (31)

You are a fresh critic (Opus). Read first: ops/research/CRITIC_PACK.md (the whole game) and ops/research/CRITIC_ACCESS.md.
Nothing opens on the monitors: look at pictures ONLY with your Read tool. You have not seen any earlier review: do not look for one.

THE IDEA (the owner, S597): "what if we make the cards work something like a poker hand using some of his opponent cards to combo,
same for his opponent or something like the other fun card like Αγωνια or 31". Three readings were offered (poker = shared openings,
Agonia = match the last card, 31 = push your luck); he said "Yes, test both".

WHAT WAS BUILT (a copy of the rules, the live game is untouched): ops/research/MATCH31_MAP_S597.md (the rules, the numbers, the
probe table, the menu table) and docs/MATCH31_RESULT.md (the measured table). The code: proto/twohands/tools/match31/
(fight4_rules.mjs, fight4_bots.mjs - search "MATCH31"). The test page: proto/twohands/fight4_match.html?v=0|A|B|C (stills in
docs/match31/lead_A.png, lead_B.png, lead_C.png).

Score, 1-10 each, one line why, for EACH of A (match), B (bust), C (both):
1. DEPTH - real, repeated decisions with trade-offs a turn; does the rule add a decision or only a filter; can a thinking player beat
   a careless one by more than today.
2. BALANCE - no dominant card, line or habit; a degenerate bot (always the longest chain / always sit at the line) cannot farm it;
   the endings and the lead stay where today's are.
No FUN score (owner rule: fun is rated only after he has played it). The bar to stay is 7 on both.
Then THE LIST TO 10/10 (owner rule): every change that would take DEPTH and BALANCE to 10, most important first, each specific enough
to build and to measure with the bots. Then DRAW your 10/10: one self-contained HTML page, 1920x1080, of the lead hand with the rule
as you would have it, saved as docs/match31/critic_a_10.html, rendered with python tools/render_mockup.py docs/match31/critic_a_10.html.

Write your review to docs/match31/critic_a_review.md (plain words, no jargon) and stop. Do not edit any other file.
