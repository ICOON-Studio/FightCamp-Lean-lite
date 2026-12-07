// One summary row per v1.1 bout, read from the event log (the telemetry the report and the gates need).
export function summarize(st, meta) {
  const o = st.over;
  const z = () => ({ HEAD: 0, BODY: 0, LEGS: 0 });
  const r = {
    ...meta, winner: o.winner, method: o.method, round: o.round, actNo: o.actNo, first: st.first, majority: o.majority ?? null,
    sum: o.sum || null, kds: [0, 0], tds: [0, 0], ref: 0, slots: [0, 0], feints: [0, 0], idle: [0, 0], fizz: [0, 0], reads: [0, 0],
    reacts: [0, 0], readReacts: [0, 0], res: { FULL: 0, PARTIAL: 0, FAIL: 0 }, misfit: 0, baited: [0, 0], dmg: [z(), z()],
    subMax: 0, kdRetreat: 0, follow: 0, gassed: [false, false], momMax: [0, 0], roundEnds: [], plays: [{}, {}], groundActs: 0,
    rxOn: {}, crits: [0, 0], misses: [0, 0], strikes: [0, 0],
  };
  let committed = false, cur = -1;
  for (const e of st.log) {
    switch (e.t) {
      case 'START': cur = e.p; committed = false; if (!['STANDING', 'CLINCH'].includes(e.at)) r.groundActs++; break;
      case 'COMMIT': if (!e.cards) r.idle[e.p]++; break;
      case 'SLOT': r.slots[e.p]++; r.plays[e.p][e.card] = (r.plays[e.p][e.card] || 0) + 1; if (e.card === 'shoulder_feint') r.feints[e.p]++; break;
      case 'FIZZLE': r.fizz[e.p]++; break;
      case 'READ': r.reads[e.p]++; break;
      case 'REACT': r.reacts[e.p]++; if (e.read) r.readReacts[e.p]++; r.rxOn[e.card + '>' + e.vs] = (r.rxOn[e.card + '>' + e.vs] || 0) + 1; break;
      case 'CONTEST': r.res[e.res]++; if (e.fit === false) r.misfit++; break;
      case 'BAITED': r.baited[e.p]++; break;
      case 'DMG': r.dmg[e.p][e.z] += e.d; break;
      case 'KNOCKDOWN': r.kds[e.p]++; break;
      case 'CRIT': r.crits[e.p]++; break;
      case 'MISS': r.misses[e.p]++; break;
      case 'CONTROL_OK': if (e.card === 'single_leg' || e.card === 'double_leg' || e.card === 'bodylock_throw') r.tds[e.p]++; if (e.card === 'follow_down') r.follow++; if (e.sub > r.subMax) r.subMax = e.sub; break;
      case 'REF_STANDUP': r.ref++; break;
      case 'KD_RETREAT': r.kdRetreat++; break;
      case 'END': if (e.fat >= 3) r.gassed[e.p] = true; break;
      case 'ROUND_END': r.roundEnds.push({ sta: e.sta, fat: e.fat, at: e.at }); break;
    }
  }
  r.momMax = st.f.map((f) => f.mom);
  return r;
}
