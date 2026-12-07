// SIGNATURE1 row = the READCARD1 row (v14/stats14.mjs) + each seat's meter: kind, the highest value, how often it paid
// (METER_PAY by what), the payoff reached (any METER_PAY), Chop-taxed steps taken while limping (the Chop + LIMPING stack).
import { summarize14 } from '../v14/stats14.mjs';
import { kindOf } from './sig.mjs';

export function summarize15(st, meta) {
  const r = summarize14(st, meta);
  r.mk = [kindOf(st, 0), kindOf(st, 1)];
  const R = st.rules, cap = { COMBO: R.comboMax, CHOP: R.chopMax, CONTROL: R.ctlMax, THREAT: R.thrMax };
  r.mCap = r.mk.map((k) => (k ? cap[k] : 0));
  r.mMax = [0, 0]; r.mPay = [{}, {}]; r.mPaid = [0, 0]; r.mChanges = [0, 0]; r.chopLimp = 0; r.mAtBell = [[], []];
  for (const e of st.log) {
    if (e.t === 'METER') { r.mChanges[e.p]++; if (e.v > r.mMax[e.p]) r.mMax[e.p] = e.v; }
    if (e.t === 'METER_PAY') { r.mPaid[e.p]++; r.mPay[e.p][e.what] = (r.mPay[e.p][e.what] || 0) + 1; if (e.limp) r.chopLimp++; }
  }
  return r;
}
