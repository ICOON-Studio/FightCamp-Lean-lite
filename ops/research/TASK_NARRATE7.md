# NARRATE7 - the WHY comes from the rules, not from the log: audit first, then the narrator (S597, METHOD change)

Kind: audit + build (web narrator, then the .exe copy follows). Model: claude-opus-5-5. Discipline: boxing (fight4).
Why: two critic rounds red on the same items. NARRATE5: WHAT 7 / WHY 6 / SOFA 5 / IN THE WAY 7 = 6. NARRATE6 (v0.597.10, film
narrate6_film_a.mp4, critic docs/narrate6/NARRATE6_CRITIC.md): WHAT 7 / WHY 5 / SOFA 5 / IN THE WAY 7 = 6 (bar 7). The critic's
finding is a METHOD finding, not one defect (CLAUDE.md item 8): narrate4.js GUESSES the cause from the event log after the fact,
so the WHY repeats what happened ("nothing covered the Left Body Hook") or names the wrong cause (a slip beat the jab and gave a
free counter - the WHY never says it; tiredness never named although stamina ran 3 -> 0). And the compact booth (most of the
film) measured ~16 px capitals at 1080 although NARRATE6 reported body 30 px: the size claim and the film disagree.
METHOD (from now on, for the narrator in both homes): the rules engine records WHAT DECIDED each exchange - a `cause` record
written where the roll is made (fight4_rules.mjs resolve: the defence that beat the punch type and the rule behind it, the counter
it opened, the feint read, the range that fell short, tiredness <= 3, hurt / tie-up, the crit roll) - and the narrator only words
that record. No new heuristic layer in narrate4.js that reads the log to guess causes.
Read first: ops/research/WORKER_S566.md, this brief, docs/narrate6/NARRATE6_CRITIC.md (THE LIST TO 10/10 = your spec, items
1-19), docs/NARRATE6_RESULT.md, proto/twohands/narrate4.js, narrate_css.js, core/fight4_rules.mjs (resolve), the NARREXE1 port
(scripts/rules/fight4/F4Narrate*.gd: it mirrors narrate4.js; tell the main session what it must re-sync).

## Do
1. AUDIT FIRST (no code change): 50 bot bouts (seed 4242+), every exchange: the WHY narrate4.js writes v the cause read from the
   rules' own trace (instrument resolve in a copy). Table: right / empty ("got through") / wrong, per cause kind. And the booth's
   real rendered sizes in the DOM at 1920x1080 in compact and enlarged modes (getComputedStyle font-size + measured cap height of
   each line kind), against the critic's 16 px. Write docs/narrate7/AUDIT.md with both. This is the evidence the fix answers.
2. The `cause` record in fight4_rules.mjs (and its port F4Rules.gd - the JS/GD 0-diff match test must stay 0 diffs: the record
   is extra output, it changes no roll). Priority when several apply (the critic's order): defence beat the punch type > counter
   after a miss / slip > feint > range > tiredness (<= 3, named man) > hurt / tie-up > crit odds.
3. narrate4.js words the record: the first failure in the chain is explained; NEXT in the third person with the winner's name;
   the headline follows the net result ("IRON WINS IT 16-6", "EVEN TRADE 7-7"), the hero punch as its subtitle; "not thrown"
   lines collapsed into one; at most 5 log lines + 2 WHY lines (the rest in the strip / a details toggle); a one-line WHY at the
   hurt choice BEFORE he clicks; the round story = one pattern, one turning point, one plan.
4. SOFA: body >= 28 px, headline >= 40, notes >= 22 at 70%+ opacity, in EVERY mode (compact too) - proven by the DOM measure, not
   by the CSS file. Pay for it by cutting text (item 3).
5. IN THE WAY: the big moment words in a reserved zone, clamped 48 px inside the screen; hover panels above the booth or hidden
   while it is up; the booth in one place; the old strip cleared on a new exchange / round; the scoreboard waits for the bell.
   Moment words and the slab belong to HUDC4's files on the .exe: on the web only fx.js / fight4.html lines you need; say each.
7. HIS ANSWER (Q-S294-377, 4 Dec, asked "keep the last result on screen while you pick your next move?"): "find a way to popup
   a modal for full history or bigger context at least". A HISTORY button on the booth (and the H key) opens our styled modal over
   the fight: every exchange of the bout so far, newest first, each its headline + the WHY (the cause record) + the damage both
   ways, the round story at each bell; ESC / the button closes it; it never opens by itself. Web first; the .exe copy is
   NARREXE1's (say what it must add).
8. Re-run the audit table after: right >= 90%, empty 0, wrong <= 5%.

## OWNED FILES
proto/twohands/narrate4.js, narrate_css.js, core/fight4_rules.mjs (the cause record only), scripts/rules/fight4/F4Rules.gd (the
same record only), fight4.html (booth lines only), version.js, docs/narrate7/, docs/NARRATE7_RESULT.md, ops/previews/s597_narrate7/.
Pull main first (HUDC4 and KICKFIGHT1 may touch fight4_rules.mjs / fx.js: merge, never overwrite). Godot only through
`python ops/Tools/godot_slot.py run --who narrate7 -- <cmd>` (the match test; never with timeout). Nothing opens on his monitors
(headless browser only). Own clean worktree off main. Commit by pathspec. If ArcheAge runs and RAM passes 85%, pause. Do not
push the public site. After the rules file changes: remake the watch data from a clean archive and say so.

## Then
The audit before / after, a 3-min film at 1920 like NARRATE6's (narr_film.py), frames opened by you, the match test 0 diffs, and
the critic command for the main session: `python tools/video_critic_frames.py <film> --brief ops/previews/s597_narrate3/critic_brief_a.md --fps 2 --model claude-opus-5-5 --out <film>.critic.md`
(bar 7 on all four, no fun score). Tell the main session what NARREXE1 must re-sync. DONE line.

## Prior research
NARRATE3-6 results and critics, NARREXE1 part A, CORE3 why (core3_why.mjs: an earlier cause-from-the-rules attempt - read it).

## What would a human do?
A commentator says why a punch landed because he saw the slip - he does not reread the scoresheet and guess.

## Prefab check
Our own rules engine's decision points.

## Feedback loops
None: words and layout; the record changes no roll (the 0-diff match test proves it).

## Acceptance
Audit right >= 90% / empty 0; DOM sizes meet item 4 in every mode; the match test 0 diffs; a fresh critic 7+ on WHAT, WHY, SOFA and
IN THE WAY.
