# S591 digest (2026-12-01 to 12-02, Fable 5.2) - the fight page as he steered it, three rules tried, MMA and the game around the fight started

## His words, in order
1. "make the resolution of beats more clear, you had it better on previous version i beleive" -> the strip is beat by beat.
2. "i want tobe able to opponents card, not just read what he did" -> two rows of cards while the exchange plays.
3. "i told you so many times grokbots are out of quota until thursday , how can you put in memory so i do not hve to
   remind you every session ?" -> `roster.json` `out_until`; `start` prints SEATS OUT (Kalli, John, Maria to 2026-12-03).
4. "replaced cards go to cooldown right ?" / "Yes, try it" / "the differnt styles of each boxer can be based simply
   oncooldowns if you design it right" -> COOLDOWN1, OFF.
5. "what does that mean?" (Close -10 hit), "what points it does 2 damage according to the card" -> a chance is written
   "-10% to hit", a roll "rolled N, needed M or less".
6. "why the 3rd punch got through ? your card desgin and informationcan be improved, you need to show which part of the
   body each punch targets same for everything kick,knees,elbows" -> a target figure on every card.
7. "what kind of rule is that ?" (a slip rolled against each punch) / "Yes, try it" / "Yes, switch it on" -> SLIPEND1 ON.
8. "makeit so each fighter isin his own corner" -> the ring picture mirrored (blue left, under his plate).
9. "how can both have the lead ?" -> the lead is said once on the ring.
10. "why i cant select block or slip" -> a click anywhere on the card picks the half that fits.
11. "should the rolls based onspeed ?" -> measured, OUT. "slipping too much should tire more ?" -> two forms, both OUT.
12. "this is not how games explaint things you do not need to spell it outlike that" -> a red cost chip, the why in the tooltip.
13. "should we start with cascadeur subscription and the animations i purchased ?" / "Yes, start it" -> ANIMOANS1.
14. "fight is not that bad , but i want to see it with kicks and wrestle and submisions , you can start both" -> FIGHT4MMA0,
    RUNDESIGN1, the card art.
15. "Cel-shaded"; "Hooks first"; "also uppercut is not looking good"; "should we working onthe hud too ?"; "Yes, do both";
    on four first-batch pictures: "these are terrible".

## On the page (`proto/twohands/fight4.html`, v0.591.1 to v0.591.10, all pushed; `fight4_check` 105)
- THE EXCHANGE, BEAT BY BEAT: `drawEx()` (numbered tiles: whose card, the result big, green good / red bad, damage and
  where, the roll in plain words) and `drawLanes()` (two rows of cards in the hand's place, a column a beat; his `?`
  cards turn over; `holdLanes()` = Continue / Space / Enter; `?fast=1` and `?auto=1` go on alone).
- CARDS: `zoneIcon` (head / body / legs) beside every card's name; answer cards say SLIPPED / BLOCKED / FAILED / NO
  COVER; his one answer is a card once, then "the same Slip"; the judges' line in the tooltip; whole Block / Slip /
  Trade cards take a click (the fitting half lit).
- RING: mirrored so the player's blue man is on the left; trade pictures take their draw order from the take
  (`tools/layers_front.py` -> `img/layers/front.json`); jab against jab still wrong (needs the glove as its own layer).

## Rules (`ops/research/COOLDOWN1_SLIPEND1_S591.md`, every row 4 seeds x both bots)
- ON: `slipEnd 1` (a Slip or Roll that works ends the combination; 56.2 / 44.8 / 49.2 and 54.8 / 45.5 / 50.2, early
  34-37%). ITS COST: the habit "slip / roll by the punch shown" 42 -> 53% (Silk and Ghost 58).
- OFF with numbers: `cd` + `cdStyle` (best `cd:1,cdStyle:2`; the out-fighter 57 on the two-step bot; the bot does not
  plan a cooldown), `cdAns`, `slipSpd` 3 and 1, `slipTire` 1 (the pressure fighter 40-41), `slipDull` 8 and 12.

## Console workers (all three DONE; none collected onto the page)
- ANIMOANS1 `docs/ANIMOANS1_RESULT.md`: the Animo pack bakes onto our boxer in one command; four answer runs (Lay_Back =
  slip, Bend_At_Waist = roll, Rear_Parry = block high, Rear_Elbow_Block at half size = block low); good at Long and Mid,
  three of four fail at Close (the Philly lean). Sheets `ops/previews/s591_animoans1/sheets/`.
- FIGHT4MMA0 `docs/FIGHT4MMA0_RESULT.md`, map `ops/research/FIGHT4MMA_MAP_S591.md`, greybox `proto/twohands/core/
  fight4m_*.mjs`: styles boxer 56.8, kicker 42.0, wrestler 57.0, submission man 44.3; ending early 19%; the ground 18-19%
  of exchanges; DEAD: Check, Catch, Tie Up, Pull Guard. Its build order: kicks, then the clinch, then the ground.
- RUNDESIGN1 `docs/RUNDESIGN1_RESULT.md`, map `ops/research/RUNDESIGN1_MAP.md`, mock-up `ops/previews/s591_rundesign1/
  fight_week.png`: THE ROAD (a run of 7 bouts with a career's face); five questions for him, each with a recommendation.

## Card art (`ops/previews/s591_cardart/`, NOT in git; Ludo, about 548 credits left, plan to ~11 Dec)
- He picked cel-shaded. Text prompts cannot draw a hook or an uppercut ("these are terrible"). What works:
  `repaint.py` - our own contact frame, cropped, `ludo image edit --reference-image jab_cel.png`, mirrored. `cards/` holds
  20 cards x 2 takes; `mock/fight_screen.png` is the fight screen with them and a new HUD. Rejects by eye: stiff-v1,
  over-v2, bhook-v1, rhook-v2 (the men swapped sides), upper-v2 (the blue man has no vest).

## Seats
Arena FIGHT4POS1 was still running when last read (16:40, 1 Dec): not collected. FIGHT4ST1 briefed, not launched.
Kalli / John / Maria out until 3 Dec.
