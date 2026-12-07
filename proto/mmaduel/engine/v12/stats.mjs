// One summary row per v1.2 bout (MMACORE3): v11's telemetry + patch 1.2's activation classes, action quality (patch 9),
// cage / momentum / LIMPING loops, edge repeats, progress events.
export function summarize(st, meta) {
  const o = st.over;
  const z = () => ({ HEAD: 0, BODY: 0, LEGS: 0 });
  const r = {
    ...meta, winner: o.winner, method: o.method, round: o.round, actNo: o.actNo, first: st.first, majority: o.majority ?? null,
    sum: o.sum || null, kds: [0, 0], tds: [0, 0], ref: 0, slots: [0, 0], feints: [0, 0], idle: [0, 0], fizz: [0, 0], reads: [0, 0],
    reacts: [0, 0], readReacts: [0, 0], res: { FULL: 0, PARTIAL: 0, FAIL: 0 }, misfit: 0, baited: [0, 0], dmg: [z(), z()],
    subMax: 0, kdRetreat: 0, follow: 0, gassed: [false, false], momMax: [0, 0], roundEnds: [], plays: [{}, {}], groundActs: 0,
    rxOn: {}, crits: [0, 0], misses: [0, 0],
    // v12
    cls: [{}, {}], basicOnly: [0, 0], cardAvail: [0, 0], acts: [0, 0], apUsed: [0, 0], fizzAp: [0, 0], staStart: [0, 0],
    rxOpp: [0, 0], rxFit: [0, 0], rxSpec: [0, 0], coverUsed: [0, 0], progress: [0, 0], sweeps: [0, 0], subTries: [0, 0],
    finTries: [0, 0], momSpent: [0, 0], cage3: 0, cageEv: 0, limp: [0, 0], edgeRepeat: 0, standups: [0, 0], pivots: 0,
    disengage: 0, kdStandups: 0, readsLeft: st.f.map((f) => f.reads), momEnd: st.f.map((f) => f.mom),
  };
  let cur = -1;
  const C = st.C;
  for (const e of st.log) {
    switch (e.t) {
      case 'START': cur = e.p; r.acts[e.p]++; r.staStart[e.p] += e.sta; if (!['STANDING', 'CLINCH'].includes(e.at)) r.groundActs++; if (e.cage >= 3) r.cage3++; break;
      case 'AVAIL': r.cls[e.p][e.cls] = (r.cls[e.p][e.cls] || 0) + 1; if (e.basicOnly) r.basicOnly[e.p]++; if (e.card) r.cardAvail[e.p]++; break;
      case 'COMMIT': if (!e.cards) r.idle[e.p]++; r.apUsed[e.p] += e.ap || 0; break;
      case 'SLOT': {
        r.slots[e.p]++; r.plays[e.p][e.card] = (r.plays[e.p][e.card] || 0) + 1;
        if (e.card === 'shoulder_feint') r.feints[e.p]++;
        const c = C[e.card];
        if (c.kind === 'SUB') { r.subTries[e.p]++; r.finTries[e.p]++; }
        else if (c.kind === 'STRIKE') { const t = st.f[1 - e.p]; if (e.zone && (e.zone === 'HEAD' ? t.head : e.zone === 'BODY' ? t.body : t.legs) >= 0) r.strikes = (r.strikes || 0) + 1; }
        break;
      }
      case 'FIZZLE': r.fizz[e.p]++; r.fizzAp[e.p] += C[e.card].ap; break;
      case 'READ': r.reads[e.p]++; break;
      case 'RXOPP': if (e.token) { r.rxOpp[e.p]++; if (e.fit) r.rxFit[e.p]++; if (e.spec) r.rxSpec[e.p]++; } break;
      case 'REACT': r.reacts[e.p]++; if (e.read) r.readReacts[e.p]++; if (e.card === 'basic_cover') r.coverUsed[e.p]++; r.rxOn[e.card + '>' + e.vs] = (r.rxOn[e.card + '>' + e.vs] || 0) + 1; break;
      case 'CONTEST': r.res[e.res]++; if (e.fit === false) r.misfit++; break;
      case 'BAITED': r.baited[e.p]++; break;
      case 'DMG': r.dmg[e.p][e.z] += e.d; break;
      case 'KNOCKDOWN': r.kds[e.p]++; break;
      case 'CRIT': r.crits[e.p]++; break;
      case 'MISS': r.misses[e.p]++; break;
      case 'CONTROL_OK':
        if (['single_leg', 'double_leg', 'bodylock_throw'].includes(e.card)) r.tds[e.p]++;
        if (e.card === 'follow_down_basic') r.follow++;
        if (e.card.startsWith('technical_standup')) { r.standups[e.p]++; }
        if (e.sub > r.subMax) r.subMax = e.sub;
        break;
      case 'PROGRESS': r.progress[e.p]++; if (e.why === 'sweep') r.sweeps[e.p]++; break;
      case 'MOM_SPENT': r.momSpent[e.p]++; break;
      case 'CAGE': r.cageEv++; break;
      case 'PIVOT_OUT': r.pivots++; break;
      case 'LIMPING': r.limp[e.p]++; break;
      case 'EDGE_REPEAT': r.edgeRepeat++; break;
      case 'DISENGAGE': r.disengage++; break;
      case 'REF_STANDUP': r.ref++; break;
      case 'KD_RETREAT': r.kdRetreat++; break;
      case 'END': if (e.fat >= 3) r.gassed[e.p] = true; break;
      case 'ROUND_END': r.roundEnds.push({ sta: e.sta, fat: e.fat, at: e.at }); break;
    }
  }
  // finish attempts: submission attempts + strikes thrown at a zone with a quarter or less of its health left
  r.momMax = st.f.map((f) => f.mom);
  return r;
}
