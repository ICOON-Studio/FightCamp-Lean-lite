# FIGHT4FIX1 - tired defence, who takes the lead (S597, 3-4 Dec)

Brief: ops/research/TASK_FIGHT4FIX1.md. Why: docs/PLAYTEST1_RESULT.md (an agent played 5 bouts: a tired man defended at full
strength, a full block won the lead, a harder trade did not). Scratch logs: `E:/FightCamp/wt_tmp/FIGHT4FIX1`
(`s_<config>_L<bot>_s<seed>.log` = fight4_sim, `h_<config>_s<seed>.log` = fight4_habits, `k_*` = extra thinking-premium seeds).
Prior research (`prior_research.py tired defence lead block`): S588 FIGHT4BAL ("a man who always blocks where the first punch goes
beat the pressure fighter 80-95%") is the habit this checks again (blockFirst); the lead levers follow the S588 switch family
(leadMore / breakLead / walkThrough, existing, re-tried in the one-rep trials).

## Verdict
- **tiredDef 5 is ON in both homes**: a tired man (stamina 3 or under - the same line that takes 15 off his hit) blocks and slips
  5 points worse. Every bar held on both house bots.
- **tiredDef 10 / 15 / 8 stay unshipped** (the switch is the same; only the number): at 10 and 15 bouts end early 38% on the two-step bot (bar 25-35),
  and the thinking premium falls (8: 56, 10: 57.3, 15: 50.5 seeds 1-2, v 61.3 today).
- **blockKeep (a block alone keeps the lead with the leader) stays OFF**: Iron falls to 44 on the one-step bot, ending early 38 / 43,
  thinking premium 47. It does kill the always-block habit (41 -> 6%), so it is the right lever if the bars are ever widened.
- **tradeLead (the harder trade takes the lead) stays OFF**: Iron falls to 42 on the one-step bot (the man who trades with him is the
  harder puncher less often than the man who leads into him).
- **leadMore 1 and breakLead 1 (existing switches)**: one-rep trial only (n=6). leadMore put Ghost at 21% and Iron v Ghost at 83%; breakLead
  does not touch the playtest's cases (no guard breaks there). Neither went to the full run.
- **GAS-AND-TURTLE is not a player's hole.** Thrown at the bot as a fixed habit (one jab a lead, block where every first punch goes) it
  wins 3-6% under every config. In PLAYTEST1 the BOT turtled while gassed and held up because tired defence cost nothing; with
  tiredDef ON that bot's blocks now drop when it is gassed.

## Numbers (4 seeds x 30 bouts a pairing, both corners; fixed lines on the one-step bot; thinking premium = the two-step bot v the one-step bot)
Bars: styles 45-55, no pairing over 60 either way, worst fixed line under 10 and not 10 over plain, ending early 25-35, thinking premium not lower.

| config | bot | Silk / Iron / Ghost | S v I / S v G / I v G | ending early | worst fixed lines | thinking premium |
|---|---|---|---|---|---|---|
| plain (today, CARDS2 ON) | one-step | 50.5 / 47 / 52.8 | 56.3 / 44.5 / 50.5 | 27 | random 7.8, combo 6.5 | 62 |
| plain (today, CARDS2 ON) | two-step | 48.5 / 49.3 / 52.5 | 56.8 / 40.3 / 55 | 33.3 | - |  |
| tiredDef 10 | one-step | 52.3 / 46.5 / 51.5 | 57.5 / 46.5 / 50.8 | 31.8 | random 10, combo 8.3 | 54.5 |
| tiredDef 10 | two-step | 49 / 52.5 / 48.8 | 52 / 46.3 / 56.5 | 38 | - |  |
| tiredDef 15 | one-step | 51.8 / 47.8 / 50.8 | 55.5 / 47.8 / 51 | 32 | random 12, combo 12.5 | 50.5 |
| tiredDef 15 | two-step | 47.8 / 50.5 / 52 | 53.8 / 41.8 / 54.5 | 38.3 | - |  |
| tradeLead 1 | one-step | 53 / 42 / 55 | 56.3 / 49.8 / 40.8 | 29.8 | random 9, combo 7.3 | 60.5 |
| tradeLead 1 | two-step | 45.3 / 54.3 / 50.5 | 42.8 / 47.8 / 51.5 | 35 | - |  |
| blockKeep 1 | one-step | 52.8 / 44 / 53.5 | 57.5 / 48.5 / 45 | 38.3 | random 12.5, combo 1 | 47 |
| blockKeep 1 | two-step | 49.8 / 49.3 / 51.8 | 52.3 / 46.8 / 50.5 | 43 | - |  |
| **tiredDef 5 (ON)** | one-step | 48.8 / 48 / 53.3 | 53.8 / 43.8 / 50 | 30.8 | random 9, combo 8 | 59.8 |
| **tiredDef 5 (ON)** | two-step | 49.5 / 48.3 / 52.5 | 54.5 / 44 / 50.8 | 34.8 | - |  |
| tiredDef 8 | one-step | 52.3 / 46.3 / 52.3 | 56.8 / 47.3 / 49 | 30 | random 10.5, combo 9.5 | 56 |
| tiredDef 8 | two-step | 50.5 / 46.8 / 52.8 | 58.3 / 43 / 51 | 34.5 | - |  |

Thinking premium over all 4 seeds (seeds 1-2 in the table runs, 3-4 in `k_*`): plain 62 / 62 / 58 / 63 = **61.3**; tiredDef 5
63 / 61 / 54 / 61 = **59.8**; tiredDef 8 56 / 60 / 53 / 55 = 56.0; tiredDef 10 (54.5 avg) / 59 / 61 = 57.3. One seed is 90 bouts
(+-5), so 5 is inside the noise of today and 8 / 10 are not. (plain's sims are CARDS2's `s_on_*` logs: the same rules, the same dice.)

The habits (fight4_habits: the habit on the one-step bot v the plain one-step bot, seeds 30-33, all / Silk / Iron / Ghost):
| config | plain (control, same dice) | always block where the first punch goes | GAS-AND-TURTLE |
|---|---|---|---|
| plain | 47.5 / 44 / 47.8 / 51.3 (n4) | 40.5 / 41.8 / 35 / 44.8 (n4) | 3.3 / 5 / 0.5 / 5 (n4) |
| tiredDef 10 | 45 / 44.5 / 39.8 / 50.3 (n4) | 41.3 / 43.3 / 29.3 / 51.3 (n4) | 4.8 / 6.3 / 1 / 6.3 (n4) |
| tiredDef 15 | 49.8 / 47 / 47.5 / 54 (n4) | 45.3 / 46.5 / 32.8 / 57.3 (n4) | 6 / 8 / 1 / 9 (n4) |
| tradeLead 1 | 49 / 53.8 / 44 / 49.3 (n4) | 41.5 / 43.8 / 35.5 / 45.3 (n4) | 4.3 / 6.5 / 0.5 / 6.8 (n4) |
| blockKeep 1 | 46.8 / 50 / 41.5 / 49.3 (n4) | 6 / 4.8 / 1.8 / 10.8 (n4) | 2 / 2.5 / 0.5 / 3.5 (n4) |
| **tiredDef 5 (ON)** | 47.3 / 48.8 / 40.3 / 52 (n4) | 38.8 / 43.3 / 30 / 43.5 (n4) | 4.5 / 6.5 / 1 / 5.8 (n4) |

## What changed
- `proto/twohands/core/fight4_rules.mjs`: TUNE `tiredDef: 5, blockKeep: 0, tradeLead: 0` (comment block FIGHT4FIX1); `tiredDefOf(f)`
  takes tiredDef off blockP and slipP when `f.st <= TUNE.tired`; `cur.dmgX` (damage each man landed this exchange, a new array on each
  punch - the look-ahead copies cur shallowly); in finish() the tradeLead branch (after the counter / slip / clinch cases, before
  breakLead) and the blockKeep branch (just before "every punch was stopped").
- `scripts/rules/fight4/F4Data.gd`, `F4Core.gd` (tired_def, block_p, slip_p), `F4Rules.gd` (dmgX), `F4Finish.gd`: the same in GDScript.
  F4Data.gd also gets the 23 kickboxing keys KICKFIGHT1 part A (c060e3fe9) put in the JS TUNE without a port: the rules match test
  checks TUNE key for key and was red on main for that alone (23 FAILs, "TUNE.kbKick is in the JS but not in F4Data.TUNE" ...). The
  boxing deck never reads them.
- `proto/twohands/core/fight4_check.mjs`: 3 lines (tiredDef ON at 5 and OFF, a fresh man unchanged; blockKeep; tradeLead) -
  FIGHT4_CHECK ok=156 bad=0.
- `proto/twohands/core/fight4_habits.mjs`: `plain` (the control on the same dice) and `gasTurtle`.
- Fixtures re-dumped from a clean worktree at HEAD + this diff: `tests/fixtures/fight4/*.json` (switches.json with `tradeLead:1,blockKeep:1`
  added through the dump's `switches=` argument - the dump tool is not mine, so a plain re-dump drops them again; blockKeep is
  inert there anyway, leadMore 1 decides first), narrate.json, `tests/data/fightnet1_bout.json` / `fightnet1_live.json`
  (`f4_two_bots.mjs base=spawn seed=4242 save=tests/data`) and `tests/data/silk_iron_30.fcbout.json` (the replay test's bout, remade by its own dump line).
- **The public site's server (proto/twohands/site/f4_server.mjs) reads the same rules: it needs a redeploy.**

## Screen list (not fixed here - the screen belongs to EXCHFLOW2 / the next screen task)
Checked in the .exe's code (scripts/ui/fight4) and its screen test:
1. **The TIRED readout must now say his guard is down too** (both homes): `scripts/ui/fight4/Fight4Panels.gd:137` "tired: his hit % is down
   15"; `Fight4StateHelp.gd:33` tired_tip ("-15% hit" only); web `proto/twohands/fight4.html:254` ("his own punches lose 15 hit %").
   Wanted: "his hit is down 15 and his block / slip down 5" (read `T.tiredHit` and `T.tiredDef`). The odds on the Block and Slip
   cards already show the lower number (they read blockP / slipP).
2. **Top strip feint / thrown labels - IN THE .EXE TOO.** `Fight4Answer.gd:42` marks only slot 1 as the feint (`fk = i == 0 and feintDone`),
   but since FEINTANY1 the faked card can be any slot (`cur.fi`); and `i < thrown.size()` counts thrown punches, which skip the fake,
   so the shown slots are off by one after a late fake. Same bug as the web strip.
3. **Stale side panel**: the .exe panel (`Fight4Panels.gd:128,137`) reads the LIVE state (`o.gm`, `o.st`) while the bars play the log's
   snapshot of each beat, so during the replay it runs AHEAD of the bars rather than behind (the web page's was behind). Not seen on
   a still here; needs one.
4. **Slip % beside "cannot be slipped" - IN THE .EXE TOO**: `Fight4Answer.gd:98-101` shows the slip % big and "- his Uppercut cannot be
   slipped" under it. Grey the % (or show 0%) when the first punch is an uppercut.
5. **Guard % fading per punch**: the .exe's Guard tip says it ("EACH PUNCH AFTER THE 1ST -10%", `Fight4Hand.gd:318`); the card face
   does not. Half fixed.
6. **Step back covers only the first punch - IN THE .EXE TOO**: `Fight4Answer.gd:110` "+ his X falls short" is decided by the first
   punch; the tip ("MOVES YOU a tile further") never says the rest still come. Wanted: "his first punch falls short - the rest still
   come if they reach".
7. **Version label**: the .exe's fight screen has none (only the web page's, which read turnap's). Nothing to fix in the .exe.

## Tests
- `node proto/twohands/core/fight4_check.mjs` -> FIGHT4_CHECK ok=156 bad=0
- Godot, clean worktree E:/FightCamp/wt/FIGHT4FIX1_t through godot_slot: all PASS with tiredDef 5 ON -
  `TESTS="fight4_rules_match_test fight4_bot_match_test fight4_rules_edge_test fight4_screen_test" JOBS=2`: rules match PASS (after the 23
  kickboxing keys - it was red on main before this task for that alone), bot match PASS (**1116 s** - it needs a timeout over 900 on a busy PC;
  the first run was cut at 900), edge PASS (FIGHT4_RULES_EDGE failures=0 bouts=58), screen PASS (FIGHT4_SCREEN failures=0);
  `fight4_watch_test` PASS (fightnet1 data remade), `fight4_narrate_test` PASS, `fight4_replay3d_test` PASS after
  `tests/data/silk_iron_30.fcbout.json` was remade (`fight4_dump.mjs set=boutfile a=silk b=iron seed=30 out=tests/data`: its line 64
  read "his block 88%", the rules now say 83% - the tired block; same 58 picks).

## For the owner (plain words)
When a boxer is out of breath his hands come down. Before, only his punches got worse; his blocking and slipping stayed as good
as when he was fresh, so a worn-out man could stand there, cover up and win the exchanges (that is how the test player lost).
Now a tired boxer blocks and slips a bit worse too. I tried bigger drops (8, 10, 15): the fights then end early too often, and
reading the fight paid off less, so the small one goes in. I also tried the two lead rules the test player asked for ("a full block
should not win the lead", "the harder trade should take it"). Both hurt the pressure fighter (Iron fell to 42-44 wins in 100),
so they stay off for now. A player who only jabs and covers up still loses about 95 bouts in 100, so it is not a trick that works.

FIGHT4FIX1 DONE
