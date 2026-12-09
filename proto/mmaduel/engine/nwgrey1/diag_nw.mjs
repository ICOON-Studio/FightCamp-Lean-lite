// NWGREY1 diagnosis: each build of a list v each of a field, n bouts a pairing, per opponent win % + how the build wins / loses
// node nwgrey1/diag_nw.mjs <builds.json> <field.json> [n] [thr]
import { readFileSync } from 'node:fs';
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle */ }
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadNW } from './load_nw.mjs';
import { ALL_THR, buildId, bars, statsOf, BARS } from './build.mjs';
const [bf, ff, nn, th] = process.argv.slice(2), n = +(nn || 10);
const ids = (l) => l.map((b) => ({ ...b, id: b.id || buildId(b) }));
const B = ids(JSON.parse(readFileSync(bf, 'utf8'))), Fd = ids(JSON.parse(readFileSync(ff, 'utf8')));
const C = loadNW(process.env.NW_ARM || 'CTL', { builds: [...B, ...Fd], thr: th === 'all' ? ALL_THR : null });
const byArt = {};
for (const b of B) {
  let W = 0, N = 0; const per = [], how = {};
  for (const o of Fd) {
    let w = 0;
    for (let i = 0; i < n; i++) {
      const seat = i % 2, s = hashSeed('nwdiag', b.id, o.id, i), [fa, fb] = seat ? [o.id, b.id] : [b.id, o.id];
      const st = runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
      const r = st.over.winner < 0 ? 0.5 : st.over.winner === seat ? 1 : 0; w += r;
      const k = (r === 1 ? 'W ' : r === 0 ? 'L ' : 'D ') + st.over.method; how[k] = (how[k] || 0) + 1;
    }
    W += w; N += n; per.push(o.id.replace('nw_', '') + ' ' + Math.round(100 * w / n));
  }
  (byArt[b.art] = byArt[b.art] || []).push(W / N);
  if (!process.env.NW_QUIET) console.log(b.id + ' [' + BARS.map((k) => bars(b)[k]).join('/') + '] ' + (100 * W / N).toFixed(1) + '% | ' + per.join(', ') + ' | ' + Object.entries(how).sort().map(([k, v]) => k + ' ' + v).join(', '));
}
console.log('BY ART ' + Object.entries(byArt).map(([a, l]) => a + ' ' + (100 * l.reduce((x, y) => x + y, 0) / l.length).toFixed(1) + ' (' + l.map((x) => Math.round(100 * x)).join('/') + ')').join(' | '));
