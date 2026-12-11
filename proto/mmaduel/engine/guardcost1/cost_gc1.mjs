// G2's deferred charge. A Guard pool has one conditional fee, paid on its first actual soak (strike damage or control); unused pools cost 0.
import { logEv } from '../v12/state.mjs';

export const G2_FEE_KEY = 'gc1BreathGuardOnSoak';
export const newSoakFeeState = () => ({ active: [null, null], nextId: 0 });

export function applySoakFee(st, state, events, fee = 1) {
  if (!(fee > 0)) return;
  for (const e of events) {
    if (e.t === 'GUARD_SET' && e.by !== 'passive' && e.n > 0) {
      state.active[e.p] = { id: ++state.nextId, by: e.by, charged: false };
      continue;
    }
    if (e.t !== 'GUARD_SOAK' || e.pool !== 'guard' || !(e.d > 0)) continue;
    const pool = state.active[e.p];
    if (!pool || pool.charged) continue;
    const due = fee;
    const f = st.f[e.p];
    const paid = Math.min(due, Math.max(0, f.sta));
    f.sta -= paid; // reactions never overdraw breath; log the unfunded remainder at zero.
    pool.charged = true;
    logEv(st, 'GC1_GUARD_BREATH', { p: e.p, by: pool.by, poolId: pool.id, zone: e.zone, due, paid, sta: f.sta });
  }
}
