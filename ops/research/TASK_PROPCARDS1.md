# TASK PROPCARDS1 - four cards and three answer riders from the owner's proposal workbook, measured one at a time (S615)

Kind: probe (engine keys + cards + measurement + two critics; no page, no game screen). Model: Opus 5.5, high. Discipline: rules
design on the JS engine, the KD20 instrument (ten gates), a fixed-plan grid search. Launch: AFTER RULEIDEAS1 is collected (it
edits the same v12 files; Claude names the base in the launch prompt).

## Why
The owner sent a workbook (11 Dec): an audit of our rulebook and 26 card concepts, with the note "The 25 cards in my proposal
are new design concepts, not verified edits to all existing card records". Claude's read is docs/PROPOSAL1_REVIEW_S615.md (read
it whole): 17 of the 26 are cards we have; four are new and worth a probe, and three ideas are better as a second line on
answers we already have. Asked "Do I queue those four cards and three answer additions for measuring after RULEIDEAS1 lands?",
he answered: **"yes queue them after ruleideas1"**. This task measures those seven, each alone, at OUR numbers.

Two things of the proposal are NOT taken, by design - do not bring them in: (1) answers that cost points and breath (ours are
free and played on his turn, one a turn); (2) its damage scale (its strikes do 1-3; ours 2-6 on a head of 12).

## The seven, each behind its OWN key, off by default (start sizes; you tune inside the bars)
A. CHECK HOOK (`rules.pc_checkHook` + a card): an ANSWER card, uncommon. It fits a head punch or a push thrown right after a
   step in on the same strip (his Step In / Close Distance / Cage Cut, then the attack): a full stop and 2 back to his head.
   Against anything else it is no better than Basic Cover. What it adds: a NO ATTACK slot before an ATTACK becomes something
   to read.
B. DOUBLE JAB (`rules.pc_doubleJab` + a card): a strike, uncommon, FAST, head. Two hits, each with its own hit check; ONE
   answer stops only one of them. Start: 1 place, 2 breath, 1 + 1 damage, MID / CLOSE, once a turn. Second size if the first
   fails its bars: 2 places, 2 breath, 2 + 2. What it adds: "answer the first or take it" on a single card.
C. ANGLE STEP (`rules.pc_angleStep` + a card): a step, uncommon, 1 place, 1 breath, once a turn: one step in or out (your
   pick) and your next strike this turn +1 to hit. Read ops/research/TASK_PIVOT1.md first if it exists (his parked Pivot /
   Angle off card: "turn off his straights and take the angle"); a second size may add "his Jab and Cross are -1 to hit on
   you until his turn ends".
D. FEINT TO LEVEL CHANGE (`rules.pc_feintLevel` + a card): a feint, uncommon, 1 place, 1 breath, MID / CLOSE. On his strip it
   shows as ATTACK - STRIKE, as the Shoulder Feint does. If he answers it: his answer is spent, +1 Momentum. If not: your
   next takedown this turn +2. The view and the bots hold the same information (the scramble check).
E. SLIP PAYS (`rules.pc_slipPays`): a clean stop with Slip gives your first strike of your next turn +1 to hit.
F. SPRAWL PAYS (`rules.pc_sprawlPays`): a clean stop with Sprawl puts the fight at CLOSE. Second size: and +1 Momentum if
   your Wrestling is the higher.
G. STAND-UP FALLBACK (`rules.pc_standFallback`): a Technical Stand-Up that fails still takes 1 off a submission in progress.

## Do - in order; a one-rep trial (50 bouts Boxer v Wrestler and Kickboxer v BJJ, the log read by eye) before every full run
1. Base: the one Claude names in the launch prompt (TEST 2.1, plus any RULEIDEAS1 key the owner has said yes to by then).
   Control = the base with every new key off: byte-identical bout logs (a check).
2. EACH KEY ALONE on the full instrument (KD20's: 4,800 pairs, the 800-bout premiums, the fixed-plan grid SEARCH - a pass
   needs a search for the best fixed plan, memory S600). The ten release gates beside the control, plus its own bars:
   A: fires 0.3-1.5 times a bout where it is in the deck; the men who must step in (Boxer, Wrestler) stay 45-55 and lose no
      more than 3 points; stuck turns stay under 4%; the thinking premium does not fall.
   B: TAKE IT is chosen against it in 20-80% of its plays (a real choice); the Boxer stays under 55; the finish rate does not
      rise by more than 1 point; its owner gains +1 to +4.
   C: played 0.5-2 times a bout; its owner gains +1 to +3; stuck turns do not rise.
   D: the feint is answered in 30-70% of its plays; the Wrestler stays under 55; his takedown rate rises by no more than 5
      points.
   E, F, G: each fires 0.3-1.5 times a bout; no fighter gains more than 3 points; G: the BJJ man stays at 45 or more.
   A key that fails gets at most TWO re-sizing rounds, then it is reported as failed with what was tried.
3. THE SURVIVORS TOGETHER on the full instrument: the ten gates and "no fighter beats all three".
4. TWO FRESH CRITICS (one reads the code) on the survivors: ops/research/CRITIC_PACK.md + CRITIC_ACCESS.md, our rulebook
   (docs/allcards/rulebooks/ours.md), your tables; neither sees an earlier score or our view. DEPTH and BALANCE only (nothing
   is played: no fun / PLAY score, no fun words). Each ends with its list to 10/10 and DRAWS its 10/10 (1920x1080 HTML,
   `python tools/render_mockup.py`). Bar: DEPTH 7.

## Feedback loops
- Double Jab -> two landed punches in one place -> the Boxer's Combo chain (and any kept counter RULEIDEAS1 left on) fills
  twice as fast -> harder punches -> more damage. Caps: once a turn, the chain's cap of 3. Stop a run at the Boxer above 60.
- Check Hook -> stepping in is punished -> fewer steps in -> more turns out of range -> stuck turns. Cap: it fits only the
  attack right after a step on the same strip. Watch stuck turns (under 4%) and the two men who must close.
- Feint to Level Change -> Momentum -> Chain Drive (+2 to a takedown) -> the takedown -> Control. Caps: Momentum 3, once a
  turn. Watch the Wrestler (stop above 60).
- Slip pays -> a better first strike -> more damage -> (no gain back into the Slip). Cap: +1, one strike.
- Sprawl pays -> CLOSE -> the sprawler's hooks and knees, or the wrestler's next shot from his best range. Watch both sides
  of it: the Wrestler must not GAIN from being sprawled on.
- Stand-up fallback -> fewer submissions -> fewer finishes -> longer bouts. Watch the BJJ man (45+) and the finish rate.
- Angle Step -> +1 to hit -> no loop; once a turn.
- Stop any run at a fighter above 70%, a finish rate above 70%, or cells that converge.

## VISUAL GATE
VISUAL: docs/propcards1/bars.png - the seven keys' bars and the gates side by side, 1920x1080, `python tools/render_mockup.py`,
opened. The critics' two 10/10 drawings, opened.

## Not allowed
No change to LIVE / TEST files (rules_v19.json, kd_test.json, test21.json, content_v19.json, rulings.json): your keys and
cards live in your own files and guarded lines; every key off = byte-identical bout logs. No paid answers, no clinch card
(the clinch is off: Q-S294-465), nothing else from the workbook. No page / game screen (the owner sees the numbers first; a
TEST row entry is Claude's step after his yes). No fun words. Never `git add -A`, `reset --hard`, `checkout .`, `clean`, a
bare stash. Node at idle priority, at most 2 node lanes while the watchdog reads GREEN or AMBER and FREE physical RAM is 3 GB or more - pause them under 3 GB free, resume at 4 GB (S615: the PC rests at 78-90% RAM with no game running, so the old 80% line never cleared and stalled RULEIDEAS1); the watchdog before each batch: `powershell -NoProfile -ExecutionPolicy Bypass -File
ops\Tools\pc_watchdog.ps1 -Once` (RED = wait 5 min). Other workers edit the v12 files behind their own keys: touch only your
guarded lines. Do not pipe a command into grep inside a chained shell line (a hook makes it hang). Rows under
E:/FightCamp/wt_tmp/PROPCARDS1; delete them once tabled. Nothing opens on the owner's screens (images with the file tool
only). Run `python ops/Tools/prior_research.py answer counter feint double hit step angle` before the first probe.

## Work
The worktree and branch Claude names in your launch prompt (sparse, node only). Commit by explicit paths (`git add --sparse`
if git refuses a path), push the branch, never merge.

## Contract
- OWNS: proto/mmaduel/engine/propcards1/, proto/mmaduel/engine/check_propcards1.mjs, proto/mmaduel/engine/v12/odds.mjs,
  proto/mmaduel/engine/v12/resolve.mjs, proto/mmaduel/engine/v12/state.mjs, proto/mmaduel/engine/v12/turn.mjs,
  proto/mmaduel/engine/v12/view.mjs, proto/mmaduel/engine/v12/bots.mjs (guarded lines only), docs/PROPCARDS1_RESULT.md,
  docs/propcards1/, ops/research/PROPCARDS1_CRITIC_A.md, ops/research/PROPCARDS1_CRITIC_B.md
- RED_TEST: proto/mmaduel/engine/check_propcards1.mjs (all seven keys off = byte-identical bout logs on the base; each key on
  does what "The seven" says, on scripted bouts; the feint leaks nothing - the scramble check; red before the layer exists)
- REGRESSION: `node proto/mmaduel/engine/check_kd20.mjs`, `node proto/mmaduel/web/check_web.mjs`,
  `node proto/mmaduel/engine/check_ruleideas1.mjs` (if it is on main by then)
- VISUAL: docs/propcards1/bars.png (opened)

## Result
docs/PROPCARDS1_RESULT.md, opening with ONE line for the owner in plain words (which of the seven hold, which do not). Then
for each key: what it does in one line, the gates beside the control, its own bars with PASS / FAIL and the rounds tried; the
survivors together; the critics' table (DEPTH / BALANCE, report, drawing) and their merged to-10 list; and the verdict a
key: READY FOR THE TEST ROW, or NOT YET (what fails, the next lever). `RESULT:` lines for each check and each measurement.
Last line `PROPCARDS1 DONE`.

## Prior research
docs/PROPOSAL1_REVIEW_S615.md (whole), docs/RULEIDEAS1_OWNER_LIST.md and docs/RULEIDEAS1_RESULT.md (the same method, the
keys already measured), docs/allcards/rulebooks/ours.md (the rules as built), docs/KD20_RESULT.md (the instrument and the
base's gates), docs/DEADTURN2_RESULT.md (stuck turns), docs/deckref/LESSONS.md, memory feedback_reactions_and_odds_s586
(something visible to react to, with several real answers) and feedback_thinking_not_guessing_s585.

## What would a human do?
A designer handed a list of card ideas from outside keeps the few that add a decision the game does not have yet, rewrites
them on his own game's numbers, switches each on alone, and only then looks at them together.

## Prefab check
None to take: the instrument, the lanes and the tables are ours. The ideas are from the owner's workbook; no text or number
of another game is copied.
