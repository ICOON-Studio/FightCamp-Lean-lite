// TRAINING (S582, owner: "you take an athlete who has no knowledge of moves only physical attributes and you train them by
// assigning points for example to each attack, movement or defence move to train them, starting with the basic moves
// available only (movement cards and basic attack and defence)"; "build training"). Pure rules, no page code.
// Each move has a LEVEL 0-4: 1 = learned (1 copy in the deck), 2-3 = more copies (drawn more often), 4 = sharpened
// (punches +1 damage). Raising a level costs the NEW level in points (learn 1, then 2, 3, 4). An attribute +1 costs 3
// (max 9). Steps and guards are always there (core2_rules HANDS / FEET) and are not trained.
import { CARDS } from './core_rules.mjs';
export const POINTS_A_WEEK = 3, ATTR_COST = 3, ATTR_MAX = 9, LEVEL_MAX = 4;
export const ATTRS = ['power', 'speed', 'chin', 'body', 'cardio'];
export const BUILDS = {   /* the athlete you start with: same total (26), different bodies */
  lean: { n: 'Lean', a: { power: 4, speed: 7, chin: 5, body: 4, cardio: 6 } },
  strong: { n: 'Strong', a: { power: 7, speed: 4, chin: 6, body: 5, cardio: 4 } },
  even: { n: 'Even', a: { power: 5, speed: 5, chin: 6, body: 5, cardio: 5 } },
};
export const START = { jab: 3, cross: 2, bjab: 3 };   /* the basics (BASICS_TEST_S582: the untrained fight already works) */
export const TRAINABLE = ['jab', 'cross', 'bjab', 'hook', 'rhook', 'bhook', 'upper', 'over', 'slip', 'roll', 'feint', 'walkin', 'circle', 'cutoff'];
export const levelCost = (lv) => lv + 1;   /* cost to go from lv to lv + 1 */
export const canSharpen = (id) => CARDS[id].t === 'S';

export function newAthlete(build = 'even', name = 'You') { return { n: name, build, a: { ...BUILDS[build].a }, lv: { ...START }, points: 0, week: 0, record: [0, 0, 0] }; }
export function weekPasses(A) { A.week++; A.points += POINTS_A_WEEK; }

// why a move cannot be raised now ('' = it can)
export function whyNotMove(A, id) { const lv = A.lv[id] || 0; if (lv >= LEVEL_MAX) return 'already at the top level';
  if (lv === 3 && !canSharpen(id)) return 'level 3 is the top for this move'; if (A.points < levelCost(lv)) return `needs ${levelCost(lv)} points`; return ''; }
export function whyNotAttr(A, k) { if (A.a[k] >= ATTR_MAX) return `${ATTR_MAX} is the top`; if (A.points < ATTR_COST) return `needs ${ATTR_COST} points`; return ''; }
export function raiseMove(A, id) { const w = whyNotMove(A, id); if (w) return w; A.points -= levelCost(A.lv[id] || 0); A.lv[id] = (A.lv[id] || 0) + 1; return ''; }
export function raiseAttr(A, k) { const w = whyNotAttr(A, k); if (w) return w; A.points -= ATTR_COST; A.a[k]++; return ''; }

// the fighter the bout engine (core2_rules newGame) takes
export function toFighter(A) { const deck = [], sharp = {};
  for (const [id, lv] of Object.entries(A.lv)) { for (let i = 0; i < Math.min(3, lv); i++) deck.push(id); if (lv >= 4) sharp[id] = 1; }
  const n = (id) => A.lv[id] || 0, press = n('walkin') + n('cutoff') + n('hook') + n('rhook') + n('bhook') + n('upper') + n('over'), read = n('slip') + n('roll');
  const style = press >= read + 3 ? 'press' : read >= 3 ? 'counter' : 'out';   /* only the bot's range preference reads it */
  return { id: 'you', n: A.n, style, a: { ...A.a }, deck, sharp }; }
