# TASK F2LAYOUT1 - the new fight's screen in the new layout, on the web page (S622)

Kind: screen build (the web test page; the .exe follows in F2LAYOUT2 with this page as its spec). No rule, card or number changes.
Model: claude-opus-5-5. Discipline: game UI.
Seat: one Claude console worker, worktree E:\FightCamp\wt\f2layout1, branch f2layout1 (cut from main). Commit by pathspec after
each numbered step, push the branch, never merge, never touch E:\FightCamp\Lean or main.

## Why (the owner, 13 Dec, word for word)
- On a drawing of the fight screen: "whole thing needs redisgn the fight scene needs to be a lot bigger and the other panels
  reorganised".
- On the new layout drawn for him (docs/fight2/layout2/turn.png, ground.png): "build it but some things may need rearranging ,try
  to overlap anything and th fight is clear". Read as: NOTHING OVERLAPS, and the fight (the two men) stays CLEAR. You may
  rearrange; you may not cover the men or lay one panel over another.
- "the holo with head,body,legs is gone for good ?" ... "Yes, bring it back".

## Read first
- docs/fight2/layout2/ (turn.png, ground.png with the file tool; layout.css / layout.js are a drawing's code, a starting point
  for sizes and placement, not the page's code).
- docs/fight2/LEAGUE_S622.md, "THE SCREEN (what was never printed)" 7 to 12: what four agents who played it asked the screen to say.
- ops/research/agent_league/fight2/Fable_ten.png, Opus_ten.png, Sonnet_ten.png and ops/research/agent_league/fight2b/Agy_turn.png,
  Agy_answer.png (Agy's were designed blind): how others placed the same things. Take what is good; the owner's layout wins.
- proto/mmaduel/fight2/web/ (index.html, fight2.css, hud.mjs, app.mjs, scene.mjs, screens.mjs, run.mjs) and
  proto/twohands/f4_holo.js (`holoFig`, `HOLO_CSS`: OUR holo - the bought muscle figure, a lit part tinted, never a figure drawn
  from shapes, no glow; proto/mmaduel/web/holo.mjs shows how a page loads it).
- docs/fight2/TEST35_S621.md (what the page says today and why: do not lose any of it).

## Build (proto/mmaduel/fight2/web only)
1. THE FIGHT IS THE SCREEN. The picture of the two men fills the frame behind everything, as large as the art allows, in every
   place (long, mid, close, the clinch, guard, side, mount, back). Around it:
   - each man: ONE slim plate in his top corner (name, style, health number and thin bar, breath pips and number, his marks and
     perks as small tags; his cards-in-hand count);
   - OUR HOLO beside each plate, small (about 150 px tall): head lit by this turn's damage to that man's head toward the knockdown
     ("head 5 of 9 this turn"; amber, red at 7+), body lit when he is Winded, legs lit when he has a Dead Leg (red). The three
     short lines beside it say it in words. On the ground the head count line says a knockdown only happens on the feet;
   - top centre, one line: the round, the turn, and where they are (long / mid / close, or guard / side / mount / back with who
     is on top); under it, only while a hold is on or the men are down and a man can hold: the Lock meter, one row;
   - the round as it stands (damage and time on top for both, who leads) and the ORDER OF TURNS up to the bell
     ("you, him, you, him, the bell: breath back to 7, holds clear") as one small strip;
   - what just happened: the last three lines of the log, no box, low left; "whole log" opens the full log over it and closes;
   - this turn's cards as small tiles, low right, above the buttons;
   - the buttons that are not cards (step in / out, get up, break free, end turn) low right;
   - the hand: one low row along the bottom edge, each card showing its picture, name, price and what it does now; the card
     pointed at stands up above the row at full size with its whole text (today's tooltip content stays);
   - when he attacks: the question and its answers sit low centre, above the hand, as large choices. EACH answer button says its
     price, its chance, and WHAT IT LEAVES YOU ("Resist hard, 3 breath: 70 % you stay up. Leaves you 1 breath." / "Go down, 0
     breath: under him in guard. You keep 4."), and for a hold what the Lock will be either way.
2. NOTHING OVERLAPS. No panel, tile, button or card covers either man (head to feet) in any place, and no two controls overlap
   each other, at 1920 x 1080. The card that stands up may rise over the lower part of the picture but never over a man's head
   or hands; if it must, move the men's picture up or shrink the hand. Write `tools/fight2/layout_check.mjs` (Playwright,
   headless msedge, nothing on a monitor): it opens the page at the states of step 4, reads every control's rectangle and the
   men's rectangle from the page, and prints `F2LAYOUT: <states> states, <overlaps> overlaps, <off> off the frame`; exit 0 only
   at 0 and 0. This is the red test: run it on main's page first and keep its line.
3. THE PHONE. The owner opens the page on his phone (S618: "3.1 doesn't open on my phone"): at 812 x 375 (sideways) the whole
   frame is on the screen and a card's name and price can be read; at 375 x 812 (upright) it says to turn the phone and shows
   nothing half-drawn under it.
4. STILLS at 1920 x 1080, each opened by you with the file tool before the step is called done, in docs/f2layout1/: your turn on
   the feet at each range; his attack waiting for your answer (a punch, a takedown, a hold); the ground underneath with a Lock
   on you; the ground on top; a pick (Patience / Switch the Attack); a turn with nothing to play; his hand on show (Read Him);
   the end of a round and the end of the bout; the card that stands up. Beside each, the same state on main's page.
5. PLAY IT. Two whole bouts by hand through the headless browser (a Boxer run bout and a BJJ or Wrestler bout that goes to the
   ground), looking at a still after every choice. Every moment the screen did not tell you what happened or what you could do
   goes in docs/F2LAYOUT1_RESULT.md, and is fixed if it is the layout's.

## Not allowed
No change under proto/mmaduel/fight2/engine or site, scripts/, tests/, assets/. No card, rule or number changed. No glow, blur or
bloom anywhere. No new art: the men are the page's own pictures, the cards' pictures as they are, the holo is ours. No Godot.
Nothing opens on the monitors: headless browser only, images with the file tool only. Never `git add -A`.
If a WORD the page prints changes (hud.mjs, screens.mjs, the engine's words are closed to you), list it in the result: the
game's copy is refreshed at collect (`node tools/fight2/dump_art.mjs`).

## Contract
- OWNS: proto/mmaduel/fight2/web/, tools/fight2/layout_check.mjs, docs/f2layout1/, docs/F2LAYOUT1_RESULT.md
- RED_TEST: tools/fight2/layout_check.mjs (does not exist on main; a node check; on main's page it must count overlaps)
- REGRESSION: node proto/mmaduel/fight2/engine/check_cards.mjs, check_flow.mjs (unchanged lines); the page still plays a whole
  run with ?run=box&auto=1&fast=1 to its end screen
- VISUAL: the stills of step 4, opened by the worker, then by Claude at collect, then the owner on the online test

## VISUAL GATE
Red first: the overlap check on main's page (its line in the result). Stills from the page itself at 1920 x 1080 in every state
of step 4, both men head to feet in each, opened before the step closes. The owner closes it by playing the online test.

## Result
docs/F2LAYOUT1_RESULT.md: what moved where and why, the check's lines (main, then yours), the two bouts' notes, the words that
changed, what you could not fit and what you would cut. RESULT lines for the check and the two engine checks. Last line
`F2LAYOUT1 DONE`.

## Prior research
docs/fight2/LEAGUE_S622.md (four agents' reviews: clarity 5.3), docs/tourney2/P1 and P2 (two players' reviews of this page),
docs/fight2/TEST35_S621.md, ops/research/agent_league/fight2b (blind screens). Memory: his holo ruling (S597), no glow (S597),
every label on a card explained in its tooltip (S618), the phone check (S618), a no-effect state says why (S604).

## What would a human do?
A fight game's HUD designer puts the fighters first and hangs every panel on an edge; then checks each state for anything that
covers the fighters, and plays it.

## Prefab check
None: our page, our holo (f4_holo.js), Playwright already used for this page's stills.
