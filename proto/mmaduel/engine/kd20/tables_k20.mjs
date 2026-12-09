// KD20 tables: MMA_ROWS=E:/FightCamp/wt_tmp/KD20/rows node kd20/tables_k20.mjs k20_CTL,k20_BRM > docs/kd20/tables.md
// DEADTURN2's measureD2 (release gates with the fixed-plan grid, the READCARD1 bar, Read premium, fighters, finishes, the four-way turn
// split) + CAGE1's cage table + COMEBACK2's knockdown numbers + the designer's knockdown asks (second knockdowns, upsets when ahead,
// by round and matchup, what the downed man can still do after he rises: stats_k20.mjs).
import { gateTable, leverTable, fighterLine } from '../v14/tables14.mjs';
import { measureD2, splitTable, fighterSplit, balTable, readTable } from '../deadturn2/tables_d2.mjs';
import { cageOf } from '../cage1/tables_c1.mjs';
import { k2Numbers } from '../comeback2/tables_k2.mjs';
import { pct } from '../v11/report.mjs';
const S = { pressure_boxer: 'Boxer', kickboxer: 'Kickboxer', chain_wrestler: 'Wrestler', bjj_technician: 'BJJ' };
const sh = (f) => S[f.replace('fighter_', '')];
const f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
export function kdx(P) {
  const n = P.length, o = { n, kd: 0, b2: 0, b1: 0, reKd: 0, kdBack: 0, back: 0, ev: 0, round: [0, 0, 0], rk: {}, maxDown: 0,
    up: { n: 0, sta: 0, cls: {}, cards: 0 }, nx: { n: 0, sta: 0, cls: {}, cards: 0, atk: 0, atk0: 0 },
    ahead: [0, 0], ahead5: [0, 0], second: [0, 0], fight: {}, ends: {} };
  for (const r of P) {
    const k = r.k2, x = r.kx.ev, tot = k.kd[0] + k.kd[1];
    o.kd += tot; if (tot >= 1) o.b1++; if (tot >= 2) o.b2++; o.maxDown = Math.max(o.maxDown, k.maxDown);
    if (k.maxDown >= 2) o.second[0]++;
    if (k.first >= 0) { const downed = 1 - k.first; if (k.kd[k.first] >= 2) o.second[1]++; void downed; }
    for (const e of x) {
      o.ev++; o.round[e.r - 1]++; o.reKd += e.reKd; o.kdBack += e.kdBack; o.back += e.back;
      if (e.t[0]) { o.up.n++; o.up.sta += e.t[0][0]; o.up.cls[e.t[0][1]] = (o.up.cls[e.t[0][1]] || 0) + 1; o.up.cards += e.t[0][2]; }
      if (e.t[1]) { o.nx.n++; o.nx.sta += e.t[1][0]; o.nx.cls[e.t[1][1]] = (o.nx.cls[e.t[1][1]] || 0) + 1; o.nx.cards += e.t[1][2]; o.nx.atk += e.t[1][3]; if (!e.t[1][3]) o.nx.atk0++; }
    }
    // upsets when ahead: the downed man was ahead on the bars (gap >= 1 / >= 5 from the scorer's view) - did he still win?
    for (const [p, , g] of k.kds) { const d = 1 - p; if (g >= 1) { o.ahead[0]++; if (r.winner === d) o.ahead[1]++; } if (g >= 5) { o.ahead5[0]++; if (r.winner === d) o.ahead5[1]++; } }
    // by matchup: knockdowns a bout and the first-KD scorer's win share, per pairing (both seats folded, row = the scorer's fighter)
    const key = [sh(r.fa), sh(r.fb)].sort().join(' v '), m = o.fight[key] || (o.fight[key] = { n: 0, kd: 0, fn: 0, fw: 0 });
    m.n++; m.kd += tot; if (k.first >= 0) { m.fn++; if (r.winner === k.first) m.fw++; }
    o.ends[r.method] = (o.ends[r.method] || 0) + 1;
  }
  return o;
}
const share = (obj, n) => Object.entries(obj).sort((a, b) => b[1] - a[1]).map(([k, v]) => k + ' ' + pct(v / Math.max(1, n))).join(', ');
export function kdxTable(ms) {
  const o = ['| arm | KD a bout | bouts with a KD | bouts with 2+ KD | one man down 2+ | first scorer drops him again | KD by round 1 / 2 / 3 | re-dropped the same round | downed man lands back before the bell | downed man drops the scorer later | most down in a bout | ahead and dropped: still won (n) | 5+ ahead and dropped: still won (n) |',
    '|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|---|'];
  for (const m of ms) { const x = m.x, e = Math.max(1, x.ev);
    o.push('| ' + m.nm + ' | ' + f2(x.kd / x.n) + ' | ' + pct(x.b1 / x.n) + ' | ' + pct(x.b2 / x.n) + ' | ' + pct(x.second[0] / x.n) + ' | ' + pct(x.second[1] / Math.max(1, x.b1)) + ' | ' + x.round.map((v) => pct(v / e)).join(' / ')
      + ' | ' + pct(x.reKd / e) + ' | ' + pct(x.back / e) + ' | ' + pct(x.kdBack / e) + ' | ' + x.maxDown + ' | ' + pct(x.ahead[1] / Math.max(1, x.ahead[0])) + ' (' + x.ahead[0] + ') | ' + pct(x.ahead5[1] / Math.max(1, x.ahead5[0])) + ' (' + x.ahead5[0] + ') |'); }
  return o.join('\n');
}
export function riseTable(ms) {
  const o = ['| arm | get-up turn: breath at its start | get-up turn: what he did | get-up turn: cards played | next turn: breath | next turn: class | next turn: cards | next turn: attacks | next turn with no attack |', '|---|---:|---|---:|---:|---|---:|---:|---:|'];
  for (const m of ms) { const u = m.x.up, nx = m.x.nx;
    o.push('| ' + m.nm + ' | ' + f2(u.sta / Math.max(1, u.n)) + ' | ' + share(u.cls, u.n) + ' | ' + f2(u.cards / Math.max(1, u.n)) + ' | ' + f2(nx.sta / Math.max(1, nx.n)) + ' | ' + share(nx.cls, nx.n) + ' | ' + f2(nx.cards / Math.max(1, nx.n)) + ' | ' + f2(nx.atk / Math.max(1, nx.n)) + ' | ' + pct(nx.atk0 / Math.max(1, nx.n)) + ' |'); }
  return o.join('\n');
}
export function matchTable(ms) {
  const keys = Object.keys(ms[0].x.fight).sort();
  const o = ['| pairing | ' + ms.map((m) => m.nm + ' KD a bout / first-KD wins').join(' | ') + ' |', '|---|' + ms.map(() => '---').join('|') + '|'];
  for (const k of keys) o.push('| ' + k + ' | ' + ms.map((m) => { const f = m.x.fight[k]; return f ? f2(f.kd / f.n) + ' / ' + pct(f.fw / Math.max(1, f.fn)) : '-'; }).join(' | ') + ' |');
  return o.join('\n');
}
export function k2Table(ms) {
  const o = ['| arm | gates | finishes | KO+TKO_KD | KD a bout | first-KD scorer wins | trailer-KD (1+ behind) wins (n) | trailer-KD (5+ behind) wins (n) | 9+ behind wins (n) | swing bouts | robbed |', '|---|---:|---:|---:|---:|---:|---|---|---|---:|---:|'];
  for (const m of ms) { const k = m.k;
    o.push('| ' + m.nm + ' | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + pct(m.g.fin.finish) + ' | ' + pct(k.ko) + ' | ' + f2(k.kdPerBout) + ' | ' + pct(k.firstWon) + ' | ' + pct(k.trailWon) + ' (' + k.trailN + ') | ' + pct(k.trail5Won) + ' (' + k.trail5N + ') | ' + pct(k.deepWon) + ' (' + k.deepN + ') | ' + pct(k.swing) + ' | - |'); }
  return o.join('\n');
}
export function measureK20(nm) {
  const m = measureD2(nm); if (!m) return null;
  m.k = k2Numbers(m.R.pairs, false); m.x = kdx(m.R.pairs); m.cg = cageOf(nm);
  return m;
}
if (process.argv[1] && process.argv[1].endsWith('tables_k20.mjs')) {
  const ms = process.argv[2].split(',').map(measureK20).filter(Boolean);
  const cg = ms.map((m) => m.cg), ck = Object.keys(cg[0]).filter((k) => k !== 'nm');
  const out = ['### The knockdown (COMEBACK2 numbers; LOOKAHEAD v LOOKAHEAD pairs, n = ' + ms.map((m) => m.k.n).join(' / ') + ')\n', k2Table(ms),
    '\n### Second knockdowns, rounds, upsets\n', kdxTable(ms), '\n### What the downed man can still do after he rises\n', riseTable(ms),
    '\n### By matchup\n', matchTable(ms),
    '\n### How bouts end\n', ms.map((m) => '- ' + m.nm + ': ' + share(m.x.ends, m.x.n)).join('\n'),
    '\n### The split (all turns of the pairs; E+S = forced empty + single option)\n', splitTable(ms), '\n### By fighter (E+S / no attack) and positioning\n', fighterSplit(ms),
    '\n### Balance\n', balTable(ms), '\n### Reads and finishes\n', readTable(ms), '\n### Release gates side by side\n', gateTable(ms), '\n### The READCARD1 bar\n', leverTable(ms),
    '\n### The cage\n', '| | ' + cg.map((c) => c.nm).join(' | ') + ' |\n|---|' + cg.map(() => '---:').join('|') + '|\n' + ck.map((k) => '| ' + k + ' | ' + cg.map((c) => c[k]).join(' | ') + ' |').join('\n'),
    '\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'), ''];
  for (const m of ms) { const a = m.sp.shares.all.all, k = m.k;
    out.push('RESULT: ' + m.nm + ' -> gates ' + m.g.nPass + '/' + m.g.nGates + ', bar ' + m.nBar + '/7, KD/bout ' + f2(k.kdPerBout) + ', first-KD wins ' + pct(k.firstWon) + '%, trailer-KD wins ' + pct(k.trailWon) + '% (5+ behind ' + pct(k.trail5Won) + '%), robbed -, finishes ' + pct(m.g.fin.finish) + '%, premium ' + (100 * m.rp - 50).toFixed(1) + ', E+S ' + pct(a.es) + ', no attack ' + pct(a.noatk) + ', beats all three ' + (m.g.ft.beatsAll.length ? m.g.ft.beatsAll.join(',') : 'none') + ', most down ' + m.x.maxDown); }
  console.log(out.join('\n'));
}
