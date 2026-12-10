// ANSWERROW1 loader: an arm name is KD20 parts (CTL, BRM = TEST 2.0's knockdowns, FLR, BRE, SND ...) + this probe's parts, joined by +:
//   AR  answers row of 3          TR  the paid trade (1 point: put back up to 2, draw 2)     BA  one basic action per position
//   D2  two answers every turn, the second for 1 breath (no Read needed)                    RB  a quiet turn gives +1 breath
//   RS  each strike's best range +1 to hit, -1 at its other ranges
// e.g. CTL+AR+TR (LIVE 1.9 + AR + TR), FLR+BRE+AR, BRM+AR (TEST 2.0 + AR). LIVE 1.9 / TEST 2.0 files are never touched.
import { loadK20 } from '../kd20/load_k20.mjs';
import { PARTS as KD } from '../kd20/arms_k20.mjs';
export const PARTS = {
  AR: { ansRow: 3 },
  TR: { trade: { ap: 1, put: 2, draw: 2 } },
  BA: { tieUp: 1 },
  D2: { answer2Read: 0, answer2Cost: 1 },
  RB: { restBreath: 1 },
  RS: { rangeSweet: 1 },
};
export const BOTTOM = ['OPEN_GUARD_BOTTOM', 'CLOSED_GUARD_BOTTOM', 'HALF_GUARD_BOTTOM', 'SIDE_CONTROL_BOTTOM', 'MOUNT_BOTTOM', 'BACK_CONTROL_BOTTOM'];
// BA: three basics, each legal in exactly one place, priced as the existing basics (1 point, 1 breath)
export function addBasics(C) {
  const gp = C.cards.guard_pass, fo = C.cards.focus, rd = C.cards.reset_distance;
  C.cards.pass_basic = { ...gp, id: 'pass_basic', name: 'Basic Pass', basic: true, ap: 1, sta: 1, cost_ap: 1, cost_stamina: 1, control: 1, src: 'ANSWERROW1 BA: on top in his guard, try to pass' };
  C.cards.tie_up_basic = { ...fo, id: 'tie_up_basic', name: 'Tie Him Up', basic: true, once_act: false, effect_id: 'TIE_UP', amount: 1, source_positions: BOTTOM.slice(), control_side: 'BOTTOM', src: 'ANSWERROW1 BA: underneath, his ground strikes next turn -1 to hit' };
  C.cards.step_off_basic = { ...rd, id: 'step_off_basic', name: 'Step Off', basic: true, ranges: ['MID'], legal_ranges: ['MID'], sta: 1, cost_stamina: 1, src: 'ANSWERROW1 BA: at the wrong range, step out to LONG for 1 breath' };
  C.basics = C.basics.concat(['pass_basic', 'tie_up_basic', 'step_off_basic']);
}
export function loadAR1(name) {
  const ps = name.split('+'), kd = ps.filter((p) => p in KD), mine = ps.filter((p) => !(p in KD));
  for (const p of mine) if (!PARTS[p]) throw new Error('no ANSWERROW1 arm part ' + p);
  const C = loadK20(kd.length ? kd.join('+') : 'CTL');
  C.rules = { ...C.rules };
  for (const p of mine) Object.assign(C.rules, PARTS[p]);
  if (mine.includes('BA')) addBasics(C);
  return C;
}
