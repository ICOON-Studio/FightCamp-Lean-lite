# KICKFIGHT1 critic B: design and numbers (S597)

I read ops/research/CRITIC_PACK.md, CRITIC_ACCESS.md, docs/KICKFIGHT1_RESULT.md (the probe table), the kick cards and the TUNE kick
keys in proto/twohands/core/fight4_rules.mjs (lines 21-28, 113-119, 136-143, 170-187, 205, 229-236, 298-319, 340-354), and the
pictures: exe/exe_kb_lead_1920 and _945, exe/exe_kb_kick_ring_0, film/kb_web_lead_0_1920, stills/web_answer_kick_1920.
Nobody has played it, so there is no fun score (owner S596). I did not read critic A.

## Scores (bar 7)
| | Score | One line |
|---|---|---|
| DEPTH of the kick deck | **6 / 10** | The range layer is real (Teep to Long, Low Kick only at Mid, a check that hurts the kicker). But the Knee is a better Body Hook, hiding the kick turns check versus roll into a guess, and Step in answers every kick at Mid. |
| BALANCE | **6 / 10** | Kicker v kicker is even and no card goes over 40%. But a boxer still wins 45.5% against a kickboxer, the low kick is the least used kick, and one bot that values a card by damage x hit cannot see what leg damage is worth. |
| READS on the screen | **4 / 10** | The .exe has no legs readout at all, so the low kick's target cannot be seen. The kick painting covers the hand and shows the wrong man. Checks and jams get no picture. One answer card says something that is not true. |

Also asked by the pack (my estimate from the pictures and the film, not from playing): SPEED 7 (the kick adds no click; the answer
is still one card), FIRST FIVE MINUTES 5 (a new player meets a legs rule with no bar, and "KICK - you cannot tell" with no way to learn
the tell).

## 1. DEPTH 6/10

What works:
- Range now matters more than in boxing. Low Kick lands from Mid only. Body Kick, Head Kick and Teep land from Mid and Long, where no
  punch reaches. The Teep pushes him to Long, so a kicker can stand where a boxer has nothing (boxer v kicker below).
- The check is a real answer with a price on the kicker: Block low stops a low kick at 48 + 5 x Kicking (78% for a kickboxer, 63% for a
  boxer), and the kicker's own leg loses 3 and counts as a low kick taken (checkCounts). Two checked kicks hurt his own legs.
- "A kick ends the combination" makes kicks finishers, while a skilled kicker may open with the Low Kick or Teep. That is a real
  shape choice: punch, punch, kick, or low kick, punch, punch.

What is missing or broken:
- **The Knee is not a kick in the rules.** Its line is 'knee', not 'kick', so it does not end a combination, is not hidden, cannot be
  jammed and has no limit of one per combination. Next to the Left Body Hook (cost 2, dmg 5, hit 72, crit 15) it has dmg 6, hit 74,
  crit 12, at the same cost and reach: better on two of three numbers, nothing gives it up, and you can throw two in one combination.
  The probe shows it: Knee 28% of a kicker's plays, more than the other four kicks put together. In the ring a knee is a Close weapon that
  comes from the clinch (the plum) or off a pull; here it is simply a body hook with more damage.
- **Hiding the kick turns the specific answers into guesses.** The defender sees "KICK" (kickHide). The kick's own answers are
  Block low = check (low kick), Roll (head kick only, +10), Block high (head kick), Block low (body kick, teep). He has to guess which kick
  is coming before any of those works. The owner ruled on exactly this (S585 "too much based on luck guessing"; S586 "there is nothing to
  react to"). Range narrows it a little (at Long it cannot be the low kick), and that is the only read the rules give.
- **Step in answers every kick at Mid.** At Mid all four kicks have a minimum reach of 2. A successful Step in puts him at Close
  (distance 1), every kick is JAMMED (no dice, no damage) and he gets a counter window (jamCounter). It costs 1 stamina and works about
  61% of the time (back0 46 + 3 x speed). So against a hidden kick at Mid, the one answer that needs no read beats the four that do. At
  Long it jams nothing, which is right, but at Mid the "which kick?" question has an answer that ignores it.
- **Leg damage hardly changes a bout.** The legs bar is 36 (20 + 2 x legs 5 + lp 6). Legs count as hurt at half, OR after 2 low kicks
  (legCount 2). In 960 bouts legs were hurt in 71 (7%) and ended 2. The count, not the bar, decides: two low kicks for 10 damage hurt
  him while the bar still reads 26/36, so the number on the bar does not match the rule. Hurt legs cost -10% on HIS kicks, -15% on steps,
  one movement card a lead. A boxer kicked in the legs loses almost nothing, because his punches do not use the legs. In the sport the
  low kick is how a kickboxer beats a boxer (it takes away his base and his power); here it cannot do that.
- **Teep numbers:** crit 14 on a light push kick is higher than the Body Kick's 12. A teep's value is the push and the range it buys,
  not a crit. The rules say "teepNoLead" (a teep that pushes keeps no lead), which is good, but the card face does not say it pushes.
- **Head Kick v Overhand:** dmg 10 / hit 56 / crit 22 from Mid-Long against the Overhand's 9 / 62 / 20 from Close-Mid. They are fairly
  priced against each other, and the Roll (+10 against the head kick) is a fair counter. This pair is good.
- **Body Kick:** after the tune (7 / 74) it gives 5.2 expected damage for 2 stamina against the head kick's 5.6 for 3. The difference
  is reasonable, and +10 against Block high gives it a role: kick the body when his hands go high.

Is any kick strictly better or never worth it? The Knee is strictly better than the Left Body Hook for a kicker (see above). The Low
Kick is close to never worth it for the bot, because its value lives in the legs effect, which is weak and which the bot does not price.

## 2. BALANCE 6/10

From the probe table (house bot level 1, 4 seeds x 240 bouts):
- Kicker v kicker red/blue 51.0 +-3.2: PASS.
- Top card Cross 36.4% (kicker v kicker): passes the 40% bar, but in a kickboxing deck the most played card is still a boxing punch, and
  the Knee (28%) is second. The five kicks together (lowk 7.2, bodyk 5.3, headk 12, teep 8.5, knee 27.9) are mostly the Knee. Without
  the Knee, the four real kicks are 33% of plays. A kickboxing bout here is a boxing bout with head kicks and knees.
- Boxer v kicker: the boxer wins 45.5% +-3.2, on the 45 line. In the sport a pure boxer under kickboxing rules is a clear underdog. A
  4.5-point edge for knowing five more weapons is too small, and the reason is the point above: the low kick, the weapon meant for this
  matchup, does almost nothing to a boxer.
- The population is thin: one bot level, and that bot ranks payable cards by damage x hit (payable(), line 341). That bot cannot see the
  legs effect, the push of the Teep or the jam, so the kick shares measure the bot's pricing, not the deck. The tuning round (Body Kick
  6 to 7) was tuned to that bot.
- Check rate: 134 of 1,362 low kicks (9.8%) were checked. With the kick hidden, defenders rarely pick Block low, so the check (the
  answer the result doc chose as the next lever) almost never happens. Changing check0 will not move a 10% event much.
- Missing from the probe: a level-2 bot (the two-step bot the boxing balance uses), each style pairing (out / press / counter), and
  how often each answer was picked against a kick (to show whether Step in is the one answer).

## 3. READS on the screen 4/10

- **No legs readout in the .exe.** The HUD shows HEAD and BODY rings, stamina and guard. The low kick's target is a third bar the player
  never sees (exe_kb_lead_1920: nothing). The web shows it only as a small tag ("LEGS 36" / "LEGS HURT") with the rule in a tooltip.
  The player cannot plan a leg attack or see one coming.
- **The cards do not say what a kick does beyond its damage.** The Low Kick card shows "DMG 5 CRIT 12%" like a punch, with nothing about
  the legs, the check (the cost to YOUR legs) or the hurt-at-2 rule. The Teep card does not say it pushes. Only the web tooltip says it,
  in eight lines.
- **The kick painting covers the hand.** exe_kb_kick_ring_0: a 440 x 650 painting over the middle of the ring and over three cards of
  the hand. It shows a dark-skinned kicker in blue shorts kicking a white man in red, while the player's man (Silk) is white in blue:
  the picture shows the wrong man (the result doc says so too). Jammed, checked, blocked and missed kicks show nothing but a sound and
  a row, so the two new answers (check and jam) are the two you cannot see working.
- **The answer screen (web) is honest but half wrong.** "KICK - low, body or head? you cannot tell" is clear. The TRADE card lists each
  kick's numbers ("Head Kick 66% / Body Kick 80% / Low Kick 88%"). That is the read the player needs, but it is on the wrong card.
  The SLIP / ROLL card says "+ works on his Kick", which is true only for the Head Kick; a player who rolls a low kick is told it would
  work. STEP BACK / IN says "- his Kick still reaches", true for a step back, while a step IN jams it; the card does not say so.
- The web's area shortcut (f4_hand.js COVER) lists legs: Block low, Step back, and leaves out Step in, the best answer at Mid.
- Good: the hand groups HEAD 5 / BODY 4 / LEGS 1 with counts, the chosen kick sits in slot 1 with HIT / DAMAGE, and the "2 out of
  range" tile tells why the Knee is missing at Mid.

## THE LIST TO 10/10 (most important first, each buildable)

1. **A LEGS ring on both HUDs (.exe and web)**, beside HEAD and BODY: "LEGS 36/36". It turns red at HURT with the reason
   ("2 low kicks"), and the bar and the count say the same thing: either drop legCount, or show the count as 2 pips under the ring.
   The low kick card previews "his legs 36 -> 31".
2. **Make the Knee a real knee:** line 'kick'-family for the rules (ends the combination, one kick-or-knee a combination, cannot open
   it), Close only, and +crit / +damage only when he is held or on the ropes (the plum). Target 8-15% of a kicker's plays, not 28%.
3. **Replace "you cannot tell" with a read.** The defender sees the kick's HEIGHT: LOW (Low Kick) or HIGH (Body Kick, Head Kick, Teep),
   from the hip turn. A kicker can spend his feint to show the wrong height. Then Block low / check is a read against LOW, Roll / Block high
   against HIGH, and the guess becomes a choice between two answers.
4. **Give Step in a price that matches its reach:** a failed Step in against a kick takes it as "he moved into it" (+crit, +wrongDmg,
   as for a wrong step against a punch), and a jammed kick gives a counter only of weight 1. It stays the strong answer at Mid but is no
   longer free.
5. **Make leg damage count against a boxer:** hurt legs also cost his heavy punches (weight 3) 1 damage and -5 hit (no base), and the
   legs come back only by the corner's Legs pick (5). Target: hurt legs in 25-35% of kicker v kicker bouts, ended by legs 2-5%, low kick
   12-18% of a kicker's plays.
6. **Re-probe with two bots and three pairings** (level 1 and the two-step bot; out / press / counter in both corners), and add the
   answer picked against each kick and the check rate to the table. Targets: boxer v kicker 30-40%, no card over 35%, the four true kicks
   together 35%+ of a kicker's plays.
7. **Teep crit 14 -> 5**, and its value is the push: the card face says "PUSH to Long - only kicks reach there".
8. **One effect line on every kick card face** (no paragraph): Low Kick "LEGS - checked: your legs -3"; Body Kick "+10 if his hands are
   high"; Head Kick "a Roll ducks it"; Teep "PUSH to Long"; Knee "Close - from the hold".
9. **Answer cards tell the truth against a kick:** SLIP / ROLL "Roll ducks a Head Kick only"; STEP IN "jams any kick at Mid"; BLOCK
   low "checks a Low Kick 78%". Each shows its range across the kicks possible from this distance ("stops 0-78%").
10. **Result pictures for the five kick results (landed, blocked, CHECKED, JAMMED, missed), both corners, the right man**, shown in the
    ring area for about 1.2 s and never over the hand (part C, our rig). The Teep gets one too.
11. Web area shortcut: COVER.legs adds Step in.

My 10/10 drawing: docs/kickfight1/critic_b_10.html / .png - the answer moment against a kick at Mid: a LEGS ring in both corners, the
height tell (LOW), the answers each with their true numbers against the kicks possible from Mid, the kick cards with one effect line,
and the last result (CHECKED) as a small picture in the ring corner, nothing over the hand.

KFCRITIC_B: DEPTH 6, BALANCE 6, READS 4
