# S579 digest (2026-11-28, Opus 5.5) - the grid fight: speed, the action bar, better bots, a thinking opponent, the camera

## Owner words this session
- Board Q-S294-352 "Retire the old strip page (order.html) and its online play?" -> "Retire it".
- "i donot understand what is rests and where is speed gone"
- On Claude's speed question: "all sound interesting, what do you think ?" (Claude picked two: beats counters + the jab on his step-in)
- "can you add the actions available for the player under the fighter (move,defend,attack) with icons and their menus opens
  on the bottom . i would like to see you play it on browser"

## Done (grid.html v0.579.1 - v0.579.4, all committed)
- RETIRE order.html (Q-352): the ops board's "Puncher's chance" link opens grid.html; the local match server and gate were
  already off. NOT DONE: the public Render site punchers-chance-test is still up - the safety check refused Claude's click on
  Render's Suspend button; the owner suspends it himself (Render > punchers-chance-test > Settings > Suspend Web Service).
- SPEED IS BACK (grid_rules TUNE.speedCounter / speedStepJab, FAST = 2): 2+ faster - his Slip & Cross is too late for your
  Jab / Cross; when he steps closer into your jab range your jab meets him first (1, once a turn). Each panel says
  "Speed 8 v 5: quicker / slower / even" (hover = what it does in this bout). Old bots: spread 32-76% -> 37-62%.
- "rests N" renamed "cooldown N turn(s)"; the panel says "Cooling down: Cross (back next turn)".
- ACTION BAR (owner): MOVE / DEFEND / ATTACK buttons with icons under the ring (keys 1 2 3), each with how many options are
  ready; its menu along the bottom (Attack = punches + feint; Defend = counters, Guard, Breathe; Move = green tiles light up
  only in Move). Each turn opens on Attack if a punch reaches, else Move. The ring fits the window (the pane is 1024x768).
- Red tiles now show BOTH shown punches (the second's reach was missing - a dishonest intent). The ringed step tile is an
  outline now (the green step highlight hid it).
- THE THINKING OPPONENT (grid_bots.mjs smartIntent, on the page by default, ?ai=plain = old): he still shows his next turn and
  does it, but picks what to show by playing each choice out on a copy of the bout against the player's best answer.
- CAMERA ROTATION (owner Q-353): isometric view turns through 4 angles (two buttons, Q / E); boxers keep facing each other.
- Claude PLAYED a round on the page in the browser pane while the owner watched: Silk v Iron, round 1 to Silk 21-7 landed -
  the old opponent showed "steps in, then Uppercut" four turns running; reading it was trivial. (That bout found the
  stale-menu bug and the missing second-punch tiles, both fixed.)

## The instrument (GRIDBOT1) - proto/twohands/grid_bots.mjs + tools/grid_fair.mjs
- fairAction = the player model: free (not bound by a shown turn), reads his shown turn (info=full / nosecond / none), his
  visible guard, guesses his hidden counter from his last shown "sits back"; scores every reachable tile x card list; depth 2
  plays the best 10 out on a copy of the bout with his reply.
- readerIntent = learns your dodge / counter / guard habits. smartIntent = look-ahead choice of what to show.
- grid_sim / grid_lines now seed Math.random too (the planner used it: the same seed read +-5%).
- MEASURED (n=10 unless said):
  - free reader v the old committed bot: 99-100% (plain or reader); hiding the second punch or 1-in-4 fakes: still 99-100%;
    showing NOTHING: 92% -> the old committed bot was simply weak, the shown turn was not the main leak.
  - fair v fair, 1-turn bot, nothing shown: Iron 100, Truck 80, counters ~50, Metronome 22, Silk 0-2 (pocket trading).
  - fair v fair, better threat guess: everyone guards after the opening (92% judges), press 84-87.
  - fair v fair, 2-turn look-ahead (the best instrument so far): Silk 60, Metronome 60, Iron 60, Truck 57, Ghost 33,
    Snapshot 31 -> THE COUNTER-PUNCHERS ARE THE WEAK STYLE now; pressure no longer dominates when both sides play well.
  - 1-turn reading player v the thinking opponent (n=4): the player wins 75% (was 99%); as the player the out-fighters only
    31-40%, press 98-100%. (2-turn player v thinking opponent: see the line added at the end of this digest.)

## Not done / next (S580)
1. His play of grid.html v0.579.4 (balance, fun, clarity + bugs with a fix, build 1-10, ideas).
2. STYLE BALANCE on the 2-turn instrument: counter-punchers 31-33% (fair v fair) - levers to try one at a time (a TUNE
   flag OFF, grid_fair opp=fair info=none n=10 on 2 seeds, then ON): a set counter also guards 1; the counter-puncher's
   counter costs 0 extra stamina; Slip & Cross reaches Close. Then the thinking opponent's difficulty: a reading player
   55-65%, every style 40-60% as the player.
3. grid_lines with the new bots: an intent-reading line (always step out of the red / always set the answering counter)
   under 40% against smartIntent.
4. DESIGN v3 (the fight section of docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md around the grid) and two
   fresh critics at 8+ - only after 2 and 3.
5. The public Render site: his suspend.

## Late measurement (n=4, seed 7)
- 2-turn reading player v the THINKING opponent, his turn shown (info=full): the player wins 100%, every fighter. The thinking
  opponent only holds a 1-turn player (75%). With the honest whole turn shown, a player who looks two turns ahead cannot lose.
- 2-turn player v the thinking opponent with his turn HIDDEN (info=none): the player still wins 88% (as the player: press 100,
  counters 95-98, out 66-68). Showing the turn adds 12 points; the rest is COMMITMENT: he picks his next turn before you move and
  must do it. In a 1 v 1 duel the committed side loses to the free side whatever is shown (Into the Breach works because the
  player faces many weak units, not one equal man).
- Fixed lines v the thinking opponent (n=3, grid_lines opp=smart): answer (always set the counter his shown punch walks into)
  99%, rush 85%, dodge (step out of the red) 81%, jabspam 48% - all SOLVED. v the old plain opponent: answer 75, dodge 47.
- Counter-puncher levers, fair v fair info=none n=10 seed 8 (base: Ghost 33, Snapshot 33): ctrGuard (a set counter also guards
  1) Ghost 39 / Snapshot 38, Iron 60 -> 50 - the only lever that moves; slipClose and ctrFree change nothing. Seed 7 agrees
  (Ghost 40, Snapshot 39, Iron 48, Truck 54, out 60): ctrGuard is ON since v0.579.6 (the counter cards say it); the other two OFF.
- The `info=kind` run crashed (threat() on a fake style) - fixed, not re-run.

## What this means for S580 (a design question, his call)
The opponent cannot be both honest-and-committed AND a fair 1 v 1 match. Options to put to him with Q-355: (a) he commits only
his STEP and whether he attacks, and picks the punch on his turn (keeps a read, removes the lock); (b) both men plan their turn
at once and it plays out together (back toward the scripted rolls); (c) keep the full commit but the opponent is stronger by
numbers (an AI handicap, more action points) - a difficulty knob, not a fair duel. Measure each on grid_fair before he plays it.

## Owner's idea at the end: PLANT YOUR FEET (v0.579.10, TUNE.lock ON)
His words: "what if you can use more attacks until you move opponent or you decide to move . Maybe a locked in mode where you
drop your movement options and can throw more attacks ?" Built: Move menu > Plant your feet (free); +1 action point every turn
for punches while planted; a step frees you and costs the extra point; his step out of all your punches' reach frees you.
Bots first ignored it (0 plants in 703 turns: the bonus is past the look-ahead) -> worth() counts a planted man +1.2.
fair v fair seed 7, n=10: Silk 60, Metronome 60, Iron 51, Ghost 50, Snapshot 49, TRUCK 31 (was 54); KO 13% (was 24%).
Counter-punchers fixed; Truck (speed 4, cardio 5) sinks - one seed only; S580 checks seed 8 and why Truck.
Also this session at his asks: floor without punch colours (v0.579.8), Feint in plain words, guard tag "Hands up: blocks N",
momentum explained on hover.

## Q-355 ANSWERED in chat (owner: "ok go with step + attack, build it") - v0.579.11, TUNE.freePunch ON
He shows his step and attack / sits back; on his own turn he plans his punches, guard and counters (HOOK.freeTurn =
grid_bots fairCards: the fair bot's planning, no steps, keeping his word). 2-turn player reading only that (info=kind):
simple in-turn chooser 99% -> fairCards 90% (n=2; Iron 63, Snapshot 33). The locked STEP still gives a perfect reader a lot.
S580: measure n=4 on 2 seeds; if a reading player stays above 65%, try the step shown as a direction only (in / out / stay,
not the tile) or let him change the step after your turn when you moved; then his play decides. His question answered:
the distance narrows his punches (Long = only the Jab), Mid and Close stay a real guess.
