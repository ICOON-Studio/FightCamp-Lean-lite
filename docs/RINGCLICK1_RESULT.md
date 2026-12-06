# RINGCLICK1 - the click-the-men fight page (S603, 6 Dec 2026)

Task: ops/research/TASK_RINGCLICK1.md (scope: ops/research/RINGCLICK_SCOPE_S601.md, mock-up A "hand hidden").
Branch `ringclick1` (not merged). Web only: `proto/twohands/ringclick.html` (served from proto/twohands, e.g.
`python -m http.server --directory proto/twohands`, then /ringclick.html; `?foe=chaser|outboxer|reader&seed=N`).

## What he can do on the page
- **His lead, by clicks.** Click his HEAD or BODY: the punch most likely to land from where he will stand goes into the
  strip (slot label "suggested: most likely to land"); a second click adds the one that follows best (highest expected
  damage after the first - the engine's own odds, jab set-ups included). Each slot shows hit % and damage.
- **Change a slot.** Click a punch slot: the picker lists every punch that reaches that zone from there with its %, damage
  and why ("best at this distance", "too far for it: step in", "rear hand out of line", "slow: he sees it coming",
  or the engine's own reason it is illegal). The suggestion never decides: the alternatives' numbers are always one click away.
- **Steps.** Click the floor: in front of you = step in, behind = step back, far / near side = step left / right (the
  hover tip names it). Hovering shows the live numbers: the empty slot says "Step left: 1.2 m apart, then Jab 78%",
  and with a punch slot selected the step goes BEFORE it and that slot's % changes as you hover (71% -> 78%).
  The ring map (and the TOP camera) also take clicks: the direction from your man picks the step; a click on him punches.
- **Guard.** Click your own man on your lead: guard up while you punch (the engine's lead guard; it refuses rear-hand
  combinations as fight4 does and the page says why).
- **His turn.** The bot lays out his whole turn and the strip shows it (HIS 1..4: each punch with its % on you and its
  damage, his steps, his guard) - fight4's lead-and-answer. You answer by clicking your head (guard high), body (guard low),
  the floor behind you (step back), him (trade, the punch that leaves you taking least), or Slip / Roll / Clinch; the
  answer panel lists every answer with "stops N% of his first" and "you take ~X" (expected damage over his remaining punches).
- **Moments.** Counter / hurt / press windows open a panel with each option's % and damage.
- **The hand** sits behind the HAND icon (Q-409 "Hidden, icon opens"): every card with its numbers from where you will stand.
- **TIME bar**: each card's real time (John's ms: jab 0.41 s, cross 0.49, lead hook 0.66, a step 0.25-0.41 incl. the back
  price) and the turn's total. The turn's limit is the slots arm's: 4 cards, 3 punches, 2 steps.
- **Cameras**: SIDE (default) and TOP (the ring from above, clickable); BACK (over the shoulder) is greyed: the .exe stage.
- A bout runs to its end (3 x 10 exchanges, knockdowns, the judges) and the result screen offers the next opponent.
- The help line says the ring fights go the distance more often (the open RING2D2 fault, not this task).
- Version 0.603.3 with a changelog line (version.js).

## The rules underneath (read only)
`core/ring2d_rules.mjs` + geom + bots in RING2D2's slotsAfj arm: `setRT({ nums: 'john', turnMode: 'slots', spotOn: 1,
spotTax: 0, backSurcharge: 0.4 })`, `newGame(you, foe, seed, { angle: 1 })`, the house bots `HOUSE[outboxer|chaser|reader]`.
The page's numbers are the engine's: `odds()` at the beat's position from `makeWalker`, x `fallOffFor`, minus `anglePen`.
Your man: speed 6, timing 7, defence 6, chin 6, body 6, cardio 7, power 6, the counter deck (basics + right hook + body hook).

## Picture
The men are fight4's one-man guard layers (img/layers/blue_guard_bob[_r1|_r2], red = you, blue = him), placed by the
engine's distance (a side camera that follows the pair; the ring map shows where in the ring). Each punch plays fight4's own
two-man run for that punch, result and range (img/anim, e.g. red_jab_landed_r2); a punch with no run (rare) falls back to a
short lunge + flash. Nothing is drawn on or near the men: numbers live in the strip, the panels and the map; the click mark
is a small ring that fades in 0.6 s.

## Checks
- `node proto/twohands/tools/ringclick_check.mjs` -> `RINGCLICK1_CHECK PASS bouts=6 paths=23`: six bouts (two per house
  style) through the page's own functions, every click path used with success (him head / body, floor in / back / left /
  right, the hover preview, guard, slot swap, slot remove, hand add, play; his turn, answer by own head / body / floor back /
  trade on him / slip / roll / clinch / the list, answer play; the windows), each file under 500 lines.
- `node proto/twohands/tools/ringclick_check.mjs bouts=3 page=1` also serves the page and plays it in headless Chrome
  (docs/ringclick1/shots.py, Playwright): **0 console errors**, the bout reaches its end ("page: loaded, 0 console errors").
- RED on main: the check imports ringclick_ui.js, which does not exist on main.
- REGRESSION: `node proto/twohands/tools/ring2d_test.mjs` -> `RING2D1_TEST PASS n=200` (rules untouched).

## Screenshots (1920x1080, headless, opened and checked)
- docs/ringclick1/my_lead_3slots.png - your lead: Jab 71% (suggested, most likely to land), Left Hook 67% (follows best),
  Step back to 1.2 m; TIME bar; PLAY TURN "3 of 4 cards".
- docs/ringclick1/picker_open.png - slot 2 picker: Left Hook 67% / Right Hook 67% / Cross 61%, damage and why.
- docs/ringclick1/step_preview.png - hovering the floor: "Step left: 1.2 m apart" in the empty slot.
- docs/ringclick1/his_lead.png - his lead: Body Cross / Cross / Stiff Jab / guard up, each % on you; the answer panel.
- docs/ringclick1/punch_run.png - your jab landing (fight4's run at Mid).
- docs/ringclick1/top_down.png - the TOP camera with the planned end spot dashed.
- docs/ringclick1/result.png - the result screen.

## Not in this page (said plainly)
- Feints and the turn-to-face card are in the engine but not offered by a click yet; the corner between rounds is the
  engine's automatic pick.
- The over-the-shoulder camera is the .exe stage. Side steps move the men on the map; the side picture keeps them square
  (the camera follows the pair).
- The scripted check player clicks without thinking and loses its bouts: that is a path check, not a balance number.
