# FIGHT4CLEAR1 (S593) - the fight page must explain itself (owner's marks while playing v0.591.x)

Runs on `proto/twohands/fight4.html` AFTER ANSWERPICS1 lands (it owns the page now), together with the FX1 wiring
(`proto/twohands/fx.js`, owner: "deckbuilding games have a tone of effects the do not use the text like that").

His words, in order:
1. "can you explain why the exhange cut and i had to select another punch" - the PRESS window (a crit / hurt / broken
   guard on the last punch gives one bonus punch or bank). It looked like the exchange cutting off, and the row said
   "He is hurt" when the cause was the crit (fight4.html line ~339 uses `o.broken ? ... : 'He is hurt.'` - read
   `cur.lastLead === 'crit'` / `cur.broke` / `cur.madeHurt` and name the real cause). FX: `FX.moment(stage,'open')`.
2. "i think this is wrong, the guy who clinch should not have the lead" - rule `clinchLead` (fight4_rules.mjs line 243:
   the lead to the FASTER man after the break). clinchLead 0 = the leader keeps it. Measured in
   `ops/research/s593_clinch/` before switching.
3. "where are the rest of my punches ? how he countered? i still see no speed indicator , why i have the lead again ?"
   - A TRADE (fire back) answer: his punch goes in after the leader's first punch when it is no heavier than the
     leader's NEXT punch (rules line 213: light beats light/medium/heavy, medium beats medium/heavy...). If it lands, the
     rest of the combination is not thrown ("it stops Silk's combination"). The page must show:
     a. SPEED on every card (light = fast 3 pips, medium 2, heavy 1) - he asked before and still sees none;
     b. in the beat strip, the punches that were NOT thrown, as greyed ghost cards marked "stopped";
     c. the trade as ONE beat where both punch, the faster punch drawn first ("his Jab is faster than your Body Jab");
     d. the lead change as an effect with its cause as an icon (crit star -> YOU LEAD), never a small grey line.
4. "remove the word answer" (on the mock-up beat box "ANSWER Block high"): done on mock v3; on the live page the beat strip says "Iron answers: Block high" / "You answer: Clinch" - show the move alone (Block high), no "answer(s)".
