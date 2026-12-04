# MATCH32 critic B (a FRESH critic who READS THE CODE) - GO ON or STAND after every punch (31), round 2

You are a fresh critic (Opus). Read first: ops/research/CRITIC_PACK.md (the whole game) and ops/research/CRITIC_ACCESS.md.
Nothing opens on the monitors: look at pictures ONLY with your Read tool. You have not seen any earlier review of this round: do not
look for one in docs/match32/.

Read ops/research/MATCH32_MAP_S597.md and docs/MATCH32_RESULT.md, then CHECK THE CODE against them: proto/twohands/tools/match31/
fight4_rules.mjs (search "MATCH32": setVariant / VARIANT_TUNE.B2, goOpts, goCap, bustOdds, bust(G, id, after), the window in advance(),
'go' and 'stand' in react(), the band and the lead in finish(), the carry in setLead / odds, the controls flatLead and tradeF) and
fight4_bots.mjs (search "MATCH32": the quick rule for 'goon', reactFilter, LAST.gvals, meterLead / meterReact), and the probe
proto/twohands/tools/match32/probe.mjs + summarize.mjs. Say which commit you read.
For every claim in the map and the result, say whether the code does that; list every claim that is wrong and every rule the
look-ahead bot can see that a player could not (a leak), or ignores (it would make the numbers the bot's, not the game's).
Check in particular: the damage bonus reads the planned load only (a miss never raises the next punch's damage); the bust % on the
page is the number the bot's quick rule reads; the depth meter's standard error is a paired difference and under 0.5.
Run node proto/twohands/tools/match31/zero_diff.mjs n=10 (must print diff=0) and node proto/twohands/tools/match32/trial.mjs n=2
(one printed bout) if you can; never the full probe.

Score, 1-10 each, one line why, for B2: DEPTH and BALANCE as the CODE makes them (not as the map says). No FUN score (owner rule).
Bar 7. Then THE LIST TO 10/10 (owner rule), most important first, each specific enough to build and to measure. Then DRAW your 10/10:
one self-contained HTML page, 1920x1080, saved as docs/match32/critic_b_10.html, rendered with python tools/render_mockup.py
docs/match32/critic_b_10.html.

Write your review to docs/match32/critic_b_review.md (plain words) and stop. Do not edit any other file.
