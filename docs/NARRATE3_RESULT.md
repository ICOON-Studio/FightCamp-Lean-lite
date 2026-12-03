# NARRATE3 - the narrator, round 3: NARRATE2's open items (S597)

Worker: NARRATE3 (console). Brief: ops/research/TASK_NARRATE3.md. Page: proto/twohands/fight4.html (look A, the default).
Version line: 0.597.4 in proto/twohands/version.js. (TURNAP3's commit 21b757164 took my 0.597.4 line in with its own
version.js; my commit adds the last sentence to it.)

## The do list, item by item
1. **The chain shows the whole exchange** (narrate4.js `unitsOf`). It is built from the same log lines the strip shows: every
   punch with its result, a feint ("fake Left Hook - you fell for it" / "did not fall for it"), a step ("Step back to Long"), a
   tie-up, and the punches that never came ("Check Hook STOPPED", "Left Hook NOT THROWN", in dim grey), in order. A counter, a
   press and a fire-back are labelled ("IRON Counter: Cross -13 CRIT"), so the two Uppercuts of a press no longer read as a
   copy error. After critic round 1, each owner gets **one line**, and the YOU / IRON chip is glued to its first punch, so a chip
   never ends a line. A check counts every strip event against the chain: 0 missing over 1,852 exchanges. A WHY that names a
   punch the chain does not show: 0.
2. **NEXT carries its reason** (`leadReason`, taken from the rules' own `why`, core finish()), said from the player's side:
   "Next: Iron attacks - every punch of yours was stopped", "Next: you attack - you made Iron miss and countered", "Next: Iron
   attacks - Iron keeps the lead". "and countered" is dropped when the counter missed (critic round 1). In look A the big lead
   banner no longer repeats the reason, and the strip's end tile drops its lead-reason word ("one voice").
3. **Owner tags on the big words.**
   - The CRIT! slab reads YOUR CRIT! or IRON CRIT!, with a chip in the owner's colour.
   - The feint banner reads YOUR FEINT! / IRON'S FEINT!, with "YOU BIT" or "HE DID NOT BITE" under it.
   - A knockdown reads IRON IS DOWN! / YOU ARE DOWN!.
   - All of them stay on the edge away from the booth (his mark 2). Since the booth now waits for the first punch, the far edge
     is read from the exchange's attacker (`nside()`).
   - HITS and CRIT! moved down (top 330 / 376) so they clear IRON'S PICKS on that edge (critic round 1).
4. **RPG numbers kept, each beside a reason.** For example:
   - "Iron picked the right answer - a slip beats straight punches, and your Jab is straight (it works 54% of the time)"
   - "Iron blocked high and your punches went to the head - right into the block (it stops 88% of each)"
   - "The Check Hook got through, and its 17% crit chance came up"

   A wrong "hard range ... only 76%" line was caught in the first page run and fixed. A step back that made his punches fall
   short or miss now gets the credit ("You stepped back to Mid - the Jab lost its reach and missed"). A WHY never repeats word
   for word in a round: a repeat gets a second wording.
5. **IRON'S PICKS no longer crowds the right booth.** In look A, his picks sit on the edge away from the booth. The left top is
   free, because look A hides the ringside line. With that space free, the booth starts at y 244 and may run to y 744, so the
   NEXT line with its reason is never cut. Film 1 showed it cut at the old height.
6. **FEINT smear** (fx.js `ghost` look only; `chev` untouched). The two outline copies that slid in from +-260 px and were
   clipped ("NTFEINT!EINTI") are gone, and so is the flicker. Now one word slides in from its own edge, blurred, and settles.
7. **Films hold like a player** (ops/previews/s597_narrate3/narr_play.py):
   - 4 s on every result button.
   - 2.5 s of reading before each pick.
   - The page also holds the last exchange's result 4 s before the bell's story, and holds the round story 4.5 s when his next
     exchange follows in the same batch (critic round 1: it was up 1.5 s).
   - The booth keeps the last result, or the round story, on screen while you choose, until the first punch, feint or big beat
     of the new exchange. Before, his opening step wiped it.

## Checks
- `node ops/previews/s597_narrate3/narrate4_check.mjs`: 91 bouts, 1,852 exchanges, 201 rounds. Repeats in a round 0, bad
  lines 0, no why 0, thrower not first 0, player called by name 0, chain missing an event 0, NEXT without a reason 0, WHY naming
  a punch not in the chain 0 -> **NARRATE3 CHECK PASS**. It adds three bars to NARRATE2's check.
- Page runs (narr_play.py, headless Edge, look A, fast): 24 + 21 + 20 + 17 = **82 bouts, 0 console errors, 0 voice repeats in a
  round**. The real-speed film runs also had 0 errors.

## Critic (fresh, claude-opus-5-5, 2 fps, tools/video_critic_frames.py, the same critic_brief_a.md)
| round | film | what | why | sofa | in the way | OVERALL |
|---|---|---|---|---|---|---|
| NARRATE2 r2 | narrate2_film_a2 | 7 | 6 | 6 | 7 | 6.5 |
| 1 | narrate3_film_a2.mp4 (100 s) | 6 | 6 | 6 | 6 | **6** |
| 2 | narrate3_film_b2.mp4 (163 s, the bell and round 2 in) | 7 | 7 | 6 | 7 | **6.5** |

Round 1 claims I checked on the frames:
- **"6 s gap between a punch landing and its words" (00:13-00:19):** the fight picture itself stalls. Both men hold one pose
  for about 5 s and the strip tile stays at "...". The narrator only speaks after a picture has played (owner rule). This is
  the scene player, outside this task's files. **Open**, for the page / animation owner.
- **WHY and round story gone in 1.5 s:** true. His next exchange's opening step redrew the booth, and a bell in the middle of a
  batch had no hold. Fixed (item 7).
- **"Iron made you miss and countered" while the counter missed:** true. Fixed.
- **Same WHY twice; the step back not credited; "the dice said no":** true. Fixed.
- **Chip at a line end; "FEINT bit" jargon; two Uppercuts:** true. Fixed (item 1).
- **HIT words over IRON'S PICKS:** true. Fixed (item 3).
- **"NEXT: IRON AT..." cut at the right edge:** I measured the banner at rest on the page: x 1229-1880, inside the screen. The
  film caught it mid-slide. That is the `chev` look (HUDC2's), so I did not touch it.

Round 2 claims, and what I did:
- **"The booth shows the previous exchange while the next one plays (1.5-3 s)":** this is the round-1 fix working as designed.
  The last result stays while you choose and while his steps play, then switches at the first punch. The two critics pull in
  opposite directions. Pinning one rule (switch at the first punch) is the honest middle. **Open**, a taste call for him.
- **"Pin the booth to the left for the whole fight":** this goes against his pick A (the slabs on the acting man's side). Not
  done.
- **"The strip is still small" (240x200 chips, 10 px roll lines):** the bottom strip is HUD work (HUDC2's look), not the
  narrator. **Open.**
- **Guard break: the headline said "breaks your guard" while the chain said "Uppercut blocked":** true. Fixed after round 2:
  the chain now says "Uppercut blocked, GUARD BROKEN" and the WHY says why the guard broke. Not re-scored.
- **"Picked the right answer" opening a WHY where the answer failed:** true. Fixed after round 2 (the result first: "Your Body
  Jab beat the odds - Iron's slip was the right answer and stops it 54% of the time"). Not re-scored.
- **Two wordings for one rule ("crits more" / "costs double"):** fixed, one wording.
- **"Iron attacks" four times at once** (the top tag, the banner, the WHY line, the button): in look A the banner now carries
  only the title. The top tag and the button are HUD pieces. **Open.**
- **Tiredness never given as a reason when he is at stamina 0-1:** partly. Tired misses say it; a failed slip or block on a
  tired man does not yet. **Open.**
- **Secondary text 16-22 px** (LAST 24 px now, the strip's damage caption, END OF ROUND lines, PICKS): the LAST line and the
  NEXT line were raised. The rest are HUD lines. **Open.**

## Films and files
Films, stills and critic files are in ops/previews/s597_narrate3/ (git-ignored, so they stay on the PC):
- narrate3_film_a.mp4 (first cut), narrate3_film_a2.mp4 + .critic.md (round 1)
- narrate3_film_b.mp4 (after the fixes, before the edge fix), narrate3_film_b2.mp4 + .critic.md (round 2)
- narrate4_check.mjs, narr_play.py, narr_film.py, critic_brief_a.md

Work files are in E:/FightCamp/wt_tmp/NARRATE3. Changed: proto/twohands/narrate4.js, fight4.html (narration hooks, big-word
owner tags and placement, the bell hold), fx.js (`ghost` only), version.js.

## Verdict
The bar is 7. The critic gave 6 in round 1 and 6.5 in round 2 (what 7, why 7, sofa 6, in the way 7), and the brief allows 2
rounds, so the bar is not met. All 7 do-list items are built and checked: 0 errors over 82 page bouts, and the check passes with
three new bars. What holds the score under 7 is mostly outside the narrator:
- the bottom strip's size (HUD)
- the scene player's 5 s stall on a counter
- the repeated "Iron attacks" in the top tag and on the button

One trade-off is left for him to decide: should the booth keep the last result while he picks (round 1 asked for it), or
switch the moment the next exchange opens (round 2 asked for that)?

NARRATE3 BLOCKED: critic overall 6.5 after the 2 allowed rounds (bar 7; what 7, why 7, sofa 6, in the way 7). All 7 do-list items are built and checked (0 errors over 82 page bouts, NARRATE3 CHECK PASS); what is left is the strip size (HUD), a 5 s scene stall on counters, the repeated "Iron attacks" HUD pieces, and one taste call (hold the last result while he picks, or switch at once).
