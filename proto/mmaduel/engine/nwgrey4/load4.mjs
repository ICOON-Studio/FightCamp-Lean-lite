// NWGREY4 loader: NWGREY2's six-bar builds (load2.mjs, variant G) + every art's trees (rules.nwTree = 4, nwgrey4/tree4.mjs) +
// the equipped signatures of one arm (o.sigs: 'A' | 'B'; rules.nwSig, nwgrey3/sig3.mjs's cooldown) + Arena's caps (o.cap, rules.nwCap).
// No ladder: the trees replace NWGREY2's threshold rules for every art.
import { loadNW2 } from '../nwgrey2/load2.mjs';
import { ARTS, buildId } from '../nwgrey2/build2.mjs';
import { TREES, SIGS4, SIG_CODES, sigsOf, sigId } from './tree4.mjs';
export const idOf = (b) => b.id || (buildId(b) + (b.tree && b.tree.length ? '~' + b.tree.slice().sort().join('') : ''));
// the signature copies (C.cards.sig_<node>): basic + kit, the cooldown on the card, breath and turn points above the card's own
export function addSig4(C, arm) {
  for (const [code, [card, cd, sta, ap]] of Object.entries(SIGS4[arm])) {
    const c = C.cards[card];
    if (!c) throw new Error('no deck card ' + card);
    C.cards[sigId(code)] = { ...c, id: sigId(code), name: 'Signature: ' + c.name, basic: true, kit: true, nwSig: cd, sta: c.sta + sta, cost_stamina: c.sta + sta, ap: c.ap + ap, cost_ap: c.ap + ap, src: 'NWGREY4 signature arm ' + arm + ' (copy of ' + card + ')' };
  }
}
export function loadNW4(arm, o = {}) {
  const builds = (o.builds || []).map((b) => ({ ...b, id: idOf(b) }));
  const C = loadNW2(arm, { builds, car: o.car || 'live' }), R = C.rules;
  if (o.trees || o.sigs || o.cap) R.nwThr = R.nwThr || {};
  if (o.trees) R.nwTree = 4;
  if (o.cap) R.nwCap = 1;
  if (o.sigs) { R.nwSig = 1; R.kit = { ...(R.kit || {}) }; addSig4(C, o.sigs); }
  for (const b of builds) {
    if (!TREES[b.art] || !(o.trees || o.sigs)) continue;
    const codes = b.tree || [], t = {};
    for (const k of codes) if (!SIG_CODES.includes(k) && o.trees) t[k] = 1;
    R.nwThr[b.id] = t;
    if (o.sigs) R.kit[b.id] = (R.kit[ARTS[b.art].base] || []).concat(sigsOf(codes).map(sigId));
  }
  return C;
}
