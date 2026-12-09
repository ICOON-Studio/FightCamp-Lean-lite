// NWGREY1 step 2: the build grid at 22 points (every whole-point build, every art: 1916), today's four at 22 (the nearest build to
// their stats at the start budget), the field (today's four at 22 + a spread of the grid) and the one-rep trial's 8 builds.
// node nwgrey1/grid.mjs <out dir> [budget] [suffix]   writes grid<suffix>.json, field<suffix>.json, trial<suffix>.json
import { writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { BARS, ARTS, BUDGET, TODAY, TODAY_BUDGET, bars, check, statsOf, STATS, buildId } from './build.mjs';
import { hashSeed } from '../rng.mjs';
const C19 = JSON.parse(readFileSync(new URL('../content_v19.json', import.meta.url), 'utf8'));
export function grid(budget = BUDGET) {
  const out = [];
  for (const art of Object.keys(ARTS)) {
    const rec = (i, p, left) => { if (i === BARS.length) { if (!left && !check({ art, placed: p }, budget).length) out.push({ art, placed: p }); return; } for (let v = 0; v <= left; v++) rec(i + 1, { ...p, [BARS[i]]: v }, left - v); };
    rec(0, {}, budget - 14);
  }
  return out.map((b) => ({ ...b, id: buildId(b) }));
}
const sq = (s, t) => STATS.reduce((n, k) => n + (s[k] - t[k]) ** 2, 0);
// today's four at 22: least squared error to today's stats, ties to the larger primary
export function today22(G = grid(), budget = BUDGET) {
  if (budget === TODAY_BUDGET) return Object.values(TODAY).map((b) => ({ ...b, id: buildId(b) })); // at 33: the re-fit builds themselves
  return Object.keys(ARTS).map((art) => { const t = C19.fighters[ARTS[art].base].stats; return G.filter((b) => b.art === art).map((b) => [sq(statsOf(bars(b)), t), b]).sort((x, y) => x[0] - y[0] || y[1].placed[ARTS[art].p] - x[1].placed[ARTS[art].p])[0][1]; });
}
// the trial's extremes: per art the pure build (the art's two bars +4 / +4) and the tank (Cardio +4, Ring IQ +4)
export function extremes(G = grid(), budget = BUDGET) {
  const out = [];
  for (const art of Object.keys(ARTS)) {
    const A = G.filter((b) => b.art === art), h = budget - 14, sc = (b, k1, k2) => b.placed[k1] + b.placed[k2] - Math.abs(b.placed[k1] - b.placed[k2]) / 10;
    const best = (k1, k2) => A.slice().sort((x, y) => sc(y, k1, k2) - sc(x, k1, k2))[0]; void h;
    out.push(best(ARTS[art].p, ARTS[art].s), best('CAR', 'IQ'));   // all points into the two bars, as even as the caps allow
  }
  return out;
}
// the spread: 3 builds an art drawn uniformly (seeded) from the grid - what a field of players would bring (S611: a hand-picked
// field of dumps made the first trial read a pure Kickboxer at 84%: it was beating tanks, see the result)
export function spread(G = grid(), t22 = today22(G)) {
  const ids = new Set(t22.map((b) => b.id)), out = [];
  for (const art of Object.keys(ARTS)) {
    const A = G.filter((b) => b.art === art && !ids.has(b.id));
    for (let i = 0, k = 0; out.length < 3 * (Object.keys(ARTS).indexOf(art) + 1); k++) { const b = A[hashSeed('nwspread', art, k) % A.length]; if (!out.includes(b)) out.push(b); }
  }
  return out;
}
if (process.argv[1] && process.argv[1].endsWith('grid.mjs')) {
  const dir = process.argv[2], bud = +(process.argv[3] || BUDGET), sfx = process.argv[4] || '', G = grid(bud), t22 = today22(G, bud), sp = spread(G, t22), field = [...t22, ...sp];
  // the trial: per art its pure build and its tank build (8)
  const trial = extremes(G, bud);
  writeFileSync(join(dir, 'grid' + sfx + '.json'), JSON.stringify(G));
  writeFileSync(join(dir, 'field' + sfx + '.json'), JSON.stringify(field, null, 0));
  writeFileSync(join(dir, 'trial' + sfx + '.json'), JSON.stringify(trial, null, 0));
  console.log('grid ' + G.length + ' field ' + field.length + ' trial ' + trial.length);
  for (const b of field) console.log(b.id, BARS.map((k) => bars(b)[k]).join('/'), JSON.stringify(statsOf(bars(b))));
}
