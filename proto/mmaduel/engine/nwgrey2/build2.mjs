// NWGREY2 (S611) the six-bar build layer, pure: Power / Speed / Wrestling / Ground / Ring IQ / Cardio (1-10) -> the engine's eight
// 1-5 stats. NWGREY1's one Grappling bar could not buy a Wrestler's 5 and a BJJ man's 5 (docs/NWGREY1_RESULT.md section 3); the split
// is Fable's fallback (ops/research/NWBUILD1_FABLE.md) - a sixth bar, a design change for the owner to see.
// Mapping variants (the step-2 probe): NW_MAP = M6 (NWGREY1's table on six bars) | A (the striking Art Rating is power AND accuracy:
// Power is an art bar like Wrestling / Ground) | B (M6 with every bar starting at 4). Read at import (env) or via setVariant().
export const BARS = ['POW', 'SPD', 'WRS', 'GND', 'IQ', 'CAR'];
export const NAMES = { POW: 'Power', SPD: 'Speed', WRS: 'Wrestling', GND: 'Ground', IQ: 'Ring IQ', CAR: 'Cardio' };
export const CAP = 10, FIX_P = 3, FIX_S = 1, PLACED = 8;   // the main art +3 primary / +1 secondary, 8 points placed at the start
export const THRESH = [4, 7, 10];
export const ARTS = {
  BOXING: { p: 'SPD', s: 'POW', base: 'fighter_pressure_boxer' },
  KICKBOXING: { p: 'POW', s: 'SPD', base: 'fighter_kickboxer' },
  WRESTLING: { p: 'WRS', s: 'POW', base: 'fighter_chain_wrestler' },   // the shot and the drive
  BJJ: { p: 'GND', s: 'IQ', base: 'fighter_bjj_technician' },          // the guard game, reading the scramble
};
export const ART_OF_BASE = Object.fromEntries(Object.entries(ARTS).map(([a, x]) => [x.base, a]));
const env = (k) => (typeof process !== 'undefined' && process.env ? process.env[k] : undefined);
let V = env('NW_MAP') || null;
export const variant = () => V || PICK;
export function setVariant(v) { if (!VARIANTS[v]) throw new Error('no NW map ' + v); V = v; }
export const half = (x) => Math.max(1, Math.min(5, Math.ceil(x / 2)));
export const artRating = (b, art) => Math.max(1, Math.min(5, Math.floor((2 * b[ARTS[art].p] + b[ARTS[art].s]) / 6)));
const strike = (b) => Math.max(artRating(b, 'BOXING'), artRating(b, 'KICKBOXING'));
const M6 = {
  power: (b) => half(b.POW), speed: (b) => half(b.SPD), accuracy: strike,
  wrestling: (b) => half(b.WRS), grappling: (b) => half(b.GND),
  defense: (b) => half(b.IQ), composure: (b) => half(b.IQ),
  cardio: (b) => Math.max(3, half(b.CAR)),   // the engine reads cardio only at 5; the floor of 3 keeps today's four within 1 (3-4)
};
// fix: the art package (points the main art adds to its bars). Default +3 primary / +1 secondary (NWGREY1). P (Claude's arm, step 2):
// today's grapplers carry ~4 more engine stat points than the strikers (their decks balance it), so under one price list they cost
// 8-10 more bars (nwgrey2/family2.mjs: no mapping family closes it). P prices the art instead: Wrestling and BJJ bring +6 / +2.
const PKG = { BOXING: [3, 1], KICKBOXING: [3, 1], WRESTLING: [3, 1], BJJ: [3, 1] };
export const VARIANTS = {
  M6: { start: 2, map: M6, fix: PKG },
  A: { start: 2, map: { ...M6, power: strike }, fix: PKG },
  B: { start: 4, map: M6, fix: PKG },
  P: { start: 2, map: M6, fix: { ...PKG, WRESTLING: [6, 2], BJJ: [6, 2] } },
  PA: { start: 2, map: { ...M6, power: strike }, fix: { ...PKG, WRESTLING: [6, 2], BJJ: [6, 2] } },
  E: { start: 2, map: M6, fix: { BOXING: { SPD: 5, POW: 2 }, KICKBOXING: [3, 1], WRESTLING: { WRS: 7, POW: 4, GND: 3 }, BJJ: { GND: 7, IQ: 4, WRS: 3 } } },
};
// EC: E with every engine stat capped at the highest of today's four (power / speed / accuracy / defense / composure 4, wrestling /
// grappling 5): a 5 / 5 / 5 striker never existed in the tuned roster (E's trial: pure Boxer 10 / 10 won 86%). Bars past the cap buy
// their threshold rules (7, 10) only.
export const TOPS = { power: 4, speed: 4, accuracy: 4, wrestling: 5, grappling: 5, defense: 4, composure: 4, cardio: 5 };
VARIANTS.EC = { ...VARIANTS.E, map: Object.fromEntries(Object.entries(M6).map(([k, f]) => [k, (b) => Math.min(TOPS[k], f(b))])) };
// ECB: EC with the art packages moved by the trial (Boxing low 42 / 44, Kickboxing high 57 / 56 at both levels): Boxing +1 Power,
// Kickboxing without its +1 Speed.
VARIANTS.ECB = { ...VARIANTS.EC, fix: { ...VARIANTS.EC.fix, BOXING: { SPD: 5, POW: 3 }, KICKBOXING: { POW: 3 } } };
// ECBF: ECB with Cardio folded into Ring IQ (five bars to buy: Power / Speed / Wrestling / Ground / Ring IQ)
VARIANTS.ECBF = { ...VARIANTS.ECB, fold: true, map: { ...VARIANTS.ECB.map, cardio: (b) => Math.min(TOPS.cardio, half(b.IQ)) } };
// ECB2: ECB after its search (art means at 10 placed, all rules on: Boxing 49, BJJ 50, Wrestling 40, Kickboxing 38; one package point
// moved an art 8-10 points from EC to ECB): Kickboxing gets its +1 Speed back, Wrestling +1 Speed.
VARIANTS.ECB2 = { ...VARIANTS.ECB, fix: { ...VARIANTS.ECB.fix, KICKBOXING: { POW: 3, SPD: 1 }, WRESTLING: { WRS: 7, POW: 4, GND: 3, SPD: 1 } } };
// NWGREY3 step 1 (grapplers that grow). G: today's four at the RUN-END level (todayAt 20 placed): each art's package is the one that
// fits today's fighter engine-equivalently at 20 placed (the bars' equivalence ranges, nwgrey3/RESULT: Boxer max 36 = 10/10/4/2/6/4,
// Kickboxer max 33 with accuracy held at 3, Cardio at 4 or less: live past 4) - +3 primary / +1 secondary, Kickboxing +1 Power only - so a
// fresh fighter (9 placed) starts 11 below today.
VARIANTS.G = { ...VARIANTS.ECB2, todayAt: 20, fix: { BOXING: { SPD: 3, POW: 1 }, KICKBOXING: { POW: 1 }, WRESTLING: { WRS: 3, POW: 1 }, BJJ: { GND: 3, IQ: 1 } } };
// T6: ECB2's packages, plus a sixth tier for the grappler's own art bar: Wrestling (Wrestling art) / Ground (BJJ) run to 12 and read
// stat 6 at 11-12, so a grappler's run-end points have somewhere to go.
const half6 = (x) => Math.max(1, Math.min(6, Math.ceil(x / 2)));
VARIANTS.T6 = { ...VARIANTS.ECB2, caps: { 'WRESTLING:WRS': 12, 'BJJ:GND': 12 }, map: { ...VARIANTS.ECB2.map, wrestling: (b) => half6(b.WRS), grappling: (b) => half6(b.GND) } };
// GT6: both levers - G's packages (today's four at the run end) + T6's sixth tier for the grappler's own art bar
VARIANTS.GT6 = { ...VARIANTS.G, caps: VARIANTS.T6.caps, map: VARIANTS.T6.map };
// the pick (NWGREY2_RESULT.md): the default for every NWGREY2 tool and the check
export const PICK = 'ECB2';
export const START = () => VARIANTS[variant()].start;
export const STATS = Object.keys(M6);
export function statsOf(b) { const m = VARIANTS[variant()].map, s = {}; for (const k of STATS) s[k] = m[k](b); return s; }
export const fixedOf = (art, k) => { const f = VARIANTS[variant()].fix[art]; return Array.isArray(f) ? (k === ARTS[art].p ? f[0] : 0) + (k === ARTS[art].s ? f[1] : 0) : f[k] || 0; };
export const floorOf = (art, k) => START() + fixedOf(art, k);
// fold (step 3 arm CF): Cardio folded into Ring IQ - the Cardio bar takes no points, the engine's cardio reads Ring IQ
export const capOf = (art, k) => (VARIANTS[variant()].fold && k === 'CAR' ? floorOf(art, k) : (VARIANTS[variant()].caps && VARIANTS[variant()].caps[art + ':' + k]) || CAP);
export const placedOf = (b, art) => BARS.reduce((n, k) => n + b[k] - floorOf(art, k), 0);   // the points the player placed
// a build: { art, placed: { POW.. } } (points placed by the player); or { art, bars: {..} } (whole bars, e.g. today's four)
export function bars(build) {
  if (build.bars) return { ...build.bars };
  const b = {};
  for (const k of BARS) b[k] = floorOf(build.art, k) + (build.placed[k] || 0);
  return b;
}
export const total = (b) => BARS.reduce((n, k) => n + b[k], 0);
// placed: the player's points (the budget is in placed points: the art package differs by art under P)
export function check(build, placed) {
  const b = bars(build), out = [];
  for (const k of BARS) { if (b[k] < floorOf(build.art, k)) out.push(k + ' below its floor'); if (b[k] > capOf(build.art, k)) out.push(k + ' ' + b[k] + ' > cap ' + capOf(build.art, k)); }
  if (placed != null && placedOf(b, build.art) !== placed) out.push('placed ' + placedOf(b, build.art) + ' != ' + placed);
  return out;
}
// every legal build of an art with exactly 'placed' points (caps respected)
export function gridOf(art, placed) {
  const out = [], fl = BARS.map((k) => floorOf(art, k)), cp = BARS.map((k) => capOf(art, k));
  const rec = (i, b, left) => { if (i === BARS.length) { if (!left) out.push({ art, bars: { ...b } }); return; } const k = BARS[i]; for (let v = fl[i]; v <= cp[i] && v - fl[i] <= left; v++) { b[k] = v; rec(i + 1, b, left - (v - fl[i])); } };
  rec(0, {}, placed);
  return out;
}
export function owned(b, enabled) {
  if (!enabled) return {};
  const o = {};
  for (const k of BARS) for (const t of THRESH) if (b[k] >= t && enabled.includes(k + t)) o[k + t] = 1;
  return o;
}
export const buildId = (build) => 'nw2_' + build.art.toLowerCase() + '_' + BARS.map((k) => bars(build)[k]).join('.');
export const barsLine = (b) => BARS.map((k) => b[k]).join(' / ');
// ENGINE-EQUIVALENT: the v12 engine reads power and composure only through pmod (1-2 / 3-4 / 5) and cardio only at 5; every other
// stat raw (odds / resolve / sim / bots / turn). Two stat sets that agree on this read play the very same bout (check_nwgrey2 S3).
export const pmodClass = (x) => Math.floor((x - 3) / 2);
export function engineKey(s) {
  return [s.speed, s.accuracy, s.wrestling, s.grappling, s.defense, pmodClass(s.power), pmodClass(s.composure), s.cardio >= 5 ? 1 : 0].join(',');
}
