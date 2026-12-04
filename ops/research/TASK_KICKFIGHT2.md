# KICKFIGHT2 - the kickboxing fight, round 2: kicks you can read, a LEGS meter, a real knee (S597)

Kind: rules + UI, both homes (rules in TWO homes: proto/twohands/core/fight4_rules.mjs AND scripts/rules/fight4, 0-diff match tests).
Model: claude-opus-5-5.
Why: KICKFIGHT1 (on main; docs/KICKFIGHT1_RESULT.md) put the kickboxing deck in both homes. Its two fresh critics:
A (code-checked, docs/kickfight1/critic_a_review.md) DEPTH 6 / BALANCE 7 / READS 4; B (docs/kickfight1/critic_b_review.md) 6 / 6 / 4.
Under the bar of 7. Their lists to 10/10 are the spec, with the choices below. Owner: "how do we add kickboxing fight next".

## Decided by Claude (where the critics differ; say so in the result)
1. DEFECTS FIRST (critic A 1-2): the .exe answer screen prints the hidden kick's name (CARDS[combo[0]]) - a rules leak; mask it as the
   web does (the "Kick" card + averaged odds, kAvg) and test that no kick name reaches the answer screen. Add the STEP IN card (with
   Step back) to the .exe answer screen as the web has it.
2. THE READ (both critics' top READS item): the defender sees the kick's HEIGHT - LOW (Low Kick) or HIGH (Body Kick, Head Kick, Teep) -
   from the hip turn; the kicker's feint can show the wrong height (the feint rules as they are). His kick habits by height and kind on
   the answer panel ("his kicks from Mid: Low 4, High 4"). Then Block low / check answers LOW, Roll / Block high answers HIGH.
3. THE KNEE IS A KNEE (both): kick family (ends the combination, cannot open it), Close only, +crit / +dmg only from the hold or on the
   ropes; the Clinch is its answer. Target 8-18% of a kicker's plays (28% today).
4. STEP IN HAS A PRICE (B 4): a Step in that fails to jam takes the kick as "he moved into it" (+crit, +wrongDmg, as a wrong step against
   a punch); a jammed kick's counter is weight 1.
5. THE TEEP HAS A JOB (A 7, B 7): a landed Teep that pushes him to Long keeps the lead; Teep crit 14 -> 5. Target 8%+ of plays.
6. LEGS COUNT (both): a LEGS meter beside HEAD and BODY on both plates in both homes (our holo's legs lit - HOLOFIX1's f4_holo.js /
   Fight4Holo.gd: use them, do not redraw them), HURT state, "1 more low kick = HURT"; the Low Kick card previews "his legs 36 -> 31".
   Hurt legs also cost his weight-3 punches 1 damage and -5 hit. The corner's Legs pick brings them back.
7. EVERY CARD TELLS THE TRUTH AGAINST KICKS (A 4, B 8-9): one effect line on each kick card; each answer card says what it does against
   LOW and HIGH ("BLOCK LOW: checks a low kick"; "STEP IN: jams any kick at Mid, caught = it lands clean").
OUT this round: the Catch (A 8) and kick-outcome pictures (A 9, part C - waits for a render slot). Web WHY box words: "strikes" when a
kick or knee was thrown (A 11).

## Feedback loops
Hurt legs slow his steps (capped, KICKFIX4) and now cost his power punches -> more low kicks pay -> more hurt legs. Caps: the limp cap
stays; the power cost is flat (-1 dmg, -5 hit), not per kick; legs come back by the corner pick. A one-rep trial (one printed bout,
every leg change) before the full probe; stop and say if hurt legs exceed 40% of kicker v kicker bouts.

## Probe (both critics' balance items: the population and bots they asked for)
Kicking 4 / 6 / 8 on the pool men, out / press / counter styles in both corners, level-1 AND the two-step bot, 4 seeds x 240.
Bars: boxer deck v kick deck 35-45%; red / blue 45-55; no card over 35% of plays; every kick 6%+ and the four true kicks together 35%+
of a kicker's plays; Knee 8-18; Teep 8+; hurt legs in 25-35% of kicker v kicker bouts, ended by legs 2-5%; THINKING PREMIUM: a defender
who answers LOW with check and HIGH with roll / block high v the best no-read habit, +6 or more. Two tuning rounds at most.

## Do
1. Defects (item 1) with tests. 2. Rules items 2-5 in the JS rules, the probe, then port to scripts/rules/fight4 (F4Kick.gd and the
rules files) with the 0-diff match test (tests/fight4_rules_match_test.gd, re-dump the fixtures). 3. UI items 6-7 in both homes, web
first. 4. Stills web 1080 / 945 + .exe (hidden desktop), opened. 5. docs/kickfight2/critic_brief.md (copy kickfight1's; DEPTH, BALANCE,
READS, bar 7, no fun score; the list to 10/10, drawn) writing critic_a_review.md / critic_b_review.md. Do not run it.
6. Version line + changelog (no apostrophes, node --check).

## OWNED FILES
proto/twohands/core/fight4_rules.mjs + fight4_bots (kick parts), scripts/rules/fight4/ (F4Kick.gd and the kick parts of the rules files),
scripts/ui/fight4/Fight4Answer.gd, the plates' LEGS meter (Fight4Holo.gd / f4_holo.js / f4_strip.js holoC - add, never redraw the holo),
the card faces' effect lines (cardface.js, Fight4CardFace.gd), tests and fixtures for these, docs/kickfight2/, docs/KICKFIGHT2_RESULT.md,
proto/twohands/tools/kickfight2/, version.js (one line).
fight4.html: RESOLVE1 is rewriting its playback and booth now - touch only the answer panel and the plates' markup there, and rebase onto
RESOLVE1 when it lands. NOT assets/fight4/men, Fight4Show.gd, Fight4RingRuns.gd, Fight4Pics.gd (the S596 session).
Own worktree E:/FightCamp/wt/kickfight2 off main. Commit by pathspec. Godot only through python ops/Tools/godot_slot.py; nothing opens on
the monitors.

## Test command
node proto/twohands/tools/kickfight2/kb_probe.mjs mode=trial && python ops/Tools/godot_slot.py run --who KICKFIGHT2 -- <godot> --headless
--audio-driver Dummy --path . --script res://tests/fight4_rules_match_test.gd

## Prior research
docs/KICKFIGHT1_RESULT.md + both critic reviews; KICKFIX4 (the limp cap; a checked low kick costs the kicker); topics/kicks_legs.md;
feedback_reactions_and_odds_s586 (something visible to react to, odds on every option); feedback_thinking_not_guessing_s585;
feedback_holo_is_his_s597 (the holo is his: add a legs readout, never redraw the figure).

## What would a human do?
A kickboxing coach teaches the read on the hip: low kick - lift the shin; high - hands up or duck; and he scores leg kicks because the
legs carry the punches.

## Prefab check
KICKFIGHT1's deck, probe and film tools; the web's masked kick card (kAvg); the feint rules; the corner's Legs pick.

## Acceptance
Defects fixed with tests; the probe bars; 0-diff between the homes; stills opened; the critic brief ready; pushed; print KICKFIGHT2 DONE
(or KICKFIGHT2 FAILED: <bar> after two tuning rounds).
