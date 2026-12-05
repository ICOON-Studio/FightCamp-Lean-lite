# GROUNDVIEW1 - a look proof: shot -> takedown -> the ground seen from above, and one escape as a chain of right and wrong moves (S601; preparation only, nothing enters the game)

Kind: look proof (a film and a clickable page; no rule in the game changes, nothing installed).
Model: claude-opus-5-5.
Discipline: wrestling + BJJ animation (two bodies from GrappleMap) and camera direction.
Owner (5 Dec): "i want to see how you will use grapplemap for the bjj and grappling moves , also the view when the game goes to
the ground i think should go to top down with nice camera transition , my recommendation is to break down the escapes and moves
and make it so there is some sequence of right moves to revers or escape and others with worst results . Should we start working
on that and see how it looks ?"
Order (CLAUDE.md, unchanged): lock the boxing fight -> scale-up -> 2-hour .exe -> strangers; the arts come after. This is a
PROOF he can look at, prepared ahead; it touches no fight4 file.

## What exists (read S601, name it in the result)
- assets/grapplemap/graph.json: public domain, 601 positions, 1,485 recorded moves between them, BOTH bodies in every frame.
  Tags: single_leg_takedown 21, double_leg_takedown 20, sprawl 4 (14 by title), throw 15, trip 9, ankle_pick 13, stand_up 26,
  escapes 56 by title, sweeps 64, bridge 8, guard_pull 5.
- scripts/grapple/ (25 files): GrapplePlayer plays a recording on our two bodies, GrappleGraph walks the map, BeltMatch plays a
  BJJ match on it, TheatreDirector already has an "overhead" shot. tools/grapple_still.gd, tools/grapple_orbit.gd (film + measures).
- The known defect: ops/research/GRAPPLEFIX1_TABLE.md - only 9 of 47 played moves pass every bar (torso inside torso <= 3 cm,
  a limb parked inside <= 2 cm, pop <= 3 cm). The stick-figure data is thinner than our bodies.
- Stills of today (S601, ops/previews/s601_takedown/sheet.jpg): the high double (1745 -> 1748 -> 1742 -> 1741), the high
  single (1579), the sprawl render and read as the moves. "head outside" and "drive and dump" did not render by title: find by id.

## Decided by Claude (say so in the result)
1. TWO CHAINS, by transition id, each from a standing start to the mat: DOUBLE 94 -(1745)-> 578 -(1748)-> 489 -(1742)-> 490
   -(1741 land); SINGLE 61 -(1579)-> 450 -(1604)-> 451 -(1601)-> 63. A third: the shot STUFFED (96 -(984 sprawl)-> 152).
   Men, not the women of the old stills (the fight's own two boxers, MHRig), bare feet, the fight's ring floor.
2. THE CAMERA: the fight's side camera while they stand; on the shot it rises and turns over 0.8-1.2 s (eased, no cut) to a
   top-down view 0.4-0.6 m off the vertical, heads up the screen for the man on top, both bodies whole in frame with 15% margin;
   it comes back down the same way on a stand-up. No shake, no glow, no text near the fighters.
3. ONE ESCAPE TREE on the page, from the map's own edges, starting under SIDE CONTROL (or mount if its recordings pass better):
   at each step 3 choices drawn as cards - the RIGHT one moves him one position better (frame -> hip out -> guard back, or
   bridge -> roll -> on top = a reversal), a HALF one keeps him where he is and costs stamina, a WRONG one makes it worse (he
   gives the back or the arm: the top man's submission door opens). Two right steps in a row = escape; three = reversal.
   Depth 3, written as data (a JSON of position ids and transition ids), every edge a real recording. The top man gets the
   mirror tree in a later round - not this one.
4. THE BARS a chain must pass to be filmed as "good": GRAPPLEFIX1's own (torso <= 3 cm, parked <= 2 cm, pop <= 3 cm), measured
   by tools/grapple_orbit.gd's numbers on the chain. A chain that fails is filmed anyway and LABELLED with its worst number -
   the proof is honest about what the data gives. No new correction layer in scripts/grapple this round: measure, pick the
   cleanest recordings, report what an authored pass would have to fix.
5. A COUNT for the plan: of every recording tagged single / double / sprawl / throw / trip / stand_up / bridge and titled
   escape or sweep, how many pass the bars pure on our men. That number sizes the real job.

## The tree as data (Claude, S601 - start here, do not redo)
tools/groundview1_tree.py scores every position for the bottom man from the map's tags (0 caught .. 8 back on his feet) and
sorts each recorded move into right / half / wrong. On single positions no three-step tree exists (46 narrow side controls).
With `--families` (one place per standing; a card = the most complete recording between two places; a hold from a guard is
the bottom man's own attack) all three starts give THREE steps with all three kinds: docs/groundview1/tree_side_control.json
(bridge escape 987 -> turtle, 1167 -> half guard, 663 -> closed guard), tree_mount.json, tree_back.json. Still yours:
1. JOINS: a card's first position is in the same family as the last card's end, not always the same position - find the
   recorded link or pick another recording; print the join distance (tools/grapple_orbit.gd `_mismatch`).
2. WHO MOVES: some cards are the TOP man's move scored as the bottom man's choice ("step over" back -> mount, "top gets
   underhook", "darce"). A RIGHT card must be the bottom man's action; a top man's move belongs on the wrong / half side as
   what happens to him. Read each card's title and frames and fix the picks by hand where the rule cannot tell.
Every card stays a real recording. If a step lacks a kind, say which and leave that card out - never invent a move.

## His second note on the tree (5 Dec, late; his words as typed)
"show oppoenents  attack timimng or possible counter windowand feint s att? and modify the outcomes and the options for player
linking resuilts wi some attributes maybe add read bonus to long attacks". Claude's reading (say so in the result; he corrects):
1. THE TOP MAN IS SHOWN, not hidden: at each step the page shows what he is setting up (the card he will play: a pass, a mount
   attempt, a submission entry, or a FEINT of one), how many beats until it lands (a timing strip of 1-3 beats), and the COUNTER
   WINDOW - the beats in which an escape card beats it. A feint shows as an attack; it is told apart only by a read.
2. OUTCOMES ARE ODDS, NOT FIXED: right / half / wrong become the three likeliest RESULTS of a card, each with its % on the card
   (numbers first, as on the boxing cards). The % is linked to attributes, one or two a card, named on it: bridge and roll =
   strength v his weight; hip escape and guard recovery = flexibility / technique; a stand-up = cardio (stamina left); seeing a
   feint = ring IQ / the read. Use the attributes the fighter sheet already has (read scripts/rules/fight4 and Career; no new
   attribute this round).
3. THE READ BONUS ON LONG ATTACKS: the longer his attack takes to land (3 beats: a mount attempt, a deep submission entry), the
   bigger the defender's read bonus (he sees it coming: +hit % on the escape, +% to tell a feint), and the more it pays when it
   lands. Fast attacks (1 beat) give no read bonus and pay less. Put the sizes on the page as data to be probed later - this
   round is a look proof, so they are first numbers, labelled as such.
The page shows one step with all of it: his card + timing strip + window, the three escape cards with % and the attribute, and
what the same step looks like for a strong / flexible / tired bottom man (three attribute sets side by side).

## OWNED FILES
tools/groundview1_film.gd, tools/groundview1_tree.py, docs/GROUNDVIEW1_RESULT.md, docs/groundview1/ (the page tree.html, the
tree JSON, contact sheets under 300 KB each), ops/previews/s601_groundview1/ (films, not in git). NOT yours: scripts/grapple
(read only), scripts/ui/fight4, proto/twohands, assets/. Worktree: a seeded one under E:/FightCamp/wt, branch `groundview1`.
One Godot job at a time through ops/Tools/godot_slot.py, windowed only on the hidden desktop, watchdog GREEN first. Nothing
opens on the monitors: pictures with the file tool only.

## Test command
TESTS="bjj_match_test bjj_mat_test file_limits_test" JOBS=2 sh tools/run_tests.sh

## Contract
- OWNS: docs/GROUNDVIEW1_RESULT.md, tools/groundview1_film.gd, tools/groundview1_tree.py
- RED_TEST: tools/groundview1_film.gd (red on main: no film exists of a standing shot ending on the mat seen from above)
- REGRESSION: tests/bjj_match_test.gd, tests/bjj_mat_test.gd, tests/file_limits_test.gd
- VISUAL: three films (double, single, stuffed shot) with the camera move, and the escape tree's nine pictures, each gone
  through as a contact sheet at full size by you: both men whole in frame, nobody inside the other over the bars unless labelled

## Feedback loops
None in the game: nothing is wired. In the tree itself: a wrong step opens the top man's submission, which ends the tree - no
loop. A half step costs stamina and returns to the same position: cap it at two half steps, the third is forced to a choice.
One-rep trial first: ONE chain (the double) filmed with the camera move and opened as a sheet before the other films.

## Prior research
python ops/Tools/prior_research.py grapplemap takedown ground camera (run it). Followed: ops/research/topics/ground.md
(GroundGraph, event + seat + duration), topics/takedowns_throws.md (shot success 35-40%, stuffed -> front headlock / turtle),
topics/paired_holds.md (two bodies cannot be generated or bought: recorded or authored pairs only), GRAPPLEFIX1_TABLE.md,
BJJ_REALISM_S397.md, BJJ_FILM_JUDGED_S390.md (films scored 3-4: bodies inside each other was the complaint), WRESTLE_S336.md
(tie-up -> reaction -> technique -> finish), FIGHT4MMA_MAP_S591.md (standing / clinch / ground / hold and the doors).
## What would a human do?
A wrestling coach teaches the escape as "frame, hip out, knee in" and shows what happens when you turn the wrong way. A
broadcast goes to the overhead camera when the fight hits the mat because the side view hides the bottom man.
## Prefab check
GrapplePlayer, GrappleMapDB.find, TheatreDirector's overhead pose, tools/grapple_orbit.gd's measures, tools/grapple_still.gd,
the fight's own ring and two boxers (MHRig, FighterKit).

## Acceptance
The three films and the tree page; the pass count of item 5 as a table; in docs/GROUNDVIEW1_RESULT.md, in plain words: what
GrappleMap gives us as it is, which moves need an authored fix and how many, and hours per move measured on this round's own
work. `RESULT:` lines. Not merged by you. Print GROUNDVIEW1 DONE or GROUNDVIEW1 FAILED: <reason>.
