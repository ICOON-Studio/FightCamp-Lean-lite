// ANSWER3 row fields from the event log: second answers, on what (a punch of the Combo fighter), Read feeds of the chain,
// the Boxer's chain (links reached), and answers a turn above 2 or a second answer without a Read (the brief's stop lines).
export function a3Fields(st) {
  const r = { feed: [0, 0], second: [0, 0], secondPunch: [0, 0], bad3: 0, badNoRead: 0, maxLink: [0, 0] };
  let n = 0, read = false, act = -1;
  for (const e of st.log) {
    switch (e.t) {
      case 'START': n = 0; read = false; act = e.p; break;
      case 'READ': read = true; break;
      case 'METER': if (e.kind === 'COMBO') { r.maxLink[e.p] = Math.max(r.maxLink[e.p], e.v); if (e.why === 'read') r.feed[e.p]++; } break;
      case 'REACT':
        n++;
        if (n > 2) r.bad3++;
        if (n >= 2) { r.second[e.p]++; if (st.C[e.vs].family === 'PUNCH') r.secondPunch[e.p]++; if (st.rules.answer2Read && !read) r.badNoRead++; }
        break;
    }
  }
  void act;
  return r;
}
