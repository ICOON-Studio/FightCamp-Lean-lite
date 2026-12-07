# DESIGNREV1 - Arena's Puncher's Chance (S606)

Arena chat https://arena.ai/agent/01a25057-0e6e-79c9-aec0-6aa30e79ad45 (7 Dec 2026, his Chrome; no PR). Saved verbatim from the chat.

DESIGNREV1 - Arena
Puncher's Chance - my design. Plain words. Every number below is a starting value to test, not a final answer. Every rule can be seen on screen.

My verdict on the breakdown
The breakdown is right that our hidden strip and Reads are our best idea, and right that we lack readable cards, style identity, cards that feed each other, and growth between bouts.
It matters most where it shows the squeeze: short Breath, one answer a turn, and a threat you must read. That squeeze is the game.
It misses that we already have too many purses and too many hidden numbers. Adding more layers will make it less readable, not deeper.
It also misses the gym and career around the bout. A fight alone will not hold a player for 20 hours.
My design keeps the squeeze, cuts purses and hidden maths, and builds one clear growth loop from bout to career.

The fight - the whole turn
2.1 What you see
One screen, both fighters, both health bars, both Breath bars, both hands face down except yours, your 4-slot plan strip, his 4-slot ? strip, position and distance in the middle, and a one-line log of the last turn. Nothing important is hidden except his exact cards and your draw order. Every card shows its cost, hit %, crit %, damage, target, and what position it needs, after all bonuses. No hidden maths.

2.2 Your turn, step by step
3 rounds. Each fighter gets 4 turns a round, one after the other. The loser of the last round starts the next round. That is shown.
On your turn: draw up to 5 cards (hand limit 7). Lay up to 4 cards in slots 1 to 4, in order. Pay Breath for each. Cards play left to right. You may stop after slot 2 once a round: you keep your Lead and he draws 1 extra card next turn. That is your stop-early choice, shown as a button.
Then he lays his plan as ? cards. You see ATTACK or NO ATTACK and which zone (head, body, legs) for each slot, free. You may spend a Read to uncover one ? fully. You then pick ONE answer for the whole turn. His cards then play out. Damage, Guard, Lead and meters update on screen as they happen.

2.3 Cards
Start deck 20 cards. Five kinds only:

Strike: does damage to head, body or legs. Cost 1-3 Breath. Hit 55-85%, crit 10% for +2 damage. Damage 1-5.
Guard: your one answer. Cost 1-2 Breath. See 2.6.
Move: step, takedown, sweep, escape, stand-up. Cost 1-2 Breath. Changes position or distance.
Setup: cost 0-1 Breath, no damage alone. Feeds the next card. Example: a pawing jab that makes the next strike +10% to hit.
Finish: cost 2-4 Breath plus Lead. Only enters your hand when earned. See 2.7. One Finish starts in the deck so the early game is not dead.
Big cards (cost 3-4) rest 3 turns after use. The rest is shown as 3 pips on the card in the discard pile. Small cards rest 0. When the draw pile is empty, the discard shuffles back in and rested cards return.
Keywords - 7 only, one line each, printed on the card:

COMBO: counts strikes landed this turn. The 3rd strike +1 damage, the 4th +2 damage. Cap +2.
FEINT: looks like an attack. If he spends his answer on it, it was bitten. See 2.7.
GUARD: points that soak damage across the whole turn, one point stops one point of damage. Shown as a pool that drains.
SETUP: does nothing alone. The next card of the named kind gets the bonus printed on it.
GRAPPLE: only works in Close or on the Ground. Moves position or builds Control / Sub Meter.
FINISH: only in hand when earned. Gold border.
REST 3: after use, this card rests 3 turns. Pips show the clock.
2.4 Resources - one purse, three health bars, two small meters

Head 12, Body 13, Legs 11. Head 0 = knockout. Body 0 = stoppage. Legs 0 = knocked down to the Ground, bottom. In round 3, Legs 0 = stoppage.
Breath 10 max. Regain 3 at the start of your turn. Every card costs Breath. If you spend to 0, gain 1 Fatigue. Fatigue max 3. At Fatigue 3, regain 2 instead of 3. Fatigue clears 1 at each round break. This replaces our separate plan points. One purse only.
Lead 0-3. Banks across rounds. Gain 1 when your feint is bitten, when you stop an attack with a specialist answer, or on a knockdown. Spend 1 Lead on one card for +2 damage or +10% to hit. Max 3.
Reads 0-3, start 1. See 2.5.
Status lines, shown as icons: Head 6 or less = Rattled, -1 to hit (shown as -10%). Body 10 or less = Winded, regain 2 instead of 3. Legs 5 or less = Limping, -10% to hit with kicks and takedowns. No other hidden penalties.
Style meter per fighter, 0-5 or 0-3. See section 3. Shown as a bar under the health bars.
2.5 What is hidden and how it is uncovered - keep the ? strip, replace free Reads
Keep the ? strip. Replace free Reads with earned Reads. Why: free Reads remove the guessing for nothing and the test showed a player who sees everything wins 71 to 29. Earned Reads keep the guessing but reward good play, and the player can see why he earned one.
Free, every turn: each ? shows ATTACK or NO ATTACK and the zone. That is enough to pick a Basic Cover, not enough to pick a specialist.
One Read uncovers one ? fully: exact card, damage, hit %, cost, and whether it is a feint. That is the only hidden layer. No second hidden mode.
Earn 1 Read, max 1 a turn, max 3 held, when: you stop an attack with a specialist answer, or you land 2 strikes in one turn, or you won the last round (given at the round break). Starting Reads 1. No other free Reads.

2.6 Your one answer
You get one answer a turn, played before his cards play.

Guard pool: a Guard card with 4 points. It soaks 4 damage across the whole turn, any zone it names. Three small jabs can empty it, one big shot needs it gone first. The pool drains on screen.
Specialist: fits one family only (for example Slip fits punches, Sprawl fits takedowns). If it fits, it stops that one card fully and hits back 2. If you spent a Read on that card, it is a sure stop and hits back 4. If it does not fit, it does nothing. The fit is printed on the card.
Basic Cover: fits anything. Stops 2 damage from one card. No hit back. Weak on purpose.
You must choose: stop this threat, or save Breath and Lead for your own plan next turn. That is the trade every turn.
2.7 Feint and Finish
Feint: a FEINT card shows as ATTACK on the ? strip. If he spends his answer on it, it was bitten: you gain 1 Lead and your next strike this turn +10% to hit. If he answers a feint with a specialist, he called it: he gains 1 Read, you gain nothing. If he does nothing, the feint does 0 damage and you wasted a slot. Two follow-up cards per style say "After a bitten feint: ..." and can only be played if your feint was bitten this turn or last turn. They have a fallback use so they are never dead in hand.
Finish: earned, not drawn. A Finish enters your hand next turn when you score a knockdown, stop an attack after a Read, or hold Lead 3 at the start of your turn. One Finish starts in the deck. That keeps the early game alive and makes the late game feel earned.

2.8 Position
Four positions, shown in the middle: Long, Mid, Close, Ground. Start Mid. Cards print the position they need. Move cards change it. On the Ground you are Top or Bottom. Top can use GRAPPLE and Sub cards. Bottom always has 1 escape card in hand (drawn if you have none). Takedowns need Close. Submissions need Ground. No card is dead for more than one turn because you can always step or escape.

2.9 Round break - the corner call
Between rounds, both pick at the same time from 3 face-up calls, then reveal: Heal 3 Body, Gain 1 Read, Clear 1 Fatigue. Pick 1. That is the only menu between rounds.

2.10 How a round and a bout end
Round ends after 4 turns each, or on a stoppage. Judges give the round to the fighter who did more damage plus control plus knockdowns. Round wins show as stars on screen.
Bout ends on knockout, stoppage, submission (3 steps, see BJJ), or after 3 rounds on stars, then total damage. Draws go to a 4th round, 2 turns each.

2.11 How style shows
Each fighter shows 2 face-up traits all bout (for example "Body shots drain 1 Breath") plus his style meter bar plus his deck. You know his plan before the first card is played, and his meter tells you what he is building toward.

Fighters and styles
One signature meter each, plus 2 traits, plus a 20-card deck (12 shared basics, 8 own). No new resources for new arts.
Boxer. Signature: Lead Hands. COMBO counter 0-4 on screen. 3rd strike +1 damage, 4th +2 damage. Cap +2. Traits: "Guard pool +1" and "Body shots drain 1 Breath from his next regain, max 1 a turn". Deck: fast punches, slips, body work. Weak on the Ground, so his escape cards are strong but his grapple cards are few.
Kickboxer. Signature: Chop. Leg damage stacks Chop 0-5. At Chop 3, leg attacks cost 1 less Breath and drain 1 Breath. At Chop 5, he is Limping. Cap 5. Traits: "Long range strikes +10% to hit" and "Head kicks rest 1 turn less". Deck: leg kicks, head kicks, teeps. Strong at Long, weak in Close.
Wrestler. Signature: Control. Gain 1 Control when you end a turn on Top or against the cage. 0-5. Spend 2 to Hold (his next turn he draws 1 fewer card), spend 3 to Slam (+2 damage on a takedown). Cap 5. Escape clears 2 Control. Traits: "Takedowns from Close +10% to hit" and "Cage work builds Control". Deck: shots, clinch, rides. Weak at Long range.
BJJ Fighter. Signature: Sub Meter. Each Ground step (sweep, pass, back take) fills 1 step, 0-3. At 3, you may attempt a submission on your next Ground turn. He escapes by spending a Guard pool of 4 or more, or he is submitted. Sweep or escape against him moves the meter back 1. Cap 3. Traits: "Bottom escape cards cost 1 less" and "Sub attempts after a Read hit back 2 extra". Deck: guard, sweeps, chokes and locks. Weak standing, strong on the Ground.
Later arts join the same way: 1 meter, 2 traits, 20 cards, no new purses. Muay Thai would use a Clinch meter, Judo a Balance meter, Sambo a Legs-plus-Subs meter, Karate a Counter meter. If an art cannot be drawn as a meter, 2 traits and 20 cards, it does not join yet. That keeps the screen readable as the roster grows.
Progression
Inside a fight, what builds up: Lead (0-3), Fatigue (0-3), style meter (Chop / Control / Sub / Combo), Guard pool for the turn, position, and earned Finish cards. Nothing permanent beyond the bout except what the log shows. No hidden buffs.
Between fights: after each bout, pick 1 of 3 technique cards from your fighter's art library, or take the purse money instead. Every 4th pick, one of the 3 is a rare technique (pity, so rares are not luck only). Training week: spend purse and time to remove 1 card from the deck, or upgrade 1 card (better numbers printed on the card, never hidden), or add a 2nd copy of a card you have used 10 times (max 3 copies, rank by use, numbers stay the same). Deck starts 20, cap 30, floor 15 after removals. You see the full deck list at all times.
Career: Amateur first. Light bouts, learn the strip and Reads. At 7 wins plus a top-3 ranking, choose to turn pro. Pro: regional ladder of 10 named opponents, each with 2 face-up habits (for example "always opens with a jab"). Belts per art, 5 belts. Each belt opens the next band of that art's library and upgrades 1 trait by a printed amount. Title shot after the ladder. Gym: hire a coach (better corner calls: heal 4 instead of 3, or +1 Read), sparring partners (training week gives 2 upgrades instead of 1), facilities (Breath max 11, or Reads max 4 - one only, capped). Money pays for removals, upgrades and gym staff. Rematches give a small purse bonus and a Read bonus if you lost the last meeting, so rivals matter.
What the player chases for 20+ hours: belts in each art, the regional ladder, title belts, gym upgrades, rival rematches, a clean record, deck titles (your deck is named by its art mix), and the Gauntlet (section 5). Each chase is visible: belt icons, ladder stars, gym rooms, record.
Feedback loops and their caps - every loop below feeds back into itself unless marked, and every one has a cap:
Damage to Fatigue to less Breath to more damage taken. Feeds back. Cap: Fatigue max 3, regain floor 2, clears 1 a round.
Leg damage to Chop to Breath drain to Fatigue. Feeds back. Cap: Chop max 5, drain max 1 a turn.
Landing strikes to Reads to more stops to more Reads. Feeds back. Cap: max 1 Read earned a turn, max 3 held.
Feint bitten to Lead to power cards to more feints. Feeds back. Cap: Lead max 3, follow-up once a turn.
Control to takedowns to more Control. Feeds back. Cap: Control max 5, escape clears 2, Bottom always has an escape card.
Sub Meter to Ground steps to more steps. Feeds back. Cap: meter max 3, sweep back 1, escape needs Guard 4.
Combo to damage to more Combo. Feeds back. Cap: bonus max +2 a turn.
Winning to rewards to stronger deck to more winning. Feeds back. Cap: +1 card a bout, deck cap 30, removal and upgrade cost purse and time, rare pity every 4th pick.
Body damage to less regain to Fatigue. Feeds back. Cap: -1 regain max, Winded line only.
Everything else you would change
Screen, one 1920x1080 screen: top bar (round, turn count, round stars, bout score). Left panel: your fighter (Head / Body / Legs bars, Breath bar, Fatigue pips, Lead pips, style meter, 2 traits). Right panel: his fighter, same layout, mirrored. Centre: the two fighters, distance and position icon, your 4-slot plan strip below you, his 4-slot ? strip above him, your answer slot between them. Bottom: your hand (5 cards), draw and discard counts, rest pips on discard. One-line log at the bottom edge. Hover on any card or keyword shows its one-line meaning. Nothing is shown only in a tooltip that the opponent cannot see.
Opponent AI: same rules, same Breath, same Read budget. Personalities are habits, not cheats: Pressure (attacks early, saves no answer), Counter (saves answer, feints often), Grappler (takedown first), Brawler (big shots, rests often). Elites show 2 habits face up. AI Reads at the same rate you earn Reads, and uses its answer once a turn. It does not see your hand.
Difficulty: simple boosters first, smarter play second. Steps: +2 health, +1 Breath max, +1 Read max, then +1 to hit. Gauntlet ladder adds one booster a step. Title fights add smarter AI (it saves its answer for your biggest card). No invisible difficulty.
Modes: Career (main, gym to title), Gauntlet (endless ladder, +1 booster a win, keep your deck, heal 3 Body between steps), Exhibition (pick any two fighters, test decks), Spar (no stakes, no rewards, test a new card or trait).

What I would steal and what I would cut
Steal from Slay the Spire 2: show the threat and its size once uncovered, one extra axis per fighter, and the reward / remove / upgrade loop between bouts.
Steal from Breachway: a visible rest clock per big card, and answering a telegraph by breaking its source (leg damage cancels a charging kick, body damage resets a charging takedown).
Steal from Mixed Martial Cards: feint follow-up cards that are only legal after a bitten feint, the corner call at the round break, and information bought in one clear size (one Read, one card).
Steal from Kungfu Card: Finish cards earned in the fight, not drawn, face-up style traits, and a small pattern bonus when your answer matches the family of his last two attacks (he builds it, you cash it, shown on screen).
Steal from MMA Arena: Guard as a pool that soaks several hits, purse cards that move next turn's Breath (Hold / borrow), and rank as copies, not bigger numbers.
Cut from ours: plan points as a second purse (merge into Breath), free Reads, near-copy cards (one card per job), 18 card kinds down to 5, hidden modifiers (all bonuses printed), fixed decks with no growth, automatic round breaks, and stats that only change hit % invisibly (stats now change printed numbers or traits).

Three biggest risks and how I would test each before building it

Earned Reads feel unfair or too stingy, and the hidden strip feels like guessing. Test: playtest 20 bouts with new players, count Reads earned a bout (target 4-6), and bot test 500 bouts per pairing. Target: a player who Reads well wins 60-65% against one who never Reads, not 71%. If it is higher, make the free zone info stronger. If lower, make Reads easier to earn.

Guard pool plus specialist makes defence too strong and bouts drag with no damage. Test: measure % of turns with 0 damage (target under 25%) and average bout length in turns. Tune Guard pool 3-5, Basic Cover 2, hit back 2 / 4. If bouts drag, lower Guard to 3 and raise strike damage by 1.

One style meter or Finish cards snowball and one style wins 60%+. Test: 500 bot bouts per pairing (Boxer v Kickboxer, Wrestler v BJJ, and all cross pairs). Target 45-55% each. Check meter caps (Chop 5, Control 5, Sub 3, Combo +2) and Finish earn rate (target 1-2 a bout). If a style runs away, lower its cap by 1 or raise its cost by 1 Breath, not a hidden nerf.

One-page summary table
Area | My design | What we have now | Why mine is better
Turn | Draw to 5, lay up to 4 cards in order, pay Breath, stop after slot 2 once a round | Click targets to fetch cards into 4 slots for 3 points | Picking cards from hand is clearer, order matters, and stop-early is a visible choice
Resources | One purse Breath 10, regain 3, Fatigue 0-3, Lead 0-3, Reads 0-3 | Breath plus plan points plus Momentum plus Fatigue plus Reads | One purse removes double counting. The squeeze stays, the maths is readable
Health | Head 12, Body 13, Legs 11, status lines at 6 / 10 / 5, all shown | Same bars, more hidden modifiers | Same bars, no hidden maths. Every penalty is printed
Hidden info | ? shows ATTACK / NO ATTACK + zone free, 1 earned Read shows the exact card + numbers | ? shows ATTACK / NO ATTACK, free Reads show the card | Keep the ? strip, earn Reads by play. Guessing stays fair, good play is rewarded
Answer | One answer: Guard pool 4, specialist (stop + hit back 2, 4 after Read), or Basic Cover 2 | One answer, specialist stops one card, Basic Cover weak | Pool makes many small shots and one big shot different answers. Hit back is printed
Feint | Feint bitten = +1 Lead + next strike +10%. Called = he gains a Read. Follow-ups after bitten feint | Feint gives +1 Momentum or +1 to hit | Feint is a real play with follow-ups and a price for both sides
Finishers | 1 in deck, rest earned by knockdown, stop after Read, or Lead 3 | Finishers sit in the deck like any card | Earned finishers make the late game feel won, not drawn
Position | Long / Mid / Close / Ground, Top / Bottom, escape always in hand on Bottom | Long / Mid / Close / Clinch / Ground with many positions | Four positions cover the fight. No dead hands, no lock-outs
Styles | 1 meter + 2 face-up traits + 20-card deck per art. Boxer Combo, Kickboxer Chop, Wrestler Control, BJJ Sub Meter | Styles differ by stats and deck only, no signature | You see what he is building and how to stop it. New arts use the same template
Inside-fight growth | Lead, Fatigue, meter, Guard pool, position, earned Finish cards | Momentum and Fatigue only | Cards feed named payoffs. Growth is visible and capped
Between fights | Pick 1 of 3, or purse, or remove 1. Upgrade or add copy in training week. Deck 20 to cap 30 | Fixed decks, no growth | Deck grows and thins on purpose. Copies, not hidden numbers
Career | Amateur to pro at 7 wins, ladder of 10, 5 belts per art, gym, rivals, title | Amateur to pro at 7 wins, gym outside the duel | Belts, ladder, gym and rivals give 20+ hours of visible chase
Screen | One 1920x1080 screen: top bar, both panels, centre stage with both strips, hand at bottom, log line | Panels and strips, many hidden numbers | Everything that matters is on one screen. Hover explains, nothing is secret except his cards
AI and difficulty | Same rules, 4 habit personalities, boosters (+health, +Breath, +Read) then smarter play | Bots of different strength, one strength | Fair AI you can learn. Difficulty climbs with simple, shown boosters
Modes | Career, Gauntlet, Exhibition, Spar | Career gym game, duel only | Gauntlet and Spar let players test decks and chase without the full career
Feedback loops | 9 loops named, each with a cap (Fatigue 3, Lead 3, Reads 3, Chop 5, Control 5, Sub 3, Combo +2, deck 30) | Past loop with no cap ran away | Every loop has a cap, so no loop can run away in tests

DESIGNREV1 ARENA DONE