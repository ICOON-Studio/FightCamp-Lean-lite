# S621 digest (13 Dec 2026, night, Fable 5.2)

## What now works
- FIGHT2PORT3A (Arena, ten minutes): what the new fight's screen SAYS is in the game's language and equals the page on recorded
  states - scripts/rules/fight2/F2Peek.gd, F2Why.gd, F2Words.gd, F2Text.gd; tests/fight2_view_match_test.gd 16 bouts, 342 states,
  1620 card views, 4596 log lines, 0 failures; a one-word mutant reads 4. On main (d48766dff).
- The ground picture no longer switches itself off for a bout when one picture fails to arrive (P1's "empty ring"): on main,
  online (v0.609.33 republished).
- TEST 3.5 of the page is ready on branch s621_page (seven commits): eighteen things the screen did not say or said wrongly,
  from the AI players' notes; no card or number changed; port changes green; seen at 1920x1080 and phone sideways.
  docs/fight2/TEST35_S621.md (on the branch). NOT merged: P2 was still playing the page.

## Running at handover
- FIGHT2PORT3B (the screen in Godot; console worker, tab c1 of the S621 session, worktree fight2port3b).
- TOURNEY2B P2 (tab c2 of the S620 session). TOURNEY2A (Arena, bots; still pushing). The laptop bench ("Test").

## Evidence
- P1: docs/tourney2/P1/REVIEW.md - overall 6; BJJ 4 of 4 with one plan; the Boxer lost three times to the BJJ man; ten.png.
- The laptop's ladder at 200 bouts equals Arena's: docs/tourney2/bench/ladder-200.txt. Levels 1 and 4 hold; the run's level 2
  and 3 men do not (BJJ 75-80 against the Boxer, the level 3 Kickboxer 19.5 against the Boxer).
- Cursor (P3): weekly limit after ten minutes, out until 16 Dec.

## Decisions (Claude's)
- The .exe port in three steps: A the words (Arena), B the screen with the men standing in the 3D cage (worker), C the men play
  each exchange (drafted). The title gets a NEW first item; the old Puncher's Chance stays until he has played the new one.
- Page fixes while AI players play go in a side worktree and are seen on a side server (8795, proto/cardgame/serve_side.py).
- Design asks (round score, chances on my own moves, what stopping a takedown leads to, a phone layout) are NOT built: one
  ranked list for him once P2 and the tournament are in.

## His words this session
- "you can also use the laptop if you need"; "code is running on laptop"; "use the bench task session"; "i want to know why
  you cannot start a session on the laptop ?"; "why , i made a session withis name on the laptop"; "handoff now?"
