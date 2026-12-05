# ARTSSCOPE1 - one page for the owner from CARDBATTLER1: what we take from the card battlers, every art as a deck, the progression, fighters by origin (S601)

Kind: design merge (documents and one drawn page; no game file, no probe, nothing switched on).
Model: claude-opus-5-5.
Discipline: lead systems designer of a combat-sports card game inside a management game.

## The owner's words (5 Dec 2026) - the page answers each clause, in his order
"assign a research on the rules of these https://steampeek.hu/?tagid=831149 , consider rules/synergies/mechanics what we can take
from each , does it add fun,will the player understand it and immerse him, how would it fit us , would it solve any balance issue ,
will it blend with later mma addition ? scope it for all possible arts like sambo,karate,judo,wrestling,bjj etc and maybe that can
also help us improve the full progression design . i also would like to have fighter uniqueness/customised depending on their
origin (dagestanis,asians,brazilians,americans etc)"

## Read (whole, in this order)
1. ops/research/TASK_CARDBATTLER1.md (the brief the seats got: the game today, the known balance troubles).
2. The answers: ops/research/CARDBATTLER1_JOHN.md (Part A, the games - a summary; if ops/research/CARDBATTLER1_JOHN_FULL.md
   exists, it is his full report: use it), CARDBATTLER1_KALLI.md (Part B, the arts + progression), CARDBATTLER1_MARIA.md (Part C,
   origins), CARDBATTLER1_DOLA.md if it exists.
3. Ours, to build on and to check the seats against: docs/SYNERGY1_SHORTLIST.md (the first set waits on his Q-S294-399: The Opening,
   Make Him Pay, The Jab Clock), ops/research/IRONREAD1_IRONBOUND_SYNERGIES.md, CARDREF1_REFERENCE_GAMES.md, CARDREF2_MARTIAL_ARTS.md,
   PROGRESSION_SCOPE_S597.md + docs/PROGRESS4_RESULT.md (a +1 stat step on one card does not show; an upgrade is stamina or moves a
   family), DEFENCE_SCOPE_S600.md (habits to read), docs/LOCK1A_RESULT.md (the clinch, the tired bot, crits), CLAUDE.md "How we
   work" 4 (scope: boxing first, MMA later, a test club with a BJJ fighter) and ops/research/PUNCHERS_CHANCE_PLAN_S599.md (the
   approved order: lock the boxing fight -> fighter scale-up -> 2-hour .exe -> strangers).
Run `python ops/Tools/prior_research.py <words>` for anything a seat claims that we may have measured already; where a seat's
claim contradicts a measurement of ours, ours wins and the page says so.

## Decided by Claude
- The seats' sources are NOT verified: open at least the source of every rule the shortlist leans on and mark each row
  [checked] / [seat's word]. A rule you cannot confirm stays out of the top list.
- No FUN number anywhere (owner S596: fun is rated after it is played). Each idea gets: what moment it makes in a real ring, would
  a first-time player read it from the screen, BALANCE trouble it answers (name ours), DEPTH it adds, does it carry to grappling
  and MMA, what it could break, the smallest bot test with its bars.
- Nothing here jumps the approved order. The page sorts every idea into: (1) fits the boxing lock NOW (joins the synergy first
  set or replaces part of it - say which, and why), (2) the fighter scale-up / progression (step 2), (3) the arts and MMA
  (after the 2-hour .exe), (4) origins (say the earliest step it can enter cheaply: for example one trait and one card family on
  the fighter profile at scale-up), (5) leave.
- One shared skeleton for all arts (Kalli part 2) is drawn ONCE: the states every art uses, which art adds which, where they
  collide. Say what the boxing fight must NOT hard-code today so the arts can arrive later (this is the only thing that may
  touch the current build, and only as a list for Claude).
- Origins are TRAINING TRADITIONS (schools, regions, gyms), never a people's nature; fighters are fictional. Six pilot kits, each
  worth about the same, each naming what it gives up. Plain respectful wording (Maria part 5).

## Deliverables
- docs/ARTS_SCOPE_S601.md: his clauses answered in his order; the sorted table; the shared skeleton; the six pilot origin
  kits; the progression changes proposed against PROGRESSION_SCOPE_S597 (before -> after, three lines each); a table of every MENU
  each kept idea would appear on and what it is wired to; open questions for him that are TASTE or SCOPE only (at most four, each
  with 2-3 options and your recommendation first).
- docs/artsscope1/shortlist.html + shortlist.png (1920x1080, python tools/render_mockup.py): ONE picture he can read in a minute:
  the top ideas as cards (a name, at most four plain facts, where it enters the plan), the arts on one skeleton, six origin
  kits. Our own look (dark HUD, no glow, plain menu words, "gym" not "club"). Open the PNG with the Read tool and fix what is
  cut or unreadable before you finish.
- No second document, no brief for the next step: Claude writes those after his pick.

## Feedback loops
None switched on: a merge of research. For every idea the page keeps, name ITS loop and cap in one line (for example: a comeback
mechanic -> the man behind wins more -> leading is worth less -> cap: once a bout, and the leader's win share stays 60%+).

## OWNED FILES
docs/ARTS_SCOPE_S601.md, docs/artsscope1/ (new). Nothing else. Work in the main checkout E:/FightCamp/Lean; commit by
pathspec (git commit -- <files>), push to main (documents only). Nothing opens on the monitors: images with the Read tool only.

## Test command
python tools/render_mockup.py docs/artsscope1/shortlist.html docs/artsscope1/shortlist.png

## Contract
- OWNS: docs/ARTS_SCOPE_S601.md, docs/artsscope1/shortlist.html, docs/artsscope1/shortlist.png
- RED_TEST: tests/fight4_rules_match_test.gd
- REGRESSION: tests/fight4_rules_match_test.gd
(A document round: no game file is edited, so the match test only has to stay as it is.)
- VISUAL: docs/artsscope1/shortlist.png opened by the worker, then by Claude

## Prior research
CARDREF1, CARDREF2_MARTIAL_ARTS, IRONREAD1, SYNERGY1 (five seats) + shortlist, PROGRESSION_SCOPE_S597, PROGRESS2-4, DEFENCE5,
LOCK1A, topics/takedowns_throws.md, COMPETITION_RULESET_RESEARCH.md. This page follows their verdicts; it reopens none.
## What would a human do?
A lead designer back from a genre study writes one page for the studio head: what we steal, what it costs, when it enters, and
what we decide today - not forty pages of notes.
## Prefab check
The seats' answers and our own studies are the material; tools/render_mockup.py and the look of docs/synergy1/shortlist.html.

## Acceptance
Every clause of his message answered in order; every kept idea sorted into the plan with its bot test, loop and cap; sources
marked; the PNG opened and readable; at most four questions for him. Print ARTSSCOPE1 DONE or ARTSSCOPE1 FAILED: <reason>.
