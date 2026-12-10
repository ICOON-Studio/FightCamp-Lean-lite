// NWGREY2 probe: one build v the field under several threshold arms, the same seeds. node nwgrey2/probe2.mjs <field.json> <buildId> [n]
import { readFileSync } from 'node:fs';
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadNW2, ALL_THR2, trained } from './load2.mjs';
import { bars, owned } from './build2.mjs';
const [ff, id, nn] = process.argv.slice(2), n = +(nn || 4);
const F = JSON.parse(readFileSync(ff, 'utf8')), S = JSON.parse(readFileSync(ff.replace('field_', 'sample_'), 'utf8')), b = S.find((x) => x.id === id);
const mine = Object.keys(owned(trained(bars(b), b.art), ALL_THR2));
const arms = { none: null, all: ALL_THR2, mineOnly: 'MINE', ...Object.fromEntries(mine.map((k) => ['only ' + k, [k]])) };
for (const [nm, thr] of Object.entries(arms)) {
  const C = loadNW2('CTL', { builds: [b, ...F], thr: thr === 'MINE' ? ALL_THR2 : thr, thrV: 2, car: 'live' });
  if (thr === 'MINE') for (const k of Object.keys(C.rules.nwThr)) if (k !== b.id) C.rules.nwThr[k] = {};
  let w = 0, k = 0;
  for (const o of F) for (let i = 0; i < n; i++) { const seat = i % 2, s = hashSeed('nw2probe', o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id]; const st = runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st; w += st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0; k++; }
  console.log(id + ' ' + nm.padEnd(10) + ' ' + (100 * w / k).toFixed(1) + '% of ' + k + (thr === 'MINE' ? ' (owns ' + mine.join(',') + ')' : ''));
}
