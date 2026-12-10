// CLINCH1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/CLINCH1/rows node clinch1/tables_cl.mjs <offLabel,onLabel> [--swing] > docs/clinch1/tables.md
// The gates side by side (KD20 / DEADTURN2's measureD2: the 10 release gates + the READCARD1 bar), then the clinch's own bars from the
// ON pairs rows (cl field): the clinch share (all and by pairing), each fighter's own clinch cards in his bouts, the cards' use, grips,
// breaks, the cut line and TKO - CUT, the thinking premium (LOOKAHEAD v LOOKAHEAD_CLBLIND), the fixed-plan grid incl. the CL_ abusers,
// and (--swing) the solo swing of each new card for its owner (ONLY:<f>:<card> v NONE on the same seeds).
import { readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { gateTable, leverTable } from '../v14/tables14.mjs';
import { measureD2, balTable } from '../deadturn2/tables_d2.mjs';
import { load, planTable, premium, FIGHTERS, SHORT, pct } from '../v11/report.mjs';
import { X } from './load_cl.mjs';
const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/CLINCH1/rows';
const L = (f) => (existsSync(join(D, f + '.jsonl')) ? load(join(D, f + '.jsonl')) : []);
const f1 = (x) => (x == null || isNaN(x) ? '-' : (100 * x).toFixed(1));
const own = (fid) => (X.swaps[fid] || []).map(([, i]) => i).concat(X.kit[fid] || []);
const sideOf = (r, p) => (p === 0 ? r.fa : r.fb);
const out = [];
export function clinchNumbers(rows) {
  const n = rows.length, o = { n, acts: 0, cl: 0, byPair: {}, ownUse: {}, ownBouts: {}, card: {}, ev: {}, cutBouts: 0, g3: 0, tkoCut: 0, fin: 0, kdKnee: 0, dmg: {} };
  for (const r of rows) {
    const c = r.cl, key = [SHORT[r.fa], SHORT[r.fb]].sort().join(' v '), bp = o.byPair[key] || (o.byPair[key] = [0, 0]);
    o.acts += c.acts[0] + c.acts[1]; o.cl += c.cl[0] + c.cl[1]; bp[0] += c.cl[0] + c.cl[1]; bp[1] += c.acts[0] + c.acts[1];
    for (const p of [0, 1]) {
      const fid = sideOf(r, p), mine = own(fid);
      o.ownBouts[fid] = (o.ownBouts[fid] || 0) + 1;
      if (mine.some((id) => c.cards[p + ':' + id])) o.ownUse[fid] = (o.ownUse[fid] || 0) + 1;
    }
    for (const [k, v] of Object.entries(c.cards)) { const id = k.split(':')[1]; o.card[id] = o.card[id] || [0, 0]; o.card[id][0] += v; o.card[id][1]++; }
    for (const [k, v] of Object.entries(c.ev)) o.ev[k] = (o.ev[k] || 0) + v;
    for (const [k, v] of Object.entries(c.dmg)) o.dmg[k] = (o.dmg[k] || 0) + v;
    if (c.cutMax[0] || c.cutMax[1]) o.cutBouts++;
    if (c.cutMax[0] >= 3 || c.cutMax[1] >= 3) o.g3++;
    if (r.method === 'TKO_CUT') o.tkoCut++;
    if (!['DECISION', 'DRAW'].includes(r.method)) o.fin++;
    o.kdKnee += c.kdKnee;
  }
  o.share = o.cl / o.acts;
  return o;
}
function clinchTable(nm, o) {
  const t = ['| ' + nm + ' | number | bar |', '|---|---|---|'];
  t.push('| turns spent in the clinch (all 16 pairings) | ' + f1(o.share) + '% | 10-25 ' + (o.share >= 0.1 && o.share <= 0.25 ? 'PASS' : 'FAIL') + ' |');
  for (const f of FIGHTERS) { const u = (o.ownUse[f] || 0) / Math.max(1, o.ownBouts[f]); t.push('| ' + SHORT[f] + ': his own clinch cards played in his bouts | ' + f1(u) + '% | >= 15 ' + (u >= 0.15 ? 'PASS' : 'FAIL') + ' |'); }
  const tk = o.tkoCut / o.n;
  t.push('| TKO - CUT | ' + f1(tk) + '% (' + o.tkoCut + ') | 2-6 ' + (tk >= 0.02 && tk <= 0.06 ? 'PASS' : 'FAIL') + ' |');
  t.push('| finishes | ' + f1(o.fin / o.n) + '% | 25-60 ' + (o.fin / o.n >= 0.25 && o.fin / o.n <= 0.6 ? 'PASS' : 'FAIL') + ' |');
  t.push('| bouts with a cut / a grade-3 cut | ' + f1(o.cutBouts / o.n) + '% / ' + f1(o.g3 / o.n) + '% | - |');
  t.push('| knockdowns by a Knee to the Head a bout | ' + (o.kdKnee / o.n).toFixed(3) + ' | - |');
  t.push('| a bout: clinches ' + ((o.ev.CLINCH_IN || 0) / o.n).toFixed(2) + ', grips won ' + ((o.ev.GRIP || 0) / o.n).toFixed(2) + ' (head ' + ((o.ev.GRIP_HEAD || 0) / o.n).toFixed(2) + ', underhook ' + ((o.ev.GRIP_UNDER || 0) / o.n).toFixed(2) + ', front headlock ' + ((o.ev.GRIP_FHL || 0) / o.n).toFixed(2) + '), grips broken by an answer ' + ((o.ev.GRIP_LOST || 0) / o.n).toFixed(2) + ', taken by Pummel ' + ((o.ev.GRIP_TAKEN || 0) / o.n).toFixed(2) + ', slipped ' + ((o.ev.GRIP_SLIP || 0) / o.n).toFixed(2) + ' | | |');
  t.push('| a bout: breaks ' + ((o.ev.CLINCH_BREAK || 0) / o.n).toFixed(2) + ', failed ' + ((o.ev.BREAK_FAIL || 0) / o.n).toFixed(2) + ', referee breaks ' + ((o.ev.REF_BREAK || 0) / o.n).toFixed(2) + ', traps set ' + ((o.ev.TRAP || 0) / o.n).toFixed(2) + ' / fired ' + ((o.ev.TRAP_HIT || 0) / o.n).toFixed(2) + ', knee breath taken ' + ((o.ev.KNEE_BREATH || 0) / o.n).toFixed(2) + ', backs given ' + ((o.ev.BACK_GIVEN || 0) / o.n).toFixed(2) + ', doctor ' + ((o.ev.DOCTOR || 0) / o.n).toFixed(3) + ' | | |');
  return t.join('\n');
}
function pairTable(o) {
  const t = ['| pairing | turns in the clinch |', '|---|---:|'];
  for (const [k, v] of Object.entries(o.byPair).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1])) t.push('| ' + k + ' | ' + f1(v[0] / v[1]) + '% |');
  return t.join('\n');
}
function cardTable(o) {
  const t = ['| card | bouts it was played in (of all) | plays a bout where played | damage done (all bouts) |', '|---|---:|---:|---:|'];
  for (const c of X.cards) { const v = o.card[c.id] || [0, 0]; t.push('| ' + c.name + ' | ' + f1(v[1] / o.n) + '% | ' + (v[1] ? (v[0] / v[1]).toFixed(2) : '-') + ' | ' + (o.dmg[c.id] || 0) + ' |'); }
  return t.join('\n');
}
function premTable(nm) {
  const pr = premium(L('prem_' + nm)), t = ['| pair | strong wins | premium |', '|---|---:|---:|'];
  for (const [k, v] of Object.entries(pr)) t.push('| ' + k + ' | ' + f1(v) + '% | ' + (100 * v - 50).toFixed(1) + (k.includes('CLBLIND') ? (100 * v - 50 >= 5 ? ' PASS (>= 5)' : ' FAIL (>= 5)') : '') + ' |');
  return t.join('\n');
}
function gridTable(nm) {
  const g = L('grid_' + nm), tp = L('top_' + nm), t = [];
  for (const [title, rows] of [['the whole grid (n=25 a deck)', g], ['the picked plans re-run on fresh seeds (n=100 a deck)', tp]]) {
    if (!rows.length) continue;
    const pt = planTable(rows), all = Object.entries(pt).filter(([k]) => !['LOOKAHEAD', 'GREEDY', 'LOOKAHEAD_NOREAD'].includes(k)).map(([k, v]) => [k, v, Math.max(...FIGHTERS.map((f) => v[f]))]).sort((a, b) => b[2] - a[2]);
    t.push('\n' + title + ' - the 12 best + the best CL_ plan of each kind (win % v LOOKAHEAD, by deck):\n', '| plan | ' + FIGHTERS.map((f) => SHORT[f]).join(' | ') + ' | best |', '|---|' + FIGHTERS.map(() => '---:').join('|') + '|---:|');
    const shown = all.slice(0, 12);
    for (const k of ['CL_CLINCH', 'CL_KNEE', 'CL_ELBOW', 'CL_BREAK']) { const b = all.find(([p]) => p.startsWith(k + '/')); if (b && !shown.includes(b)) shown.push(b); }
    for (const [k, v, m] of shown) t.push('| ' + k + ' | ' + FIGHTERS.map((f) => f1(v[f])).join(' | ') + ' | ' + f1(m) + (m > 0.6 ? ' **over 60**' : '') + ' |');
  }
  return t.join('\n');
}
function looTable() {
  const files = readdirSync(D).filter((f) => f.startsWith('swing_cl_MINUS-')), base = {};
  for (const r of readdirSync(D).filter((f) => f.startsWith('swing_cl_ON_')).flatMap((f) => L(f.replace('.jsonl', '')))) { base[r.owner] = base[r.owner] || [0, 0]; base[r.owner][0] += r.winner < 0 ? 0.5 : r.winner === r.ownerSeat ? 1 : 0; base[r.owner][1]++; }
  const t = ['| card | owner | owner win % with the whole set | without this card | the card is worth (points) | 2-5? |', '|---|---|---:|---:|---:|---|'], v = [];
  for (const f of files.sort()) {
    const rows = L(f.replace('.jsonl', '')), own0 = rows[0] && rows[0].owner; if (!own0) continue;
    const w = rows.reduce((a, r) => a + (r.winner < 0 ? 0.5 : r.winner === r.ownerSeat ? 1 : 0), 0) / rows.length, b = base[own0] ? base[own0][0] / base[own0][1] : NaN, d = 100 * (b - w);
    v.push(d);
    t.push('| ' + f.split('-').slice(2).join('-').replace('.jsonl', '') + ' | ' + SHORT[own0] + ' | ' + f1(b) + ' | ' + f1(w) + ' | ' + d.toFixed(1) + ' | ' + (d >= 2 && d <= 5 ? 'yes' : Math.abs(d) > 6 ? '**above 6**' : 'no') + ' |');
  }
  t.push('\nRESULT: leave-one-out -> ' + v.filter((d) => d >= 2 && d <= 5).length + '/' + v.length + ' cards worth 2-5 points to their owner inside the set, ' + v.filter((d) => Math.abs(d) > 6).length + ' above 6, ' + v.filter((d) => d < 2).length + ' under 2');
  return t.join('\n');
}
function swingTable() {
  const files = readdirSync(D).filter((f) => f.startsWith('swing_cl_ONLY-')), base = {};
  for (const r of readdirSync(D).filter((f) => f.startsWith('swing_cl_NONE')).flatMap((f) => L(f.replace('.jsonl', '')))) { base[r.owner] = base[r.owner] || [0, 0]; base[r.owner][0] += r.winner < 0 ? 0.5 : r.winner === r.ownerSeat ? 1 : 0; base[r.owner][1]++; }
  const t = ['| card | owner | owner win % with no new card | with this card alone | swing (points) | 2-5? |', '|---|---|---:|---:|---:|---|'];
  const v = [];
  for (const f of files.sort()) {
    const rows = L(f.replace('.jsonl', '')), own0 = rows[0] && rows[0].owner; if (!own0) continue;
    const w = rows.reduce((a, r) => a + (r.winner < 0 ? 0.5 : r.winner === r.ownerSeat ? 1 : 0), 0) / rows.length, b = base[own0] ? base[own0][0] / base[own0][1] : NaN, d = 100 * (w - b);
    v.push(d);
    t.push('| ' + f.split('-').slice(2).join('-').replace('.jsonl', '') + ' | ' + SHORT[own0] + ' | ' + f1(b) + ' | ' + f1(w) + ' | ' + d.toFixed(1) + ' | ' + (d >= 2 && d <= 5 ? 'yes' : Math.abs(d) > 6 ? '**above 6**' : 'no') + ' |');
  }
  t.push('\nRESULT: swing -> ' + v.filter((d) => d >= 2 && d <= 5).length + '/' + v.length + ' cards move their owner 2-5 points, ' + v.filter((d) => Math.abs(d) > 6).length + ' above 6, ' + v.filter((d) => d < 2).length + ' under 2');
  return t.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables_cl.mjs')) {
  const labels = process.argv[2].split(','), ms = labels.map(measureD2).filter(Boolean);
  if (ms.length) out.push('### Release gates side by side\n', gateTable(ms), '\n### The READCARD1 bar\n', leverTable(ms), '\n### Balance\n', balTable(ms));
  for (const nm of labels) {
    const rows = L('pairs_' + nm);
    if (!rows.length || !rows[0].cl) continue;
    const o = clinchNumbers(rows);
    out.push('\n### The clinch on ' + nm + ' (' + o.n + ' LOOKAHEAD v LOOKAHEAD bouts)\n', clinchTable(nm, o), '\n', pairTable(o), '\n\n', cardTable(o));
    out.push('\n### Premiums on ' + nm + '\n', premTable(nm));
    out.push('\n### The fixed-plan grid on ' + nm, gridTable(nm));
    out.push('\nRESULT_CL ' + nm + ' share ' + f1(o.share) + ' tkoCut ' + f1(o.tkoCut / o.n) + ' finishes ' + f1(o.fin / o.n) + ' own ' + FIGHTERS.map((f) => SHORT[f] + ' ' + f1((o.ownUse[f] || 0) / Math.max(1, o.ownBouts[f]))).join(' '));
  }
  if (process.argv.includes('--swing')) out.push('\n### The solo swing (the card alone; the field has no new card)\n', swingTable());
  if (process.argv.includes('--loo')) out.push('\n### Leave-one-out (the card inside the whole set; the field has every new card)\n', looTable());
  console.log(out.join('\n'));
}
