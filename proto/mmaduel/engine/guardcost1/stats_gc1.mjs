// Compact Guard-specific measures carried in each bout row. Raw event logs remain in the ignored MMA_ROWS scratch directory only.
import { BUCKETS } from '../deadturn2/taxo_d2.mjs';

const GUARD = (id) => id === 'guard' || id.startsWith('guard_');
export function guardFields(st, decisions = { windows: [0, 0], guardOffered: [0, 0], guardBest: [0, 0] }, t2 = null) {
  const defenseTurns = [0, 0], guardTurns = [new Set(), new Set()];
  const guardSets = [0, 0], damageSoaked = [0, 0], controlSoaked = [0, 0], feePaid = [0, 0], feeDue = [0, 0];
  const zeroBreathNoAttack = [0, 0], stuckES = [0, 0], starts = [0, 0];
  const byActivation = new Map();
  for (const e of st.log || []) {
    if (e.t === 'START') {
      starts[e.p]++;
      byActivation.set(e.a, { p: e.p, sta: e.sta, avail: null });
      defenseTurns[1 - e.p]++;
    } else if (e.t === 'AVAIL') {
      const x = byActivation.get(e.a); if (x) x.avail = e;
    } else if (e.t === 'REACT' && GUARD(e.card)) {
      guardTurns[e.p].add(e.a);
    } else if (e.t === 'GUARD_SET' && e.by !== 'passive') {
      guardSets[e.p]++;
    } else if (e.t === 'GUARD_SOAK' && e.pool === 'guard') {
      if (e.zone === 'CONTROL') controlSoaked[e.p] += e.d;
      else damageSoaked[e.p] += e.d;
    } else if (e.t === 'RX_BREATH' && GUARD(e.card)) {
      feePaid[e.p] += e.sta; feeDue[e.p] += e.sta;
    } else if (e.t === 'GC1_GUARD_BREATH') {
      feePaid[e.p] += e.paid; feeDue[e.p] += e.due;
    }
  }
  for (const x of byActivation.values()) if (x.sta === 0 && x.avail && !x.avail.attack) zeroBreathNoAttack[x.p]++;
  if (t2 && t2.k) {
    const empty = BUCKETS.indexOf('EMPTY'), single = BUCKETS.indexOf('SINGLE');
    for (const [key, buckets] of Object.entries(t2.k)) {
      const name = key.split('|')[0];
      const p = st.f.findIndex((f) => f.id.replace(/^fighter_/, '') === name);
      if (p >= 0) stuckES[p] += (buckets[empty] || 0) + (buckets[single] || 0);
    }
  }
  return {
    starts, defenseTurns, guardTurns: guardTurns.map((s) => s.size), guardSets,
    guardOffered: decisions.guardOffered.slice(), guardBest: decisions.guardBest.slice(), guardWindows: decisions.windows.slice(),
    damageSoaked, controlSoaked, feePaid, feeDue, zeroBreathNoAttack, stuckES,
  };
}
