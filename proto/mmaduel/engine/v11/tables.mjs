// MMACORE2: every table of docs/MMACORE2_RESULT.md, from the row files. node v11/tables.mjs > docs/mmacore2/tables.md
import { join } from 'node:path';
import { load, gates, fighterTable, finishTable, strikerVsGrappler, premium, bestPlans, planTable, FIGHTERS, SHORT, pct, verdict } from './report.mjs';

const D2 = process.env.MMA_ROWS || 'E:/FightCamp/wt_tmp/MMACORE2', D1 = 'E:/FightCamp/wt_tmp/MMACORE1/rows';
const L = (d, f) => load(join(d, f + '.jsonl'));
const sc = (r, p) => (r.winner === p ? 1 : r.winner < 0 ? 0.5 : 0);
const out = [];
const p = (...x) => out.push(x.join(''));
const RS = { v10: [L(D1, 'pairs_literal'), L(D1, 'premium_literal'), L(D1, 'top_literal'), false],
  v11: [L(D2, 'pairs_v11'), L(D2, 'premium_v11'), L(D2, 'top_v11'), true], v11x: [L(D2, 'pairs_v11x'), L(D2, 'premium_v11x'), L(D2, 'top_v11x'), true] };
const G = Object.fromEntries(Object.entries(RS).map(([k, v]) => [k, gates(...v)]));

p('## Gates side by side (v10 = MMACORE1 literal rows; v11 = as written; v11x = v11 + content repairs)\n');
p('| gate | v10 | v11 | v11x |\n|---|---|---|---|');
G.v11.G.concat(G.v11.B).forEach((row, i) => {
  const cell = (k) => { const r = G[k].G.concat(G[k].B)[i]; return verdict(r[2]) + ' ' + r[1]; };
  p('| ' + row[0] + ' | ' + cell('v10') + ' | ' + cell('v11') + ' | ' + cell('v11x') + ' |');
});
p('\nRelease gates passed (section 20 + Read premium + skill premium): v10 ' + G.v10.nPass + '/' + G.v10.nGates + ', v11 ' + G.v11.nPass + '/' + G.v11.nGates + ', v11x ' + G.v11x.nPass + '/' + G.v11x.nGates + '\n');

for (const k of ['v11', 'v11x']) {
  const ft = G[k].ft;
  p('### Fighters ' + k + ' (LOOKAHEAD v LOOKAHEAD, ' + RS[k][0].length + ' bouts; score = wins + half the draws, row v column)\n');
  p('| fighter | overall | ' + FIGHTERS.map((f) => 'v ' + SHORT[f]).join(' | ') + ' |\n|---|---:|' + FIGHTERS.map(() => '---:').join('|') + '|');
  for (const a of FIGHTERS) p('| ' + SHORT[a] + ' | ' + pct(ft.win[a]) + ' | ' + FIGHTERS.map((b) => (a === b ? '(50)' : pct(ft.v(a, b)))).join(' | ') + ' |');
  p('');
}

p('### Finishes and rounds\n');
p('| ruleset | KO | TKO | SUB | decision | draw | finish | round 3 reached | finishes R1 / R2 / R3 | first activator: decisive share / score |\n|---|---:|---:|---:|---:|---:|---:|---:|---|---|');
for (const k of ['v10', 'v11', 'v11x']) { const f = G[k].fin; p('| ' + k + ' | ' + pct(f.share.KO) + ' | ' + pct(f.share.TKO) + ' | ' + pct(f.share.SUB) + ' | ' + pct(f.share.DECISION) + ' | ' + pct(f.share.DRAW) + ' | ' + pct(f.finish) + ' | ' + pct(f.round3) + ' | ' + f.finR.map(pct).join(' / ') + ' | ' + pct(f.firstDecisive) + ' / ' + pct(f.firstScore) + ' |'); }

p('\n### Read premium and the skill rows (seats swapped every other bout; 16 pairings x n=100 a bot pair)\n');
const ctl11 = premium(L(D2, 'oracle_v11').concat(L(D2, 'noreact_v11'))), ctl11x = premium(L(D2, 'controls_v11x'));
const PR = { v11: { ...G.v11.pr, ...ctl11 }, v11x: { ...G.v11x.pr, ...ctl11x } };
const keys = ['LOOKAHEAD v LOOKAHEAD_NOREAD', 'LOOKAHEAD_ORACLE v LOOKAHEAD_NOREAD', 'LOOKAHEAD_ORACLE v LOOKAHEAD', 'LOOKAHEAD v LOOKAHEAD_NOREACT', 'LOOKAHEAD v GREEDY', 'GREEDY v RANDOM', 'LOOKAHEAD v RANDOM', 'LOOKAHEAD v ATTACK_NODEF', 'LOOKAHEAD v DEFEND'];
p('| row (first bot\'s score) | v10 | v11 | v11x |\n|---|---:|---:|---:|');
for (const key of keys) p('| ' + key + ' | ' + pct(G.v10.pr[key]) + ' | ' + pct(PR.v11[key]) + ' | ' + pct(PR.v11x[key]) + ' |');

p('\n### Reactions, Reads and the feedback loops (LOOKAHEAD v LOOKAHEAD rows, per bout = both fighters)\n');
const loops = (rows) => {
  const n = rows.length, s = (fn) => rows.reduce((a, r) => a + fn(r), 0) / n;
  const slots = s((r) => r.slots[0] + r.slots[1]);
  const res = s((r) => r.res.FULL + r.res.PARTIAL + r.res.FAIL);
  return {
    'activations with no card committed': pct(s((r) => r.idle[0] + r.idle[1]) / 24),
    'cards resolved / bout': slots.toFixed(1), 'cards that fizzled / bout': s((r) => r.fizz[0] + r.fizz[1]).toFixed(2),
    'feint share of cards': pct(s((r) => r.feints[0] + r.feints[1]) / slots), 'feints answered (baited) / bout': s((r) => r.baited[0] + r.baited[1]).toFixed(2),
    'momentum at the final bell (avg, max 3)': s((r) => (r.momMax[0] + r.momMax[1]) / 2).toFixed(2),
    'reactions / bout': s((r) => r.reacts[0] + r.reacts[1]).toFixed(2), 'Reads spent / bout': s((r) => r.reads[0] + r.reads[1]).toFixed(2),
    'reactions after a Read of that card / bout': s((r) => r.readReacts[0] + r.readReacts[1]).toFixed(2),
    'reaction result FULL / PARTIAL / FAIL': [pct(s((r) => r.res.FULL) / res), pct(s((r) => r.res.PARTIAL) / res), pct(s((r) => r.res.FAIL) / res)].join(' / '),
    'blind reactions that did not fit the card (auto FAIL)': pct(s((r) => r.misfit) / res),
    'knockdowns / bout': s((r) => r.kds[0] + r.kds[1]).toFixed(2), 'follow-downs / bout': s((r) => r.follow).toFixed(3), 'knockdown retreats (downed man rose at the end of his turn) / bout': s((r) => r.kdRetreat).toFixed(2),
    'takedowns / bout': s((r) => r.tds[0] + r.tds[1]).toFixed(2), 'referee stand-ups / bout': s((r) => r.ref).toFixed(2), 'activations that start on the mat': pct(s((r) => r.groundActs) / 24),
    'bouts reaching submission progress 1 / 2 / 3': [1, 2, 3].map((x) => pct(s((r) => (r.subMax >= x ? 1 : 0)))).join(' / '),
    'fighters reaching GASSED (fatigue 3)': pct(s((r) => (r.gassed[0] ? 1 : 0) + (r.gassed[1] ? 1 : 0)) / 2),
    'stamina at round ends R1 / R2 / R3 (avg)': [0, 1, 2].map((i) => s((r) => (r.roundEnds[i] ? (r.roundEnds[i].sta[0] + r.roundEnds[i].sta[1]) / 2 : 0)).toFixed(1)).join(' / '),
    'crits / bout': s((r) => r.crits[0] + r.crits[1]).toFixed(2), 'misses / bout': s((r) => r.misses[0] + r.misses[1]).toFixed(2),
  };
};
const LP = { v11: loops(RS.v11[0]), v11x: loops(RS.v11x[0]) };
p('| measure | v11 | v11x |\n|---|---:|---:|');
for (const k of Object.keys(LP.v11)) p('| ' + k + ' | ' + LP.v11[k] + ' | ' + LP.v11x[k] + ' |');

p('\n### What the reactions were spent on (v11, top 12 of ' + RS.v11[0].length + ' bouts)\n');
const rx = {}; for (const r of RS.v11[0]) for (const [k, v] of Object.entries(r.rxOn)) rx[k] = (rx[k] || 0) + v;
const rxT = Object.values(rx).reduce((a, b) => a + b, 0);
p(Object.entries(rx).sort((a, b) => b[1] - a[1]).slice(0, 12).map(([k, v]) => k.replace('>', ' v ') + ' ' + pct(v / rxT)).join('; '));

p('\n### Cards played (share of the deck\'s resolved cards) and damage dealt per bout by zone (head / body / legs), v11\n');
for (const f of FIGHTERS) {
  const pl = {}, dmg = { HEAD: 0, BODY: 0, LEGS: 0 }; let n = 0, tot = 0;
  for (const r of RS.v11[0]) for (const s of [0, 1]) { if ((s ? r.fb : r.fa) !== f) continue; n++; for (const [c, v] of Object.entries(r.plays[s])) { pl[c] = (pl[c] || 0) + v; tot += v; } for (const z of ['HEAD', 'BODY', 'LEGS']) dmg[z] += r.dmg[s][z]; }
  p('- ' + SHORT[f] + ': ' + Object.entries(pl).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([c, v]) => c + ' ' + pct(v / tot)).join(', ') + '; ' + (tot / n).toFixed(1) + ' cards a bout; damage ' + ['HEAD', 'BODY', 'LEGS'].map((z) => (dmg[z] / n).toFixed(1)).join(' / '));
}

p('\n### Best fixed plans (n=400 a deck on fresh seeds; the plan with that deck v LOOKAHEAD across all 4 opponent decks)\n');
for (const k of ['v11', 'v11x']) {
  const pt = planTable(RS[k][2]);
  const rows = Object.entries(pt).sort((a, b) => Math.max(...Object.values(b[1])) - Math.max(...Object.values(a[1])));
  p('**' + k + '**\n\n```');
  for (const [name, v] of rows) p(name.padEnd(24) + FIGHTERS.map((f) => SHORT[f] + ' ' + pct(v[f])).join('  ') + '  max ' + pct(Math.max(...Object.values(v))));
  p('```\n');
  const bp = G[k].bp;
  p('Best plan minus LOOKAHEAD with the same deck: ' + FIGHTERS.map((f) => SHORT[f] + ' ' + ((bp.best[f][1] - pt.LOOKAHEAD[f]) * 100).toFixed(1)).join(', ') + '\n');
}

p('### Arms (pairs n=500 x 16 pairings, LOOKAHEAD v LOOKAHEAD; one change each)\n');
p('| ruleset | arm | Boxer | Kickboxer | Wrestler | BJJ | spread | finish | draws | first-activator decisive | strikers v grapplers | max pairing side |\n|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|');
const armRow = (rs, nm, rows) => { const ft = fighterTable(rows), fin = finishTable(rows), w = FIGHTERS.map((f) => ft.win[f]);
  p('| ' + rs + ' | ' + nm + ' | ' + w.map(pct).join(' | ') + ' | ' + pct(Math.max(...w) - Math.min(...w)) + ' | ' + pct(fin.finish) + ' | ' + pct(fin.share.DRAW) + ' | ' + pct(fin.firstDecisive) + ' | ' + pct(strikerVsGrappler(rows)) + ' | ' + ft.maxPair + ' ' + pct(ft.maxSide) + ' |'); };
armRow('v11', 'BASE (seed set 1)', RS.v11[0].filter((r) => r.seedSet === 1));
for (const nm of ['PAIR', 'EDGES', 'COACH', 'RARES', 'ALL3']) armRow('v11', nm, L(D2, 'arm_pairs_v11_' + nm));
armRow('v11x', 'BASE (seed set 1)', RS.v11x[0].filter((r) => r.seedSet === 1));
armRow('v11x', 'PAIR', L(D2, 'arm_pairs_v11x_PAIR'));
console.log(out.join('\n'));
