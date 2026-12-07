// MMACORE4 tables from the row files: node v13/tables13.mjs [arm,arm,...] > docs/mmacore4/tables.md
import { join } from 'node:path';
import { existsSync } from 'node:fs';
import { load, gates, fighterTable, finishTable, strikerVsGrappler, premium, planTable, FIGHTERS, SHORT, pct, verdict } from '../v11/report.mjs';

const D4 = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE4', D3 = 'E:/FightCamp/wt_tmp/MMACORE3';
const L = (d, f) => load(join(d, f + '.jsonl'));
const out = [], p = (...x) => out.push(x.join(''));
const FENCE = String.fromCharCode(96).repeat(3);
const sum = (rows, fn) => rows.reduce((a, r) => a + fn(r), 0);
const arms = (process.argv[2] || 'ALL3_SPEC,COVERCAP,COVER1,COVERWEAK,SPECX,MISFIT,READS2,TELLBAND,STAKE3,MUSTSCORE,MUSTSCORE_TB').split(',');

// a ruleset's rows: pairs, Read rows (premium + oracle), top plans (+ the full grid for the final)
function rowsOf(nm) {
  if (nm === 'v12') return { pairs: L(D3, 'pairs_v12'), prem: L(D3, 'premium_v12').concat(L(D3, 'controls_v12')), top: L(D3, 'top_v12'), grid: L(D3, 'grid_v12') };
  return { pairs: L(D4, 'pairs_' + nm), prem: L(D4, 'prem_' + nm), top: L(D4, 'top_' + nm), grid: L(D4, 'grid_' + nm) };
}
export function measure(nm) {
  const R = rowsOf(nm);
  if (!R.pairs.length) return null;
  const top = R.top; // the gate reads the re-run of the best plans on fresh seeds (the grid only picks them)
  const g = gates(R.pairs, R.prem, top, true), pr = premium(R.prem), n = R.pairs.length, s = (fn) => sum(R.pairs, fn) / n;
  const oracle = pr['LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD'], rp = pr['LOOKAHEAD v LOOKAHEAD_NOREAD'];
  // best fixed plan with the always-Read-first plans in it (best deck), and the best Read plan alone
  const pt = planTable(top);
  let bestRead = 0, bestReadName = '';
  for (const [k, v] of Object.entries(pt)) if (k.endsWith('/READ')) for (const f of FIGHTERS) if (v[f] > bestRead) { bestRead = v[f]; bestReadName = k + ' ' + SHORT[f]; }
  const worstPlan = top.length ? g.bp.worst : NaN;
  const strip = oracle >= 0.65 && rp >= 0.55 && worstPlan <= 0.6;
  return {
    nm, g, n, oracle, rp, bestRead: top.length ? bestRead : NaN, bestReadName, strip, worstPlan,
    loops: {
      mom: s((r) => r.momSpent[0] + r.momSpent[1]), reads: s((r) => r.reads[0] + r.reads[1]), r3: g.fin.round3, fin: g.fin.finish,
      leadPass: s((r) => r.leaderPassR3 || 0), trailPass: s((r) => r.trailerPassR3 || 0), cover: s((r) => r.coverUsed[0] + r.coverUsed[1]) / s((r) => r.reacts[0] + r.reacts[1]),
      reacts: s((r) => r.reacts[0] + r.reacts[1]), spec: s((r) => r.rxSpec[0] + r.rxSpec[1]) / s((r) => r.rxOpp[0] + r.rxOpp[1]), readReacts: s((r) => r.readReacts[0] + r.readReacts[1]),
      tb: s((r) => (r.tbRounds || 0) / 3), misfit: s((r) => (r.misfitWin ? r.misfitWin[0] + r.misfitWin[1] : 0)),
    },
  };
}
const ms = Object.fromEntries(['v12', ...arms].map((a) => [a, measure(a)]).filter(([, v]) => v));
const K = Object.keys(ms);

p('## The lever table (each lever = ALL3_SPEC + one rule flag; pairs n=500 x 16, Read / oracle rows n=50 x 16, the 14 best fixed plans + LOOKAHEAD + GREEDY n=200 a deck)\n');
p('| arm | oracle v NOREAD (bar 65) | Read premium (bar 5) | best fixed plan (bar 60) | best always-Read plan | ? strip bar | ' + ms[K[0]].g.G.map((x) => x[0].replace(/\|/g, '/')).join(' | ') + ' | gates passed |');
p('|---|---:|---:|---:|---|---|' + ms[K[0]].g.G.map(() => '---').join('|') + '|---:|');
for (const k of K) {
  const m = ms[k];
  p('| ' + k + ' | ' + pct(m.oracle) + ' | ' + (m.rp != null ? (100 * m.rp - 50).toFixed(1) : '-') + ' | ' + pct(m.worstPlan) + ' | ' + pct(m.bestRead) + ' (' + m.bestReadName + ') | ' + (m.strip ? 'PASS' : 'FAIL') + ' | '
    + m.g.G.map((x) => verdict(x[2]) + ' ' + x[1]).join(' | ') + ' | ' + m.g.nPass + '/' + m.g.nGates + ' |');
}
p('\n### Balance and feedback loops per arm (LOOKAHEAD v LOOKAHEAD pairs; per bout = both fighters)\n');
p('| arm | Boxer / Kickboxer / Wrestler / BJJ | strikers v grapplers | max side | beats all three | finish (KO / TKO / SUB) | round 3 | decision | draws | momentum spent | Reads spent | reactions (Basic Cover share) | specialist fits / enemy attack | Read-answered | tie-broken rounds | misfit windows | round-3 passes by the leader / trailer |');
p('|---|---|---:|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|---|');
for (const k of K) {
  const m = ms[k], ft = m.g.ft, f = m.g.fin, l = m.loops;
  p('| ' + k + ' | ' + FIGHTERS.map((x) => pct(ft.win[x])).join(' / ') + ' | ' + pct(m.g.svg) + ' | ' + ft.maxPair + ' ' + pct(ft.maxSide) + ' | ' + (ft.beatsAll.map((x) => SHORT[x]).join(',') || 'none')
    + ' | ' + pct(f.finish) + ' (' + [f.share.KO, f.share.TKO, f.share.SUB].map(pct).join(' / ') + ') | ' + pct(f.round3) + ' | ' + pct(f.share.DECISION) + ' | ' + pct(f.share.DRAW)
    + ' | ' + l.mom.toFixed(2) + ' | ' + l.reads.toFixed(2) + ' | ' + l.reacts.toFixed(1) + ' (' + pct(l.cover) + ') | ' + pct(l.spec) + ' | ' + l.readReacts.toFixed(2) + ' | ' + pct(l.tb) + ' | ' + l.misfit.toFixed(2) + ' | ' + l.leadPass.toFixed(2) + ' / ' + l.trailPass.toFixed(2) + ' |');
}
p('\n### Fighter matrices (row v column, score = wins + half the draws)\n');
for (const k of K) {
  const ft = ms[k].g.ft;
  p('- ' + k + ': ' + FIGHTERS.map((a) => SHORT[a] + ' [' + FIGHTERS.filter((b) => b !== a).map((b) => 'v ' + SHORT[b] + ' ' + pct(ft.v(a, b))).join(', ') + ']').join('; '));
}
for (const k of K) {
  const top = rowsOf(k).top;
  if (!top.length || k === 'v12') continue;
  const t = planTable(top);
  p('\n#### Fixed plans on ' + k + ' (n=200 a deck v LOOKAHEAD)\n');
  p(FENCE);
  for (const [name, v] of Object.entries(t).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])))) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
  p(FENCE);
}
// ---- the final candidate: release gates side by side, the grid, the best plans at n=400, the four policies
const SIDE = ['v12', 'ALL3_SPEC', 'FINAL'].filter((k) => ms[k]);
if (ms.FINAL) {
  p('\n## Release gates side by side: v12 / ALL3_SPEC / FINAL (the brief\'s balance bars below the ten)\n');
  p('| gate | ' + SIDE.join(' | ') + ' |\n|---|' + SIDE.map(() => '---').join('|') + '|');
  ms.FINAL.g.G.concat(ms.FINAL.g.B).forEach((row, i) => p('| ' + row[0] + ' | ' + SIDE.map((k) => { const r = ms[k].g.G.concat(ms[k].g.B)[i]; return verdict(r[2]) + ' ' + r[1]; }).join(' | ') + ' |'));
  p('| oracle v NOREAD >= 65 | ' + SIDE.map((k) => (ms[k].oracle >= 0.65 ? 'PASS ' : 'FAIL ') + pct(ms[k].oracle)).join(' | ') + ' |');
  p('\nRelease gates passed: ' + SIDE.map((k) => k + ' ' + ms[k].g.nPass + '/' + ms[k].g.nGates).join(', '));
  p('RESULT_RELEASE ' + ms.FINAL.g.nPass + '/' + ms.FINAL.g.nGates);
  const grid = L(D4, 'grid_FINAL');
  if (grid.length) {
    const gt = planTable(grid), avg = (pred) => { const v = Object.entries(gt).filter(([k]) => pred(k)).flatMap(([, x]) => Object.values(x)); return v.reduce((a, b) => a + b, 0) / v.length; };
    p('\n### The 85-plan fixed grid on FINAL (n=100 a deck v LOOKAHEAD; the 20 best by their best deck)\n');
    p(FENCE);
    for (const [name, v] of Object.entries(gt).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1]))).slice(0, 20)) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
    p(FENCE);
    p('\nGrid averages (' + Object.keys(gt).length + ' plans): Read-using ' + pct(avg((k) => k.endsWith('/READ'))) + ' v Read-ignoring ' + pct(avg((k) => !k.endsWith('/READ'))) + '; reaction rules ' + ['FIRST', 'BIG', 'BLOCK', 'NEVER'].map((x) => x + ' ' + pct(avg((k) => k.split('/')[1] === x))).join(', '));
  }
  const top = L(D4, 'top_FINAL');
  if (top.length) {
    const t = planTable(top);
    p('\n### The best plans re-run on fresh seeds on FINAL (n=400 a deck v LOOKAHEAD; 14 best of the grid + the best always-Read-first plans + LOOKAHEAD + GREEDY)\n');
    p(FENCE);
    for (const [name, v] of Object.entries(t).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])))) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
    p(FENCE);
    const bp = ms.FINAL.g.bp;
    p('\nBest plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + bp.best[f][0] + ' ' + ((bp.best[f][1] - t.LOOKAHEAD[f]) * 100).toFixed(1)).join('; '));
  }
}
for (const k of ['ALL3_SPEC', 'FINAL']) {
  const pol = L(D4, 'policies_' + k), byPol = {};
  if (!pol.length) continue;
  for (const r of pol) (byPol[r.pol] = byPol[r.pol] || []).push(r);
  p('\n### The four policies of patch 9 on ' + k + ' (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; numbers for the policy\'s seat)\n');
  p('| policy | score v LOOKAHEAD | reactions a bout (Basic Cover) | specialist answers a bout | Reads a bout | Read-answered a bout | ground progress a bout | sub attempts a bout | momentum spent a bout |\n|---|---:|---|---:|---:|---:|---:|---:|---:|');
  for (const [name, rows] of Object.entries(byPol)) {
    const S = (r) => r.strongSeat, n = rows.length, a = (fn) => sum(rows, fn) / n;
    p('| ' + name + ' | ' + pct(a((r) => (r.winner === S(r) ? 1 : r.winner < 0 ? 0.5 : 0))) + ' | ' + a((r) => r.reacts[S(r)]).toFixed(2) + ' (' + a((r) => r.coverUsed[S(r)]).toFixed(2) + ') | ' + a((r) => r.specReacts[S(r)]).toFixed(2)
      + ' | ' + a((r) => r.reads[S(r)]).toFixed(2) + ' | ' + a((r) => r.readReacts[S(r)]).toFixed(2) + ' | ' + a((r) => r.progress[S(r)]).toFixed(2) + ' | ' + a((r) => r.subTries[S(r)]).toFixed(2) + ' | ' + a((r) => r.momSpent[S(r)]).toFixed(2) + ' |');
  }
}
if (ms.FINAL) {
  const pr = premium(L(D4, 'prem_FINAL'));
  p('\n### Skill rows on FINAL (seats swapped, 16 pairings x n=50)\n');
  p('| row (first bot\'s score) | FINAL |\n|---|---:|');
  for (const [k, v] of Object.entries(pr)) p('| ' + k + ' | ' + pct(v) + ' |');
}
console.log(out.join('\n'));
