# DEFENCE4 - critic A (round 4, fresh eyes; designer of tactical card fights)

Read: CRITIC_PACK.md (incl. "Added S597: the card fight"), CRITIC_ACCESS.md, defence4/DEFENCE4_MAP.md, docs/DEFENCE4_RESULT.md,
defence3/CRITIC_A.md + CRITIC_B.md, and to check the instruments: defence4/def4_probe.mjs, agg_final.txt, scratch.patch (BOT, value()).
Not built, not played: **DEPTH and BALANCE only, no fun score.**

## Scores
| | Score | Bar | Verdict |
|---|---|---|---|
| DEPTH | **6** | 7 | below the bar: another round, not the board |
| BALANCE | **7** | 7 | at the bar (best of any round; two known fails) |

## The three questions, plainly

### 1. Is COVER a hedge you pay for, or still the safe default?
**On the win table it is now paid for. In a career it is still the safe default.**
- Paid for: COVER at 2 stamina brought critic B's hedge (coverMulti) from 59.2 to **50.4 +/-3.2** and always-COVER to **46.5**,
  with the styles proven level (50.4 / 48.8 / 50.8 +/-3.1 at 1,512 bouts). The price bites: always-COVER can afford COVER on only
  78.5% of its answers. The bots see the generalship (genV 1) and cover 3.0% (was 8.6%). That part of round 3's spec is done.
- Still the default: coverMulti wins **the same** as the reading defender (50.4 v 51.5; head to head 49.6) with no thinking, and it
  is **stopped in 7.8% of the bouts it loses, the readers in ~30%**. In Puncher's Chance a bout is not a coin in a vacuum: a
  stoppage loss costs members, reputation and a hurt boxer (BoutRules / GymBills). A player who protects a career will pick the
  answer with the same win rate and a quarter of the knockout risk, every time. Win % priced the hedge; **variance did not**.
- Second sign: the AI never covers (3%), the player will cover a lot. The opponent never shows the player what COVER costs or
  how to beat it, so the player meets no lesson against his own default.

### 2. The shell break: is dropping it right?
**Dropping this shape is right. Dropping the idea is not - it should come back as WEAR, not as a count.**
- The count (Nth COVER a round) prices frequency. The hedge is low-frequency (~4 a round, ~1 break a bout), the pure shell is
  high-frequency, so every count either crushes the shell (9.6 / 7.7) or misses the hedge (57.9 / 56.3). The probe proved that
  cleanly across S2-Y4. The designer's point about the "2 of 3" mark teaching "cover twice and stop" is also right.
- What is still unpriced is exactly what the shell break was for: **the coverer is not stopped** (4.1% / 7.8%). The stamina price
  hits COVER when it is chosen; nothing hits it for what it absorbs. Shape I want probed: **a heavy punch stopped by COVER still
  costs the coverer 1 stamina** ("the arms take it"). That couples into tiredDef 5 (FIGHT4FIX1, ON): a man who shells through
  heavy combinations tires, then blocks -5, then gets stopped late. It prices the hedge in proportion to the heavy cards it eats,
  which is where coverMulti lives (it covers combinations, and combinations carry the heavy last card). Cap: once an exchange,
  heavy cards only, and it cannot take stamina below 1. Bar: coverMulti stopped in 15%+ of its losses, both COVER rows 45-52.
- A second, cheaper shape: make COVER **readable by the leader**. The leader's holo shows "he covered 3 of his last 4 combinations";
  against a defender who is above a cover share (e.g. 60% this round), the leader's heavy last card crits +10 through COVER. Then
  COVER is not a flat price but a habit the other man can read - which moves it into the reading game instead of beside it.

### 3. Does the isolating row show a defensive read that pays? Is the premium measured honestly?
**No read pays. The null is measured honestly; the instrument is not yet measuring "reading".**
- Honest: the row is the right shape (level-2 defender, level-1 leader, same leader on both sides), the ranges are given, and
  the report says "no thinking premium" in bold rather than leaning on the 79.0 v the whole-menu guesser. Note the control: the
  "always feint" row is the base bot against itself and it also reads **51.5** - the reading defender sits exactly on the
  no-advantage arm. That is a clean null.
- Not yet the right instrument, for two reasons:
  1. **level-2 v level-1 isolates look-ahead depth, not reading.** Both answer from the same habit memory (G.hab, see 4, gen 8,
     trust 2); fight4_bots.mjs says the defender "never reads the hidden punches" and replaces them with its own guess. A deeper
     search over the same guess is not a better read. So "the read does not pay" may mean "the bot cannot read", not "reading
     cannot pay". The probe cannot tell the two apart.
  2. **There is no ceiling row.** Before any more reader work, measure the value of the information: a defender that SEES the
     hidden cards (a perfect read) against coverMulti. If even a perfect read wins under ~60, the rules give a read nothing to
     win - fix the payoff (item D2 below). If it wins 70+, the rules are fine and the bot/panel is the bottleneck - build the panel.
     Round 5 should start with this one row; it costs one probe run and decides which half of the problem to work on.
- "Best no-read habit" should be the best over a wider set, not the best of the few tried: add coverMulti + slip a lone straight,
  coverMulti + roll a lone hook, COVER-when-tired, and take the max. The premium is reader minus that max.

## DEPTH 6 / 10
Up from round 3 in one real way: the feint now pays (never-feint 44.9, the feinter 51.5) and COVER has a price both sides see.
Held at 6 because depth in this genre is the premium a thinking player earns, and for defence that premium is **zero** against the
best hedge. The answer row has six live words but one of them (COVER-the-combination) answers as well as all the thinking. Every
decision that matters on hidden cards is still a coin, because nothing on the screen says what the hidden card is likely to be.

**To reach 10/10 - DEPTH (most important first)**
1. **Ceiling row first:** an oracle defender (sees hidden cards, else the level-1 answer) v coverMulti and v level-1, 4 seeds x 480.
   It tells whether the rules or the bot is the bottleneck. Report it beside every reader row from now on.
2. **If the ceiling is low, widen the payoff of a right read on a HIDDEN card:** a HIGH / LOW that blocks a hidden card's zone opens
   CATCH with counterMinW 2 (a medium counter, not light) and takes the lead; on a shown card CATCH stays light. The read pays where
   the read happens. Target: oracle 70+, then a habit-reader 58+.
3. **Build the read panel and give it to the bot as its observation** (his feint rate by slot, his head:body after each opener,
   his heavy-last-card rate, this fight only; data already in G.hab). Reader bot = the level-1 bot whose hidden-card guess is the
   panel's numbers, not its own prior. Bar: 58+ v coverMulti, outside the noise.
4. **Make COVER readable by the leader** (question 2, second shape): his holo shows your cover share; above it, his heavy last card
   crits through COVER. Then COVER is a move in the reading game, with a counter-read, not a flat tax.
5. **COVER wear** (question 2, first shape): heavy punches stopped by COVER cost 1 stamina; coverMulti stopped 15%+ of its losses.
6. **A real always-feint arm** (2 a round allowed) so the feint's lever is measured, not inferred from never-feint alone.

## BALANCE 7 / 10
Passes: styles proven inside 45-55 by range (the first round that does it); worst pairing 54.2 (range top 58.6, a hair over);
always-COVER 46.5 and coverMulti 50.4 both inside 45-52 at the point; the feint pays by 0.7 over the bar; the loop trial ran first
and its caps held (covers 3.0%, blocks 32.6%, bites 3.08 a bout). The designer is right that a 7-point band cannot hold a +/-3.2
range unless the point is 48.5: that is a sample size, not a design fault - run ~2,000 bouts (+/-2.2) rather than reading it as a fail.
Holds it at 7:
- **Block the shown zone 31.6** (bar 35-45): the first thing a new player does is crushed 2:1, and it is stopped in 35% of its losses.
- **always-LOW 7.9 / 80% early v always-HIGH 27.3**: round 3's body asymmetry was not looked at. The body zone is far too dangerous
  to leave open, so a reader is pushed to defend the body by default - which is a read made for him.
- **Stoppage asymmetry**: the hedge 7.8% of losses by stoppage, everyone else ~30% (question 1).
- **Bot/human split**: bots cover 3%, the human's best answer covers on every combination. The AI the player meets plays a game
  the player is not playing.
- Kick deck not run (correctly, by the brief's order), so MMA balance is unknown.

**To reach 10/10 - BALANCE (most important first)**
1. **Price the variance, not only the win %**: add "stopped in % of losses" to the bars for every habit row; target 15-35% for every
   habit including both COVER rows (COVER wear, DEPTH 5).
2. **Block the shown zone to 35-45**: probe feintPen 10 on a zone block (slips keep 15) and CATCH only when the blocked punch is the
   last or heavy one (not any shown jab). One-rep loop trial first.
3. **Body v head**: always-LOW and always-HIGH within 10 points, both under 42. Probe body damage x0.85 on a body punch that lands
   on a man who chose HIGH, or the bots' habit memory aiming the open zone at gen 4 instead of 8; report which one moved it.
4. **COVER rows at ~2,000 bouts** with the point inside 46.5-50.5 so the whole range sits in 45-52; worst pairing range under 58.
5. **Mirror check**: the level-1 bot playing coverMulti against the level-1 bot playing its own mix; if the bot's genV 1 overprices
   COVER (bots 3% v human 93%), lower to genV 0.5 until the bots' cover share and the best human habit's lie within 20 points.
6. Kick deck (CHECK merged into LOW, checkOwn) after boxing passes; worst pairing 58 or less.

## The answer row: missing, useless, what each changes
Row on F2: TAKE IT (none), HIGH, LOW, COVER, SLIP, ROLL, STEP BACK, TRADE x N, CLINCH (kick deck: CHECK).
- **Missing - the read panel** (his habits this fight). Changes: HIGH / LOW on a hidden card become a priced read instead of a coin.
  The single biggest depth item, now in its third round unbuilt.
- **Missing - per-slot odds on HIGH / LOW for hidden cards** ("82 / ? 62% head / ? 40% head"). Changes: the player sees what the
  read is worth before he makes it; it is the same number the panel feeds.
- **Missing - his read of YOU** (your cover share on his holo, DEPTH 4). Changes: COVER gets a counter-read; covering by rote
  becomes a readable habit.
- **Useless - STEP BACK at 0.7%** off the ropes map. Keep it (it is the only answer that changes range), but give it the same +1
  generalship price as COVER so the two hedges cost the same currency (round 3 note, still open).
- **Near useless for the AI - COVER at 3%**. Not a fault of the button (the human uses it), a sign genV 1 may overprice it (BALANCE 5).
- **TAKE IT (none) 3.3%**: keep. With COVER at 2 stamina it is now the honest answer at 1 stamina.
- Kept and right: HIGH / LOW with the counter badge "counter, ends his combination"; SLIP / ROLL with the feint by line; COVER's
  per-slot leak counting thrown punches only (slotFix: 73 / 63 v a fake + 2 punches - the shown number now matches the punch).
- Kick deck: CHECK merged into LOW (designer's own idea) - one button fewer, the shin reward on a read.

## Verdict for the designer
Keep F2 as the base: COVER at 2 stamina, genV 1, slotFix, the CATCH badge. Do not build it into the game yet (DEPTH 6).
Round 5, in this order: the oracle ceiling row; then either the hidden-card payoff (if the ceiling is low) or the read panel as the
bot's observation (if it is high); COVER wear as the stoppage price; block-the-shown and the body asymmetry as balance items.
No new count on COVER.

## My 10/10, drawn
ops/research/defence4/CRITIC_A_10.html -> CRITIC_A_10.png (1920x1080, tools/render_mockup.py). The answer row on a 3-card lead
(card 1 shown): every button with its stop % per card, the hidden cards priced from his habits ("? 62% head"), COVER with cost 2,
its leak and its wear on heavy cards, the counter badge on HIGH / LOW. Right: HIS HABITS this fight (the read panel), HIS READ OF
YOU (your cover share and the line where his heavy card breaks through), and the corner's tally of your reads.
