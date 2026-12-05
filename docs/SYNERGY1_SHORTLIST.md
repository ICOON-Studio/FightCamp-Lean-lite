# SYNERGY1M - card synergies: every seat's ideas in one shortlist (S600, 5 Dec 2026)

Owner's words (5 Dec): "we need some more synergies like shorten the cooldown of next card , bring back a card from discard pile,
draw a card from the draw pile, next shot guarantee crit ... you can propose you ideas here to approve for investing in them or no";
"ask dola, arena, goose, ziva, ludo, grokbots, chatgpt for more synergies and mechanics"; "also check your research on games like
breachway, clutchtime, kungfu card, mmc, ironbound how they go deep into the synergies".

Nothing here is probed or built. Depth and balance only; no fun score (nobody has played any of it). The page he reads:
docs/synergy1/shortlist.html -> docs/synergy1/shortlist.png.

## Who answered
| Seat | File | Answered? |
|---|---|---|
| Arena | ops/research/SYNERGY1_ARENA.md | yes, 10 ideas |
| ChatGPT | ops/research/SYNERGY1_CHATGPT.md | yes, 12 ideas + an Ironbound look-up |
| Kalli | ops/research/SYNERGY1_KALLI.md | yes, 9 ideas, then a second answer of 9 from the reference games |
| John | ops/research/SYNERGY1_JOHN.md | yes, 10 ideas, then 6 more + sourced tables on Breachway and Ironbound |
| Maria | ops/research/SYNERGY1_MARIA.md | yes, 9 ideas, then 10 from the reference games (her file opens with an older unrelated answer) |
| Claude | proposed to him first | 7 ideas; his reply "some good ideas here" |
| Goose | docs/SYNERGY1_GOOSE.md (issue 482) | NO: the file is not on origin/main on 5 Dec |
| Dola, Ludo, Ziva | - | NO: their apps were closed or need his sign-in |
| Grok bots | - | NO: no answer file (out of quota by his word earlier this week) |

## One fact the seats did not have: cooldowns are OFF in the game today
The brief told every seat "a medium punch cools down 1 exchange and a heavy punch 2". In the shipped rules that is a switch, and it is
OFF in both homes: proto/twohands/core/fight4_rules.mjs TUNE `cd: 0` (cdL 0 / cdM 1 / cdH 2 only apply with cd 1), and
scripts/rules/fight4/F4Data.gd `"cd": 0`. The fight page only shows the cooling pile when it is on (fight4.html `cdpile`).
COOLDOWN1 (ops/research/COOLDOWN1_SLIPEND1_S591.md) measured it: `cd:1` alone is inside every bar (styles 52 / 51 / 47 and
56 / 46 / 49, early endings 24 / 22), BUT "the bot does not plan a cooldown" - the house bot puts no price on a card that will sit out,
so the rows only show it does not break balance, not that it adds thinking. So his first two asks (shorter cooldown, a card back)
have nothing to act on until cooldowns are switched on. That is why idea C below is "switch cooldowns on AND give the player ways to
bend them", and why the house bot that prices a resting card is part of its cost.

## 1. Every distinct idea, merged
Agreement column: how many of the five seats (Arena, ChatGPT, Kalli, John, Maria) proposed it in some form; C = Claude's seven.
| # | Idea (merged) | Who (their name) | Reference it borrows | Agree | Verdict |
|---|---|---|---|---|---|
| 1 | Marks on him from set-up punches, cashed in for a SURE crit | Arena Openings; Kalli SHARP; John Set-Up Pips; Maria Read pips; ChatGPT Rhythm / Momentum (a bonus, not a sure crit); C3 The opening | Slay the Spire Mantra; MMC statuses; Exceed gauge | 5 + C | SHORTLIST A |
| 2 | Cut the flat "+10 crit" links (jab, body-to-head, hurt, tired, ropes, guard-broken): they become mark sources | all five | - | 5 | part of A |
| 3 | Clean defence feeds the attack (a slip / roll that makes him miss = a mark, a card back, a stored bonus) | Arena Make Him Pay; Kalli READ IT; John Roll and Come Up; Maria Catch and Shoot; ChatGPT Defensive Reading; C6 | StS Juggernaut / Vigor; BattleCON; Yomi | 5 + C | SHORTLIST B |
| 4 | The man who is losing has no way back (a gap, not an idea) | Arena (gap 8) | - | 1 | answered by B (the defender earns marks without the lead) |
| 5 | Light punches shorten a cooling card ("jab clock") | Arena Jab Clock; Kalli RELOAD / SET UP; John Jab Sets the Range; ChatGPT Cooldown Manipulation; Maria Double up; C1 Rhythm | Breachway; Wildfrost; Clutchtime assists | 5 + C | SHORTLIST C |
| 6 | Pay to throw a cooling card now (force it / sit down on it / rush) | Arena Force It; John Sit Down On It; Maria Rush the Cooldown | Hearthstone Overload | 3 | part of C |
| 7 | Each card prints its own rest (rest by card, not by weight) | Arena; Kalli REST CLOCK; Maria Cooldown is the Clock | Breachway | 3 | part of C (start with today's measured 0 / 1 / 2) |
| 8 | Order matters: hands alternate, head-to-body, named combinations | Arena Flow; Kalli RHYTHM; John Combination Grammar; Maria Named Patterns; ChatGPT Read the Rhythm; C4 | Kungfu Card runs; Yomi linkers; Hearthstone Combo; Balatro | 5 + C | SHORTLIST D |
| 9 | Double up: the same light punch twice, the second cheap | Kalli DOUBLE UP; Maria Double up; C2 | Dominion Throne Room; Hearthstone Combo | 2 + C | part of D |
| 10 | A full combination keeps the lead even when only blocked | Arena (Flow); Kalli STAY ON HIM; Maria Combo cards; ChatGPT Combo Continuation | MMC combo card | 4 | part of D, only for a FULL combination (blockKeep for every block was measured and stays OFF: Iron fell to 44) |
| 11 | A held heavy gets cheaper (or sharper) each exchange it waits; public | Arena Cocked Shot; Kalli HOLD IT / HELD SHOT; John Loading Up; Maria Load It Up / Hold the Big Shot | Clutchtime held card; StS Retain | 4 | SHORTLIST E |
| 12 | Body work builds across exchanges (lower guard / stamina top / costlier heavies) | Kalli BODY BANK / WIND; John Body Tax; Maria Bring the Hands Down; ChatGPT Work the Body; Arena Body Gone | StS Poison; MMC statuses | 5 | SHORTLIST F |
| 13 | Short named statuses with a printed wear-off | Kalli MARKS; John Statuses; Maria Statuses; ChatGPT Wear and Tear; Arena Damage Cards | MMC statuses; StS Wound | 5 | folded into A + F (one mark track, one body track - not a dozen icons) |
| 14 | Once-a-bout signature shot / tank-emptier | Arena Empty the Tank; Kalli HAYMAKER; John Signature Shot; Maria The Big Trick; ChatGPT Signature Punch; C7 | StS Exhaust | 5 + C | SHORTLIST G |
| 15 | The corner gives a one-use card (and / or a plan for the round) | Arena Corner Card; Kalli CORNER CALL / CORNER REST; John Corner Tricks; Maria Corner Cards / The corner is a decision; C5 | StS potions; MMC coach strategy + action | 5 + C | SHORTLIST H (this is his "draw a card", done without a pile) |
| 16 | A draw pile | (his ask) | - | 0 for, 5 against | NOT on the list: all five say it is the weakest of his four (it hides your own options and adds luck on top of the dice) |
| 17 | Face-down trap / Read card / hidden punch / hidden attack mode | Arena Read, Hidden Punch; ChatGPT The Trap | Hearthstone secrets; Yomi; MMC hidden mode | 2 | OUT: a hidden pick is a guess (S586 "hidden simultaneous picks are out"; S585 thinking premium) |
| 18 | Guard shown face up BEFORE the combination | Kalli SHOW THE GUARD; Maria A Guard You Can See | Clutchtime face-up defence | 2 | PARKED: it breaks see-then-answer (the core) and Kalli herself flags two defences stacking |
| 19 | Stances that stay in play (Philly shell, peek-a-boo...) | ChatGPT Stance Cards; John Stances; Kalli STANCE | Kungfu Card stances; Breachway persistents | 3 | PARKED: a second layer of style; after A-F are measured |
| 20 | Run or three of a kind cuts the exchange (takeover) | Kalli TAKEOVER; Maria Three in a Row | Kungfu Card disrupt | 2 | PARKED: D gives order a reason first |
| 21 | Clinch resets your clocks | John Tie Up and Reset / The Breather | Breachway Coolant Flow | 1 | a variant inside C (probe arm), not its own idea |
| 22 | Momentum scale that decides who led the round | John Momentum Scale; ChatGPT Momentum | Inscryption | 2 | OUT of this list: it is judging, not a card synergy (CARDS2 generalship already does it) |
| 23 | Every 3rd landed punch free | John Rhythm Counter | Breachway Hot Reload | 1 | OUT: a flat discount, no read |
| 24 | Long exchanges cost more | Maria | MMC | 1 | OUT: comboMax 3 already caps it |
| 25 | Gear (gloves, wraps) swaps or changes a card | John Gloves and Wraps; ChatGPT (Ironbound) | Ironbound relics (second-hand) | 2 | PARKED for the gym game (career layer), not the fight |
| 26 | Ring control card, cut off the ring | ChatGPT | - | 1 | OUT: the ropes already pay (cRopes -> a mark source in A) |

Where they agree (the strong signals):
- Build marks / pips on him, then a sure crit: Arena, John and Maria put it FIRST; Kalli put it first in her first answer (SHARP) and
  replaced it in her second with a rest clock; ChatGPT builds toward a bonus (+15 hit +10 crit), not a sure crit. Claude's #3. Net:
  the strongest single idea on the table.
- "Draw a card" is the weakest of his four for THIS game: all five, each for the same reason - the open hand is what makes the
  answer a read; a pile hides your own options and adds luck on top of dice that already decide too much. John, from Breachway's own
  rules: if we want "draw", do it Breachway's way - pull a known card back early, never shuffle.
- Cut the flat "+10 crit" links: all five. They are all the same shape ("A lands, the next thing gets +10") and pay the same reward.
- Defence should feed the attack: all five, and it answers Arena's gap - the man without the lead has no way back today.
- Every seat warns: "card back" and "shorter cooldown" are the same thing here (cooldown IS our discard pile). Keep one lever.

## 2. The shortlist: 8 ideas in three sets
Today's crit links being cut or changed (both homes, odds(): JS fight4_rules.mjs line ~184-190, GD F4Core.gd odds ~line 246):
cJab 10 ("behind the jab"), cBody 10 ("after the body punch"), cCounter 15 (+cCounterTrait 5), cHurt 10, cGassed 10, cRopes 10,
cBroken 10. The crit is capped at min(60, hit) in odds(): a sure crit has to step past that cap for one punch only.

Every probe below uses the same instrument, in this order (S600 rule "bars I write by hand passed a broken build twice"):
1. ONE-REP TRIAL: one seed x 30 bouts a pairing on the one-step bot, read the LOOP numbers the idea names (not the win rates) - does
   the resource fill, get spent, hit its cap, and clear when it should.
2. THE HOUSE BOT USES THE TOOL: fight4_bots.mjs value() / plansOf() / chooseAnswer() (GD F4Bot.gd / F4BotSim.gd) price the new
   resource; a bot that ignores it measures nothing (the COOLDOWN1 lesson).
3. THE FULL ROUND: `sh ops/research/s589_fight4/round2.sh <name> "<tune>"` = 4 seeds x 30, one-step and two-step bot. Bars as
   today: styles 45-55, pairings 40-60, early endings 25-40%, fixed lines under 10%, the thinking premium no lower than today
   (FIGHT4FIX1: 59.8 / 61.3).
4. A GRID SEARCH FOR THE BEST FIXED PLAN (e.g. "always jab-jab then cash in", "always hold the heavy"): the best fixed plan must not
   beat the house bot past 55%. A fixed line that wins is a solved mechanic, not depth.
5. Two fresh critics on DEPTH (bar 7), one code-checked; then him.
A rules change has TWO homes: the JS rules and scripts/rules/fight4, re-dumped with proto/twohands/tools/fight4_dump.mjs and the match
tests green.

### FIRST - one set, one resource (marks), covers his "guaranteed crit", "card back" and "shorter cooldown"

**A. THE OPENING** (his "next shot guarantee crit", earned)
- What it does: three marks on him make your next medium or heavy punch that lands a SURE crit. You put marks on him with set-up
  work: a landed Jab / Stiff Jab, a landed body punch, and his being hurt, out of stamina, on the ropes or guard-broken (1 each).
  Spend: throw a medium / heavy as the cash-in (all marks go): 1 mark +15 crit, 2 marks +30, 3 marks = it crits if it lands.
- Boxing truth: the jab finds the range, the body brings the hands down, then you sit down on the shot you set up.
- Replaces: cJab, cBody, cHurt, cGassed, cRopes, cBroken (six flat +10s become six ways to earn one mark). Marks made earlier IN the
  same combination count, so order matters (Jab, Body Jab, cash-in Overhand).
- Touches: JS odds() (the crit parts and the min(60, hit) cap for a cash-in), the punch resolution (marks added on landing, cleared on
  a cash-in), finish() (mark decay), advance() round end (clear at the bell), mkF / newGame (f.marks), planLegal / setLead (a plan
  flags its cash-in card); GD F4Core.gd odds, F4Rules.gd punch / set_lead / advance, F4Finish.gd finish / _end_round, F4Data.gd TUNE.
  New TUNE: mk 1, mkCap 3, mkCash 15 (per mark), mkSure 1, mkDecay 1, mkClean 1 (his clean punch takes one off you). cJab / cBody /
  cHurt / cGassed / cRopes / cBroken -> 0 while mk is on.
- Cost: STRUCTURAL (a new per-fighter resource in both homes, the bot must price it, a new marker on the body figure).
- Loop and cap: marks feed crits, a crit takes the lead, the lead lets you build marks again = a snowball. Caps: 3 marks; ONE sure
  crit a round; a cash-in that is stopped (blocked, slipped, missed) loses every mark; -1 mark each exchange you land nothing; his
  clean punch takes 1 off; all cleared at the bell; a sure crit is not a sure hit (Overhand still 62%) and a sure crit on a hurt
  head still rolls his chin for the knockdown (kdChin) - no automatic knockdown.
- Probe: one-rep trial reads marks per round, cash-ins per round, % of cash-ins at 3, sure crits that knock down. Grid search over
  "cash in at 1 / 2 / 3 marks" x "Cross / Hook / Overhand / Uppercut". Watch the out-fighter (his jabs earn the most marks - Kalli's
  warning) and early endings (crits end bouts).
- Shows: up to 3 red pips on HIS body figure where they were earned; a crosshair on the card that would cash them in. No sentence.
- Prior research: follows CARDREF1 (MMC statuses, section 1) and S585 "kinds shown help" (the marks are open state, both men see them);
  a counter to the S586 rule "nothing to react to" - he sees 3 marks and must answer for the cash-in.

**B. MAKE HIM PAY** (defence feeds the attack; his "bring back a card")
- What it does: a slip or roll that makes him miss puts 1 mark on HIM, and (with cooldowns on) your matching punch comes off rest at
  once: roll a hook -> your hooks / uppercut are back; slip a straight -> your Cross is back. A step back that makes a Close punch
  fall short: 1 mark. A block is safe and earns nothing.
- Boxing truth: roll under the hook and come up with the uppercut; make him miss, make him pay.
- Replaces: cCounter +15 crit (+cCounterTrait 5) - the counter still takes the lead and still punches; its crit bonus becomes the
  mark. The counter-puncher's trait becomes "his defence marks count double toward the cash-in" (one probe arm).
- Touches: JS setAnswer / the slip-roll branch of odds() and the punch resolution (how 'slipped' / 'rolled'), finish() (the card back
  happens in the clock tick, f.cd), cdFor; GD F4Rules.gd set_answer / punch, F4Finish.gd finish, F4Core.gd cd_for. New TUNE: mkDef 1
  (marks a clean defence gives), mkDefCap 1 (an exchange), defBack 1 (rest back), cCounter -> 0.
- Cost: CHEAP on top of A (same resource, one more source).
- Loop and cap: defence -> marks -> a cash-in -> the lead -> he now defends against you. It feeds A, never itself. Caps: at most 1
  mark an exchange from defence; at most 1 card back an exchange; never two exchanges running (Kalli); a block earns nothing (so
  "always block" stays safe but empty). It is the man WITHOUT the lead's way back (Arena's gap).
- Probe: one-rep trial reads marks earned by the man answering vs leading. Watch slipEnd (ON): slips already end the combination
  and take the lead; slips must not climb past ~40% of answers. Grid: "always slip / always roll / always block" fixed answers.
- Shows: the mark flies from your glove to his figure; a small rewind arrow on the card that came back.
- Prior research: follows the S586 ask "several real answers" (the answer now chooses WHAT you get back, not only what you stop).

**C. THE JAB CLOCK** (his "shorten the cooldown of the next card"; cooldowns switched ON)
- What it does: cooldowns go on (light 0, medium 1, heavy 2 - the measured cdA row); a landed light punch takes 1 exchange off one of
  your resting cards (once a combination). FORCE IT: throw a resting card anyway for +1 stamina and -10 hit per exchange it still had
  to rest.
- Boxing truth: keep the jab busy while the right hand reloads; emptying the tank on a hurt man is a choice, not a free action.
- Replaces: today's "cooldown off" (cd 0 -> 1). Card-by-card rests (Breachway, Kalli's REST CLOCK 0-4) are a LATER arm: COOLDOWN1's
  heavier clocks (1 / 2 / 3) took early endings out of band in every row.
- Touches: JS TUNE cd, cdFor / cdLeft / punchesAt / planLegal (a forced card is legal at a price), finish() (the tick + the jab cut),
  CD_STYLE; the fight page's cooling pile (fight4.html cdpile, already built); GD F4Core.gd cd_for, F4Finish.gd finish (line ~120),
  F4Rules.gd set_lead. New TUNE: jabClock 1, force 1, forceCost 1, forceHit 10. Optional arm: clinchClock 1 (a clinch takes 1 off
  every resting card, John's Breather).
- Cost: STRUCTURAL - not the rule (small) but the HOUSE BOT: value() must price a card that will sit out (owed since COOLDOWN1).
- Loop and cap: jabs bring heavies back, heavies win the lead, the lead throws more jabs. Caps: 1 cut a combination; never below 0;
  only a LANDED light punch cuts (he can block high to deny it, which costs him guard); force costs stamina and hit, so tired men
  cannot do it.
- Probe: one-rep trial reads how often the jab cut is used and how often a forced card lands. Watch the out-fighter on the two-step
  bot (COOLDOWN1: 55.8-59.8 in every cooldown row - his jabs never rest). Grid: "always jab first" plans.
- Shows: the resting card in the pile with its number; the number ticks down with a small arrow when a jab lands; a forced card has
  a cracked edge.
- Prior research: follows COOLDOWN1_SLIPEND1_S591 (the numbers to start from) and CARDREF1 section 7 (Breachway: the skill is timing
  your best card against the turns he is open).

Why these three together: one resource (marks), one clock, three ways in (attack, defence, the jab). They cover his first, second and
fourth asks and Arena's comeback gap. About seven rules out (six flat crit links + the counter crit), three in.

### NEXT - after the first set is measured

**D. FLOW** (order inside the combination)
- What it does: every card is a lead or rear hand (it already is: CARDS .hand). Changing hands from the punch before: +5 hit; the same
  hand twice: -10 (except Jab-Jab and Jab-Left Hook); a change of level (head to body or back) that lands: +1 mark. Double up: a
  second Jab right after a landed Jab costs 0. A FULL combination (3 punches, 2 hand changes, a change of level) keeps the lead even
  when only blocked - he must make you miss to take it.
- Boxing truth: the 1-2-3 works because the weight moves from hand to hand; the double jab hides the cross.
- Replaces: nothing; it gives Claude's "named combinations" a rule instead of a list he must learn.
- Touches: JS odds() (ctx.prev hand / zone, like ctx.prevJab today), the punch resolution (level-change mark), finish() (the full
  combination lead rule), planLegal (the free second jab); GD F4Core.gd odds, F4Rules.gd punch, F4Finish.gd finish. TUNE: flow 1,
  flowHit 5, flowSame 10, flowMark 1, fullKeep 1, dblJab 1.
- Cost: CHEAP (the hand is already on every card).
- Loop and cap: no snowball inside one exchange (+10 hit at most a combination); the level mark feeds A (cap 3 there). fullKeep was
  measured in a wider form (blockKeep: Iron 44) - it is narrow here on purpose.
- Probe: one-rep trial reads the hand-switch share of thrown combinations. Grid over all legal 3-card orders: the best fixed order
  must not dominate. Watch Iron (pressure).
- Shows: an L / R glove in the card corner; a line between two laid cards when the hands change.

**E. THE HELD SHOT** (Clutchtime's held card)
- What it does: each exchange your Overhand or Uppercut is ready and you do not throw it, it costs 1 less stamina (3 -> 2, floor 2).
  Thrown, it goes back to 3. Both men see the price drop.
- Boxing truth: loading the right hand and waiting until he walks into it.
- Replaces: nothing (Kalli's HOLD IT +10 hit is the rejected arm: hit already moves too much with the dice).
- Touches: JS CARDS cost read through a cost function in planLegal / setLead / the page's card face; finish() (the tick); GD F4Rules.gd
  set_lead, F4Finish.gd finish, F4Data.gd. TUNE: hold 1, holdFloor 2.
- Cost: CHEAP.
- Loop and cap: no loop (one card, floor 2, reset when thrown or when you lose the lead). Risk: with A, a cheap cash-in Overhand at
  3 marks - the probe runs A + E together.
- Probe: one-rep trial reads how many exchanges a heavy is held. Grid: "never throw a heavy before it is at 2".
- Shows: the stamina number on the card ticks down.

**F. BODY TAX** (body work that lasts the round)
- What it does: every 8 body damage he takes lowers his stamina top by 1 for the round (never under 6 of 10); the corner's "body"
  pick gives it back.
- Boxing truth: kill the body and the head falls - it pays in round 3.
- Replaces: the body-to-head link (cBody, already a mark source in A). It is the existing stCap switch (OFF) with a cap and a reset.
- Touches: JS punch resolution (the stCap line ~322 already does it), advance() round end, doCorner 'body'; GD F4Rules.gd punch,
  F4Finish.gd _end_round, F4Corner.gd. TUNE: stCap N (exists), stCapStep 8, stCapFloor 6, stCapRound 1.
- Cost: CHEAP (the switch exists in both homes and is in the dump's switch list).
- Loop and cap: a lower top -> tired sooner -> his hit -15 -> more body punches land. Caps: floor 6, cleared at the bell (or by the
  corner), and IRON1's pBodyCrit 30 already pays the pressure fighter - the probe watches Iron past 55.
- Probe: one-rep trial reads his stamina top at each bell. Grid: "body only" plans.
- Shows: a darker band on the ribs of his body figure, one step per point lost.

### LATER - one-shot moments, once the engine above is stable

**G. ONE BIG SHOT** (once a bout, a card of your style)
- What it does: each style gets one gold card it can throw once a bout: out-fighter: step back and a Cross that cannot be blocked
  high; pressure: a heavy with no rest that steps in; counter-puncher: his next counter is a sure crit. A miss costs the lead.
- Boxing truth: every fighter has his money punch.
- Replaces: nothing; it is the "memorable" gap (7) every seat named.
- Touches: JS CARDS (3 cards), deckOf / mkF (one per style), planLegal (once a bout), the punch resolution; GD F4Data.gd,
  F4Rules.gd, F4Career.gd (a career can unlock it through gym mastery - John). TUNE: sig 1.
- Cost: CHEAP rule, but three new card paintings (from our own poses).
- Loop and cap: none: once a bout. It may not be a cash-in for A (Kalli: 14 + a crit is a quarter of the head).
- Probe: one-rep trial reads WHEN the bot spends it (round, score, his stamina). Grid: "throw it on exchange 1".
- Shows: a gold edge; the card greys out once used. No glow.

**H. THE CORNER'S CARD** (his "draw a card", done without a pile)
- What it does: the corner's one action between rounds can be a card for the next round instead of a heal: it deals 3 from your
  style's small pile (e.g. Double Jab, Second Wind +3 stamina, Reset all rests, Go Downstairs body +10 hit for one exchange), you keep
  1, it is gone at the bell.
- Boxing truth: "he's dropping the left - double the jab."
- Replaces: one of the corner's picks (CORNER3: legs / body / cut / breath stay; the card is the fifth choice).
- Touches: JS doCorner / cornerAuto / setCorner, CARDS (the pile), mkF; GD F4Corner.gd, F4Finish.gd set_corner, F4Data.gd. TUNE:
  cornerCard 1.
- Cost: STRUCTURAL-light (a new card kind, a pick screen in the corner minute).
- Loop and cap: none (one card, one round). Risk: the deal is random (John) - the probe compares "deal 3" with "pick from all".
- Probe: one-rep trial reads card vs heal picks by score. Watch CORNER3's bars (the house corner's pick share).
- Shows: a towel corner on the card.

## 3. The five reference games - what each does for synergies, and what we borrow
- BREACHWAY (our file read, CARDREF1 section 7; John's sourced table for the rest): every card rests its own 0-8 turns (most 4-6);
  a spent card returns on a known turn, never shuffled; equipment and cards bend the rest (-1 / -2), pull an attack back from the
  cooldown pile, or store a "+50% next shot". The enemy shows its intent. Skill = timing your best card against his open turns.
  -> C (the clock and bending it), B (a card back, known, never drawn), A (a stored, shown payoff). John could not confirm "740 cards
  stay in play" (the wiki shows 259): do not rely on it.
- CLUTCHTIME (read from its files): cheap cards feed dear ones (assists: cost 1, the next shot cheaper or a draw); a held big shot
  gets 1 cheaper every turn; defence laid face up before the shot; Boost / Leverage upgrades. -> E (the held shot), C (the jab as the
  assist), H (a small dealt card). Face-up defence before the shot is parked (#18).
- KUNGFU CARD (its rules book): a run or three of a kind across BOTH players' laid cards cuts the round, draws a technique, knocks the
  other's stance off; stances with a once-a-round power; principles face up. -> D (order matters); stances and the takeover are
  parked (#19, #20).
- MIXED MARTIAL CARDS (the closest; its card table read): about a dozen statuses, each a small number with a wear-off; a combo card
  keeps the initiative when blocked; a hidden mode (normal / full power / feint); the rest is a coach strategy + a coach action. ->
  A (marks = statuses on one track), F (a body status), D (the full combination keeps the lead), H (the corner as a decision). Its
  hidden mode is OUT (a guess).
- IRONBOUND - SECOND-HAND ONLY: our read failed (its data packs are encrypted, CARDREF1). ChatGPT, Kalli and John looked it up on the
  store page, a Steam guide and a 2020 review: fixed 30-token class decks (not a deckbuilder), action points 1 to 10, one draw a turn,
  equipment and relics that change or swap named cards, the other man's gear visible; Steam reviews Mixed (68%), a review calls it
  "boring, few decisions". -> nothing for the fight; gear that swaps a card is parked for the gym game (#25).

## 4. Prior research, per shortlisted idea
- A follows CARDREF1 (MMC statuses) and S585 LUCK_SKILL ("kinds shown help"): marks are an open state both men read. It replaces the
  flat links FIGHT4THINK2 added as "something carries over" (fresh, leadCrit, stCap - all OFF) with one track.
- B follows S586 (several real answers, something to react to); it reverses nothing.
- C follows COOLDOWN1_SLIPEND1_S591 (cd:1 in band; the bot owes a price for a resting card) and CARDREF1 section 12-A.
- D follows CARDREF1 12-G (a pattern the guard can break) and S584 ("he builds beats by combining real cards"); fullKeep is narrower
  than blockKeep, which FIGHT4FIX1 measured and left OFF.
- E follows CARDREF1 12-C (the held card, Clutchtime).
- F follows FIGHT4THINK2's stCap (OFF) and IRON1 / BODYDRAIN1 (the body already pays Iron: watch him).
- G and H follow CARDREF1 12-B and 12-K (MMC's coach action; Clutchtime's small rewards).
- Contradicted on purpose: the S586 rule against hidden simultaneous picks rules out every face-down idea (#17).
- CARDREF2_MARTIAL_ARTS was named in the task; prior_research.py did not list it for these terms, so nothing here cites it.

## 5. The question to put to him
"Card synergies: should I build the FIRST set - The Opening (3 marks on him = a sure crit), Make Him Pay (a clean slip or roll marks
him and brings your punch back) and The Jab Clock (cooldowns on, a landed jab brings a resting punch back sooner) - probed first,
then shown to you to play? The six small +10 crit bonuses would go. NEXT (Flow, the Held Shot, Body Tax) and LATER (One Big Shot,
the Corner's Card) wait until you have played the first set."
Options: "Yes, build the first set" | "Yes, but swap one idea (say which)" | "No, not now".
Attach: docs/synergy1/shortlist.png.
