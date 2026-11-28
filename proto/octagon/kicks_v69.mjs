// KICKS on v6.9 (S576). The owner's answers (asked in chat, S576, as S575 asked about Pressure):
//   how the kickboxer wins the range fight: "Kick then punch" - a kick that lands opens a punch the same exchange;
//   the shot he fears: "Body kick drain" - the round kick to the body takes stamina;
//   what a kick costs him: "Bad inside" - at Close his kicks do nothing;
//   the boxer's fair answer: "Check the low kick" - lift the leg, the kicker hurts his own shin.
// CALL (ours, where his answers are silent): the numbers below, the Push Kick (the kickboxer's way back out to his range),
// the HOBBLED status (three landed low kicks or checked kicks: -1 speed for the rest of the round), the check answering the
// round kicks too (a real check stops a body kick as well as a low kick), and the two kickboxers.
// Use: after useV6(): useKicks(). Engine hooks are all behind TUNE.kicks (engine.mjs, 'S576 kicks').
import { CARDS, PROFILES, TUNE } from './engine.mjs';
import { POOL, STYLES, profileOf } from './fighters_v4.mjs';

export const KICK_CARDS = {
  lowk:   { id: 'KICK-01', n: 'Low Kick', type: 'A', spd: 7, st: 1, legal: ['long', 'mid'], zone: 'body', dmg: 1, kick: 1, low: 1, chain: 1, t: 'Long or Mid (no kick works at Close; +1 speed at Long). 1 to his lead leg; LEGS +1 - at 3 he is HOBBLED (-1 speed the rest of the round). A kick that lands opens ONE punch: add then=<punch>, no Lead needed; from Long you step in behind it. A CHECKED kick hurts your own shin.' },
  bodyk:  { id: 'KICK-02', n: 'Round Kick to the Body', type: 'A', spd: 5, st: 2, legal: ['long', 'mid'], zone: 'body', dmg: 3, kick: 1, drain: 2, capCut: 1, chain: 1, t: 'Long or Mid (no kick works at Close; +1 speed at Long). 3 to the body; on a clean hit it DRAINS him: -2 stamina and his maximum stamina -1. A kick that lands opens ONE punch: add then=<punch>, no Lead needed; from Long you step in behind it. A CHECKED kick hurts your own shin.' },
  teep:   { id: 'KICK-03', n: 'Push Kick', type: 'A', spd: 8, st: 1, legal: ['mid'], zone: 'body', dmg: 1, kick: 1, push: 1, post: -1, t: 'Mid. 1 to the body and it pushes him back out to Long - the kickboxer’s way back to his range. Opens no punch. A check does not catch it.' },
  checkk: { id: 'KICK-04', n: 'Check the Kick', type: 'C', spd: 9, st: 1, legal: ['long', 'mid'], dmg: 2, answers: 'kick', hurtZone: 'body', shin: 1, reactive: 0, virtual: 1, t: 'ALWAYS THERE for a boxer against a kickboxer, Long or Mid. REACTIVE counter: answers a Low Kick or a Round Kick - it misses him, the kicker’s shin takes 2 (his body) and his LEGS +1, you take the Lead. A WHIFF costs 2 stamina more (S576: the cup checked 8 times a bout for free). It does not catch the Push Kick. Twice a round (S577).' },
};
// 20 cards; only two Close punches - his weakness inside (owner: 'Bad inside')
export const KICK_DECK = { lowk: 3, bodyk: 3, teep: 2, jab: 2, cross3: 2, lhook3: 1, liver3: 1, twitch: 1, guard: 2, circle3: 1, read3: 1, breath: 1 };
// two middleweight kickboxers, 42 points each (fictional)
export const KICK_POOL = {
  shin:   { n: 'Nok "Shin" Saetang', style: 'kick', cls: 'middle', a: { power: 6, speed: 6, reach: 8, chin: 5, body: 6, cardio: 7, iq: 4 }, shape: 'long legs, kicks all night' },
  scythe: { n: 'Dara "Scythe" Okoye', style: 'kick', cls: 'middle', a: { power: 7, speed: 6, reach: 7, chin: 6, body: 5, cardio: 6, iq: 5 }, shape: 'the body kick that folds you' },
};

export function useKicks(o = {}) {   /* o: numbers to try on the bots - drain, bodyDmg, bodySpd, lowDmg, checkDmg (pool_sim k.<name>=) */
  Object.assign(CARDS, KICK_CARDS);
  if (o.drain !== undefined) CARDS.bodyk = { ...CARDS.bodyk, drain: +o.drain }; if (o.bodyDmg !== undefined) CARDS.bodyk = { ...CARDS.bodyk, dmg: +o.bodyDmg }; if (o.bodySpd !== undefined) CARDS.bodyk = { ...CARDS.bodyk, spd: +o.bodySpd }; if (o.cap !== undefined) CARDS.bodyk = { ...CARDS.bodyk, capCut: +o.cap }; if (o.lowDmg !== undefined) CARDS.lowk = { ...CARDS.lowk, dmg: +o.lowDmg }; if (o.checkSt !== undefined) CARDS.checkk = { ...CARDS.checkk, st: +o.checkSt }; if (+o.checkOnce) TUNE.checkOnce = +o.checkOnce; if (+o.checkLow) CARDS.checkk = { ...CARDS.checkk, answers: 'lowkick' }; if (o.checkWhiff === '0') CARDS.checkk = { ...CARDS.checkk, reactive: 1 };   /* S576 checkWhiff ON by default (cup r25K: Dola, Ziva x2 - the free check deleted the kicker's plan); checkLow (his words, the low kick only) put the kickboxers at 80-85%: OFF (s576/grid2.txt) */ if (o.checkDmg !== undefined) CARDS.checkk = { ...CARDS.checkk, dmg: +o.checkDmg };
  STYLES.kick = { n: 'Kickboxer', deck: () => KICK_DECK };
  Object.assign(POOL, KICK_POOL);
  for (const id of Object.keys(KICK_POOL)) PROFILES[id] = profileOf(id);
  TUNE.kicks = 1; TUNE.kickLong = 1; if (o.checkOnce === undefined) TUNE.checkOnce = 2;   /* S577 checkOnce 2 (cup r25K + r26K, every seat: Check the Kick too strong - free, always there): twice a round; bots 43-56%, checks 0.91 -> 0.54 a bout (s577/kickcheck.txt); once a round put Shin at 60-62% */   /* kickLong (cup r25K, Claude + Ziva: Kickboxer 3, every kick lost the race to the paw jab at Long): kicks +1 speed at Long - bots 43-58%, kickboxers 45-52% (s576/grid1.txt); pawNoCut measured OFF (cuts 1.34 -> 0.23 a bout) */
}
export const KICKHELP = " KICKS (S576, the owner's answers): a KICKBOXER kicks at Long or Mid - no kick works at Close (his weakness inside); his kicks are +1 speed at Long (legs reach further than arms). The LOW KICK builds up his legs: 3 landed = HOBBLED, -1 speed the rest of the round. The ROUND KICK TO THE BODY drains: -2 stamina and his maximum stamina -1. A kick that LANDS opens ONE punch the same exchange - add then=<punch>, no Lead needed; from Long the kicker steps in to Mid behind it. The PUSH KICK pushes him back out to Long and opens nothing. A BOXER against a kickboxer always has CHECK THE KICK (checkk): it answers a Low Kick or a Round Kick - the kick misses, the kicker's shin takes 2 and his legs +1, the boxer takes the Lead; a check that misses costs the boxer 2 stamina more. S577: CHECK THE KICK can be used TWICE A ROUND, no more.";
