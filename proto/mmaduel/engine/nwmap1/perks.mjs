// NWMAP1 item 5 (S615): 25 threshold perks as abilities — one per five points of an attribute at
// 10/15/20/20/25/30, one line each (docs/nwmap1/perks.md). Off unless rules.nwMapPerk = { fighterId:
// { POW10: 1, ... } } (load1.mjs writes it from the build's attributes); absent, hooks.mjs's perk
// paths never run and the bout log stays byte-identical.
export const THRESH = [10, 15, 20, 25, 30];
export const PERKS = [
  // POWER (damage)
  { code: 'POW10', attr: 'POW', line: 'Heavy hands: the first strike he lands each round +1 damage.' },
  { code: 'POW15', attr: 'POW', line: 'Wobble: a landed head hit of 3+ damage also takes 1 breath off him.' },
  { code: 'POW20', attr: 'POW', line: 'Finisher: a strike that lands on a rattled head +1 damage, once a round.' },
  { code: 'POW25', attr: 'POW', line: 'Body snatcher: the first body strike he lands each round takes 1 breath off him.' },
  { code: 'POW30', attr: 'POW', line: 'Rattler: the first time in the bout he rattles an opponent, +2 Momentum and 1 breath back.' },
  // SPEED (to-hit / tempo)
  { code: 'SPD10', attr: 'SPD', line: 'Quick start: his FAST strikes +1 hit in round 1.' },
  { code: 'SPD15', attr: 'SPD', line: 'Slip and go: a FULL evade, parry or frame gives him 1 breath back, once a round.' },
  { code: 'SPD20', attr: 'SPD', line: 'Initiative: he opens rounds 2 and 3 (if both have it, the coin stands).' },
  { code: 'SPD25', attr: 'SPD', line: 'Clean counter: the first FULL answer each round gives him +1 Momentum.' },
  { code: 'SPD30', attr: 'SPD', line: 'Fast answers: his answers cost 1 less breath.' },
  // TECHNIQUE (control)
  { code: 'TEC10', attr: 'TEC', line: 'Level change: his takedowns +1 control in round 1.' },
  { code: 'TEC15', attr: 'TEC', line: 'Fresh legs: his takedowns +1 control while his breath is 6 or more.' },
  { code: 'TEC20', attr: 'TEC', line: 'Chain wrestling: his takedowns and clinch entries cost 1 less breath.' },
  { code: 'TEC25', attr: 'TEC', line: 'Top pressure: ending his turn on top +1 Momentum, once a round.' },
  { code: 'TEC30', attr: 'TEC', line: 'Trapper: his submissions +1 control on a winded or gassed man.' },
  // FIGHT IQ (answers / Reads)
  { code: 'IQ10', attr: 'IQ', line: 'Counter sense: a FULL answer gives him +1 Momentum, once a round.' },
  { code: 'IQ15', attr: 'IQ', line: 'Two Reads: he starts the bout with 2 Reads.' },
  { code: 'IQ20', attr: 'IQ', line: 'Cool head: being rattled takes nothing off his hits.' },
  { code: 'IQ25', attr: 'IQ', line: 'Clean hands: answer cards in hand do not count toward the hand limit (2 at most).' },
  { code: 'IQ30', attr: 'IQ', line: 'Deep read: he starts the bout with 3 Reads (the cap).' },
  // CONDITIONING (breath)
  { code: 'COND10', attr: 'COND', line: 'Second lungs: +2 breath at every bell.' },
  { code: 'COND15', attr: 'COND', line: 'Second breath: a turn that starts on 0-1 breath gets 1 more back.' },
  { code: 'COND20', attr: 'COND', line: '1-breath floor: he never recovers less than 1 breath a turn.' },
  { code: 'COND25', attr: 'COND', line: 'Second wind: once a bout, the first time he is gassed it clears (fatigue to 1) and he gets 2 breath.' },
  { code: 'COND30', attr: 'COND', line: 'Deep water: being gassed costs him no breath at recovery.' },
];
export const CODES = PERKS.map((p) => p.code);
export const thresholdOf = (code) => parseInt(code.replace(/[A-Z]/g, ''), 10);
// what a build owns: every perk whose threshold its raw attribute has reached
export function ownedOf(attrs) {
  const o = {};
  for (const p of PERKS) if (attrs && attrs[p.attr] >= thresholdOf(p.code)) o[p.code] = 1;
  return o;
}
