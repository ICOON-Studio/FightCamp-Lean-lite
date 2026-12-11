// MMACORE2 report: reads row files (v1.1 rows and MMACORE1's v1.0 rows), prints the gates and the tables as markdown.
// node v11/report.mjs <ruleset> [rowsDir]   (files: pairs_<rs>.jsonl, premium_<rs>.jsonl, top_<rs>.jsonl)
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

// S616 ARTDECKS1: MMA_FIGHTERS (comma list of extra fighter ids, e.g. the four arts) widens every table to them; unset = the four.
const EXTRA = (typeof process !== 'undefined' && process.env && process.env.MMA_FIGHTERS ? process.env.MMA_FIGHTERS.split(',') : []).map((x) => x.trim()).filter(Boolean);
export const FIGHTERS = ['fighter_pressure_boxer', 'fighter_kickboxer', 'fighter_chain_wrestler', 'fighter_bjj_technician'].concat(EXTRA);
export const SHORT = { fighter_pressure_boxer: 'Boxer', fighter_kickboxer: 'Kickboxer', fighter_chain_wrestler: 'Wrestler', fighter_bjj_technician: 'BJJ' };
for (const f of EXTRA) if (!SHORT[f]) SHORT[f] = f.replace('fighter_', '').replace(/_/g, ' ');
const STRIKERS = ['fighter_pressure_boxer', 'fighter_kickboxer'];
export const pct = (x) => (x == null || isNaN(x) ? '-' : (100 * x).toFixed(1));
export function load(f) { return existsSync(f) ? readFileSync(f, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []; }
const sc = (r, p) => (r.winner === p ? 1 : r.winner < 0 ? 0.5 : 0);
const finished = (r) => !['DECISION', 'DRAW'].includes(r.method);

export function fighterTable(rows) {
  const t = {}, win = {};
  for (const a of FIGHTERS) { t[a] = {}; for (const b of FIGHTERS) t[a][b] = [0, 0]; }
  for (const r of rows) { t[r.fa][r.fb][0] += sc(r, 0); t[r.fa][r.fb][1]++; t[r.fb][r.fa][0] += sc(r, 1); t[r.fb][r.fa][1]++; }
  const v = (a, b) => t[a][b][0] / t[a][b][1];
  for (const a of FIGHTERS) { let s = 0, n = 0; for (const b of FIGHTERS) { s += t[a][b][0]; n += t[a][b][1]; } win[a] = s / n; }
  const beatsAll = FIGHTERS.filter((a) => FIGHTERS.every((b) => a === b || v(a, b) > 0.5));
  let maxSide = 0, maxPair = '';
  for (const a of FIGHTERS) for (const b of FIGHTERS) if (a !== b && v(a, b) > maxSide) { maxSide = v(a, b); maxPair = SHORT[a] + ' v ' + SHORT[b]; }
  return { v, win, beatsAll, maxSide, maxPair };
}
export function finishTable(rows) {
  const n = rows.length, m = {}, rounds = { 1: 0, 2: 0, 3: 0 }, finR = { 1: 0, 2: 0, 3: 0 };
  let fin = 0, firstW = 0, firstSc = 0, dec = 0;
  for (const r of rows) {
    m[r.method] = (m[r.method] || 0) + 1; rounds[r.round]++;
    if (finished(r)) { fin++; finR[r.round]++; }
    firstSc += sc(r, r.first);
    if (r.winner >= 0) { dec++; if (r.winner === r.first) firstW++; }
  }
  const sh = (k) => (m[k] || 0) / n;
  return { n, share: { KO: sh('KO'), TKO: sh('TKO_BODY') + sh('TKO_LEGS'), SUB: sh('SUBMISSION'), DECISION: sh('DECISION'), DRAW: sh('DRAW') },
    finish: fin / n, round3: rounds[3] / n, finR: [finR[1], finR[2], finR[3]].map((x) => (fin ? x / fin : 0)), late: fin ? (finR[2] + finR[3]) / fin : 0,
    firstScore: firstSc / n, firstDecisive: dec ? firstW / dec : NaN };
}
export function strikerVsGrappler(rows) {
  let s = 0, n = 0;
  for (const r of rows) {
    const a = STRIKERS.includes(r.fa), b = STRIKERS.includes(r.fb);
    if (a === b) continue;
    s += a ? sc(r, 0) : sc(r, 1); n++;
  }
  return s / n;
}
// Plan rows: the plan sits in seat 0 v LOOKAHEAD in seat 1.
export function planTable(rows) {
  const t = {};
  for (const r of rows) { const k = r.plan || r.ka; t[k] = t[k] || {}; t[k][r.fa] = t[k][r.fa] || [0, 0]; t[k][r.fa][0] += sc(r, 0); t[k][r.fa][1]++; }
  const out = {};
  for (const [k, v] of Object.entries(t)) { out[k] = {}; for (const f of FIGHTERS) out[k][f] = v[f] ? v[f][0] / v[f][1] : NaN; }
  return out;
}
export function premium(rows) {
  const t = {};
  for (const r of rows) { const k = r.strong + ' v ' + r.weak; t[k] = t[k] || [0, 0]; t[k][0] += sc(r, r.strongSeat); t[k][1]++; }
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v[0] / v[1]]));
}
export function bestPlans(top) {
  const pt = planTable(top), best = {};
  for (const f of FIGHTERS) { let bp = null, bv = -1; for (const [p, v] of Object.entries(pt)) if (!['LOOKAHEAD', 'GREEDY', 'LOOKAHEAD_NOREAD'].includes(p) && v[f] > bv) { bv = v[f]; bp = p; } best[f] = [bp, bv]; }
  return { pt, best, worst: Math.max(...FIGHTERS.map((f) => best[f][1])) };
}

// The spec's release gates (20) + the Read premium + the skill premium, and MMACORE1's bars.
export function gates(pairs, prem, top, hasReads = true) {
  const fin = finishTable(pairs), ft = fighterTable(pairs), svg = strikerVsGrappler(pairs), pr = premium(prem), bp = bestPlans(top);
  const lg = pr['LOOKAHEAD v GREEDY'], rp = pr['LOOKAHEAD v LOOKAHEAD_NOREAD'];
  const G = [
    ['Round 3 reached 60-80%', pct(fin.round3), fin.round3 >= 0.6 && fin.round3 <= 0.8],
    ['KO+TKO+SUB 45-60%', pct(fin.finish), fin.finish >= 0.45 && fin.finish <= 0.6],
    ['Decision 38-52%', pct(fin.share.DECISION), fin.share.DECISION >= 0.38 && fin.share.DECISION <= 0.52],
    ['Draws <= 2%', pct(fin.share.DRAW), fin.share.DRAW <= 0.02],
    ['First-activator decisive share <= 53%', pct(fin.firstDecisive), fin.firstDecisive <= 0.53],
    ['Striker-first v grappler-first 47-53%', 'strikers ' + pct(svg), svg >= 0.47 && svg <= 0.53],
    ['No pairing side > 60%', ft.maxPair + ' ' + pct(ft.maxSide), ft.maxSide <= 0.6],
    ['Fixed plan <= 60% (best plan, worst deck)', top.length ? Object.entries(bp.best).map(([f, [p, v]]) => SHORT[f] + ' ' + p + ' ' + pct(v)).join('; ') : 'not run', top.length ? bp.worst <= 0.6 : null],
    ['Read premium >= 5 points (LOOKAHEAD v the same bot never Reading)', hasReads ? pct(rp) + ' (premium ' + (rp != null ? (100 * rp - 50).toFixed(1) : '-') + ')' : 'n/a (no Reads in v1.0)', hasReads ? rp >= 0.55 : null],
    ['LOOKAHEAD v GREEDY >= 65%', pct(lg), lg >= 0.65],
  ];
  const B = [
    ['Each fighter 45-55%', FIGHTERS.map((f) => SHORT[f] + ' ' + pct(ft.win[f])).join(', '), FIGHTERS.every((f) => ft.win[f] >= 0.45 && ft.win[f] <= 0.55)],
    ['No fighter beats all three', ft.beatsAll.map((f) => SHORT[f]).join(', ') || 'none', ft.beatsAll.length === 0],
    ['Finish rate 25-60%', pct(fin.finish), fin.finish >= 0.25 && fin.finish <= 0.6],
    ['Most finishes in rounds 2-3', pct(fin.late) + '% of finishes', fin.late > 0.5 && fin.finish > 0],
    ['First activator 47-53% (score)', pct(fin.firstScore), fin.firstScore >= 0.47 && fin.firstScore <= 0.53],
  ];
  return { G, B, fin, ft, svg, pr, bp, nPass: G.filter((g) => g[2] === true).length, nGates: G.filter((g) => g[2] !== null).length };
}
export const verdict = (ok) => (ok === null ? 'n/a' : ok ? 'PASS' : 'FAIL');

if (process.argv[1] && process.argv[1].endsWith('report.mjs')) {
  const rs = process.argv[2] || 'v11', dir = process.argv[3] || 'E:/FightCamp/wt_tmp/MMACORE2';
  const g = gates(load(join(dir, 'pairs_' + rs + '.jsonl')), load(join(dir, 'premium_' + rs + '.jsonl')), load(join(dir, 'top_' + rs + '.jsonl')), rs !== 'literal');
  console.log('| gate | number | verdict |\n|---|---|---|');
  for (const [k, v, ok] of g.G.concat(g.B)) console.log('| ' + k + ' | ' + v + ' | ' + verdict(ok) + ' |');
  console.log('gates passed ' + g.nPass + '/' + g.nGates);
}
