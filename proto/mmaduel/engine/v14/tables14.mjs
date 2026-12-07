// READCARD1 tables from the row files: node v14/tables14.mjs <label,label,...> [--final] > docs/readcard1/tables.md
// screening files: spairs_<L> / prem_<L> / stop_<L>; the full instrument: pairs_<L> / prem_<L> / top_<L> (+ grid_<L>, policies_<L>).
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { load, gates, planTable, premium, FIGHTERS, SHORT, pct, verdict } from '../v11/report.mjs';

const D = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/READCARD1';
const L = (f) => load(join(D, f + '.jsonl'));
const sum = (rows, fn) => rows.reduce((a, r) => a + fn(r), 0);
const SRC = ['study', 'land', 'feint', 'stop', 'round'];
export function rowsOf(nm) {
  const full = existsSync(join(D, 'pairs_' + nm + '.jsonl'));
  return { full, pairs: L((full ? 'pairs_' : 'spairs_') + nm), prem: L('prem_' + nm), top: L((full ? 'top_' : 'stop_') + nm), grid: L('grid_' + nm), pol: L('policies_' + nm) };
}
// the READCARD1 bar: Read premium >= 8, oracle >= 65, fixed plan <= 60 (farm + always-Read-first plans in the grid),
// each fighter 45-55, strikers v grapplers 47-53, draws <= 2%, finishes 45-60
export function measure(nm) {
  const R = rowsOf(nm);
  if (!R.pairs.length) return null;
  const g = gates(R.pairs, R.prem, R.top, true), pr = premium(R.prem), n = R.pairs.length, s = (fn) => sum(R.pairs, fn) / n;
  const oracle = pr['LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD'], rp = pr['LOOKAHEAD v LOOKAHEAD_NOREAD'], lg = pr['LOOKAHEAD v GREEDY'];
  const pt = R.top.length ? planTable(R.top) : {};
  const worst = R.top.length ? g.bp.worst : NaN;
  const planMax = (k) => (pt[k] ? Math.max(...FIGHTERS.map((f) => pt[k][f])) : NaN);
  const ft = g.ft, fin = g.fin;
  const bar = [
    ['Read premium >= 8', (100 * rp - 50).toFixed(1), 100 * rp - 50 >= 8],
    ['oracle v NOREAD >= 65', pct(oracle), oracle >= 0.65],
    ['fixed plan <= 60', pct(worst), worst <= 0.6],
    ['each fighter 45-55', FIGHTERS.map((f) => pct(ft.win[f])).join(' / '), FIGHTERS.every((f) => ft.win[f] >= 0.45 && ft.win[f] <= 0.55)],
    ['strikers v grapplers 47-53', pct(g.svg), g.svg >= 0.47 && g.svg <= 0.53],
    ['draws <= 2', pct(fin.share.DRAW), fin.share.DRAW <= 0.02],
    ['finishes 45-60', pct(fin.finish), fin.finish >= 0.45 && fin.finish <= 0.6],
  ];
  // Reads (LOOKAHEAD v LOOKAHEAD pairs, per bout = both fighters)
  const earnBy = Object.fromEntries(SRC.map((k) => [k, s((r) => (r.earn ? (r.earn[0][k] || 0) + (r.earn[1][k] || 0) : 0))]));
  const lead = R.pairs.filter((r) => r.lead2 >= 0);
  const reads = {
    earned: s((r) => (r.earned ? r.earned[0] + r.earned[1] : 0)), spent: s((r) => r.reads[0] + r.reads[1]), lost: s((r) => (r.earnLost ? r.earnLost[0] + r.earnLost[1] : 0)),
    earnBy, never: s((r) => (r.never ? (r.never[0] ? 1 : 0) + (r.never[1] ? 1 : 0) : 0)) / 2,
    leader: lead.length ? sum(lead, (r) => (r.earned ? r.earned[r.lead2] : 0)) / lead.length : NaN,
    trailer: lead.length ? sum(lead, (r) => (r.earned ? r.earned[1 - r.lead2] : 0)) / lead.length : NaN,
    winner: sum(R.pairs.filter((r) => r.winner >= 0), (r) => (r.earned ? r.earned[r.winner] : 0)) / Math.max(1, R.pairs.filter((r) => r.winner >= 0).length),
    loser: sum(R.pairs.filter((r) => r.winner >= 0), (r) => (r.earned ? r.earned[1 - r.winner] : 0)) / Math.max(1, R.pairs.filter((r) => r.winner >= 0).length),
  };
  return { nm, R, g, n, oracle, rp, lg, pt, worst, bar, nBar: bar.filter((b) => b[2]).length, reads, farm: planMax('FARM/FIRST/READ'), answerOnly: planMax('PASSIVE/FIRST/rec4/READ'), look: pt.LOOKAHEAD || null };
}
const fmt = (x, d = 2) => (x == null || isNaN(x) ? '-' : x.toFixed(d));
export function leverTable(ms) {
  const o = [];
  o.push('| arm | ' + ms[0].bar.map((b) => b[0]).join(' | ') + ' | bar passed | release gates | L v GREEDY | round 3 | farm plan (best deck) | answer-only plan | best fixed plan |');
  o.push('|---|' + ms[0].bar.map(() => '---').join('|') + '|---:|---:|---:|---:|---:|---:|---|');
  for (const m of ms) {
    const bp = m.R.top.length ? Object.entries(m.g.bp.best).sort((a, b) => b[1][1] - a[1][1])[0] : null;
    o.push('| ' + m.nm + ' | ' + m.bar.map((b) => (b[2] ? 'ok ' : 'X ') + b[1]).join(' | ') + ' | ' + m.nBar + '/7 | ' + m.g.nPass + '/' + m.g.nGates + ' | ' + pct(m.lg) + ' | ' + pct(m.g.fin.round3)
      + ' | ' + pct(m.farm) + ' | ' + pct(m.answerOnly) + ' | ' + (bp ? bp[1][0] + ' ' + SHORT[bp[0]] + ' ' + pct(bp[1][1]) : '-') + ' |');
  }
  return o.join('\n');
}
export function readsTable(ms) {
  const o = [];
  o.push('| arm | Reads earned a bout | spent a bout | earned at the cap (lost) | ' + SRC.map((k) => 'from ' + k).join(' | ') + ' | a fighter never held a Read | leader / trailer earned (after 2 rounds) | winner / loser earned |');
  o.push('|---|---:|---:|---:|' + SRC.map(() => '---:').join('|') + '|---:|---|---|');
  for (const m of ms) {
    const r = m.reads;
    o.push('| ' + m.nm + ' | ' + fmt(r.earned) + ' | ' + fmt(r.spent) + ' | ' + fmt(r.lost) + ' | ' + SRC.map((k) => fmt(r.earnBy[k])).join(' | ') + ' | ' + pct(r.never) + '% | ' + fmt(r.leader) + ' / ' + fmt(r.trailer) + ' | ' + fmt(r.winner) + ' / ' + fmt(r.loser) + ' |');
  }
  return o.join('\n');
}
export function gateTable(ms) {
  const o = ['| gate | ' + ms.map((m) => m.nm).join(' | ') + ' |', '|---|' + ms.map(() => '---').join('|') + '|'];
  ms[0].g.G.concat(ms[0].g.B).forEach((row, i) => o.push('| ' + row[0] + ' | ' + ms.map((m) => { const r = m.g.G.concat(m.g.B)[i]; return verdict(r[2]) + ' ' + r[1]; }).join(' | ') + ' |'));
  o.push('| oracle v NOREAD >= 65 | ' + ms.map((m) => (m.oracle >= 0.65 ? 'PASS ' : 'FAIL ') + pct(m.oracle)).join(' | ') + ' |');
  o.push('| Read premium >= 8 | ' + ms.map((m) => (100 * m.rp - 50 >= 8 ? 'PASS ' : 'FAIL ') + (100 * m.rp - 50).toFixed(1)).join(' | ') + ' |');
  o.push('| release gates passed | ' + ms.map((m) => m.g.nPass + '/' + m.g.nGates).join(' | ') + ' |');
  o.push('| READCARD1 bar passed | ' + ms.map((m) => m.nBar + '/7').join(' | ') + ' |');
  return o.join('\n');
}
export function planBlock(m, rows) {
  const t = planTable(rows), F3 = String.fromCharCode(96).repeat(3), o = [F3];
  for (const [name, v] of Object.entries(t).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])))) o.push(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
  o.push(F3);
  return o.join('\n');
}
export function fighterLine(m) {
  const ft = m.g.ft;
  return m.nm + ': ' + FIGHTERS.map((a) => SHORT[a] + ' [' + FIGHTERS.filter((b) => b !== a).map((b) => 'v ' + SHORT[b] + ' ' + pct(ft.v(a, b))).join(', ') + ']').join('; ');
}
// the final report: node v14/tables14.mjs --final  (V13F = the v13 control at the same scale and bots, FINAL14, FINAL14_S3)
function finalReport() {
  const ms = ['V13F', 'FINAL14', 'FINAL14_S3'].map(measure).filter(Boolean);
  const out = [], F3 = String.fromCharCode(96).repeat(3);
  out.push('## Release gates and the READCARD1 bar: v13 / v14 (slots 4) / v14 with slots 3\n', gateTable(ms));
  out.push('\n## The bar row for each\n', leverTable(ms));
  out.push('\n## Reads by source\n', readsTable(ms));
  out.push('\n## Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  const fin = ms.find((m) => m.nm === 'FINAL14');
  if (fin && fin.R.grid.length) {
    const gt = planTable(fin.R.grid), avg = (pred) => { const v = Object.entries(gt).filter(([k]) => pred(k)).flatMap(([, x]) => Object.values(x)); return v.reduce((a, b) => a + b, 0) / v.length; };
    out.push('\n## The whole fixed grid on v14 (' + Object.keys(gt).length + ' plans, n=100 a deck v LOOKAHEAD; the 20 best by their best deck)\n', F3);
    for (const [name, v] of Object.entries(gt).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1]))).slice(0, 20)) out.push(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
    out.push(F3, '\nGrid averages: Read-using ' + pct(avg((k) => k.endsWith('/READ'))) + ' v Read-ignoring ' + pct(avg((k) => !k.endsWith('/READ'))) + '; FARM ' + ['FARM/FIRST/READ', 'FARM/BLOCK/READ'].map((k) => k + ' max ' + pct(gt[k] ? Math.max(...Object.values(gt[k])) : NaN)).join(', '));
  }
  for (const m of ms) if (m.R.top.length) {
    out.push('\n## The picked plans re-run on fresh seeds on ' + m.nm + ' (v LOOKAHEAD)\n', planBlock(m, m.R.top));
    const L = m.pt.LOOKAHEAD;
    if (L) out.push('\nBest plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + m.g.bp.best[f][0] + ' ' + ((m.g.bp.best[f][1] - L[f]) * 100).toFixed(1)).join('; '));
  }
  for (const m of ms) if (m.R.pol.length) {
    const byPol = {};
    for (const r of m.R.pol) (byPol[r.pol] = byPol[r.pol] || []).push(r);
    out.push('\n## Policies on ' + m.nm + ' (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy\'s seat)\n');
    out.push('| policy | score v LOOKAHEAD | Reads earned a bout | Reads spent a bout | Read-answered a bout | reactions (Basic Cover) | specialist answers |\n|---|---:|---:|---:|---:|---|---:|');
    for (const [name, rows] of Object.entries(byPol)) {
      const S = (r) => r.strongSeat, n = rows.length, a = (fn) => sum(rows, fn) / n;
      out.push('| ' + name + ' | ' + pct(a((r) => (r.winner === S(r) ? 1 : r.winner < 0 ? 0.5 : 0))) + ' | ' + a((r) => (r.earned ? r.earned[S(r)] : 0)).toFixed(2) + ' | ' + a((r) => r.reads[S(r)]).toFixed(2) + ' | ' + a((r) => r.readReacts[S(r)]).toFixed(2)
        + ' | ' + a((r) => r.reacts[S(r)]).toFixed(2) + ' (' + a((r) => r.coverUsed[S(r)]).toFixed(2) + ') | ' + a((r) => r.specReacts[S(r)]).toFixed(2) + ' |');
    }
  }
  out.push('\n## Skill rows (seats swapped, 16 pairings x n=50)\n', '| row (first bot\'s score) | ' + ms.map((m) => m.nm).join(' | ') + ' |', '|---|' + ms.map(() => '---:').join('|') + '|');
  const keys = [...new Set(ms.flatMap((m) => Object.keys(premium(m.R.prem))))];
  for (const k of keys) out.push('| ' + k + ' | ' + ms.map((m) => pct(premium(m.R.prem)[k])).join(' | ') + ' |');
  for (const m of ms) out.push('RESULT_RELEASE ' + m.nm + ' ' + m.g.nPass + '/' + m.g.nGates + ' bar ' + m.nBar + '/7');
  return out.join('\n');
}
if (process.argv[1] && process.argv[1].endsWith('tables14.mjs') && process.argv[2] === '--final') console.log(finalReport());
else if (process.argv[1] && process.argv[1].endsWith('tables14.mjs')) {
  const ms = process.argv[2].split(',').map(measure).filter(Boolean);
  const out = [];
  out.push('### Lever table (READCARD1 bar + the release gates; files: ' + D + ')\n', leverTable(ms));
  out.push('\n### Reads by source (LOOKAHEAD v LOOKAHEAD, per bout = both fighters)\n', readsTable(ms));
  out.push('\n### Release gates side by side\n', gateTable(ms));
  out.push('\n### Fighters (row v column)\n', ms.map((m) => '- ' + fighterLine(m)).join('\n'));
  if (process.argv.includes('--plans')) for (const m of ms) if (m.R.top.length) out.push('\n#### Fixed plans on ' + m.nm + ' (v LOOKAHEAD)\n', planBlock(m, m.R.top));
  console.log(out.join('\n'));
}
