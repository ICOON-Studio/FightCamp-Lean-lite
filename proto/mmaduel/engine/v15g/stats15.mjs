// GUARDPOOL1 row = the READCARD1 row (v14/stats14.mjs) + the answer mix, the pools, the zone guess and the turn types:
// ans {COVER|GUARD|GUARD_ZONE|GUARD_COVER|SPEC: n}, ansCards {id: n}, soak {guard, passive}, rxBreath, zoneTurns / zoneOff (a zone
// Guard set and a strike of that turn aimed elsewhere), tt {'MANY|ONE|ONEBIG' + '|' + answer: [turns, taken, hit back]}.
import { summarize14 } from '../v14/stats14.mjs';

export const ansKind = (id, R) => (id === 'basic_cover' ? (R.coverGuard > 0 ? 'GUARD_COVER' : 'COVER') : id === 'guard' ? 'GUARD' : id.startsWith('guard_') ? 'GUARD_ZONE' : 'SPEC');
export function summarize15(st, meta) {
  const r = summarize14(st, meta), R = st.rules, C = st.C;
  r.ans = {}; r.ansCards = {}; r.soak = { guard: 0, passive: 0 }; r.gset = 0; r.rxBreath = 0; r.zoneTurns = 0; r.zoneOff = 0; r.tt = {};
  const acts = new Map();
  for (const e of st.log) {
    if (e.a == null) continue;
    let A = acts.get(e.a);
    if (!A) { A = { att: -1, strikes: 0, big: false, ans: null, taken: 0, back: 0, zone: null, zstrikes: [] }; acts.set(e.a, A); }
    switch (e.t) {
      case 'START': A.att = e.p; break;
      case 'SLOT': if (C[e.card].kind === 'STRIKE') { A.strikes++; if (C[e.card].dmg >= 5) A.big = true; if (A.zone) A.zstrikes.push(e.zone); else A.pre = e.zone; } break;
      case 'REACT': r.ans[ansKind(e.card, R)] = (r.ans[ansKind(e.card, R)] || 0) + 1; r.ansCards[e.card] = (r.ansCards[e.card] || 0) + 1; if (!A.ans) A.ans = ansKind(e.card, R); break;
      case 'GUARD_SET': if (e.by !== 'passive') { r.gset++; if (e.zone !== 'ALL') { A.zone = e.zone; if (A.pre) A.zstrikes.push(A.pre); } } break;
      case 'GUARD_SOAK': r.soak[e.pool] += e.d; break;
      case 'RX_BREATH': r.rxBreath += e.sta; break;
      case 'DMG': if (e.p === A.att) A.taken += e.d; else A.back += e.d; break;
    }
  }
  for (const A of acts.values()) {
    if (A.zone && A.zstrikes.length) { r.zoneTurns++; if (A.zstrikes.some((z) => z !== A.zone)) r.zoneOff++; }
    if (!A.strikes) continue;
    const k = (A.strikes >= 2 ? 'MANY' : A.big ? 'ONEBIG' : 'ONE') + '|' + (A.ans || 'NONE');
    const t = r.tt[k] || (r.tt[k] = [0, 0, 0]);
    t[0]++; t[1] += A.taken; t[2] += A.back;
  }
  return r;
}
