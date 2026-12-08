// ANSWER2 row fields, from the event log: answers given per defended turn (0 / 1 / 2+), the second answers (and what they
// were), and per attack-slot place (1st / 2nd / 3rd card of the strip): attacks thrown, answered, landed (a DMG or CONTROL_OK
// by the attacker before the next card). A Feint is not an attack here.
export function a2Fields(st) {
  const C = st.C, F = () => [0, 0, 0];
  const r = { defTurns: [0, 0], ansHist: [[0, 0, 0], [0, 0, 0]], second: [0, 0], secondCover: [0, 0], secondRead: [0, 0], maxN: 0,
    atk: [F(), F()], atkAns: [F(), F()], atkLand: [F(), F()] };
  let act = -1, nAns = 0, slot = null;
  const close = () => { if (act >= 0) { const d = 1 - act; r.defTurns[d]++; r.ansHist[d][Math.min(2, nAns)]++; } };
  for (const e of st.log) {
    switch (e.t) {
      case 'START': close(); act = e.p; nAns = 0; slot = null; break;
      case 'SLOT': {
        const c = C[e.card];
        slot = c.tell === 'ATTACK' && c.kind !== 'FEINT' && e.k < 3 ? { p: e.p, k: e.k, land: false } : null;
        if (slot) r.atk[e.p][e.k]++;
        break;
      }
      case 'REACT':
        nAns++; if (nAns > r.maxN) r.maxN = nAns;
        if (nAns >= 2) { r.second[e.p]++; if (e.card === 'basic_cover') r.secondCover[e.p]++; if (e.read) r.secondRead[e.p]++; }
        if (slot && e.k === slot.k) r.atkAns[slot.p][slot.k]++;
        break;
      case 'DMG': case 'CONTROL_OK': if (slot && e.p === slot.p && !slot.land) { slot.land = true; r.atkLand[slot.p][slot.k]++; } break;
      case 'END': case 'OVER': slot = null; break;
    }
  }
  close();
  return r;
}
