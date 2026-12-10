// NWGREY3 loader: NWGREY2's (load2.mjs: KD20 content + six-bar builds) + the trees, signatures and caps.
//   o.trees: Boxing / Wrestling builds carry b.tree (node codes, tree3.mjs) in place of the flat ladder; rules.nwTree
//   o.ladder: the other arts keep NWGREY2's v2 ladder (trained bars) - the greybox has trees for one striker and one grappler only
//   o.sigs: the equipped signatures (tree3.sigsOf, 2 slots) join his kit (rules.nwSig);  o.cap: Arena's caps (rules.nwCap)
//   o.car: 'live' (NWGREY2 step 3)
import { loadNW2, ALL_THR2 } from '../nwgrey2/load2.mjs';
import { ARTS, buildId } from '../nwgrey2/build2.mjs';
import { TREES, SIGS, sigsOf, sigId } from './tree3.mjs';
import { addSigCards } from './sig3.mjs';
export const idOf = (b) => b.id || (buildId(b) + (b.tree && b.tree.length ? '~' + b.tree.slice().sort().join('') : ''));
export function loadNW3(arm, o = {}) {
  const builds = (o.builds || []).map((b) => ({ ...b, id: idOf(b) }));
  const C = loadNW2(arm, { builds, today: o.today, car: o.car, thr: o.ladder ? ALL_THR2 : null, thrV: o.ladder ? 2 : 0 }), R = C.rules;
  if (o.trees || o.sigs || o.cap) R.nwThr = R.nwThr || {};
  if (o.trees) R.nwTree = 1;
  if (o.cap) R.nwCap = 1;
  if (o.sigs) { R.nwSig = 1; R.kit = { ...(R.kit || {}) }; addSigCards(C, Object.entries(SIGS).map(([k, v]) => [k, ...v])); }
  for (const b of builds) {
    if (!TREES[b.art] || !(o.trees || o.sigs)) continue;
    const codes = b.tree || [], t = {};
    for (const k of codes) if (!SIGS[k] && o.trees) t[k] = 1;
    R.nwThr[b.id] = t; // the tree replaces the ladder for this art
    if (o.sigs) R.kit[b.id] = (R.kit[ARTS[b.art].base] || []).concat(sigsOf(codes).map(sigId));
  }
  return C;
}
