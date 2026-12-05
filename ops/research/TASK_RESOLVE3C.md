# RESOLVE3C - a fresh critic on the beat screen after round 3 (S600)

Kind: critic round (reads stills and the page; changes no game file). Model: claude-opus-5-5. Discipline: AAA UI / UX designer
for card battlers and fighting games, who has never seen this screen before.
Read first, whole: `ops/research/CRITIC_PACK.md` and `ops/research/CRITIC_ACCESS.md` (the whole game and where its real screens
are). Do NOT read `docs/resolve2/critic_review.md`, `docs/RESOLVE3_RESULT.md` or any earlier score before you have written your
own scores: a critic who knows the last score repeats it.

## The owner's words
On the headline "IRON WINS IT - 5 TO 3 DAMAGE": "what does that mean". On pop-ups in general: "you do not need to spell
everything out for the player". On effects: "deckbuilding games have a tone of effects the do not use the text like that". On
readouts: "i told you do not put text or anything near the fighters". No glow anywhere. He is a player of 40 years, not a
developer: every word on the screen must be plain.

## What to judge
The BEAT SCREEN of the card fight: what the player sees while an exchange plays out and when it ends - the headline (who did
more damage), the one-sentence Why, the strip of beats along the bottom, the punch card striking the answer card, the number
flying to the body figure, DECIDED IT, DOWN, a feint, a blocked punch, a punch not thrown.
Stills, both homes, at 1080 and at 945 high (open every one with the file tool): `docs/resolve3/exe1080_*.jpg`,
`docs/resolve3/exe945_*.jpg`, `docs/resolve3/web1080_*.jpg`, `docs/resolve3/web945_*.jpg`, `docs/resolve3/web1080_film_sheet.jpg`.
The page itself: `proto/twohands/fight4.html` (serve the folder with `python -m http.server` on a free port and drive it with a
headless browser ONLY; nothing opens on the monitors).

## What to deliver: `docs/resolve3/critic_review.md`
1. A score out of 10 for CLARITY (can a first-time player say who won the exchange, by how much and why, in two seconds?) and
   one for DEPTH OF INFORMATION (does the screen give what the next decision needs, and nothing more?). NO fun score: nobody
   has played this round. The bar to stay is 7.
2. Per still: what a first-time player would misread, what is cut, covered or overlapping (name the still and the place), what
   is said twice, what words are not plain.
3. Which options or readouts the screen is MISSING, which are USELESS, and what each change would do for the player.
4. Where the two homes disagree (the .exe is the product; the page is the prototype).
5. THE LIST TO 10: the concrete changes that take it to 10/10, most important first, each specific enough to build (which
   element, where, what words, what size).
6. DRAW YOUR 10/10: `docs/resolve3/critic_10.html`, a 1920x1080 page, rendered with
   `python tools/render_mockup.py docs/resolve3/critic_10.html` to `critic_10.png`; open the png and fix what is cut before you
   finish. Link it in the review.

## OWNED FILES
docs/resolve3/critic_review.md, docs/resolve3/critic_10.html, docs/resolve3/critic_10.png. Nothing else changes.

## Test command
None (no game code). `git status` must show only the three files.

## Contract
- OWNS: the three files above
- RED_TEST: none
- REGRESSION: no file under proto/, scripts/, tests/, assets/ changes
- VISUAL: critic_10.png opened by you, nothing cut at 1920x1080

## Prior research
`python ops/Tools/prior_research.py beat screen headline play-by-play` AFTER your scores are written, to check your list
against what was already tried (NARRATE1-7, RESOLVE1-3); say which of your items repeat an earlier one that was built.

## What would a human do?
Watch one exchange with the sound off, say out loud what happened, then check the screen said the same thing in fewer words.

## Prefab check
Nothing to fetch. Reference games for the pattern are in `ops/research/CARDREF1_REFERENCE_GAMES.md`.

## Feedback loops
None: a review changes no rule and no number.

## PC rules
No Godot. Nothing opens on the monitors: pictures with the file tool, the page headless only. CPU under 84 C.

## Acceptance
The review with two scores, the per-still notes, the list to 10 and the drawn 10/10; committed by pathspec and pushed on branch
resolve3c (off origin/main), NOT merged. End with RESOLVE3C DONE or RESOLVE3C FAILED: <reason>.
