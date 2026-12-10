# Mixed Martial Cards - rulebook (our own words, from our research notes)


## About this page

- **Source** How Mixed Martial Cards is played, written in our own words from our research notes (the game's installed files were read; names and numbers are facts). Read from the installed demo (Electron, resources/app.asar): the scrambled rule scripts were unscrambled on paper by our own readers (three layers: a string table, an RC4 string table, and plain string arrays), outside the repo. Nothing was run or played. Names and numbers are facts; every effect is in our own words. Files: cards.csv (187 = 132 cards + 29 perks + 14 coach strategies + 12 coach actions), mechanics.csv (36), synergies.csv (14), progression.csv (23), enemies.csv (11).

## 1. The game in five lines

- **Step 1** Build a fighter: a striking deck (~50 cards in the starters), a grappling deck (~50), 1-2 perks (point budget 4) and a coach (3 actions, 2 strategies).
- **Step 2** The bout: one fighter holds the initiative and lays an attack card face up with a HIDDEN mode: normal, full power (2x) or feint.
- **Step 3** The other answers in up to three windows: predict before seeing it, react to the card, then a short surprise window for both.
- **Step 4** A defended attack hands the lead over; an undefended one keeps it; Combo keeps it even when blocked; a landed counter steals it.
- **Step 5** Exchanges get dearer in stamina the longer they run; at each rest pick a coach strategy and action. End: KO, body KO, submission or points.

## 2. What a turn asks of you

- **The mode is the whole game** You see his card, never the mode. Biting a feint = Off Rhythm, countering a feint = Wide Open, calling it = he loses the lead. A feint is a real play, not a bluff button: follow-up cards (Spin Move, Tornado Kick, Question Mark Kick, Hook to the Head Not Body) only exist after a feint landed or was called. The coach says it outright: feint first, then go full power.
- **Three bars, one purse** Head health, body health and stamina (100 each) plus GR 10 on the ground. Body shots drain stamina; stamina pays for everything; an empty tank in a submission loses. Every card asks "which bar am I racing?"
- **The lead has a price** Long exchanges raise every card's SP cost; ending one is a decision, not a default.

## 3. What you see and what is hidden

- **Shown** The attack card, all bars, statuses with counts, your coach and perks.
- **Hidden** The mode, the hand, five cards marked "secret until the reaction", Diversion hides a card, Superman Punch shows a false name (Calf Kick).
- **Bought information** Read Body Language (see the card early), Pay Attention (see the mode), Lightning Reflexes (defend after the mode is shown), Spider Senses perk (a free reveal each rest). Information is a resource you pay cards for - the same idea as our Reads, but with three prices instead of one token.

## 4. Resources

- **Health (HP)** Main health; reaching 0 is a knockout. Most strikes take HP. (100 base; boosters +/-20 a point)
- **Head health (HHP)** Separate head bar; head shots take it; 0 = knockout. Below 50% gives Concussion. (100 base; head shots 4-25 (most 6-8))
- **Stamina (SP)** Pays for every card; body shots drain it; empty stamina in a submission loses; big overkill can body-KO. (100 base; card costs 0-7 (35 at most for one counter); rest gives ~30 back)
- **Grappling resource (GR)** Ground health: submissions and squeezes drain it; 0 = tapped. (10 base (12 with Elite Wrestler); subs take 2-8)
- **Position score (PS)** Who is winning the ground position; position cards and reversals move it. (reversals set it to 2 or 5; 5+ on bottom = Guard Passed)
- **Control score (CS)** Who controls the ground; control cards raise it; failed subs and passes cost it. (-4 = Not in Control (all foe attacks unblockable))
- **Perk points** Deck-building budget for perks (1-3 each). (base 4, Proficiency booster +1/pt, cap 10)

## 5. Rules of play

- **Initiative** One fighter attacks; a defended attack hands the lead over, an undefended one keeps it; a landed counter steals it. (Combo keeps it even when blocked)
- **Attack mode** Each attack is laid with a hidden mode: normal, full power or feint. Defender sees the card, never the mode. (full power = 2x damage (Gambler: 1-3x))
- **Feint outcomes** Defending a feint = Off Rhythm; countering a feint = Wide Open; calling it (no bite) = attacker loses the lead. (statuses last to end of next turn)
- **Reaction windows** Defender may predict (before seeing the card), then react, then both get a short surprise window. (about 20 s a window (10-30))
- **Exchange** A run of turns between rests; each extra turn makes attacks cost more SP. Some cards jump it 2 turns. (cost multiplier 1 (perk/strategy can halve))
- **Rest** Break between exchanges: pick a coach strategy and a coach action, regain stamina; some statuses end. (~30 SP back (Well-conditioned +10))
- **Hand and draw** Hand cap 10; fresh cards drawn each exchange; passing on the first turn costs a draw (Inactivity). (hand cap 10; Keep It Simple -4 hand +1 draw)
- **Destroy pile** Cards can be destroyed (exiled) mid-bout - deck thinning inside one fight. (Make Adjustments up to 3; Feedback 3)
- **Ending** KO (HP or head), body knockout, submission, or the clock: then judge points. (judge points from any damage; Tough Front +25%)
- **Stickers** Small marks put on cards in hand (Muay Thai puts a bad one on a foe card).
- **Skill level** Striking and grappling level 1 or 2 gate which cards a deck may hold. (S1-S2, G1-G2)

## 6. Card keywords

- **Combo** Attack keeps the initiative even when blocked (unless you got hit). (13 cards)
- **Committed** Cannot be feinted or thrown full power - an honest big shot. (6 cards)
- **Long range** Counters against it only work as a prediction; Disengage dodges it. (20 cards)
- **Unstoppable** Cannot be blocked or countered in the reaction window. (7 cards)
- **Basic action** Always-available weak defence or cycle, not drawn from the deck. (7 basics: blocks 30-50%)
- **Secret until react** Card is hidden from the foe until the reaction phase. (5 cards (CARDREF1 count))

## 7. Statuses, buffs and debuffs

- **Daze (Stun)** Cannot play counters or react. (to end of next turn)
- **Cut** Bleed HP at each exchange end until the rest. (1 HP a stack; Sharp Knuckles 25%+5%/cut)
- **Body injury** Each stack: lose 1 more SP from body shots; -1 at rest. (stacks; Knee to Body doubles them on the ground)
- **Leg injury / Limp / Crippled** Leg injury: +1 HP lost per stack from leg shots (never decays). Limp: attacks -1 and no distance. Crippled: attacks cost more SP until rest. (Limp 3 turns at 14+ dmg; Cripple at 15+)
- **Off Rhythm** No reaction cards (from biting a feint, or a ground head strike). (to end of next turn)
- **Wide Open** Cannot defend; counters only as prediction (from countering a feint). (to end of next turn)
- **Moment of Weakness** Take +50% from attacks and counters. (1 turn)
- **Dodged** After a dodge; Ninja perk makes your attacks unblockable while it lasts.
- **Opportunity** After blocking or escaping a submission: a window to act.
- **Concussion / In bad shape / Out of breath** Below 50%: head shots take +50% head; HP below 50% bleeds 1 an exchange; SP below 50% = -1 damage. (thresholds at 50%)
- **Guard Passed / Not in Control** Ground states: all your cards +1 SP on bottom at PS 5+; at CS -4 every foe attack is unblockable. (PS 5 / CS -4)
- **Smell Blood / Unpredictable / Might** Damage bonuses: per foe debuff, per new body part in a row, or a flat %. (+1 per 3 debuffs; +1 per switch; +10%/pt)

## 8. The opponent

- **Who you fight** 11 opponents in the files: ladder 6, tutorial 2, spar 1, endless 1, AI 1.
- **How their moves repeat** teaches feint/full power reading (1 of 11 opponents)
- **How their moves repeat** teaches reactions (1 of 11 opponents)
- **How their moves repeat** baseline AI (1 of 11 opponents)
- **How their moves repeat** branch picks the next foe (1 of 11 opponents)

## 9. How the deck grows and thins

- **Between bouts** Deckbuilder unlocks (100 a card/perk/coach item), skill levels 1-2 gate cards, starters give 50+50. Inside one bout it thins and loops: a destroy pile (Make Adjustments, Feedback), discard-to-hand recursion (One-two, Windmill, Resourceful, Mimic), discard-pile cards that act from the discard (Liver Shot, Chin Check). The endless mode (Champion's Ascent, L10-L100) scales the foe with boosters (damage 10%/pt, stats 20/pt, hand, draw, healing), not with a smarter AI.

## 10. Between fights: the run and what you unlock

- **bout: Structure** One bout cut into exchanges and rests; ends on KO, body KO, submission or the clock (judge points). (rest counter steps in fives)
- **bout: Base stats** Each fighter starts with HP, head health, stamina and a ground resource. (HP 100, head 100, SP 100, GR 10, hand cap 10)
- **bout: Rest** At a rest pick a coach strategy and a coach action; stamina comes back. (~30 SP back; body injury -1)
- **deck: Deck model** Two decks per fighter: striking (about 50 cards in starters) and grappling (50), plus 1-2 perks and a coach with 3 actions and 2 strategies. (starters: 17/15/22 different cards, 1-4 copies each)
- **deck: Starter decks** Three template decks: Combo, Leg Decimator, Kickboxer; one shared grappling starter. (each 50 striking cards; grappling 50)
- **deck: Copies** Most cards may run several copies; Jack of All Trades forces singleton. (starters use up to 4 copies)
- **deck: Perk budget** Perks cost 1-3 points from a budget. (base 4, up to 10 with Proficiency)
- **deck: Skill levels** Striking and grappling skill 1-2 gate which cards can be used. (S1/S2, G1/G2)
- **unlock: Card unlocks** Many cards, perks and coach items carry an unlock price. (100 each; grappling ones also need grappling deck-building unlocked)
- **demo: Demo lock** A share of the content is switched off in the demo. (54 of 132 cards off)
- **single player: Coach lessons** Tutorial bouts with a coach who teaches feints, reactions and undefended attacks. (coach-1, coach-3 + lesson scripts)
- **single player: Ladder** Story ladder of single bouts with branches (4a/4b/4c, 5a-c, 8a-c). (bouts 3 to 8; bout 3 foe: 60 HP / 60 head / 80 SP)
- **single player: Champion's Ascent (endless)** Endless levels; the foe gets boosters that stack. (starts at level 10; handcrafted to level 100)
- **booster: Might** Damage up or down by percent. (10% a point; min -9)
- **booster: Max stats** Max HP, SP and head health. (20 a point; min -4)
- **booster: Proficiency** Extra perk points (AI only). (+1 a point; max 6)
- **booster: Quick Witted** Cards drawn per exchange. (1 a point; min -3)
- **booster: Healing** Extra HP and head health at each rest. (7 a point)
- **booster: Hand size** Max hand size. (2 a point; -2 to +3)
- **booster: Basic action block** Basic blocks stop more or less. (10% a point; -5 to +5)
- **booster: Others** Level up a random attack in hand each turn; extra injury stacks; draw reduction. (values per point in the file)
- **online: Ranked** Online play with a rating, matchmaking, spectating and Twitch chat votes. (elo.js)
- **meta: Achievements and stickers** Achievement list and sticker cosmetics. (achievements.js, stickers.js)
