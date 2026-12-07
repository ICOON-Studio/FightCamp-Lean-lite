// One summary row per bout, read from the event log (spec 27.2 telemetry subset).
export function summarize(st, meta) {
  const o = st.over, R = st.rules;
  const hp = [{ HEAD: R.head, BODY: R.body, LEGS: R.legs }, { HEAD: R.head, BODY: R.body, LEGS: R.legs }];
  const thr = { HEAD: 6, BODY: 10, LEGS: 8 };
  const firstThr = [0, 0];
  const plays = [{}, {}], dmg = [{ HEAD: 0, BODY: 0, LEGS: 0 }, { HEAD: 0, BODY: 0, LEGS: 0 }];
  const reacts = [], roundEnds = [];
  let fat6 = [false, false], dead = [0, 0], acts = [0, 0], played = false, cur = -1, kds = [0, 0], tds = [0, 0], groundActs = 0, startedOnGround = false;
  for (const e of st.log) {
    switch (e.t) {
      case 'START': cur = e.p; played = false; acts[e.p]++; startedOnGround = !['LONG', 'MID', 'CLOSE', 'CLINCH'].includes(e.pos); if (startedOnGround) groundActs++; break;
      case 'PLAY': played = true; plays[e.p][e.card] = (plays[e.p][e.card] || 0) + 1; break;
      case 'END': if (!played) dead[e.p]++; if (e.fat >= 6) fat6[e.p] = true; break;
      case 'DMG': {
        const t = 1 - e.p; dmg[e.p][e.z] += e.d; hp[t][e.z] -= e.d;
        if (!firstThr[t] && hp[t][e.z] <= thr[e.z]) firstThr[t] = e.a;
        break;
      }
      case 'REACT': reacts.push({ p: e.p, card: e.card, vs: e.vs, apLeft: e.ap, feint: !!e.feint }); break;
      case 'KNOCKDOWN': kds[e.p]++; break;
      case 'CONTROL_OK': if (e.pos === 'OPEN_GUARD' || e.pos === 'HALF_GUARD') { /* counted below via plays */ } break;
      case 'ROUND_END': roundEnds.push({ sta: e.sta, fat: e.fat, pos: e.ground }); break;
    }
  }
  for (let r = 0; r < st.score.length; r++) for (let p = 0; p < 2; p++) tds[p] += st.score[r][p].takedown;
  const loser = o.winner < 0 ? -1 : 1 - o.winner;
  const finish = !['DECISION', 'DRAW'].includes(o.method);
  return {
    ...meta, winner: o.winner, method: o.method, round: o.round, act: finish ? o.act + 1 : null, actNo: o.actNo,
    split: o.split || null, first: st.first, spiral: finish && loser >= 0 && firstThr[loser] > 0 && o.actNo - firstThr[loser] <= 2,
    firstThr, fat6, dead, acts, kds, tds, groundActs, plays, dmg, reacts, roundEnds,
    cards: o.cards ? Object.fromEntries(Object.entries(o.cards).map(([k, v]) => [k, v.tot])) : null,
  };
}
