# NARRATE6 - the narrator booth: sofa sizes, cause before dice, a NEXT with its rule, nothing clipped (S597)

Kind: build (web narrator). Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: NARRATE5 (78564735a, v0.597.8; docs/NARRATE5_RESULT.md) built its list and both new check bars read 0, but the fresh critic
(docs/NARRATE5_CRITIC.md; a copy of ops/previews/s597_narrate5/narrate5_film_a.critic.md) scored WHAT 7, WHY 6, SOFA 5, IN THE WAY 7 = 6 overall (bar 7). Its "Changes
to reach 10/10" = your spec, with the decisions below.
Read first: ops/research/WORKER_S566.md, this brief, docs/NARRATE5_CRITIC.md (all four lists), docs/NARRATE5_RESULT.md, NARRATE4_RESULT.md.

## Decided (Claude, designer)
1. SOFA: headline 40 px, chain + WHY 30 px, LAST 24 px, nothing under 22 px at 1080; the booth ~640 px wide, 3 WHY lines before any
   shrink; every booth block on a 75%+ panel (IRON'S PICKS too). Strip: the outcome word 26 px; "rolled 95, needs <=90" moves to
   hover. Bell: round story 30 px, the corner summary 24 px with one highlighted takeaway.
2. WHAT: one punch per line, each with its man's chip (no "." run-ons); the defence choice first, labelled ("IRON defends: TRADE");
   a not-thrown punch gets a muted line; each jargon word glossed once a fight in grey (Press, Trade 2nd, Feint); the headline
   freezes at the exchange end on the biggest punch with its number, and the WHY talks about that same punch.
3. WHY: cause first ("[what he chose] + [what it beats / loses to] -> result"), the % in a grey second line or dropped; NEXT names the
   lead rule ("NEXT: IRON ATTACKS - the bigger punch takes the lead"), TIRED / 3-IN-A-ROW as the second reason; when his picks
   explain it, say the read ("Iron has traded 6 of 10 - a feint or a body shot answers it"). Fix the two wordings the critic quotes.
4. IN THE WAY: crit / moment words 48 px from every edge, the booth drawn as fixed screen UI outside the punch zoom; a 24 px gap
   to the card tray (cut WHY to 3 lines when the hand shows); the round story holds 8 s or until a click; no round-2 play-by-play
   while the corner screen is up.
5. SIDES STAY HIS PICK A (the slab on the acting man's side, Q-S294-373): the critic's "one fixed place" is a taste call he made.
   Keep the 150 ms slide and a 32 px margin on both edges.
6. FILM AT 1920x1080 (NARRATE5's was 960 wide, so the critic had to guess sizes): full-size frames, and print the measured px of
   each line kind in the result.

## OWNED FILES
proto/twohands/narrate4.js, the booth / strip-text CSS in fight4.html (narrator rules only), f4_strip.js (text sizes + hover only),
version.js (take the next free number: CARDFACE4 also wrote 0.597.8 - check `git log -1 -- proto/twohands/version.js`),
ops/previews/s597_narrate3/narrate4_check.mjs (size bars), docs/NARRATE6_RESULT.md, ops/previews/s597_narrate6/. Not card files
(cardface.js), not fx.js, no rules change. Your own clean worktree off main (main holds SHARPMEN's uncommitted pictures).
Commit by pathspec (git commit -- <files>). Do not push the public site: tell the main session.

## Then
narrate4_check PASS (its bars + a size bar: no booth / strip line under 22 px measured in the DOM), 0 console errors over 20 page
bouts at 1920x1080 and 20 at 1920x945, a real-speed film at 1920x1080, and print for the main session:
`python tools/video_critic_frames.py <film> --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5
--out <film>.critic.md`. Bar 7 on all four (no fun score, owner S596).

## Prior research
NARRATE1-5 results and critics; memory feedback_effects_not_text_s593, feedback_nothing_near_fighters_s562.

## What would a human do?
A TV booth uses big type for one line, says why before the stats, and never talks over the replay.

## Prefab check
None: our own narrator.

## Feedback loops
None: words beside the fight; the rules never read them.

## Acceptance
Check PASS with the size bar, 0 errors over 40 bouts, the film at full size, a fresh critic 7+ on all four.
