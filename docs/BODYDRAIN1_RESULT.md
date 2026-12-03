# BODYDRAIN1 - body punches take stamina, for every fighter (S596, 3 Dec)

The owner, playing the .exe, asked how to damage the other man's stamina. Today no punch takes it directly; only the
pressure fighter's body crit does (3). His answer: "shouldnt there be ? or at lkeast as a critical hit effect or something".

## Verdict: KEEP TODAY (no rule passed). The switches are in both homes, OFF.

## For the owner (plain words)
You are right in boxing terms, and we tried it four ways. Every version made the pressure fighter (Iron) worse, because
body shots draining stamina was HIS special mark: once everyone has it, he loses his edge, and his small stamina tank is
the one that runs dry first. Against the simpler house opponent he already wins only 43 bouts in 100 (the bar is 45), and
every drain version pushed him lower (37 to 41). The gentlest version - any fighter's body CRIT takes 1 stamina, Iron's
still takes 3 - is fine against the stronger opponent (styles 47 / 49 / 55) but costs Iron about 2 more points against the
simpler one (41). So it stays off until Iron is fixed on his own; after that, this gentle version is the one to switch on
(one line: `bdAll:1,bdPress:2`).

## How it was measured
Scratch copy `E:/FightCamp/wt_tmp/BODYDRAIN1/core` (main's rules + the FIGHT4BAL1 probe patch's habit/sim parts), `fight4_sim.mjs`
with an extra line: body punches' share of punches thrown, bouts where a man reached "tired" (stamina <= 3), man-exchanges
starting at 0 stamina, stamina drained a bout. n=30 a pairing a seed, seeds 30-33 (720 bouts an arm a bot), both corners.
Baseline = today's main (guardFade 10, feintAny + feintFree, outBody ON). Arms (TUNE switches, all OFF in main):
- `bdAll N` - a body crit by anyone takes N stamina; the pressure fighter takes N + `bdPress` (default 1).
- `bdHit 1` - every landed body punch takes stamina by weight (light 0, medium 1, heavy 2), a crit doubles it, the
  pressure fighter's crit + `bdPress`, and his landed body punches + `bdPressHit`.
- `headDrain N` - a head crit takes N. Not run: the brief allows it only if a or b left the OUT-fighter short; they
  left the PRESSURE fighter short.
No-tune output identical before and after the switches went in (sim diff, and every fixture re-dumped equal but the 5
new TUNE keys).

## Table (one-step bot = level 1, two-step = level 2)

| arm | bot | styles Silk / Iron / Ghost (45-55) | Silk v Iron / Silk v Ghost / Iron v Ghost (none over 60) | worst fixed line (<10) | early (25-35) | body % thrown (20-45) | tired reached (>=33%) | at 0 stamina (<15%) | drained a bout |
|---|---|---|---|---|---|---|---|---|---|
| today | L1 | 53.3 / **43.3** / 53.8 | 59.5 / 47.0 / 46.0 | combo **11.3**, random 7.3, body 0.3 | 31.0 | 23.8 | 98.8 | 0.3 | 1.0 |
| today | L2 | 52.0 / 46.5 / 51.8 | 57.3 / 46.8 / 50.5 | - | 35.0 | 24.0 | 97.5 | 0.8 | 0.9 |
| a: `bdAll:2` | L1 | 56.8 / **38.8** / 55.3 | **64.5** / 48.3 / 42.0 | combo **10.5**, random 9.5 | 25.3 | 24.8 | 99.0 | 0.8 | 3.5 |
| a: `bdAll:3` | L1 | 56.8 / **38.8** / 54.8 | **64.3** / 49.0 / 41.5 | combo **10.3**, random 9.3 | 27.0 | 25.0 | 99.0 | 0.8 | 5.0 |
| b: `bdHit:1` | L1 | 56.8 / **37.3** / 56.8 | **62.3** / 49.5 / 37.0 | random **11.5**, combo **10.8** | 25.8 | 24.8 | 98.8 | 0.5 | 4.2 |
| a gentle: `bdAll:1,bdPress:2` (Iron keeps 3) | L1 | 53.3 / **41.3** / 55.5 | 60.0 / 46.5 / 42.3 | not run | 29.0 | 24.3 | 99.3 | 0.3 | 2.3 |
| a gentle: `bdAll:1,bdPress:2` | L2 | 46.8 / 48.5 / 54.8 | 52.0 / 41.8 / 49.3 | not run | 35.8 | 24.3 | 98.0 | 0.8 | 2.3 |
| b + Iron's mark: `bdHit:1,bdPressHit:1` | L1 | 55.0 / **41.3** / 53.8 | **60.8** / 49.5 / 43.3 | not run | 27.5 | 25.3 | 98.8 | 0.5 | 5.6 |
| b + Iron's mark | L2 | 53.5 / **44.5** / 52.0 | 57.5 / 49.3 / 46.8 | not run | 32.3 | 24.5 | 98.8 | 0.8 | 5.6 |

Iron per seed (L1, paired dice): today 40 / 47 / 45 / 41; `bdAll:2` 31 / 42 / 43 / 39; `bdHit:1` 33 / 33 / 45 / 38;
`bdAll:1,bdPress:2` 41 / 43 / 39 / 42. The cost is the same sign on every seed for a and b.

## Reading
- The stamina bars were never the problem: "tired" is reached in ~98% of bouts and a man starts an exchange at 0 in under
  1% of them on every arm (no stun-lock; the +1 back an exchange and the corner hold the loop). Body punches stay a real
  choice at 24-25% of punches thrown on every arm (they did not become the only answer).
- What breaks is the style table: the pressure fighter loses 4-6 points with a or b, 2 with the gentle versions, on the
  one-step bot, where today already has him under the bar (43.3). Silk v Iron climbs over 60.
- Closest miss: `bdAll:1,bdPress:2` - passes the two-step bot's styles (46.8 / 48.5 / 54.8) but the one-step bot has Iron
  at **41.3** (bar 45; today 43.3) and Silk v Iron at 60.0 (bar: not over 60); ending early on L2 35.8 (today 35.0).
- Next (my call, not built): Iron's one-step deficit is today's problem, not this rule's. Once he sits at 45+ on both
  bots, re-run `bdAll:1,bdPress:2` with lines=1 and switch it on; the .exe readouts below are ready to write then.

## What landed (OFF, two homes)
- `proto/twohands/core/fight4_rules.mjs`: `bdAll / bdHit / headDrain / bdPress / bdPressHit` (0 / 0 / 0 / 1 / 0 = today),
  `drainOf(f, c, res)` (exported), a `drain` stat; the beat line says "it takes N stamina" as before.
- `scripts/rules/fight4/F4Rules.gd` `drain_of()` + the same keys in `F4Data.gd`; fixtures re-dumped (the switches set now
  runs `bdHit:1,bdPressHit:1,headDrain:1` so the port is walked: 74 drain lines).
- `fight4_check.mjs`: 5 drain checks (today's rule, bdAll, bdHit, headDrain, a forced out-fighter Body Cross crit) -
  FIGHT4_CHECK ok=139 bad=0.
- Godot: fight4_rules_match_test failures=0 (33 bouts), fight4_rules_edge_test failures=0, fight4_screen_test failures=0,
  fight4_bot_match_test failures=0 (37 bouts, 2248 decisions).
- The .exe beat strip / card hover / stamina chip: NOT changed (the rule is not on).
- Logs: `E:/FightCamp/wt_tmp/BODYDRAIN1/` (r_*_L1/L2, s_*_L1/L2), probe copy of fight4_sim there.

BODYDRAIN1 DONE
