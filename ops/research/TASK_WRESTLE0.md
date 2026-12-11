# TASK WRESTLE0 - the guard pull needs a grip: measured alone (S615)

Kind: probe (engine keys + measurement; no page, no game screen). Model: Opus 5.5, high. Discipline: rules design on the JS
engine, the KD20 instrument (ten gates), a fixed-plan grid search.

## Why
The owner, on a screenshot of v0.609.29 (his ? strip read PULL GUARD with the two men standing apart): "how is it possible to
pull guard from standing ? you havent broken down the clinch,takedown,wrestling aspect ?". Scope:
ops/research/WRESTLE_SCOPE_S615.md (read it whole). Asked "Do I fix the guard pull first and then break down takedowns and
the clinch, in that order?" he answered **"Yes, in that order"** (board Q-S294-466). This task is phase P0: the guard pull,
alone. The takedown chain and the clinch come after CLINCHTOOL1 (phase P1) - nothing of them here.

Today (LIVE 1.9): Pull Guard is played from standing at MID or CLOSE or from the clinch, costs 1 point and 1 breath, puts
the other man in the puller's closed guard at once; a miss changes nothing; its family is the clinch entry, so no answer
card that sits in any deck fits it (Underhook Frame does, and is in no deck). The earlier map called it "a free door".

## The change, behind keys of its own, all off by default
A. THE GRIP (`rules.wr_pullNeedsGrip`): Pull Guard is legal only at CLOSE or in the clinch. At MID it sits under NOT NOW
   with the plain reason "you need a hand on him: step in first".
B. AN ANSWER (`rules.wr_pullAnswered`): Sprawl and Underhook Frame fit a guard pull (a full stop by the fitting card hits
   back as any fitting answer does). The ? still says ATTACK - GRAPPLE.
C. A PRICE (`rules.wr_pullPrice`): a guard pull that is stopped or fails leaves the puller SITTING for the rest of that
   turn - he is in open guard on the bottom with the other man standing over him (the position a knockdown already uses:
   the other may Follow Down or step away), not back on his feet for free. Second size if the first breaks the BJJ man:
   the puller stays standing but is Off Balance on the other man's next turn.
Each key alone, then A + B + C together.

## Do - in order; a one-rep trial (50 bouts BJJ man v Boxer and BJJ man v Wrestler, the log read by eye) before every full run
1. Base: TEST 2.1 as the page plays it (LIVE 1.9 + kd_test.json + test21.json + rulings.json). Control = the base with
   every new key off: byte-identical bout logs (a check). Report today's numbers first: how often Pull Guard is played, from
   which range, how often it works, how often it is answered, the BJJ man's share of turns on the ground and his win rate
   against each of the three.
2. EACH KEY ALONE and all three together on the full instrument (KD20's: 4,800 pairs, the 800-bout premiums, the
   fixed-plan grid SEARCH - a pass needs a search for the best fixed plan). The ten release gates beside the control, plus:
   - the BJJ man stays at 45% or more overall and loses no more than 4 points against any one style;
   - his share of turns on the ground falls by no more than a quarter;
   - a guard pull is answered in 20-60% of its plays under B (a real question for the other man, not a sure stop);
   - under A, the turns he spends stepping in to pull do not push his stuck turns above 4%;
   - no other fighter gains more than 3 points; finishes stay at or under the gate.
   A key that fails gets at most TWO re-sizing rounds, then it is reported as failed with what was tried.
3. If the BJJ man falls under 45 with A + B + C at any size: say so, and name the ONE compensation that keeps the grip rule
   (e.g. his Clinch Entry at 1 breath, or a pull from a caught kick) with its numbers - do not drop the grip rule to save him.

## Feedback loops
- A harder guard pull -> the BJJ man reaches the ground less -> fewer submissions and less Submission threat (his
  signature) -> he loses more -> (no loop back). Capped by the bars above; stop a run if he falls under 40.
- Sprawl fits the pull -> decks with Sprawl (Kickboxer, Wrestler) gain against him, the Boxer (no Sprawl) does not: watch
  the three match-ups apart, not only the mean.
- The price (sitting) -> the other man may Follow Down into his guard - which is where the BJJ man wants to be: check the
  bots do not learn to fail pulls on purpose (report how often a stopped pull ends with him in guard anyway).
- Stop any run at a fighter above 70%, a finish rate above 70%, or cells that converge.

## VISUAL GATE
VISUAL: docs/wrestle0/bars.png - the keys' bars and the gates beside the control, 1920x1080, `python tools/render_mockup.py`, opened.

## Not allowed
No change to LIVE / TEST files (rules_v19.json, kd_test.json, test21.json, content_v19.json, rulings.json): your keys live in
your own files and guarded lines; every key off = byte-identical bout logs. Nothing of the takedown chain, the front
headlock or the clinch (later phases). No page / game screen (the owner sees the numbers first; a TEST row entry is
Claude's step after his yes). No fun words. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a bare stash. Node at
idle priority, at most 2 node lanes while the watchdog reads GREEN or AMBER and FREE physical RAM is 3 GB or more - pause
them under 3 GB free, resume at 4 GB; the watchdog before each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File
ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Other workers edit the v12 files behind their own keys: touch only your
guarded lines. Do not pipe a command into grep inside a chained shell line (a hook makes it hang). Rows under
E:/FightCamp/wt_tmp/WRESTLE0; delete them once tabled. Nothing opens on the owner's screens (images with the file tool only).
Run `python ops/Tools/prior_research.py guard pull takedown sprawl grip` before the first probe.

## Work
The worktree and branch Claude names in your launch prompt (sparse, node only). Commit by explicit paths (`git add --sparse`
if git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/wrestle0/, proto/mmaduel/engine/check_wrestle0.mjs, proto/mmaduel/engine/v12/odds.mjs,
  proto/mmaduel/engine/v12/resolve.mjs, proto/mmaduel/engine/v12/state.mjs, proto/mmaduel/engine/v12/turn.mjs,
  proto/mmaduel/engine/v12/view.mjs, proto/mmaduel/engine/v12/bots.mjs (guarded lines only), docs/WRESTLE0_RESULT.md,
  docs/wrestle0/
- RED_TEST: proto/mmaduel/engine/check_wrestle0.mjs (all keys off = byte-identical bout logs on the base; A: a pull at MID is
  not legal and says why; B: Sprawl / Underhook Frame stop it on a scripted bout; C: a stopped pull leaves him sitting; red
  before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`
- VISUAL: docs/wrestle0/bars.png (opened)

## Result
docs/WRESTLE0_RESULT.md, opening with ONE line for the owner in plain words (does the grip rule hold, and what it costs the
BJJ man). Then today's numbers, each key beside the control with PASS / FAIL and the rounds tried, the three together, the
verdict: READY FOR THE TEST ROW, or NOT YET (what fails, the next lever). `RESULT:` lines for each check and measurement.
Last line `WRESTLE0 DONE`.

## Prior research
ops/research/WRESTLE_SCOPE_S615.md (whole), ops/research/topics/takedowns_throws.md and topics/clinch.md (the sport's
rates), ops/research/FIGHT4MMA_MAP_S591.md (the guard pull as "a free door", the step back against a shown pull),
docs/KD20_RESULT.md (the instrument and the base's gates), docs/DEADTURN2_RESULT.md (stuck turns),
docs/GROUNDLADDER1_RESULT.md, docs/allcards/rulebooks/ours.md (the rules as built).

## What would a human do?
A grappling coach asked "can he pull guard from there?" says: only with a hand on him. The designer makes that the rule,
gives the other man a way to say no, and checks the guard player still has a way to the ground he can count on.

## Prefab check
None to take: the instrument, the lanes and the tables are ours.
