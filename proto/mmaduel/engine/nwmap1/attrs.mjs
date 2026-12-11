// NWMAP1 (S615) the owner's five attributes and the fold into the engine's eight stats — Claude's
// five changes: five attributes 5-30 at levels 1-20 (3 points a level above the fitted floor 9,
// level 1 = all 9s), to-hit off Fight IQ, every point counts (fine channels on the raw attributes),
// damage/breath step only at multiples of 5 (the fold).
// Off unless rules.nwMap is set by load1.mjs; absent, every hook in hooks.mjs returns today's number.
export const ATTRS = ['POW', 'SPD', 'TEC', 'IQ', 'COND'];
// Arm T2 (only if T1 fails bar (a)): six attributes — Technique splits into WRE / GND
export const ATTRS_T2 = ['POW', 'SPD', 'WRE', 'GND', 'IQ', 'COND'];
export const FLOOR = 9; // the fitted floor: the four presets are legal at level 20 (budget = 102)
export const POINTS = 3;
export const budget = (level) => 5 * FLOOR + POINTS * (level - 1); // L1 = 45 (all 9s), L20 = 102
export const budgetOf = (keys, level) => keys.length * FLOOR + POINTS * (level - 1);
export const legalLevel = (lv) => Number.isInteger(lv) && lv >= 1 && lv <= 20;
export const legalAttr = (v) => Number.isFinite(v) && v >= FLOOR && v <= 30;
export const keysOf = (b) => (b && b.t2 ? ATTRS_T2 : ATTRS);
export const placedOf = (attrs, keys = ATTRS) => keys.reduce((n, k) => n + (attrs[k] - FLOOR), 0);
// tree points on the same budget (NWGREY4's one budget): L1-8 have none, L20 has 8
export const kMax = (level) => Math.min(8, Math.floor(level / 2));
export const legalBuild = (b) => {
  if (!b || !legalLevel(b.level) || !b.attrs) return false;
  const keys = keysOf(b);
  return keys.every((k) => legalAttr(b.attrs[k])) && treeCost(b.tree) <= kMax(b.level) &&
    placedOf(b.attrs, keys) + treeCost(b.tree) <= budgetOf(keys, b.level);
};

// the fold: an attribute becomes an engine stat at multiples of 5 (clamped to the engine's 0-5 bars).
// accuracy = Power (the crit/accuracy stat keeps reading Power; to-hit itself moved to the channels).
// The keys are the engine's stat names (content_v19's fighter.stats).
export function fold(b) {
  const x = (v) => Math.max(0, Math.min(5, Math.floor(v / 5)));
  return { power: x(b.POW), speed: x(b.SPD), accuracy: x(b.POW), wrestling: x(b.TEC), grappling: x(b.TEC), defense: x(b.IQ), cardio: x(b.COND), composure: x(b.IQ) };
}

// The fine channels: to-hit / works / answers read the raw attributes (never Fight IQ on to-hit),
// ~1.4% an attribute point (7% a score on to-hit, 6% on works, 10% on answers). The engine parts
// they replace: to-hit 3*floor(POW/5)+pmod(floor(SPD/5)) both sides; works floor(TEC/5)+pmod(floor(POW/5));
// answers (strength+)stat+pmod((strength)composure). Baselines are absolute levels only — they cancel
// in every margin, so the odds move on the weights.
export const CH = { hit: [0.2, -5], work: [7 / 30, -4.5], rx: [0.14, -2.5] };
export const fine = (kind, prim, sec) => CH[kind][0] * (prim + sec) - CH[kind][1];
export const pmod = (x) => Math.floor((x - 3) / 2);

// Which attribute pair scales a card (docs/nwmap1/scaling.md): Boxing strikes SPD/POW, Kick
// POW/SPD, MMA (BJJ's) strikes POW/TEC, Wrestling takedowns POW/TEC, wrestling ground and subs
// TEC/POW, BJJ's takedowns/ground/subs TEC/IQ, clinch entries POW/TEC.
export const ROWS = {
  boxing: ['SPD', 'POW'], kick: ['POW', 'SPD'], mma: ['POW', 'TEC'],
  td_w: ['POW', 'TEC'], td_b: ['TEC', 'IQ'],
  gr_w: ['TEC', 'POW'], gr_b: ['TEC', 'IQ'],
  sub_w: ['TEC', 'POW'], sub_b: ['TEC', 'IQ'],
  clinch: ['POW', 'TEC'],
};
// a fighter's answer row: Fight IQ + his own discipline's strike secondary (the arts as
// content_v19 names them: BOXING / DUTCH_KICKBOXING / FREESTYLE / BJJ)
export const SECONDARY = { BOXING: 'SPD', DUTCH_KICKBOXING: 'POW', FREESTYLE: 'TEC', BJJ: 'TEC' };
export const ANS = (art) => ['IQ', SECONDARY[art] || 'TEC'];
export function rowOf(c, art) {
  switch (c.kind) {
    case 'STRIKE': return art === 'BOXING' ? ROWS.boxing : art === 'DUTCH_KICKBOXING' ? ROWS.kick : ROWS.mma;
    case 'TAKEDOWN': return art === 'BJJ' ? ROWS.td_b : ROWS.td_w;
    case 'GROUND': case 'FOLLOW': case 'PULL_GUARD': return art === 'BJJ' ? ROWS.gr_b : ROWS.gr_w;
    case 'SUB': return art === 'BJJ' ? ROWS.sub_b : ROWS.sub_w;
    case 'CLINCH': return ROWS.clinch;
    default: return null; // ESCAPE / STANDUP / CAGE / FEINT: no discipline row — the source pair
  }
}
// the defender's passive side of to-hit mirrors the attack's row (physical defence, never Fight IQ)
export const sum = (b, row) => b[row[0]] + b[row[1]];

// grids: every legal attribute spread of an art at exactly `placed` points (caps 30, floor 9),
// and uniform draws for the search screens.
import { treeCost } from '../nwgrey4/tree4.mjs'; // NWGREY4's pure cost table (1 a node, 2 a capstone)
export { treeCost };
export function gridOf(placed, caps = {}) {
  const out = [], rec = (i, b, left) => {
    if (i === ATTRS.length) { if (!left) out.push({ ...b }); return; }
    const k = ATTRS[i], hi = Math.min(30, FLOOR + (caps[k] == null ? 21 : caps[k]));
    for (let v = FLOOR; v <= hi && v - FLOOR <= left; v++) { b[k] = v; rec(i + 1, b, left - (v - FLOOR)); }
  };
  rec(0, {}, placed);
  return out;
}
export function drawAttrs(placed, rng = Math.random) {
  // a uniform composition of `placed` into the five attributes (each 0..21 above the floor)
  const b = {};
  let left = placed;
  for (let i = 0; i < ATTRS.length - 1; i++) {
    const rest = ATTRS.length - 1 - i;
    const lo = Math.max(0, left - 21 * rest), hi = Math.min(21, left);
    const take = lo + Math.floor(rng() * (hi - lo + 1));
    b[ATTRS[i]] = FLOOR + take;
    left -= take;
  }
  b[ATTRS[ATTRS.length - 1]] = FLOOR + left;
  return b;
}
