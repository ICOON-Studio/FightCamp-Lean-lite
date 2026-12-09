// KD20 extra knockdown fields (the designer's asks): after each knockdown, what the downed man could still do, and what came next.
//   kx.ev[]  one per knockdown: { s: scorer, r: round, t: [get-up turn, first turn after], reKd, back, kdBack }
//     t[i] = [breath at its start, its AVAIL class, cards committed, cards with a target (attacks)] or null (the bout / round ended first)
//       t[0] is his own next turn (he starts it KNOCKED_DOWN: Recover Breath, Technical Stand-Up, a pass; the 2-place cap is on it),
//       t[1] the turn after (standing at MID)
//     reKd    1 if he was knocked down again in the same round;  back 1 if he landed damage before the bell of that round
//     kdBack  1 if he later knocked the scorer down
export function kxFields(st) {
  const L = st.log, ev = [];
  for (let i = 0; i < L.length; i++) {
    const e = L[i];
    if (e.t !== 'KNOCKDOWN') continue;
    const s = e.p, d = 1 - s;
    const t = [], out = { s, r: e.r, t, reKd: 0, back: 0, kdBack: 0 };
    let inRound = true, cur = null;
    for (let j = i + 1; j < L.length; j++) {
      const x = L[j];
      if (x.t === 'ROUND_END') inRound = false;
      if (x.t === 'START') { cur = x.p === d && t.length < 2 ? [x.sta, '', 0, 0] : null; if (cur) t.push(cur); }
      else if (cur && x.t === 'AVAIL' && x.p === d) cur[1] = x.cls;
      else if (cur && x.t === 'COMMIT' && x.p === d) { const c = x.cards ? x.cards.split(' ').filter(Boolean) : []; cur[2] = c.length; cur[3] = c.filter((y) => y.includes(':')).length; }
      if (x.t === 'KNOCKDOWN' && x.p === s && inRound) out.reKd = 1;
      if (x.t === 'DMG' && x.p === d && x.d > 0 && inRound) out.back = 1;
      if (x.t === 'KNOCKDOWN' && x.p === d) out.kdBack = 1;
    }
    while (t.length < 2) t.push(null);
    ev.push(out);
  }
  return { ev };
}
