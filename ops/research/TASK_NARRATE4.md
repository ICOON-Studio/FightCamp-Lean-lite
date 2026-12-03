# NARRATE4 - the web fight page tidy: one voice for "who attacks next", no freeze on counters, nothing over the men (S597)

Kind: build (web fight page). Model: claude-opus-5-5. Discipline: boxing (fight4).
START AFTER CARDFACE3 HAS COMMITTED (`git log -1 --grep=CARDFACE3`): one worker films the fight page at a time (S596 rule).
Why: NARRATE3 ended at critic 6.5 (bar 7, docs/NARRATE3_RESULT.md) on items outside its files, and HUDC2 found one more:
1. "Iron attacks" shows FOUR times at once (the top tag, the NEXT banner, the WHY line, the button) - say it ONCE (the booth's
   NEXT line with its reason); the others become a colour / icon (the button keeps its verb only: ATTACK / DEFEND).
2. The fight picture FREEZES ~5 s on a counter (both men hold one pose, the strip tile stays "..."; NARRATE3 film 1 00:13-00:19):
   find it in the page's scene player (fight4.html / fight4_layers.js / the exchange queue) - a counter scene that waits on
   something - and make it play through like any other exchange. Measure: the longest still on the fight picture over 20
   bouts, before / after (no pose held over 1.2 s except the bell and a knockdown).
3. Effect titles at y 604 sit over the men's legs (HUDC2 finding; owner rule S562: "do not put text or anything near the
   fighters"): move them to the ring corner / panel edge away from the men, as the .exe does since HUDC2.
4. The bottom strip is small (critic: ~240x200 chips, 10 px detail lines): detail lines at least 16 px, chips sized for a sofa
   (match the .exe look C strip, docs/hudc2/), nothing cut at 1080 or his 945 window.
4a. THE STRIP SHOWS BOTH MEN (owner, 3 Dec, on the .exe strip: "this is not clean at all need to show action reaction from both
   fighters"): each strip tile = one beat with BOTH men at contact (the pair frame the ring plays), one line per man in his
   colour, a move and its answer in one tile, no tooltip left open. HUDC3 builds the same in the .exe (its brief, FIRST section).
4b. THE LEAD EFFECT ON THE WEB (his mark 06, HUDC2 critic round 2 item 1): the punch-thrust's comet flies at head height and
   its painted "YOUR LEAD" hides behind the men. Make it a THROWN GLOVE in the leader's colour (~90 px), flying from the
   leader's side toward the other along the top-rope line ABOVE both heads, 3 speed lines, 0.4 s, behind the men; no ring or
   burst on anyone. HUDC3 builds the same in the .exe - same numbers.
4c. THE HOLO ON THE WEB (owner, 3 Dec evening, on a still of this page: "where is the holo ?"): the web plates show the holo
   only as a tiny badge (~60 px, its number over the figure); the .exe since HUDC2 shows a full holo figure (~110 px) BESIDE
   each plate with the HEAD / BODY rings next to it, nothing on the figure (docs/hudc2/exe_compare_a.webp, right half). Make
   the web match the .exe: same size, same place, same rings, the hurt part lit; nothing cut at 945.
   (The range tabs he also marked - LONG / MID / CLOSE left to right - are done by the main session in both homes.)
5. THE TASTE CALL (not yours, board Q-S294-377): the booth keeps the last result up while he picks, switching at the first punch (NARRATE3's
   rule). Keep it; the main session asks him.
Read first: ops/research/WORKER_S566.md, this brief, docs/NARRATE3_RESULT.md, docs/HUDC2_RESULT.md, docs/NARRATE2_RESULT.md.

## OWNED FILES
proto/twohands/fight4.html, fight4_layers.js, narrate4.js, fx.js (web), version.js, docs/NARRATE4_RESULT.md,
ops/previews/s597_narrate4/. Not cardface.js / fight4_hud.js `pcard` (CARDFACE3), not core/*.mjs (no rules change), not the .exe.
Commit by pathspec (git commit -- <files>).

## Do
1. Measure item 2 first (the still-length count over 20 bouts) and say the cause in one line.
2. Build 1-4; 0 console errors over 20 page bouts (1920x1080 and 1920x945); NARRATE3's check still PASS
   (node ops/previews/s597_narrate3/narrate4_check.mjs).
3. A real-speed film (as NARRATE3's narr_play.py) and ONE fresh critic with the same brief NARRATE3 used
   (ops/previews/s597_narrate3/critic_brief_a.md): bar 7 on all four. No fun score (owner rule S596).
4. Tell the main session to push the public test site (it builds from a clean git archive).

## Prior research
NARRATE1-3 results, HUDC2_RESULT (the .exe strip and the effect places), memory feedback_nothing_near_fighters_s562,
feedback_effects_not_text_s593.

## What would a human do?
A TV broadcast says "who has the ball" once, in one place; the picture never freezes while the commentator talks.

## Prefab check
None: our own page.

## Feedback loops
None: presentation only; the rules never read it.

## Acceptance
"Iron attacks" once on screen, the longest held pose under 1.2 s (bell and knockdown apart), no title over the men, the strip
at 16 px+, 0 console errors over 20 bouts, check PASS, critic 7+ on all four (or the plain reason and what would reach 7).
