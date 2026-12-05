# RINGCLICK - build the turn by clicking the men, on a real ring with distance (S601, 5 Dec 2026; scope from his interview)

## His idea and his answers (5 Dec, late)
"what if we use the 3d fight ... the player can rotate the camera as he wants with zomm/out and rotate . what if for example
click on opoonents head and add a punch to the strip ( select a recommended one automatically with the player being able to change
it with other available) and another click add automatically another punch that wires better with the first one ... then he clicks
guard high and move back and plays the turn." Then "interview me":
| Asked | His answer |
|---|---|
| Camera of the first version | "ok , a few set angles , we will need the space to reflect where the action is actually played" |
| The punch suggested on a click | Most likely to land |
| Changing the suggestion | Click the strip slot (a row of the other punches with their numbers) |
| The card hand | "try both with hidden and opens with a small icon and we decide" |
| What the view shows of the ring | "all of those [distance between the men, where they are in the ring, steps as clicks on the floor, a small ring map] , check rpgs use distance and it changes the values of the attacks etc make an invisible grid with a  step of 10cm maybe i do not know you decide" |
| Click targets | Head and body (legs for kicks) |
| What a click on the head offers | "clciking opponent on head should also show available kicks(maybe knees,elbows too)  too right ?" - Claude: yes; a click on a zone offers EVERY strike the bout's rules allow that reaches that zone from where you stand (boxing: punches; kickboxing: + head kick, knee; MMA: + elbows); the first shown is the most likely to land |
| Defence when he leads | Click your own man (head = high guard, body = low guard, floor behind = step back; slip, roll, clinch as buttons) |
| Where first | Web page first |
| Movement | Whole ring, side steps too |
| Distance and numbers | Each punch has a sweet spot; hit and damage fall off smoothly; numbers update live as you plan a step |
| Where numbers are read | In the strip slot |
| How much a man can do in a turn | "there could be a new mechanism that decide that , include on your probe how this can be dynamic" |

## What we already own (prior rounds - read before any brief)
- The S578-S580 GRID fight (proto/twohands/grid.html, grid_bots.mjs, tools/grid_fair.mjs): a ring grid with action points, his
  next turn shown, camera Q/E, a 2-turn bot as the instrument. He chose it then ("Grid, action points"). It was left because of
  COMMITMENT: the opponent picked his turn before you moved, so a 2-turn reader won 100% shown / 88% hidden and fixed lines beat
  the thinking bot 81-99%.
- Fight4 (the fight today): LEAD then ANSWER - the answerer sees the combination and picks one answer. That structure is what
  fixed commitment (S585 "it is too much based on luck guessing"; the thinking premium is measured by core3_skill.mjs).
- So RINGCLICK = fight4's lead-and-answer ON a real ring with sweet spots, plus the click input. Not a return to the old grid.

## Decided by Claude (he said "you decide")
1. GRID: invisible, 10 cm cells, an 18 ft ring (5.5 m: 55 x 55), ropes and corners real. Positions are continuous to the eye;
   a step is 20-60 cm by the man's footwork. Today's 9 tiles map onto it, so the first probe arm reproduces today's fight.
2. SWEET SPOT: each punch has a best distance and a width (jab ~arm's length, hooks and uppercuts close, cross between); hit %
   and damage fall off smoothly either side; reach shifts it per fighter (a later arm). Angle counts too: off his centre line
   (a side step, the outside foot) his rear hand is out of line - this is where STANCES (EFFECTS_SCOPE_S601.md) get their home.
3. HOW MUCH A MAN CAN DO (his "new mechanism", to probe - three arms): (a) today's 4 slots; (b) a TIME budget a turn: every
   card has a time (jab short, overhand long, a step by its length), the budget shrinks when tired or hurt and grows for the man
   who just made him miss; (c) time + carry-over: unspent time is kept as a small head start next exchange (cap 1 card).
   Feedback loop to cap: more time -> more punches -> more damage -> he is hurt -> he has less time. Cap: the budget never
   below 2 light actions, the bonus never above one light action, and the hurt man's answer is never shortened.
4. CAMERA: three set angles - broadcast side, over your man's shoulder, top-down (the one he approved for the ground) - plus
   the small ring map. On the web page the first version is the side picture + the live ring map; the three angles are real
   cameras in the .exe stage. Free rotate is not in this plan.
5. ORDER (the approved plan order stands: lock the boxing fight -> scale-up -> 2-hour .exe; this is a PROOF beside it until he
   says it replaces the fight): RING2D1 rules probe (bots, bars, fixed-plan search, the thinking premium must not fall) ->
   a drawn mock-up of the screen for him -> the click flow on the web page on the rules that passed -> he plays it -> two
   critics on DEPTH (bar 7) -> the .exe with the three cameras. Nothing replaces fight4 before he has played the page.

## Menus this touches (when built)
The fight screen (strip, hidden hand behind an icon, ring map, the three cameras), the HUD (time budget where stamina is),
the tutorial fight, the scouting report (his favourite distance), the fighter sheet (reach, footwork), training (footwork drills).

## Real time with pause (his next step, same night)
"could this be a realtime fight with fighters diecding the distance on their own when something happens game pauses and players
play their turn , if cpu does nothing but wiat with guard then player clicks on his body or head etc game pauses and he selects
his moves"; asked whether to reopen the parked real-time fight in this paused form, starting with a movement film: "Yes, film
first". His control over movement: "maybe movement card onbce or 2 per round with \"press forwrd\" for example etc to give
player a bit control on how the fighter moves" - Claude: a STANDING ORDER card (press forward / stay long / circle away / hold),
playable once or twice a round, his man follows it between turns; steps inside his own turn still exist.
Order now: RINGMOVE1 (the film: do two men moving between exchanges hold up in 3D?) beside RING2D1 (the rules; its "time" arm
is this fight's clock). If the film slides, the fight stays turn by turn on the ring. Waiting behind a guard must cost
something (the judges score the busier man, or the guard wears down): an arm of the next rules probe, not this one.
He asked "can i see that now on the exe ?": TITLE > FREE PLAY is one boxer with today's walking (W A S D); a fresh build was
exported for it the same night.
