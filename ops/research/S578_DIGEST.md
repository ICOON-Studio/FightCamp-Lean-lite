# S578 digest (2026-11-28, Opus 5.5)

## The owner's calls this session
- "for searching use simple google search or dola do not waste arena because it has daily limit" (memory rule).
- "you opened a tab on my browser, you are not allowed to do that" / "i told you to open an new window when you want to
  use chrome , do not use the one that is currently open" (memory rule: Chrome only in a new window of Claude's own).
- Design questions: "Just write it". Ring view (Q-353): "isometrice (angled) with possibility to rotate the camera".
- "i would really like to see how it would play as turn-based grided structured game with action points etc , can you
  make it with our rules" -> grid.html. "why we have no cooldown mechanics ?" -> cooldowns. Q-354: "Grid, action points".
- "we need some kind of indications for the player to make real decisions ?" / "i mean opponent intentions" -> HIS NEXT
  TURN on the grid (v0.578.4).

## Done
- Collected PCSTEAM1 (Dola, Ziva; ops/research/PCSTEAM1_*.md) and MMCPLAY1 (docs/MMCPLAY1_RESULT.md, its worker finished it).
- PCVIEW1 by Google AI Mode in the built-in pane (ops/research/PCVIEW1_CLAUDE.md): Into the Breach 93% of 12,771 reads
  best on a small fixed isometric board; impact comes from close-ups. Ludo ring mockups ops/previews/s578_view (2 credits).
- Steam design v1 -> v2 (docs/superpowers/specs/2026-11-28-punchers-chance-steam-design.md). Critics PCCRIT1 (A 7/6.5,
  B 6/7) and PCCRIT2 (A 7/6.5, B 7/6.5) - below 8. v2 is the scripted-roll version; the owner now chose the GRID.
- Code defects fixed on the limb fight: v0.578.1 (a fizzled step costs no room/momentum; styleFix), v0.578.3 (baseId:
  composed lb.. cards carry their base card - pull4/feelTax/cutClose fire; the out-fighter step-out discount). limb_sim
  47-52% x3 seeds.
- GRID SPIKE, now the main line: proto/twohands/grid.html + grid_rules.mjs + tools/grid_sim.mjs + tools/grid_lines.mjs.
  7x7 ring, 3 AP, steps any way (one free step by style: pressure toward him, out-fighter around him), our punches
  (jab 1 AP, power 2 AP), the same punch again +1 AP, cooldowns (power 1, uppercut 2, counters/feint/breathe 1), one
  bonus max (chain / momentum / power / ropes), unused AP = guard 1 each, hidden counters (Slip, Pull, Check Hook on a step
  to Mid), feint breaks a counter or draws 1 guard, Lead +1 AP. HIS NEXT TURN: he commits at the end of his turn (step +
  one or two punches, or sits back), red tiles = where it lands, ringed tile = where he steps; he does exactly that.
  Isometric toggle (the boxers stand as board pieces).

## Measured (honest)
- grid_sim (mixed style bots, intents on): pressure 71-74%, counter 39%, out 28-50%; 29 turns a bout, KO ~45-60%. OFF the
  40-60% bar. grid_lines (before intents): kite 52%, counter-only 44-51%, jab spam 40%, rush 37%, turtle 19%, feint 9%.
- Tried and dropped: a ring-generalship tiebreak (feint spam rose to 53%); guard 2 per AP (every bout went the distance).

## Not done (next)
- Bots: a reader bot and fair mixed bots (the instrument is only as good as its bots); then bars 40-60% and every fixed
  line under 40% WITH intents on.
- Camera rotation (his Q-353 answer) on grid.html: 4 angles, the boxers keep facing.
- The design: rewrite the fight section around the grid (v3), then two fresh critics (one code-checked) - after the bars.
- PCCRIT2 points that carry over to the grid: show what he has read in you; nothing on the cards beyond what decides;
  the round on the line (score + what this turn is worth); the career with a clock and an end.
- Q-352 (retire order.html) still open. No Godot change: no export this session.
