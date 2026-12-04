# MATCH32 critic A (a FRESH critic, design) - bust at the line, round 2: GO ON or STAND after every punch (31)

You are a fresh critic (Opus). Read first: ops/research/CRITIC_PACK.md (the whole game) and ops/research/CRITIC_ACCESS.md.
Nothing opens on the monitors: look at pictures ONLY with your Read tool. You have not seen any earlier review of this round: do not
look for one in docs/match32/.

THE IDEA (the owner, S597): "something like the other fun card like Αγωνια or 31"; he said "Yes, test both". Round 1 (MATCH31) probed
match-the-last-card and bust-at-the-line; this round keeps only the bust (31) and makes it a decision after EACH punch.

WHAT WAS BUILT (a copy of the rules, the live game is untouched): ops/research/MATCH32_MAP_S597.md (the rules, the numbers, the
menu table) and docs/MATCH32_RESULT.md (the measured table, with the control arms). The code: proto/twohands/tools/match31/
(fight4_rules.mjs, fight4_bots.mjs - search "MATCH32"), the probe proto/twohands/tools/match32/. The test page:
proto/twohands/fight4_match.html?v=B2 (stills docs/match32/goon_B2.png = a GO ON / STAND window, lead_B2.png = the lead hand).

Score, 1-10 each, one line why, for B2 (go on / stand):
1. DEPTH - real, repeated decisions with trade-offs; is GO ON v STAND a decision or an obvious call most of the time; can a thinking
   player beat a careless one by more than today AND more than a flat damage bonus would (the control arm F).
2. BALANCE - no dominant card, stop point or habit; "always go on" and "always stop at N" bots cannot farm it; every style pairing
   44-56; endings and knockdowns where today's are.
No FUN score (owner rule: fun is rated only after he has played it). The bar to stay is 7 on both.
Then THE LIST TO 10/10 (owner rule): every change that would take DEPTH and BALANCE to 10, most important first, each specific enough
to build and to measure with the bots. Then DRAW your 10/10: one self-contained HTML page, 1920x1080, of the GO ON / STAND moment as
you would have it, saved as docs/match32/critic_a_10.html, rendered with python tools/render_mockup.py docs/match32/critic_a_10.html.

Write your review to docs/match32/critic_a_review.md (plain words, no jargon) and stop. Do not edit any other file.
