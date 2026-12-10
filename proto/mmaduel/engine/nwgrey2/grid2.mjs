// NWGREY2 lists: the field at a placed count (today's four - exact at their placed count, else the nearest build - + 3 builds an art
// drawn uniformly from the grid) and the trial's extremes (per art the pure build and the tank).
import { readFileSync } from 'node:fs';
import { BARS, ARTS, STATS, statsOf, gridOf, buildId, variant } from './build2.mjs';
import { todayBuilds } from './fit2.mjs';
import { hashSeed } from '../rng.mjs';
const C19 = JSON.parse(readFileSync(new URL('../content_v19.json', import.meta.url), 'utf8'));
const sq = (s, t) => STATS.reduce((n, k) => n + (s[k] - t[k]) ** 2, 0);
const withId = (b) => ({ ...b, id: buildId(b) });
export function todayAt(placed) {
  const T = todayBuilds();
  return Object.keys(ARTS).map((art) => {
    const base = ARTS[art].base;
    if (T && T.placed === placed) return withId({ ...T.builds[base], kind: 'today' });
    const t = C19.fighters[base].stats, G = gridOf(art, placed);
    return withId({ ...G.map((b) => [sq(statsOf(b.bars), t), b]).sort((x, y) => x[0] - y[0])[0][1], kind: 'today~' });
  });
}
export function spreadAt(placed, per = 3, tag = 'nw2spread') {
  const out = [], seen = new Set(todayAt(placed).map((b) => b.id));
  for (const art of Object.keys(ARTS)) {
    const G = gridOf(art, placed);
    for (let k = 0, got = 0; got < per && k < 10000; k++) { const b = withId({ ...G[hashSeed(tag, variant(), art, placed, k) % G.length], kind: 'drawn' }); if (!seen.has(b.id)) { seen.add(b.id); out.push(b); got++; } }
  }
  return out;
}
export const fieldOf = (placed, per = 3) => [...todayAt(placed), ...spreadAt(placed, per)];
// pure: every placed point into the art's two bars (as even as the caps allow); tank: into Ring IQ and Cardio
export function extremesOf(placed) {
  const out = [];
  for (const art of Object.keys(ARTS)) {
    const G = gridOf(art, placed), A = ARTS[art];
    const best = (k1, k2) => G.slice().sort((x, y) => (y.bars[k1] + y.bars[k2] - Math.abs(y.bars[k1] - y.bars[k2]) / 10) - (x.bars[k1] + x.bars[k2] - Math.abs(x.bars[k1] - x.bars[k2]) / 10))[0];
    out.push(withId({ ...best(A.p, A.s), kind: art + ' pure' }), withId({ ...best('IQ', 'CAR'), kind: art + ' tank' }));
  }
  return out;
}
