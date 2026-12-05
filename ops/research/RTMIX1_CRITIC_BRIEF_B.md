# RTMIX1 critic brief B - "the mix": a real-time boxing fight where the fighter boxes alone and the player casts (BALANCE and DEPTH)

You are a fresh critic. Score BALANCE (1-10) and DEPTH (1-10) only. You have not played it, so DO NOT score fun and use no fun
words. The bar for a mechanic to stay in the game is 7 on depth. Be hard: name what breaks, not what is nice.
End with the concrete list of changes that would take each score to 10, most important first, specific enough to build, and
describe your 10/10 version of this fight as rules (numbers) plus a screen layout list (what sits where at 1920 x 1080).

## The game
Puncher's Chance is a boxing gym-management game for Windows (later MMA). The player runs a gym, signs and trains fighters
(attributes, moves learned on the pads, upgrades), books bouts and plays every bout himself. The bout today is a turn-based card
fight; its players rate its depth about 5 of 10 and say the dice decide more than the reads. This brief is about a second,
real-time way to play the bout, built as a playable web page. Owner rules for any fight: it rewards THINKING, not guessing or
reflex speed; there is always something visible to react to, with several real answers; numbers on every option; nothing drawn on
or near the fighters; no glow; few clicks; a fighter's training must be felt in the bout.

## The fight (every number below is the rule as built)
Three rounds of 75 s (the page runs the clock at 60% speed, so a round is about 2 minutes to watch). Head 280, body 240, stamina
100. Three ranges: close, mid, long.

**He boxes alone.** The player's fighter walks by himself to the range his STANCE asks for and throws his own jab on a rhythm. A
jab does 1.4, costs 2 stamina, and scores nothing with the judges.
**The player presses:**
- THREE STANCES: Press (walks to close; jab every 1.2 s; stamina refills 1 a second slower), Hold (mid; jab every 1.6 s), Box (long;
  jab every 1.8 s; refills 1 a second faster). A stance change takes 1.0 s. Refill is 8 a second at long, 5 in reach.
- SIX POWER PUNCHES (wind-up / stamina / damage / where): Cross 1.1 s / 10 / 11 any range; Body cross 1.1 / 10 / 9 any range; Lead
  hook 1.3 / 12 / 13 close or mid; Body hook 1.3 / 12 / 11 close or mid; Uppercut 1.4 / 13 / 15 close only, 4 s before it is ready
  again; Overhand 1.6 / 16 / 19 close or mid, 8 s. After any power punch a 1.2 s wait before the next.
- COMBOS: when one of your power punches lands (clean or on his block) at close or mid, a 0.8 s window opens. A DIFFERENT punch
  thrown in it skips the wait, winds up at 60% of its time and costs 20% more stamina. Up to three in a chain; each chained punch
  adds 0.4 s to the wait afterwards; a miss or his evade ends it.
- BLOCK HIGH / BLOCK LOW, held. The opponent's wind-up is visible as a bar from its start, but WHICH punch it is (and head or body)
  is revealed only 25% of the way in. A block already up on the right height before the reveal takes 75% off; one raised after the
  reveal takes 40% off. So an early block is a read of his habits; a late block is a smaller, safe answer.
- EVADE: only in the last 40% of his wind-up; costs 10 stamina; 6 s before it is ready again; makes the punch miss and gives an
  opening; scores nothing.
- FEINT: 5 stamina, 2 s wait; a fake wind-up that draws his block or evade early.
- CLINCH: twice a round; costs 10; a 2 s pause.
**Openings.** Each of your fighter's own clean jabs, a body shot of yours, or an evade gives one opening (up to 3, they fade after
5 s). Each opening adds 10% damage and takes 15% off his block on your next power punch. A punch the fighter throws by himself
spends no openings.
**Hurt and knockdowns.** 26 head damage inside 3 s makes a man HURT for 3 s. A power punch the PLAYER throws on a hurt man is a
knockdown. A man also goes down when head or body reaches 6. Three knockdowns stop the fight. A fighter left alone can never
score a knockdown by himself.
**Tired.** Under 25 stamina punches wind up 15% slower. Body damage lowers the top of the stamina bar (down to 70).
**Left alone.** If the player presses nothing for 3 s the fighter fights a basic fight: covers up late against most big punches
and throws his favourite punch about every 4 s.
**The judges.** Ten-point must each round (10-9, one more off for a knockdown). A round's points: a clean power punch 3, one
through a late block 1, a knockdown 6, jabs and evades 0.
**Three opponents** (never two the same): Silk the out-boxer (home stance Box, faster jab, quicker wind-ups, a little less
power), Iron the slugger (home Press, +12% power, slow jab, favours the overhand and hooks), Ghost the counter man (home Hold,
chains combos faster).

## What our own measuring bots found (360 bouts a row; the percentages are wins)
| Player policy | Wins | The bar we set |
|---|---|---|
| reading bot v reading bot, the two corners | 48.3 | 45-55 |
| presses nothing at all | 16.7 | 10-30 |
| block only | 0.6 | under 45 |
| evade only | 34.4 | under 55 |
| spam the heaviest punch | 1.1 | under 40 |
| stance changes only, no other key | 29.2 | under 40 |
| reaction time 0.35 s v 0.60 s | 36.7 for the slower | (fast hands must not decide it) |
| uses combos v never uses them | 57.5 | 55-70 |
| Silk / Iron / Ghost v the other two | 44.2 / 55.0 / 43.6 | 40-60 |
Pairs: Iron beats Ghost 74, Ghost beats Silk 61, Silk beats Iron 56. Two reading bots: 40% of bouts end before the last bell.
The reading bot stands in Box 65% of the time. "Evade only" still beats a feinting bot 81% of the time. The reading bot makes
about one decision every 4 s of real time.

## Questions (answer each, then the two scores)
1. BALANCE: which numbers above are out of line, and what would a strong human do that our bots do not (the solved line, if one
   exists)? Is 74 / 61 / 56 a healthy rock-paper-scissors or a broken pair? Are our bars the right bars?
2. DEPTH: how many real decisions a minute does the player have, and how many of them have more than one defensible answer?
   Which of stance, early block, late block, evade, feint, clinch, combos and openings are real choices and which are filler or
   always-right? Does reading his habits pay, or is the late block enough?
3. THINKING v REFLEX: does anything here reward fast hands over a good read? Does anything reward guessing?
4. What is MISSING for a boxing fight (name the option and what it changes), and what is USELESS and should go?
5. Does a fighter's TRAINING have somewhere to be felt here (a learned move, an upgrade, a better engine)? Say where.
6. The list to 10 for BALANCE, the list to 10 for DEPTH, and your 10/10 version.
Give sources for any real-game or real-boxing claim (a link or a named game and mechanic).
