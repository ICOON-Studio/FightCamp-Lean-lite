// NWGREY1 (S611) the build layer, pure: a New World-style build (five bars 1-10) -> the engine's eight 1-5 stats + the threshold rules
// it owns. Design: docs/NWBUILD1_COMPARE.md sections 5 and 7 (his picks: Power / Speed / Grappling / Ring IQ / Cardio, carried over,
// no weigh-in). Nothing here touches a rules file: loadNW (load_nw.mjs) writes the stats into a copy of the content.
export const BARS = ['POW', 'SPD', 'GRP', 'IQ', 'CAR'];
export const NAMES = { POW: 'Power', SPD: 'Speed', GRP: 'Grappling', IQ: 'Ring IQ', CAR: 'Cardio' };
export const START = 2, CAP = 10, FIX_P = 3, FIX_S = 1, BUDGET = 22; // every bar starts at 2 (10), the main art +3 / +1 (4), 8 placed
export const THRESH = [4, 7, 10];
// The arts = weapons: a primary and a secondary bar (2 : 1). The deck, the signature meter and the kit basic stay today's fighter's.
export const ARTS = {
  BOXING: { p: 'SPD', s: 'POW', base: 'fighter_pressure_boxer' },       // hand speed first, then the weight behind it
  KICKBOXING: { p: 'POW', s: 'SPD', base: 'fighter_kickboxer' },        // kicks are power first (the roundhouse, the low kick), speed second
  WRESTLING: { p: 'GRP', s: 'POW', base: 'fighter_chain_wrestler' },    // the shot and the drive: grappling, then power
  BJJ: { p: 'GRP', s: 'IQ', base: 'fighter_bjj_technician' },           // the guard game: grappling, then reading the scramble
};
export const ART_OF_BASE = Object.fromEntries(Object.entries(ARTS).map(([a, x]) => [x.base, a]));
export const half = (x) => (HALF_DOWN ? Math.max(1, Math.floor(x / 2)) : Math.ceil(x / 2));
// probe arm only (NW_HALF=down): half rounded down, so an engine 5 needs a bar of 10 (the trial's fix candidate, see the result)
const HALF_DOWN = typeof process !== 'undefined' && process.env && process.env.NW_HALF === 'down';
// The Art Rating 1-5 (pips on every card of that art) = (2 x primary + secondary) / 6, rounded down.
export const artRating = (b, art) => Math.max(1, Math.min(5, (AR_UP ? Math.ceil : Math.floor)((2 * b[ARTS[art].p] + b[ARTS[art].s]) / 6)));
// probe arm only (NW_AR=up): the Art Rating rounded up, like half the bar (the trial's fix candidate, see the result)
const AR_UP = typeof process !== 'undefined' && process.env && process.env.NW_AR === 'up';
// The mapping table (one line per engine stat; the reason is in docs/NWGREY1_RESULT.md):
export const MAP = {
  power: (b) => half(b.POW),
  speed: (b) => half(b.SPD),
  accuracy: (b) => Math.max(artRating(b, 'BOXING'), artRating(b, 'KICKBOXING')), // the striking line: the better striking art rating
  wrestling: (b) => artRating(b, 'WRESTLING'),
  grappling: (b) => artRating(b, 'BJJ'),
  defense: (b) => half(b.IQ),
  composure: (b) => half(b.IQ),
  cardio: (b) => half(b.CAR),                                                   // Cardio scales no art
};
export const STATS = Object.keys(MAP);
// A build: { art, placed: { POW, SPD, GRP, IQ, CAR } } (the points the player placed). bars() adds the start and the art's fixed points.
export function bars(build) {
  const A = ARTS[build.art];
  if (!A) throw new Error('no art ' + build.art);
  const b = {};
  for (const k of BARS) b[k] = START + (build.placed[k] || 0) + (k === A.p ? FIX_P : 0) + (k === A.s ? FIX_S : 0);
  return b;
}
export function check(build, budget = BUDGET) {
  const b = bars(build), out = [];
  for (const k of BARS) { if ((build.placed[k] || 0) < 0) out.push(k + ' placed < 0'); if (b[k] > CAP) out.push(k + ' ' + b[k] + ' > cap ' + CAP); }
  const tot = BARS.reduce((n, k) => n + b[k], 0);
  if (tot !== budget) out.push('total ' + tot + ' != budget ' + budget);
  return out;
}
export const total = (b) => BARS.reduce((n, k) => n + b[k], 0);
export function statsOf(b) { const s = {}; for (const k of STATS) s[k] = MAP[k](b); return s; }
// The thresholds a build owns (bar >= 4 / 7 / 10), filtered by the arm's enabled list (null = none: thresholds off).
export function owned(b, enabled) {
  if (!enabled) return {};
  const o = {};
  for (const k of BARS) for (const t of THRESH) if (b[k] >= t && enabled.includes(k + t)) o[k + t] = 1;
  return o;
}
export const ALL_THR = BARS.flatMap((k) => THRESH.map((t) => k + t));
export const buildId = (build) => 'nw_' + build.art.toLowerCase() + '_' + BARS.map((k) => build.placed[k] || 0).join('');
export const barsLine = (b) => BARS.map((k) => k + ' ' + b[k]).join(' / ');
// Today's four fighters as builds (refit.mjs searched them: the same total each, every stat within 1 of today's; RE-FIT table in the result).
export const TODAY_BUDGET = 33;
export const TODAY = {
  fighter_pressure_boxer: { art: 'BOXING', placed: { POW: 4, SPD: 4, GRP: 3, IQ: 4, CAR: 4 } },     // bars 7 / 9 / 5 / 6 / 6
  fighter_kickboxer: { art: 'KICKBOXING', placed: { POW: 2, SPD: 4, GRP: 3, IQ: 4, CAR: 6 } },      // bars 7 / 7 / 5 / 6 / 8
  fighter_chain_wrestler: { art: 'WRESTLING', placed: { POW: 3, SPD: 4, GRP: 4, IQ: 3, CAR: 5 } },  // bars 6 / 6 / 9 / 5 / 7
  fighter_bjj_technician: { art: 'BJJ', placed: { POW: 3, SPD: 3, GRP: 3, IQ: 5, CAR: 5 } },        // bars 5 / 5 / 8 / 8 / 7
};
