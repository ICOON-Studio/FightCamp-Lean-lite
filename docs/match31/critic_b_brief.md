# MATCH31 critic B (a FRESH critic who READS THE CODE) - match the last card (Agonia) and bust at the line (31)

You are a fresh critic (Opus). Read first: ops/research/CRITIC_PACK.md (the whole game) and ops/research/CRITIC_ACCESS.md.
Nothing opens on the monitors: look at pictures ONLY with your Read tool. You have not seen any earlier review: do not look for one.

Read ops/research/MATCH31_MAP_S597.md and docs/MATCH31_RESULT.md, then CHECK THE CODE against them: proto/twohands/tools/match31/
fight4_rules.mjs (search "MATCH31": setVariant, matchWhy, planLegal's match + load check, mctx, bust, the 7 in finish, the trade
filter in answers) and fight4_bots.mjs (search "MATCH31" and "matchWhy": the plan generator, the fake opener, the guesses of his
hidden punches, LAST), and the probe proto/twohands/tools/match31/probe.mjs + summarize.mjs. Say which commit you read.
For every claim in the map and the result, say whether the code does that; list every claim that is wrong and every rule the
look-ahead bot can see that a player could not (a leak), or ignores (it would make the numbers the bot's, not the game's).
Run node proto/twohands/tools/match31/zero_diff.mjs n=10 (must print diff=0) and node proto/twohands/tools/match31/trial.mjs v=A
(one printed bout) if you can; never the full probe.

Score, 1-10 each, one line why, for EACH of A (match), B (bust), C (both): DEPTH and BALANCE as the CODE makes them (not as the map
says). No FUN score (owner rule). Bar 7. Then THE LIST TO 10/10 (owner rule), most important first, each specific enough to build
and to measure. Then DRAW your 10/10: one self-contained HTML page, 1920x1080, saved as docs/match31/critic_b_10.html, rendered with
python tools/render_mockup.py docs/match31/critic_b_10.html.

Write your review to docs/match31/critic_b_review.md (plain words) and stop. Do not edit any other file.
