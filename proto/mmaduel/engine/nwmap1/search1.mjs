// NWMAP1 search draws (S615): legal builds on NWGREY4's one budget — the tree takes k points
// (0..kMax(level)), the attributes spend the rest; the picks come from NWGREY4's trees as they
// are. The deck stays the art's kit (deck picks are out of this probe).
import { drawAttrs, kMax, legalBuild, placedOf } from './attrs.mjs';
import { picksOf } from '../nwgrey4/tree4.mjs';
import { TREE_ART } from './presets.mjs';

// n draws of an art at a level: k = tree cost, uniform 0..kMax; attrs = a uniform composition of
// the remaining points; the tree = one exact-cost legal pick.
export function drawBuilds(art, level, n, rng = Math.random) {
  const pts = 3 * (level - 1), km = kMax(level), ta = TREE_ART[art];
  if (!ta) throw new Error('drawBuilds: no tree art for ' + art);
  const out = [];
  for (let i = 0; i < n; i++) {
    let k = Math.floor(rng() * (km + 1));
    let picks = k ? picksOf(ta, k) : [[]];
    while (!picks.length && k > 0) { k--; picks = k ? picksOf(ta, k) : [[]]; }
    const attrs = drawAttrs(pts - k, rng);
    const tree = picks[Math.floor(rng() * picks.length)].slice();
    const b = { id: 'nwm1_' + art.toLowerCase().slice(0, 4) + '_L' + level + '_' + i, art, level, attrs, tree };
    if (!legalBuild(b)) throw new Error('drawBuilds illegal ' + JSON.stringify(b));
    out.push(b);
  }
  return out;
}

// the fixed screens: today's four (the presets) as the field baseline, and a spread of extremes
export function presetsField() { return null; } // filled by the runner (preset ids)
