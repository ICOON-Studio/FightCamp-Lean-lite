# IRONREAD1 - how Ironbound builds its card synergies, read from its own rules files (S600, 5 Dec 2026)

Owner's words (5 Dec): "also check your research on games like , breachway,cluthctime,kungfucard,mmc,ironbound how they go deep
into the sunergies"; told it could not be read: "the game is installed on e ? what is the problem ?".
Source: the rules pack unpacked by S600 to `E:/FightCamp/wt_tmp/ironbound_read/game/` (outside the repo) - game.lua (3,882 lines),
ai.lua (2,704), five class scripts + card tables, items (635 items), perks. Reading only: the game was not started or hooked.
Everything below is our own summary and numbers; card names are quoted only where a comparison needs one. Nothing of theirs is
copied into the repo. Depth and balance only - nobody has played any of this, so no fun score (owner S596).

Verdicts followed: SYNERGY1M shortlist (docs/SYNERGY1_SHORTLIST.md) for A-H; COOLDOWN1_SLIPEND1_S591 ("the bot does not plan a
cooldown"); CARDREF1 section 12 (what each game teaches); S586 (no hidden simultaneous picks); S585 (kinds shown help).
The second-hand Ironbound summary in SYNERGY1M section 3 ("fixed 30-token decks, AP 1 to 10, one draw a turn, gear that swaps a
card") is CONFIRMED by the files. Its conclusion "nothing for the fight" is WRONG: the files show a deep synergy machine; see 2.

## 0. One-rep trial first: their cooldown rule alone (the brief's feedback-loop trial)
Ironbound has NO cooldown counter on cards. What we call a cooldown lives on the EQUIPMENT, and it is one turn long:
| Piece | Rule | Numbers |
|---|---|---|
| Weapon (main hand, off hand) | usable once a turn; it becomes ready again at the start of your next turn | main sword 1 AP / 4 dmg; Berserker's off-hand axe 2 AP / 4 dmg |
| Shield | raise it once; it stays up until the next hit lands on it, then drops | absorbs its defence from one hit |
| Two-handed weapon | if you did NOT swing it this turn, it parries during his turn | parry chance per weapon |
| Trinket | once a turn AND a fixed number of charges for the whole match | the starter grindstone: 5 charges, 1 AP, +2 dmg next attack |
| "Readiness" trinket | not usable until a meter fills from events, shown as 0-100% | e.g. 3 crits dealt -> one big hit, meter back to 0 |
| Card (token) | used once, gone; no discard pile, no reshuffle | 30 a deck, 1 drawn a turn, hand 7 max |

How the rule is BENT (the part his ask is about):
- "Ready the weapon again" cards: the common Chain Strike (3 AP: weapons ready + the next swing costs 0) in four of five classes;
  Berserker Rage (6 AP: up to 5 extra swings this turn, each swing re-readies the weapon it used); Reinforce (3 AP: after each of the
  next 3 swings, a 30% chance to swing again for 0); Vendetta (0 AP: +2 AP, all items ready); Mutiny / Hot Lead for the gun.
- Items that ready a weapon on an event: about a dozen ("when you crit with the off hand, the main hand is ready again").
- A two-handed weapon's parry is the cooldown made into a choice: swing now, or keep it home and parry his turn.
Caps that stop a loop: every re-ready costs AP or a card; the effect lasts this turn only; an item trigger carries a
"once this turn" guard (it stores the turn it fired and refuses a second); Rage counts down from 5; Reinforce is a 30% roll.
Feedback loop read: re-ready -> more swings -> more crits -> on-crit items re-ready again. The loop is real (the crit items
feed it) and it is closed by AP: every turn's AP is fixed (1, +1 a turn, 10 max), so the loop can spend a turn's AP faster, never
create more beyond a +1 or +2 card.
Trial verdict: their "cooldown" is ONE TURN on equipment, bent by PAID cards. That is the model for our C's Force It (pay to use a
resting card), not for a free jab cut. Nothing here argues for a shorter cooldown in our card fight (and he said that was not his
ask). Shown: the item tile greys out when used; a readiness tile shows its %; a trinket shows its charges.

## 1. The loop in our words
| Part | Rule | Numbers |
|---|---|---|
| Match | two players, alternate whole turns (not simultaneous) | turn limit 40, then higher health wins |
| Health | the code sets every player to the same top, whatever the class level (the class tables still list 100-200 by level) | 200 |
| Action points (AP) | the one resource; full at the start of each turn; unspent AP is lost | 1 on turn 1, +1 every turn, top 10 (items can raise the top or the start) |
| Hand | open to you, closed to him; the second player starts with one more | start 4 / 5, +1 a turn, 7 max (a draw over 7 is lost) |
| Deck | a fixed class deck, shuffled once, no reshuffle | 30 cards (15 kinds x 1-3), plus one optional "relic" swapped in by an item |
| Equipment | 4 slots: weapon, off hand (second weapon or shield), 2 trinkets | 635 items; each carries flat bonuses and often a trigger |
| Card play | pay its AP, it acts now or puts an EFFECT on you or him | most effects last "your next attack", "this turn" or "N turns" |
| Attack | use a weapon item (it is not a card) | damage of the weapon + bonuses; a crit roll each swing |
| Answer | NOT live. You prepare in your own turn: raise the shield, keep a two-hander home for parry, gain evade, cast "he misses 50% next turn" or "ignore damage". The other man answers with DISPELS (remove N of your laid buffs) | |
| Class state | each class has a state that switches on under a condition and changes card costs and effects | Berserker: at 30% health or less, +10 crit and cheaper cards |
| End | health 0; or turn 40 (more health wins); a stall rule exists (off in this build) | |

The skeleton is Hearthstone's (rising mana, one draw, fixed deck). The depth is not in the deck; it is in the EFFECT layer.

## 2. The synergy machinery: every way one piece changes another
| Lever | The rule (one line) | Numbers | Cap (what stops a loop) | How many feed it | Shown |
|---|---|---|---|---|---|
| Next-attack buffs | a card loads your NEXT swing (damage, double, sure crit, life steal, ignore shield) | +2 to +10 dmg; double; crit 100% | expires on the next swing; same KIND replaces, never stacks ("stack group") | ~25 cards, ~60 items | an icon on your bar with "next attack" |
| This-turn buffs | a card buffs EVERY swing this turn | +1 dmg a Quick Strike (stacks), +N per later action (Crusade) | gone at the turn's end | ~8 cards | icon with a turn counter |
| Order of buffs | a doubler reads what is already on you when it is played | Overpower = +your current damage | must be played last to pay most | 3-4 cards | the shown damage number |
| Re-ready / extra swings | see 0 | | AP; once-a-turn guards | ~10 cards, ~12 items | weapon tile lights again |
| AP bending | gain AP (overcap), make the next card / item cost 0 or 1, steal or burn his AP | +1 / +2 AP; "next costs 1"; his AP -N | AP is spent the same turn; the bot loses 100 points per gained AP it leaves unspent | ~15 cards, many items | AP gems |
| Crit is the hub | a crit fires the crit effect of the WEAPON KIND, plus every on-crit item | dagger: AP back; axe: +dmg; hammer: burns his AP; staff: locks N of his cards next turn; sword: bleed; orb: next card cheaper; gun: one of his cards costs more | crit 10-15% base; random with streak smoothing (below) | 73 on-crit triggers in items (the largest family) | a crit banner with what it did |
| Streak smoothing | every chance (crit, parry, procs) is nudged by how lucky that player has been on that channel | weight 5 on (expected - actual) in log-odds | per player, per channel | all rolls | not shown |
| On-block / on-parry | blocking fully or parrying pays (dmg next attack, heal, stealth chance) | +5 dmg next attack; 30-50% procs | one per hit; chance | 21 block + 8 parry items | item flash |
| Taken-damage triggers | being hit / being crit fills something | "3 crits taken -> heal 30"; "crit taken -> +5 dmg next attack"; perk: a crit taken may give you a card | meters reset on use; 30-50% chances | ~18 items, 1 perk | readiness % |
| Class state | a condition switches a state that changes costs and effects of named cards | Berserker 30% health; Crusader 30% health; Pirate 5 rum; Assassin no action taken; Witch his state on | the condition itself (health, decay) | 4-6 cards a class name the state | state badge, keyword colour on the card |
| Class meter | Pirate: rum +1 for EVERY crit (his or yours), -1 a turn (-2 while drunk), drunk at 5, max set; cards drink or spend it | 5 = drunk: 30% retaliate, cheaper cards | decay; "get sober" card | ~10 cards, items | a swig counter |
| Draws | draw N; each swing draws; reveal / copy / steal his cards | 1-2 cards; copy 2 | hand 7; the deck never refills | ~10 cards | card fly-in |
| Locks on him | his items cost +2 next turn; N of his cards locked next turn; his weapon disabled | 1 turn | one turn | ~8 cards | lock on his card |
| Dispel | remove N of his laid buffs, or all in a state | 1 / 2 / all | a card | ~6 cards | buff icon pops |
| Gear swaps a card | an item replaces one class card with its relic card | 1 relic a class | one item slot | 2 relics a class | card face changes in the deck |

The design in one sentence: cards are one-shot ENABLERS that load a few repeatable, equipment-based ACTIONS, and the crit is the
switchboard where 180 item lines plug in (180 of 635 item texts mention the crit).

## 3. One class end to end: the Berserker (the most combo-driven kit)
Kit: 30 cards (15 kinds); default gear: a 1-AP sword (4 dmg), a 2-AP off-hand axe (4 dmg, crit +2 dmg), a grindstone trinket
(+2 next attack, 5 charges), a +5% crit shard. State "Enraged" at 30% health or less (60 of 200): +10 crit, and four cards get
cheaper or stronger (Battle Plan 0 AP, Crushing Blow 6 -> 4 AP, Frenzy 0 AP, Terrify also discards one of his cards).

The three engines a player builds:
1. ONE BIG SWING - stack different next-attack buffs, play the doubler last, swing once. Crushing Blow (+5-10), Blood Bath (+2-6,
   and hits you too), grindstone (+2), Quick Strike (+1 this turn), then Overpower (double), then Heavy Blow (sure crit) if AP is left.
2. MANY SWINGS - this-turn buffs (Quick Strike +1 each, stacking) times extra swings (Rage up to 5, Chain Strike, Reinforce 30% x3).
   The same +1 is worth +1 on one swing or +6 on six.
3. LOW AND DANGEROUS - drop under 30% on purpose (Blood Bath hurts both; letting him hit you), then cheap Enraged cards and
   +10 crit, and climb back with life steal (Frenzy 100%, Heavy Blow's other side 50%).
The engines pull against each other: next-attack buffs want ONE swing; this-turn buffs want MANY. That tension is their depth.

The payoff turn, with the arithmetic (turn 10 = 10 AP, Enraged, hand: Quick Strike x2, Crushing Blow, Overpower, sword ready):
| Step | AP left | Sword damage on the next swing |
|---|---|---|
| start | 10 | 4 |
| Quick Strike (0 AP, +1 AP, +1 dmg this turn) | 11 | 5 |
| Quick Strike again | 12 | 6 |
| Crushing Blow (Enraged 4 AP, +7 on average) | 8 | 13 |
| Overpower (5 AP, adds the current 13) | 3 | 26 |
| Swing the sword (1 AP), crit chance 10 + 5 + 10 Enraged = 25% (a sword crit adds a bleed) | 2 | 26 lands |
| Swing the off-hand axe (2 AP; the next-attack buffs were spent, the this-turn +2 still counts) | 0 | 4 + 2 = 6 |
32 damage = 16% of 200 in one turn, from 5 cards; played in the other order (Overpower before Crushing Blow) the same cards make
about 25 (19 on the sword + 6 on the axe). A second Overpower while one is loaded does nothing. Without Enraged, Crushing Blow costs 6 and the line no longer fits in 10 AP. So the engine pays on a LATE turn
(9-10 AP) and LOW health - the class is built to be dangerous when losing.

## 4. The bot: what ai.lua scores
How it plays: each turn it tries EVERY order of playable cards and items (depth up to 12 steps, up to 15 s), simulates each, scores
the end state, plays the first step of the best line, then plans again. It never looks past its own turn.
| Term | Points |
|---|---|
| he goes to 0 health in the line | +1000 |
| each point of health swung (his damage + your heal) | +10 |
| damage over time added, a point | +5 |
| his weapon damage lowered, a point | +5 |
| damage or heal wasted (overkill, full health) | -5 a point |
| AP gained but not spent | -100 each |
| a permanent AP gained | +100 |
| damage carried to the NEXT turn on a loaded next-attack buff | +1 a point (one tenth of dealing it) |
| a this-turn damage bonus played and no swing after it | -50 |
| shield raised: defence a point (only if it is up) | +9 |
| his shield broken | +10 per his defence (+50 in his low state) |
| a card drawn | +20 with 2+ AP left, else +5 |
| a card of his locked (from turn 5) | +50 |
| his AP burned | +50 each |
| a card lost to a full hand | -150 |
| dispel (his buff or your debuff) | +50 each, +50 more if first |
| "insurance" cards (ignore lethal damage, revive) | +1000 near death, else -100 |
| low-health rage (ignore damage) | +100 only under 40 health and able to survive his next hit, else -100 |
| Reinforce before the swings it feeds | +10, +30 / +20 more |
| a gun card with no gun swing after it | -1000 |
Plus a precondition per card (do not play "ready the weapon" when it is ready).
What it does NOT score: crits (the simulation adds no crit damage; a sure-crit card is only valued through the axe's shield-break
guess at 75%+), a card kept in the hand, his next turn, the class meter beyond +15 a swig of rum.
So it values a SET-UP only when the pay-off is in the same turn, and anything carried over at one tenth. It has the same blind spot
COOLDOWN1 found in ours ("the bot does not plan a cooldown") - and it gets away with it because its equipment cooldowns are one
turn long and reset, so there is never a resting card to price.
For our house bot (fight4_bots.mjs value() / F4Bot.gd): (1) price a carried state at a fixed fraction of its pay-off (theirs: 1/10;
ours would need a measured fraction, then the grid search for the best fixed plan); (2) a small per-card situational table
("only worth it if...") beats a general rule for odd cards; (3) a SURE crit must be priced as crit damage x the hit chance, or
the bot never builds idea A.

## 5. Against our shortlist (A-H, docs/SYNERGY1_SHORTLIST.md)
| Ours | Their cousin | Their cap | What we would change in ours |
|---|---|---|---|
| A The Opening (marks -> sure crit) | Heavy Blow (3 AP: next swing sure crit) - BOUGHT with a card, not earned; readiness trinkets (3 crits -> one big hit, shown as %); rum (crits fill it, decays) | expires on the next swing; the same buff never stacks; meters reset on use; rum -1 a turn | keep A earned (closer to boxing than a bought crit). Take their two caps: marks decay (A's mkDecay) and "a second cash-in buff replaces, never adds". Show the marks as a meter that fills, the readiness way. The bot must price the sure crit (theirs does not). |
| B Make Him Pay (clean defence -> mark / card back) | 21 on-block + 8 on-parry items ("block it all -> +5 dmg next attack"); the two-hander's parry = keep the weapon home; retaliate 30% when drunk | a chance (30-50%) or once per hit; items, never a free card | their parry rule is a boxing idea we lack: the hand you did NOT throw defends better. B could give its card-back only to a punch you rested, or a slip bonus when the rear hand stayed home. Keep B's 1-a-exchange cap. |
| C The Jab Clock (cooldowns on, a jab cuts a rest) | one-turn equipment cooldowns, re-readied by PAID cards (3-6 AP) or once-a-turn items | AP cost; this turn only; once-a-turn guard; Rage counts 5 | their bend is always paid. C's Force It (pay stamina + hit) matches them; the free jab cut does not. He said a shorter cooldown was not his ask: C stays where SYNERGY1M put it, nothing here pushes it up. |
| D Flow (order inside the combination) | this-turn "each later action" buffs; a doubler that reads what is on; Mutilate (damage = AP spent so far) | one turn | add their order rule: a heavy punch that ends a combination reads what came before it (each landed punch before it +N), so the order of the same three cards changes the number. Cheaper to show than hand-alternation. |
| E The Held Shot (a waiting heavy gets cheaper) | no held-card discount; costs change with STATE (Enraged 6 -> 4, drunk -1, Stealth 8 -> 3); AP rises each turn so big cards wait anyway | the state's condition | E has no cousin. Their version would be "a heavy is cheaper while HE is hurt / you hold the lead", a state not a clock. Worth a probe arm beside E. |
| F Body Tax (body work lowers his stamina top) | his weapon damage -N for N turns; his cards +2 AP next turn (stacking); hammer crit burns his AP; bleeds | 1-3 turns; small numbers | their tax is SHORT (one turn) and on his next spend; ours lasts the round. Probe a short arm: "a landed body hook: his next heavy costs +1 stamina" beside the round-long one. |
| G One Big Shot (once a bout) | relic cards: one per class, swapped in by an item, count 1, costs 0-8 AP; Rage x1 in the deck | count 1; an item slot spent to have it | supports G and John's career unlock: the gym earns the signature shot (a slot, a choice before the bout), not every boxer by default. |
| H The Corner's Card (draw without a pile) | a perk: each crit TAKEN may give you a class card (30-50%); copy / steal his cards; draw 2 | hand 7; the deck never refills; a full-hand draw is lost | H could be fed by punishment taken (a comeback), the perk's way; keep a hand cap. |

Three mechanisms of theirs we have NO idea for, written as boxing (probe plans in our usual order: one-rep trial, the house bot
prices it, round2.sh 4 seeds x 30, the grid search for the best fixed plan, two critics on depth):

**I. WHAT THE CLEAN SHOT DOES** (their crit-by-weapon-kind)
- What it does: a crit does something by punch family, not only more damage. Straight (jab, cross): his next punch's hit -10
  (the head snaps back). Hook: his block is -10 next exchange (the guard is knocked open). Uppercut: he cannot pick Slip next
  exchange (his chin came up). Body: his stamina -1 (bodyDrain, already a switch). One effect of each kind at a time; the same kind
  again replaces, never adds.
- Boxing truth: a clean jab and a clean hook hurt a man in different ways.
- Feeds: his next exchange; that feeds your next lead. Feeds back: a weaker answer -> more of your punches land -> more crits.
  Cap: one exchange; one of each kind; crits stay 5-22% base; cleared at the bell.
- Probe: one-rep trial reads crit effects per round by kind and how often the effect changed his pick. Grid: "only hooks", "only
  straights". Watch the counter-puncher (his counters crit most).
- Shows: a small icon of the kind on HIS figure for one exchange (no text near the fighters - S562).

**II. HURT AND DANGEROUS** (their class states: Enraged, Last Stand, Drunk)
- What it does: under 30% head, your heavy punches cost 1 less stamina and crit +10 - you are most dangerous when hurt; the
  other man sees the state. A body under 30% instead makes his body punches crit more on you (no state for you).
- Boxing truth: a hurt fighter swings for the fences; you are told "be careful, he is dangerous now".
- Feeds: the comeback (Arena's gap 4). Feeds back: big swings -> he takes damage -> he is now hurt and dangerous too. Cap: the state
  ends at the bell if the corner heals over 30%; the crit cap min(60, hit) still holds; a hurt chin still rolls the knockdown.
- Probe: one-rep trial reads how often the trailing man wins after entering the state; bar: early endings stay 25-40%. Grid:
  "always throw heavies when hurt". It overlaps cHurt (his crit on YOU when you are hurt): both together, one arm.
- Shows: a red edge on the hurt man's card row.

**III. ONE BIG SHOT OR VOLUME** (their next-attack vs this-exchange buffs)
- What it does: every set-up is one of two kinds. "Sit down on it" loads only the NEXT punch (A's cash-in is one). "Rhythm" adds a
  smaller bonus to EVERY punch of this combination. The same set-up card can be played either way (their two-choice cards).
- Boxing truth: the single power shot and the fast flurry are different plans, and a fighter chooses.
- Feeds: A (cash-in) and D (combination order). Feeds back: none across exchanges (both expire with the combination). Cap:
  combination max 3 (comboMax); next-punch kind never stacks with itself.
- Probe: one-rep trial reads the share of each choice by style; grid: "always rhythm", "always sit down". A depth check: if one
  choice wins >60% of plays, it is not a choice.

Not a synergy, but worth a line for his "too much luck" (S585): their chances are smoothed per player and per channel - a run of
missed crits makes the next one likelier. If the dice complaint returns, this is a ready answer (a separate probe).

## 6. What this changes in SYNERGY1M
- Section 3's Ironbound line ("nothing for the fight") is replaced: Ironbound is the strongest reference for HOW a synergy layer
  is capped - same-kind buffs replace, every bend is paid, everything expires with the turn or the next attack, and the crit is
  the switchboard. Its weakness is ours too: a bot that does not price set-ups across turns.
- No shortlist verdict changes. A gets two caps and a meter; B gets the "hand at home" idea; D gets the order rule; E, F and H get one
  probe arm each; I-III are new candidates for him, LATER than the first set.

## Feedback loops (study only - no rule changed)
| Mechanism | Feeds | Feeds back? | Cap |
|---|---|---|---|
| Their re-ready (the trial) | more swings -> more crits -> on-crit re-ready | yes | AP of the turn; once-a-turn guards; counts |
| I What the clean shot does | his next exchange | yes, through your next lead | one exchange; one per kind; bell |
| II Hurt and dangerous | the trailing man's heavies | yes, both ways | the 30% line; crit cap 60; corner |
| III One big shot or volume | A, D | no | comboMax 3; no self-stacking |
