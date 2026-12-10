// CLINCH1 design-round scan (trial size): 16 pairings x n LOOKAHEAD v LOOKAHEAD in-process, a design's keys / swaps, the numbers
// the bars need (clinch share, fighters, worst pairing, finishes, TKO - CUT, own-card use, card plays). Rows are not written.
// node clinch1/scan_cl.mjs <n> [--keys JSON] [--swaps JSON] [--arm ON|OFF] [--tag name]
import { setPriority } from 'node:os';
try { setPriority(19); } catch (e) { /* idle */ }
import { runMatch } from '../v12/turn.mjs';
import { makeLookahead } from '../v12/bots.mjs';
import { hashSeed } from '../rng.mjs';
import { loadCL, X } from './load_cl.mjs';
import { clFields } from './stats_cl.mjs';
import { clinchNumbers } from './tables_cl.mjs';
const a = process.argv.slice(2), opt = (k, d) => { const i = a.indexOf('--' + k); return i >= 0 ? a[i + 1] : d; };
const n = +a[0], arm = opt('arm', 'ON'), o = {};
if (opt('keys')) o.keys = JSON.parse(opt('keys'));
if (opt('swaps')) o.swaps = { ...X.swaps, ...JSON.parse(opt('swaps')) };
const C = loadCL(arm, o);
if (opt('drop')) C.basics = C.basics.filter((id) => !opt('drop').split(',').includes(id));
if (opt('cards')) for (const [id, ch] of Object.entries(JSON.parse(opt('cards')))) C.cards[id] = { ...C.cards[id], ...ch };
if (o.swaps) for (const [fid, list] of Object.entries(o.swaps)) { const base = loadCL('NONE').decks[fid].slice(); for (const [out, inn] of list) base[base.indexOf(out)] = inn; C.decks[fid] = base; }
const F = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'], S = { fighter_pressure_boxer: 'B', fighter_kickboxer: 'K', fighter_chain_wrestler: 'W', fighter_bjj_technician: 'J' };
const rows = [], win = {}, pair = {};
const PF = opt('pairs') ? opt('pairs').split(',').map((p) => p.split(':').map((x) => F.find((f) => f.includes(x)))) : null;
const wanted = (fa, fb) => !PF || PF.some(([x, y]) => (x === fa && y === fb) || (x === fb && y === fa));
for (const fa of F) for (const fb of F) for (let i = 0; i < n; i++) {
  if (!wanted(fa, fb)) continue;
  const s = hashSeed('scanCL', fa, fb, i), st = runMatch(C, fa, fb, makeLookahead(hashSeed(s, 'a')), makeLookahead(hashSeed(s, 'b')), s, {}).st;
  const r = { fa, fb, winner: st.over.winner, method: st.over.method, cl: clFields(st) };
  rows.push(r);
  if (fa !== fb) for (const [f, p] of [[fa, 0], [fb, 1]]) { const w = r.winner < 0 ? 0.5 : r.winner === p ? 1 : 0; win[f] = win[f] || [0, 0]; win[f][0] += w; win[f][1]++; const k = S[f] + ' v ' + S[p ? fa : fb]; pair[k] = pair[k] || [0, 0]; pair[k][0] += w; pair[k][1]++; }
}
const c = clinchNumbers(rows), p1 = (x) => (100 * x).toFixed(1);
const worst = Object.entries(pair).map(([k, v]) => [k, v[0] / v[1]]).sort((x, y) => y[1] - x[1]);
const meth = {}; for (const r of rows) meth[r.method] = (meth[r.method] || 0) + 1;
console.log('SCAN ' + opt('tag', arm) + ' n=' + rows.length + ' share ' + p1(c.share) + ' fin ' + p1(c.fin / c.n) + ' tkoCut ' + p1(c.tkoCut / c.n) + ' cut bouts ' + p1(c.cutBouts / c.n) + ' g3 ' + p1(c.g3 / c.n));
console.log('  fighters ' + F.filter((f) => win[f]).map((f) => S[f] + ' ' + p1(win[f][0] / win[f][1])).join(' ') + ' | worst ' + worst.slice(0, 3).map(([k, v]) => k + ' ' + p1(v)).join(', '));
console.log('  own use ' + F.filter((f) => c.ownBouts[f]).map((f) => S[f] + ' ' + p1((c.ownUse[f] || 0) / c.ownBouts[f])).join(' ') + ' | methods ' + JSON.stringify(meth));
console.log('  by pair ' + Object.entries(c.byPair).map(([k, v]) => k.replace(/fighter_|pressure_|chain_|_technician/g, '') + ' ' + p1(v[0] / v[1])).join(', '));
console.log('  cards ' + X.cards.map((x) => x.id + ' ' + p1(((c.card[x.id] || [0, 0])[1]) / c.n)).join(', '));
console.log('  ev/bout ' + Object.entries(c.ev).map(([k, v]) => k + ' ' + (v / c.n).toFixed(2)).join(', '));
