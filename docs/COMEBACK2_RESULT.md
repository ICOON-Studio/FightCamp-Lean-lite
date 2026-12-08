# COMEBACK2 result: knockdowns worth more, so the puncher's chance can turn a bout (S608)

Worker: COMEBACK2 console worker, branch `comeback2` (worktree E:/FightCamp/wt/answer2, cut from origin/main 2de794748), 8 Dec 2026.
Owner's call: board Q-S294-440, **"Knockdowns worth more"**. Engine: v15 and v14, each with the owner's rulings as the page plays them
today (rulings.json: slots 3, a Read earns a second answer, the Boxer fix). TEST 1.6 (TOURNEY1B) is not on main yet, so it was not measured.
Node only; at most four node processes at once; the watchdog before every batch (the PC sat AMBER on E: free space all day, never RED).

RESULT: check_comeback2.mjs -> COMEBACK2 CHECK: 12/12
RESULT: control v15 (CTL, rulings, chance off) -> gates 9/10 (the same gate as always fails: first-activator decisive 53.7, bar 53)
RESULT: control v14 (CTL) -> gates 9/10 (first-activator 53.4)
RESULT: v15_CTL+CB -> gates 9/10, KD/bout 0.28, first-KD wins 86.2%, trailer-KD wins 66.1%, chance turns 12.7%, robbed 0.5%, finishes 58.1%
RESULT: v15_B+R -> gates 9/10, KD/bout 0.29, first-KD wins 92.1%, trailer-KD wins 78.1%, chance turns -, robbed -, finishes 57.2%
RESULT: v15_B+R+CB -> gates 9/10, KD/bout 0.30, first-KD wins 90.3%, trailer-KD wins 71.0%, chance turns 13.5%, robbed 0.5%, finishes 58.6%
RESULT: v15_B+R+M -> gates 9/10, KD/bout 0.29, first-KD wins 90.8%, trailer-KD wins 81.2%, chance turns -, robbed -, finishes 57.0%   <- CHOSEN (TEST 1.5kd)
RESULT: v15_B+R+M+CB -> gates 9/10, KD/bout 0.31, first-KD wins 89.0%, trailer-KD wins 74.5%, chance turns 14.1%, robbed 0.5%, finishes 58.1%
RESULT: v14_CTL+CB -> gates 8/10, KD/bout 0.20, first-KD wins 75.4%, trailer-KD wins 59.1%, chance turns 15.2%, robbed 0.7%, finishes 55.6%
RESULT: v14_B+R+M -> gates 10/10, KD/bout 0.19, first-KD wins 88.4%, trailer-KD wins 79.5%, chance turns -, robbed -, finishes 54.3%
RESULT: v14_B+R+M+CB -> gates 10/10, KD/bout 0.22, first-KD wins 84.5%, trailer-KD wins 70.8%, chance turns 17.2%, robbed 1.2%, finishes 56.2%
RESULT: screen (all 32 combinations of B / R / M / T, with and without the chance, v15, 2,400 bouts each) -> every arm 6-7 of the 7 pair gates; the one miss everywhere is first-activator (52.8-54.0, bar 53) - docs/comeback2/screen_v15.md
RESULT: check_web v14 / v15 -> MMAWEB CHECK: 12982/12982 / MMAWEB CHECK: 12518/12518 (rules v15)
RESULT: tests/mmaduel_rules_match_test.gd -> MMADUEL MATCH: 768 bouts, 160628 lines, 0 failures (15137 plan lists checked) (128 of them TEST 1.5kd, 52 knockdowns with their cost)
RESULT: tests/mmaduel_bots_match_test.gd -> MMADUEL BOTS MATCH: 320 bouts, 61151 lines, 0 failures
RESULT: tests/mmaduel_run_match_test.gd -> MMADUEL RUN MATCH: 5271 checks, 64 bouts, 15348 lines, 0 failures
RESULT: tests/mmaduel_data_sync_test.gd -> MMADUEL DATA SYNC: 59 files, 0 different
RESULT: tests/mmaduel_rules_test.gd -> MMADUEL RULES: 29 passed, 0 failed
RESULT: tests/mmaduel_screen_test.gd -> MMADUEL SCREEN: 1387 checks, 0 failures

Arm names: **B = KDB "the count costs"**, **R = KDR "rattled for real"**, **M = KDM "momentum swings"**, **T = KD3 "three knockdowns"**,
**CB = COMEBACK1's puncher's chance (CBKA: 9 points behind, once a bout)**. "trailer-KD wins" = a fighter who scored a knockdown while
behind on the bars (1+ points) won the bout.

## The verdict for the owner

**What a knockdown is today.** It is already decisive when it happens: the man who scores the first knockdown wins 88% of bouts (v15),
81% (v14). But it is rare (about 1 bout in 4 on v15, 1 in 6 on v14), and most knockdowns are scored by the man who is already winning.
A man who is 5+ points behind and drops the other man wins only about half the time (52% v15, 55% v14): the knockdown costs the downed
man a judges' point and one turn, and then he is fine.

**What each arm makes it feel like.**
- **KDB "the count costs"** (2 less breath, only 2 places on his next turn): the downed man comes back slower and weaker for one turn.
  Alone it lifts "behind, scored a knockdown, won" from 52% to 56% (screen). The most visible arm: his strip is shorter.
- **KDR "rattled for real"** (+1 on every head hit until the bell, a Read lost): the rest of the round is dangerous for him. Alone, 44%.
- **KDM "momentum swings"** (the scorer +2 Momentum and a Read, the downed man's Momentum gone): the man who dropped him can press. Alone, 47%.
- **KD3 "three knockdowns"** (3 in a round or 4 in a bout = TKO): it almost never happens here (0.0-0.2% of bouts end that way), because
  knockdowns are rare in this game. It is a safety cap, not a feeling. (The amateur boxing standing-count rule - three counts in a round
  or four in a bout stop the contest - is what it copies; pro boxing scores a knockdown round 10-8. Both from what I know, not re-checked
  this session.)
- **Together, B+R+M** (the chosen set): a knockdown now turns the bout. A man 5+ points behind who scores one wins **71%** (v15; 52% today)
  and **69%** (v14; 55% today). The first knockdown wins 91% (88% today). The bout stays the same game: finishes 57.0% (56.9% today),
  decisions 43.0%, every fighter 48-51%, Reads worth as much (premium 10.3 v 10.7; v14 16.4 v 16.8), thinking beats greedy 77%.

**Does the chance now turn more bouts?** A little, and this is the honest limit. With B+R+M the chance's thrower wins 14.1% (v15; 12.7% with
the chance alone) / 17.2% (v14; 15.2%), and "swing bouts" (the winner's knockdown came from 5+ behind) rise from 0.8% today to 1.4% with the
chance alone and **1.9% with B+R+M + the chance** (v14: 1.4% -> 2.2% -> 3.0%). The robbed rate stays far under 3% (0.5% v15, 1.2% v14).
The chance still lands clean enough to drop him only 7.5% of the times it is thrown (v15; 13% v14): the leader keeps his answer for it, and
since ANSWER3 he can earn a second one. So knockdowns are now worth what the game's name says, but the chance makes few of them. Making
the chance land more often is the next lever if he wants more swings; COMEBACK1 warned that would feel cheap.

**What it costs.** No release gate gets worse. v15: 9/10 like today (the same first-activator gate, 54.3 v 53.7; noise is about 1 point).
v14: **10/10** with B+R+M, with or without the chance. On v14 the chance alone breaks a gate (Boxer v Kickboxer 60.5%, bar 60); with
B+R+M under it, 57.2% - another reason to make knockdowns worth more before the chance is built. The trailer overall (9+ behind at some
point) wins slightly less than today (17.1% v 18.1% on v15): a dearer knockdown helps whoever scores it, and the leader scores more of them.

**Built as a TEST set, never LIVE:** **TEST 1.5kd** = TEST 1.5 + B+R+M (`proto/mmaduel/engine/kd_test.json`), a third choice on the pick
screen's RULES row and in Settings, on the page (v0.608.3) and in the game. LIVE 1.4 and TEST 1.5 are unchanged. The chance itself is not on
the page or in the game (COMEBACK1 is still only measured); this set is only the knockdowns.

## What the player sees (TEST 1.5kd)
- Under the KNOCKDOWN ribbon a second banner: **THE COUNT COSTS YOU / HIM** and one line, e.g. `-2 BREATH · 2 PLACES · HEAD +1 A HIT · -1 READ · HE +2 MOMENTUM +1 READ`.
- His next turn: the third place of his strip is shut (red stripes, KNOCKED DOWN), GO's line reads `2 SLOTS (DOWN)`, a card that will not fit
  says `knocked down: 2 places`, a full strip says `You were knocked down: 2 places this turn`.
- Breath, Reads and Momentum change on the HUD bars at once (the engine's own numbers).
- Stills, opened: `docs/comeback2/knockdown_banner_web.png`, `knockdown_places_web.png` (page), `knockdown_banner_godot.png` (game: banner +
  shut place in one frame). Same bout on both: TEST 1.5kd, you the BJJ man v the Boxer, seed 800. Nothing is cut by the 1080 edge (both checks
  empty). On the Godot screen the banner sits over the top HUD's breath row, where the screen's `fx_ribbon` puts every "drop" ribbon. The
  Godot stills harness does not draw the fighters (as in ANSWER3's stills).

## The rule keys (flag-gated, all off by default; `proto/mmaduel/engine/comeback2/kd2.mjs`, port `scripts/rules/mmaduel/MDKd2.gd`)

| key | arm | what it does | TEST 1.5kd |
|---|---|---|---|
| `kdBreath` N | KDB | the downed man gets up with N less breath (not below 0) | 2 |
| `kdPlaces` N | KDB | his next own strip has N places (then back to 3) | 2 |
| `kdRattle` N | KDR | every landed head hit on him (damage > 0) does +N until the bell | 1 |
| `kdReadLoss` N | KDR | he loses N Reads | 1 |
| `kdMomGain` N | KDM | the scorer gains N Momentum (cap momMax) | 2 |
| `kdReadGain` N | KDM | the scorer gains N Reads (cap readsMax) | 1 |
| `kdMomWipe` 1 | KDM | the downed man's Momentum to 0 | 1 |
| `kdTkoRound` / `kdTkoBout` N | KD3 | N knockdowns of one man in a round / the bout = TKO (method TKO_KD) | - |

Every knockdown (a big head hit, or the chance's on an opening) logs `KD_COST {p: downed, by, sta, places, rattle, reads, momWipe, mom,
readGain, count}` after `KNOCKDOWN`. State: `f.kd2 = {cap, capAct, rattle}` on the downed man. Hooks (each behind `rules.kd2`, set at
createMatch when any key is on): v12/resolve.mjs applyDamage + strike (+ the chance's knockdown), v12/turn.mjs checkPlan / endActivation /
advance, v12/sim.mjs (plan enumeration, the value of a fighter carrying the cost), v12/state.mjs cloneF, v12/bots.mjs harm (a knockdown
weighs 4 today; 4 + its cost in the bots' own value weights with the keys on: 10.4 for B+R+M). turn.mjs and sim.mjs were not in the brief's
OWNS list; the places rule cannot work without them (the commit check and the bots' plan list), so both carry flag-gated one-line hooks.
Not changed: comeback1/cb.mjs (the chance's own knockdown weight in the bots stays 4; the KD_COST still applies to a chance knockdown).

## The loops
- **Knockdown -> weaker -> more knockdowns -> a finish:** small. Knockdowns a bout 0.27 -> 0.29 (v15), 0.18 -> 0.19 (v14); finishes 56.9 ->
  57.0; KO share 37.1 -> 38.3. Nobody was knocked down more than 6 times in any bout (check K8 and the one-rep trials); KD3's TKO fired in
  0-0.2% of screen bouts.
- **Knockdown -> the scorer gains Momentum / a Read -> more power cards:** capped by momMax 3 / readsMax 3; Momentum is wiped from the downed
  man, so the swing is one-way for one knockdown. Read premium does not grow (10.3 v 10.7).
- **Behind -> the chance -> a dearer knockdown -> the leader hurt -> the chance disarms:** capped by comebackUses 1 (never fired twice, K8).
- **One-rep trial** (50 bouts, Boxer v Wrestler, v15): control 0.20 knockdowns a bout, all four parts + the chance 0.32, no bout over 24
  activations, nobody down more than 2 times, no TKO_KD.

## The tables
- `docs/comeback2/screen_v15.md` - all 32 combinations, pair rows (2,400 bouts each).
- `docs/comeback2/tables_v15.md` - full instrument: CTL, CTL+CB, B+R, B+R+CB, B+R+M, B+R+M+CB (pairs 4,800, premium 2,400, policies 2,400,
  the whole grid n=25 a deck + sandbag plans, the picked plans re-run n=100 a deck; ~30,000 bouts an arm).
- `docs/comeback2/tables_v14.md` - CTL, CTL+CB, B+R+M, B+R+M+CB.
The controls' premium / policies / grid / top rows are ANSWER3's BX2 (v15) and ANSWER2's A2R (v14) rows: the same engine and seeds, proven by
my fresh control pairs matching theirs bout for bout (4,800 of 4,800 on each base). A reading note: SANDBAG/LOOK (COMEBACK1's plan) waits for a
lit chance; with no chance in the arm it is the LOOKAHEAD bot itself, so where it tops a "best fixed plan" line (B+R, B+R+M) it is not a
fixed plan; the best real fixed plan there is BODY/COVER/rec4/READ (Boxer 44-45%, v15) - every gate passes either way.

## Checks
`node proto/mmaduel/engine/check_comeback2.mjs` -> COMEBACK2 CHECK: 12/12
- K1 default logs unchanged: 48 bouts (v14 / v15 with rulings, chance off and on) hash to `docs/comeback2/golden_logs.json`, cut on the base before any edit.
- K2 no rules file and not LIVE (rulings.json) carries a knockdown key. K3 KDB breath + 2 places, back to 3 after his turn (log check over 40 bouts).
- K4 KDR +1 on landed head hits only, to the bell, a Read lost. K5 KDM Momentum / Read with their caps. K6 KD3 at 3 in a round / 4 in a bout.
- K7 a chance knockdown pays the cost too. K8 (v14, v15) the loops are capped. K9 the bots price the dearer knockdown. K10 the arm names = the keys.
- K11 kd_test.json (TEST 1.5kd) = the measured arm B+R+M key for key.
Regression: check_v12 33/33, check_v13 17/17, check_v14 13/13, check_answer3 7/7, check_comeback 10/10, check_guard 14/14, check_signature 12/12,
check_run 11/11; check_v15 7/8 and check_answer2 7/8 fail the same lines on main (V0 engine byte-identity; A2 "rulings carry no ANSWER2 key",
which ANSWER3's live ruling changed). check_web gained a TKO_KD finish (a TKO look, "too many knockdowns") because the engine can now end that way.

## Files
- `proto/mmaduel/engine/comeback2/`: kd2.mjs (the rule), arms_k2.mjs, run_k2.mjs (COMEBACK1's runner + the knockdown fields), stats_k2.mjs,
  tables_k2.mjs, lane_k2.sh, golden_k2.mjs, gold_cmp.mjs; `check_comeback2.mjs`; `kd_test.json` (TEST 1.5kd).
- Hooks: v12/resolve.mjs, turn.mjs, sim.mjs, state.mjs, bots.mjs.
- Page: web/kdcost.mjs (new), loader.mjs (RULESETS v15kd, applyTestSet), play.mjs (the banner, a full strip), options.mjs, turnui.mjs, board.mjs,
  mmaduel.css (the shut place), showdata.mjs / words.mjs (TKO_KD), version.mjs (0.608.3).
- Game: scripts/rules/mmaduel/MDKd2.gd (new) + hooks in MDResolve, MDTurn, MDState, MDSim, MDBotDef, MDContent (v15kd, apply_test_set);
  scripts/ui/mmaduel/PCKdCost.gd (new), PCDecor (banner), PCActs, PCOptions, PCPanels, PCBoard (the shut place), PCText (regenerated), PCText4
  (TKO_KD), PCStillsK2.gd (stills); assets/data/mmaduel_kd_test.json; tests: rules match set v15kd (+ fixtures), data sync pair.
- Rows (deleted at the end): E:/FightCamp/wt_tmp/COMEBACK2/.

COMEBACK2 DONE
