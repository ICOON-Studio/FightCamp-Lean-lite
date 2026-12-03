# NARRATE5 - the narrator booth's words: one subject, the whole chain, a NEXT that says what decided it (S597)

Kind: build (web narrator). Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: NARRATE4 (docs/NARRATE4_RESULT.md) built every item - no freeze (longest still 7.1 s -> 1.16 s), "attacks" once, both men
in the strip, the glove lead, the holo - and the critic stayed at 6.5 twice (bar 7) on the BOOTH'S TEXT only (what 7, why 6,
sofa 6, in the way 7). His asks behind the narrator: "improve the narration ... the strip is too small and yo do not have
narrator"; his pick A (the slab on the acting man's side, Q-S294-373 / NARRATE2).
Read first: ops/research/WORKER_S566.md, this brief, docs/NARRATE4_RESULT.md ("What would reach 7"), NARRATE3_RESULT.md,
ops/previews/s597_narrate3/critic_brief_a.md, ops/previews/s597_narrate3/narrate4_check.mjs.

## Do (the critic's list)
1. The chain is built from the SAME events as the WHY and lists every defence the player picked (a slip that failed, then the
   tie-up) - a WHY never names a defence the chain does not show (add this bar to narrate4_check.mjs: 0).
2. One subject per headline ("YOUR CHECK HOOK STOPS HIM", never "IRON WINS IT 16-6 - YOUR ..."); the tally as "Damage: you took
   16 - Iron took 6", never a score-like "16-6".
3. NEXT says what decided it, from the rules' own reason, and is never contradicted by the result; on the round's last
   exchange it reads "NEXT: THE BELL" (add a check bar: a NEXT that contradicts the result = 0).
4. The booth clears to a one-line LAST the moment a new exchange starts (no 0.5-1 s lag); the round story leaves when round 2
   starts (today it stays 13 s).
5. SIDES: keep his pick A (the slab on the acting man's side). The critic's "pin it to one side" is a taste call for him: do
   NOT change it. Make the jump calmer instead (a 150 ms slide, the edge colour marks who acts).
6. A 24 px floor for every line in the booth (LAST, TOTAL, the damage line, IRON'S PICKS), nothing cut at 945.

## OWNED FILES
proto/twohands/narrate4.js, the booth's CSS in fight4.html (only the narrator rules), version.js, ops/previews/s597_narrate3/
narrate4_check.mjs (new bars), docs/NARRATE5_RESULT.md, ops/previews/s597_narrate5/. Not f4_strip.js / fx.js / cardface.js /
fight4_hud.js beyond the booth (CARDFACE4 may run beside you on the cards: do not touch card files), no rules change.
MAIN HOLDS SHARPMEN1's UNCOMMITTED 1024-px PICTURES (assets/fight4/men, proto/twohands/img) until it ships: work, test and
film in your own clean worktree off main (git worktree add --detach E:/FightCamp/wt/<you> main, then
ops/Tools/seed_godot_cache.ps1 -Worktree <it>), never commit those paths.
Commit by pathspec (git commit -- <files>).

## Then
narrate4_check PASS with the two new bars, 0 console errors over 20 page bouts (1920x1080 and 945), a real-speed film and ONE
fresh critic with critic_brief_a.md: 7+ on all four (no fun score, owner rule S596). Tell the main session to push the site.

## Prior research
NARRATE1-4 results; memory feedback_effects_not_text_s593 (moments are effects, the booth carries the words).

## What would a human do?
A TV booth says one thing at a time with one subject, and the score bug never doubles as commentary.

## Prefab check
None: our own narrator.

## Feedback loops
None: words beside the fight; the rules never read them.

## Acceptance
Check PASS (with "WHY names an unseen defence" 0 and "NEXT contradicts the result" 0), 24 px floor, 0 errors, critic 7+ on all four.
