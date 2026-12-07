# V15MIX1 result: the Guard pool and the four style meters together (Puncher's Chance fight, rules v15) (S606)

Worker: V15MIX1 console worker, branch `v15mix1` (worktree E:/FightCamp/wt/v15mix1), 7 Dec 2026. Engine: v14 + GUARDPOOL1's final (rules_v15g.json) +
SIGNATURE1's final (rules_v15s.json), both already flag-gated in `proto/mmaduel/engine/v12/`. **No engine file outside `v15/` was touched**:
v12/ ... v15s/ and every older rules / content file are byte-identical to the branch base 7f97d9fb4 (check V0), and 12 bouts each of v14, v15g and
v15s log exactly what they logged before any V15MIX1 run (check V1, `docs/v15mix1/golden_logs.json`).

RESULT: check_v15.mjs -> V15MIX1 CHECK: 8/8
RESULT: v15 -> gates 10/10, fighters 47.3-53.0, answers max Basic Cover 44.8%, finishes 55.1%
RESULT: page -> not switched: two bars still fail on the full instrument (the Wrestler beats all three, 55.9 / 52.6 / 53.5; his Control meter is worth 2.3 points, bar 5). The v15 view is built and checked behind `?rules=v15` (v0.606.8); stills 9 opened

## The verdict for the owner

**Together they almost work. One fighter is still a little too good, and his meter does almost nothing.**

What a fight feels like on v15: when he attacks you now pick between three answers, and the choice is real. Against two or three quick
punches you put up your **Guard** (3 points, each hit loses 1), against one big kick you use **Basic Cover**, and after a Read the
right answer card still stops him for sure and hits back. Out of 100 answers: Basic Cover 45, Guard 42, a specialist card 13 (v14: Basic
Cover 85). Each fighter also builds his own meter, shown under his panel: the Boxer's **Combo chain** makes every landed punch hurt more,
the Kickboxer's **Chop** makes your steps and breath cost more, the BJJ fighter's **Submission threat** makes his next choke count double.
Those three each matter: with his meter on, a fighter beats himself without it by 6 to 10 points.

Fights end early 55 times in 100 and reach round 3 68 times in 100. The four fighters are 47 / 50 / 53 / 49. Reading him matters (a player
who Reads beats one who never does 58 to 42; seeing his whole hand is worth 66 to 34). No fixed plan wins more than 40 of 100. All 10
release checks pass, for the first time since the restart.

**What still fails:**
- **The Wrestler's Control meter is worth 2 points, not 5.** The Guard makes his takedowns 2 harder, so he spends less time on top, and
  Control only builds on top. Every way to make Control count more also makes him stronger, and he is already the strongest.
- **The Wrestler beats all three others**, by small margins: Boxer 56-44, Kickboxer 53-47, BJJ 54-46.

**My call (not switched):** the brief allows the switch only if every bar passes, so the normal page still plays v14. Everything is
built and checked, so you can try v15 now by adding `?rules=v15` to the page address. To make it the default, change one line
(`RULES_DEFAULT` in `proto/mmaduel/web/loader.mjs`). The next step for the Wrestler is a design question rather than one more number.
Control could build from something the Guard does not stop (the clinch, the cage), or the Wrestler could get a weaker
start (Wrestling 5 -> 4) with a stronger Control. Both change more than one number, so I did not try them here.

## The four rule sets side by side (every bar of the brief)

v14 / v15g / v15s: the published finals (READCARD1, GUARDPOOL1, SIGNATURE1), on the same seeds, bots and instrument. MIX: the two finals put
together unchanged (screening size). FINALV15: the final arm on the full instrument.

| bar | v14 | v15g (Guard alone) | v15s (meters alone) | MIX (both, as merged; screening) | **v15 final (full)** |
|---|---|---|---|---|---|
| release gates >= 9/10 | ok 9/10 | ok 9/10 | X 8/10 | X 8/10 | **ok 10/10** |
| each fighter 45-55 (Boxer / Kickboxer / Wrestler / BJJ) | ok 50.1 / 51.8 / 52.0 / 46.0 | ok 46.9 / 51.8 / 51.9 / 49.4 | ok 50.5 / 48.6 / 53.9 / 47.0 | ok 51.5 / 46.5 / 55.0 / 47.0 | **ok 47.3 / 50.3 / 53.0 / 49.4** |
| strikers v grapplers 47-53 | ok 52.0 | ok 48.7 | ok 49.1 | ok 48.0 | **ok 47.6** |
| no fighter beats all three | X Kickboxer | X Wrestler | X Wrestler | X Wrestler | **X Wrestler (55.9 / 52.6 / 53.5)** |
| Read premium >= 8 | ok 10.1 | ok 14.8 | ok 8.7 | X 7.8 | **ok 8.3** |
| oracle v NOREAD >= 65 | ok 68.9 | ok 70.8 | X 63.1 | X 62.5 | **ok 66.2** |
| best fixed plan <= 60 | ok 43.3 | ok 38.5 | ok 39.5 | ok 46.0 | **ok 36.8 (fresh seeds); 40.0 on the grid** |
| finishes 45-60 | ok 57.2 | ok 50.9 | X 60.1 | ok 55.5 | **ok 55.1** |
| draws <= 2 | ok 0.2 | ok 0.1 | ok 0.1 | ok 0.0 | **ok 0.1** |
| no answer kind above 60 | X Basic Cover 84.8 | ok Guard 46.9 | (no Guard: v14's answers) | ok Guard 44.5 | **ok Basic Cover 44.8 (Guard 42.3, specialist 12.9)** |
| each meter worth 5+ (paired: on minus the meters-off mirror, same seeds) | - | - | X 8.9 / 7.9 / 5.3 / 7.2 | X 16.8 / 4.3 / 1.5 / 6.4 | **X 10.5 / 6.8 / 2.3 / 7.2** |
| his meter on v himself off (raw) | - | - | 58.3 / 60.6 / 53.7 / 57.0 | 65.0 / 54.5 / 51.7 / 55.9 | 61.0 / 58.0 / 51.8 / 56.8 |
| round 3 reached | 67.4 | 74.3 | 62.4 | 65.2 | 67.8 |
| Wrestler v BJJ | 56.1 | 53.9 | 54.9 | 59.0 | 53.5 |
| bars passed (of 11) | 8 | 9 | 6 | 6 | **9** |

The full v15 tables (gates, every fixed plan, the meters, the fighters' matrix): `docs/v15mix1/tables_FINALV15.md`. Every screening arm:
`docs/v15mix1/screening.md`.

Fighters on v15 (row v column): Boxer [v Kickboxer 47.3, v Wrestler 44.1, v BJJ 47.6]; Kickboxer [v Boxer 52.7, v Wrestler 47.4, v BJJ 51.3];
Wrestler [v Boxer 55.9, v Kickboxer 52.6, v BJJ 53.5]; BJJ [v Boxer 52.4, v Kickboxer 48.7, v Wrestler 46.5].

The policies on v15 (each v the thinking bot, seats swapped, 16 pairings x n=50): LOOKAHEAD 50.6, REACTIVE 31.3, GREEDY 26.4, "max the meter"
(METER/FIRST/rec4/READ) 22.8, always Guard + Read (BODY/GUARD/rec4/READ) 21.9, always Basic Cover (MAX/COVER/rec4) 21.4, never answer 10.5, Study Him
and never attack 4.7, answer only 1.2. On the grid (103 plans): best TD/COVER/rec4 40.0; best always-Guard 36.0; best always-Read-first 36.0; best
"max the meter" 28.0; best never-answer 27.0.

## The tuning arms (one change at a time on the same seeds; screening: pairs 16 x n=150, Read rows 3 x 16 x n=50, 24 plans x 4 decks x n=100, mirror 4 x n=400)

| arm | what changed | bars passed | what it fixed / broke |
|---|---|---:|---|
| MIX | the two finals together, unchanged | 6/11 | Boxer v Kickboxer 63.7 (his Combo and his Accuracy 5 both lift him); Wrestler 55.0, beats all; Read premium 7.8; oracle 62.5 |
| MIX+BOXA4 | the Boxer's Accuracy back to 4 (GUARDPOOL1 raised it to make up for the Guard; the Combo chain now does that) | 5/11 | Boxer v Kickboxer 47.7, Read premium 8.9; but Boxer 46.3, strikers 46.8, Wrestler v Boxer 60.7 |
| MIX+CTL3 | the Control drain starts at 3, not 2 | 7/11 | Wrestler 52.4, v BJJ 53.0; Read premium 8.1; oracle 64.6 |
| MIX+BOXA4+CTL3 | both | 7/11 | oracle 66.4, Read premium 10.5; Wrestler v Boxer 62.0, strikers 46.6 |
| +STALL0 | the referee no longer waits a turn longer for Control | 9/11 | Wrestler v Boxer 54.3, strikers 49.6, gates 9/10; Control worth 0.5 |
| **+CHOPC2 = final** | from Chop 2 his steps and slips cost 2 more breath, not 1 | 9/11 | Chop worth 6.8 (was 4.3); unchanged elsewhere |

Five tuning arms, under the limit of six. I stopped there because no single remaining number could pass the last two bars. Making Control
count more (drain from 1 or 2, the referee waiting, Guard takedowns only 1 harder) makes the Wrestler stronger, and he is the one who beats
all three. The arm list with every number: `proto/mmaduel/engine/v15/arms15.mjs`.

## The final rules (`rules_v15.json` + `content_v15.json`, `loadV15`)

`rules_v15.json` = rules_v15g.json + rules_v15s.json (every key of v14, v15g and v15s; no key of the two differs) + the final arm
`MIX+BOXA4+CTL3+STALL0+CHOPC2`. 96 keys, each described once in its `keys` block (`v15/write_rulesv15.mjs` writes both files).
`content_v15.json` = content_v14.json + the Guard card + each fighter's signature and traits. Deck set "v15" = v14's decks. No fighter patch:
the Boxer keeps Accuracy 4. `loadV15()` works the way loadV14 does and sets rules.sigStyle from the content.

| key / content | v15g | v15s | v15 | what it does |
|---|---|---|---|---|
| guardPool / guardPerHit / guardCtrl | 3 / 1 / 2 | (absent) | 3 / 1 / 2 | the Guard answer: 3 on the whole body for his turn, at most 1 off any hit, a takedown / submission into it 2 harder |
| Boxer Accuracy (patch BOXA5) | 5 | 4 | **4** | the Combo chain already gives the Boxer what the Guard takes |
| sigCombo / comboMax / comboDmg / comboCarry | - | 1 / 3 / 1 / 1 | 1 / 3 / 1 / 1 | unchanged |
| sigChop / chopAt / chopFrom / chopRec / chopCost | - | 1 / 2 / 1 / 1 / 1 | 1 / 2 / 1 / 1 / **2** | from Chop 2 his steps and slips cost 2 more breath |
| sigControl / ctlDrainAt / ctlStall | - | 1 / 2 / 1 | 1 / **3** / **0** | the drain from Control 3; the referee no longer waits longer |
| sigThreat / thrMax / thrDouble / thrNoCover / thrPull | - | 1 / 3 / 2 / 1 / 1 | unchanged | |
| every other key, card and deck | | | v14's | |

## Feedback loops (as measured on the final)

- **Guard -> fewer finishes -> longer fights -> meters fill further -> more finishes.** Finishes: v15g 50.9, v15s 60.1, together 55.1. Round 3 is
  reached 67.8% (v15g 74.3, v15s 62.4). The meters stay under their caps: Combo reaches 3 in 33 of 100 Boxer bouts, Chop in 23, Control in 52,
  Threat in 68. The Guard is set 4.9 times a bout and soaks 5.7 points a bout.
- **Control drains breath -> fewer escapes -> more Control.** With the drain from 3 and no referee wait, Control drains 1.1 times a bout
  (MIX: 3.0) and taxes 3.3 escapes a bout. The Wrestler beats the BJJ fighter 53.5 (v15s 54.9, MIX 59.0). The loop is tame now, and that is
  why Control is worth so little.
- **One-rep trials, read before any counted row:** `docs/v15mix1/trial_MIX_first.txt` (the two finals together, four bouts, every line). A
  Guard set on a cross drains 3 -> 2. The Boxer's chain builds on a jab that lands into a Guard (1 damage after the soak) and breaks on a
  miss. Chop reaches 2 and taxes his breath at the turn start and his step. `docs/v15mix1/trial_FINALV15.txt` (the final, four bouts): a KO, a
  doubled-threat submission, a decision.
- A soaked hit still lands (1 damage after the Guard), so it builds the Combo chain and Chop. A hit the Guard soaks to 0 builds nothing, but
  it does not break the chain either.

## The page (proto/mmaduel/web, v0.606.8)

Not switched: the default stays v14 (READCARD1). Behind `?rules=v15` the page plays rules_v15.json, and the gauntlet runs on it too
(`?rules=v15&gauntlet=...`, still 8). The page adds no rule: `WEB_RULES=v15 node check_web.mjs` -> MMAWEB CHECK: 4816/4816 (16 bouts log
exactly what runMatch logs; every option, answer and number is the engine's). The default run gives 4357/4357, as before.

- **The Guard** is a third answer beside the specialist cards and Basic Cover. Its row says "3 on your whole body · each hit -1 ·
  takedown / sub 2 harder". Our own hover panel explains it in plain words. While it is up, a GUARD row of 3 pips sits under your panel and
  drains one pip per hit. The slot stamps say "HIT 2 · GUARD -1", and the fight log says "your Guard took 1 · 2 left".
- **The meters:** each fighter's meter is in his panel (name, segments, value / max). A red mark shows where it starts to pay, like the
  health bars, and it turns gold once it pays. His edge and his gap sit beside it as two plain chips (full text on hover). The fight log
  names every payoff: "YOUR COMBO CHAIN: +2 damage", "YOUR CHOP: he gets 1 breath less back", "HIS CONTROL: your escape costs +1 breath",
  "SUBMISSION THREAT: the submission counts double".
- **Every no-effect says why:** when Basic Cover is missing against a full-threat submission, the answer panel says "NO BASIC COVER: his
  Submission threat is full - only a real answer card stops this one".
- No glow; nothing on or near the men; one 1920x1080 screen. Under v15 each panel grows by one row (34 px), and the stage's position box and
  fight log move down with it. The default page's layout is unchanged (`x_default_page_v14.png`). Version 0.606.8 + its changelog line.

Stills (headless Edge, `python proto/mmaduel/web/shots_v15.py docs/v15mix1`), each opened with the file tool:
`1_answer_guard_offered.png` (his turn, two hidden attacks, the Guard offered), `1b_guard_hover.png` (its hover), `2_guard_draining.png`
(his hook and jab into your Guard, 3 -> 1 pips), `3_meter_boxer.png` (Combo 2/3), `4_meter_kickboxer.png` (Chop 2/3, paying), `5_meter_wrestler.png`
(Control 2/3), `6_meter_bjj.png` (Submission threat 2/3), `7_meter_payoff_in_log.png` (Combo +1 then +2 in the log), `8_gauntlet_on_v15.png`,
`x_default_page_v14.png`. The edge check (`checks.json`) finds no panel over the men and no clipped row. The only "bad" entries are
fight-log lines scrolled up inside the log box (it scrolls; nothing is cut by the screen).

## Checks

- `node proto/mmaduel/engine/check_v15.mjs` -> V15MIX1 CHECK: 8/8. V0 the engine files are byte-identical to the base. V1 v14 / v15g / v15s
  match their golden logs (36 bouts). V2 rules_v15.json loads, every key is described, every v14 / v15g / v15s key is present, and the content equals
  its build. V3 the file is the arm it names, regenerated byte for byte. V4 the halves on the v15 code: Guard alone = rules_v15g.json, meters alone =
  rules_v15s.json, log for log. V5 hand-built: the Boxer at Combo 2 jabs into a Guard (plain 2 -> 3: +2 chain, -1 Guard, pool 3 -> 2). V6 32 whole
  bouts: the Guard sets and soaks, all four meters build and pay, nothing leaves its cap. V7 the arms. It was red before rules_v15.json existed (5/8).
- Regression, on the final tree: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_guard 14/14, check_signature 12/12, check_run 11/11,
  check_web 4357/4357 (default, v14) and 4816/4816 (WEB_RULES=v15).

## Files

- `proto/mmaduel/engine/v15/`: content15.mjs (buildV15, loadV15), arms15.mjs (MIX + the tuning arms), run15.mjs (trial / pairs / premium / top /
  grid / policies / mirror, READCARD1's seeds), stats15.mjs (GUARDPOOL1's row + SIGNATURE1's meter fields), plans15.mjs (always Guard / Basic
  Cover + max the meter), tablesv15.mjs (every bar of the brief, with the paired meter value), write_rulesv15.mjs, screen15.sh, final15.sh.
  (The table and writer scripts carry a "v15" name because v15g / v15s run their own CLI when a file named tables15.mjs / write_rules15.mjs imports them.)
- `proto/mmaduel/engine/rules_v15.json`, `content_v15.json`, `check_v15.mjs`.
- `proto/mmaduel/web/`: loader.mjs (`?rules=`, the Guard card and sigStyle as loadV15 builds them), check_web.mjs (WEB_RULES=v15; sigOpts and the
  Guard view), options.mjs, duel.mjs (snap: the pool and the meter), hud.mjs (the meter row), turnui.mjs, flog.mjs, play.mjs, words.mjs,
  mmaduel.css, version.mjs, shots_v15.py.
- `docs/v15mix1/`: tables_FINALV15.md, screening.md, trial_MIX_first.txt, trial_FINALV15.txt, golden_logs.json, the stills and checks.json.

## Notes from the run

- Decided without asking: the paired meter value (on minus the meters-off mirror on the same seeds, the reading SIGNATURE1 used), alongside the raw one;
  "no fighter beats all three" read from the four-fighter pairs (> 50 against each of the other three); stopping at five arms; the page left on v14
  with the v15 view behind `?rules=v15`.
- I killed one run of my own: a full-size MIX pairs run, once screening showed MIX fails (its rows are not used).
- PC: the watchdog ran before every batch, GREEN every time (44-46 C; E: 22.2-22.3 GB free). Two node lanes at most, with exceptions.
  **A third node process ran for a few seconds several times**: the table prints I read between batches (2-10 s each) ran while both lanes
  were busy. At 17:52, for about 6 s, the full-size MIX pairs run, the last MIX plans batch and the next arm's start overlapped, because my
  first kill command failed on a quoting error. The checks, the trial and the headless stills ran only beside one lane.
- Rows: E:/FightCamp/wt_tmp/V15MIX1 (0.4 GB), deleted after the tables above were written.

V15MIX1 DONE
