# S582 digest (2026-11-30, Opus 5.5) - attack and defence first: the core, stacked pairs, a game screen, training, shapes

## Owner calls this session (verbatim where short)
- On the free guard: "what is the point of charging for the guard then?", "this breaks everything so far, defence is the most
  important mechanic in the game" -> METHOD: start with attack and defence (CORE_SCOPE_S582.md).
- "SHOULDn't YOU sTART WITH ATTACK AND DEFENCE GUARD and then WORK YOUR WAY TO MAKE FUN THE EXCHANGE" + his sample exchange.
- "you cant play boxing with 3 cards"; my MMC-style plan: "your plan is exact compy of mmc ?" (yes - never hand him a
  reference game's loop); his idea: "you can combine cards. Like you can add defense to an attacking card" -> core2 (stacked pairs).
- "why i have only right hand up option ?" -> the four guards always there; "stop using silly comments and show what matters"
  -> plain facts + "Costs N stamina" on every card.
- His athlete idea: "you take an athlete who has no knowledge of moves only physical attributes and you train them" ->
  "Yes, test basics first" -> basics PASS -> "build training".
- "make it look like game interface and work like one, your letters are so small" / "have you been wasting my money and time"
  -> core2 rebuilt as a game screen, tested like a player (memory feedback_test_like_a_player_s582).
- "how can high guard and cross be combined" / "combining actions make sense ... right-hand punches/guard becomes left hand up"
  -> the free hand guards (ON).
- His shape reveal: "show when opponent makes combined punch/move ... feints also shown as attacks ... feints only combined
  with movement" -> "Yes, build it".
- "can you play vs me ?" -> core2_match.mjs + tools/core2_cli.mjs (?vs=claude). Computer crashed at ~04:20: AMD driver
  amdkmdag.sys bugcheck 0xD1 (same as 10 Nov), not load or heat.

## Built (pages, versions)
- grid.html v0.582.1-.4: greyed cards say why; Guard card removed; Fighters roster; health +8 (stoppages 90 -> 67%).
- core.html (v1: 3 stamina, his action wheel) -> core2.html (stacked pairs) v0.582.6-.16: hands always there, plain card text,
  stop punch, cancel / slot-first, GAME SCREEN (big text, fighter plates, his hidden beats over yours, results per beat,
  pick-or-drag then a beat, "+ combine here"), tooltips everywhere, the ring plays our rendered animations per beat, the free
  hand guards, cooldowns (heavy shots rest), vs Claude, the shape reveal (page built, balance measuring).
- train.html (v0.582.15): body build, 3 points a week, learn / copies / sharpen / attributes, fight with the trained deck.

## Measured (core2, level-2 bot, 3 seeds unless said)
- Basics test PASS: 3 jab / 2 cross / 3 body jab + guards and steps: every body 45-56%, random 4%, lines 0%.
- Hands always there: 44-55. Stop punch ON: 41-58. Free hand guards ON: Silk 44 / Iron 55 / Ghost 50.
- OFF switches: liver (Silk 22-26), exitCatch, bareHand / bareDmg (commit: Iron 56 / Silk 39), rock, legs, tired, onetwo
  (all five + 1-2 +1: 48 / 44 / 58).
- Training: one week ~noise except Slip 67%; four random weeks 27-72% (choices matter).

## Traps
- Bot copies must copy every array (a shared G.x let the look-ahead move the real fighters: every earlier number void).
- Neighbouring seeds gave the same shuffles: rngOf mixes the seed now.
- A re-render on dragstart cancels the drag; a CSS order hid the green highlight on filled beats.
- Heredocs eat \b (backspace bytes in a regex) and apostrophes: patch files via the Write tool.
- Playwright's bundled chromium is not installed: `p.chromium.launch(channel='msedge')`.
- Page server 8797 does not come back after a reboot: restart it in a terminal tab.

## Late S582 (after the first handover draft)
- Shape reveal measured: value of reading = reader v blind: only the beat count 60, ONE beat 66 (default), counts 73, coarse 77,
  all shapes 80. One beat each way on the page, the vs server and the cli; the beat count hidden too (v0.582.18).
- Beats drawn as one card split diagonally HANDS / FEET ("Planted"), order numbers (owner's idea, v0.582.17).
- "nothing seems to work on the new version, play it yourself": step-1 clicks were overwritten by the step-2 handlers - fixed,
  card click adds its shape, step banner, take-back from the hand or its X (v0.582.19). Played a full bout in Edge: 0 errors.
- THE OUT-FIGHTER: the cause was bot strength, not the shapes - with a stronger bot (N=200) and no shapes Silk is 36; chin,
  cardio, jab 4 and the jab stop did nothing; REACH (long arms: straights land one tile further, Silk reach 9) + Walk In 3 + Iron
  cardio 4 -> shape mode seeds 200-202 Silk 43 / Iron 56 / Ghost 52, lines 0-11% (v0.582.20).
- Lesson: balance must be checked on a STRONGER bot too (N=200); a weak bot hid the pressure fighter's strength.
