// RULEIDEAS1 row field ri: what the four keys did in one bout, read from the tallies (st.riT) and the engine log.
//   t      tallies 'p:arm_<k>' / 'p:fire_<k>' (A: today's or the kept counters' fires; k = pw / tape / chop / rib)
//   rep    per seat: [plays of a card that had landed unanswered on him earlier this round, all plays] (D: repeated cards)
//   seen   per seat: cards shown face up by Seen it (SEEN_SHOWN)
//   pair   per seat: [returns, cards returned, returns with a returned card played in his next turn, returns that brought a card back]
//   corner per seat: { WATER, ADVICE, PLAN } picks
export function riFields(st) {
  const L = st.log || [], o = { t: st.riT || {}, rep: [[0, 0], [0, 0]], seen: [0, 0], pair: [[0, 0, 0, 0], [0, 0, 0, 0]], corner: [{}, {}] };
  let cur = null, round = 0;
  const landedOn = [new Set(), new Set()]; // ids that landed unanswered on seat d this round
  const close = () => { if (cur && cur.landed && !cur.rx) landedOn[1 - cur.p].add(cur.card); cur = null; };
  const pend = [null, null];
  for (const e of L) {
    if (e.r !== round) { close(); round = e.r; landedOn[0].clear(); landedOn[1].clear(); }
    switch (e.t) {
      case 'SLOT': close(); cur = { p: e.p, card: e.card, rx: false, landed: false };
        o.rep[e.p][1]++; if (landedOn[1 - e.p].has(e.card)) o.rep[e.p][0]++; break;
      case 'REACT': if (cur) cur.rx = true; break;
      case 'DMG': if (cur && e.p === cur.p && e.d >= 0) cur.landed = true; break;
      case 'CONTROL_OK': if (cur && e.p === cur.p) cur.landed = true; break;
      case 'END': case 'ROUND_END': close(); break;
      case 'SEEN_SHOWN': o.seen[e.p]++; break;
      case 'PAIR_RETURN': { const got = e.got ? e.got.split(',') : []; o.pair[e.p][0]++; o.pair[e.p][1] += got.length; if (got.length) o.pair[e.p][3]++; pend[e.p] = got.length ? got : null; break; }
      case 'COMMIT': if (pend[e.p]) { const ids = e.cards.split(' ').map((x) => x.split(':')[0]); if (pend[e.p].some((g) => ids.includes(g))) o.pair[e.p][2]++; }
        if (e.cards !== undefined) pend[e.p] = null; break;
      case 'CORNER': o.corner[e.p][e.pick] = (o.corner[e.p][e.pick] || 0) + 1; break;
    }
  }
  close();
  return o;
}
