// ANSWERROW1: fingerprint of whole bout logs (hooks off = byte-identical). node answerrow1/fp_ar1.mjs CTL,FLR+BRE,BRM [n]
import { createHash } from 'node:crypto';
import { loadK20 } from '../kd20/load_k20.mjs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'];
export function fingerprint(C, n = 16) {
  const h = createHash('sha256');
  for (let i = 0; i < n; i++) { const s = hashSeed('fpAR1', i);
    const { st } = runMatch(C, F[i % 4], F[(i >> 2) % 4], makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {});
    h.update(JSON.stringify(st.log)); }
  return h.digest('hex').slice(0, 16);
}
if (process.argv[1] && process.argv[1].endsWith('fp_ar1.mjs')) {
  const n = +(process.argv[3] || 16);
  for (const a of (process.argv[2] || 'CTL').split(',')) console.log('FP', a, fingerprint(loadK20(a), n));
}
