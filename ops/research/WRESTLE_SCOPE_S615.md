# WRESTLE_SCOPE_S615 - from the feet to the ground: the guard pull, the takedown, the tie-up (S615, 11 Dec 2026)

## The finding (the owner, on a screenshot of v0.609.29: his ? strip read PULL GUARD with the men standing apart)
"how is it possible to pull guard from standing ? you havent broken down the clinch,takedown,wrestling aspect ?"
He is right on both counts. This page is the scope CLAUDE.md "How we work" 8 asks for when a finding says the method is wrong.

## METHOD
The way from standing to the ground is ONE CARD AND ONE ROLL today, with no grip before it and no price after a miss. No new
standing-grappling card or number (takedown, clinch, guard pull, sprawl) is added outside this scope; it joins the clinch
METHOD (CLINCH_SCOPE_S614: the instrument first, CLINCHTOOL1).

## What the game has today (LIVE 1.9, docs/allcards/ours.json - read 11 Dec)
| Door | From | Cost | If it works | If it fails | What answers it |
|---|---|---|---|---|---|
| Pull Guard (BJJ man x2) | standing at MID or CLOSE, or the clinch | 1 point, 1 breath | he is under you in closed guard at once | nothing | no answer card in any deck fits it; only Basic Cover / the Guard |
| Single Leg | standing MID / CLOSE, clinch | 2 points, 3 breath, SLOW | on top, open guard | nothing | Sprawl (Kickboxer x1, Wrestler x1) |
| Double Leg | standing MID | 2 points, 4 breath, SLOW | on top, open guard | nothing | Sprawl |
| Clinch Entry | standing CLOSE | 1 point, 2 breath | the clinch (its grips, knees, cuts are OFF) | nothing | Underhook Frame (in no deck) |
| Bodylock Throw | the clinch | 2 points, 3 breath | on top, half guard | nothing | - |
| Follow Down | over a knocked-down man | 1 point, 1 breath | on top, open guard | nothing | - |
Every "if it fails" is "nothing": no stuffed shot, no front headlock, no scramble, no man left out of position.
The earlier map already said it of the guard pull: "the guard player's Pull Guard is a free door" (FIGHT4MMA_MAP_S591, round 5).

## What the real sport says (our own research pages, ops/research/topics/takedowns_throws.md and clinch.md)
- Takedowns succeed 35-39% of the time, are defended 60-70%; about 1.5 attempts a 5-minute round; shots are ~50% of
  attempts, upper-body clinch throws under 10% (J20, J33, G139).
- A stuffed shot goes somewhere: front headlock 15-25%, turtle 10-15%; a scramble costs the man put down (G141, S22).
- The clinch is ~18% of fight time and most of it is against the fence (J32, G138, G139).
- A guard pull is a real move, but it starts from a GRIP at arm's length (a collar tie, a sleeve, a caught kick) - never
  from across the cage - and in MMA it is rare because the puller gives up the top and the judges' eye.

## The gaps, most important first
1. THE GUARD PULL NEEDS A GRIP: at MID it is wrong; at CLOSE it needs a hand on him (the tie-up), and something must answer it.
2. A MISSED SHOT COSTS NOTHING AND LEADS NOWHERE: the defender's sprawl should put the shooter under a front headlock (a
   place with its own two or three cards a side), or leave him off balance for a turn.
3. NO TIE-UP STAGE: the clinch exists but is off (critics 5 of 10; his Q-S294-465 "Cards only, fix tool").
4. THE FENCE DOES NOT HELP A TAKEDOWN: cage pressure only lowers the pressed man's hit chance; in the sport the fence is
   where takedowns are finished.
5. THE PICTURE: the 3D fight has takedowns and ground positions (GROUND3D1) but no tie-up, no sprawl, no guard pull take.

## The plan (each phase a task; nothing reaches LIVE without his yes)
- P0 - THE GUARD PULL, measured alone (node, the ten gates, TEST row): Pull Guard only at CLOSE or in the clinch; Sprawl and
  Underhook Frame fit it; a stopped pull leaves the puller sitting (he gives up his next step). Bars: the BJJ man stays 45+,
  his ground time does not fall by more than a quarter. ~half a day of runs.
- P1 - THE INSTRUMENT: CLINCHTOOL1 (queued; ops/research/TASK_CLINCHTOOL1.md) - a tool that can see a read in the clinch.
- P2 - THE CHAIN AS CARDS, on that instrument: the tie-up (clinch cards only), the shot -> sprawl -> front headlock, a
  missed shot's price, a takedown made easier on the fence or from a tie. Sized against the real rates above (a takedown
  lands about 4 in 10, not 6-7).
- P3 - two fresh critics, DEPTH 7 (bar per CLAUDE.md); then his board; then the TEST row.
- P4 - the 3D picture: the tie-up, the sprawl and the pull from takes we own (GrappleMap standing positions; FENCE2's push).

## Feedback loops
- A harder guard pull -> the BJJ man reaches the ground less -> his submissions fall -> he loses more: capped by the P0 bars.
- A missed shot that costs -> wrestlers shoot less -> fewer ground turns -> strikers gain: watch the Wrestler (45-55) and
  the share of turns on the ground.
- A front headlock place -> chokes from it -> finishes: the finish gate (60%) must hold.
- The fence helps takedowns -> Cage Cut -> takedown -> Control (the Wrestler's signature): cap the bonus at one step.
One-rep trial before any full run: 50 bouts BJJ man v Boxer with the log read by eye.

## Prior research followed
ops/research/topics/takedowns_throws.md, topics/clinch.md, G139_THE_FENCE_CLINCH.md, G141_FRONT_HEADLOCK_AND_TURTLE.md,
FIGHT4MMA_MAP_S591.md, docs/CLINCH1B_RESULT.md, ops/research/CLINCH_SCOPE_S614.md.
