// COMEBACK1 row fields, from the event log. The same fields for the control and every arm, so the control's "would have armed"
// moments (virtual arming, by the same rules on the same bars) are the baseline for the arms' real ones.
//   v[T] = [act or -1, act or -1]: the first activation at whose start fighter p was behind by T+ health points (kd rule, T = 2..16)
//   vu   = the first activation at whose start one of his zones was at half or less (unlock rule)
//   arm / fire / land / cbkd per fighter: the first real CB_ARM act, the chances fired, the ones that landed (damage), the knockdowns
//   they made; nArm = CB_ARM events; kd = every knockdown (any cause); armedAhead = a CB_ARM logged with gap < the arm's threshold
export const TS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16];
export function cbFields(st) {
  const R = st.rules, max = [R.head, R.body, R.legs], hp = [max.slice(), max.slice()], Z = { HEAD: 0, BODY: 1, LEGS: 2 };
  const v = {}; for (const T of TS) v[T] = [-1, -1];
  const r = { v, vu: [-1, -1], arm: [-1, -1], nArm: [0, 0], disarm: [0, 0], fire: [0, 0], land: [0, 0], cbkd: [0, 0], kd: [0, 0], fireAct: [-1, -1], minArmGap: [99, 99], kdAt: [] };
  let cbSlot = -1;
  for (const e of st.log) {
    switch (e.t) {
      case 'DMG': { const t = 1 - e.p; hp[t][Z[e.z]] = Math.max(0, hp[t][Z[e.z]] - e.d); if (cbSlot === e.p && e.d > 0) { r.land[e.p]++; cbSlot = -1; } break; }
      case 'START': {
        const p = e.p, gap = hp[1 - p].reduce((a, b) => a + b, 0) - hp[p].reduce((a, b) => a + b, 0);
        for (const T of TS) if (gap >= T && v[T][p] < 0) v[T][p] = e.a;
        if (r.vu[p] < 0 && hp[p].some((x, i) => x <= 0.5 * max[i])) r.vu[p] = e.a;
        cbSlot = -1; break;
      }
      case 'CB_ARM': r.nArm[e.p]++; if (r.arm[e.p] < 0) r.arm[e.p] = e.a; r.minArmGap[e.p] = Math.min(r.minArmGap[e.p], e.gap); break;
      case 'CB_DISARM': r.disarm[e.p]++; break;
      case 'CB_FIRE': r.fire[e.p]++; if (r.fireAct[e.p] < 0) r.fireAct[e.p] = e.a; cbSlot = e.p; break;
      case 'CB_KD': r.cbkd[e.p]++; r.kdAt.push([e.p, e.r]); break;
      case 'KNOCKDOWN': r.kd[e.p]++; break;
      case 'SLOT': case 'END': if (e.t === 'END' || (cbSlot >= 0 && e.card !== 'puncher_chance' && e.card !== 'last_stand')) cbSlot = -1; break;
    }
  }
  return r;
}
