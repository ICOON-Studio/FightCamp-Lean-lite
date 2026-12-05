# RTMIX1 - the mix: a real-time fight where he boxes alone and the player casts (S599, 5 Dec)

Built by Claude in the S599 session (the worker seats were full). Owner: "Only the mix"; then "i want this lowd down , the
cooldowns are way too fast ... replace the fighters with real models , i want the action from the player to be displayed on the
left then the reaction and resolution the same way from the opponent side on the ride anfade away"; "fix the opponent balance
and the hands off fighter ... like th holos instead of bars"; "fix the stance being too strong".

PLAY IT: http://127.0.0.1:8797/rt.html (the ops board button THE MIX). v0.600.1 (S600: head 295, Iron 1.08, left-alone cover 0.6, no refill tax on a block against a punch on its way - strict bars 12 fails -> 1, ops/research/RTMIX2_SCOPE_S600.md). HE HAS NOT SAID HOW IT PLAYS YET.
A reviewer's pasted notes (eight points) were all acted on (below).

## What it is
- He boxes alone: walks to the range his stance asks for, jabs on his own rhythm, a basic guard. Left alone for 3 s he also
  covers up late against most big punches and throws his favourite now and then (rt_data.mjs `auto`).
- The player: three stances (Z X V), six power punches (1-6), block high / low held (Q E), evade (R), feint (F), clinch (C).
- A block raised BEFORE his punch shows what it is takes 75%; one raised after takes 40% (the read is the guess before the reveal,
  from his habits; the reveal is at 25% of the wind-up). Evade: last 40% of the wind-up, a 6 s wait, no point for it.
- Openings (his own clean jabs, a body shot, an evade): each +10% damage and through 15% of a block on the next power punch.
- Hurt (26 head damage inside 3 s) -> a power punch on a hurt man is a knockdown; down at 6 head or body, never at zero; three
  downs stop it. A punch he throws BY HIMSELF spends no openings and cannot put a hurt man down: those need the player's key.
- Ten-point must a round (10 / 9, one off a knockdown); the round's points: clean power punch 3, through a late block 1, a
  knockdown 6.
- The page runs the rules' clock at 60% (SPEED in rt_ui.js; ?speed= to try another): a cross winds up in 1.8 s, the wait after a
  punch is 2 s. Pictures: the card fight's one-man layers (img/layers), our ring, our holo for head / body.

## After his first play (5 Dec, v0.599.3 - .5)
- "cant see anything" (the top panels covered the heads in his smaller window) -> the whole screen is laid out for 1920 x 1080
  and shrinks to fit any window (rt_ui.js `fit`).
- "and they fly , you are not doing serious work" (the feet stood in the crowd) -> the ring picture is placed under the feet in
  every window shape (stills at 1366x700, 1920x1080, 1100x900, 2560x1000 opened).
- "why all punches go to cooldown , how you do ccombos ?" -> COMBOS (rt_data.mjs `combo`): when one of YOUR power punches lands
  (clean or on his block), close or mid, a 0.8 s window opens; a DIFFERENT punch thrown then skips the wait, winds up at 60% and
  costs 20% more; up to three; each chained punch adds 0.4 s to the wait after; an evade or a miss ends it. On the page the
  punches that can follow turn gold, a gold bar shows the window closing, the card says COMBO 2 OF 3, and a punch key pressed up
  to 1.2 s early is kept (typed ahead). Ghost chains faster (combo 0.6): his counter-man identity.
- Round 15 (360 bouts a row, docs/rtmix1/probe_round15.jsonl), ALL PASS: corners 48.3; hands off 16.7; turtle 0.6; evade only
  34.4; spam 1.1; stance only 29.2; react 0.35 v 0.60 36.7; combos v no combos 57.5 (bar 55-70); Silk 44.2 / Iron 55.0 / Ghost
  43.6. The pairs are rock-paper-scissors now (Iron beats Ghost 74, Ghost beats Silk 61, Silk beats Iron 56): totals pass, the
  Iron v Ghost pair is steep. Combos at long range were tried first and broke it (Silk 67, Ghost 23).

## Bars (probe round 14 - BEFORE combos, 360 bouts a row, docs/rtmix1/probe_round14.jsonl) - ALL PASS
Population: Silk (out-boxer), Iron (slugger), Ghost (counter man): different numbers, home stance and favourites; every ordered
pair of two different fighters, corners swapped.
| Row | Result | Bar |
|---|---|---|
| reading bot v reading bot, corners | 48.6 | 45-55 |
| hands off (presses nothing) | 16.9 | 10-30 |
| turtle (block only) | 0.3 | < 45 |
| evade only | 40.6 | < 55 |
| spam the heaviest | 2.5 | < 40 |
| stance only | 25.0 | < 40 |
| reaction 0.35 s v 0.60 s | 37.5 | < 60 |
| Silk / Iron / Ghost v the other two | 52.5 / 48.3 / 40.6 | 40-60 |
The reading bot acts about 0.4 times a second of the rules' clock (one decision every 4 s of real time at 60%).

## What the probe forced (14 rounds; each line is a rule that changed)
1. Reading the bar and blocking was a perfect answer -> early (75%) v late (40%) block.
2. "Evade everything" won 73% -> evade waits 6 s and scores nothing.
3. The stance that jabs most won on points with no key pressed -> the judges score power punches and knockdowns, not his jabs.
4. Fast reactions beat slow ones 96% -> wind-ups 1.1-1.6 s, reveal at 25% (now 35-47%: slow reactions do as well).
5. A CORNER BIAS: on a tie the blue corner's punch landed first and cancelled the other; blue also started its rhythm first.
   Both fixed (ties both land, random order, random start). Every balance number before round 10 was distorted by it.
6. Stance alone won 49-58%: all of it came from "press when he is hurt" - his own automatic punches scored the knockdowns ->
   the rule in "What it is" (a knockdown and openings need the player's key). Stance alone is now worth about 8 points.
7. Lower refill at long range broke the out-boxer (7.8%): reverted.

## The reviewer's eight points
Head 0 and still fighting (down at 6, never shown as 0); max stamina drifting (a line under the bar); the card (ten-point
must); scoring disconnected (same); no visible clean block (the answer card says CLEAN BLOCK -75% / Late block -40%); Z X V
showing nothing (a call line, the range strip outlines where he is heading); the reveal late (slower clock: ~1.4 s after a cross
shows); ROOM BEHIND YOU clipped (now "4 of 6 steps", "on the ropes").

## Known rough edges
- Two reading bots: 40% of bouts stop early (bar in the brief: under 35%). The reading bot stands in BOX 65% of the time (the
  brief wanted no stance over 60%).
- A feint only catches an EARLY evade, so "evade only v the feinting bot" still wins 81%: the feint has no teeth against a
  patient player.
- No fall pictures in the layers: a knockdown is a tilted picture. Long range uses the mid pictures moved apart. His own jabs
  are drawn only when nobody is winding up. No sound.
- No line in proto/twohands/version.js yet (other fight workers were editing beside it): the page carries its own v0.599.2.
- docs/rtmix1/CRITIC_BRIEF_A.md / _B.md are NOT written. Order: he plays -> his notes -> two fresh critics (DEPTH + BALANCE, bar 7).

## Files
proto/twohands/rt.html, rt/rt_data.mjs (every number), rt/rt_rules.mjs (pure, seeded, 50 ms tick), rt/rt_bots.mjs, rt/rt_ui.js;
tools/rt/rt_probe.mjs (probe=trial | probe=bars n= out= only=fighters). Stills: docs/rtmix1/rt_fight.png, rt_menu.png, rt_end.png.

RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=trial -> RTMIX1 TRIAL DONE
RESULT: node proto/twohands/tools/rt/rt_probe.mjs probe=bars n=360 -> every bar above met (round 14)
