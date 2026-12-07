// MMACORE3: every table of docs/MMACORE3_RESULT.md from the row files. node v12/tables.mjs > docs/mmacore3/tables.md
import { join } from 'node:path';
import { load, gates, fighterTable, finishTable, strikerVsGrappler, premium, planTable, FIGHTERS, SHORT, pct, verdict } from '../v11/report.mjs';

const D3 = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE3', D2 = 'E:/FightCamp/wt_tmp/MMACORE2', D1 = 'E:/FightCamp/wt_tmp/MMACORE1/rows';
const L = (d, f) => load(join(d, f + '.jsonl'));
const out = [], p = (...x) => out.push(x.join(''));
const FENCE = String.fromCharCode(96).repeat(3);
const RS = {
  v10: [L(D1, 'pairs_literal'), L(D1, 'premium_literal'), L(D1, 'top_literal'), false],
  v11: [L(D2, 'pairs_v11'), L(D2, 'premium_v11'), L(D2, 'top_v11'), true],
  v12: [L(D3, 'pairs_v12'), L(D3, 'premium_v12'), L(D3, 'top_v12'), true],
};
const G = Object.fromEntries(Object.entries(RS).map(([k, v]) => [k, gates(...v)]));
const K = ['v10', 'v11', 'v12'];
const sum = (rows, fn) => rows.reduce((a, r) => a + fn(r), 0);

p('## Release gates side by side (v10 = MMACORE1 literal rows, v11 = MMACORE2 as written, v12 = this run; same seeds and bots)\n');
p('| gate | v10 | v11 | v12 |\n|---|---|---|---|');
G.v12.G.concat(G.v12.B).forEach((row, i) => p('| ' + row[0] + ' | ' + K.map((k) => { const r = G[k].G.concat(G[k].B)[i]; return verdict(r[2]) + ' ' + r[1]; }).join(' | ') + ' |'));
p('\nRelease gates passed: ' + K.map((k) => k + ' ' + G[k].nPass + '/' + G[k].nGates).join(', ') + '\n');
p('RESULT_RELEASE ' + G.v12.nPass + '/' + G.v12.nGates);

p('\n### Fighters v12 (LOOKAHEAD v LOOKAHEAD, ' + RS.v12[0].length + ' bouts; score = wins + half the draws, row v column)\n');
const ft = G.v12.ft;
p('| fighter | overall | ' + FIGHTERS.map((f) => 'v ' + SHORT[f]).join(' | ') + ' |\n|---|---:|' + FIGHTERS.map(() => '---:').join('|') + '|');
for (const a of FIGHTERS) p('| ' + SHORT[a] + ' | ' + pct(ft.win[a]) + ' | ' + FIGHTERS.map((b) => (a === b ? '(50)' : pct(ft.v(a, b)))).join(' | ') + ' |');

p('\n### Finishes and rounds\n');
p('| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |\n|---|---:|---:|---:|---:|---:|---:|---:|---|---|');
for (const k of K) { const f = G[k].fin; p('| ' + k + ' | ' + pct(f.share.KO) + ' | ' + pct(f.share.TKO) + ' | ' + pct(f.share.SUB) + ' | ' + pct(f.share.DECISION) + ' | ' + pct(f.share.DRAW) + ' | ' + pct(f.finish) + ' | ' + pct(f.round3) + ' | ' + f.finR.map(pct).join(' / ') + ' | ' + pct(f.firstDecisive) + ' / ' + pct(f.firstScore) + ' |'); }

p('\n### Read premium, oracle ceiling and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)\n');
const PR = { v10: G.v10.pr, v11: { ...G.v11.pr, ...premium(L(D2, 'oracle_v11').concat(L(D2, 'noreact_v11'))) }, v12: { ...G.v12.pr, ...premium(L(D3, 'controls_v12')) } };
const keys = ['LOOKAHEAD v LOOKAHEAD_NOREAD', 'LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD', 'LOOKAHEAD_ORACLE v LOOKAHEAD', 'LOOKAHEAD v LOOKAHEAD_NOREACT', 'LOOKAHEAD v GREEDY', 'GREEDY v RANDOM', 'LOOKAHEAD v RANDOM', 'LOOKAHEAD v ATTACK_NODEF', 'LOOKAHEAD v DEFEND'];
p('| row (first bot\'s score) | v10 | v11 | v12 |\n|---|---:|---:|---:|');
for (const key of keys) p('| ' + key + ' | ' + K.map((k) => pct(PR[k][key])).join(' | ') + ' |');

function classes(rows, seat = null) {
  const c = {}; let n = 0;
  for (const r of rows) for (const s of seat == null ? [0, 1] : [seat(r)]) { for (const [k, v] of Object.entries(r.cls[s] || {})) { c[k] = (c[k] || 0) + v; n += v; } }
  return { c, n };
}
p('\n### Activations by class (patch 1.2), v12 LOOKAHEAD v LOOKAHEAD\n');
const cl = classes(RS.v12[0]);
p('| class | share |\n|---|---:|');
for (const k of ['forced_idle', 'voluntary_pass', 'no_attack', 'chose_no_attack', 'attack']) p('| ' + k + ' | ' + pct((cl.c[k] || 0) / cl.n) + ' |');
p('| (plan of basic actions only) | ' + pct(sum(RS.v12[0], (r) => r.basicOnly[0] + r.basicOnly[1]) / cl.n) + ' |');

p('\n### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)\n');
const loops = (rows) => {
  const n = rows.length, s = (fn) => sum(rows, fn) / n, slots = s((r) => r.slots[0] + r.slots[1]), res = s((r) => r.res.FULL + r.res.PARTIAL + r.res.FAIL);
  const v12 = !!(rows[0] && rows[0].cls);
  const o = {
    'activations with no card committed': pct(s((r) => r.idle[0] + r.idle[1]) / 24), 'cards resolved / bout': slots.toFixed(1),
    'cards that fizzled / bout': s((r) => r.fizz[0] + r.fizz[1]).toFixed(2), 'feints answered (baited) / bout': s((r) => r.baited[0] + r.baited[1]).toFixed(2),
    'reactions / bout': s((r) => r.reacts[0] + r.reacts[1]).toFixed(2), 'Reads spent / bout': s((r) => r.reads[0] + r.reads[1]).toFixed(2),
    'reactions after a Read of that card / bout': s((r) => r.readReacts[0] + r.readReacts[1]).toFixed(2),
    'reaction result FULL / PARTIAL / FAIL': [pct(s((r) => r.res.FULL) / res), pct(s((r) => r.res.PARTIAL) / res), pct(s((r) => r.res.FAIL) / res)].join(' / '),
    'reactions that did not fit the card (auto FAIL)': pct(s((r) => r.misfit) / res),
    'knockdowns / bout': s((r) => r.kds[0] + r.kds[1]).toFixed(2), 'follow-downs / bout': s((r) => r.follow).toFixed(3),
    'takedowns / bout': s((r) => r.tds[0] + r.tds[1]).toFixed(2), 'referee stand-ups / bout': s((r) => r.ref).toFixed(2),
    'activations that start on the mat': pct(s((r) => r.groundActs) / 24),
    'bouts reaching submission progress 1 / 2 / 3': [1, 2, 3].map((x) => pct(s((r) => (r.subMax >= x ? 1 : 0)))).join(' / '),
    'momentum at the final bell (avg)': s((r) => (r.momMax[0] + r.momMax[1]) / 2).toFixed(2),
    'fighters reaching GASSED (fatigue 3)': pct(s((r) => (r.gassed[0] ? 1 : 0) + (r.gassed[1] ? 1 : 0)) / 2),
  };
  if (v12) Object.assign(o, {
    'Basic Cover share of reactions': pct(s((r) => r.coverUsed[0] + r.coverUsed[1]) / s((r) => r.reacts[0] + r.reacts[1])),
    'enemy attacks met with the token and a fitting answer (any / own card)': pct(s((r) => r.rxFit[0] + r.rxFit[1]) / s((r) => r.rxOpp[0] + r.rxOpp[1])) + ' / ' + pct(s((r) => r.rxSpec[0] + r.rxSpec[1]) / s((r) => r.rxOpp[0] + r.rxOpp[1])),
    'meaningful ground progress events / bout': s((r) => r.progress[0] + r.progress[1]).toFixed(2), 'sweeps / bout': s((r) => r.sweeps[0] + r.sweeps[1]).toFixed(2),
    'submission attempts / bout': s((r) => r.subTries[0] + r.subTries[1]).toFixed(2), 'stand-ups by the bottom man / bout': s((r) => r.standups[0] + r.standups[1]).toFixed(2),
    'momentum spent / bout': s((r) => r.momSpent[0] + r.momSpent[1]).toFixed(2), 'activations starting at CAGE_PRESSURE 3': pct(s((r) => r.cage3) / 24),
    'cage pressure events / bout': s((r) => r.cageEv).toFixed(2), 'Pivot Outs / bout': s((r) => r.pivots).toFixed(2), 'LIMPING set / bout': s((r) => r.limp[0] + r.limp[1]).toFixed(2),
    'edge repeats (not scored) / bout': s((r) => r.edgeRepeat).toFixed(2), 'Stand Away / bout': s((r) => r.disengage).toFixed(2),
  });
  return o;
};
const LP = { v11: loops(RS.v11[0]), v12: loops(RS.v12[0]) };
p('| measure | v11 | v12 |\n|---|---:|---:|');
for (const k of Object.keys(LP.v12)) p('| ' + k + ' | ' + (LP.v11[k] ?? '-') + ' | ' + LP.v12[k] + ' |');

p('\n### What the reactions were spent on (v12, top 14)\n');
const rx = {}; for (const r of RS.v12[0]) for (const [k, v] of Object.entries(r.rxOn)) rx[k] = (rx[k] || 0) + v;
const rxT = Object.values(rx).reduce((a, b) => a + b, 0);
p(Object.entries(rx).sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, v]) => k.replace('>', ' v ') + ' ' + pct(v / rxT)).join('; '));

p('\n### Cards played (share of the fighter\'s resolved cards, basics included) and damage dealt per bout by zone (head / body / legs), v12\n');
for (const f of FIGHTERS) {
  const pl = {}, dmg = { HEAD: 0, BODY: 0, LEGS: 0 }; let n = 0, tot = 0;
  for (const r of RS.v12[0]) for (const s of [0, 1]) { if ((s ? r.fb : r.fa) !== f) continue; n++; for (const [c, v] of Object.entries(r.plays[s])) { pl[c] = (pl[c] || 0) + v; tot += v; } for (const z of ['HEAD', 'BODY', 'LEGS']) dmg[z] += r.dmg[s][z]; }
  p('- ' + SHORT[f] + ': ' + Object.entries(pl).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([c, v]) => c + ' ' + pct(v / tot)).join(', ') + '; ' + (tot / n).toFixed(1) + ' cards a bout; damage ' + ['HEAD', 'BODY', 'LEGS'].map((z) => (dmg[z] / n).toFixed(1)).join(' / '));
}

p('\n### Best fixed plans v12 (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)\n');
const pt = planTable(RS.v12[2]);
p(FENCE);
for (const [name, v] of Object.entries(pt).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])))) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
p(FENCE + '\n');
const bp = G.v12.bp;
if (pt.LOOKAHEAD) p('Best plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + ((bp.best[f][1] - pt.LOOKAHEAD[f]) * 100).toFixed(1)).join(', ') + '\n');
const grid = L(D3, 'grid_v12');
if (grid.length) {
  const gt = planTable(grid), avg = (pred) => { const v = Object.entries(gt).filter(([k]) => pred(k)).flatMap(([, x]) => Object.values(x)); return v.reduce((a, b) => a + b, 0) / v.length; };
  p('Grid averages (' + Object.keys(gt).length + ' plans): Read-using ' + pct(avg((k) => k.endsWith('/READ'))) + ' v Read-ignoring ' + pct(avg((k) => !k.endsWith('/READ'))) + '; reaction rules ' + ['FIRST', 'BIG', 'BLOCK', 'NEVER'].map((x) => x + ' ' + pct(avg((k) => k.split('/')[1] === x))).join(', ') + '\n');
}

p('### The four policies of patch 9 (each v LOOKAHEAD, seats swapped, 16 pairings x n=50; action quality of the policy\'s seat)\n');
const pol = L(D3, 'policies_v12'), byPol = {};
for (const r of pol) (byPol[r.pol] = byPol[r.pol] || []).push(r);
p('| policy | score v LOOKAHEAD | card legal at commit | pass / no attack legal / chose no attack / attack | reaction chances a bout (fit) | reactions a bout (Basic Cover) | Reads | ground progress / sweeps a bout | sub attempts / KDs a bout | AP used of 3 / fizzled AP a bout | stamina at start / momentum spent a bout |\n|---|---:|---:|---|---|---|---:|---|---|---|---|');
for (const [name, rows] of Object.entries(byPol)) {
  const S = (r) => r.strongSeat, n = rows.length, a = (fn) => sum(rows, fn) / n;
  const acts = sum(rows, (r) => r.acts[S(r)]), cls2 = classes(rows, S);
  const c = (k) => pct((cls2.c[k] || 0) / cls2.n);
  p('| ' + name + ' | ' + pct(a((r) => (r.winner === S(r) ? 1 : r.winner < 0 ? 0.5 : 0))) + ' | ' + pct(sum(rows, (r) => r.cardAvail[S(r)]) / acts)
    + ' | ' + [c('voluntary_pass'), c('no_attack'), c('chose_no_attack'), c('attack')].join(' / ')
    + ' | ' + a((r) => r.rxOpp[S(r)]).toFixed(1) + ' (' + pct(sum(rows, (r) => r.rxFit[S(r)]) / Math.max(1, sum(rows, (r) => r.rxOpp[S(r)]))) + ')'
    + ' | ' + a((r) => r.reacts[S(r)]).toFixed(2) + ' (' + a((r) => r.coverUsed[S(r)]).toFixed(2) + ')' + ' | ' + a((r) => r.reads[S(r)]).toFixed(2)
    + ' | ' + a((r) => r.progress[S(r)]).toFixed(2) + ' / ' + a((r) => r.sweeps[S(r)]).toFixed(2) + ' | ' + a((r) => r.subTries[S(r)]).toFixed(2) + ' / ' + a((r) => r.kds[S(r)]).toFixed(2)
    + ' | ' + (sum(rows, (r) => r.apUsed[S(r)]) / acts).toFixed(2) + ' / ' + a((r) => r.fizzAp[S(r)]).toFixed(2) + ' | ' + (sum(rows, (r) => r.staStart[S(r)]) / acts).toFixed(1) + ' / ' + a((r) => r.momSpent[S(r)]).toFixed(2) + ' |');
}

p('\n### Arms on v12 (pairs n=500 x 16, LOOKAHEAD v LOOKAHEAD; Read rows n=50 x 16) beside v10 / v11 / v12\n');
p('| ruleset / arm | Boxer / Kickboxer / Wrestler / BJJ | finish (KO / TKO / SUB) | round 3 | decision | draws | first-act. decisive | strikers v grapplers | max side | Read premium | oracle v NOREAD | L v GREEDY | gates of 9 |\n|---|---|---|---:|---:|---:|---:|---:|---|---:|---:|---:|---:|');
const armRow = (nm, rows, pr) => {
  const ft2 = fighterTable(rows), fin = finishTable(rows), svg = strikerVsGrappler(rows), rp = pr['LOOKAHEAD v LOOKAHEAD_NOREAD'], or = pr['LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD'], lg = pr['LOOKAHEAD v GREEDY'];
  const g = [fin.round3 >= 0.6 && fin.round3 <= 0.8, fin.finish >= 0.45 && fin.finish <= 0.6, fin.share.DECISION >= 0.38 && fin.share.DECISION <= 0.52, fin.share.DRAW <= 0.02, fin.firstDecisive <= 0.53, svg >= 0.47 && svg <= 0.53, ft2.maxSide <= 0.6, rp >= 0.55, lg >= 0.65];
  p('| ' + nm + ' | ' + FIGHTERS.map((f) => pct(ft2.win[f])).join(' / ') + ' | ' + pct(fin.finish) + ' (' + [fin.share.KO, fin.share.TKO, fin.share.SUB].map(pct).join(' / ') + ') | ' + pct(fin.round3) + ' | ' + pct(fin.share.DECISION) + ' | ' + pct(fin.share.DRAW) + ' | ' + pct(fin.firstDecisive) + ' | ' + pct(svg) + ' | ' + ft2.maxPair + ' ' + pct(ft2.maxSide) + ' | ' + (rp != null ? (100 * rp - 50).toFixed(1) : '-') + ' | ' + pct(or) + ' | ' + pct(lg) + ' | ' + g.filter(Boolean).length + ' |');
};
armRow('v10', RS.v10[0], PR.v10); armRow('v11', RS.v11[0], PR.v11); armRow('v12 (as written)', RS.v12[0], PR.v12);
for (const nm of ['NARROW', 'D2HP', 'SUBFIX', 'NARROW_D2HP', 'NARROW_SUBFIX', 'D2HP_SUBFIX', 'ALL3', 'ALL3_NOSTAKE', 'ALL3_SPEC']) {
  const rows = L(D3, 'arm_pairs_' + nm);
  if (rows.length) armRow('v12 + ' + nm, rows, { ...premium(L(D3, 'arm_prem_' + nm)), ...premium(L(D3, 'arm_oracle_' + nm)) });
}
p('\n(oracle in an arm with a Read payoff = the oracle that also spends its Reads on the slot it answers, arm_oracle_* rows; gates of 9 = the release gates computable without a fixed-plan grid: round 3, finishes, decisions, draws, first activator, strikers v grapplers, max side, Read premium, L v GREEDY)');
for (const nm of ['ALL3', 'ALL3_NOSTAKE', 'ALL3_SPEC']) {
  const top = L(D3, 'arm_top_' + nm);
  if (!top.length) continue;
  const t = planTable(top);
  p('\n### Fixed plans on v12 + ' + nm + ' (the 14 best v12 plans + LOOKAHEAD + GREEDY, n=200 a deck, v LOOKAHEAD)\n');
  p(FENCE);
  for (const [name, v] of Object.entries(t).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])))) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
  p(FENCE);
  const best = {}; for (const f of FIGHTERS) { let bp = null, bv = -1; for (const [k, v] of Object.entries(t)) if (!['LOOKAHEAD', 'GREEDY'].includes(k) && v[f] > bv) { bv = v[f]; bp = k; } best[f] = [bp, bv]; }
  p('\nFixed plan <= 60%: ' + (Math.max(...FIGHTERS.map((f) => best[f][1])) <= 0.6 ? 'PASS' : 'FAIL') + '; best plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + ((best[f][1] - t.LOOKAHEAD[f]) * 100).toFixed(1)).join(', '));
}
console.log(out.join('\n'));
