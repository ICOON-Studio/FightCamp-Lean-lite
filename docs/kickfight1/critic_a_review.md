# KICKFIGHT1 - critic A (fresh, code-checked) - the kickboxing deck

Read: ops/research/CRITIC_PACK.md, CRITIC_ACCESS.md, docs/KICKFIGHT1_RESULT.md, the .exe stills (docs/kickfight1/exe), the web stills
(docs/kickfight1/film, docs/kickfight1/stills), proto/twohands/core/fight4_rules.mjs (CARDS lines 22-26, TUNE lines 113-119, odds()
167-187, planLegal() 205, answers() 228-232, the resolve 295-319), the .exe answer screen scripts/ui/fight4/Fight4Answer.gd and the
web answer cards proto/twohands/fight4.html (myAnswer). I computed every kick's odds against every answer from odds() for the three
pool pairs (scratch script, numbers below) and re-ran kb_probe.mjs on seed 1 (see BALANCE).

No fun score: nobody has played it.

## Scores

| | Score | Bar 7 |
|---|---|---|
| DEPTH of the kick deck | **6** | below |
| BALANCE | **7** | on the bar |
| READS on the screen | **4** | below |

## 1. DEPTH - 6

What is real (checked in the code):
- **The hidden kick is a true guess with five answers.** seenKey() shows only KICK. From Mid, against Iron (block 88, check 78, step 61):
  Block low stops three of the four kicks (CHECKS the Low Kick 78% and the kicker pays 3 legs, line 303; blocks Body Kick and Teep 88%),
  Block high and Roll (+10, line 186) stop only the Head Kick, Step in jams all four at 61-67% (no dice, line 298) and gives a free
  counter (jamCounter, line 354), Step back makes only the Low Kick fall short. So the leader's real decision is "Head Kick v the rest"
  and the defender's is "Block low v Block high / Roll v Step in". That is a proper mixed game: Head Kick EV 9.0 into Block low,
  1.1 into Block high; Body Kick EV 7.3 into Block high (hands-high bonus +10, line 170), 0.8 into Block low.
- **Range matters.** Head Kick and Body Kick are the only damage from Long (reach [2,3]); a kick at Close is jammed (line 181); a
  punch-first combination can END in a kick (planLegal line 205), so the defender's read of the first punch does not cover the kick.
- **The check feeds back on the kicker** (checkBack 3 and checkCounts, line 303) and the limp loop is capped (legCount, stepFloor).

What is missing / useless:
- **The Knee is not a kick in the code and it is the best card at Close.** CARDS.knee.line is 'knee', so isKick() is false: it is never
  hidden, never jammed, never ends the combination, and Slip and Roll do nothing to it (line 186 only stops straight / hook / headk).
  Only Block low (and Step back / Clinch) answer it. Against the Left Body Hook at the same cost it has more damage (6 v 5) and more hit
  (74 v 72); my odds run: Knee EV 5.5 v Body Hook 4.6 with no answer, 5.5 v 2.1 into a Roll. It is in 28% of a kickboxer's leads -
  the biggest kick share by far. It is not a choice; it is a better body hook with one fewer answer.
- **The Teep does almost nothing.** EV ~4.1 (the Jab's level), it gives up the lead when it lands (teepNoLead, line 384), and it pushes
  only from Mid. Its one job (open a combination, kickOpen) is shared with the Low Kick, which hits harder (5 v 4) for the same 1
  stamina. Nothing in the rules rewards pushing a man to Long except the kicker's own Head / Body Kick next exchange - and he may not
  keep the lead to throw it.
- **The Low Kick's damage goes to a bar that rarely decides.** Legs hurt in 71 of 960 bouts, the legs ended 2. A landed low kick scores
  w 2 with the judges, but its tactical payoff (-10 kick hit, -15 step) arrives only after 2 landed low kicks (legCount 2) and then caps.
  It is a cheap medium punch that can be checked - a fine card, but no plan is built around it.
- **Body Kick v Head Kick at Long:** the Body Kick (7, 74%) is now worth the card only because Block high feeds it +10; nothing else
  separates it from the Head Kick except the mix. That is acceptable, but it is the reason it needed the buff.
- **Slip is a dead answer to a kick** (correct), and the screen does not say it (see READS).
- No kick-specific counter for the defender beyond the jam counter: a CATCH (grab the body kick, sweep) is the kickboxing answer every
  real fighter would look for and is the natural depth for Block low v Body Kick.

## 2. BALANCE - 7

Read the probe table (KICKFIGHT1_RESULT.md) and the probe code:
- Red / blue 51.0 +-3.2 - pass. No card over 40% (Cross 36.4) - pass. Each kick 5%+ after the Body Kick change - pass (Body Kick 5.3).
- Boxer v kickboxer 45.5 +-3.2 - on the top line of the 25-45 bar (3 seeds of 4 under 45). A boxer losing only 54-46 to a man with five
  more weapons is generous; the check lever (check0) is the right next lever, as the result says.
- **Card shares are uneven inside the deck:** Knee 28 / Head Kick 12 / Teep 9 / Low Kick 7 / Body Kick 5. The Knee number is the code
  finding above, not a tuning accident.
- **The population is thin:** POOL has three men, every kickboxer has kicking 6 (kbKick) and every boxer 3 (bxKick); no man in the
  probe has a kicking attribute of his own, so the check (48 + 5 x kicking) and the kick hit (+4 per point) are never tested across a
  spread. Only the level-1 bot plays. A balance pass at 7 needs two kicking levels and the level-2 bot.
- Seed check: I re-ran `node docs/kickfight1/kb_probe.mjs mode=bk seed=1 n=240`: boxer wins 102 of 240 = **42.5%** - the table's seed-1
  figure exactly, so the table reproduces. The same run shows the code findings in numbers: Knee 519 throws, **0 slipped, 0 jammed**
  (only 91 blocked) while the defenders slipped 1,609 times; the Low Kick was **jammed 41 times and checked only 17** of 159 - the
  Step in, not the check, is the Low Kick's real answer (the result's "check0 is the next lever" will move less than it hopes); the legs
  hurt in 5 bouts of 240 and ended 1.

## 3. READS - 4

The .exe and the web differ; the owner tests the web first but the product is the .exe.
- **.exe: the hidden kick is shown.** Fight4Answer.gd line 79: `first = D.CARDS[cur.combo[0]]` and line 82 `od1 = C.odds(G, 1,
  cur.combo[0], {})` - the answer screen names the real kick, its true hit %, and the Block tips say "HIS LOW KICK goes to the legs".
  The rules' kickHide (and the bots that respect it) are undone by the screen. The web masks it correctly (hidK / kAvg in fight4.html).
- **.exe: no Step in card.** answers() offers {t:'in'} (rules line 229, F4Core.gd line 454), but Fight4Answer.gd builds only Block /
  Slip-Roll / Step back / Trade / Clinch / Take it. The jam - half of the kick deck's defence - cannot be chosen by the player in the .exe.
- **.exe: wrong advice.** Line 103: for any kick the Slip card says green "+ works on his <kick>"; slip never stops a kick and Roll
  stops only the Head Kick. The web says the true thing ("- a kick: only a Roll ducks the head kick").
- **No legs bar in the .exe HUD** (lead still: head, body, stamina, guard only). The web shows a small "LEGS 36" tag, no bar, no max, no
  HURT state. The legs are the kick deck's own resource and the player cannot see them fall.
- **Block low never says it CHECKS**, or that the kicker's shin pays 3. The best answer in the deck is written as "covers the body".
- **Check and jam have no picture.** The stand-in painting shows only landings; a check or a jam is a sound and a row. The landed-kick
  painting covers the hand and half the ring for 0.7 s, shows the same kicker whoever kicks, and the Teep has none.
- **Web: "Step back - his Kick still reaches"** is printed for every hidden kick (first is masked with reach [2,3]), so it is false for
  the Low Kick, the one kick a step back beats. **Web end still: the WHY box overflows** ("It stops 83% of each" cut in a narrow box)
  and says "your punches went to the body" of a Knee.
- What reads well: the hand groups HEAD / BODY / LEGS with live hit % and crit %, the cost dots, the KICK face-down card ("low, body or
  head? you cannot tell") on the web, the 945 window fits.

## THE LIST TO 10/10 (most important first, each buildable)

1. **.exe answer screen: hide the kick** exactly as the web does - Fight4Answer.gd uses a masked "Kick" first card and the averaged
   odds (port kAvg), never CARDS[combo[0]]; a test that a kick lead never prints a kick name on the answer screen. (READS)
2. **.exe answer screen: add the STEP IN card** (with Step back, as the web's "Step back / in") showing its %, "jams any kick + free
   counter", and "caught: his kick lands clean". (READS, DEPTH in the product)
3. **Make the Knee a real knee:** line 'knee' joins the kick rules where they make sense - jammed only by the Clinch, stopped by Block
   low AND by a Roll / step back; give it its own answer (the clinch at Close beats it, the knee beats a clinch attempt) and drop it to
   dmg 5 or hit 70 so it is not a better Body Hook. Target: Knee in under 18% of leads, every kick 6%+. (DEPTH, BALANCE)
4. **Every answer card lists its result against each kick** (my drawing): Block low = CHECK 78% Low / blocks Body, Teep / Head goes
   through; Block high = Head only, Body +10; Roll = Head only; Step in = jams all; Step back = Low falls short. Fix the web's "still
   reaches" to "the Low Kick falls short, the rest reach". (READS)
5. **A LEGS bar for both men in both homes**, its max, the HURT state striped, and "1 more low kick = HURT" when lowN is 1. (READS)
6. **His kick habits by kind on the answer panel** ("his kicks from Mid: Low 4, Body 1, Head 3, Teep 0"): the hidden kick then rewards
   reading him, not guessing. (DEPTH, READS)
7. **Give the Teep a job:** a landed Teep keeps the lead when it pushes him to Long (the kicker is then the only man with weapons there),
   or it takes 1 stamina from him; cost stays 1. Target 8%+ with a reason to pick it over the Low Kick. (DEPTH)
8. **Add the CATCH** to Block low against the Body Kick (a check-like roll; caught = his kick ends, you get a free Cross / sweep for 1
   judge point). Gives the kicker a reason to fear the low block with body kicks, not just head kicks. (DEPTH)
9. **Pictures for the outcomes, not just landings:** checked (shin buckles), jammed (kick folds on the chest), blocked, missed, both
   corners and both skins (part C); a smaller inset that never covers the hand; a Teep painting. (READS)
10. **Balance pass with a real population:** kicking 4 / 6 / 8 on the pool men, the level-2 bot, boxer v kicker in 35-45 (move check0
    if needed), every card 5-35%. (BALANCE)
11. Web WHY box: fix the overflow, say "strikes" not "punches" when a knee or kick was thrown. (READS)

My 10/10 drawing: docs/kickfight1/critic_a_10.html / critic_a_10.png - the answer screen to a hidden kick: a LEGS bar on both men, the
face-down KICK with the four possibilities and his kick habits, and six answer cards each listing what it does to each kick, with what
the last check and jam did.
