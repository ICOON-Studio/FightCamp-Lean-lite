# SYNERGY2A - second synergy set, probe arm A: Picked Apart, Dead Arm, Cut Off the Ring + STANCES (S602; node only)

Kind: rules probe (JavaScript switches + node tests + a probe; nothing ON, no .gd file, no page).
Model: any strong coding agent (Arena). Discipline: card-fight rules balance (proto/twohands/core).
Starts AFTER SYNERGY1B is merged: its marks module (proto/twohands/core/fight4_synergy.mjs) is what these effects build on. Branch off
main as it stands then.

## Why (his words, verbatim)
Asked (Q-S294-408) "Second synergy set: probe Picked Apart, Dead Arm, Cut Off the Ring and stances first?": **"Yes, those four"**.
His asks behind it: "disable 2 attacks for the next turn or lower guard for 1 round"; on stances: "make stances patter like a southpaw
get knocked down more easy when hit by a left". Answered "Yes, add stances".

## SYNERGY1B landed (S602, merged 62eaabb63 - read docs/SYNERGY1B_RESULT.md whole)
- The marks module exists, all switches OFF. Only syPay (make him pay) passed: `syPay 1, mkCap 2, mkDecay 0, mkClean 0`, two seeds.
  syMarks and syClock failed at every size: they cut early endings 6-22 points (they remove flat crit / rest heavy punches).
- mkCap / mkDecay / mkClean are SHARED by syMarks and syPay. Your effects are NOT marks: give them their own TUNE fields.
- Measure every arm twice: with syPay off (today) and with syPay on at its passing size. The bars are two-sided: early endings
  must stay within 5 points of the off arm of the SAME seed, falling counts as much as rising. One seed of 420 moves a style share
  about +-3 (95% +-6): confirm every pass on a second seed, as SYNERGY1B did.

## Prior research (read first)
- ops/research/EFFECTS_SCOPE_S601.md - the table of effects (whose, earned by, takes away, his answer) and JOHN'S RULES: one exchange =
  one turn; never more than 2 cards off for one exchange, or the guard off on beats 2-3 of one exchange; the build-up is a meter both
  men see; one active effect a man; each fires once a round; the house fighter plays by the same rules.
- ops/research/TASK_SYNERGY1.md sections "His follow-up" and "STANCES" (the four stance arms and their bars).
- docs/SYNERGY1B_RESULT.md (the marks, how they are switched, what passed) and docs/PROGRESS5_RESULT.md (every edge ends fights early
  10-16 points more often - the early-ending bar).
- docs/KICKBAL1_RESULT.md section "How it was measured": the method to copy (switches at 0 = main byte-identical, a one-rep trial,
  a FIXED-PLAN SEARCH before any bar counts, both bot levels, a control arm).

## What would a human do?
A card-game designer adds each effect as its own switch, proves all-off is today's game to the hash, then asks of each: can a
player farm it with one fixed habit, does it end fights early, and does the victim have a real answer (the table's last column).

## Prefab check
None needed: pure rules on our own engine.

## The task
1. Card tags if missing: lead / rear hand, head / body (already in CARDS?), and a ring track for Cut Off the Ring (how far each man is
   from the ropes, moved by Step In / Step Back). Tags change no result with the switches off.
2. Four switches in TUNE, default 0 = today:
   - `fxPicked` Picked Apart (out-boxer): 2 standing jab marks -> his blocks are off on beats 2-3 of the next lead.
   - `fxDeadArm` Dead Arm (body puncher): 3 body punches landed or blocked low -> his 2 rear-hand punches cannot be played next exchange.
   - `fxCutOff` Cut Off the Ring (pressure): 3 Step Ins push him to the ropes -> no Step Back cards next exchange.
   - `stance` STANCES, four sub-arms each its own number: `stOpen` (stances differ: jab / body jab hit -N for both, rear straight +N for
     both), `stOutside` (an outside-foot step card: the holder's rear hand +N next beat; the other man can take it back), `stLiver`
     (body punches from the correct side crit more v a southpaw, the mirror for the southpaw), `stSparred` (a man who sparred southpaws
     loses the jab penalty). A southpaw is at most one fighter in four in the population.
   Each effect: one active a man, fires once a round, a meter both see (state on the fighter object the page can read).
3. Tests (node, in proto/twohands/core/fight4_check.mjs style): one check per switch (0 = today's hash; N = the effect happens when
   earned and never when not); same-stance bouts byte-identical with `stance` on.
4. Probe (proto/twohands/tools/synergy2a/): each arm alone, then the arms that pass together. Population: Silk / Iron / Ghost in all ordered
   pairings, never identical fighters, corners alternate; 120 bouts a row, a second seed on any row near a bar; lv1 and lv2 bots.
   For each arm: the FIXED-PLAN SEARCH (the habit that farms the effect, vs the house bot) <= 60%; early endings no more than +5 over
   main; the effect fires in 10-40% of rounds; the victim's answer (the table's last column, as a fixed plan) beats ignoring it.

## Feedback loops
- Each effect feeds the earner's next exchange; does it feed back (an effect that makes the next effect easier to earn)? Dead Arm
  removes rear punches -> fewer counters -> more body punches land -> Dead Arm again. Cap: once a round per man, one active a man.
  Cut Off the Ring: no Step Back -> more Step Ins land -> cap: the ring track resets on a clinch break and at the bell.
- One-rep trial (20 bouts, every switch on at its first size) before the full probe: print fires per round and early endings.

## Contract
OWNS: proto/twohands/core/fight4_synergy.mjs (extend), proto/twohands/core/fight4_rules.mjs (switch reads only, default 0),
proto/twohands/core/fight4_check.mjs (add checks), proto/twohands/tools/synergy2a/**, docs/SYNERGY2A_RESULT.md, docs/synergy2a/**.
RED_TEST: a new check in fight4_check.mjs that each effect fires when earned - red on main (the switches do not exist).
REGRESSION: `node proto/twohands/core/fight4_check.mjs` and `node proto/twohands/core/fight4_kick_check.mjs` pass unchanged; all switches 0
= main's hash.
VISUAL: none (rules only; the page comes later, both homes).

## Rules
Node only, never Godot, no .gd file. Never delete, skip or loosen an existing test. Your own arena/ branch, open a pull request, never
merge. Everything on the mirror is public.

## End
docs/SYNERGY2A_RESULT.md: a table per arm (bars, both bot levels), which arms pass, the sizes chosen, what failed and the next step;
RESULT lines (`RESULT: <command> -> <exact line>`); last line `SYNERGY2A DONE` or `SYNERGY2A FAILED: <reason>`.
