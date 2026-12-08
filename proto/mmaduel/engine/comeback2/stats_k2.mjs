// COMEBACK2 row fields, from the event log: the knockdown's own numbers.
//   kd[p]      knockdowns scored by p;  first = the scorer of the bout's first knockdown (-1 none)
//   kds        [[scorer, round, gapBefore]] for each knockdown: gapBefore = (other man's head+body+legs) - (scorer's) on the bars
//              just before the blow that dropped him (a positive gap = the scorer was behind)
//   cost       sums of the KD_COST lines: breath taken, places capped, rattle hits (extra head damage dealt), Reads lost / gained,
//              Momentum gained / wiped;  maxDown = most knockdowns one man suffered
export function k2Fields(st) {
  const R = st.rules, hp = [[R.head, R.body, R.legs], [R.head, R.body, R.legs]], Z = { HEAD: 0, BODY: 1, LEGS: 2 };
  const r = { kd: [0, 0], first: -1, kds: [], cost: { sta: 0, places: 0, rattleDmg: 0, readLoss: 0, readGain: 0, mom: 0, momWipe: 0 }, maxDown: 0 };
  const tot = (p) => hp[p][0] + hp[p][1] + hp[p][2];
  let prev = null, rattle = [0, 0];
  for (const e of st.log) {
    switch (e.t) {
      case 'DMG': { const t = 1 - e.p; prev = tot(t) - tot(e.p); if (e.z === 'HEAD' && rattle[t] && e.d > 0) r.cost.rattleDmg += rattle[t]; hp[t][Z[e.z]] = Math.max(0, hp[t][Z[e.z]] - e.d); break; }
      case 'KNOCKDOWN': r.kd[e.p]++; if (r.first < 0) r.first = e.p; r.kds.push([e.p, e.r, prev == null ? 0 : prev]); break;
      case 'KD_COST': {
        if (e.sta) r.cost.sta -= e.sta; if (e.places) r.cost.places++; if (e.reads) r.cost.readLoss -= e.reads; if (e.readGain) r.cost.readGain += e.readGain;
        if (e.mom) r.cost.mom += e.mom; if (e.momWipe) r.cost.momWipe -= e.momWipe; if (e.rattle) rattle[e.p] = e.rattle; break;
      }
      case 'ROUND_END': rattle = [0, 0]; break;
    }
  }
  r.maxDown = Math.max(r.kd[0], r.kd[1]);
  return r;
}
