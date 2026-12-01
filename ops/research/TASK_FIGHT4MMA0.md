# TASK FIGHT4MMA0 - the new fight with KICKS, WRESTLING and SUBMISSIONS: the design map and a greybox (S591)

Kind: design + probe (a design page, a rules module, bots, numbers; no page, no pictures). Model: claude-opus-5-5.
Discipline: MMA - by the owner's call, S591 (2 Dec 2026): "fight is not that bad , but i want to see it with kicks and
wrestle and submisions". Seat: console worker (PC) - read `ops/research/WORKER_S566.md` first. Estimate: 4-6 hours.

## Why
`fight4` (the open exchange: one man LEADS and shows his first card and how many follow, the other ANSWERS what he
sees, every option shows its numbers) is the first fight the owner has not rejected. It is boxing only: ten punches,
head and body, three ranges and "out of reach", answers Block high / low, Slip, Roll, Step back, Trade, Clinch.
He wants the same fight with the rest of a real fight in it. This task decides HOW and proves it on a greybox before
anything is drawn. Rules `proto/twohands/core/fight4_rules.mjs` (264 lines), bots `fight4_bots.mjs`, sim
`fight4_sim.mjs`, habits `fight4_habits.mjs`, checks `fight4_check.mjs` (105). Numbers of today:
`ops/research/FIGHT4_S590.md` and `ops/research/COOLDOWN1_SLIPEND1_S591.md`. His steer so far, to keep: something
visible to react to with several real answers; hit %, crit % and damage on every option; movement is a card; a slip
that works ends the combination; little text on a card, the rest in the tooltip; every card shows the body part it
targets (head / body / legs - the page already draws legs).

## Do
1. READ what we own before inventing: `ops/research/topics/kicks_legs.md`, `topics/takedowns_throws.md`,
   `topics/ground.md`, `CARDREF2_MARTIAL_ARTS.md`, `DESIGN_CARDGAME_SCOPE.md`, `Q58_THE_GRAPPLE_BEAT.md`,
   `GRAPPLEFLOWS_MOVES_S379.md`, the kick work on the older pages (`docs/KICKFIX5_RESULT.md` and the ones it names),
   and what the clips we own can show (`ops/research/topics/clips_sources.md`, `Q157_DIGEST.md` grappling coverage,
   `ANIMO_PACK_S570.md`). Say in the map which study each choice follows.
2. THE MAP `ops/research/FIGHT4MMA_MAP_S591.md`, in plain words, one page a part:
   - KICKS: the cards (low kick to the LEGS, body kick, head kick, a teep, a knee in the clinch; elbows at Close if
     they earn a place), their ranges (a kick outreaches a punch), what a third bar LEGS does when it is hurt (to his
     steps, his step back, his own kicks) and the answers a kick adds (check, catch, step in and smother).
   - WRESTLING: the takedown as a LEAD card and as an ANSWER to a punch or a caught kick, the sprawl, the clinch as a
     position with its own cards (it is one answer today), who lands on top.
   - THE GROUND: the fewest positions that still read as a real fight (say why each is in), the top man's cards
     (strike, pass, attempt a submission), the bottom man's (guard, sweep, stand up, attack from the bottom), how and
     when the referee stands them up.
   - SUBMISSIONS: more than one roll - a hold that tightens over exchanges, what the man caught can spend to get out,
     what ends it. No instant-win roll.
   - THE EXCHANGE: keep fight4's shape everywhere (a lead that shows something, answers that see it, numbers on every
     option). Say exactly what the answering man sees standing, in the clinch and on the ground.
   - STYLES: three or four that differ by what they are good at AND by a cost (a boxer, a kicker, a wrestler, a
     submission man); what each can do badly but still do.
   - A table of every screen it appears on and what each is wired to; what is cut on purpose.
3. THE GREYBOX, as NEW files (do not edit fight4's): `proto/twohands/core/fight4m_rules.mjs`, `fight4m_bots.mjs`,
   `fight4m_sim.mjs`, `fight4m_check.mjs` - copy fight4's and extend. Every new rule a `TUNE` switch. Step A: kicks
   and the LEGS bar, standing only. Step B: takedown, sprawl, the ground and submissions. A one-step house bot is
   enough; it must use every new card when the numbers say so.
4. NUMBERS, both steps: 4 seeds x 30 bouts a pairing, every style against every style - the style table (bar: every
   style 42-58, every pairing 38-62), bouts ending early and HOW (knockout, body, legs, submission, referee - no one
   ending over 50% of the stoppages), the share of exchanges spent standing / clinch / ground (bar: no phase over 70%,
   the ground over 10% when a wrestler or submission man is in the bout), each new card's share of leads and of
   answers (a card under 2% is dead: say so), and fixed lines (a man who only kicks legs, only shoots takedowns, only
   pulls guard, only stalls on the ground): each under 15% - a fixed line that wins is a hole, report it, do not hide
   it by tuning.
5. RESULT `docs/FIGHT4MMA0_RESULT.md`: the tables, what is dead, what is a hole, what you would build first on the
   page and what you would cut, the questions that are the owner's (taste and scope only, each with a recommendation).
   Last line `FIGHT4MMA0 DONE` or `FIGHT4MMA0 BLOCKED: <why>`.

## Feedback loops
- LEG DAMAGE: hurt legs make his steps worse, so he cannot leave kick range, so he takes more leg kicks. Cap it (a
  floor on the step chance, a checked kick hurts the kicker, a caught kick is a takedown) and report legs-stoppages.
- TOP POSITION: the man on top lands strikes, strikes drain the bottom man, a drained man cannot sweep or stand, so he
  stays down. Cap it (the stand-up by the referee after N quiet exchanges, a stamina cost to hold a position) and
  report the longest ground run and how often the bottom man gets up or reverses.
- SUBMISSION HOLD: a tightening hold drains the caught man, a drained man escapes worse. Cap it (the attacker pays
  stamina every exchange he holds; a failed attempt gives up position).
- TAKEDOWN v SPRAWL: a failed shot hands the lead and position to the other man, who then strikes a tired wrestler.
  Say what stops this from making the takedown never worth it.
- One-rep trial first for each step: 4 bouts of one pairing with the log on, read by hand, before any table.

## Not allowed
- No edit to `fight4_rules.mjs`, `fight4_bots.mjs`, `fight4_sim.mjs`, `fight4_check.mjs`, `fight4.html` or any page:
  the main session is changing them daily. Your files are new ones.
- No page, no pictures, no render, no Godot. Node only (18+, ES modules), no install. At most 2 node jobs at a time;
  the watchdog before every table (`powershell -NoProfile -ExecutionPolicy Bypass -File ops\Tools\pc_watchdog.ps1
  -Once`, exit 1 = wait).
- No real fighter, promotion or copyrighted game's names, cards or rules text: study them, write ours.
- Commit only your paths (`git commit -m "<message>" -- <paths>`); push once at the end.

## Contract
- OWNS: proto/twohands/core/fight4m_rules.mjs, fight4m_bots.mjs, fight4m_sim.mjs, fight4m_check.mjs,
  ops/research/FIGHT4MMA_MAP_S591.md, docs/FIGHT4MMA0_RESULT.md, ops/research/s591_fight4m/ (run outputs)
- RED_TEST: - (node only: no kick, takedown or submission exists in fight4 today)
- REGRESSION: `node proto/twohands/core/fight4_check.mjs` -> `FIGHT4_CHECK ok=105 bad=0` (untouched);
  `node proto/twohands/core/fight4m_check.mjs` -> `ok=<n> bad=0`
- VISUAL: none

## VISUAL GATE
None: rules, bots and text. No picture, page or animation changes in this task.

## Prior research
Named in step 1. The verdicts this follows: S586 (the fight is an open exchange; hidden simultaneous picks are out),
S587 (a number lever moved a style only when it changed what a stamina point buys), S588 (a hand-played finding is a
guess until it is a habit over the bot), S590 (a rule that makes a resource scarce is judged on a bot that budgets
it; fixed lines beside every round), S591 (a slip that works ends the combination; cooldowns and slip-by-speed
measured and left off).

## What would a human do?
A coach explains a mixed fight as three places - on the feet, in the clinch, on the floor - and the doors between
them: a kick that is caught, a shot that is stuffed, a man who stands up. A designer keeps one way of playing in all
three and changes only what the cards are, so the player learns the game once.

## Prefab check
Our own rules and bots, our own studies. Nothing to buy or download.
