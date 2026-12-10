// CLINCH1 diagnostic: the life of a cut (opened by what, in which round, head hits on a cut man, grows, grade at each bell)
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadCL } from './load_cl.mjs';
const C = loadCL('ON'), n = +(process.argv[2] || 40);
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
const o = { bouts: 0, open: {}, openR: [0, 0, 0], grow: [0, 0, 0, 0], headHitsOnCut: 0, cleanOnCut: 0, bellG: { 1: [0, 0, 0, 0], 2: [0, 0, 0, 0] }, g3R: [0, 0, 0] };
for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
  const s = hashSeed('diagcut', fa, fb, i), st = runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
  o.bouts++;
  const cut = [0, 0];
  for (const e of st.log) {
    if (e.t === 'CUT') { cut[e.p] = e.g; o.grow[e.g]++; if (e.g === 1) { o.open[e.by] = (o.open[e.by] || 0) + 1; o.openR[e.r - 1]++; } if (e.g === 3) o.g3R[e.r - 1]++; }
    if (e.t === 'CORNER') cut[e.p] = e.g;
    if (e.t === 'DMG' && e.z === 'HEAD' && cut[1 - e.p] >= 1) { o.headHitsOnCut++; if (e.d > 0) o.cleanOnCut++; }
    if (e.t === 'ROUND_END' && e.r <= 2) for (const p of [0, 1]) o.bellG[e.r][cut[p]]++;
  }
}
console.log(JSON.stringify(o));
