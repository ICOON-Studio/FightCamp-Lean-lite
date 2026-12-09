# TASK V15MIX1 - the Guard pool + the four style meters together (rules v15), then the fight page on v15 (S606)

Status: DONE (S608, collected; S610 marked it so the visual-gate check stops listing a finished brief)

Kind: rules probe + screen (JavaScript engine, bots, measurement, then the web page). Model: Opus 5.5, high.
Discipline: card-battler balance; card-battler UI. Seat: console worker (PC). Read `ops/research/WORKER_S566.md` first. Work in
the NEW worktree `E:/FightCamp/wt/v15mix1` on branch `v15mix1` cut from origin/main. Node + headless Edge for stills only (playwright
channel='msedge'), at most 2 node / browser processes; nothing opens on the owner's monitors. The watchdog before EVERY batch
(`powershell -NoProfile -ExecutionPolicy Bypass -File E:\FightCamp\Lean\ops\Tools\pc_watchdog.ps1 -Once`; RED = wait 5 min). E: is
tight (under 20 GB): delete your raw rows at the end once the tables are written.

## Why
The owner asked for what all five designers agree on (Q-S294-435: "Yes, build them"). Two of the three are merged, flags off:
- GUARDPOOL1 (docs/GUARDPOOL1_RESULT.md): GUARD3 = a Guard of 3 on the whole body, at most 1 off any hit, takedowns / subs into
  it +2 harder; Boxer Accuracy 4 -> 5. Alone: gates 9/10, answers Guard 47 / Basic Cover 40 / specialist 13, finishes 51%.
- SIGNATURE1 (docs/SIGNATURE1_RESULT.md): Combo chain (Boxer), Chop (Kickboxer), Control (Wrestler, only half works), Submission
  threat (BJJ). Alone: fighters 47-54, gates 8/10 (finishes 60.1 over 60, oracle 63 under 65).
The Guard lengthens fights and the meters shorten them: together they may pass where the meters alone do not. The third, DECKPICK1
(the gauntlet), is live on the page. Name in everything he reads: Puncher's Chance.

## Do
1. Measure v14 + GUARD3 + the four meters on the full MMACORE4 / READCARD1 instrument (pairs, Read rows, oracle, the fixed-plan grid
   with "always Guard", "max the meter", "always Basic Cover", the policies). Bars: gates >= 9 of 10; each fighter 45-55; strikers v
   grapplers 47-53; no fighter beats all three; Read premium >= 8; oracle >= 65; best fixed plan <= 60; finishes 45-60; draws <= 2%;
   no answer kind above 60%; each meter still worth 5+ points to its style (mirror seats).
2. If a bar fails, tune with the SMALLEST numbers the two results name (the meters' payoff sizes, the Guard size 3 v 2, Control's
   drain, the Boxer's Accuracy) - one change at a time on the same seeds, each a named arm; stop at the first arm that passes all bars
   and report the ones tried. If none passes in 6 arms, keep the best and say what fails.
3. Write the result as DATA: `rules_v15.json` + content (loadV15, like loadV14), every key named once.
4. THE PAGE (proto/mmaduel/web/) on v15 - only if step 1-2 found an arm that passes:
   - the loader reads rules_v15.json; check_web.mjs re-pointed to v15 and passing (the page adds no rule);
   - the Guard: a fourth answer beside the specialist cards and Basic Cover, with its number (3) and what it does in plain words on
     hover; when it is up, a small pool of 3 pips by your panel that drains one by one as his hits land (log GUARD_SET / GUARD_SOAK);
   - the meters: each fighter's meter in his panel (name, value / max, its threshold marked like the health bars), what it does on
     hover, and his 2 face-up traits (an edge and a gap) as plain chips; the fight log names a meter payoff when it fires;
   - his rulings (binding): no glow anywhere; nothing written on or near the fighters; our own hover panel; plain words; one 1920x1080
     screen, nothing cut by the bottom; every no-effect says why. Version + changelog line (version.mjs). The gauntlet runs on v15 too.
   - headless stills in docs/v15mix1/: an answer choice with the Guard offered, the Guard draining during his turn, each style's
     meter mid-fight (4), a meter payoff in the log. OPEN each with the file tool before DONE.

## Feedback loops
- Guard -> fewer finishes -> longer fights -> meters fill further (Combo, Chop, Control, Sub threat all build over a fight) -> more
  finishes. Cap: each meter's own cap; report finishes and round 3 reach per arm.
- Control drains breath under him -> fewer escapes -> more Control. Cap: Control max, escape clears 2, the referee stand-up; report
  the Wrestler's win v BJJ.
- One-rep trial first: one bout of the combined arm with the full event log read by you before any counted row.

## Not allowed
v14 (and v15g / v15s as merged) must not change by one log line: their checks stay green. Edit engine code only flag-gated; keep new
code in `proto/mmaduel/engine/v15/`. No edit to scripts/, tests/, assets/. Never `git add -A`. No questions in the tab.

## Contract
- OWNS: proto/mmaduel/engine/v15/, proto/mmaduel/engine/check_v15.mjs, proto/mmaduel/web/ (the v15 switch, the guard and meter
  display), docs/V15MIX1_RESULT.md, docs/v15mix1/
- RED_TEST: proto/mmaduel/engine/check_v15.mjs (new): the combined rules load from rules_v15.json, guard and meters both fire in a
  hand-built bout, v14 / v15g / v15s unchanged. Prints `V15MIX1 CHECK: <x>/<y>`.
- REGRESSION: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11,
  check_web (on v15 after the switch; before it, 4357/4357)
- VISUAL: the stills above, opened by you; the owner closes it by playing.

## Result
`docs/V15MIX1_RESULT.md`: the combined arm v v14 v v15g v v15s side by side (every bar), the tuning arms tried, the final rules,
the stills, and ONE plain verdict for the owner: what a fight feels like now. RESULT lines:
- `RESULT: check_v15.mjs -> V15MIX1 CHECK: <x>/<y>`
- `RESULT: v15 -> gates <p>/<t>, fighters <min>-<max>, answers max <kind> <pct>%, finishes <pct>%`
- `RESULT: page -> v<version> on v15, stills <n> opened` (or `page -> not switched: <why>`)
Commit by explicit paths on `v15mix1`, push, last line `V15MIX1 DONE`.

## Prior research
docs/GUARDPOOL1_RESULT.md, docs/SIGNATURE1_RESULT.md, docs/DECKPICK1_RESULT.md, docs/COMBO1_RESULT.md (combos need pairs in hand),
docs/READCARD1_RESULT.md, ops/research/DESIGNREV1_COMPARE.md.

## What would a human do?
Put the two pieces together, check the one number each was short on, nudge the smallest knob, and only then show it to the player.

## Prefab check
None: our engine and page.
