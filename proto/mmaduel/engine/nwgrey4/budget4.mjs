// NWGREY4 ONE BUDGET: bars and tree nodes are bought from the same points. spent = the bar points placed (above the art's floors)
// + the tree's cost (a node 1, a capstone 2). The run end is 20 in all; the start 9. The other arm (SEP): the bars get the whole level
// and the tree has its own small budget (4 at the run end, 2 at the start).
import { ARTS, bars, placedOf, gridOf, buildId, variant } from '../nwgrey2/build2.mjs';
import { picksOf, treeCost, legal } from './tree4.mjs';
import { hashSeed } from '../rng.mjs';
export const LEVELS = { 9: { kMax: 4, sep: 2 }, 20: { kMax: 8, sep: 4 } };
export const spent = (b) => placedOf(bars(b), b.art) + treeCost(b.tree);
// one budget: a build of 'level' points that holds exactly k node points
export function drawOne(art, level, k, tag, i) {
  const G = gridOf(art, level - k), P = picksOf(art, k);
  if (!G.length || !P.length) return null;
  const g = G[hashSeed(tag, 'bars', variant(), art, level, k, i) % G.length], t = P[hashSeed(tag, 'tree', art, level, k, i) % P.length];
  return { ...g, tree: t.slice() };
}
// draw: k uniform in 0..kMax (one budget) or k = the separate tree budget on top of 'level' bar points (SEP)
export function draw(art, level, budget, tag, i) {
  if (budget === 'SEP') { const k = LEVELS[level].sep, G = gridOf(art, level), P = picksOf(art, k); return { ...G[hashSeed(tag, 'bars', art, level, i) % G.length], tree: P[hashSeed(tag, 'tree', art, level, i) % P.length].slice() }; }
  const k = hashSeed(tag, 'k', art, level, i) % (LEVELS[level].kMax + 1);
  return drawOne(art, level, k, tag, i);
}
export function check(b, level, budget = 'ONE') {
  const out = [];
  if (!legal(b.art, b.tree || [])) out.push('tree not legal');
  if (budget === 'ONE' && spent(b) > level) out.push('spent ' + spent(b) + ' > ' + level);
  if (budget === 'SEP' && (placedOf(bars(b), b.art) > level || treeCost(b.tree) > LEVELS[level].sep)) out.push('over the separate budgets');
  return out;
}
