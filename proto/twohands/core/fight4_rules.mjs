// FIGHT4 rules (S587) - THE OPEN EXCHANGE. Owner S586: "the issue is not its a guess the issue is there nothing to react
// to other step back to save helath or stamina"; "i want to see critical damage ,crit chance, etc".
// One man LEADS and shows his attack, the other ANSWERS what he sees, every option has its numbers, the dice roll in view.
// Design: docs/superpowers/specs/2026-12-01-fight4-open-exchange-design.md. Pure, seeded; nothing imported from core3.
// Phases: 'lead' -> setLead(plan) -> 'answer' -> setAnswer(ans) -> [ 'react' -> react(choice) ] -> 'lead' ... until G.over.
import { syBefore, syOdds, syAfter, syFinish, syBell, cdOn, linkPay, ctrPay, forceOk, forceCostOf, cashWhy } from './fight4_synergy.mjs';   /* SYNERGY1B: the synergy switches' code */
export const RING = 9, START_X = [3, 6];   /* three tiles behind each man at the bell */
export const RANGE_N = ['', 'Close', 'Mid', 'Long', 'Out of reach'];
export const CRIT_MUL = [0, 1.5, 1.75, 2], CHIP = [0, 1, 2, 4];   /* by weight: 1 light, 2 medium, 3 heavy */
export const CARDS = {
  jab:    { n: 'Jab', cost: 1, w: 1, reach: [1, 2], dmg: 3, hit: 84, crit: 5, line: 'straight', zone: 'head', hand: 'lead', jab: 1 },
  bjab:   { n: 'Body Jab', cost: 1, w: 1, reach: [1, 2], dmg: 2, hit: 84, crit: 5, line: 'straight', zone: 'body', hand: 'lead' },
  cross:  { n: 'Cross', cost: 2, w: 2, reach: [1, 2], dmg: 5, hit: 74, crit: 10, line: 'straight', zone: 'head', hand: 'rear' },
  hook:   { n: 'Left Hook', cost: 2, w: 2, reach: [1], dmg: 7, hit: 70, crit: 15, line: 'hook', zone: 'head', hand: 'lead' },
  stiff:  { n: 'Stiff Jab', cost: 1, w: 1, reach: [1, 2], dmg: 3, hit: 80, crit: 5, line: 'straight', zone: 'head', hand: 'lead', jab: 1, push: 1 },
  check:  { n: 'Check Hook', cost: 2, w: 2, reach: [1, 2], dmg: 6, hit: 70, crit: 15, line: 'hook', zone: 'head', hand: 'lead' },   /* the out-fighter's hook at Mid: the answer to a man who slips his straight punches (OUTBOX1_SEARCH_S585) */
  over:   { n: 'Overhand', cost: 3, w: 3, reach: [1, 2], dmg: 9, hit: 62, crit: 20, line: 'hook', zone: 'head', hand: 'rear' },
  upper:  { n: 'Uppercut', cost: 3, w: 3, reach: [1], dmg: 9, hit: 66, crit: 20, line: 'up', zone: 'head', hand: 'rear' },
  bhook:  { n: 'Left Body Hook', cost: 2, w: 2, reach: [1], dmg: 5, hit: 72, crit: 15, line: 'hook', zone: 'body', hand: 'lead' },
  rhook:  { n: 'Right Hook', cost: 2, w: 2, reach: [1], dmg: 7, hit: 70, crit: 15, line: 'hook', zone: 'head', hand: 'rear' },
  bcross: { n: 'Body Cross', cost: 2, w: 2, reach: [1, 2], dmg: 4, hit: 74, crit: 10, line: 'straight', zone: 'body', hand: 'rear' },   /* only with TUNE.outBody: the out-fighter's second punch under a high block */
  /* KICKFIGHT1 (S597): the KICKBOXING deck's cards - fight4m's tuned kick numbers (core/fight4m_data.mjs). kb 1 = only a kickboxing-deck man holds it; a boxing bout never deals one. */
  lowk:   { n: 'Low Kick', cost: 1, w: 2, reach: [2], dmg: 5, hit: 78, crit: 10, line: 'kick', zone: 'legs', hand: 'rear', kb: 1 },
  bodyk:  { n: 'Body Kick', cost: 2, w: 2, reach: [2, 3], dmg: 7, hit: 74, crit: 12, line: 'kick', zone: 'body', hand: 'rear', kb: 1 },
  headk:  { n: 'Head Kick', cost: 3, w: 3, reach: [2, 3], dmg: 10, hit: 56, crit: 22, line: 'kick', zone: 'head', hand: 'rear', kb: 1 },
  teep:   { n: 'Teep', cost: 1, w: 1, reach: [2, 3], dmg: 5, hit: 86, crit: 5, line: 'kick', zone: 'body', hand: 'lead', push: 1, kb: 1 },   /* KICKFIGHT2: crit 14 -> 5 (its job is the push, not the crit), dmg 4 -> 5 (round 2: 7.6% of a kicker's plays) */
  knee:   { n: 'Knee', cost: 2, w: 2, reach: [1], dmg: 6, hit: 72, crit: 8, line: 'knee', zone: 'body', hand: 'rear', kb: 1 },   /* KICKFIGHT2: 6 / 74 / 12 -> 6 / 72 / 8, + kneeCrit / kneeDmg only from the hold or on the ropes */
};
export const KICKS = ['lowk', 'bodyk', 'headk', 'teep', 'knee'];
export const DECK_N = { boxing: 'Boxing', kickboxing: 'Kickboxing' };
export const BASICS = ['jab', 'bjab', 'cross', 'hook'];
export const STYLES = { out: ['stiff', 'check'], press: ['over', 'upper', 'bhook'], counter: ['rhook', 'bhook'] };
export const TUNE = {
  rounds: 3, exch: 10, comboMax: 3,
  hp: 80, bp: 35, st0: 10, stCardio: 3, stBack: 1, stRound: 0, stRoundC: 2, slipSpd: 0, tired: 3, tiredHit: 15,
  gmax: 6, regen: 2, breakBack: 3, blockTax: 1, hurt: 0.5,
  block0: 70, blockD: 3, slip0: 30, slipD: 4, back0: 46, backS: 3, clinch: 80, clinchCost: 2, clinchBack: 3, coverPen: 10,
  spdHit: 3, timCrit: 3, chinCrit: 2,
  cJab: 10, cBody: 10, cCounter: 15, cCounterTrait: 5, cHurt: 10, cGassed: 10, cRopes: 10, cTrade: 15, cBroken: 10, cWrong: 10, cPress: 10,
  wrongDmg: 2, pressCost: 1, bank: 1, breathe: 4, bodyDrain: 3,
  pBodyCrit: 30,   /* IRON1 (S596, docs/IRON1_RESULT.md; ON): BODY WORK - the pressure fighter's body punches crit +N (his body crit also takes bodyDrain stamina). Iron was 43.3 / 46.5 on the one-step / two-step bot; with 30: 50.8 / 50.3, ending early 30.8 / 34.3. 0 = before IRON1 */
  bdAll: 0, bdHit: 0, headDrain: 0, bdPress: 1, bdPressHit: 0,   /* BODYDRAIN1 (S596, owner: "shouldnt there be ? or at lkeast as a critical hit effect or something"): bdAll N = a body CRIT by ANY fighter takes N stamina (the pressure fighter bdPress more); bdHit 1 = EVERY landed body punch takes stamina by weight (light 0, medium 1, heavy 2; a crit doubles it; the pressure fighter's crit bdPress more, any of his body punches that lands bdPressHit more); headDrain N = a head crit takes N (the legs go). All 0 = today: only the pressure fighter's body crit, bodyDrain. */
  judge: 2, kdWin: 3, kdChin: 12, kdLight: 0, counterW: 2, counterMinW: 1, tie: 1, clinchLead: 0, jabLead: 1, walkThrough: 1, heavyMiss: 1,
  /* judge 2 since S588 (measured, ops/research/FIGHT4BAL_S588.md): a clean punch scores its WEIGHT - light 1, medium 2, heavy 3, a crit one more; judge 1 = every clean punch 1 (a crit 2), judge 0 = damage.
     S588 switches from Claude's own bout (FIGHT4_PLAY_S587.md), all OFF = the S587 rules:
     blockPay N: stopping a medium / heavy punch with a block costs the blocker N more stamina; landBack N: the man who landed more clean punches in the exchange gets N stamina;
     clinchNoBack 1: the man who clinched gets no stamina from it; clinch2 P: his second clinch of a round holds at P%; slipFirst N: slip / roll against the FIRST punch at -N;
     counterLead 0: a counter no longer takes the lead (a crit still does); walkThrough 2: only when EVERY punch was blocked; leadMore 1: the lead to the man who landed more, level = it changes hands
     (2: the leader keeps it only when more of his punches landed than were stopped); outBody 1: the out-fighter has a Body Cross; hurtWin 1: the hurt window opens on a medium / heavy punch landing on a hurt target;
     wide N: a round won by N clean punches is 10-8; tie 2: level cards go to clean punches over the bout, then damage. */
  blockPay: 0, landBack: 0, clinchNoBack: 2, clinch2: 60, slipFirst: 0, counterLead: 1, leadMore: 2,   /* leadMore 2 ON since LOCK2 (S603) */
  outBody: 1, hurtWin: 0, wide: 0,
  /* the guard as a real cap on blocking (S588: a man who always blocks where the first punch goes beat the pressure fighter 80-95%): breakLead 1: the man who BREAKS a guard keeps the lead;
     breakStay N: a broken guard stays broken for N more exchanges (no block, his crit +10); blockW N: a block is N points worse for each weight above light (a heavy punch drives through);
     shortLead 1: a combination that fell short entirely hands the lead over (step back's own payoff). */
  breakLead: 0, breakStay: 0, blockW: 0, shortLead: 0,
  /* FIGHT4FIX1 (S597, PLAYTEST1: Iron at 1/22 stamina still blocked at 88%; a full block won the lead; a trade that landed harder did not):
     tiredDef N: a tired man (stamina at TUNE.tired or under, as his hit -tiredHit) blocks and slips N points worse - his hands drop;
     blockKeep 1: a combination stopped only by blocks (nothing of his landed) leaves the lead with the leader - a block alone does not win it;
     tradeLead 1: when both men landed in the exchange (a trade), the man whose punches did more damage takes the lead (level: the leader keeps it). */
  tiredDef: 5, blockKeep: 0, tradeLead: 0,   /* tiredDef 5 ON (FIGHT4FIX1, docs/FIGHT4FIX1_RESULT.md: 4 seeds x 30, both bots - styles 48.8 / 48.0 / 53.3 and 49.5 / 48.3 / 52.5, pairings 44-55, early 30.8 / 34.8, thinking premium 59.8 v 61.3; 10 put early at 38 on the two-step bot). blockKeep and tradeLead OFF: Iron fell to 44 / 42 on the one-step bot. */
  /* FIGHT4THINK2 (S589, Arena) switches, all OFF by default - each makes something carry over to the exchanges after the one being planned */
  stCap: 0,   // stCap N: body damage lowers his stamina CEILING for the rest of the bout (never under half the tank).
  fresh: 0,   // fresh N: a man above two thirds of his stamina punches sharper (+N to his crit).
  leadCrit: 0, // leadCrit N: holding the lead a second exchange in a row adds N to his crit.
  /* PERSONA1 (S590, from Dola's answer ops/research/PERSONA1_DOLA.md; OFF): SEEING RED - a pressure fighter whose head is hurt gets wild: his punches do redDmg % more damage and hit redHit points less often. Only while he is hurt (the hurt state is the cap). */
  redDmg: 15, redHit: 10,   /* ON since S590 (full round with guardP 2: every bar that was in stays in) */
  /* FIGHT4CORNER (S590; OFF): corner 1 = between rounds each man's corner does ONE thing, on top of the rest: 'legs' (cornerSt more stamina), 'body' (his body gets cornerBody back; the guard pick of the first build was dead at any size - the guard bar is not what a man runs out of),
     'cut' (his head gets cornerHead back). A driver may ask a side (G.askCorner[k] = 1 -> phase 'corner' until setCorner) or fix a side's pick (G.cornerOf[k] = (G, k) => pick); otherwise cornerAuto picks. No dice are used. */
  startD: 2,   /* START1 (S595, owner: 'i think fighters should start at middle position not long'): the distance at the bell of every round - 2 = Mid (the default since S596: 4 seeds on both bots + the habits held every bar, ops/research/start1_s596/), 3 = Long (the first build): ?tune=startD:3 */
  corner: 1, cornerSt: 4, cornerBody: 5, cornerHead: 5, cornerBreath: 1, cornerSmart: 10, cornerLow: 50, cornerBreathN: 5,   /* CORNER3 (S595, ON; ops/research/CORNER3_S595.md): the breath runs through exchange cornerBreathN of the round (0 = all of it); the house corner weighs the three picks (cornerSmart = tenths of the breath it prices in; 0 = the old rule of thumb) and takes legs under cornerLow % of his tank */   /* CORNER2 (S594, OFF): the body pick (rub the ribs, get the breathing back) also gives +cornerBreath stamina every exchange of the next round */
    /* corner 1 ON since S590 (full round with guardP 2 and seeing red: styles 54.8 / 47.2 / 48.0 and 50.5 / 47.2 / 52.2, fixed lines under 5%, ending early 27.8% and 30.5%) */
  slipEnd: 1,   /* SLIPEND1 (S591, owner: 'what kind of rule is that ?' on a Slip that worked twice and failed on the third punch; 'Yes, try it'; ON since v0.591.10, owner: 'Yes, switch it on' - slipA in ops/research/COOLDOWN1_SLIPEND1_S591.md: 56.2 / 44.8 / 49.2 and 54.8 / 45.5 / 50.2, early 34.2 / 37.2). 1 = a Slip or a Roll that works ENDS the combination: the punches after it are not thrown, he may counter if a punch of his reaches (as today), and the lead goes to him either way. */
  slipDull: 0,   /* SLIPDULL1 (S591; OFF): the same count as slipTire, paid in SHARPNESS instead of stamina - his Slip and Roll lose N points of chance for every exchange in a row he answered with one (2N at most). Tried because slipTire:1 put the pressure fighter (the least stamina) at 40-41%. */
  slipTire: 0,   /* SLIPTIRE1 (S591, owner: 'slipping too much should tire more ?'; OFF). N = a Slip or Roll costs N more stamina for every exchange in a row he has answered with one (1, 1+N, 1+2N: 2 more at most); an exchange he answers another way, or the end of the round, clears it. */
  cd: 0, cdL: 0, cdM: 1, cdH: 2, cdStyle: 0, cdAns: 0,   /* COOLDOWN1 (S591, owner: 'replaced cards go to cooldown right ?', 'Yes, try it', 'the differnt styles of each boxer can be based simply oncooldowns if you design it right'; OFF). cd 1 = a punch that was thrown sits out the next cdL / cdM / cdH exchanges (light / medium / heavy). cdStyle 1 = each style has its own clock (CD_STYLE): the out-fighter's straight punches and the pressure fighter's hooks, uppercut and body punches come back one exchange sooner, the counter-puncher's counter costs him no cooldown. cdAns N = the same answer (Block high, Slip ...) cannot be picked for the next N exchanges. All cooldowns end with the round. */
  backCounter: 0, backCrit: 1,   /* FIGHT4ANS2 (S590; OFF): backCounter N = a punch that falls short after his Step back opens the counter window for him, with punches of weight N at most (1 = a light punch only, 2 = up to a cross or hook); backCrit 0 = that counter gets no counter crit (it only takes the lead). Step back's own payoff against a leader who chases */
  /* MOVEMENT IS A CARD (S589, owner: 'you have restricted movmeent, i need to be able to use a movement as a card'): moves 0 = one step before the punches (S587);
     moves N = up to N movement cards a lead, ANYWHERE among the punches (step in between two punches, step back out after the last), seqMax cards in all. Each costs 1 stamina.
     A plan then carries mv: one list of moves before each punch and one after the last. The other man sees the feet - a step is never hidden. */
  /* THE RANGE CHANGES THE NUMBERS (S589, owner: 'why the % donot change dependingon theposition'): sweet N = a straight punch thrown at FULL REACH (the farthest range it reaches for him) has crit +N;
     smother N = a straight punch thrown at Close has hit -N (hooks and uppercuts are the Close punches). 0 = the range changes nothing but what reaches (S587). */
  sweet: 10, smother: 10,   /* ON since S589: 4 seeds, both bots - styles 52.2 / 51.0 / 47.2 and 51.8 / 47.0 / 51.5, pairings 48-55, ending early 33% and 35% */
  /* A DEFENCE CARD FOR THE LEADER (S589, owner: 'why i do not have any defense cards ?'): leadGuard 1 = the man who leads may play GUARD - one of his cards, 1 stamina.
     For that exchange the other man's Trade / fire-back punch has to get through his guard (his block % - coverPen, head or body; it wears his guard). It does not stop the counter after a punch of his was slipped.
     The other man sees it. 0 = the leader has no defence (S587). */
  leadGuard: 1, guardW: 0, guardCost: 1, guardHit: 0, guardP: 0, guardLead: 0, guardFade: 10,   /* GUARD2 ON (S596, docs/GUARD2_RESULT.md): no punch limit; the Guard fades 10 a punch after the first (guardP 2 -> 0) */   /* guardP 2 ON since S590 (measured, ops/research/FIGHT4_S590.md): the Guard goes with two punches at most - Silk v Iron 62.5 -> 55.0 / 55.5, styles 52.0 / 48.0 / 50.2 and 54.2 / 45.8 / 50.2 with seeing red. S590 tune switches: guardCost N = the Guard card costs N stamina; guardHit N = with his guard up the leader's own punches are N points less likely to hit (one hand stays home); guardP N = the Guard goes with N punches at most (0 = any). GUARD2 (S596): guardLead 1 = with the Guard up only LEAD-hand punches (card field hand), any number; guardFade N = the Guard stops N points less for each punch of the combination after the first */     /* leadGuard ON since S589 ON THE OWNER'S WORD, with one pairing OUT on the one-step bot: styles 55.5 / 46.0 / 49.2 (Silk v Iron 62.5, bar 60) and 52.8 / 48.0 / 49.5; guardW 10 did not move it (61.2). Tune first in S590. */   /* guardW N: the leader's guard is N points worse for each weight above light (a medium trade -N, a heavy one -2N: a big punch crashes through hands that are busy punching) */
  /* FEINT1 (S593, owner: 'where is the feint card ?'; OFF): feint 1 = a plan may open with a FEINT - its first card is SHOWN as that punch but not thrown (costs feintCost, not the punch's cost; at least one real punch follows).
     A Slip or Roll BITES: feintOpen 1 = the next punches meet no defence; feintOpen 2 = his slip / roll at -feintPen against them. A Block holds, a Trade or Clinch goes on as usual. feintCap N = N feints a round for each man (0 = any). */
  feint: 1, feintCost: 1, feintOpen: 2, feintPen: 15, feintCap: 1,
  /* FEINT2 (S594, FEINTCRIT1-A; OFF): feintPunish 1 = a feint met by a Block opens the defender's counter window (light punches); feintHalf 1 = a feint costs half the shown punch, rounded up;
     feintAgain 1 = the feinted card may be thrown later in the combination; feintSee 1 = a bitten / held answer is remembered under 'feint', not the shown punch; feintRefund 1 = a hold at Close that
     swallows the feint gives its stamina and the once-a-round back; holdAfterWarn P = after his warning his next hold holds at P%. */
  feintPunish: 1, feintHalf: 0, feintAgain: 0, feintSee: 1, feintRefund: 1, holdAfterWarn: 60,
  /* FEINTANY1 (S596, owner: 'i think you should be able to select fake any punch'; OFF): feintAny 1 = the feint may be ANY card of the combination but the last - plan.fi = the index of the faked card
     (0 .. length-2; plan.feint stays the flag). The cards before it are thrown as usual; the faked one is shown and not thrown; the punches after it get the bite (feintOpen / feintPen) and a Block of it opens his counter (feintPunish). */
  feintAny: 1, feintLatePen: 0, feintFree: 1,   /* FEINTANY2 (S596; ON since FEINTANY2 - docs/FEINTANY2_RESULT.md: slot 1 48% / 63% of fakes, styles and lines as today, feinter 47): feintFree 1 = the faked card does not count against comboMax (nor seqMax): jab, FAKE cross, hook, uppercut is legal - 3 real punches + the fake; one fake a combination as before */
    /* feintLatePen P (probe, OFF = 0): a fake after the first card bites at -P instead of -feintPen (he is committed deeper into the combination) */   /* S594 ON: punish, see, refund, holdAfterWarn (styles 50/45/55, 50/47/53; feinter 52); half price and feint-again stay OFF */
  /* CLINCH2 (S593, owner: 'the guy who clinch should not have the lead', then 'THEN YOU HAVE NOT DESIGN THE MECHANISM CORRECTLY'; OFF): with clinchLead 0 the clinch is a SURVIVAL move -
     clinchNoBack 2 = only the man who clinched gets his breath back; holdWarn N = the referee warns at his (N-1)th hold of a round and takes a POINT off his card at the Nth and every one after. */
  holdWarn: 3, clinchHead: 4,   /* clinchHead N: holding clears his head - the man who clinched gets N head back (never over his max) */
  /* CARDS2 (Claude, S597) - WHAT WINS A CLOSE ROUND. Owner: "whoever control middle and pushes more should be rewarded".
     Today the card is clean punches only: a knockdown makes 10-8 (wide OFF), ring position adds crit but nothing to the card,
     and a hold costs a point only at the 3rd. So a man who circles out, ties up and lands 3 points beats a man who walks him
     down and lands 0. These switches add the other three judging criteria UNDER clean punching - they never outrank it.
     All OFF (genTie 0, wideRatio 0) = today's card, exactly. */
  genTie: 1,      /* ON since CARDS2 (S597, our harness: 4 seeds x 30, both bots - styles 50.5 / 47.0 / 52.8 and 48.5 / 49.3 / 52.5, worst pairing 59.7, early 27 / 33, every bar held; docs/CARDS2_RESULT.md). */ /* genTie 1 = a round LEVEL on clean punches (or inside genClose) is decided by ring generalship, then effective aggression, then the man who held less. 0 = level is 10-10 and any margin at all wins the round (today). */
  genClose: 1,    /* genClose N = a clean-punch margin of N or less counts as level and goes to the tiebreakers. 0 = only a dead-level round does. 1 = a one-point round (one light punch) cannot take a round on its own. */
  genRopes: 1,    /* genRopes N = N points of generalship for each exchange that ENDS with the other man on the ropes. */
  genPush: 1,     /* genPush N = N points of generalship for each exchange the leader ends NEARER than he started it (he closed the distance). */
  aggrLead: 1,    /* aggrLead N = N of effective aggression for each clean punch he lands while LEADING the exchange (aggression is landing while coming forward, not throwing). */
  aggrRopes: 1,   /* aggrRopes N = N more for each clean punch he lands with the other man on the ropes. */
  aggrHold: 2,    /* aggrHold N = each hold of his takes N off his OWN effective aggression - holding is the opposite of aggression, and it bites before the referee's point does. */
  wideRatio: 0,   /* inert while wide is 0. The chat measured wide 14 + wideRatio 40 and did not ship it (ghost v silk 65%, bar 60). */ /* wideRatio P (only with wide N) = 10-8 by margin also needs the loser under P% of the winner's points, so a 24-20 round is not called a shut-out. 0 = margin alone (today's wide). */
  /* KICKFIGHT1 (S597): THE KICKBOXING DECK (newGame's deck). Only read in a kickboxing bout (G.kb). fight4m's tuned numbers (MMA revision 4, KICKFIX4: a checked low kick hurts the kicker):
     kbKick / bxKick = the kicking skill of a kickboxer / a boxer in a kickboxing bout (his check), legs bar 20 + 2 x legs (5) + lp; hurt legs (half, or legCount low kicks) = own kicks -legHit, steps -legStep (floor stepFloor), one movement card a lead (legSlowLead);
     a kick ends the combination (a Low Kick or Teep may open one with kicking kickOpen+), one kick a combination; Block low CHECKS a low kick at check0 + checkD x kicking and the kicker loses checkBack legs;
     Step in (inAns) under a kick: a kick inside its range is JAMMED (no damage, his counter); a Teep pushes from Mid only and keeps no lead; Body Kick +bodyKickHigh against Block high; Roll stops a Head Kick (+rollKick);
     kickHide 1 = the defender sees only KICK; cornerLegs = the corner's legs pick also gives the legs bar back. */
  kbKick: 6, bxKick: 3, kickSk: 4, lp: 6, legHit: 10, legStep: 15, stepFloor: 30, legSlowLead: 1, legCount: 2, checkBack: 3, checkCounts: 1, check0: 48, checkD: 5,
  kickOpen: 0, inAns: 1, jamCounter: 1, noKickSlipCounter: 1, noKickAfterKick: 1, teepNoLead: 1, bodyKickHigh: 0, rollKick: 10, kickHide: 1, cornerLegs: 5,
  /* KICKFIGHT2 (S597, critics A + B of KICKFIGHT1): kickHeight 1 = the defender sees the kick's HEIGHT from the hip turn - LOW (Low Kick) or HIGH (Body Kick, Head Kick, Teep); Block low checks LOW,
     Block high blocks every HIGH kick (bodyKickHigh 10 -> 0: the high guard now covers the body kick), a Roll ducks the Head Kick; a feint may show a kick of the wrong height (the faked card does not count as his kick).
     kneeKick 1 = the Knee is of the kick family (ends the combination, one a combination, never opens one); kneeCrit / kneeDmg = its plum: only when he is on the ropes or caught trying to clinch.
     inPrice 1 = a Step in that fails under a kick takes it as "he moved into it" (+cWrong crit, +wrongDmg); jamCounterW N = a jammed kick's counter is weight N at most.
     teepLead 1 = a Teep keeps the lead only when it PUSHED him (to Long); legPunchHit / legPunchDmg = hurt legs also cost his heavy (weight 3) punches. */
  kickHeight: 1, kneeKick: 1, kneeCrit: 10, kneeDmg: 2, inPrice: 1, jamCounterW: 1, teepLead: 1, legPunchHit: 5, legPunchDmg: 1, kickBlock: 10, kickIn: 1,   /* kickIn 1: a Step in under a KICK is a kicking skill too - his step % moved by checkD a point of kicking from kbKick (a boxer 15 worse). */   /* kickBlock N: Block high against a HIGH kick is N worse, moved by his kicking like the check (checkD a point from kbKick): a boxer 63%, a kickboxer 78% */
  /* LOCK1A (S600, probe; all 0 = today): clinchRise N = each hold after his first held one of a round costs N more stamina; clinchUp N = against a lead whose FIRST card is an Uppercut or a Left Body Hook the clinch holds at N less;
     gasOne N = a leader under 3 stamina who leads one light punch: a trade into it costs the trader N more; critCap N = the situational crit bonuses (every + over the punch's own crit, Timing and his Chin) add at most N; critCapBW 1 = body work stays outside the cap. */
  clinchRise: 0, clinchUp: 25, gasOne: 0, critCap: 0, critCapBW: 0,
  /* LOCK2 (S603, cup598 round 2: "the lead is too sticky"; docs/LOCK2_RESULT.md): critKeep 0 = a crit of the LEADER no longer keeps the lead by itself (his knockdown still does,
     the other man's crit still takes it) - the rules below decide; heavyStop 1 = the lead passes when the heaviest punch of his combination was stopped
     (blocked, slipped, rolled, checked, jammed or short), whatever a lighter one did; leadCap N = a man who has led N exchanges in a row hands it over
     unless he scored a knockdown or a crit (leadCapK 1: only a knockdown). */
  critKeep: 0, heavyStop: 1, leadCap: 3, leadCapK: 1,   /* LOCK2 ON (with leadMore 2): lead changes a round 5.59 -> 7.45, styles 47.5 / 52.5 / 50.0 (one-step), 48.6 / 50.9 / 50.5 (two-step) */   /* LOCK1AP (S600): clinchUp 25 ON; clinchRise, gasOne, critCap stay 0 (LOCK1A measured them: not needed / no gain) */
  /* SYNERGY1B (S601, docs/SYNERGY1B_RESULT.md; the code is core/fight4_synergy.mjs). The three switches, ALL 0 = today's rules byte for byte: syMarks = A THE OPENING (marks from set-up punches, cashed in for a sure crit; cJab / cBody / cHurt / cGassed / cRopes / cBroken pay 0), syPay = B MAKE HIM PAY (a clean slip / roll / step back gives the DEFENDER a mark; cCounter pays 0), syClock = C THE JAB CLOCK (cooldowns on as cd 1; a landed light punch cuts one resting card). */
  syMarks: 0, syPay: 0, syClock: 0,
  mk: 1, mkCap: 3, mkCash: 15, mkSure: 1, mkDecay: 1, mkClean: 1, mkAuto: 1,   /* A: mk = marks a source gives (a landed Jab / Stiff Jab, a landed body punch, and each of: he is hurt where it lands, out of stamina, on the ropes, guard-broken); mkCap = the most marks one man has on the other; mkCash = crit a mark for the cash-in (a medium / heavy of his combination); mkSure 1 = mkCap marks make the cash-in a SURE crit (crit = hit, over the 60 cap), one a round; mkDecay = marks lost in an exchange he lands nothing and earns no mark; mkClean = marks the other man's clean punch takes off; mkAuto = with no cash-in named in the plan, the first medium / heavy thrown with this many marks cashes in (0 = only a named cash-in) */
  mkDef: 1, mkDefCap: 1, defBack: 1,   /* B: mkDef = marks a clean defence gives the defender (a slip / roll that makes the leader's punch miss, a step back that makes a Close punch fall short); mkDefCap = marks from defence an exchange; defBack = with cooldowns on, the cards of his that come off rest when he slips a straight (his medium / heavy straight) or rolls a hook (his hooks / uppercut), never two exchanges running */
  jabClock: 1, force: 1, forceCost: 1, forceHit: 10,   /* C: jabClock = exchanges a landed light punch takes off ONE resting card (the most rest left), once an exchange, never below 0; force 1 = a resting card may be led anyway, for forceCost stamina and -forceHit hit for each exchange it still had to rest */
  syMkVal: 2, syCdVal: 0.5,   /* the HOUSE BOT's price (fight4_bots.mjs value(), only with the switches on): syMkVal = the worth of one mark; syCdVal = the cost of a card sitting out, x its expected damage for each exchange of rest (syClock) */
  moves: 2, seqMax: 4,   /* ON since S589: 4 seeds, both bots - styles 50.5 / 46.8 / 53.2 and 49.0 / 48.0 / 53.2, every pairing 44-56 (ops/research/FIGHT4HOLE_S589.md) */
};
export const POOL = {
  silk:  { n: 'Silk', style: 'out', a: { power: 5, speed: 7, timing: 7, defence: 6, chin: 6, body: 5, cardio: 7, reach: 1 } },
  iron:  { n: 'Iron', style: 'press', a: { power: 8, speed: 5, timing: 5, defence: 6, chin: 7, body: 7, cardio: 4 } },
  ghost: { n: 'Ghost', style: 'counter', a: { power: 5, speed: 7, timing: 7, defence: 8, chin: 6, body: 5, cardio: 6 } },
};
export function rngOf(seed) { let s = Math.imul((seed >>> 0) ^ 0x9e3779b9, 2654435761) >>> 0 || 1; s ^= s >>> 15; s = Math.imul(s, 0x85ebca6b) >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export const dist = (G) => G.x[1] - G.x[0];
export const onRopes = (G, k) => (k === 0 ? G.x[0] === 0 : G.x[1] === RING - 1);
export const hurtHead = (f) => f.head <= f.headMax * TUNE.hurt;
export const hurtBody = (f) => f.body <= f.bodyMax * TUNE.hurt;
export const tiredDefOf = (f) => (TUNE.tiredDef && f.st <= TUNE.tired ? TUNE.tiredDef : 0);   /* FIGHT4FIX1: a tired man's hands drop */
export const hurtLegs = (f) => !!f.legsMax && (f.legs <= f.legsMax * TUNE.hurt || (!!TUNE.legCount && (f.lowN || 0) >= TUNE.legCount));   /* KICKFIGHT1: only a kickboxing bout has a legs bar */
const hurtZ = (f, z) => (z === 'head' ? hurtHead(f) : z === 'legs' ? hurtLegs(f) : hurtBody(f));
export const checkP = (f) => clamp(TUNE.check0 + TUNE.checkD * f.ks, 5, 95);
export const kickOpens = (f, id) => !!TUNE.kickOpen && (id === 'lowk' || id === 'teep') && f.ks >= TUNE.kickOpen;
const isKick = (id) => CARDS[id].line === 'kick';
const isKickF = (id) => CARDS[id].line === 'kick' || (!!TUNE.kneeKick && CARDS[id].line === 'knee');   /* KICKFIGHT2: the kick family - what ends a combination */
export const kickHigh = (id) => CARDS[id].zone !== 'legs';   /* KICKFIGHT2: the height the hip turn shows - LOW = the Low Kick, HIGH = the rest */
export const kickCovered = (id, a) => (CARDS[id].zone === 'legs' ? a.zone === 'body' : a.zone === 'head');   /* KICKFIGHT2 kickHeight: Block low checks LOW, Block high blocks HIGH */
export const kneePlum = (G, k, a) => !!(TUNE.kneeCrit || TUNE.kneeDmg) && (onRopes(G, 1 - k) || (!!a && a.failed === 'clinch'));   /* KICKFIGHT2: the knee from the hold or on the ropes */
export const blockP = (f) => clamp(TUNE.block0 + TUNE.blockD * f.a.defence - tiredDefOf(f), 5, 95);
export const slipP = (f) => clamp(TUNE.slip0 + TUNE.slipD * f.a.defence - (TUNE.slipDull ? TUNE.slipDull * Math.min(2, f.slipRun || 0) : 0) - tiredDefOf(f), 5, 95);
export const inP = (G, f) => (TUNE.kickIn && G.kb && G.cur && isKick(G.cur.combo[0]) ? clamp(backP(f) + TUNE.checkD * ((f.ks ?? TUNE.kbKick) - TUNE.kbKick), 5, 95) : backP(f));   /* KICKFIGHT2: the Step in answer's % */
export const backP = (f) => (f.legsMax ? clamp(TUNE.back0 + TUNE.backS * f.a.speed - (hurtLegs(f) ? TUNE.legStep : 0), TUNE.stepFloor, 95) : clamp(TUNE.back0 + TUNE.backS * f.a.speed, 5, 95));
export const reaches = (f, c, d) => c.reach.includes(d) || (!!f.a.reach && c.line === 'straight' && d === Math.max(...c.reach) + 1);
export const fullReach = (f, c) => Math.max(...c.reach) + (f.a.reach && c.line === 'straight' ? 1 : 0);   /* the farthest range his punch reaches */
export const dmgOf = (f, c) => c.dmg + Math.max(0, Math.floor(((f.a.power - 4) * c.w) / 4));
export const say = (G, t, meta) => { if (G.sim) return; const e = { r: G.round, x: G.ex + 1, t, d: dist(G), s: G.f.map((f) => (f.legsMax ? [f.head, f.body, f.st, f.gm, f.legs] : [f.head, f.body, f.st, f.gm])), v: { lead: G.lead, score: [...G.score], rd: [...G.roundDealt], kds: [...G.kds] }, ...meta }; if (G.newEx) { e.start = 1; G.newEx = 0; } G.log.push(e); };   /* meta: p (a punch: k, id, res, dmg), step, clinch, lead + why, kd, end, round, note - the page plays the bout from these lines */
export const stat = (G, key, n = 1) => { if (!G.sim) G.stats[key] = (G.stats[key] || 0) + n; };
function roll(G) { G.rolls++; if (G.flipAt === G.rolls) { if (G.flipSeed) G.r = rngOf(G.flipSeed); return G.flipTo; } return Math.floor(G.r() * 100) + 1; }   /* the one-roll test: this roll is forced, and everything after it is dealt afresh */

function mkF(id, deck, kb) { const P = typeof id === 'string' ? POOL[id] : id, a = P.a; id = typeof id === 'string' ? id : P.id || 'you';
  const hm = 30 + 2 * a.chin + TUNE.hp, bm = 20 + 2 * a.body + TUNE.bp, sm = TUNE.st0 + TUNE.stCardio * a.cardio;
  return { id, n: P.n, style: P.style, a, head: hm, headMax: hm, body: bm, bodyMax: bm, st: sm, stMax: sm, stMax0: sm, gm: TUNE.gmax, broken: 0, covered: 0, list: [...BASICS, ...(P.cards || STYLES[P.style]), ...(TUNE.outBody && P.style === 'out' && !P.cards ? ['bcross'] : []), ...(deck === 'kickboxing' ? KICKS : [])], dealt: 0, clR: 0, leadStreak: 0,
    ...(kb ? (() => { const lm = 20 + 2 * (a.legs ?? 5) + TUNE.lp; return { deck: deck || 'boxing', ks: a.kick ?? (deck === 'kickboxing' ? TUNE.kbKick : TUNE.bxKick), legs: lm, legsMax: lm, lowN: 0 }; })() : {}) }; }
export const clinchUpHit = (G) => !!(TUNE.clinchUp && G && G.cur && G.cur.combo && ['upper', 'bhook'].includes(G.cur.combo[0]));   /* LOCK1A: he steps in to hold and walks onto the inside punch */
export const clinchP = (f, G) => Math.max(5, (TUNE.holdAfterWarn && TUNE.holdWarn && f.clR >= TUNE.holdWarn - 1 ? TUNE.holdAfterWarn : TUNE.clinch2 && f.clR >= 1 ? TUNE.clinch2 : TUNE.clinch) - (clinchUpHit(G) ? TUNE.clinchUp : 0));
export const clinchCostOf = (f) => TUNE.clinchCost + (TUNE.clinchRise ? TUNE.clinchRise * (f.clR || 0) : 0);   /* LOCK1A clinchRise */
export const gasExtra = (G) => { const cur = G.cur; return TUNE.gasOne && cur && G.f[cur.k].st < 3 && cur.combo.length === 1 && CARDS[cur.combo[0]].w === 1 ? TUNE.gasOne : 0; };   /* LOCK1A gasOne */
export const fiOf = (plan) => (plan.feint ? plan.fi || 0 : -1);   /* FEINTANY1: the faked card's index, -1 = no feint */
export const feintPrice = (id) => (TUNE.feintHalf ? Math.ceil(CARDS[id].cost / 2) : TUNE.feintCost);   /* clR = his clinches that held this round */
const newHab = () => ({ ans: {}, n: 0, follow: {}, count: {}, see: {} });
export const seenKey = (id) => (TUNE.kickHide && CARDS[id].line === 'kick' ? (TUNE.kickHeight ? (kickHigh(id) ? 'kick:high' : 'kick:low') : 'kick:kick') : CARDS[id].zone + ':' + CARDS[id].line);   /* KICKFIGHT1 kickHide: a kick shows only KICK */
/* KICKFIGHT1: deck = 'boxing' (default, today) or 'kickboxing', or one for each man ['boxing', 'kickboxing']. Any kickboxing deck makes it a kickboxing bout (G.kb): legs bars for both. */
const deckOf = (deck, i) => (Array.isArray(deck) ? deck[i] : deck) || 'boxing';   /* what the first punch shows him: head or body, straight / hook / up - his answers are remembered for each (S588) */
export function newGame(a, b, seed = 1, deck) { const kb = deckOf(deck, 0) === 'kickboxing' || deckOf(deck, 1) === 'kickboxing', r = rngOf(seed), f = [mkF(a, deckOf(deck, 0), kb), mkF(b, deckOf(deck, 1), kb)], s = (i) => f[i].a.speed * 100 + f[i].a.timing;
  return { r, f, x: startX(), round: 1, ex: 0, score: [0, 0], kds: [0, 0], kdR: [0, 0], roundDealt: [0, 0], pts: [0, 0], rl: [[], []], rlPrev: [[], []], log: [], stats: {}, hab: [newHab(), newHab()],
    over: false, winner: -1, how: '', rolls: 0, newEx: 1, phase: 'lead', lead: s(0) === s(1) ? (r() < 0.5 ? 0 : 1) : s(0) > s(1) ? 0 : 1, cur: null, win: null, ...(kb ? { kb: 1 } : {}) }; }

// THE NUMBERS ON A CARD: attacker k throws id. ctx: def (the answer it meets), counter, press, prevJab, bodyHit (this combination so far).
export function odds(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], T = TUNE, a = ctx.def, hp = [], cp = [], d = ctx.d ?? dist(G), lp = linkPay();   /* lp: SYNERGY1B syMarks - the flat links pay 0 */   /* ctx.d: the range it will be thrown from (a card still in the hand, after the steps before it) */
  const add = (list, label, v) => { if (v) list.push([label, v]); };
  add(hp, c.n, c.hit); add(hp, 'Speed', T.spdHit * (f.a.speed - o.a.speed)); add(hp, 'tired', f.st <= T.tired ? -T.tiredHit : 0); add(hp, 'smothered at Close', c.line === 'straight' && d === 1 ? -T.smother : 0); add(hp, 'his guard is up', T.guardHit && G.cur && G.cur.guard && k === G.cur.k ? -T.guardHit : 0);
  if (c.line === 'kick') { add(hp, 'Kicking', T.kickSk * (f.ks - 5)); add(hp, 'his legs are hurt', hurtLegs(f) ? -T.legHit : 0); if (id === 'bodyk' && a && a.t === 'block' && a.zone === 'head') add(hp, 'his hands are high', T.bodyKickHigh); }
  const legW = !!f.legsMax && c.w === 3 && c.line !== 'kick' && hurtLegs(f); add(hp, 'his legs are gone', legW ? -T.legPunchHit : 0);   /* KICKFIGHT2: hurt legs, no base for a heavy punch */   /* KICKFIGHT1 */ const red = (T.redDmg || T.redHit) && f.style === 'press' && hurtHead(f); add(hp, 'seeing red', red ? -T.redHit : 0);
  add(cp, c.n, c.crit); add(cp, 'Timing', T.timCrit * (f.a.timing - 5)); add(cp, 'his Chin', -T.chinCrit * (o.a.chin - 5));
  add(cp, 'at full reach', c.line === 'straight' && d === fullReach(f, c) ? T.sweet : 0); add(cp, 'behind the jab', ctx.prevJab ? T.cJab * lp : 0); add(cp, 'after the body punch', ctx.bodyHit && c.zone === 'head' ? T.cBody * lp : 0);
  add(cp, 'counter', ctx.counter ? T.cCounter * ctrPay() + (f.style === 'counter' ? T.cCounterTrait : 0) : 0);
  add(cp, 'he is hurt', (c.zone === 'head' ? hurtHead(o) && !o.covered : c.zone === 'legs' ? hurtLegs(o) : hurtBody(o)) ? T.cHurt * lp : 0);
  add(cp, 'he has no stamina', o.st <= 0 ? T.cGassed * lp : 0); add(cp, 'the ropes', onRopes(G, 1 - k) ? T.cRopes * lp : 0);
  add(cp, 'fresh', T.fresh && f.st > (2 / 3) * f.stMax ? T.fresh : 0);   /* fresh (S589): a man above two thirds of his stamina punches sharper */
  add(cp, 'the lead holds', T.leadCrit && f.leadStreak ? T.leadCrit * f.leadStreak : 0);   /* leadCrit (S589): holding the lead a second exchange in a row adds crit */
  add(cp, 'he is punching', a && a.t === 'trade' ? T.cTrade : 0); add(cp, 'guard broken', o.broken ? T.cBroken * lp : 0);
  const wrong = !!a && ((a.t === 'slip' && c.line === 'hook') || (a.t === 'roll' && c.line === 'straight') || (!!T.inPrice && a.failed === 'in' && c.line === 'kick'));   /* KICKFIGHT2 inPrice: caught stepping in, he walks into the kick */
  add(cp, 'body work', T.pBodyCrit && f.style === 'press' && c.zone === 'body' && !c.kb ? T.pBodyCrit : 0);   /* KICKFIGHT1: his body PUNCHING, not his kicks or knees */ add(cp, 'he moved into it', wrong ? T.cWrong : 0); add(cp, 'the press', ctx.press ? T.cPress : 0);
  const plum = id === 'knee' && kneePlum(G, k, a); add(cp, onRopes(G, 1 - k) ? 'the knee on the ropes' : 'the knee from the hold', plum ? T.kneeCrit : 0);   /* KICKFIGHT2 */
  const sure = ctx.syCash || ctx.syForce ? syOdds(ctx, hp, cp) : 0;   /* SYNERGY1B: the cash-in's crit, a forced card's hit */
  if (T.critCap) { const S = cp.reduce((t, p) => t + (p[1] > 0 && p[0] !== c.n && p[0] !== 'Timing' && p[0] !== 'his Chin' && !(T.critCapBW && p[0] === 'body work') ? p[1] : 0), 0); if (S > T.critCap) cp.push(['the cap', T.critCap - S]); }   /* LOCK1A critCap */
  const jam = c.line === 'kick' && d < Math.min(...c.reach);   /* KICKFIGHT1: a kick inside its range is jammed */
  const hit = clamp(hp.reduce((t, p) => t + p[1], 0), 5, 95), crit = jam ? 0 : sure ? hit : clamp(cp.reduce((t, p) => t + p[1], 0), 0, Math.min(60, hit));
  const dmg = (red && T.redDmg ? Math.round(dmgOf(f, c) * (1 + T.redDmg / 100)) : dmgOf(f, c)) + (wrong ? T.wrongDmg : 0) - (legW ? T.legPunchDmg : 0) + (plum ? T.kneeDmg : 0), critDmg = Math.round(dmg * (CRIT_MUL[c.w] + 0.05 * (f.a.power - 5)));
  let stop = 0, how = '';
  if (a && !o.broken && ((a.t === 'block' && (T.kickHeight && c.line === 'kick' ? kickCovered(id, a) : a.zone === c.zone || (c.zone === 'legs' && a.zone === 'body'))) || a.t === 'cover')) { stop = clamp((c.zone === 'legs' ? checkP(o) : blockP(o)) - (a.t === 'cover' ? T.coverPen : 0) - T.blockW * (c.w - 1) - (T.kickHeight && T.kickBlock && a.t === 'block' && c.line === 'kick' && c.zone !== 'legs' ? T.kickBlock + T.checkD * (T.kbKick - o.ks) : 0) - (a.lead ? T.guardW * (c.w - 1) + T.guardFade * Math.max(0, ((G.cur && G.cur.combo.length) || 1) - 1) : 0), 5, 95); how = c.zone === 'legs' ? 'checked' : 'blocked'; }
  else if (a && ((a.t === 'slip' && c.line === 'straight') || (a.t === 'roll' && (c.line === 'hook' || id === 'headk')))) { stop = clamp(slipP(o) + (id === 'headk' ? T.rollKick : 0) - T.slipSpd * (f.a.speed - o.a.speed) - (ctx.first ? T.slipFirst : 0) - (G.cur && G.cur.feintPen && k === G.cur.k ? G.cur.feintPen : 0), 5, 95); how = 'slipped'; }   /* slipSpd: a faster puncher is harder to slip */
  return { hit, crit, dmg, critDmg, stop, how, wrong, reach: reaches(f, c, d) || jam, ...(jam ? { jam: 1 } : {}), parts: { hit: hp, crit: cp } }; }

// THE LEADER: one step or none, then up to 3 different punches that reach from there.
/* COOLDOWN1: how many exchanges card id sits out after f threw it (how: 'counter' when it was his counter) */
export const CD_STYLE = { out: (c) => (c.line === 'straight' && (TUNE.cdStyle < 2 || c.w === 1) ? -1 : 0),   /* cdStyle 2 (S591, after cdStyle 1 put the out-fighter at 59-60% on the two-step bot): only his LIGHT straight punches come back sooner */ press: (c) => (c.line !== 'straight' || c.zone === 'body' ? -1 : 0), counter: (c, how) => (how === 'counter' ? -9 : 0) };
export const cdFor = (f, id, how) => (cdOn() ? Math.max(0, [0, TUNE.cdL, TUNE.cdM, TUNE.cdH][CARDS[id].w] + (TUNE.cdStyle && CD_STYLE[f.style] ? CD_STYLE[f.style](CARDS[id], how) : 0)) : 0);
export const cdLeft = (f, id) => (f.cd && f.cd[id]) || 0;
export const stepsOf = (G, k = G.lead) => { const d = dist(G), s = ['none']; if (G.f[k].st >= 1) { if (d > 1) s.push('in'); if (!onRopes(G, k) && d < 4) s.push('back'); if (onRopes(G, k)) s.push('circle'); } return s; };
export const punchesAt = (G, k, d) => G.f[k].list.filter((id) => reaches(G.f[k], CARDS[id], d) && !cdLeft(G.f[k], id));
const dOf = (st) => (st === 'in' ? -1 : st === 'back' ? 1 : 0);
export const mvOf = (plan) => (plan.mv ? plan.mv.map((x) => [...x]) : [plan.step && plan.step !== 'none' ? [plan.step] : [], ...plan.combo.map(() => [])]);   /* the moves before each punch, and after the last */
// the range a punch of the combination will be thrown from: where they stand now and the steps still to come before it
export const distAt = (G, j) => { const cur = G.cur; let d = dist(G); if (cur && cur.mv) for (let g = cur.mvDone; g <= j && g < cur.mv.length; g++) for (const st of cur.mv[g]) d = clamp(d + dOf(st), 1, 4); return d; };
/* KICKUI1 (S600, owner: "One combination rule, one message, enforced at the click"): planWhy is THE legality - '' when the plan is legal,
   else the one plain reason the page shows in red. planLegal (the rules, the bots) is planWhy === ''. The page asks it at every click
   (the card added to the plan) and again at THROW. KICK_END is the one wording of the kick rule, in both homes. */
export const KICK_END = 'A kick ends the combination';   /* the Knee counts as a kick here (kneeKick) - its card says so */
export const guardWhy = (f, c) => (!TUNE.leadGuard ? 'no Guard card' : !c.length ? 'the Guard needs a punch' : f.broken || f.gm <= 0 ? 'your guard is broken' : TUNE.guardP && c.length > TUNE.guardP ? `the Guard goes with ${TUNE.guardP} punches at most` : 'Guard up: lead hand only');
export const feintWhy = (f, c, fi) => (!TUNE.feint ? 'no feint' : TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap ? 'one feint a round: used' : 'the fake needs a real punch after it');
export const stepWhy = (st, d, room, last, i) => (st === 'circle' ? 'circle out only first, off the ropes' : (st === 'in' && last === 'back') || (st === 'back' && last === 'in') ? 'undoes your last step' : st === 'in' ? 'already at Close' : st === 'back' ? (room <= 0 ? 'the ropes are behind you' : 'already out of reach') : 'not a move');
export function planLegal(G, plan) { return planWhy(G, plan) === ''; }
export function planWhy(G, plan) { const k = G.lead, f = G.f[k]; if (G.phase !== 'lead') return 'not your lead'; const c = plan.combo, mv = mvOf(plan), nm = mv.reduce((t, x) => t + x.length, 0);
  const fa = plan.feint && TUNE.feintAgain ? 1 : 0, fi = fiOf(plan), ff = plan.feint && TUNE.feintFree ? 1 : 0; if (mv.length !== c.length + 1) return 'not a legal combination'; if (c.length > TUNE.comboMax + ff) return `${TUNE.comboMax} punches at most`; if (new Set(fa ? c.filter((_, j) => j !== fi) : c).size !== c.length - fa) return 'each card once a combination';   /* feintAgain: the feinted card may come again */
  { const w = cashWhy(G, plan); if (w) return w; }   /* SYNERGY1B: a named cash-in */
  const g = plan.guard ? 1 : 0; if (g && (!TUNE.leadGuard || !c.length || f.broken || f.gm <= 0 || (TUNE.guardP && c.length > TUNE.guardP) || (TUNE.guardLead && c.some((id) => CARDS[id].hand === 'rear')))) return guardWhy(f, c);   /* GUARD2: guardLead 1 = with the Guard up only lead-hand punches (the rear hand stays home) */
  if (plan.feint && (!TUNE.feint || c.length < 2 || (TUNE.feintCap && (f.feintR || 0) >= TUNE.feintCap) || (fi > 0 && !TUNE.feintAny) || fi > c.length - 2 || fi < 0 || fi !== Math.floor(fi))) return feintWhy(f, c, fi);   /* FEINTANY1: any card but the last */
  if (TUNE.moves ? nm > TUNE.moves : nm > (mv[0].length ? 1 : 0) || nm > 1) return `${TUNE.moves || 1} move${(TUNE.moves || 1) > 1 ? 's' : ''} at most`; if (TUNE.moves && nm + c.length - ff + g > TUNE.seqMax) return `${TUNE.seqMax} cards at most`;
  const fk = plan.feint && TUNE.kickHeight ? fi : -1;   /* KICKFIGHT2: a faked kick is shown, not thrown - it is not his kick of the combination */
  if (G.kb && (c.some((id, i) => i !== fk && isKickF(id) && i !== c.length - 1 && !(i === 0 && kickOpens(f, id))) || c.filter((id, i) => i !== fk && isKickF(id)).length > 1)) return KICK_END;   /* KICKFIGHT1: a kick ends the combination, one a combination */
  if (G.kb && TUNE.legSlowLead && hurtLegs(f) && nm > 1) return 'hurt legs: one move a lead';
  let d = dist(G), room = k === 0 ? G.x[0] : RING - 1 - G.x[1], cost = nm + g * TUNE.guardCost;   /* room: tiles behind him */
  for (let i = 0; i <= c.length; i++) { let last = '';
    for (const st of mv[i]) { if (st === 'in') { if (d <= 1 || last === 'back') return stepWhy(st, d, room, last, i); d--; room++; } else if (st === 'back') { if (room <= 0 || d >= 4 || last === 'in') return stepWhy(st, d, room, last, i); d++; room--; }
      else if (st === 'circle') { if (room > 0 || i > 0 || mv[0].length > 1) return stepWhy(st, d, room, last, i); room = RING - 1 - d; } else return stepWhy(st, d, room, last, i); last = st; }
    if (i < c.length) { if (!f.list.includes(c[i])) return 'not in your hand'; if (cdLeft(f, c[i]) && !forceOk()) return `back in ${cdLeft(f, c[i])}`; if (!reaches(f, CARDS[c[i]], d)) return `${CARDS[c[i]].n} does not reach from ${d >= 4 ? 'that far away' : RANGE_N[d]}`; cost += (i === fi ? feintPrice(c[i]) : CARDS[c[i]].cost) + forceCostOf(f, c[i]); } }
  return cost <= f.st ? '' : `needs ${cost} stamina, you have ${Math.max(0, f.st)}`; }
function move(G, k, step) { const s = k === 0 ? 1 : -1; if (step === 'in') G.x[k] += s; else if (step === 'back') G.x[k] -= s;
  else if (step === 'circle') { const d = dist(G); G.x = k === 0 ? [RING - 1 - d, RING - 1] : [0, d]; G.turned = (G.turned || 0) + 1; } }   /* he comes off the ropes and the other man has them behind him (the page mirrors the picture) */
export function setLead(G, plan) { if (!planLegal(G, plan)) throw new Error('illegal plan ' + JSON.stringify(plan)); const k = G.lead, f = G.f[k], o = G.f[1 - k]; G.d0 = dist(G);
  const mv = mvOf(plan);
  G.cur = { k, step: mv[0][0] || 'none', mv, mvDone: 1, guard: plan.guard ? 1 : 0, combo: [...plan.combo], i: 0, ans: null, thrown: [], landed: [0, 0], lastCrit: -1, stopped: 0, blocked: 0, dmgX: [0, 0], win: 0, ended: '', tradeDone: 0, tradeLate: 0, clinchDone: 0,
    heavyMiss: 0, countered: 0, jabLead: 0, tradeLanded: 0, kd: -1, ev: [], broke: 0, madeHurt: 0, justHurt: 0, lastLead: '', prevJab: [0, 0], bodyHit: [0, 0], ...(plan.feint ? { feint: 1, fi: fiOf(plan) } : {}), ...(plan.cash !== undefined ? { syCash: plan.cash } : {}) };
  for (const st of mv[0]) { f.st -= 1; move(G, k, st); stat(G, 'mv_pre');
    say(G, `${f.n} ${st === 'in' ? 'steps in' : st === 'back' ? 'steps back' : `circles out: ${o.n} has the ropes behind him`} - ${RANGE_N[dist(G)]}`, { step: st, k, note: 1 }); }
  if (!plan.combo.length) { if (!mv[0].length) { f.st = Math.min(f.stMax, f.st + TUNE.breathe); say(G, `${f.n} takes a breath (+${TUNE.breathe} stamina)`, { note: 1 }); stat(G, 'breath'); } return finish(G); }
  if (G.cur.guard) { f.st -= TUNE.guardCost; stat(G, 'guardL'); }
  if (TUNE.feint && plan.combo.length > 1) { const h = G.sim ? {} : G.hab[k]; h.leads2 = (h.leads2 || 0) + 1; if (plan.feint) { const fi = fiOf(plan); if (!fi) f.st -= feintPrice(plan.combo[fi]);   /* a later fake is paid when it is shown (FEINTANY1) */ f.feintR = (f.feintR || 0) + 1; h.feints = (h.feints || 0) + 1; h['fs' + fi] = (h['fs' + fi] || 0) + 1; stat(G, "feint"); stat(G, 'feint_s' + (fi + 1)); if (plan.combo.length === 3) stat(G, 'feint3_s' + (fi + 1)); if (plan.combo.length > TUNE.comboMax) stat(G, 'feintX_s' + (fi + 1)); } }   /* FEINTANY1: fs<i> = how often he faked the card at slot i */   /* S594: a look-ahead copy shares G.hab - only real plays are counted */   /* FEINT1: how often this man opens a combination with a feint - the other man reads it */
  say(G, `${f.n} leads: ${G.kb && TUNE.kickHide && isKick(plan.combo[0]) ? (TUNE.kickHeight ? `a Kick (${kickHigh(plan.combo[0]) ? 'high' : 'low'})` : 'a Kick') : CARDS[plan.combo[0]].n}${plan.combo.length > 1 ? ` and ${plan.combo.length - 1} more` : ''}${G.cur.guard ? ', his guard up' : ''}`, { combo: [...plan.combo], fk: plan.feint ? 1 : 0, ...(plan.feint && TUNE.feintAny ? { fi: fiOf(plan) } : {}), lk: k }); G.phase = 'answer'; return G; }

// THE ANSWER: he sees the first punch and how many follow.
export const slipCost = (f) => 1 + (TUNE.slipTire ? Math.min(2, (f.slipRun || 0) * TUNE.slipTire) : 0);
export const ansKey = (a) => (a.t === 'block' ? 'block:' + a.zone : a.t === 'trade' ? 'trade' : a.t);
export function answers(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], d = dist(G), A = [{ t: 'none', cost: 0 }];
  if (f.st >= 1) { if (!f.broken && f.gm > 0) A.push({ t: 'block', zone: 'head', cost: 1 }, { t: 'block', zone: 'body', cost: 1 }); { const sc = slipCost(f); if (f.st >= sc) A.push({ t: 'slip', cost: sc }, { t: 'roll', cost: sc }); } if (!onRopes(G, o) && d < 4) A.push({ t: 'back', cost: 1 }); if (G.kb && TUNE.inAns && d > 1 && (isKick(cur.combo[0]) || d > 2)) A.push({ t: 'in', cost: 1 }); }   /* KICKFIGHT1: step in under a kick (jams it) */
  { const gx = gasExtra(G); for (const id of punchesAt(G, o, d)) if (CARDS[id].cost + gx <= f.st) A.push({ t: 'trade', id, cost: CARDS[id].cost + gx }); }
  { const cc = clinchCostOf(f); if (d <= 2 && f.st >= cc) A.push({ t: 'clinch', cost: cc }); }
  return TUNE.cdAns && f.cdA ? A.filter((a) => a.t === 'none' || a.t === 'trade' || !f.cdA[ansKey(a)]) : A; }
const same = (a, b) => a.t === b.t && (a.zone || '') === (b.zone || '') && (a.id || '') === (b.id || '');
export function setAnswer(G, ans) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], a = answers(G).find((x) => same(x, ans)); if (G.phase !== 'answer' || !a) throw new Error('illegal answer ' + JSON.stringify(ans));
  f.st -= a.cost; cur.ans = { ...a }; cur.ans0 = ansKey(a); if (!G.sim) { const h = G.hab[o]; h.ans[ansKey(a)] = (h.ans[ansKey(a)] || 0) + 1; h.n++; { const sk = TUNE.feintSee && cur.feint ? 'feint:feint' : seenKey(cur.combo[0]); h.see[sk] ||= {}; h.see[sk][ansKey(a)] = (h.see[sk][ansKey(a)] || 0) + 1; } stat(G, 'ans_' + a.t); }
  if (a.t === 'in') { const p = inP(G, f), r = roll(G); if (r <= p) { move(G, o, 'in'); say(G, `${f.n} steps in (rolled ${r} under ${p}%) - ${RANGE_N[dist(G)]}`, { step: 'in', k: o, note: 1 }); } else { cur.ans = { t: 'none', failed: 'in' }; say(G, `${f.n} is caught stepping in (rolled ${r} over ${p}%)`, { note: 1 }); } }   /* KICKFIGHT1 */
  else if (a.t === 'back') { const p = backP(f), r = roll(G); if (r <= p) { move(G, o, 'back'); say(G, `${f.n} steps back (rolled ${r} under ${p}%) - ${RANGE_N[dist(G)]}`, { step: 'back', k: o, note: 1 }); } else { cur.ans = { t: 'none', failed: 'back' }; say(G, `${f.n} is caught stepping back (rolled ${r} over ${p}%)`, { note: 1 }); } }
  else say(G, `${f.n} answers: ${a.t === 'block' ? 'Block ' + (a.zone === 'head' ? 'high' : 'low') : a.t === 'trade' ? 'Trade, ' + CARDS[a.id].n : a.t === 'none' ? 'takes it' : a.t[0].toUpperCase() + a.t.slice(1)}`, { note: 1, k: o });
  G.phase = 'run'; return advance(G); }

function knockdown(G, k, note = '') { const f = G.f[k], o = G.f[1 - k], cur = G.cur; G.kds[k]++; G.kdR[k]++; o.covered = 1; cur.kd = k; cur.ended = 'kd'; stat(G, 'kd'); if (!G.sim) cur.ev = [...(cur.ev || []), { t: 'kd', k }]; say(G, `KNOCKDOWN: a crit on a hurt head - ${o.n} is down${note}`, { kd: 1, k });
  if (G.kds[k] >= TUNE.kdWin) { G.over = true; G.winner = k; G.how = `${TUNE.kdWin} knockdowns`; say(G, `${f.n} wins by ${G.how}`, { end: 1 }); } }
// BODYDRAIN1: the stamina a landed punch takes (0 = none). Today (all switches 0): the pressure fighter's body crit, bodyDrain.
export const drainOf = (f, c, res) => { const crit = res === 'crit', press = f.style === 'press' ? TUNE.bdPress : 0;
  if (c.zone === 'body') { if (TUNE.bdHit) return (c.w - 1) * (crit ? 2 : 1) * TUNE.bdHit + (crit ? press : 0) + (press ? TUNE.bdPressHit : 0); if (TUNE.bdAll) return crit ? TUNE.bdAll + press : 0; return crit && press ? TUNE.bodyDrain : 0; }
  return crit ? TUNE.headDrain : 0; };
/* NARRATE7 (S597, METHOD: "the WHY comes from the rules, not from the log"): every punch carries what its dice met (c), and the
   exchange's lead line carries what decided it (cause) - written here, where the rolls are made; the narrator only words it.
   c: a = the defence it met (block_head / block_body / slip / roll / back / in / cover / guard / trade / none / caught_<x> / bit / counter
   / '' = none at all), h = its hit %, p = the stop % it had to beat, cr / top = the crit % and its biggest reason (a crit), t1 = the
   thrower was tired, t2 = the defender's tired hands lost the stop, sm = smothered at Close, fp = a bitten feint took the slip, pr = a
   press punch, bk = his guard was broken, hu = it made him hurt, gb = this block broke his guard. It changes no roll (tests/fight4_rules_match_test.gd). */
const defName = (a) => (!a ? '' : a.t === 'block' ? 'block_' + a.zone : a.t === 'cover' ? (a.lead ? 'guard' : 'cover') : a.t === 'none' ? (a.failed ? 'caught_' + a.failed : a.bit ? 'bit' : 'none') : a.t);
function factOf(G, k, c, od, a, ctx, res, s) { const x = { a: ctx.counter ? 'counter' : defName(a), h: od.hit }, has = (l) => od.parts.hit.some((p) => p[0] === l);
  if (od.stop) x.p = od.stop; if (res === 'crit') { x.cr = od.crit; let t = '', v = 0; for (const p of od.parts.crit) if (p[1] > v && p[0] !== c.n && p[0] !== 'Timing' && p[0] !== 'his Chin') { t = p[0]; v = p[1]; } if (t) x.top = t; }
  if (has('tired')) x.t1 = 1; if (od.stop && TUNE.tiredDef && s.ost <= TUNE.tired && (res === 'hit' || res === 'crit')) x.t2 = 1; if (has('smothered at Close')) x.sm = 1;
  if (G.cur.feintPen && k === G.cur.k && od.how === 'slipped') x.fp = 1; if (ctx.press) x.pr = 1; if (s.broken && a && (a.t === 'block' || a.t === 'cover')) x.bk = 1; if (s.hu) x.hu = 1; if (s.gb) x.gb = 1; return x; }
/* the exchange: candidates in the order they happened, ranked (the critic's order, NARRATE6_CRITIC item 2): a defence against the
   punch type > a counter / a trade > a feint > range > tiredness (stamina <= TUNE.tired, the man named) > hurt / tie-up > the odds
   and the crit > nothing thrown. cause = the top one, then the first failure before it (else the next), then one more. */
export const CAUSE_RANK = { def: 1, wrong: 1, open: 1, counter: 2, trade: 2, feint: 3, range: 4, tired: 5, hurt: 6, tie: 6, odds: 7, crit: 7, quiet: 8 };
const DEFS = ['slip', 'roll', 'block_head', 'block_body', 'back', 'in', 'cover'];
export function causeOf(G, cur) { const k = cur.k, F = G.f, C = [], tired = [0, 0]; let i = 0;
  const add = (kind, o) => { if (kind === 'tired') { if (tired[o.w]) return; tired[o.w] = 1; o.st = F[o.w].st; }
    if (kind === 'def' || kind === 'wrong') { const m = C.find((x) => x.k === kind && x.d === o.d && x.a === o.a); if (m) { m.n = (m.n || 1) + 1; if (o.gb) m.gb = 1; return; } }   /* the same defence again: one record, counted */
    C.push({ k: kind, ...o, i }); };
  for (const e of cur.ev) { i++;
    if (e.t === 'feint') add('feint', { by: k, id: e.id, bit: e.bit, a: defName(cur.ans) });
    else if (e.t === 'tie') add('tie', { w: e.w, held: e.held });
    else if (e.t === 'kd') add('hurt', { w: 1 - e.k, kd: 1 });
    else if (e.t === 'cut') add('tired', { w: e.k, cut: 1 });
    else if (e.t === 'p') { const A = e.k, D = 1 - A, c = e.c, land = e.res === 'hit' || e.res === 'crit', b = { by: A, id: e.id, res: e.res, dmg: e.dmg };
      if (c.a === 'counter') add('counter', b);
      else if (A !== k) { if (e.res === 'blocked') add('def', { ...b, d: k, a: 'guard' }); else if (land) add('trade', b); else add('odds', { ...b, h: c.h }); }
      else if (!c.pr) {
        if (e.res === 'blocked' || e.res === 'checked' || e.res === 'slipped') add('def', { ...b, d: D, a: c.a, ...(c.gb ? { gb: 1 } : {}) });
        else if (e.res === 'short') { if (c.a === 'back') add('def', { ...b, d: D, a: 'back' }); else add('range', { ...b, how: 'short' }); }
        else if (e.res === 'jammed') add('range', { ...b, how: 'jam' });
        else if (land) { if (c.p) add('odds', { ...b, d: D, a: c.a, p: c.p }); else if (c.a === 'trade') add('trade', { ...b, d: D, into: 1 }); else if (DEFS.includes(c.a) && !c.bk) add('wrong', { ...b, d: D, a: c.a }); else add('open', { ...b, d: D, a: c.bk ? 'broken' : c.a || 'none' }); }
        else if (c.t1) add('tired', { w: A, by: A, id: e.id }); else if (c.sm) add('range', { ...b, how: 'smother' }); else add('odds', { ...b, h: c.h }); }
      if (land && c.t2) add('tired', { w: D, def: 1 });
      if (e.res === 'crit') add('crit', { ...b, cr: c.cr, top: c.top || '' });
      if (c.hu) add('hurt', { w: D, z: CARDS[e.id].zone }); } }
  if (!cur.combo.length) add('quiet', { by: k });
  for (const w of [0, 1]) if (F[w].st <= TUNE.tired) add('tired', { w, end: 1 });
  const S = C.map((x, j) => [CAUSE_RANK[x.k] * 1000 + j, x]); S.sort((a, b) => a[0] - b[0]);
  if (!S.length) return [];
  const top = S[0][1], rest = S.slice(1).map((s) => s[1]).filter((x) => !(x.k === 'crit' && x.by === top.by && x.id === top.id && x.i === top.i));
  const ctr = top.k === 'def' ? rest.find((x) => x.k === 'counter' && x.by === top.d) : null, first = rest.find((x) => x.i < top.i && CAUSE_RANK[x.k] <= 7);
  const two = ctr || first || rest[0], out = [top, ...(two ? [two] : []), ...rest.filter((x) => x !== two).slice(0, two ? 1 : 0)];
  return out.map((x) => { const y = { ...x }; delete y.i; return y; }); }
// one punch, dice in view. lead = it is a punch of the leader's combination (it meets the answer).
function punch(G, k, id, ctx = {}) { const f = G.f[k], o = G.f[1 - k], c = CARDS[id], cur = G.cur, me = k === cur.k ? 'L' : 'D';
  const dfx = k !== cur.k && cur.guard && !ctx.counter && !ctx.def ? { t: 'cover', lead: 1 } : ctx.def, fx0 = G.sim ? null : { st: f.st, ost: o.st, broken: o.broken };   /* NARRATE7: the defence it meets, and the state its dice were rolled in */
  const sy = syBefore(G, k, id, ctx), od = odds(G, k, id, { ...ctx, ...(k !== cur.k && cur.guard && !ctx.counter && !ctx.def ? { def: { t: 'cover', lead: 1 } } : {}), prevJab: cur.prevJab[k], bodyHit: cur.bodyHit[k], ...(sy && sy.o) });   /* sy: SYNERGY1B (null when off) */   /* the leader's guard meets a trade or a fire-back, not a counter */ if (!ctx.paid) f.st = Math.max(0, f.st - c.cost - (ctx.press ? TUNE.pressCost : 0)); cur.prevJab[k] = 0; cur.justHurt = 0;
  stat(G, 'thrown' + me); f.thrownN = (f.thrownN || 0) + 1; if (!G.sim && c.kb && k === cur.k) { const h = G.hab[k], q = ((h.kk ||= {})[dist(G)] ||= {}); q[id] = (q[id] || 0) + 1; }   /* KICKFIGHT2: his kicks by the range he threw them from - the answer panel's habit line */ let res, note = '', dealt = 0;
  if (!od.reach) res = 'short';
  else if (od.jam) { res = 'jammed'; note = 'too close for the kick'; }   /* KICKFIGHT1: no dice - a kick inside its range is smothered */
  else { let r = od.stop ? roll(G) : 0;
    if (od.stop && r <= od.stop) { res = od.how; note = `his ${res === 'blocked' ? 'block' : res === 'checked' ? 'check' : c.line === 'hook' || id === 'headk' ? 'roll' : 'slip'} ${od.stop}%: rolled ${r}`; }
    else { const pre = od.stop ? `his ${od.how === 'blocked' ? 'block' : od.how === 'checked' ? 'check' : c.line === 'hook' || id === 'headk' ? 'roll' : 'slip'} ${od.stop}%: rolled ${r}, it comes through; ` : ''; r = roll(G); res = r <= od.crit ? 'crit' : r <= od.hit ? 'hit' : 'miss'; note = pre + (res === 'crit' ? `rolled ${r} under crit ${od.crit}% (${od.parts.crit.map((p) => `${p[1] > 0 ? '+' : ''}${p[1]} ${p[0]}`).join(', ')})` : `rolled ${r} ${res === 'hit' ? 'under' : 'over'} ${od.hit}%`); } }
  stat(G, res + me); if (k === cur.k && cur.ans0) { stat(G, 'lt_' + cur.ans0); if (res === 'hit' || res === 'crit') stat(G, 'll_' + cur.ans0); }   /* FEINTANY1 probe: the leader's punches that land, by the answer he met */
  if (res === 'checked') { const wl = hurtLegs(f); f.legs -= TUNE.checkBack; if (TUNE.checkCounts) f.lowN = (f.lowN || 0) + 1; note += ` - his shin costs ${f.n} ${TUNE.checkBack} legs${!wl && hurtLegs(f) ? ` - ${f.n}'s legs are HURT` : ''}`; stat(G, 'checkHurt'); }   /* KICKFIGHT1: a checked low kick hurts the kicker */
  if (res === 'blocked' || res === 'checked') { o.gm -= CHIP[c.w]; f.st = Math.max(0, f.st - TUNE.blockTax); if (c.w >= 2 && TUNE.blockPay) o.st = Math.max(0, o.st - TUNE.blockPay); if (k === cur.k) { cur.stopped++; cur.blocked++; } else stat(G, 'guardStop'); if (o.gm <= 0) { o.gm = 0; o.broken = 1 + TUNE.breakStay; if (k === cur.k) cur.broke = 1; note += ' - HIS GUARD BREAKS'; stat(G, 'breaks'); if (fx0) fx0.gb = 1; } }
  else if (res === 'slipped' || res === 'jammed') cur.stopped++;
  else if (res === 'hit' || res === 'crit') { const dmg = res === 'crit' ? od.critDmg : od.dmg, was = hurtZ(o, c.zone); if (c.zone === 'legs') o.lowN = (o.lowN || 0) + 1;
    o[c.zone] -= dmg; dealt = dmg; f.dealt += dmg;
    if (TUNE.stCap && c.zone === 'body' && dealt) { o.stMax = Math.max(o.stMax0 * 0.5, o.stMax - TUNE.stCap * dealt); if (o.st > o.stMax) o.st = o.stMax; }   /* stCap (S589): body damage lowers his stamina ceiling for the rest of the bout */ { const pt = TUNE.judge > 1 ? c.w + (res === 'crit' ? 1 : 0) : TUNE.judge ? (res === 'crit' ? 2 : 1) : dmg;   /* judge 2 (S588): a clean punch scores its weight - light 1, medium 2, heavy 3 - and a crit one more */ G.roundDealt[k] += pt; G.pts[k] += pt; if (TUNE.genTie) { const _lead = k === cur.k ? TUNE.aggrLead : 0, _rp = onRopes(G, 1 - k) ? TUNE.aggrRopes : 0; if (_lead + _rp) f.aggR = (f.aggR || 0) + _lead + _rp; }   /* CARDS2: effective aggression */ }   /* the judges count clean punches (a crit counts two); judge 0 = they add up damage */ if (c.kb && c.push && TUNE.teepNoLead && k === cur.k && (dist(G) !== 2 || (!!TUNE.teepLead && onRopes(G, 1 - k)))) cur.teepLanded = 1;   /* KICKFIGHT2 teepLead: only a teep that pushes keeps the lead */ else cur.landed[k]++; cur.dmgX = cur.dmgX.map((v, i) => (i === k ? v + dmg : v)); /* a new array: the look-ahead copies cur shallowly */ if (!G.sim) G.rl = G.rl.map((x, i) => (i === k ? [...x, id + (res === 'crit' ? '!' : '')] : x));   /* the round card (S590): what each man landed this round, a crit marked ! */ stat(G, 'dmg_' + c.zone, dmg); note += ` - ${dmg} to the ${c.zone}${od.wrong ? ` (he moved into it: +${TUNE.wrongDmg})` : ''}`;
    if (c.jab) cur.prevJab[k] = 1; if (c.zone === 'body') cur.bodyHit[k] = 1;
    if (!was && hurtZ(o, c.zone)) { if (k === cur.k) { cur.madeHurt = 1; cur.justHurt = 1; } note += ` - ${o.n}'s ${c.zone} is HURT`; if (fx0) fx0.hu = 1; }
    f.landedN = (f.landedN || 0) + 1; if (res === 'crit') { cur.lastCrit = k; f.crits = (f.crits || 0) + 1; }
     { const dr = drainOf(f, c, res); if (dr > 0) { const was = o.st; o.st = Math.max(0, o.st - dr); stat(G, 'drain', was - o.st); note += ` - it takes ${dr} stamina`; } }   /* BODYDRAIN1 */
    if (c.push && (!c.kb || dist(G) === 2) && !onRopes(G, 1 - k) && dist(G) < 4) { move(G, 1 - k, 'back'); note += ` - pushed back to ${RANGE_N[dist(G)]}`; } }
  else if (c.w === 3 && k === cur.k) cur.heavyMiss = 1;
  if (res === 'slipped' && c.w === 3) cur.heavyMiss = 1;
  const fc = fx0 ? factOf(G, k, c, od, dfx, ctx, res, fx0) : null; if (fc) cur.ev = [...(cur.ev || []), { t: 'p', k, id, res, dmg: dealt, c: fc }];   /* NARRATE7 */
  say(G, `${f.n}'s ${c.n}: ${res === 'short' ? 'FALLS SHORT' : res === 'slipped' && (c.line === 'hook' || id === 'headk') ? 'ROLLED' : res.toUpperCase()}${note ? ' (' + note + ')' : ''}`, { p: 1, k, id, res, dmg: dealt, ...(fc ? { c: fc } : {}) }); cur.thrown.push(ctx.counter ? { k, id, res, how: 'counter' } : { k, id, res }); if (k === cur.k) cur.lastLead = res;
  syAfter(G, k, id, res, sy);   /* SYNERGY1B: marks, the card back, the jab clock - each its own log line */
  if (res === 'checked' && f.legs <= 0 && !G.over) { G.over = true; G.winner = 1 - k; G.how = 'the legs (he cannot stand)'; cur.ended = 'ko'; say(G, `${o.n} wins by ${G.how}`, { end: 1 }); }
  if (res === 'hit' || res === 'crit') { if (o.head <= 0 || o.body <= 0 || (o.legsMax && o.legs <= 0)) { G.over = true; G.winner = k; G.how = o.head <= 0 ? 'knockout' : o.body <= 0 ? 'body shot' : 'the legs (he cannot stand)'; cur.ended = 'ko'; say(G, `${f.n} wins by ${G.how}`, { end: 1 }); }
    else if (res === 'crit' && c.zone === 'head' && hurtHead(o) && (TUNE.kdLight || c.w > 1)) { const hold = TUNE.kdChin * o.a.chin, r = hold ? roll(G) : 101; if (r <= hold) { stat(G, 'chinHeld'); say(G, `${o.n} is rocked but his chin holds (rolled ${r} under ${hold}%)`, { note: 1 }); } else knockdown(G, k, hold ? ` (his chin ${hold}%: rolled ${r})` : ''); } }
  return res; }
// a movement card inside or after the combination (TUNE.moves): it is made if he can still pay for it and there is room
function midMove(G, k, st, key) { const f = G.f[k], d = dist(G); if (f.st < 1 || (st === 'in' ? d <= 1 : onRopes(G, k) || d >= 4)) return; f.st -= 1; move(G, k, st); stat(G, key);
  say(G, `${f.n} ${st === 'in' ? 'steps in' : 'steps back'} - ${RANGE_N[dist(G)]}`, { step: st, k, note: 1 }); }
function tryClinch(G) { const cur = G.cur, o = 1 - cur.k, f = G.f[o], r = roll(G); cur.clinchDone = 1;
  if (TUNE.feintRefund && cur.feint && !cur.feintDone) { const L = G.f[cur.k]; if (!cur.fi) L.st = Math.min(L.stMax, L.st + feintPrice(cur.combo[0])); L.feintR = Math.max(0, (L.feintR || 0) - 1); cur.feint = 0; }   /* FEINT2: the hold swallowed the feint */
  const cp = clinchP(f, G); if (!G.sim && clinchUpHit(G)) stat(G, 'clinch_up');
  if (!G.sim) cur.ev = [...(cur.ev || []), { t: 'tie', w: o, held: r <= cp ? 1 : 0 }];   /* NARRATE7 */
  if (r <= cp) { cur.ended = 'clinch'; f.clR++; if (TUNE.clinchHead) f.head = Math.min(f.headMax, f.head + TUNE.clinchHead); for (const x of G.f) if (!(TUNE.clinchNoBack === 1 && x === f) && !(TUNE.clinchNoBack === 2 && x !== f)) x.st   /* clinchNoBack 2: only the man who clinched gets the stamina (the clinch's own payoff) */ = Math.min(x.stMax, x.st + TUNE.clinchBack); while (dist(G) < 2) { if (!onRopes(G, cur.k)) move(G, cur.k, 'back'); else move(G, o, 'back'); } stat(G, 'clinch'); say(G, `${f.n} ties him up (rolled ${r} under ${cp}%): the referee breaks them at Mid`, { clinch: 1, k: o, note: 1 }); if (TUNE.holdWarn) { if (f.clR >= TUNE.holdWarn) { G.dedR ||= [0, 0]; G.dedR[o]++; G.dedT ||= [0, 0]; G.dedT[o]++; stat(G, 'holdPoint'); say(G, `the referee takes a point from ${f.n} for holding`, { note: 1, k: o, warn: 2 }); } else if (f.clR === TUNE.holdWarn - 1) say(G, `the referee warns ${f.n} for holding`, { note: 1, k: o, warn: 1 }); } }
  else { cur.ans = { t: 'none', failed: 'clinch' }; say(G, `${f.n} cannot tie him up (rolled ${r} over ${cp}%)`, { note: 1 }); } }
function tradePunch(G) { const cur = G.cur, o = 1 - cur.k, a = cur.ans; cur.tradeDone = 1; const res = punch(G, o, a.id, { paid: 1 });
  if ((res === 'hit' || res === 'crit') && !G.over && !cur.ended) { cur.tradeLanded = 1; if (cur.i < cur.combo.length) say(G, `it stops ${G.f[cur.k].n}'s combination`, { note: 1 }); cur.ended = 'stopped'; if (CARDS[a.id].jab && G.f[o].style === 'out' && TUNE.jabLead) cur.jabLead = 1; } }
// FEINT1: the first card was a feint - nothing is thrown; a slip or roll goes on empty air
function feintBeat(G) { const cur = G.cur, k = cur.k, o = 1 - k, a = cur.ans, fi = cur.fi || 0, id = cur.combo[fi]; cur.i = fi + 1; cur.feintDone = 1; if (fi) G.f[k].st = Math.max(0, G.f[k].st - feintPrice(id));
  if (!G.sim) cur.ev = [...(cur.ev || []), { t: 'feint', id, bit: a && (a.t === 'slip' || a.t === 'roll') ? 1 : 0 }];   /* NARRATE7 */
  if (a && (a.t === 'slip' || a.t === 'roll')) { if (TUNE.feintOpen === 2) cur.feintPen = fi && TUNE.feintLatePen ? TUNE.feintLatePen : TUNE.feintPen; else cur.ans = { t: 'none', bit: 'feint' }; stat(G, 'feint_bit');
    say(G, `${G.f[k].n}'s ${CARDS[id].n} was a FEINT: ${G.f[o].n}'s ${a.t} goes on empty air`, { note: 1, k, feint: 1, id, bit: 1 }); }
  else { stat(G, 'feint_held'); say(G, `${G.f[k].n}'s ${CARDS[id].n} was a FEINT: ${G.f[o].n} did not bite`, { note: 1, k, feint: 1, id });
    if (TUNE.feintPunish && a && a.t === 'block') { const opts = payable(G, o).filter((x) => CARDS[x].w === 1).map((x) => ({ t: 'counter', id: x })); if (opts.length) { cur.feintPunish = 1; stat(G, 'feint_punish'); openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); } } } }   /* FEINT2: a held feint can be countered */
const kickedAlready = (G, k) => !!(TUNE.noKickAfterKick && G.cur && G.cur.thrown.some((t) => t.k === k && isKick(t.id)));   /* KICKFIGHT1: his press / counter cannot be a second kick */
const payable = (G, k, extra = 0) => punchesAt(G, k, dist(G)).filter((id) => CARDS[id].cost + extra <= G.f[k].st && !(G.kb && isKick(id) && kickedAlready(G, k))).sort((x, y) => dmgOf(G.f[k], CARDS[y]) * CARDS[y].hit - dmgOf(G.f[k], CARDS[x]) * CARDS[x].hit);
function openWindow(G, who, kind, opts) { G.cur.win = 1; G.win = { who, kind, opts }; G.phase = 'react'; stat(G, 'win_' + kind); return G; }

export function advance(G) { const cur = G.cur, k = cur.k, o = 1 - k;
  while (!G.over && !cur.ended) { const a = cur.ans;
    if (a.t === 'trade' && !cur.tradeDone && cur.i >= 1) { const next = cur.combo[cur.i]; if (!next || cur.tradeLate || CARDS[a.id].w <= CARDS[next].w) { tradePunch(G); continue; } cur.tradeLate = 1; }
    if (a.t === 'clinch' && !cur.clinchDone && (cur.i >= 1 || dist(G) <= 1)) { tryClinch(G); continue; }
    if (cur.i >= cur.combo.length) break;
    while (cur.mvDone <= cur.i) { for (const st of cur.mv[cur.mvDone]) midMove(G, k, st, 'mv_mid'); cur.mvDone++; }
    if (cur.feint && !cur.feintDone && cur.i === (cur.fi || 0)) { feintBeat(G); if (G.phase === 'react') return G; continue; }   /* FEINTANY1: an earlier window of this exchange leaves cur.win set - return only on the feint's own window;: the moves before the faked card come first (none before card 0) */
    const id = cur.combo[cur.i]; if (CARDS[id].cost > G.f[k].st) { if (!G.sim) cur.ev = [...(cur.ev || []), { t: 'cut', k }]; say(G, `${G.f[k].n} is too tired to go on`, { note: 1 }); break; }
    cur.i++; const res = punch(G, k, id, { def: a, first: cur.i === 1 }); if (G.over || cur.ended || cur.win) continue;
    const more = cur.i < cur.combo.length, fo = G.f[o];
    if ((res === 'slipped' && CARDS[id].w >= TUNE.counterMinW) || (res === 'jammed' && TUNE.jamCounter) || (TUNE.backCounter && res === 'short' && cur.ans && cur.ans.t === 'back')) {   /* backCounter (S590): he stepped back and the punch fell short - the same counter window as after a slip, with the punches that reach from where he now stands */ const sh = res === 'short', opts = payable(G, o).filter((x) => CARDS[x].w <= (sh ? Math.min(TUNE.counterW, TUNE.backCounter) : res === 'jammed' && TUNE.jamCounterW ? Math.min(TUNE.counterW, TUNE.jamCounterW) : TUNE.counterW) && !(TUNE.noKickSlipCounter && isKick(x))).map((x) => ({ t: 'counter', id: x, ...(sh ? { short: 1 } : {}) })); if (TUNE.slipEnd && !sh) cur.slipEnded = 1; if (opts.length) return openWindow(G, o, 'counter', [...opts, { t: 'stay' }]); if (cur.slipEnded) { cur.ended = 'slip'; if (more) say(G, `${fo.n} made him miss: the combination is over`, { note: 1 }); } }
    else if ((TUNE.hurtWin ? (res === 'hit' || res === 'crit') && CARDS[id].w >= 2 && (CARDS[id].zone === 'head' ? hurtHead(fo) : hurtBody(fo)) : res === 'crit' || cur.justHurt) && more) { const opts = [];
      if (fo.st >= 1 && !fo.broken && fo.gm > 0 && a.t !== 'cover') opts.push({ t: 'cover' }); if (dist(G) <= 2 && fo.st >= clinchCostOf(fo) && a.t !== 'clinch') opts.push({ t: 'clinch' });
      if (a.t !== 'trade') for (const x of payable(G, o).slice(0, 3)) opts.push({ t: 'fire', id: x });
      if (opts.length) return openWindow(G, o, 'hurt', [...opts, { t: 'keep' }]); } }
  if (!G.over && !cur.ended && !cur.win && cur.combo.length && (cur.broke || cur.madeHurt || cur.lastLead === 'crit')) { const opts = payable(G, k, TUNE.pressCost).map((x) => ({ t: 'press', id: x })); if (opts.length) return openWindow(G, k, 'press', [...opts, { t: 'bank' }]); }
  return finish(G); }

export function react(G, ch) { const w = G.win, cur = G.cur, c = w && w.opts.find((x) => same(x, ch)); if (G.phase !== 'react' || !c) throw new Error('illegal reaction ' + JSON.stringify(ch));
  const who = w.who, f = G.f[who]; G.win = null; G.phase = 'run'; if (!G.sim) stat(G, 're_' + c.t);
  if (c.t === 'counter') { G.f[cur.k].ctrR = (G.f[cur.k].ctrR || 0) + 1; say(G, `${f.n} counters`, { note: 1, k: who }); punch(G, who, c.id, c.short && !TUNE.backCrit ? {} : { counter: 1 }); cur.countered = 1; if (!cur.ended) cur.ended = 'counter'; }
  else if (c.t === 'cover') { f.st -= 1; cur.ans = { t: 'cover' }; say(G, `${f.n} covers up`, { note: 1, k: who }); }
  else if (c.t === 'clinch') { f.st -= clinchCostOf(f); cur.ans = { t: 'clinch' }; tryClinch(G); }
  else if (c.t === 'fire') { f.st -= CARDS[c.id].cost; cur.ans = { t: 'trade', id: c.id }; cur.tradeDone = 0; cur.tradeLate = 0; say(G, `${f.n} fires back`, { note: 1, k: who }); }
  else if (c.t === 'press') { say(G, `${f.n} presses`, { note: 1, k: who }); punch(G, who, c.id, { press: 1 }); if (!cur.ended) cur.ended = 'press'; }
  else if (c.t === 'bank') { f.st = Math.min(f.stMax, f.st + TUNE.bank); cur.ended = 'bank'; }
  if (cur.slipEnded && !cur.ended) { cur.ended = 'slip'; if (cur.i < cur.combo.length) say(G, `${f.n} made him miss: the combination is over`, { note: 1 }); }   /* slipEnd: he chose not to counter - it is over all the same */
  return advance(G); }

const STOPPED = new Set(['blocked', 'slipped', 'checked', 'jammed', 'short']);
/* LOCK2 heavyStop: his heaviest punch(es) of a combination of mixed weights were all stopped */
const heavyStopped = (cur, k) => { const th = cur.thrown.filter((t) => t.k === k && t.how !== 'counter'); if (th.length < 2) return false; const ws = th.map((t) => CARDS[t.id].w), mw = Math.max(...ws); return mw > Math.min(...ws) && th.filter((t) => CARDS[t.id].w === mw).every((t) => STOPPED.has(t.res)); };
function finish(G) { const cur = G.cur, k = cur.k, o = 1 - k, F = G.f, was = G.lead; let nl = k, why = 'he keeps it'; const cz = G.sim ? null : causeOf(G, cur);   /* NARRATE7: what decided the exchange, before the stamina ticks */
  if (cur.feint && cur.fi && !cur.feintDone) G.f[k].feintR = Math.max(0, (G.f[k].feintR || 0) - 1);   /* FEINTANY1: the exchange ended before his fake was shown - not paid, the once-a-round comes back */
  if (cur.kd >= 0) { nl = cur.kd; why = 'the knockdown'; } else if (cur.lastCrit >= 0 && !(TUNE.critKeep === 0 && cur.lastCrit === k)) { nl = cur.lastCrit; why = 'the critical hit'; }   /* LOCK2 critKeep */
  else if (cur.countered) { if (TUNE.counterLead) { nl = o; why = 'made him miss and countered'; } }
  else if (cur.slipEnded) { nl = o; why = 'he made him miss'; }
  else if (cur.ended === 'clinch') { if (TUNE.clinchLead) { const s = (i) => F[i].a.speed; nl = s(0) === s(1) ? k : s(0) > s(1) ? 0 : 1; why = 'the faster man after the break'; } }
  else if (TUNE.tradeLead && cur.landed[k] > 0 && cur.landed[o] > 0) { const a = cur.dmgX[k], b = cur.dmgX[o]; nl = b > a ? o : k; why = b > a ? 'his trade landed harder' : a > b ? 'his punches landed harder' : 'level trade: he keeps it'; }   /* FIGHT4FIX1 */
  else if (TUNE.breakLead && cur.broke) { nl = k; why = 'he broke the guard'; }
  else if (TUNE.shortLead && cur.combo.length && cur.thrown.filter((x) => x.k === k).every((x) => x.res === 'short')) { nl = o; why = 'he hit air'; }
  else if (cur.jabLead) { nl = o; why = 'his jab won it'; } else if (cur.heavyMiss && TUNE.heavyMiss) { nl = o; why = 'a missed heavy punch'; }
  else if (TUNE.heavyStop && cur.landed[k] > 0 && heavyStopped(cur, k)) { nl = o; why = 'his heaviest punch was stopped'; }   /* LOCK2 */
  else if (TUNE.leadMore && cur.combo.length) { const a = cur.landed[k], b = TUNE.leadMore > 1 ? cur.stopped + cur.landed[o] : cur.landed[o]; nl = a > b ? k : o; why = a > b ? (TUNE.leadMore > 1 ? 'more of his punches landed than were stopped' : 'he landed more') : a < b ? (TUNE.leadMore > 1 ? 'more were stopped than landed' : 'he landed more') : !a && cur.thrown.some((x) => x.k === k) && cur.thrown.every((x) => x.k !== k || x.res === 'short') ? 'he hit air' : 'level: it changes hands'; }   /* LOCK2 critic A: a combination that only fell short says so */
  else if (cur.landed[k] > 0) { nl = k; why = 'a clean punch landed'; } else if (cur.teepLanded) { nl = o; why = 'a teep does not keep the lead'; } else if (!cur.combo.length) { nl = o; why = 'he threw nothing'; }
  else if (TUNE.blockKeep && !cur.landed[o] && cur.stopped > 0 && cur.blocked === cur.stopped) { why = 'a block does not take the lead'; }   /* FIGHT4FIX1 */
  else if (cur.stopped > 0 || cur.landed[o] > 0) { nl = o; why = cur.stopped ? 'every punch was stopped' : 'the trade landed'; }
  if (TUNE.leadCap && nl === k && (F[k].ledRun || 0) + 1 >= TUNE.leadCap && cur.kd !== k && (TUNE.leadCapK || cur.lastCrit !== k)) { nl = o; why = 'he has led long enough'; }   /* LOCK2 leadCap */
  if (!G.sim && cur.combo.length) { const h = G.hab[k], th = cur.thrown.filter((t) => t.k === k).map((t) => t.id); h.count[cur.combo.length] = (h.count[cur.combo.length] || 0) + 1;
    th.forEach((id, i) => { const p = i ? th[i - 1] : '^'; h.follow[p] ||= {}; h.follow[p][id] = (h.follow[p][id] || 0) + 1; }); }
  if (cur.combo.length && cur.i >= cur.combo.length && cur.mvDone <= cur.combo.length && !G.over && (!cur.ended || cur.ended === 'press' || cur.ended === 'bank')) { for (const st of cur.mv[cur.combo.length]) midMove(G, k, st, 'mv_exit'); cur.mvDone = cur.combo.length + 1; }   /* the step after the last punch: lost when the combination was stopped, countered or tied up */
  if (TUNE.landBack && cur.landed[0] !== cur.landed[1] && !G.over) { const w = F[cur.landed[0] > cur.landed[1] ? 0 : 1]; w.st = Math.min(w.stMax, w.st + TUNE.landBack); }
  if (TUNE.walkThrough && F[o].style === 'press' && (TUNE.walkThrough > 1 ? cur.blocked >= cur.combo.length : cur.blocked) && cur.blocked && dist(G) > 1 && cur.ended !== 'clinch' && !G.over) { move(G, o, 'in'); say(G, `${F[o].n} walks through it - ${RANGE_N[dist(G)]}`, { step: 'in', k: o, note: 1 }); }
  if (G.over) { G.phase = 'over'; G.cur = null; return G; }
  syFinish(G, cur);   /* SYNERGY1B: the marks of a man who landed nothing */
  if ((TUNE.slipTire || TUNE.slipDull) && cur.ans0) F[o].slipRun = cur.ans0 === 'slip' || cur.ans0 === 'roll' ? (F[o].slipRun || 0) + 1 : 0;
  if (cdOn() || TUNE.cdAns) for (const i of [0, 1]) { const f = F[i], cd = {}, cdA = {};   /* COOLDOWN1: the clocks tick, then what was used this exchange starts its own (new objects: the look-ahead copies a fighter shallowly) */
    for (const id in f.cd || {}) if (f.cd[id] > 1) cd[id] = f.cd[id] - 1; for (const a in f.cdA || {}) if (f.cdA[a] > 1) cdA[a] = f.cdA[a] - 1;
    if (cdOn()) for (const t of cur.thrown) if (t.k === i) { const n = cdFor(f, t.id, t.how); if (n > 0) cd[t.id] = Math.max(cd[t.id] || 0, n); }
    if (TUNE.cdAns && i === o && cur.ans0 && cur.ans0 !== 'none' && cur.ans0 !== 'trade') cdA[cur.ans0] = TUNE.cdAns;
    f.cd = cd; f.cdA = cdA; }
  for (const f of F) { f.st = Math.max(0, Math.min(f.stMax, f.st + TUNE.stBack + breathNow(G, f) - (hurtBody(f) ? 1 : 0)));   /* floored (S588, found by Arena: stBack 0 + a hurt body took it to -1 and no plan was legal) */ if (f.broken) { f.broken--; if (!f.broken) f.gm = TUNE.breakBack; } else f.gm = Math.min(TUNE.gmax, f.gm + TUNE.regen); }
  if (TUNE.genTie) { for (const i of [0, 1]) { let g = onRopes(G, 1 - i) ? TUNE.genRopes : 0; if (i === k && G.d0 !== undefined && dist(G) < G.d0) g += TUNE.genPush; if (g) F[i].genR = (F[i].genR || 0) + g; } }   /* CARDS2: ring generalship */
  if (TUNE.leadCap) { F[k].ledRun = (F[k].ledRun || 0) + 1; F[o].ledRun = 0; }   /* LOCK2: exchanges led in a row */
  G.lead = nl; F[0].leadStreak = nl === 0 ? F[0].leadStreak + 1 : 0; F[1].leadStreak = nl === 1 ? F[1].leadStreak + 1 : 0;   /* leadCrit (S589): the lead he holds carries into the next exchange */ if (nl !== was) stat(G, 'leadChange'); stat(G, 'exch'); say(G, `${F[nl].n} has the lead (${why})`, { lead: nl, why, was, lk: k, left: cur.combo.slice(cur.i), ended: cur.ended, ...(cz ? { cause: cz } : {}) }); G.ex++; G.cur = null; G.phase = 'lead'; G.newEx = 1;
  if (G.ex >= TUNE.exch) { const r = G.roundDealt, q = G.kdR; let w, cw = TUNE.judge > 1 ? 'points' : TUNE.judge ? 'clean punches' : 'damage';
    if (q[0] !== q[1]) { w = q[0] > q[1] ? 0 : 1; cw = 'the knockdown'; }
    else if (TUNE.genTie && Math.abs(r[0] - r[1]) <= TUNE.genClose) {   /* CARDS2: level (or inside genClose) goes to the other three criteria, in the judges' order */
      const gn = [F[0].genR || 0, F[1].genR || 0], ag = [(F[0].aggR || 0) - TUNE.aggrHold * (F[0].clR || 0), (F[1].aggR || 0) - TUNE.aggrHold * (F[1].clR || 0)];
      if (gn[0] !== gn[1]) { w = gn[0] > gn[1] ? 0 : 1; cw = 'ring generalship'; }
      else if (ag[0] !== ag[1]) { w = ag[0] > ag[1] ? 0 : 1; cw = 'effective aggression'; }
      else if (r[0] !== r[1]) { w = r[0] > r[1] ? 0 : 1; cw = 'the closer work'; }
      else w = -1; }
    else if (r[0] === r[1]) w = -1; else w = r[0] > r[1] ? 0 : 1;
    const wideHit = TUNE.wide && w >= 0 && Math.abs(r[0] - r[1]) >= TUNE.wide && (!TUNE.wideRatio || r[1 - w] < (r[w] * TUNE.wideRatio) / 100);
    const gap = w >= 0 ? Math.abs(q[0] - q[1]) + (wideHit ? 1 : 0) : 0;
    if (w < 0) { G.score[0] += 10; G.score[1] += 10; } else { G.score[w] += 10; G.score[1 - w] += 9 - Math.min(2, gap); }
    if (G.dedR) { for (const i of [0, 1]) G.score[i] -= G.dedR[i]; G.dedR = [0, 0]; }   /* CLINCH2 holdWarn: points taken for holding */
    G.ex = TUNE.exch - 1; say(G, `END OF ROUND ${G.round}: ${w < 0 ? 'level 10-10' : `${F[w].n} 10-${9 - Math.min(2, gap)}${TUNE.genTie ? ` on ${cw}` : ''}`} (${TUNE.judge > 1 ? 'points' : TUNE.judge ? 'clean punches' : 'damage'} ${r[0]} v ${r[1]}${TUNE.genTie ? ` | ring ${F[0].genR || 0}-${F[1].genR || 0} | aggression ${F[0].aggR || 0}-${F[1].aggR || 0}` : ''}) - cards ${G.score[0]}-${G.score[1]}`, { round: 1 });
    if (G.round < TUNE.rounds) { syBell(G); G.rlPrev = G.rl; G.rl = [[], []]; G.roundDealt = [0, 0]; G.kdR = [0, 0]; G.ex = 0; }   /* the last round keeps its numbers on the screen under the result */
    if (G.round >= TUNE.rounds) { G.over = true; G.phase = 'over'; G.winner = G.score[0] === G.score[1] ? -1 : G.score[0] > G.score[1] ? 0 : 1; G.how = 'the judges';
      if (G.winner < 0 && TUNE.tie > 1 && G.pts[0] !== G.pts[1]) { G.winner = G.pts[0] > G.pts[1] ? 0 : 1; G.how = `the judges (level on rounds: more ${TUNE.judge > 1 ? 'points' : 'clean punches'} over the bout)`; }
      if (G.winner < 0 && TUNE.tie && F[0].dealt !== F[1].dealt) { G.winner = F[0].dealt > F[1].dealt ? 0 : 1; G.how = 'the judges (level on rounds: more damage done)'; }
      say(G, G.winner < 0 ? 'A draw' : `${F[G.winner].n} wins by ${G.how}`, { end: 1 }); return G; }
    G.round++; G.x = startX(); for (const f of F) { if (f.feintR) f.feintR = 0; if (f.ctrR) f.ctrR = 0; if (f.breathR) f.breathR = 0; if (f.cd || f.cdA) { f.cd = {}; f.cdA = {}; } if (f.slipRun) f.slipRun = 0; if (f.ledRun) f.ledRun = 0; if (f.genR) f.genR = 0; if (f.aggR) f.aggR = 0; f.gm = TUNE.gmax; f.broken = 0; f.covered = 0; f.clR = 0; f.st = Math.min(f.stMax, f.st + TUNE.stRound + TUNE.stRoundC * f.a.cardio); }
    if (TUNE.corner) { G.cornerDone = [null, null]; for (const k of [0, 1]) if (!(G.askCorner && G.askCorner[k])) doCorner(G, k, (G.cornerOf && G.cornerOf[k] ? G.cornerOf[k] : cornerAuto)(G, k)); if (G.cornerDone.includes(null)) G.phase = 'corner'; } }
  return G; }
// THE CORNER (S590, switch corner): one thing between rounds. What each pick gives is on its card; the other man's pick is shown when the round starts.
export const CORNER = { legs: 'Legs', body: 'Body', cut: 'Head' };
export const cornerGives = (f, pick) => (pick === 'legs' ? Math.min(TUNE.cornerSt, f.stMax - f.st) : pick === 'body' ? Math.min(TUNE.cornerBody, f.bodyMax - f.body) : pick === 'cut' ? Math.min(TUNE.cornerHead, f.headMax - f.head) : 0);
export const startX = () => [START_X[0], START_X[0] + TUNE.startD];   /* where each man stands at the bell */
export const breathNow = (G, f) => (f.breathR && (!TUNE.cornerBreathN || G.ex <= TUNE.cornerBreathN) ? f.breathR : 0);   /* the body pick's breath this exchange (G.ex counts from 0) */
export function cornerAuto(G, k) { const f = G.f[k]; if (hurtLegs(f) && !hurtHead(f)) return 'legs';   /* KICKFIGHT1: his legs first when they are hurt */
  /* CORNER3 (S595): a hurt head first; legs when he is low; else the most points back, a stamina point worth half a point of head or body (as the bots price it) */
  if (TUNE.cornerSmart && TUNE.cornerBreath) { if (hurtHead(f)) return 'cut'; if (f.st <= (TUNE.cornerLow / 100) * f.stMax) return 'legs';
    const vL = 0.5 * cornerGives(f, 'legs'), vB = cornerGives(f, 'body') + 0.5 * TUNE.cornerBreath * (TUNE.cornerBreathN || TUNE.exch) * TUNE.cornerSmart / 10, vC = cornerGives(f, 'cut') * (hurtBody(f) ? 0.5 : 1);
    return vB >= vC && vB >= vL ? 'body' : vC >= vL ? 'cut' : 'legs'; }
  return hurtHead(f) ? 'cut' : hurtBody(f) ? 'body' : f.st <= 0.6 * f.stMax ? 'legs' : (f.headMax - f.head) / f.headMax >= (f.bodyMax - f.body) / f.bodyMax ? 'cut' : 'body'; }
function doCorner(G, k, pick) { const f = G.f[k], n = cornerGives(f, pick); if (!(pick in CORNER)) throw new Error('corner pick ' + pick); if (pick === 'legs') { f.st += n; if (f.legsMax && TUNE.cornerLegs) { const l = Math.min(TUNE.cornerLegs, f.legsMax - f.legs); f.legs += l; f.legsBack = l; if (f.lowN) f.lowN--; } } else if (pick === 'body') { f.body += n; if (TUNE.cornerBreath) f.breathR = TUNE.cornerBreath; } else f.head += n;
  G.cornerDone = G.cornerDone.map((x, i) => (i === k ? pick : x)); stat(G, 'corner_' + pick); say(G, `${f.n}'s corner: ${pick === 'legs' ? `his legs, +${n} stamina${f.legsMax && TUNE.cornerLegs ? `, legs +${f.legsBack || 0}` : ''}` : pick === 'body' ? `his body, +${n}` : `his head, +${n}`}`, { corner: k, pick, n }); }
export function setCorner(G, k, pick) { if (G.phase !== 'corner' || G.cornerDone[k] !== null) throw new Error('no corner pick open'); doCorner(G, k, pick); if (!G.cornerDone.includes(null)) G.phase = 'lead'; return G; }
