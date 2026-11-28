# PAGE ZIVA - Puncher's Chance (limb.html v0.577.5) - S577

Bout: Silk, Out-Fighter (me) v "The Truck" Kowal, Pressure (bot), seed 57. LOST by KO, round 2 exchange 6; judges 9-10
after round 1. End: me 4/14 head, him 10/17, cut 3/6.

(1) RATINGS
BALANCE 5/10 - his best two (Pull Counter Cross 5 dmg/speed 9/3 stamina; Step In + Rear Uppercut 4 dmg at Close)
out-damage everything I own; my one repeatable tool, Range Jab (1 dmg, 1 stamina), got read and countered for 6. Attacking
him is negative EV; the winning line is Guard + Guard and let him gas.
FUN 6/10 - snappy roll rhythm and lines like "wins it on reach", "caught him faking", "the cut opens wider" are good; fun
drains when the best play is two Guards.
DEPTH 7/10 - attack/feint/counter/defend, three ranges, legs/body/hands per action, momentum, cuts, ROCKED. Real depth: I
never got to touch Hard, Commit or momentum.
CLARITY 5/10 - you always see what you hold and what happened, rarely why.

(2) THE ROPES ROW
It changed: mine 2/3 -> 1/3, his 2/3 -> 3/3 by round 2, apparently when his feints pushed me to the cage. I never saw it
move live - no tooltip, no log line - and only found it comparing my first and last screenshot. It changed no decision of
mine. Fix: log it ("pushed 1 toward the ropes: you 1/3") and add a tooltip.

(3) BUGS
- Guard v heavy: the tooltip promises a heavy 4+ "still gets 1 through", but three Step In + Rear Uppercuts took 2 off my
  head through my Guard ("lands 2 to the head (gets through the block)", R1 ex.3, R2 ex.5-6; the last two ended the bout).
  Fix: honour the 1, or say a heavy halves.
- ROCKED has no plan-time warning: the header said "only a Counter or a Defend", yet Lead Left Hook stayed selectable and
  ROLL voided my whole second action ("cannot be thrown ... nothing happens"). Fix: grey illegal cards while ROCKED and say
  how long it lasts.
- Greyed cards give the wrong reason: at Long + Stay, Mid cards were dimmed "- out of reach after your step" although no
  step was planned; picking Step in enabled exactly them. Fix: "needs a Step in this action".
- After ROLL the header and bars show sub-exchange 1 only while the LOG already lists both, so your damage looks
  unregistered until NEXT EXCHANGE.

(4) IMPROVEMENTS (most important first)
1. Carry the last plan into "plan your next 2" (it resets to Guard/Guard) and drop the LEGS/BODY/HANDS tabs: 9 clicks a
   roll is a lot for a card fight.
2. One "why" line under the RESULT naming the deciding rule (heavy-v-block, "feint beats a counter", reach tie-break): the
   log states facts, never rules.
3. Show live modifiers: cut growth, ROCKED duration, Ropes, the guard's real damage-through.
4. Rebalance counters: Pull Counter Cross is the strongest card on either side, every roll - one read per round, or 4
   stamina.
5. Give him a visible pattern (his last two rolls). He reads me with Read Tendencies; I have nothing to read him with.

(5) IDEAS
1. Counter-for-information: a clean counter reveals one of his cards next roll (mirroring his Read Tendencies) - makes
   attacking worth the risk.
2. Make the ropes a win condition: pushing him to the ropes should be visible and rewarded, which also fixes the dead pips.
3. A post-fight card listing the three decisive exchanges in words. A KO loss should teach.

(6) BUILD 6/10 - I'd play it again; the range/feint/counter layer beats most card boxing games, but soften the counters
and make the rules legible before losing is fun.

VERDICT END
