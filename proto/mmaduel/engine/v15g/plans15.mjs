// GUARDPOOL1 fixed plans: the reaction rules GUARD (always a Guard on the first attack) and COVER (always Basic Cover on the
// first attack), with /READ twins (Read the first attack; a fitting specialist if one is in hand, else the plan's answer).
// Everything else is v14's (v14/plans14.mjs: the v12 grid + FARM). In an arm with no Guard card, GUARD falls back to Basic Cover.
import { makePlan } from '../v12/plans.mjs';
import { parsePlan14 } from '../v14/plans14.mjs';
import { cardOf, reactionFits } from '../v12/odds.mjs';
import { publicStrip, currentSlot, readCard } from '../v12/view.mjs';
import { guardOf } from './guard.mjs';

function firstAttack(st, k) { const strip = publicStrip(st), cur = currentSlot(st, k); for (let t = 0; t < cur; t++) if (strip[t] && strip[t].tell === 'ATTACK') return false; return true; }
export function guardPick(st, opts) {
  const gs = opts.filter((i) => guardOf(st, cardOf(st, i)));
  const z = (zz) => gs.find((i) => guardOf(st, cardOf(st, i)).zone === zz);
  return z('ALL') ?? z('HEAD') ?? gs[0] ?? opts.find((i) => cardOf(st, i).id === 'basic_cover') ?? null;
}
export function makePlan15(off, rx, rec = 4, readMode = 'IGN') {
  const base = makePlan(off, 'FIRST', rec, readMode);
  return {
    ...base, name: off + '/' + rx + '/rec' + rec + (readMode === 'READ' ? '/READ' : ''),
    react(st, d, k, opts) {
      if (!firstAttack(st, k)) return null;
      const r = readMode === 'READ' ? readCard(st, k) : null;
      if (r) { const sp = opts.find((x) => !cardOf(st, x).basic && reactionFits(st, cardOf(st, x), st.C[r.id], r.zone) != null); if (sp != null) return sp; }
      if (rx === 'GUARD') return guardPick(st, opts);
      return opts.find((i) => cardOf(st, i).id === 'basic_cover') ?? null;
    },
  };
}
export function parsePlan15(name) {
  const p = name.split('/');
  if (p.length >= 3 && (p[1] === 'GUARD' || p[1] === 'COVER')) return makePlan15(p[0], p[1], +p[2].replace('rec', ''), p[3] || 'IGN');
  return parsePlan14(name);
}
// The plans the screening adds to v14's: always Guard / always Basic Cover with each main offence (+ Read twins).
export const GUARD_PLANS = ['MAX/GUARD/rec4', 'HEAD/GUARD/rec4', 'BODY/GUARD/rec4', 'TD/GUARD/rec4', 'SUB/GUARD/rec4', 'BODY/GUARD/rec4/READ', 'HEAD/GUARD/rec4/READ',
  'MAX/COVER/rec4', 'BODY/COVER/rec4', 'TD/COVER/rec4', 'BODY/COVER/rec4/READ'];
