// ANSWERROW1 tables: MMA_ROWS=E:/FightCamp/wt_tmp/ANSWERROW1/rows node answerrow1/tables_ar1.mjs ar1_CTL,ar1_CTL-AR [--json DIR]
// KD20's tables (gates, the READCARD1 bar, the split, balance, Reads, the cage, the knockdown) + this probe's: answers dropped, the row,
// trades (per fighter), rests, tie-ups, basics used, second answers (specialist share), finishes by kind, grapplers v strikers,
// the split per place (range / position). --json DIR writes one summary per arm (answerrow1/summary_ar1.mjs joins them).
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { measureK20, k2Table, kdxTable } from '../kd20/tables_k20.mjs';
import { splitTable, fighterSplit, balTable, readTable } from '../deadturn2/tables_d2.mjs';
import { gateTable, leverTable, fighterLine } from '../v14/tables14.mjs';
import { pct, SHORT, FIGHTERS } from '../v11/report.mjs';
import { BUCKETS } from '../deadturn2/taxo_d2.mjs';
const F = ['pressure_boxer', 'kickboxer', 'chain_wrestler', 'bjj_technician'], SH = { pressure_boxer: 'Boxer', kickboxer: 'Kickboxer', chain_wrestler: 'Wrestler', bjj_technician: 'BJJ' };
const STRIKER = ['pressure_boxer', 'kickboxer'];
const f2 = (x) => (x == null || isNaN(x) ? '-' : x.toFixed(2));
const sh = (id) => id.replace('fighter_', '');
export function arOf(P) {
  const n = P.length, o = { n, drop: 0, dropAll: 0, rowGo: 0, trades: 0, put: 0, rest: 0, restB: 0, tie: 0, a1: 0, a2: 0, a2s: 0, a2c: {}, ba: {}, trRun: 0,
    tradeAtk: [0, 0, 0], perF: {}, method: {}, svg: { n: 0, w: 0 }, mirror: [0, 0], place: {} };
  for (const f of F) o.perF[f] = { seats: 0, trades: 0, drop: 0, rowGo: 0, rest: 0 };
  for (const r of P) {
    const x = r.ar, fs = [sh(r.fa), sh(r.fb)];
    o.drop += x.drop[0] + x.drop[1]; o.dropAll += x.dropAll[0] + x.dropAll[1]; o.rowGo += x.rowGo[0] + x.rowGo[1]; o.trades += x.trades[0] + x.trades[1]; o.put += x.put[0] + x.put[1];
    o.rest += x.rest[0] + x.rest[1]; o.restB += x.restB[0] + x.restB[1]; o.tie += x.tie[0] + x.tie[1]; o.a1 += x.a1[0] + x.a1[1]; o.a2 += x.a2[0] + x.a2[1]; o.a2s += x.a2s[0] + x.a2s[1];
    o.trRun = Math.max(o.trRun, x.trRun); x.tradeAtk.forEach((v, i) => { o.tradeAtk[i] += v; });
    for (const [k, v] of Object.entries(x.a2c)) o.a2c[k] = (o.a2c[k] || 0) + v;
    for (const [k, v] of Object.entries(x.ba)) o.ba[k] = (o.ba[k] || 0) + v;
    fs.forEach((f, p) => { const q = o.perF[f]; q.seats++; q.trades += x.trades[p]; q.drop += x.drop[p]; q.rowGo += x.rowGo[p]; q.rest += x.rest[p]; });
    o.method[r.method] = (o.method[r.method] || 0) + 1;
    const st = fs.map((f) => STRIKER.includes(f));
    if (st[0] !== st[1]) { o.svg.n++; if (r.winner >= 0 && st[r.winner]) o.svg.w++; else if (r.winner < 0) o.svg.w += 0.5; }
    for (const [k, v] of Object.entries(r.t2.k)) {
      const [f, op, pl] = k.split('|'), t = v.reduce((a, b) => a + b, 0);
      if (STRIKER.includes(f) && STRIKER.includes(op)) { o.mirror[0] += t; o.mirror[1] += v[0] + v[1]; }
      const pp = /^STANDING_|CLINCH|KNOCK/.test(pl) ? pl : pl.endsWith('TOP') || /_TOP/.test(pl) ? 'GROUND_TOP' : /BOTTOM/.test(pl) ? 'GROUND_BOTTOM' : 'GROUND';
      const z = o.place[pp] || (o.place[pp] = BUCKETS.map(() => 0)); v.forEach((m, i) => { z[i] += m; });
    }
  }
  return o;
}
const M = (o, k) => (o.method[k] || 0) / o.n;
export function arTable(ms) {
  const o = ['| arm | answers dropped by the hand limit a bout | all cards dropped a bout | answers let go from the row a bout | trades a bout (cards put back a trade) | trade turns with 0 / 1 / 2+ attacks after | longest trade run | rests a bout (+breath) | tie-ups a bout | basics BA / Breathe a bout | first answers a bout | second answers a bout (specialist) |',
    '|---|---:|---:|---:|---|---|---:|---|---:|---|---:|---|'];
  for (const m of ms) { const a = m.ar, n = a.n, ta = a.tradeAtk.reduce((x, y) => x + y, 0) || 1;
    o.push('| ' + m.nm + ' | ' + f2(a.drop / n) + ' | ' + f2(a.dropAll / n) + ' | ' + f2(a.rowGo / n) + ' | ' + f2(a.trades / n) + ' (' + f2(a.put / Math.max(1, a.trades)) + ') | ' + a.tradeAtk.map((v) => pct(v / ta)).join(' / ') + ' | ' + a.trRun
      + ' | ' + f2(a.rest / n) + ' (+' + f2(a.restB / n) + ') | ' + f2(a.tie / n) + ' | ' + ['pass_basic', 'tie_up_basic', 'step_off_basic', 'breathe_basic'].map((k) => f2((a.ba[k] || 0) / n)).join(' / ') + ' | ' + f2(a.a1 / n) + ' | ' + f2(a.a2 / n) + ' (' + pct(a.a2s / Math.max(1, a.a2)) + ') |'); }
  return o.join('\n');
}
export function perFighter(ms) {
  const o = ['| arm | ' + F.map((f) => SH[f] + ' trades / answers dropped / row let go / rests a bout').join(' | ') + ' |', '|---|' + F.map(() => '---').join('|') + '|'];
  for (const m of ms) o.push('| ' + m.nm + ' | ' + F.map((f) => { const q = m.ar.perF[f], s = Math.max(1, q.seats); return f2(q.trades / s) + ' / ' + f2(q.drop / s) + ' / ' + f2(q.rowGo / s) + ' / ' + f2(q.rest / s); }).join(' | ') + ' |');
  return o.join('\n');
}
export function finishTable(ms) {
  const o = ['| arm | finishes | head (KO + TKO_KD) | body (TKO_BODY) | legs (TKO_LEGS) | submission | decision | draw | strikers v grapplers (striker wins) | striker mirror: no attack |', '|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|'];
  for (const m of ms) { const a = m.ar;
    o.push('| ' + m.nm + ' | ' + pct(m.g.fin.finish) + ' | ' + pct(M(a, 'KO') + M(a, 'TKO_KD')) + ' | ' + pct(M(a, 'TKO_BODY')) + ' | ' + pct(M(a, 'TKO_LEGS')) + ' | ' + pct(M(a, 'SUBMISSION')) + ' | ' + pct(M(a, 'DECISION')) + ' | ' + pct(M(a, 'DRAW'))
      + ' | ' + pct(a.svg.w / Math.max(1, a.svg.n)) + ' | ' + pct(a.mirror[1] / Math.max(1, a.mirror[0])) + ' |'); }
  return o.join('\n');
}
export function placeTable(ms) {
  const P = ['STANDING_LONG', 'STANDING_MID', 'STANDING_CLOSE', 'CLINCH', 'GROUND_TOP', 'GROUND_BOTTOM', 'KNOCKED_DOWN'];
  const o = ['| arm | ' + P.map((p) => p + ' E+S / no attack (turns)').join(' | ') + ' |', '|---|' + P.map(() => '---').join('|') + '|'];
  for (const m of ms) o.push('| ' + m.nm + ' | ' + P.map((p) => { const v = m.ar.place[p]; if (!v) return '-'; const t = v.reduce((a, b) => a + b, 0); return pct((v[0] + v[2]) / t) + ' / ' + pct((v[0] + v[1]) / t) + ' (' + t + ')'; }).join(' | ') + ' |');
  return o.join('\n');
}
export function summary(m) {
  const a = m.sp.shares.all.all, n = m.ar.n, bp = m.R.top.length ? Object.entries(m.g.bp.best).sort((x, y) => y[1][1] - x[1][1])[0] : null;
  return { nm: m.nm, gates: m.g.nPass + '/' + m.g.nGates, gatesFail: m.g.G.concat(m.g.B).filter((r) => !r[2]).map((r) => r[0] + ' ' + r[1]), bar: m.nBar,
    barFail: m.bar.filter((b) => !b[2]).map((b) => b[0] + ' ' + b[1]), fighters: FIGHTERS.map((f) => m.g.ft.win[f]), beatsAll: m.g.ft.beatsAll.map((f) => SHORT[f]),
    worstPair: m.g.ft.maxPair + ' ' + pct(m.g.ft.maxSide), bestPlan: bp ? bp[1][0] + ' ' + SHORT[bp[0]] + ' ' + pct(bp[1][1]) : '-', farm: m.farm, passive: m.answerOnly,
    premium: 100 * m.rp - 50, oracle: m.oracle, lg: m.lg, finish: m.g.fin.finish, es: a.es, noatk: a.noatk, strictS: a.strictS, oldDead: m.dead.rate, split: a.p,
    fsplit: Object.fromEntries(F.map((f) => [f, m.sp.shares.f[f] ? [m.sp.shares.f[f].es, m.sp.shares.f[f].noatk] : null])),
    kdPerBout: m.k.kdPerBout, firstKd: m.k.firstWon, svg: m.ar.svg.w / Math.max(1, m.ar.svg.n), svgGate: m.g.svg, mirror: m.ar.mirror[1] / Math.max(1, m.ar.mirror[0]),
    method: Object.fromEntries(Object.entries(m.ar.method).map(([k, v]) => [k, v / n])), drop: m.ar.drop / n, dropAll: m.ar.dropAll / n, rowGo: m.ar.rowGo / n,
    trades: m.ar.trades / n, put: m.ar.put / Math.max(1, m.ar.trades), trRun: m.ar.trRun, rest: m.ar.rest / n, tie: m.ar.tie / n, ba: Object.fromEntries(Object.entries(m.ar.ba).map(([k, v]) => [k, v / n])),
    a1: m.ar.a1 / n, a2: m.ar.a2 / n, a2spec: m.ar.a2s / Math.max(1, m.ar.a2), a2cards: m.ar.a2c,
    perF: Object.fromEntries(F.map((f) => { const q = m.ar.perF[f], s = Math.max(1, q.seats); return [f, { trades: q.trades / s, drop: q.drop / s, rowGo: q.rowGo / s, rest: q.rest / s }]; })),
    place: m.ar.place, cage: m.cg, n };
}
export function measureAR1(nm) { const m = measureK20(nm); if (!m) return null; m.ar = arOf(m.R.pairs); return m; }
if (process.argv[1] && process.argv[1].endsWith('tables_ar1.mjs')) {
  const ms = process.argv[2].split(',').map(measureAR1).filter(Boolean);
  const ji = process.argv.indexOf('--json');
  if (ji > 0) { mkdirSync(process.argv[ji + 1], { recursive: true }); for (const m of ms) writeFileSync(join(process.argv[ji + 1], m.nm + '.json'), JSON.stringify(summary(m), null, 1)); }
  const out = ['### Answers, trades, rests, basics (LOOKAHEAD v LOOKAHEAD pairs, n = ' + ms.map((m) => m.ar.n).join(' / ') + ')\n', arTable(ms), '\n### Per fighter\n', perFighter(ms),
    '\n### Finishes by kind, grapplers v strikers\n', finishTable(ms), '\n### The split per place\n', placeTable(ms),
    '\n### The split (all turns of the pairs; E+S = forced empty + single option)\n', splitTable(ms), '\n### By fighter (E+S / no attack)\n', fighterSplit(ms),
    '\n### Balance\n', balTable(ms), '\n### Reads and finishes\n', readTable(ms), '\n### Release gates side by side\n', gateTable(ms), '\n### The READCARD1 bar\n', leverTable(ms),
    '\n### The knockdown\n', k2Table(ms), '\n', kdxTable(ms), '\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'), ''];
  for (const m of ms) { const a = m.sp.shares.all.all, s = summary(m);
    out.push('RESULT: ' + m.nm + ' -> gates ' + s.gates + ', bar ' + s.bar + '/7, E+S ' + pct(a.es) + ', no attack ' + pct(a.noatk) + ', old dead ' + pct(s.oldDead) + ', premium ' + s.premium.toFixed(1) + ', finishes ' + pct(s.finish)
      + ', fighters ' + s.fighters.map(pct).join('/') + ', strikers v grapplers ' + pct(s.svg) + ', beats all three ' + (s.beatsAll.join(',') || 'none') + ', answers dropped ' + f2(s.drop) + ', row let go ' + f2(s.rowGo) + ', trades ' + f2(s.trades) + ', 2nd answers ' + f2(s.a2) + ' (specialist ' + pct(s.a2spec) + ')'); }
  console.log(out.join('\n'));
}
